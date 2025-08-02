import express from 'express'
import { db } from '../lib/supabase.js'
import { z } from 'zod'

const router = express.Router()

// Validation schemas
const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(['call', 'email', 'meeting', 'follow_up', 'proposal', 'general']),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  assigned_to: z.string().uuid(),
  lead_id: z.string().uuid().optional(),
  quote_id: z.string().uuid().optional(),
  due_date: z.string().datetime().optional(),
  metadata: z.object({}).optional()
})

// GET /api/tasks - Get all tasks with filters
router.get('/', async (req, res) => {
  try {
    const { status, assigned_to, type, overdue } = req.query
    const filters = { status, assigned_to, type, overdue: overdue === 'true' }
    
    const { data, error } = await db.tasks.getAll(filters)
    
    if (error) throw error
    
    res.json({
      success: true,
      data,
      count: data.length
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// GET /api/tasks/:id - Get single task
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await db.tasks.getById(req.params.id)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      })
    }
    
    res.json({
      success: true,
      data
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// POST /api/tasks - Create new task
router.post('/', async (req, res) => {
  try {
    const validatedData = taskSchema.parse(req.body)
    
    const { data, error } = await db.tasks.create({
      ...validatedData,
      created_by: validatedData.assigned_to // For now, assume creator is same as assignee
    })
    
    if (error) throw error
    
    res.status(201).json({
      success: true,
      data
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      })
    }
    
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// PUT /api/tasks/:id - Update task
router.put('/:id', async (req, res) => {
  try {
    const validatedData = taskSchema.partial().parse(req.body)
    
    const { data, error } = await db.tasks.update(req.params.id, validatedData)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      })
    }
    
    res.json({
      success: true,
      data
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      })
    }
    
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// PUT /api/tasks/:id/complete - Mark task as complete
router.put('/:id/complete', async (req, res) => {
  try {
    const { data, error } = await db.tasks.complete(req.params.id)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      })
    }
    
    // Automation: Create follow-up tasks based on completed task type
    if (data.type === 'call' && data.lead_id) {
      await db.tasks.create({
        title: `Send follow-up email after call`,
        description: 'Send summary and next steps after the call',
        type: 'email',
        priority: 'medium',
        assigned_to: data.assigned_to,
        lead_id: data.lead_id,
        due_date: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours
        automation_trigger: 'call_completed'
      })
    }
    
    res.json({
      success: true,
      data
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await db.tasks.delete(req.params.id)
    
    if (error) throw error
    
    res.json({
      success: true,
      message: 'Task deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// GET /api/tasks/dashboard/stats - Get task statistics for dashboard
router.get('/dashboard/stats', async (req, res) => {
  try {
    const { assigned_to } = req.query
    
    // Get all tasks for the user or all users
    const filters = assigned_to ? { assigned_to } : {}
    const { data: allTasks, error } = await db.tasks.getAll(filters)
    
    if (error) throw error
    
    const now = new Date()
    const stats = {
      total: allTasks.length,
      pending: allTasks.filter(t => t.status === 'pending').length,
      in_progress: allTasks.filter(t => t.status === 'in_progress').length,
      completed: allTasks.filter(t => t.status === 'completed').length,
      overdue: allTasks.filter(t => 
        t.status === 'pending' && 
        t.due_date && 
        new Date(t.due_date) < now
      ).length,
      due_today: allTasks.filter(t => {
        if (!t.due_date) return false
        const dueDate = new Date(t.due_date)
        return dueDate.toDateString() === now.toDateString()
      }).length,
      by_priority: {
        urgent: allTasks.filter(t => t.priority === 'urgent' && t.status !== 'completed').length,
        high: allTasks.filter(t => t.priority === 'high' && t.status !== 'completed').length,
        medium: allTasks.filter(t => t.priority === 'medium' && t.status !== 'completed').length,
        low: allTasks.filter(t => t.priority === 'low' && t.status !== 'completed').length
      },
      by_type: {
        call: allTasks.filter(t => t.type === 'call' && t.status !== 'completed').length,
        email: allTasks.filter(t => t.type === 'email' && t.status !== 'completed').length,
        meeting: allTasks.filter(t => t.type === 'meeting' && t.status !== 'completed').length,
        follow_up: allTasks.filter(t => t.type === 'follow_up' && t.status !== 'completed').length,
        proposal: allTasks.filter(t => t.type === 'proposal' && t.status !== 'completed').length,
        general: allTasks.filter(t => t.type === 'general' && t.status !== 'completed').length
      }
    }
    
    res.json({
      success: true,
      data: stats
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

export default router

import express from 'express'
import { db } from '../lib/supabase.js'
import { z } from 'zod'

const router = express.Router()

// Validation schemas
const leadSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  company: z.string().optional(),
  title: z.string().optional(),
  source: z.enum(['manual', 'website', 'referral', 'social', 'ads', 'cold_outreach', 'event']),
  status: z.enum(['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost', 'nurture']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  estimated_value: z.number().optional(),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional(),
  assigned_to: z.string().uuid().optional(),
  next_follow_up_at: z.string().datetime().optional()
})

// GET /api/leads - Get all leads with filters
router.get('/', async (req, res) => {
  try {
    const { status, assigned_to, source, priority } = req.query
    const filters = { status, assigned_to, source, priority }
    
    const { data, error } = await db.leads.getAll(filters)
    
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

// GET /api/leads/:id - Get single lead
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await db.leads.getById(req.params.id)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Lead not found'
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

// POST /api/leads - Create new lead
router.post('/', async (req, res) => {
  try {
    const validatedData = leadSchema.parse(req.body)
    
    const { data, error } = await db.leads.create(validatedData)
    
    if (error) throw error
    
    // Auto-assign task for new leads
    if (data.assigned_to) {
      await db.tasks.create({
        title: `Initial contact with ${data.first_name} ${data.last_name}`,
        description: `Reach out to new lead from ${data.source}`,
        type: 'call',
        priority: data.priority || 'medium',
        assigned_to: data.assigned_to,
        lead_id: data.id,
        due_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
        automation_trigger: 'new_lead_created'
      })
    }
    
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

// PUT /api/leads/:id - Update lead
router.put('/:id', async (req, res) => {
  try {
    const validatedData = leadSchema.partial().parse(req.body)
    
    const { data, error } = await db.leads.update(req.params.id, validatedData)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Lead not found'
      })
    }
    
    // Automation: Create follow-up task when status changes to qualified
    if (validatedData.status === 'qualified' && data.assigned_to) {
      await db.tasks.create({
        title: `Send proposal to ${data.first_name} ${data.last_name}`,
        description: 'Lead is qualified, prepare and send proposal',
        type: 'proposal',
        priority: 'high',
        assigned_to: data.assigned_to,
        lead_id: data.id,
        due_date: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(), // 48 hours
        automation_trigger: 'lead_qualified'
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

// PUT /api/leads/:id/score - Update lead score
router.put('/:id/score', async (req, res) => {
  try {
    const { score } = req.body
    
    if (typeof score !== 'number' || score < 0 || score > 100) {
      return res.status(400).json({
        success: false,
        error: 'Score must be a number between 0 and 100'
      })
    }
    
    const { data, error } = await db.leads.updateScore(req.params.id, score)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Lead not found'
      })
    }
    
    // Automation: High-priority task for hot leads (score > 80)
    if (score > 80 && data.assigned_to) {
      await db.tasks.create({
        title: `URGENT: Follow up with hot lead ${data.first_name} ${data.last_name}`,
        description: `Lead score is ${score}. Immediate attention required.`,
        type: 'call',
        priority: 'urgent',
        assigned_to: data.assigned_to,
        lead_id: data.id,
        due_date: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours
        automation_trigger: 'high_lead_score'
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

// DELETE /api/leads/:id - Delete lead
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await db.leads.delete(req.params.id)
    
    if (error) throw error
    
    res.json({
      success: true,
      message: 'Lead deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

export default router

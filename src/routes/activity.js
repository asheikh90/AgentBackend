import express from 'express'
import { db } from '../lib/supabase.js'

const router = express.Router()

// GET /api/activity - Get activity log with filters
router.get('/', async (req, res) => {
  try {
    const { entity_type, entity_id, actor_id } = req.query
    const filters = { entity_type, entity_id, actor_id }
    
    const { data, error } = await db.activity.getAll(filters)
    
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

// GET /api/activity/:entityType/:entityId - Get activity for specific entity
router.get('/:entityType/:entityId', async (req, res) => {
  try {
    const { entityType, entityId } = req.params
    
    const { data, error } = await db.activity.getByEntity(entityType, entityId)
    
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

// POST /api/activity - Create activity log entry
router.post('/', async (req, res) => {
  try {
    const { entity_type, entity_id, action, description, actor_id, metadata } = req.body
    
    if (!entity_type || !entity_id || !action) {
      return res.status(400).json({
        success: false,
        error: 'entity_type, entity_id, and action are required'
      })
    }
    
    const { data, error } = await db.activity.create({
      entity_type,
      entity_id,
      action,
      description,
      actor_id,
      actor_type: actor_id ? 'user' : 'system',
      metadata: metadata || {},
      ip_address: req.ip,
      user_agent: req.get('User-Agent')
    })
    
    if (error) throw error
    
    res.status(201).json({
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

// GET /api/activity/dashboard/recent - Get recent activity for dashboard
router.get('/dashboard/recent', async (req, res) => {
  try {
    const { limit = 20 } = req.query
    
    const { data, error } = await db.activity.getAll({})
    
    if (error) throw error
    
    // Take only the most recent activities
    const recentActivity = data.slice(0, parseInt(limit))
    
    res.json({
      success: true,
      data: recentActivity,
      count: recentActivity.length
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

export default router

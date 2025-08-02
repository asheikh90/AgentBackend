import express from 'express'
import { db } from '../lib/supabase.js'
import { z } from 'zod'

const router = express.Router()

// Validation schemas
const lineItemSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  quantity: z.number().positive(),
  rate: z.number().positive(),
  amount: z.number().positive()
})

const quoteSchema = z.object({
  lead_id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string().optional(),
  line_items: z.array(lineItemSchema),
  tax_rate: z.number().min(0).max(1).optional(),
  currency: z.string().default('USD'),
  valid_until: z.string().date().optional(),
  terms: z.string().optional(),
  created_by: z.string().uuid()
})

// Helper function to calculate quote totals
function calculateTotals(lineItems, taxRate = 0) {
  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0)
  const taxAmount = subtotal * taxRate
  const total = subtotal + taxAmount
  
  return {
    subtotal: Number(subtotal.toFixed(2)),
    tax_amount: Number(taxAmount.toFixed(2)),
    total_amount: Number(total.toFixed(2))
  }
}

// Helper function to generate quote number
async function generateQuoteNumber() {
  const year = new Date().getFullYear()
  const { data } = await db.quotes.getAll()
  const count = data?.length || 0
  return `Q-${year}-${String(count + 1).padStart(3, '0')}`
}

// GET /api/quotes - Get all quotes
router.get('/', async (req, res) => {
  try {
    const { data, error } = await db.quotes.getAll()
    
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

// GET /api/quotes/:id - Get single quote
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await db.quotes.getById(req.params.id)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Quote not found'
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

// POST /api/quotes - Create new quote
router.post('/', async (req, res) => {
  try {
    const validatedData = quoteSchema.parse(req.body)
    
    // Calculate totals
    const totals = calculateTotals(validatedData.line_items, validatedData.tax_rate)
    
    // Generate quote number
    const quoteNumber = await generateQuoteNumber()
    
    const quoteData = {
      ...validatedData,
      quote_number: quoteNumber,
      ...totals
    }
    
    const { data, error } = await db.quotes.create(quoteData)
    
    if (error) throw error
    
    // Create follow-up task
    await db.tasks.create({
      title: `Follow up on quote ${quoteNumber}`,
      description: `Check if client has reviewed the quote and answer any questions`,
      type: 'follow_up',
      priority: 'medium',
      assigned_to: data.created_by,
      lead_id: data.lead_id,
      quote_id: data.id,
      due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days
      automation_trigger: 'quote_created'
    })
    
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

// PUT /api/quotes/:id - Update quote
router.put('/:id', async (req, res) => {
  try {
    const validatedData = quoteSchema.partial().parse(req.body)
    
    // Recalculate totals if line items or tax rate changed
    if (validatedData.line_items || validatedData.tax_rate !== undefined) {
      const currentQuote = await db.quotes.getById(req.params.id)
      if (currentQuote.error) throw currentQuote.error
      
      const lineItems = validatedData.line_items || currentQuote.data.line_items
      const taxRate = validatedData.tax_rate !== undefined ? validatedData.tax_rate : currentQuote.data.tax_rate
      
      const totals = calculateTotals(lineItems, taxRate)
      Object.assign(validatedData, totals)
    }
    
    const { data, error } = await db.quotes.update(req.params.id, validatedData)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Quote not found'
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

// PUT /api/quotes/:id/status - Update quote status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body
    
    if (!['draft', 'sent', 'viewed', 'accepted', 'rejected', 'expired'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status'
      })
    }
    
    const updateData = { status }
    
    // Add timestamps for status changes
    if (status === 'sent') updateData.sent_at = new Date().toISOString()
    if (status === 'viewed') updateData.viewed_at = new Date().toISOString()
    if (status === 'accepted') updateData.accepted_at = new Date().toISOString()
    
    const { data, error } = await db.quotes.update(req.params.id, updateData)
    
    if (error) throw error
    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Quote not found'
      })
    }
    
    // Automation: Create tasks based on status changes
    if (status === 'accepted') {
      // Update lead status to won
      await db.leads.update(data.lead_id, { status: 'won' })
      
      // Create onboarding task
      await db.tasks.create({
        title: `Begin onboarding for ${data.lead?.first_name} ${data.lead?.last_name}`,
        description: 'Quote accepted! Start the onboarding process.',
        type: 'general',
        priority: 'high',
        assigned_to: data.created_by,
        lead_id: data.lead_id,
        quote_id: data.id,
        due_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        automation_trigger: 'quote_accepted'
      })
    } else if (status === 'rejected') {
      // Create follow-up task to understand why
      await db.tasks.create({
        title: `Follow up on rejected quote`,
        description: 'Understand rejection reasons and explore alternatives.',
        type: 'call',
        priority: 'medium',
        assigned_to: data.created_by,
        lead_id: data.lead_id,
        quote_id: data.id,
        due_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        automation_trigger: 'quote_rejected'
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

// DELETE /api/quotes/:id - Delete quote
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await db.quotes.delete(req.params.id)
    
    if (error) throw error
    
    res.json({
      success: true,
      message: 'Quote deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

export default router

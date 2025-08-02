import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'

// Import routes
import leadsRouter from './routes/leads.js'
import quotesRouter from './routes/quotes.js'
import tasksRouter from './routes/tasks.js'
import activityRouter from './routes/activity.js'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  })
})

// API routes
app.use('/api/leads', leadsRouter)
app.use('/api/quotes', quotesRouter)
app.use('/api/tasks', tasksRouter)
app.use('/api/activity', activityRouter)

// Dashboard endpoint - aggregated data for frontend
app.get('/api/dashboard', async (req, res) => {
  try {
    // This would typically aggregate data from multiple sources
    // For now, return a simple structure that can be expanded
    res.json({
      success: true,
      data: {
        message: 'AgentOpsOS CRM Backend is running',
        endpoints: {
          leads: '/api/leads',
          quotes: '/api/quotes', 
          tasks: '/api/tasks',
          activity: '/api/activity'
        },
        features: {
          automation: 'Task auto-creation based on lead status changes',
          scoring: 'Lead scoring with automatic priority assignment',
          tracking: 'Complete activity audit trail',
          relationships: 'Smart linking between leads, quotes, tasks, and messages'
        }
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    available_endpoints: [
      'GET /health',
      'GET /api/dashboard',
      'GET /api/leads',
      'GET /api/quotes',
      'GET /api/tasks',
      'GET /api/activity'
    ]
  })
})

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error)
  
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AgentOpsOS CRM Backend running on port ${PORT}`)
  console.log(`📊 Dashboard: http://localhost:${PORT}/api/dashboard`)
  console.log(`🏥 Health check: http://localhost:${PORT}/health`)
  console.log(`📝 API Documentation:`)
  console.log(`   Leads: http://localhost:${PORT}/api/leads`)
  console.log(`   Quotes: http://localhost:${PORT}/api/quotes`)
  console.log(`   Tasks: http://localhost:${PORT}/api/tasks`)
  console.log(`   Activity: http://localhost:${PORT}/api/activity`)
})

export default app

import { motion } from 'framer-motion'
import { 
  Users, 
  Target, 
  FileText, 
  CheckSquare, 
  TrendingUp, 
  Activity,
  LogOut,
  Settings,
  Bell
} from 'lucide-react'

import useAuthStore from '../stores/authStore'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const DashboardPage = () => {
  const { user, signOut } = useAuthStore()

  const handleSignOut = async () => {
    await signOut()
  }

  const stats = [
    {
      name: 'Total Leads',
      value: '2,847',
      change: '+12%',
      changeType: 'positive',
      icon: Users
    },
    {
      name: 'Active Quotes',
      value: '156',
      change: '+8%',
      changeType: 'positive',
      icon: FileText
    },
    {
      name: 'Conversion Rate',
      value: '24.3%',
      change: '+2.1%',
      changeType: 'positive',
      icon: Target
    },
    {
      name: 'Tasks Completed',
      value: '89',
      change: '+15%',
      changeType: 'positive',
      icon: CheckSquare
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'lead_created',
      message: 'New lead John Smith added from website',
      time: '2 minutes ago',
      icon: Users
    },
    {
      id: 2,
      type: 'quote_sent',
      message: 'Quote Q-2024-003 sent to TechCorp Inc',
      time: '15 minutes ago',
      icon: FileText
    },
    {
      id: 3,
      type: 'task_completed',
      message: 'Follow-up call with Maria Garcia completed',
      time: '1 hour ago',
      icon: CheckSquare
    },
    {
      id: 4,
      type: 'lead_qualified',
      message: 'Lead Robert Brown moved to qualified status',
      time: '2 hours ago',
      icon: TrendingUp
    }
  ]

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="glass-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-bold gradient-text">AgentOpsOS</h1>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user?.user_metadata?.full_name || user?.email}
          </h2>
          <p className="text-gray-400">
            Here's what's happening with your operations today.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-400 mb-1">
                      {stat.name}
                    </p>
                    <p className="text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className={`text-sm ${
                      stat.changeType === 'positive' 
                        ? 'text-green-400' 
                        : 'text-red-400'
                    }`}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className="w-12 h-12 glass rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary-400" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                <Button variant="ghost" size="sm">
                  View all
                </Button>
              </div>
              
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <div className="w-8 h-8 glass rounded-lg flex items-center justify-center flex-shrink-0">
                      <activity.icon className="w-4 h-4 text-primary-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white">{activity.message}</p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <h3 className="text-lg font-semibold text-white mb-6">Quick Actions</h3>
              
              <div className="space-y-3">
                <Button variant="secondary" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-3" />
                  Add New Lead
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-3" />
                  Create Quote
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  <CheckSquare className="w-4 h-4 mr-3" />
                  Add Task
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-3" />
                  View Reports
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <Card>
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500/20 to-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="w-8 h-8 text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Full CRM Features Coming Soon
              </h3>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                This is just the beginning. The complete AgentOpsOS experience with 
                leads management, quote generation, task automation, and AI-powered 
                insights is being built right now.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm">
                  Lead Management
                </span>
                <span className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm">
                  Quote Builder
                </span>
                <span className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm">
                  Task Automation
                </span>
                <span className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm">
                  AI Insights
                </span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default DashboardPage

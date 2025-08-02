import { motion } from 'framer-motion'
import { Zap, Shield, Cpu } from 'lucide-react'

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="floating-orb w-96 h-96 bg-primary-500 top-10 -left-48" />
      <div className="floating-orb w-80 h-80 bg-purple-500 bottom-10 -right-40" />
      <div className="floating-orb w-64 h-64 bg-blue-500 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23374151" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
      
      <div className="relative z-10 flex min-h-screen">
        {/* Left side - Branding */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 xl:px-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">AgentOpsOS</span>
            </div>
            
            <h1 className="text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              The Elite CRM for
              <span className="gradient-text block">Modern Operators</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              No bloat. No fluff. Just clean, powerful tools that work.
              Built for speed, automation, and AI-powered insights.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 glass rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Lightning Fast</h3>
                  <p className="text-gray-400">Built for speed and performance</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 glass rounded-lg flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">AI-Powered</h3>
                  <p className="text-gray-400">Intelligent automation and insights</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 glass rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Enterprise Ready</h3>
                  <p className="text-gray-400">Secure, scalable, and reliable</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Right side - Auth form */}
        <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-8">
          <motion.div
            className="mx-auto w-full max-w-md"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Mobile logo */}
            <div className="lg:hidden flex items-center justify-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">AgentOpsOS</span>
            </div>
            
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
              {subtitle && (
                <p className="text-gray-400">{subtitle}</p>
              )}
            </div>
            
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Create Supabase client (placeholder - will be configured later)
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Auth service with placeholder implementations
export const authService = {
  // Sign up with email and password
  signUp: async (email, password, userData = {}) => {
    // Placeholder implementation
    console.log('SignUp called with:', { email, userData })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock response
    return {
      data: {
        user: {
          id: 'mock-user-id',
          email,
          ...userData
        },
        session: {
          access_token: 'mock-access-token',
          refresh_token: 'mock-refresh-token'
        }
      },
      error: null
    }
  },

  // Sign in with email and password
  signIn: async (email, password) => {
    console.log('SignIn called with:', { email })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock successful login
    return {
      data: {
        user: {
          id: 'mock-user-id',
          email,
          user_metadata: {
            full_name: 'Demo User'
          }
        },
        session: {
          access_token: 'mock-access-token',
          refresh_token: 'mock-refresh-token'
        }
      },
      error: null
    }
  },

  // Sign out
  signOut: async () => {
    console.log('SignOut called')
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return { error: null }
  },

  // Reset password
  resetPassword: async (email) => {
    console.log('ResetPassword called with:', { email })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return { error: null }
  },

  // Get current session
  getSession: async () => {
    console.log('GetSession called')
    
    // Mock session check
    const mockSession = localStorage.getItem('mock-session')
    
    return {
      data: {
        session: mockSession ? JSON.parse(mockSession) : null
      },
      error: null
    }
  },

  // Listen to auth changes
  onAuthStateChange: (callback) => {
    console.log('OnAuthStateChange listener registered')
    
    // Mock auth state listener
    return {
      data: {
        subscription: {
          unsubscribe: () => console.log('Auth listener unsubscribed')
        }
      }
    }
  }
}

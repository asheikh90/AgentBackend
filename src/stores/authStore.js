import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authService } from '../lib/supabase'

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      session: null,
      loading: false,
      initialized: false,

      // Actions
      initialize: async () => {
        set({ loading: true })
        
        try {
          const { data } = await authService.getSession()
          
          if (data.session) {
            set({
              user: data.session.user,
              session: data.session,
              initialized: true,
              loading: false
            })
          } else {
            set({
              user: null,
              session: null,
              initialized: true,
              loading: false
            })
          }
        } catch (error) {
          console.error('Auth initialization error:', error)
          set({
            user: null,
            session: null,
            initialized: true,
            loading: false
          })
        }
      },

      signUp: async (email, password, userData) => {
        set({ loading: true })
        
        try {
          const { data, error } = await authService.signUp(email, password, userData)
          
          if (error) {
            set({ loading: false })
            throw error
          }
          
          // Store mock session
          localStorage.setItem('mock-session', JSON.stringify(data.session))
          
          set({
            user: data.user,
            session: data.session,
            loading: false
          })
          
          return { data, error: null }
        } catch (error) {
          set({ loading: false })
          return { data: null, error }
        }
      },

      signIn: async (email, password) => {
        set({ loading: true })
        
        try {
          const { data, error } = await authService.signIn(email, password)
          
          if (error) {
            set({ loading: false })
            throw error
          }
          
          // Store mock session
          localStorage.setItem('mock-session', JSON.stringify(data.session))
          
          set({
            user: data.user,
            session: data.session,
            loading: false
          })
          
          return { data, error: null }
        } catch (error) {
          set({ loading: false })
          return { data: null, error }
        }
      },

      signOut: async () => {
        set({ loading: true })
        
        try {
          await authService.signOut()
          
          // Clear mock session
          localStorage.removeItem('mock-session')
          
          set({
            user: null,
            session: null,
            loading: false
          })
          
          return { error: null }
        } catch (error) {
          set({ loading: false })
          return { error }
        }
      },

      resetPassword: async (email) => {
        set({ loading: true })
        
        try {
          const { error } = await authService.resetPassword(email)
          set({ loading: false })
          return { error }
        } catch (error) {
          set({ loading: false })
          return { error }
        }
      },

      // Computed values
      isAuthenticated: () => {
        const state = get()
        return !!(state.user && state.session)
      },

      isLoading: () => get().loading,
      isInitialized: () => get().initialized,
    }),
    {
      name: 'agentopsos-auth',
      partialize: (state) => ({
        user: state.user,
        session: state.session,
      }),
    }
  )
)

export default useAuthStore

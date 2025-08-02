# AgentOpsOS Frontend

Elite AI-powered CRM frontend built with React, TailwindCSS, and Framer Motion. Designed for speed, beauty, and seamless user experience.

## 🎨 Design Philosophy

**Apple meets Midjourney** - Clean, futuristic, minimal design with:
- Glassmorphism effects
- Smooth animations
- Gradient accents
- Dark theme optimized
- Zero clutter, maximum impact

## 🚀 Features

### Authentication System
- **Email + Password Auth** (Supabase ready)
- **Protected Routes** with automatic redirects
- **Form Validation** with Zod schemas
- **Loading States** and error handling
- **Responsive Design** for all devices

### Pages & Flows
- `/login` - Clean sign-in experience
- `/signup` - Account creation with validation
- `/forgot-password` - Password reset flow
- `/dashboard` - Protected main application

### State Management
- **Zustand Store** for auth state
- **Persistent Sessions** with localStorage
- **Loading States** management
- **Error Handling** throughout

### UI Components
- **Reusable Components** (Button, Input, Card, etc.)
- **Framer Motion** animations
- **Lucide Icons** for consistency
- **Form Handling** with React Hook Form

## 🛠 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Lightning fast build tool
- **TailwindCSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Supabase** - Backend integration (ready)

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.jsx
│   ├── layout/
│   │   └── AuthLayout.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── Input.jsx
│       ├── Card.jsx
│       └── LoadingSpinner.jsx
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── ForgotPasswordPage.jsx
│   └── DashboardPage.jsx
├── stores/
│   └── authStore.js
├── lib/
│   └── supabase.js
└── App.jsx
```

## 🎯 Key Features

### Authentication Flow
```javascript
// Clean, type-safe auth operations
const { signIn, signUp, signOut, loading } = useAuthStore()

// Automatic session management
const isAuthenticated = useAuthStore(state => state.isAuthenticated())

// Protected routes with redirects
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>
```

### Form Validation
```javascript
// Zod schemas for type safety
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
})

// React Hook Form integration
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(loginSchema)
})
```

### Smooth Animations
```javascript
// Framer Motion throughout
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  {children}
</motion.div>
```

## 🔧 Environment Setup

Create `.env.local` with your Supabase credentials:

```env
VITE_SUPABASE_URL=your-supabase-url-here
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here
VITE_APP_NAME=AgentOpsOS
VITE_APP_URL=http://localhost:5173
```

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (`from-primary-600 to-primary-700`)
- **Background**: Dark gray (`bg-gray-950`)
- **Glass**: Translucent white (`bg-white/5 backdrop-blur-xl`)
- **Text**: White with gray variants

### Components
- **Buttons**: Gradient primary, glass secondary
- **Inputs**: Glass with focus states
- **Cards**: Glass containers with subtle shadows
- **Loading**: Animated spinners with brand colors

### Animations
- **Page Transitions**: Fade and slide effects
- **Hover States**: Scale and glow effects
- **Loading States**: Smooth spinners
- **Form Feedback**: Slide-in error messages

## 🚦 Current Status

✅ **Complete Authentication System**
- Login, Signup, Forgot Password flows
- Protected routes and redirects
- Form validation and error handling
- Responsive design

✅ **Beautiful UI Components**
- Reusable component library
- Consistent design system
- Smooth animations
- Loading states

✅ **State Management**
- Zustand auth store
- Session persistence
- Loading and error states

🔄 **Ready for Supabase Integration**
- Placeholder auth service
- Environment configuration
- Easy to wire up real backend

🔄 **Dashboard Foundation**
- Basic layout and navigation
- Stats cards and activity feed
- Quick actions sidebar
- Ready for CRM features

## 🎯 Next Steps

1. **Connect Supabase** - Replace placeholder auth with real backend
2. **Add CRM Features** - Leads, quotes, tasks management
3. **Real-time Updates** - Live data synchronization
4. **Advanced Animations** - Page transitions and micro-interactions
5. **Mobile Optimization** - Enhanced mobile experience

Built for AgentOpsOS.com - The future of CRM is here.

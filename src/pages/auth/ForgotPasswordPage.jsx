import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

import AuthLayout from '../../components/layout/AuthLayout'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'
import useAuthStore from '../../stores/authStore'

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address')
})

const ForgotPasswordPage = () => {
  const [emailSent, setEmailSent] = useState(false)
  const { resetPassword, loading } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    getValues
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema)
  })

  const onSubmit = async (data) => {
    try {
      const { error } = await resetPassword(data.email)
      
      if (error) {
        setError('root', {
          message: error.message || 'Failed to send reset email'
        })
      } else {
        setEmailSent(true)
      }
    } catch (error) {
      setError('root', {
        message: 'Something went wrong. Please try again.'
      })
    }
  }

  if (emailSent) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle="We've sent password reset instructions"
      >
        <Card>
          <div className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto"
            >
              <CheckCircle className="w-8 h-8 text-green-400" />
            </motion.div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Reset link sent!
              </h3>
              <p className="text-gray-400">
                We've sent password reset instructions to{' '}
                <span className="text-white font-medium">
                  {getValues('email')}
                </span>
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-gray-400">
                Didn't receive the email? Check your spam folder or try again.
              </p>
              
              <Button
                variant="secondary"
                onClick={() => setEmailSent(false)}
                className="w-full"
              >
                Try different email
              </Button>
            </div>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center text-primary-400 hover:text-primary-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to sign in
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your email to reset your password"
    >
      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Email address"
            type="email"
            icon={Mail}
            placeholder="Enter your email"
            error={errors.email?.message}
            {...register('email')}
          />

          {errors.root && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
            >
              {errors.root.message}
            </motion.div>
          )}

          <Button
            type="submit"
            className="w-full"
            loading={loading}
          >
            Send reset instructions
          </Button>
        </form>
      </Card>

      <div className="mt-6 text-center">
        <Link
          to="/login"
          className="inline-flex items-center text-primary-400 hover:text-primary-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  )
}

export default ForgotPasswordPage

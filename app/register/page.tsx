'use client'

import React, { useState } from 'react'
import { RegisterPage, type RegisterFormValues } from 'ui-template'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth/auth.context'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'

export default function Register() {
  const router = useRouter()
  const { register } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (values: RegisterFormValues) => {
    setError(null)
    
    try {
      await register({
        email: values.email,
        password: values.password,
      })

      // Success! 
      router.push('/dashboard?registered=true')
    } catch (err: any) {
      console.error('Registration error:', err)
      
      let message = 'Registration failed. Please try again later.'
      
      if (err.error) {
        if (err.error.code === 'email_already_registered') {
          message = 'This email is already registered. Please try logging in.'
        } else {
          message = err.error.message || message
        }
      } else if (err.message) {
        message = err.message
      }
      
      setError(message)
      // We re-throw so the form can handle its internal state (like stopping the loading spinner)
      throw err
    }
  }

  const handleOAuth = (provider: string) => {
    const gatewayUrl = API_URL.replace('/api', '')
    window.location.href = `${gatewayUrl}/oauth2/authorization/${provider}`
  }

  return (
    <RegisterPage 
      onSubmit={handleSubmit}
      onOAuth={handleOAuth}
      onLoginLink={() => router.push('/login')}
      error={error}
    />
  )
}

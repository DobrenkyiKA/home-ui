'use client'

import React, { useState } from 'react'
import { RegisterPage, type RegisterFormValues } from 'ui-template'
import { useRouter } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'

export default function Register() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (values: RegisterFormValues) => {
    setError(null)
    
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        if (data.code === 'email_already_registered') {
          throw new Error('This email is already registered. Please try logging in.')
        }
        throw new Error(data.message || 'Registration failed. Please try again later.')
      }

      // Success! 
      // In a real app, we might auto-login or redirect to a success/verify page.
      // For now, let's redirect to dashboard as per plan.
      router.push('/dashboard?registered=true')
    } catch (err: any) {
      console.error('Registration error:', err)
      setError(err.message)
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
    />
  )
}

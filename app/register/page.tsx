'use client'

import { RegisterPage } from 'ui-template'
import { useRouter } from 'next/navigation'

export default function Register() {
  const router = useRouter()

  const handleSubmit = async (values: any) => {
    console.log('Registration submitted:', values)
    // Mocking registration logic
    await new Promise(resolve => setTimeout(resolve, 1500))
    alert('Registration successful! (Mocked)')
    router.push('/')
  }

  const handleOAuth = async (provider: string) => {
    console.log(`OAuth with ${provider}`)
    alert(`OAuth with ${provider} initiated! (Mocked)`)
  }

  return (
    <RegisterPage 
      onSubmit={handleSubmit}
      onOAuth={handleOAuth}
      onLoginLink={() => router.push('/login')}
    />
  )
}

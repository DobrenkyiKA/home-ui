'use client'

import React, { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/auth/auth.context'
import { TerminalBlock, TerminalBlockLine, AsciiSpinner } from 'ui-template'

function CallbackHandler() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { loginWithToken } = useAuth()

  useEffect(() => {
    const token = searchParams.get('token')
    const redirectTo = searchParams.get('redirect_to') || '/dashboard'

    if (token) {
      try {
        loginWithToken(token)
        router.push(redirectTo)
      } catch (error) {
        console.error('OAuth callback error:', error)
        router.push('/register?error=oauth_failed')
      }
    } else {
      router.push('/register?error=oauth_failed')
    }
  }, [searchParams, loginWithToken, router])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <TerminalBlock>
          <TerminalBlockLine marker="▸">
            Authenticating with social provider... <AsciiSpinner />
          </TerminalBlockLine>
          <TerminalBlockLine marker="▸" variant="muted">
            Establishing secure session
          </TerminalBlockLine>
          <TerminalBlockLine marker="▸" variant="muted">
            Redirecting to application
          </TerminalBlockLine>
        </TerminalBlock>
      </div>
    </div>
  )
}

export default function OAuth2CallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center p-4 font-mono text-sm text-muted-foreground">
        Initializing secure connection...
      </div>
    }>
      <CallbackHandler />
    </Suspense>
  )
}

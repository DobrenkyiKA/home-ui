'use client'

import React, { Suspense, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { ConfirmHero, Card, Button, AsciiSpinner } from 'ui-template'
import Link from 'next/link'
import { useAuth } from '@/lib/auth/auth.context'
import { getUserProfile, UserProfile } from '@/lib/user/user.service'

function DashboardContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { state: authState } = useAuth()
  const user = authState.user
  const isRegistered = searchParams.get('registered') === 'true'

  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (authState.isLoading) return

    if (!authState.isAuthenticated) {
      router.push('/login')
      return
    }

    if (authState.accessToken) {
      getUserProfile(authState.accessToken)
        .then((response) => {
          setProfile(response.data)
          setIsLoading(false)
        })
        .catch((err) => {
          if (err.message === 'unauthenticated') {
            router.push('/login')
          } else {
            setError('Telemetry offline. Connection unstable.')
            setIsLoading(false)
          }
        })
    }
  }, [authState.isLoading, authState.isAuthenticated, authState.accessToken, router])

  if (authState.isLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
        <div className="text-accent text-3xl">
          <AsciiSpinner />
        </div>
        <p className="mt-4 font-mono text-xs text-muted-foreground animate-pulse">
          // establishing_secure_link...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
        <Card className="p-8 max-w-md border-warning/50 bg-warning/5">
          <div className="font-mono text-sm space-y-4">
            <p className="text-warning font-bold uppercase tracking-widest">[ SYSTEM_ERROR ]</p>
            <p className="text-foreground">{error}</p>
            <Button 
              variant="secondary" 
              className="w-full mt-4"
              onClick={() => window.location.reload()}
            >
              Retry Connection
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-8 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {isRegistered && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-700">
            <ConfirmHero variant="success" className="mb-6">
              registration_complete
            </ConfirmHero>
            <Card className="p-6 border-accent/30 bg-accent/5">
              <div className="font-mono text-sm space-y-2">
                <p className="text-accent font-bold">// welcome to grokint</p>
                <p>your account has been initialized successfully.</p>
              </div>
            </Card>
          </div>
        )}

        <header className="flex justify-between items-end border-b border-border pb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight uppercase">User Dashboard</h1>
            <p className="font-mono text-xs text-muted-foreground mt-1">// sector: core_profile</p>
          </div>
          <div className="font-mono text-xs text-accent">
            session_status: [active]
            {user && (
              <span className="ml-4 text-muted-foreground">
                user: {user.email}
              </span>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 md:col-span-2">
            <h2 className="text-sm font-bold uppercase mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Active Drills
            </h2>
            <div className="space-y-4">
              <div className="border border-dashed border-border p-4 rounded-md">
                <p className="font-mono text-sm text-muted-foreground italic">No active drills in this sector. Check the topics tab.</p>
              </div>
              <Link href="/">
                <Button variant="secondary" className="w-full">Browse Topics</Button>
              </Link>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-sm font-bold uppercase mb-4">Progression</h2>
            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between">
                <span>Level:</span>
                <span className="text-accent">01</span>
              </div>
              <div className="flex justify-between">
                <span>Experience:</span>
                <span className="text-accent-2">{profile?.xp ?? 0} XP</span>
              </div>
              <div className="w-full bg-muted h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-accent h-full transition-all duration-1000" 
                  style={{ width: `${Math.min((profile?.xp ?? 0) / 100 * 100, 100)}%` }} 
                />
              </div>
              <div className="pt-2 text-[0.65rem] text-muted-foreground uppercase text-center">
                {Math.max(100 - (profile?.xp ?? 0), 0)} XP to next level
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 font-mono text-sm">Loading telemetry...</div>}>
      <DashboardContent />
    </Suspense>
  )
}

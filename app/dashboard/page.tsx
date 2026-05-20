'use client'

import React, { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { ConfirmHero, Card, Button } from 'ui-template'
import Link from 'next/link'
import { useAuth } from '@/lib/auth/auth.context'

function DashboardContent() {
  const searchParams = useSearchParams()
  const { state } = useAuth()
  const user = state.user
  const isRegistered = searchParams.get('registered') === 'true'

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
                <span className="text-accent-2">0 XP</span>
              </div>
              <div className="w-full bg-muted h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-accent h-full transition-all duration-1000" 
                  style={{ width: '0%' }} 
                />
              </div>
              <div className="pt-2 text-[0.65rem] text-muted-foreground uppercase text-center">
                100 XP to next level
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

'use client'

import { Navbar, Footer, ThemeToggle } from 'ui-template'
import { useRouter } from 'next/navigation'

export default function MarketingLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter()
    const links = [
        { label: 'features', href: '#features' },
        { label: 'method', href: '#method' },
        { label: 'topics', href: '#topics' },
        { label: 'pricing', href: '#pricing', title: 'coming soon' },
    ]

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar 
                links={links} 
                themeToggle={<ThemeToggle />}
                onLogin={() => alert('login clicked - auth coming soon')} 
                onRegister={() => router.push('/register')} 
            />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    )
}

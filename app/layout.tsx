import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '../lib/auth/auth.context'

export const metadata: Metadata = {
    title: 'GrokInt — grok it. don\'t cram it.',
    description: 'technical interview preparation for developers',
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" data-theme="dark" suppressHydrationWarning className="h-full antialiased">
        <head>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
                rel="stylesheet"
            />

            {/*
          Theme init script: reads localStorage before React hydrates to prevent
          flash. Must run synchronously before body renders.
        */}
            <script
                dangerouslySetInnerHTML={{
                    __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('grokint-theme');
                  var theme = stored || 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
                }}
            />
        </head>
        <body className="min-h-full flex flex-col selection:bg-accent selection:text-accent-foreground">
            <AuthProvider>
                {children}
            </AuthProvider>
        </body>
        </html>
    )
}

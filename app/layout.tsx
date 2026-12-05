import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Yuaan International Company | Something New Is Coming',
  description:
    'Yuaan International Company is preparing to introduce its next chapter. Stay connected for what is coming next.',
  generator: 'v0.app',
  openGraph: {
    title: 'Yuaan International Company | Something New Is Coming',
    description: 'A new chapter from Yuaan International Company is coming soon.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/yuaan-logo.png',
        type: 'image/png',
      },
    ],
    shortcut: '/yuaan-logo.png',
    apple: '/yuaan-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8faff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

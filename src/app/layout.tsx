import type { Metadata } from 'next'
import { Space_Grotesk, DM_Sans } from 'next/font/google'
import './globals.css'

const heading = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading' })
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: 'Auralyst - Music Analytics',
  description: 'Your music, decoded.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${heading.variable} ${body.variable} font-body bg-background text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}

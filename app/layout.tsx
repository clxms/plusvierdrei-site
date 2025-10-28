import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PLUSVIERDREI – Live Band',
  description: 'Modern • Energetisch • Live – Offizielle Website von PLUSVIERDREI.',
  openGraph: {
    title: 'PLUSVIERDREI',
    description: 'Live Band – Club Vibes on Stage',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}

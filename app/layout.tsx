import type { Metadata, Viewport } from 'next'
import { Montserrat, Orbitron } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap"
});

const orbitron = Orbitron({ 
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap"
});

export const metadata: Metadata = {
  title: 'The Leviathan | Ancient Terror of the Deep',
  description: 'Descend into the abyss and witness the awakening of the ancient Leviathan. An immersive experience into the depths of myth and terror.',
  generator: 'v0.app',
  keywords: ['Leviathan', 'sea monster', 'mythology', 'deep ocean', 'ancient creature'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#050510',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${montserrat.variable} ${orbitron.variable} font-sans antialiased bg-[#050510] text-[#e0f4ff] overflow-x-hidden`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

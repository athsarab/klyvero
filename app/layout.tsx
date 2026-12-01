import React from "react"
import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { siteMetadataBase, socialPreviewImage } from '@/lib/site-config'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  metadataBase: siteMetadataBase,
  title: {
    default: 'Klyvero | Technology That Moves Business Forward',
    template: '%s | Klyvero',
  },
  description:
    'We build professional websites and intelligent business software that help businesses operate smarter, grow faster and serve better.',
  icons: {
    icon: '/lg1.jpeg',
    shortcut: '/lg1.jpeg',
    apple: '/lg1.jpeg',
  },
  openGraph: {
    title: 'Klyvero | Technology That Moves Business Forward',
    description:
      'Professional websites, restaurant and salon POS systems, and custom web applications.',
    siteName: 'Klyvero',
    type: 'website',
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
  twitter: {
    card: socialPreviewImage ? 'summary_large_image' : 'summary',
    title: 'Klyvero | Technology That Moves Business Forward',
    description:
      'Professional websites, restaurant and salon POS systems, and custom web applications.',
    images: socialPreviewImage ? [socialPreviewImage] : undefined,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

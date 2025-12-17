import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Valu Soft - Property Valuation Software',
  description:
    'Property valuation software for real estate appraisal business. Robust and meticulously designed to save your time at every step.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <WhatsAppButton phoneNumber="919327361477" message="Hi, how can I help you?" />
      </body>
    </html>
  )
}

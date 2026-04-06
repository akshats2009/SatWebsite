import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { auth } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'PrepWise — Free SAT, ACT & AP Exam Prep',
  description:
    'Practice SAT, ACT, and AP exam questions with instant feedback, detailed explanations, and personal progress tracking. Free, no credit card required.',
  openGraph: {
    title: 'PrepWise — Free SAT, ACT & AP Exam Prep',
    description: 'Free practice questions and progress tracking for the SAT, ACT, and AP exams.',
    type: 'website',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col bg-white antialiased" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <Navbar userId={session?.user?.id} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

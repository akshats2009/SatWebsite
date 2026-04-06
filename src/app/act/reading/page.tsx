import Link from 'next/link'
import { Metadata } from 'next'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'ACT Reading Practice — PrepWise' }

export default function ACTReadingPage() {
  const topics = ['Literary Narrative', 'Social Studies', 'Humanities', 'Natural Science']
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-slate-400">
        <Link href="/act" className="hover:text-slate-700">ACT</Link>
        <span className="mx-2">›</span>
        <span className="text-slate-700">Reading</span>
      </nav>
      <h1 className="text-4xl font-bold text-slate-900">ACT Reading</h1>
      <p className="mt-2 text-slate-500">40 questions · 35 minutes · Passage-based reading comprehension.</p>
      <div className="mt-6 flex gap-3">
        <Button asChild size="lg" variant="cyan">
          <Link href="/quiz/new?exam=ACT&subject=reading&count=10">Start 10 Questions</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/quiz/new?exam=ACT&subject=reading">Full Practice Set</Link>
        </Button>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {topics.map(t => (
          <div key={t} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800">{t}</div>
        ))}
      </div>
    </div>
  )
}

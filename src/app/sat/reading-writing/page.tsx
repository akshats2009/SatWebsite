import Link from 'next/link'
import { Metadata } from 'next'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'SAT Reading & Writing Practice — PrepWise',
  description: 'Free SAT Reading & Writing practice with questions on grammar, vocabulary, rhetoric, and reading comprehension.',
}

const topics = [
  { name: 'Craft & Structure', description: 'Vocabulary in context, text structure, purpose, and point of view.' },
  { name: 'Information & Ideas', description: 'Central ideas, details, inferences, and quantitative evidence.' },
  { name: 'Expression of Ideas', description: 'Transitions, rhetorical synthesis, and topic sentences.' },
  { name: 'Standard English Conventions', description: 'Grammar, punctuation, and sentence structure.' },
]

export default function SATReadingWritingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-slate-400">
        <Link href="/sat" className="hover:text-slate-700">SAT</Link>
        <span className="mx-2">›</span>
        <span className="text-slate-700">Reading & Writing</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900">SAT Reading & Writing</h1>
        <p className="mt-2 text-slate-500">
          54 questions testing reading comprehension, grammar, and rhetorical skills.
        </p>
      </div>

      <div className="mb-8 flex gap-3">
        <Button asChild size="lg">
          <Link href="/quiz/new?exam=SAT&subject=reading-writing&count=10">Start 10 Questions</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/quiz/new?exam=SAT&subject=reading-writing">Full Practice Set</Link>
        </Button>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-slate-900">Topics Covered</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {topics.map(t => (
          <div key={t.name} className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="font-semibold text-slate-900">{t.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{t.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

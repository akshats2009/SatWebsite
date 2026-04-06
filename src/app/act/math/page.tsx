import Link from 'next/link'
import { Metadata } from 'next'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'ACT Math Practice — PrepWise' }

export default function ACTMathPage() {
  const topics = ['Pre-Algebra', 'Algebra', 'Coordinate Geometry', 'Plane Geometry', 'Trigonometry']
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-slate-400">
        <Link href="/act" className="hover:text-slate-700">ACT</Link>
        <span className="mx-2">›</span>
        <span className="text-slate-700">Math</span>
      </nav>
      <h1 className="text-4xl font-bold text-slate-900">ACT Math</h1>
      <p className="mt-2 text-slate-500">60 questions · 60 minutes · Pre-algebra through trigonometry.</p>
      <div className="mt-6 flex gap-3">
        <Button asChild size="lg" variant="cyan">
          <Link href="/quiz/new?exam=ACT&subject=math&count=10">Start 10 Questions</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/quiz/new?exam=ACT&subject=math">Full Practice Set</Link>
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

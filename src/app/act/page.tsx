import Link from 'next/link'
import { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { EXAM_MAP } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'ACT Prep — PrepWise',
  description: 'Free ACT practice questions for English, Math, Reading, and Science.',
}

const subjects = [
  { id: 'english', name: 'English', desc: 'Grammar, punctuation, and rhetorical skills.', count: 75, time: '45 min', href: '/act/english' },
  { id: 'math', name: 'Math', desc: 'Pre-algebra through trigonometry.', count: 60, time: '60 min', href: '/act/math' },
  { id: 'reading', name: 'Reading', desc: 'Literary, social studies, humanities, and science passages.', count: 40, time: '35 min', href: '/act/reading' },
  { id: 'science', name: 'Science', desc: 'Data interpretation, research summaries, and conflicting viewpoints.', count: 40, time: '35 min', href: '/act/science' },
]

export default function ACTPage() {
  const exam = EXAM_MAP['ACT']
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="inline-block rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
          Score range: {exam.scoreRange}
        </span>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">ACT Practice</h1>
        <p className="mt-2 text-lg text-slate-500">
          Practice all four ACT sections with topic-level questions and instant explanations.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {subjects.map(s => (
          <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">ACT {s.name}</h2>
            <p className="mt-2 text-sm text-slate-500">{s.desc}</p>
            <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
              <span>{s.count} questions</span>
              <span>·</span>
              <span>{s.time}</span>
            </div>
            <div className="mt-5">
              <Button asChild className="w-full" variant="cyan">
                <Link href={s.href}>Practice {s.name}</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h3 className="font-semibold text-slate-900">About the ACT Score</h3>
        <p className="mt-2 text-sm text-slate-500">
          The ACT is scored 1–36 on each section. The composite score is the average of all four sections.
          A composite of 20+ is at the national average; 28+ is competitive for selective colleges.
        </p>
      </div>
    </div>
  )
}

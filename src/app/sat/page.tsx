import Link from 'next/link'
import { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { EXAM_MAP } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'SAT Prep — PrepWise',
  description: 'Free SAT practice questions for Math and Reading & Writing with instant feedback.',
}

const subjects = [
  {
    id: 'math',
    name: 'SAT Math',
    description: 'Algebra, advanced math, problem solving, geometry & trigonometry.',
    topics: ['Algebra', 'Advanced Math', 'Problem Solving & Data Analysis', 'Geometry & Trigonometry'],
    questions: 44,
    time: '70 min',
    href: '/sat/math',
  },
  {
    id: 'reading-writing',
    name: 'Reading & Writing',
    description: 'Craft & structure, information & ideas, expression of ideas, standard English conventions.',
    topics: ['Craft & Structure', 'Information & Ideas', 'Expression of Ideas', 'Standard English Conventions'],
    questions: 54,
    time: '64 min',
    href: '/sat/reading-writing',
  },
]

export default function SATPage() {
  const exam = EXAM_MAP['SAT']
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-10">
        <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          Score range: {exam.scoreRange}
        </span>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">SAT Practice</h1>
        <p className="mt-2 text-lg text-slate-500">
          Practice both SAT sections with real-style questions, instant scoring, and topic-level breakdowns.
        </p>
      </div>

      {/* Subject cards */}
      <div className="grid gap-6 sm:grid-cols-2">
        {subjects.map(s => (
          <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">{s.name}</h2>
            <p className="mt-2 text-sm text-slate-500">{s.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.topics.map(t => (
                <span key={t} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
              <span>{s.questions} questions (real exam)</span>
              <span>·</span>
              <span>{s.time}</span>
            </div>
            <div className="mt-5">
              <Button asChild className="w-full">
                <Link href={s.href}>Practice {s.name}</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Score info */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h3 className="font-semibold text-slate-900">About the SAT Score</h3>
        <p className="mt-2 text-sm text-slate-500">
          The SAT is scored on a 400–1600 scale. Each section (Math and Reading & Writing)
          contributes 200–800 points. A score of 1200+ is generally considered competitive for many four-year colleges.
        </p>
      </div>
    </div>
  )
}

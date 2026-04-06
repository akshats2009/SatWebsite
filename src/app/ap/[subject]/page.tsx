import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { EXAM_MAP } from '@/lib/constants'

interface Props {
  params: Promise<{ subject: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject } = await params
  const subjectConfig = EXAM_MAP['AP'].subjects.find(s => s.id === subject)
  if (!subjectConfig) return {}
  return {
    title: `AP ${subjectConfig.name} Practice — PrepWise`,
    description: `Free AP ${subjectConfig.name} practice questions with instant feedback.`,
  }
}

export function generateStaticParams() {
  return EXAM_MAP['AP'].subjects.map(s => ({ subject: s.id }))
}

export default async function APSubjectPage({ params }: Props) {
  const { subject } = await params
  const subjectConfig = EXAM_MAP['AP'].subjects.find(s => s.id === subject)
  if (!subjectConfig) notFound()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-slate-400">
        <Link href="/ap" className="hover:text-slate-700">AP Exams</Link>
        <span className="mx-2">›</span>
        <span className="text-slate-700">{subjectConfig.name}</span>
      </nav>

      <div className="mb-8">
        <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
          AP Exam · Score 1–5
        </span>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">AP {subjectConfig.name}</h1>
        <p className="mt-2 text-slate-500">{subjectConfig.description}</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        <Button asChild size="lg" variant="success">
          <Link href={`/quiz/new?exam=AP&subject=${subject}&count=10`}>Start 10 Questions</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href={`/quiz/new?exam=AP&subject=${subject}`}>Full Practice Set</Link>
        </Button>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-slate-900">Topics Covered</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {subjectConfig.topics.map(t => (
          <div key={t} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800">{t}</div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm text-slate-500">
          <strong className="text-slate-700">Exam format:</strong>{' '}
          {subjectConfig.questionCount} questions · {subjectConfig.timeLimit} minutes (real exam).
          This practice session uses real-style multiple choice questions.
        </p>
      </div>
    </div>
  )
}

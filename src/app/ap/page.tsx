import Link from 'next/link'
import { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { EXAM_MAP } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'AP Exam Prep — PrepWise',
  description: 'Free AP practice questions for Calculus AB, Biology, US History, Chemistry, and more.',
}

export default function APPage() {
  const exam = EXAM_MAP['AP']
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Score range: {exam.scoreRange}
        </span>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">AP Exam Practice</h1>
        <p className="mt-2 text-lg text-slate-500">
          Practice questions for popular AP subjects to help you earn college credit.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {exam.subjects.map(s => (
          <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">AP {s.name}</h2>
            <p className="mt-2 text-sm text-slate-500">{s.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.topics.slice(0, 3).map(t => (
                <span key={t} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t}</span>
              ))}
            </div>
            <div className="mt-5">
              <Button asChild className="w-full" variant="success">
                <Link href={`/ap/${s.id}`}>Practice {s.name}</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h3 className="font-semibold text-slate-900">About AP Scores</h3>
        <p className="mt-2 text-sm text-slate-500">
          AP exams are scored 1–5. A score of 3 or higher is generally considered passing,
          and many colleges grant credit for scores of 4 or 5. Scores vary by subject and institution.
        </p>
      </div>
    </div>
  )
}

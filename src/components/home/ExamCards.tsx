import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { EXAM_CONFIGS } from '@/lib/constants'

const examColors: Record<string, { bg: string; text: string; border: string }> = {
  SAT: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  ACT: { bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200' },
  AP: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
}

const examBtns: Record<string, string> = {
  SAT: '/sat',
  ACT: '/act',
  AP: '/ap',
}

export function ExamCards() {
  return (
    <section id="exams" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">Choose your exam</h2>
          <p className="mt-2 text-slate-500">
            Targeted practice for every major college admissions test.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {EXAM_CONFIGS.map(exam => {
            const colors = examColors[exam.id]
            return (
              <div
                key={exam.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <span
                  className={`inline-block rounded-lg px-2.5 py-1 text-xs font-bold ${colors.bg} ${colors.text} ${colors.border} border`}
                >
                  {exam.id}
                </span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{exam.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{exam.description}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
                  <span>Score: {exam.scoreRange}</span>
                  <span>·</span>
                  <span>{exam.subjects.length} sections</span>
                </div>
                <div className="mt-5">
                  <Button asChild className="w-full" variant={exam.id === 'SAT' ? 'default' : exam.id === 'ACT' ? 'cyan' : 'success'}>
                    <Link href={examBtns[exam.id]}>Start Practicing</Link>
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

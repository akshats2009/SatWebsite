'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { QuizResult, AnswerLabel } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { getGrade } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function ResultsPage() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const router = useRouter()
  const [result, setResult] = useState<QuizResult | null>(null)

  useEffect(() => {
    const raw = sessionStorage.getItem(`result_${sessionId}`)
    if (raw) {
      setResult(JSON.parse(raw))
    }
  }, [sessionId])

  if (!result) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
        <p className="text-slate-500">Results not found.</p>
        <Button asChild variant="outline">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    )
  }

  const grade = getGrade(result.percentage)
  const topicEntries = Object.entries(result.topicScores).sort(
    (a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total)
  )

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {/* Score hero */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
          {result.exam} · {result.subject.replace(/-/g, ' ')}
        </p>
        <div className="my-4 text-7xl font-bold" style={{ color: grade.color }}>
          {result.percentage}%
        </div>
        <div className="text-2xl font-semibold text-slate-900">
          {result.score} / {result.total} correct
        </div>
        <div
          className="mx-auto mt-3 w-fit rounded-full px-4 py-1.5 text-sm font-bold text-white"
          style={{ backgroundColor: grade.color }}
        >
          Grade: {grade.grade}
        </div>
      </div>

      {/* Topic breakdown */}
      {topicEntries.length > 0 && (
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Performance by Topic</h2>
          <div className="flex flex-col gap-3">
            {topicEntries.map(([topic, score]) => {
              const pct = Math.round((score.correct / score.total) * 100)
              return (
                <div key={topic}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-slate-700">{topic}</span>
                    <span className="font-semibold text-slate-900">{pct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: pct >= 70 ? '#10B981' : pct >= 50 ? '#F59E0B' : '#EF4444',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Question review */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Question Review</h2>
        <div className="flex flex-col gap-4">
          {result.questions.map((q, i) => {
            const userAnswer = result.answers[q.id] as AnswerLabel | undefined
            const isCorrect = userAnswer === q.correctAnswer
            return (
              <div
                key={q.id}
                className={cn(
                  'rounded-xl border p-4 text-sm',
                  isCorrect ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'
                )}
              >
                <p className="font-medium text-slate-900">
                  <span className="mr-2 text-slate-400">Q{i + 1}.</span>
                  {q.prompt.slice(0, 100)}{q.prompt.length > 100 ? '…' : ''}
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className={isCorrect ? 'text-emerald-700' : 'text-red-700'}>
                    {isCorrect ? '✓' : '✗'} Your answer: {userAnswer ?? 'Skipped'}
                  </span>
                  {!isCorrect && (
                    <span className="text-emerald-700">Correct: {q.correctAnswer}</span>
                  )}
                </div>
                {!isCorrect && (
                  <p className="mt-2 text-slate-500">{q.explanation}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href={`/quiz/new?exam=${result.exam}&subject=${result.subject}&count=10`}>
            Retry
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href={`/${result.exam.toLowerCase()}`}>Back to {result.exam}</Link>
        </Button>
        <Button asChild variant="ghost" size="lg">
          <Link href="/dashboard">Dashboard</Link>
        </Button>
      </div>
    </div>
  )
}

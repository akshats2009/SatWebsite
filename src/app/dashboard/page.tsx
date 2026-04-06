'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getResultsFromStorage, getWeakTopics } from '@/lib/quiz-engine'
import { QuizResult, Exam } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { formatDate, formatPercentage } from '@/lib/utils'
import { getGrade } from '@/lib/constants'

export default function DashboardPage() {
  const [results, setResults] = useState<QuizResult[]>([])

  useEffect(() => {
    setResults(getResultsFromStorage())
  }, [])

  const totalQuestions = results.reduce((s, r) => s + r.total, 0)
  const totalCorrect = results.reduce((s, r) => s + r.score, 0)
  const overallPct = formatPercentage(totalCorrect, totalQuestions)

  // Group by exam
  const byExam: Record<string, QuizResult[]> = {}
  for (const r of results) {
    if (!byExam[r.exam]) byExam[r.exam] = []
    byExam[r.exam].push(r)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-slate-500">Your practice history and performance insights.</p>
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-lg font-medium text-slate-700">No quiz history yet</p>
          <p className="mt-2 text-sm text-slate-500">
            Take your first practice quiz to see your progress here.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild>
              <Link href="/sat">Start SAT Practice</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/act">Start ACT Practice</Link>
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Overall stats */}
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500">Total Questions</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{totalQuestions}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500">Overall Accuracy</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{overallPct}%</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500">Quizzes Completed</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{results.length}</p>
            </div>
          </div>

          {/* Per-exam performance */}
          {Object.entries(byExam).map(([exam, examResults]) => {
            const examCorrect = examResults.reduce((s, r) => s + r.score, 0)
            const examTotal = examResults.reduce((s, r) => s + r.total, 0)
            const examPct = formatPercentage(examCorrect, examTotal)
            const weak = getWeakTopics(examResults, exam as Exam, examResults[0].subject)
              .slice(0, 3)

            return (
              <div key={exam} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-slate-900">{exam}</h2>
                  <span className="text-2xl font-bold text-slate-900">{examPct}%</span>
                </div>

                {/* Subject breakdown */}
                <div className="flex flex-col gap-2 mb-4">
                  {[...new Set(examResults.map(r => r.subject))].map(subject => {
                    const subResults = examResults.filter(r => r.subject === subject)
                    const subCorrect = subResults.reduce((s, r) => s + r.score, 0)
                    const subTotal = subResults.reduce((s, r) => s + r.total, 0)
                    const subPct = formatPercentage(subCorrect, subTotal)
                    return (
                      <div key={subject}>
                        <div className="mb-1 flex justify-between text-sm">
                          <span className="capitalize text-slate-700">{subject.replace(/-/g, ' ')}</span>
                          <span className="font-semibold">{subPct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{ width: `${subPct}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Weak topics */}
                {weak.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Weak Areas</p>
                    <div className="flex flex-wrap gap-2">
                      {weak.map(w => (
                        <span key={w.topic} className="rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs text-red-700">
                          {w.topic} — {w.accuracy}%
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}

          {/* Recent sessions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent Sessions</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <th className="pb-2 pr-4">Exam</th>
                    <th className="pb-2 pr-4">Subject</th>
                    <th className="pb-2 pr-4">Score</th>
                    <th className="pb-2 pr-4">Grade</th>
                    <th className="pb-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {results.slice(0, 10).map(r => {
                    const grade = getGrade(r.percentage)
                    return (
                      <tr key={r.sessionId} className="border-b border-slate-50">
                        <td className="py-2 pr-4 font-medium text-slate-900">{r.exam}</td>
                        <td className="py-2 pr-4 capitalize text-slate-600">{r.subject.replace(/-/g, ' ')}</td>
                        <td className="py-2 pr-4 font-semibold text-slate-900">{r.percentage}%</td>
                        <td className="py-2 pr-4">
                          <span
                            className="rounded-full px-2 py-0.5 text-xs font-bold text-white"
                            style={{ backgroundColor: grade.color }}
                          >
                            {grade.grade}
                          </span>
                        </td>
                        <td className="py-2 text-slate-400">{formatDate(r.completedAt)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

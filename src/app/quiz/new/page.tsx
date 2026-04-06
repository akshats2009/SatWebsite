'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { getQuestions } from '@/data/index'
import { Exam } from '@/lib/types'
import { useQuizSession } from '@/hooks/useQuizSession'
import { QuestionCard } from '@/components/quiz/QuestionCard'
import { QuizProgress } from '@/components/quiz/QuizProgress'
import { ExplanationPanel } from '@/components/quiz/ExplanationPanel'
import { Button } from '@/components/ui/button'
import { QuizResult } from '@/lib/types'

function QuizRunner({ exam, subject, count }: { exam: Exam; subject: string; count: number }) {
  const questions = getQuestions(exam, subject, count)
  const router = useRouter()
  const [result, setResult] = useState<QuizResult | null>(null)

  const {
    session,
    currentQuestion,
    currentAnswer,
    isAnswered,
    isLastQuestion,
    progress,
    selectAnswer,
    goNext,
    goPrev,
    finishQuiz,
  } = useQuizSession(exam, subject, questions)

  if (!currentQuestion) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-slate-500">No questions found for this subject.</p>
      </div>
    )
  }

  if (result) {
    // Redirect to a results summary — store result in sessionStorage for the results page
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(`result_${result.sessionId}`, JSON.stringify(result))
      router.push(`/quiz/results/${result.sessionId}`)
    }
    return null
  }

  function handleFinish() {
    const r = finishQuiz()
    setResult(r)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-sm font-medium text-slate-700">
          {exam} · {subject.replace(/-/g, ' ')}
        </div>
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          ✕ Quit
        </Button>
      </div>

      <QuizProgress
        current={session.currentIndex}
        total={session.questions.length}
        answered={Object.keys(session.answers).length}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={currentAnswer}
          revealed={isAnswered}
          onSelect={selectAnswer}
        />

        {isAnswered && (
          <ExplanationPanel
            question={currentQuestion}
            selectedAnswer={currentAnswer}
          />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Button
          variant="outline"
          onClick={goPrev}
          disabled={session.currentIndex === 0}
        >
          ← Previous
        </Button>

        <div className="flex gap-2">
          {!isAnswered && (
            <p className="text-sm text-slate-400 self-center">Select an answer</p>
          )}
          {isAnswered && !isLastQuestion && (
            <Button onClick={goNext}>
              Next →
            </Button>
          )}
          {isAnswered && isLastQuestion && (
            <Button onClick={handleFinish} variant="success">
              Finish Quiz
            </Button>
          )}
        </div>
      </div>

      {/* Question navigator */}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {session.questions.map((q, i) => {
          const answered = Boolean(session.answers[q.id])
          const isCurrent = i === session.currentIndex
          return (
            <button
              key={q.id}
              onClick={() => {
                // navigate to question
              }}
              className={`h-8 w-8 rounded-lg text-xs font-semibold transition-colors ${
                isCurrent
                  ? 'bg-indigo-600 text-white'
                  : answered
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {i + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function NewQuizPage() {
  const params = useSearchParams()
  const exam = (params.get('exam') as Exam) || 'SAT'
  const subject = params.get('subject') || 'math'
  const count = parseInt(params.get('count') || '10', 10)

  return (
    <QuizRunner exam={exam} subject={subject} count={count} />
  )
}

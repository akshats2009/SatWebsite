'use client'

import { useState, useCallback } from 'react'
import { QuizSession, Question, AnswerLabel } from '@/lib/types'
import { createQuizSession, scoreQuiz, saveResultToStorage } from '@/lib/quiz-engine'

export function useQuizSession(
  exam: Parameters<typeof createQuizSession>[0],
  subject: string,
  questions: Question[],
  timeLimit?: number
) {
  const [session, setSession] = useState<QuizSession>(() =>
    createQuizSession(exam, subject, questions, timeLimit)
  )
  const [isCompleted, setIsCompleted] = useState(false)

  const currentQuestion = session.questions[session.currentIndex]
  const currentAnswer = session.answers[currentQuestion?.id]
  const isAnswered = Boolean(currentAnswer)
  const isLastQuestion = session.currentIndex === session.questions.length - 1
  const progress = Math.round(
    (Object.keys(session.answers).length / session.questions.length) * 100
  )

  const selectAnswer = useCallback((label: AnswerLabel) => {
    if (!currentQuestion) return
    setSession(prev => ({
      ...prev,
      answers: { ...prev.answers, [currentQuestion.id]: label },
    }))
  }, [currentQuestion])

  const goNext = useCallback(() => {
    setSession(prev => ({
      ...prev,
      currentIndex: Math.min(prev.currentIndex + 1, prev.questions.length - 1),
    }))
  }, [])

  const goPrev = useCallback(() => {
    setSession(prev => ({
      ...prev,
      currentIndex: Math.max(prev.currentIndex - 1, 0),
    }))
  }, [])

  const goToQuestion = useCallback((index: number) => {
    setSession(prev => ({
      ...prev,
      currentIndex: Math.max(0, Math.min(index, prev.questions.length - 1)),
    }))
  }, [])

  const finishQuiz = useCallback(() => {
    const result = scoreQuiz(session)
    saveResultToStorage(result)
    setIsCompleted(true)
    return result
  }, [session])

  return {
    session,
    currentQuestion,
    currentAnswer,
    isAnswered,
    isLastQuestion,
    isCompleted,
    progress,
    selectAnswer,
    goNext,
    goPrev,
    goToQuestion,
    finishQuiz,
  }
}

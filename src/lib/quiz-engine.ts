import { Question, QuizSession, QuizResult, TopicScore, Exam, AnswerLabel } from './types'
import { formatPercentage, generateId } from './utils'

export function createQuizSession(
  exam: Exam,
  subject: string,
  questions: Question[],
  timeLimit?: number
): QuizSession {
  return {
    id: generateId(),
    exam,
    subject,
    questions,
    answers: {},
    currentIndex: 0,
    startedAt: new Date().toISOString(),
    timeLimit,
  }
}

export function scoreQuiz(session: QuizSession): QuizResult {
  let correct = 0
  const topicScores: Record<string, TopicScore> = {}

  for (const question of session.questions) {
    const answer = session.answers[question.id]
    const isCorrect = answer === question.correctAnswer

    if (isCorrect) correct++

    if (!topicScores[question.topic]) {
      topicScores[question.topic] = { correct: 0, total: 0 }
    }
    topicScores[question.topic].total++
    if (isCorrect) topicScores[question.topic].correct++
  }

  const total = session.questions.length

  return {
    sessionId: session.id,
    exam: session.exam,
    subject: session.subject,
    score: correct,
    total,
    percentage: formatPercentage(correct, total),
    topicScores,
    questions: session.questions,
    answers: session.answers,
    completedAt: new Date().toISOString(),
  }
}

// localStorage key helpers
export const STORAGE_KEYS = {
  sessions: 'prepwise_sessions',
  results: 'prepwise_results',
}

export function saveResultToStorage(result: QuizResult) {
  if (typeof window === 'undefined') return
  const existing = getResultsFromStorage()
  const updated = [result, ...existing].slice(0, 50) // keep last 50
  localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(updated))
}

export function getResultsFromStorage(): QuizResult[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.results)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function getWeakTopics(
  results: QuizResult[],
  exam: Exam,
  subject: string
): Array<{ topic: string; accuracy: number }> {
  const topicAgg: Record<string, { correct: number; total: number }> = {}

  for (const result of results) {
    if (result.exam !== exam || result.subject !== subject) continue
    for (const [topic, score] of Object.entries(result.topicScores)) {
      if (!topicAgg[topic]) topicAgg[topic] = { correct: 0, total: 0 }
      topicAgg[topic].correct += score.correct
      topicAgg[topic].total += score.total
    }
  }

  return Object.entries(topicAgg)
    .map(([topic, { correct, total }]) => ({
      topic,
      accuracy: formatPercentage(correct, total),
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
}

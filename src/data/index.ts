import { Question, Exam } from '@/lib/types'
import { satMathQuestions } from './sat/math'
import { satReadingWritingQuestions } from './sat/reading-writing'
import { actEnglishQuestions } from './act/english'
import { actMathQuestions } from './act/math'
import { actReadingQuestions } from './act/reading'
import { actScienceQuestions } from './act/science'
import { apCalculusABQuestions } from './ap/calculus-ab'
import { apBiologyQuestions } from './ap/biology'
import { apUSHistoryQuestions } from './ap/us-history'
import { apChemistryQuestions } from './ap/chemistry'

export const ALL_QUESTIONS: Question[] = [
  ...satMathQuestions,
  ...satReadingWritingQuestions,
  ...actEnglishQuestions,
  ...actMathQuestions,
  ...actReadingQuestions,
  ...actScienceQuestions,
  ...apCalculusABQuestions,
  ...apBiologyQuestions,
  ...apUSHistoryQuestions,
  ...apChemistryQuestions,
]

export function getQuestions(
  exam: Exam,
  subject: string,
  count?: number
): Question[] {
  const filtered = ALL_QUESTIONS.filter(
    q => q.exam === exam && q.subject === subject
  )
  if (!count || count >= filtered.length) return filtered
  // Shuffle and return requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find(q => q.id === id)
}

export function getTopicsForSubject(exam: Exam, subject: string): string[] {
  const questions = ALL_QUESTIONS.filter(
    q => q.exam === exam && q.subject === subject
  )
  return [...new Set(questions.map(q => q.topic))]
}

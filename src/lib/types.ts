export type Exam = 'SAT' | 'ACT' | 'AP'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type AnswerLabel = 'A' | 'B' | 'C' | 'D'

export interface AnswerChoice {
  label: AnswerLabel
  text: string
}

export interface Question {
  id: string
  exam: Exam
  subject: string
  topic: string
  difficulty: Difficulty
  prompt: string
  choices: AnswerChoice[]
  correctAnswer: AnswerLabel
  explanation: string
}

export interface QuizSession {
  id: string
  exam: Exam
  subject: string
  questions: Question[]
  answers: Record<string, AnswerLabel>
  currentIndex: number
  startedAt: string
  completedAt?: string
  timeLimit?: number // seconds
}

export interface TopicScore {
  correct: number
  total: number
}

export interface QuizResult {
  sessionId: string
  exam: Exam
  subject: string
  score: number
  total: number
  percentage: number
  topicScores: Record<string, TopicScore>
  questions: Question[]
  answers: Record<string, AnswerLabel>
  completedAt: string
}

export interface RecentAttempt {
  id: string
  exam: string
  subject: string
  score: number
  total: number
  percentage: number
  completedAt: string
}

export interface SubjectConfig {
  id: string
  name: string
  description: string
  questionCount: number
  timeLimit: number // minutes
  topics: string[]
}

export interface ExamConfig {
  id: Exam
  name: string
  description: string
  scoreRange: string
  color: string
  subjects: SubjectConfig[]
}

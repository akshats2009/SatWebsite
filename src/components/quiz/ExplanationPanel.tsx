import { Question, AnswerLabel } from '@/lib/types'

interface ExplanationPanelProps {
  question: Question
  selectedAnswer?: AnswerLabel
}

export function ExplanationPanel({ question, selectedAnswer }: ExplanationPanelProps) {
  const isCorrect = selectedAnswer === question.correctAnswer

  return (
    <div className={`mt-6 rounded-xl border-l-4 p-4 ${isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-red-400 bg-red-50'}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm font-semibold">
          {isCorrect ? '✓ Correct!' : `✗ Incorrect — the answer is ${question.correctAnswer}`}
        </span>
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{question.explanation}</p>
    </div>
  )
}

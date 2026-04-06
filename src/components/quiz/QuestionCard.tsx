'use client'

import { Question, AnswerLabel } from '@/lib/types'
import { cn } from '@/lib/utils'

interface QuestionCardProps {
  question: Question
  selectedAnswer?: AnswerLabel
  revealed: boolean
  onSelect: (label: AnswerLabel) => void
}

export function QuestionCard({ question, selectedAnswer, revealed, onSelect }: QuestionCardProps) {
  return (
    <div>
      {/* Question prompt */}
      <div className="mb-6">
        <p className="whitespace-pre-line text-lg font-medium text-slate-900 leading-relaxed">
          {question.prompt}
        </p>
      </div>

      {/* Answer choices */}
      <div className="flex flex-col gap-3">
        {question.choices.map(choice => {
          const isSelected = selectedAnswer === choice.label
          const isCorrect = choice.label === question.correctAnswer
          const isWrong = revealed && isSelected && !isCorrect

          let stateClass = 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50'

          if (revealed) {
            if (isCorrect) {
              stateClass = 'border-emerald-400 bg-emerald-50 text-emerald-900'
            } else if (isWrong) {
              stateClass = 'border-red-400 bg-red-50 text-red-900'
            } else {
              stateClass = 'border-slate-200 bg-white text-slate-400'
            }
          } else if (isSelected) {
            stateClass = 'border-indigo-500 bg-indigo-50 text-indigo-900'
          }

          return (
            <button
              key={choice.label}
              onClick={() => !revealed && onSelect(choice.label)}
              disabled={revealed}
              className={cn(
                'flex w-full items-start gap-4 rounded-xl border-2 px-4 py-3 text-left text-sm transition-all duration-150',
                stateClass,
                !revealed && 'cursor-pointer'
              )}
            >
              <span className={cn(
                'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold',
                revealed && isCorrect ? 'border-emerald-500 bg-emerald-500 text-white' :
                revealed && isWrong ? 'border-red-500 bg-red-500 text-white' :
                isSelected ? 'border-indigo-500 bg-indigo-500 text-white' :
                'border-slate-300 text-slate-500'
              )}>
                {choice.label}
              </span>
              <span className="pt-0.5 leading-relaxed">{choice.text}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

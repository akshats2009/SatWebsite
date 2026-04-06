import { Progress } from '@/components/ui/progress'

interface QuizProgressProps {
  current: number
  total: number
  answered: number
}

export function QuizProgress({ current, total, answered }: QuizProgressProps) {
  const progressPct = Math.round((answered / total) * 100)
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
        <span>Question {current + 1} of {total}</span>
        <span>{answered} answered</span>
      </div>
      <Progress value={progressPct} />
    </div>
  )
}

'use client'

import { useTimer } from '@/hooks/useTimer'
import { useEffect } from 'react'
import { cn } from '@/lib/utils'

interface QuizTimerProps {
  totalSeconds: number
  onExpire: () => void
  running: boolean
}

export function QuizTimer({ totalSeconds, onExpire, running }: QuizTimerProps) {
  const { secondsLeft, formatted, start, stop } = useTimer(totalSeconds, onExpire)

  useEffect(() => {
    if (running) start()
    else stop()
  }, [running, start, stop])

  const isLow = secondsLeft < 60

  return (
    <div className={cn(
      'flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-mono font-semibold',
      isLow ? 'border-red-200 bg-red-50 text-red-700' : 'border-slate-200 bg-slate-50 text-slate-700'
    )}>
      <span>⏱</span>
      <span>{formatted}</span>
    </div>
  )
}

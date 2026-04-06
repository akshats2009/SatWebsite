import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Free · No sign-up required to practice
          </span>
          <h1 className="mt-5 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Ace your SAT, ACT,<br className="hidden sm:block" /> or AP exam.
          </h1>
          <p className="mt-5 text-lg text-slate-500">
            Practice questions with instant feedback, detailed explanations,
            and personal progress tracking — all free.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link href="/sat">Start SAT Practice</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#exams">Browse All Exams</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

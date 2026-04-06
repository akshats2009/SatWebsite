const features = [
  {
    icon: '⚡',
    title: 'Instant Feedback',
    description:
      'See whether your answer is correct immediately, with a detailed explanation for every question.',
  },
  {
    icon: '📊',
    title: 'Track Your Progress',
    description:
      'Your quiz history, weak topics, and score trends are saved so you can see improvement over time.',
  },
  {
    icon: '🎯',
    title: 'Topic-Level Insights',
    description:
      'Identify exactly which topics you need to work on — down to Algebra, Punctuation, or Cell Biology.',
  },
  {
    icon: '⏱',
    title: 'Timed Practice',
    description:
      'Simulate real test conditions with per-section time limits to build speed and stamina.',
  },
  {
    icon: '📚',
    title: 'Comprehensive Coverage',
    description:
      'SAT Math & Reading/Writing, all four ACT sections, and 5+ AP subjects — all in one place.',
  },
  {
    icon: '🆓',
    title: '100% Free',
    description:
      'No subscriptions, no paywalls. All practice questions and progress tracking are completely free.',
  },
]

export function FeatureGrid() {
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">Everything you need to prepare</h2>
          <p className="mt-2 text-slate-500">
            Simple tools that keep you focused on learning, not on the platform.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(f => (
            <div key={f.title} className="rounded-2xl border border-slate-200 p-6">
              <span className="text-2xl">{f.icon}</span>
              <h3 className="mt-3 text-base font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-1.5 text-sm text-slate-500">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

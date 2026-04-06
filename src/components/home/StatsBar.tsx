const stats = [
  { value: '100+', label: 'Practice Questions' },
  { value: 'SAT + ACT + AP', label: 'Exams Covered' },
  { value: 'Instant', label: 'Score Feedback' },
  { value: 'Free', label: 'Always' },
]

export function StatsBar() {
  return (
    <section className="border-b border-t border-slate-200 bg-slate-50 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className="mt-1 text-sm text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

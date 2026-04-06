import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <Link href="/" className="text-lg font-bold text-slate-900">
              PrepWise
            </Link>
            <p className="mt-1 text-sm text-slate-500">
              Free SAT, ACT & AP exam prep
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
            <Link href="/sat" className="hover:text-slate-900">SAT</Link>
            <Link href="/act" className="hover:text-slate-900">ACT</Link>
            <Link href="/ap" className="hover:text-slate-900">AP Exams</Link>
            <Link href="/dashboard" className="hover:text-slate-900">Dashboard</Link>
          </nav>
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} PrepWise. Built to help students succeed.
        </p>
      </div>
    </footer>
  )
}

import Link from "next/link";
import { GraduationCap, BookOpen, PenSquare, ClipboardList, BarChart2, Sparkles, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  {
    icon: BookOpen,
    title: "Structured Lessons",
    description:
      "Clear, focused lessons for every SAT topic — Algebra, Advanced Math, Reading, Grammar, and more. Learn the concepts before you practice them.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: PenSquare,
    title: "Targeted Practice",
    description:
      "Drill specific topics or mix them up. Get instant feedback with detailed explanations for every question.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: ClipboardList,
    title: "Full Practice Tests",
    description:
      "Timed, adaptive full-length SAT tests that mirror the real exam. See your score report in minutes.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: BarChart2,
    title: "Progress Tracking",
    description:
      "Visualize your score history, see your topic mastery, and always know exactly what to study next.",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    icon: Sparkles,
    title: "AI Tutor",
    description:
      "Stuck on a question? Get a Socratic hint or a full explanation from an AI tutor — available 24/7.",
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
  {
    icon: GraduationCap,
    title: "Digital SAT Ready",
    description:
      "Built for the new Digital SAT format — adaptive modules, grid-in questions, and reading passages included.",
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
];

const WHAT_YOU_GET = [
  "Lessons for all 8 SAT topic areas",
  "500+ practice questions with explanations",
  "Full-length adaptive practice tests",
  "AI-powered hints and tutoring",
  "Score history and topic mastery dashboard",
  "Personalized weak-area recommendations",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-bold text-gray-900">SAT Prep</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get started free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 mb-8">
          <Sparkles className="h-4 w-4" />
          AI-powered Digital SAT prep
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Score higher on the SAT.
          <br />
          <span className="text-blue-600">Guaranteed.</span>
        </h1>
        <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto">
          Structured lessons, adaptive practice, full timed tests, and an AI tutor that explains every concept — all in one place.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href="/signup">
            <Button size="lg" className="gap-2">
              Start studying free
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">Sign in</Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">Everything you need to succeed</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              We cover the entire Digital SAT — from concept to score report.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <Card key={f.title} className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className={`inline-flex rounded-lg p-2.5 ${f.bg} mb-4`}>
                      <Icon className={`h-6 w-6 ${f.color}`} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                    <p className="text-sm text-gray-500">{f.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Your complete SAT prep toolkit
              </h2>
              <p className="mt-4 text-gray-500">
                We built exactly what high-achieving students need — no filler, no fluff. Every feature is designed to improve your score efficiently.
              </p>
              <ul className="mt-8 space-y-3">
                {WHAT_YOU_GET.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/signup">
                  <Button size="lg">Create your free account</Button>
                </Link>
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 p-8 space-y-4">
              <div className="rounded-xl bg-white shadow-sm p-4">
                <p className="text-xs font-medium text-gray-500 mb-2">Latest score</p>
                <p className="text-4xl font-bold text-gray-900">1380</p>
                <p className="text-sm text-gray-500 mt-1">Math 720 · R&amp;W 660</p>
              </div>
              <div className="rounded-xl bg-white shadow-sm p-4">
                <p className="text-xs font-medium text-gray-500 mb-2">Topic mastery</p>
                <div className="space-y-2">
                  {[
                    { name: "Algebra", pct: 92 },
                    { name: "Advanced Math", pct: 78 },
                    { name: "Words in Context", pct: 65 },
                  ].map((t) => (
                    <div key={t.name} className="flex items-center gap-2 text-sm">
                      <span className="w-36 text-gray-600">{t.name}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${t.pct}%` }}
                        />
                      </div>
                      <span className="text-gray-500">{t.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to raise your score?</h2>
          <p className="mt-4 text-blue-100 max-w-lg mx-auto">
            Join thousands of students using AI-powered prep to reach their target SAT score.
          </p>
          <div className="mt-8">
            <Link href="/signup">
              <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-blue-50">
                Get started — it&apos;s free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-blue-500" />
            <span>SAT Prep</span>
          </div>
          <p>Built to help every student succeed.</p>
        </div>
      </footer>
    </div>
  );
}

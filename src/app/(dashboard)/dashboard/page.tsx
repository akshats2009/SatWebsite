import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookOpen, PenSquare, ClipboardList, TrendingUp, Target, Zap } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  const userId = session!.user.id;

  const [
    latestAttempt,
    practiceCount,
    lessonsCompleted,
    totalLessons,
    weakTopics,
  ] = await Promise.all([
    prisma.testAttempt.findFirst({
      where: { userId, status: "completed" },
      orderBy: { completedAt: "desc" },
      include: { test: true },
    }),
    prisma.practiceSession.count({ where: { userId, status: "completed" } }),
    prisma.lessonCompletion.count({ where: { userId } }),
    prisma.lesson.count(),
    prisma.topicMastery.findMany({
      where: { userId, questionsSeen: { gte: 3 }, accuracy: { lt: 0.7 } },
      include: { topic: { include: { subject: true } } },
      orderBy: { accuracy: "asc" },
      take: 3,
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here&apos;s your study overview.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Latest SAT Score</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              {latestAttempt?.totalScore ?? "—"}
            </div>
            {latestAttempt && (
              <p className="text-xs text-gray-500 mt-1">
                Math: {latestAttempt.mathScore} · R&W: {latestAttempt.rwScore}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Lessons Completed</CardTitle>
            <BookOpen className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{lessonsCompleted}</div>
            <p className="text-xs text-gray-500 mt-1">of {totalLessons} total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Practice Sessions</CardTitle>
            <PenSquare className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{practiceCount}</div>
            <p className="text-xs text-gray-500 mt-1">sessions completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Weak Areas</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{weakTopics.length}</div>
            <p className="text-xs text-gray-500 mt-1">topics to review</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Study</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/practice">
              <Button className="w-full justify-start gap-3" variant="outline">
                <PenSquare className="h-4 w-4 text-purple-500" />
                Start a practice session
              </Button>
            </Link>
            <Link href="/learn">
              <Button className="w-full justify-start gap-3" variant="outline">
                <BookOpen className="h-4 w-4 text-green-500" />
                Continue a lesson
              </Button>
            </Link>
            <Link href="/tests">
              <Button className="w-full justify-start gap-3" variant="outline">
                <ClipboardList className="h-4 w-4 text-blue-500" />
                Take a full practice test
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Weak Areas */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Focus Areas</CardTitle>
          </CardHeader>
          <CardContent>
            {weakTopics.length === 0 ? (
              <div className="text-center py-6 text-gray-400">
                <Zap className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">
                  {practiceCount === 0
                    ? "Complete some practice to see your weak areas."
                    : "Great work — no major weak areas yet!"}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {weakTopics.map((tm) => (
                  <div key={tm.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{tm.topic.name}</p>
                      <p className="text-xs text-gray-500">{tm.topic.subject.name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="warning">
                        {Math.round(tm.accuracy * 100)}% accuracy
                      </Badge>
                      <Link href={`/practice?topic=${tm.topic.slug}`}>
                        <Button size="sm" variant="ghost">Practice</Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

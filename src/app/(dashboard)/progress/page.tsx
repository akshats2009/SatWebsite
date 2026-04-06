import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart2, TrendingUp, BookCheck, Target } from "lucide-react";
import { formatDate } from "@/lib/utils";

const MASTERY_COLORS: Record<string, string> = {
  not_started: "secondary",
  learning: "warning",
  practicing: "default",
  mastered: "success",
};

const MASTERY_LABELS: Record<string, string> = {
  not_started: "Not started",
  learning: "Learning",
  practicing: "Practicing",
  mastered: "Mastered",
};

export default async function ProgressPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  const userId = session!.user.id;

  const [scoreHistory, topicMastery, profile] = await Promise.all([
    prisma.testAttempt.findMany({
      where: { userId, status: "completed" },
      include: { test: { select: { title: true } } },
      orderBy: { completedAt: "asc" },
    }),
    prisma.topicMastery.findMany({
      where: { userId },
      include: { topic: { include: { subject: true } } },
      orderBy: [{ topic: { subject: { name: "asc" } } }, { topic: { orderIndex: "asc" } }],
    }),
    prisma.profile.findUnique({ where: { id: userId } }),
  ]);

  const latestScore = scoreHistory[scoreHistory.length - 1];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Progress</h1>
        <p className="text-gray-500 mt-1">Track your performance and identify what to study next.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Target className="h-4 w-4" /> Latest Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{latestScore?.totalScore ?? "—"}</p>
            {latestScore && (
              <p className="text-xs text-gray-500 mt-1">
                Math {latestScore.mathScore} · R&amp;W {latestScore.rwScore}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <BookCheck className="h-4 w-4" /> Target Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{profile?.targetScore ?? "—"}</p>
            <p className="text-xs text-gray-500 mt-1">Set in settings</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" /> Tests Taken
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{scoreHistory.length}</p>
            <p className="text-xs text-gray-500 mt-1">full practice tests</p>
          </CardContent>
        </Card>
      </div>

      {/* Score history */}
      {scoreHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart2 className="h-5 w-5" /> Score History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {scoreHistory.map((attempt) => (
                <div key={attempt.id} className="flex items-center gap-4">
                  <div className="w-32 text-xs text-gray-500 flex-shrink-0">
                    {attempt.completedAt ? formatDate(attempt.completedAt) : "—"}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">{attempt.test.title}</span>
                      <span className="text-sm font-bold text-gray-900">{attempt.totalScore}</span>
                    </div>
                    <Progress value={attempt.totalScore ? ((attempt.totalScore - 400) / 1200) * 100 : 0} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Topic mastery */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Topic Mastery</CardTitle>
        </CardHeader>
        <CardContent>
          {topicMastery.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">
              Complete some practice questions to see your topic mastery.
            </p>
          ) : (
            <div className="space-y-2">
              {topicMastery.map((tm) => (
                <div key={tm.id} className="flex items-center gap-3">
                  <div className="w-48 flex-shrink-0">
                    <p className="text-sm font-medium text-gray-900">{tm.topic.name}</p>
                    <p className="text-xs text-gray-500">{tm.topic.subject.name}</p>
                  </div>
                  <div className="flex-1">
                    <Progress
                      value={Math.round(tm.accuracy * 100)}
                      className={
                        tm.accuracy >= 0.85
                          ? "[&>div]:bg-green-500"
                          : tm.accuracy >= 0.7
                          ? "[&>div]:bg-blue-500"
                          : "[&>div]:bg-orange-500"
                      }
                    />
                  </div>
                  <span className="w-10 text-right text-sm text-gray-600">
                    {Math.round(tm.accuracy * 100)}%
                  </span>
                  <Badge variant={(MASTERY_COLORS[tm.masteryLevel] as any) ?? "secondary"}>
                    {MASTERY_LABELS[tm.masteryLevel] ?? tm.masteryLevel}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

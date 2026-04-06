import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { BookOpen, Calculator, CheckCircle2 } from "lucide-react";

export default async function LearnPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  const userId = session!.user.id;

  const subjects = await prisma.subject.findMany({
    include: {
      topics: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            include: {
              completions: { where: { userId } },
            },
          },
        },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lessons</h1>
        <p className="text-gray-500 mt-1">Master every SAT topic with structured lessons.</p>
      </div>

      {subjects.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-400">
            <BookOpen className="h-10 w-10 mx-auto mb-3 text-gray-300" />
            <p>Lessons are being added. Check back soon!</p>
          </CardContent>
        </Card>
      )}

      {subjects.map((subject) => {
        const totalLessons = subject.topics.reduce((sum, t) => sum + t.lessons.length, 0);
        const completedLessons = subject.topics.reduce(
          (sum, t) => sum + t.lessons.filter((l) => l.completions.length > 0).length,
          0
        );
        const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

        return (
          <Card key={subject.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                {subject.slug === "math" ? (
                  <Calculator className="h-6 w-6 text-blue-600" />
                ) : (
                  <BookOpen className="h-6 w-6 text-purple-600" />
                )}
                <div className="flex-1">
                  <CardTitle>{subject.name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-0.5">{subject.description}</p>
                </div>
                <div className="text-right text-sm text-gray-500">
                  {completedLessons}/{totalLessons} lessons
                </div>
              </div>
              <Progress value={pct} className="h-1.5 mt-2" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {subject.topics.map((topic) => {
                  const done = topic.lessons.filter((l) => l.completions.length > 0).length;
                  const total = topic.lessons.length;
                  const topicPct = total > 0 ? Math.round((done / total) * 100) : 0;

                  return (
                    <Link
                      key={topic.id}
                      href={`/learn/${subject.slug}/${topic.slug}`}
                      className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        {topicPct === 100 && total > 0 && (
                          <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        )}
                        <span className="text-sm font-medium text-gray-900">{topic.name}</span>
                      </div>
                      <Badge variant="secondary">
                        {done}/{total}
                      </Badge>
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

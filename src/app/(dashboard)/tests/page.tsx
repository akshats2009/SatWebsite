import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ClipboardList, Clock, CheckCircle2 } from "lucide-react";

export default async function TestsPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  const userId = session!.user.id;

  const tests = await prisma.practiceTest.findMany({
    include: {
      attempts: {
        where: { userId, status: "completed" },
        orderBy: { completedAt: "desc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Full Practice Tests</h1>
        <p className="text-gray-500 mt-1">
          Take timed, adaptive full-length SAT practice tests and receive official-style score reports.
        </p>
      </div>

      {tests.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-400">
            <ClipboardList className="h-10 w-10 mx-auto mb-3 text-gray-300" />
            <p>Full practice tests are coming soon!</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {tests.map((test) => {
          const latestAttempt = test.attempts[0];
          return (
            <Card key={test.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{test.title}</CardTitle>
                    {test.description && (
                      <CardDescription className="mt-1">{test.description}</CardDescription>
                    )}
                  </div>
                  {test.isAdaptive && (
                    <Badge variant="default">Adaptive</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <ClipboardList className="h-4 w-4" />
                    {test.totalQuestions} questions
                  </span>
                  {test.timeLimitMinutes && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      ~{test.timeLimitMinutes} min
                    </span>
                  )}
                </div>

                {latestAttempt && (
                  <div className="rounded-lg bg-green-50 px-3 py-2 text-sm">
                    <div className="flex items-center gap-2 text-green-700">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="font-medium">Best score: {latestAttempt.totalScore}</span>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <Link href={`/tests/${test.id}`} className="flex-1">
                    <Button className="w-full">
                      {latestAttempt ? "Retake test" : "Start test"}
                    </Button>
                  </Link>
                  {latestAttempt && (
                    <Link href={`/tests/${test.id}/results?attemptId=${latestAttempt.id}`}>
                      <Button variant="outline">View results</Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

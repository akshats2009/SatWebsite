import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { PenSquare, BookOpen, Calculator } from "lucide-react";

export default async function PracticePage() {
  const subjects = await prisma.subject.findMany({
    include: {
      topics: {
        orderBy: { orderIndex: "asc" },
        include: {
          _count: { select: { questions: true } },
        },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Practice</h1>
        <p className="text-gray-500 mt-1">
          Target specific topics or mix it up with a general session.
        </p>
      </div>

      {/* Quick start */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quick Start</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link href="/practice/session?mode=mixed">
            <Button>
              <PenSquare className="h-4 w-4" />
              Mixed practice (10 questions)
            </Button>
          </Link>
          <Link href="/practice/session?subject=math">
            <Button variant="outline">
              <Calculator className="h-4 w-4" />
              Math only
            </Button>
          </Link>
          <Link href="/practice/session?subject=reading-writing">
            <Button variant="outline">
              <BookOpen className="h-4 w-4" />
              Reading &amp; Writing only
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* By topic */}
      {subjects.map((subject) => (
        <Card key={subject.id}>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              {subject.slug === "math" ? (
                <Calculator className="h-5 w-5 text-blue-600" />
              ) : (
                <BookOpen className="h-5 w-5 text-purple-600" />
              )}
              {subject.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {subject.topics.map((topic) => (
                <div
                  key={topic.id}
                  className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{topic.name}</p>
                    <p className="text-xs text-gray-500">{topic._count.questions} questions</p>
                  </div>
                  <Link href={`/practice/session?topic=${topic.slug}`}>
                    <Button size="sm" variant="outline">
                      Practice
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

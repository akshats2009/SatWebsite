import { router, protectedProcedure } from "../trpc";

export const progressRouter = router({
  getDashboardStats: protectedProcedure.query(async ({ ctx }) => {
    const [
      latestAttempt,
      totalSessions,
      totalLessons,
      completedLessons,
      weakTopics,
    ] = await Promise.all([
      ctx.prisma.testAttempt.findFirst({
        where: { userId: ctx.userId!, status: "completed" },
        orderBy: { completedAt: "desc" },
      }),
      ctx.prisma.practiceSession.count({
        where: { userId: ctx.userId!, status: "completed" },
      }),
      ctx.prisma.lesson.count(),
      ctx.prisma.lessonCompletion.count({ where: { userId: ctx.userId! } }),
      ctx.prisma.topicMastery.findMany({
        where: {
          userId: ctx.userId!,
          questionsSeen: { gte: 3 },
          accuracy: { lt: 0.7 },
        },
        include: { topic: { include: { subject: true } } },
        orderBy: { accuracy: "asc" },
        take: 3,
      }),
    ]);

    return {
      latestScore: latestAttempt?.totalScore ?? null,
      latestMathScore: latestAttempt?.mathScore ?? null,
      latestRWScore: latestAttempt?.rwScore ?? null,
      totalPracticeSessions: totalSessions,
      lessonsCompleted: completedLessons,
      totalLessons,
      weakTopics,
    };
  }),

  getScoreHistory: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.testAttempt.findMany({
      where: { userId: ctx.userId!, status: "completed" },
      select: {
        id: true,
        completedAt: true,
        totalScore: true,
        mathScore: true,
        rwScore: true,
        test: { select: { title: true } },
      },
      orderBy: { completedAt: "asc" },
    });
  }),

  getTopicMastery: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.topicMastery.findMany({
      where: { userId: ctx.userId! },
      include: { topic: { include: { subject: true } } },
      orderBy: { topic: { orderIndex: "asc" } },
    });
  }),
});

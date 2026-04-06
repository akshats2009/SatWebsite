import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { buildScoreReport, selectAdaptiveModule2 } from "@/lib/scoring";

export const testsRouter = router({
  getAll: protectedProcedure.query(async ({ ctx }) => {
    const tests = await ctx.prisma.practiceTest.findMany({
      include: {
        attempts: {
          where: { userId: ctx.userId! },
          orderBy: { startedAt: "desc" },
          take: 1,
        },
      },
      orderBy: { createdAt: "asc" },
    });
    return tests;
  }),

  getById: protectedProcedure
    .input(z.object({ testId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.practiceTest.findUnique({
        where: { id: input.testId },
        include: {
          modules: {
            orderBy: { orderIndex: "asc" },
            include: {
              questions: {
                orderBy: { orderIndex: "asc" },
                include: {
                  question: {
                    include: {
                      choices: { orderBy: { label: "asc" } },
                      passage: true,
                    },
                  },
                },
              },
            },
          },
        },
      });
    }),

  startAttempt: protectedProcedure
    .input(z.object({ testId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.testAttempt.create({
        data: {
          userId: ctx.userId!,
          testId: input.testId,
        },
      });
    }),

  submitModule: protectedProcedure
    .input(
      z.object({
        attemptId: z.string(),
        moduleId: z.string(),
        answers: z.array(
          z.object({
            questionId: z.string(),
            answerGiven: z.string().nullable(),
            isFlagged: z.boolean().default(false),
            timeSpentSeconds: z.number().default(0),
            orderShown: z.number(),
          })
        ),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const questions = await ctx.prisma.question.findMany({
        where: { id: { in: input.answers.map((a) => a.questionId) } },
        select: { id: true, correctAnswer: true },
      });
      const answerKey = new Map(questions.map((q) => [q.id, q.correctAnswer]));

      const data = input.answers.map((ans) => {
        const correct = answerKey.get(ans.questionId);
        const isCorrect =
          ans.answerGiven != null && correct != null
            ? ans.answerGiven.trim().toLowerCase() === correct.trim().toLowerCase()
            : null;
        return {
          attemptId: input.attemptId,
          questionId: ans.questionId,
          moduleId: input.moduleId,
          answerGiven: ans.answerGiven,
          isCorrect,
          isFlagged: ans.isFlagged,
          timeSpentSeconds: ans.timeSpentSeconds,
          orderShown: ans.orderShown,
        };
      });

      await ctx.prisma.testAttemptAnswer.createMany({ data });

      const correctCount = data.filter((d) => d.isCorrect === true).length;
      const total = data.length;
      return { correctCount, total };
    }),

  completeAttempt: protectedProcedure
    .input(z.object({ attemptId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const attempt = await ctx.prisma.testAttempt.findFirst({
        where: { id: input.attemptId, userId: ctx.userId! },
        include: {
          answers: { include: { question: { include: { topic: { include: { subject: true } } } } } },
          test: { include: { modules: true } },
        },
      });
      if (!attempt) throw new Error("Attempt not found");

      // Count correct by subject
      let mathCorrect = 0;
      let mathTotal = 0;
      let rwCorrect = 0;
      let rwTotal = 0;

      for (const ans of attempt.answers) {
        const subjectSlug = ans.question.topic.subject.slug;
        if (subjectSlug === "math") {
          mathTotal++;
          if (ans.isCorrect) mathCorrect++;
        } else {
          rwTotal++;
          if (ans.isCorrect) rwCorrect++;
        }
      }

      const report = buildScoreReport(mathCorrect, rwCorrect);

      return ctx.prisma.testAttempt.update({
        where: { id: input.attemptId },
        data: {
          status: "completed",
          completedAt: new Date(),
          totalScore: report.totalScore,
          mathScore: report.mathScore,
          rwScore: report.rwScore,
        },
      });
    }),

  getAttemptResult: protectedProcedure
    .input(z.object({ attemptId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.testAttempt.findFirst({
        where: { id: input.attemptId, userId: ctx.userId! },
        include: {
          test: true,
          answers: {
            include: {
              question: {
                include: {
                  choices: { orderBy: { label: "asc" } },
                  topic: { include: { subject: true } },
                  passage: true,
                },
              },
              module: true,
            },
            orderBy: { orderShown: "asc" },
          },
        },
      });
    }),
});

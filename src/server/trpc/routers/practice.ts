import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { Difficulty } from "@prisma/client";
import { calculateAccuracy } from "@/lib/utils";

export const practiceRouter = router({
  createSession: protectedProcedure
    .input(
      z.object({
        topicSlug: z.string().optional(),
        difficulty: z.nativeEnum(Difficulty).optional(),
        questionCount: z.number().min(1).max(50).default(10),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const topic = input.topicSlug
        ? await ctx.prisma.topic.findUnique({ where: { slug: input.topicSlug } })
        : null;

      return ctx.prisma.practiceSession.create({
        data: {
          userId: ctx.userId!,
          topicId: topic?.id ?? null,
          difficulty: input.difficulty ?? null,
          questionCount: input.questionCount,
        },
      });
    }),

  getSession: protectedProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.practiceSession.findFirst({
        where: { id: input.sessionId, userId: ctx.userId! },
        include: {
          answers: {
            include: {
              question: {
                include: {
                  choices: { orderBy: { label: "asc" } },
                  topic: true,
                },
              },
            },
          },
        },
      });
    }),

  recordAnswer: protectedProcedure
    .input(
      z.object({
        sessionId: z.string(),
        questionId: z.string(),
        answerGiven: z.string(),
        timeSpentSeconds: z.number().default(0),
        hintsUsed: z.number().default(0),
        aiHelpUsed: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const question = await ctx.prisma.question.findUnique({
        where: { id: input.questionId },
      });
      if (!question) throw new Error("Question not found");

      const isCorrect =
        input.answerGiven.trim().toLowerCase() ===
        question.correctAnswer.trim().toLowerCase();

      const answer = await ctx.prisma.practiceSessionAnswer.create({
        data: {
          sessionId: input.sessionId,
          questionId: input.questionId,
          answerGiven: input.answerGiven,
          isCorrect,
          timeSpentSeconds: input.timeSpentSeconds,
          hintsUsed: input.hintsUsed,
          aiHelpUsed: input.aiHelpUsed,
        },
      });

      if (isCorrect) {
        await ctx.prisma.practiceSession.update({
          where: { id: input.sessionId },
          data: { correctCount: { increment: 1 } },
        });
      }

      return { ...answer, isCorrect };
    }),

  endSession: protectedProcedure
    .input(z.object({ sessionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const session = await ctx.prisma.practiceSession.update({
        where: { id: input.sessionId, userId: ctx.userId! },
        data: { status: "completed", completedAt: new Date() },
        include: { answers: { include: { question: { include: { topic: true } } } } },
      });

      // Upsert topic mastery for each topic encountered
      const topicMap = new Map<string, { correct: number; total: number }>();
      for (const ans of session.answers) {
        const topicId = ans.question.topicId;
        const existing = topicMap.get(topicId) ?? { correct: 0, total: 0 };
        topicMap.set(topicId, {
          correct: existing.correct + (ans.isCorrect ? 1 : 0),
          total: existing.total + 1,
        });
      }

      for (const [topicId, stats] of topicMap.entries()) {
        const existing = await ctx.prisma.topicMastery.findUnique({
          where: { userId_topicId: { userId: ctx.userId!, topicId } },
        });

        const totalSeen = (existing?.questionsSeen ?? 0) + stats.total;
        const totalCorrect = (existing?.questionsCorrect ?? 0) + stats.correct;
        const accuracy = calculateAccuracy(totalCorrect, totalSeen) / 100;

        const masteryLevel =
          accuracy >= 0.85 && totalSeen >= 10
            ? "mastered"
            : accuracy >= 0.7 && totalSeen >= 5
            ? "practicing"
            : totalSeen > 0
            ? "learning"
            : "not_started";

        await ctx.prisma.topicMastery.upsert({
          where: { userId_topicId: { userId: ctx.userId!, topicId } },
          create: {
            userId: ctx.userId!,
            topicId,
            questionsSeen: stats.total,
            questionsCorrect: stats.correct,
            accuracy,
            masteryLevel,
            lastPracticedAt: new Date(),
          },
          update: {
            questionsSeen: { increment: stats.total },
            questionsCorrect: { increment: stats.correct },
            accuracy,
            masteryLevel,
            lastPracticedAt: new Date(),
          },
        });
      }

      return session;
    }),
});

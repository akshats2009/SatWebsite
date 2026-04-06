import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../trpc";

export const lessonsRouter = router({
  getAll: publicProcedure
    .input(
      z.object({
        subjectSlug: z.string().optional(),
        topicSlug: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      return ctx.prisma.lesson.findMany({
        where: {
          topic: {
            slug: input?.topicSlug,
            subject: { slug: input?.subjectSlug },
          },
        },
        include: {
          topic: { include: { subject: true } },
          completions: ctx.userId
            ? { where: { userId: ctx.userId } }
            : false,
        },
        orderBy: [{ topic: { orderIndex: "asc" } }, { orderIndex: "asc" }],
      });
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.lesson.findUnique({
        where: { slug: input.slug },
        include: {
          topic: { include: { subject: true } },
          completions: ctx.userId
            ? { where: { userId: ctx.userId } }
            : false,
        },
      });
    }),

  markComplete: protectedProcedure
    .input(z.object({ lessonId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.lessonCompletion.upsert({
        where: {
          userId_lessonId: {
            userId: ctx.userId!,
            lessonId: input.lessonId,
          },
        },
        create: {
          userId: ctx.userId!,
          lessonId: input.lessonId,
        },
        update: {},
      });
    }),
});

import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { Difficulty } from "@prisma/client";

export const questionsRouter = router({
  getFiltered: protectedProcedure
    .input(
      z.object({
        topicSlug: z.string().optional(),
        subjectSlug: z.string().optional(),
        difficulty: z.nativeEnum(Difficulty).optional(),
        count: z.number().min(1).max(50).default(10),
        excludeIds: z.array(z.string()).default([]),
      })
    )
    .query(async ({ ctx, input }) => {
      return ctx.prisma.question.findMany({
        where: {
          id: input.excludeIds.length ? { notIn: input.excludeIds } : undefined,
          difficulty: input.difficulty,
          topic: {
            slug: input.topicSlug,
            subject: input.subjectSlug
              ? { slug: input.subjectSlug }
              : undefined,
          },
        },
        include: {
          choices: { orderBy: { label: "asc" } },
          topic: { include: { subject: true } },
          passage: true,
        },
        take: input.count,
        orderBy: { createdAt: "asc" },
      });
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.question.findUnique({
        where: { id: input.id },
        include: {
          choices: { orderBy: { label: "asc" } },
          topic: { include: { subject: true } },
          passage: true,
        },
      });
    }),
});

import { router } from "./trpc";
import { lessonsRouter } from "./routers/lessons";
import { questionsRouter } from "./routers/questions";
import { practiceRouter } from "./routers/practice";
import { testsRouter } from "./routers/tests";
import { progressRouter } from "./routers/progress";

export const appRouter = router({
  lessons: lessonsRouter,
  questions: questionsRouter,
  practice: practiceRouter,
  tests: testsRouter,
  progress: progressRouter,
});

export type AppRouter = typeof appRouter;

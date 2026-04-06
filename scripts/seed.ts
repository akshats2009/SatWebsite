/**
 * Seed script — run with: npx ts-node scripts/seed.ts
 * Or add to package.json: "db:seed": "ts-node scripts/seed.ts"
 *
 * Seeds:
 * 1. Subjects and topics from the SAT taxonomy
 * 2. Sample lessons (metadata only — content is in /content/ MDX files)
 * 3. Sample questions for each topic
 */

import { PrismaClient, QuestionType, Difficulty } from "@prisma/client";

const prisma = new PrismaClient();

const TAXONOMY = [
  {
    name: "Math",
    slug: "math",
    description: "Algebra, Advanced Math, Problem-Solving, and Geometry",
    icon: "calculator",
    topics: [
      {
        name: "Algebra",
        slug: "algebra",
        description: "Linear equations, systems, functions, and inequalities",
        order: 0,
        lessons: [
          { title: "Linear Equations in One Variable", slug: "linear-equations-one-variable", contentPath: "math/algebra/linear-equations.mdx", minutes: 15, order: 0 },
          { title: "Systems of Linear Equations", slug: "systems-of-linear-equations", contentPath: "math/algebra/systems-of-equations.mdx", minutes: 20, order: 1 },
          { title: "Linear Inequalities", slug: "linear-inequalities", contentPath: "math/algebra/linear-inequalities.mdx", minutes: 12, order: 2 },
        ],
        questions: [
          {
            stem: "If $3x + 7 = 22$, what is the value of $x$?",
            type: "multiple_choice" as QuestionType,
            difficulty: "easy" as Difficulty,
            correctAnswer: "A",
            explanation: "Subtract 7 from both sides: $3x = 15$. Divide by 3: $x = 5$.",
            hint1: "Start by isolating the variable. What operation undoes addition of 7?",
            choices: [
              { label: "A", text: "5", isCorrect: true },
              { label: "B", text: "7", isCorrect: false },
              { label: "C", text: "3", isCorrect: false },
              { label: "D", text: "15", isCorrect: false },
            ],
          },
          {
            stem: "The cost $C$ of renting a car is given by $C = 40 + 0.15m$, where $m$ is the number of miles driven. If a driver has a budget of $\\$100$, what is the maximum number of miles they can drive?",
            type: "multiple_choice" as QuestionType,
            difficulty: "medium" as Difficulty,
            correctAnswer: "B",
            explanation: "Set $40 + 0.15m = 100$. Subtract 40: $0.15m = 60$. Divide: $m = 400$.",
            hint1: "Set the cost expression equal to the budget and solve for $m$.",
            choices: [
              { label: "A", text: "300", isCorrect: false },
              { label: "B", text: "400", isCorrect: true },
              { label: "C", text: "450", isCorrect: false },
              { label: "D", text: "600", isCorrect: false },
            ],
          },
          {
            stem: "A system of two linear equations has no solution. Which of the following best describes the lines?",
            type: "multiple_choice" as QuestionType,
            difficulty: "easy" as Difficulty,
            correctAnswer: "C",
            explanation: "A system with no solution means the lines are parallel — they have the same slope but different y-intercepts, so they never intersect.",
            hint1: "Think about what 'no solution' means geometrically — where do the lines meet?",
            choices: [
              { label: "A", text: "They intersect at exactly one point.", isCorrect: false },
              { label: "B", text: "They are the same line.", isCorrect: false },
              { label: "C", text: "They are parallel and never intersect.", isCorrect: true },
              { label: "D", text: "They are perpendicular.", isCorrect: false },
            ],
          },
        ],
      },
      {
        name: "Advanced Math",
        slug: "advanced-math",
        description: "Quadratic, exponential, and polynomial functions",
        order: 1,
        lessons: [
          { title: "Quadratic Functions", slug: "quadratic-functions", contentPath: "math/advanced-math/quadratic-functions.mdx", minutes: 20, order: 0 },
          { title: "Exponential Functions", slug: "exponential-functions", contentPath: "math/advanced-math/exponential-functions.mdx", minutes: 15, order: 1 },
        ],
        questions: [
          {
            stem: "Which of the following is a solution to $x^2 - 5x + 6 = 0$?",
            type: "multiple_choice" as QuestionType,
            difficulty: "easy" as Difficulty,
            correctAnswer: "B",
            explanation: "Factor: $(x-2)(x-3) = 0$, so $x = 2$ or $x = 3$. The answer is $x = 3$.",
            hint1: "Try factoring the quadratic. What two numbers multiply to 6 and add to -5?",
            choices: [
              { label: "A", text: "1", isCorrect: false },
              { label: "B", text: "3", isCorrect: true },
              { label: "C", text: "−1", isCorrect: false },
              { label: "D", text: "6", isCorrect: false },
            ],
          },
          {
            stem: "A bacteria population triples every 4 hours. If there are 200 bacteria initially, which expression gives the number of bacteria after $t$ hours?",
            type: "multiple_choice" as QuestionType,
            difficulty: "medium" as Difficulty,
            correctAnswer: "A",
            explanation: "The population triples every 4 hours, so the base is 3 and the exponent is $t/4$. Starting at 200: $N = 200 \\cdot 3^{t/4}$.",
            hint1: "Exponential growth: $N = N_0 \\cdot b^{t/\\text{period}}$ where $b$ is the growth factor.",
            choices: [
              { label: "A", text: "$200 \\cdot 3^{t/4}$", isCorrect: true },
              { label: "B", text: "$200 \\cdot 3^{4t}$", isCorrect: false },
              { label: "C", text: "$200 + 3t$", isCorrect: false },
              { label: "D", text: "$3 \\cdot 200^{t/4}$", isCorrect: false },
            ],
          },
        ],
      },
      {
        name: "Problem-Solving & Data Analysis",
        slug: "data-analysis",
        description: "Ratios, percentages, statistics, and probability",
        order: 2,
        lessons: [
          { title: "Ratios and Proportions", slug: "ratios-and-proportions", contentPath: "math/data-analysis/ratios-proportions.mdx", minutes: 12, order: 0 },
          { title: "Probability Basics", slug: "probability-basics", contentPath: "math/data-analysis/probability.mdx", minutes: 15, order: 1 },
        ],
        questions: [
          {
            stem: "A jar contains 8 red marbles and 12 blue marbles. If one marble is chosen at random, what is the probability it is red?",
            type: "multiple_choice" as QuestionType,
            difficulty: "easy" as Difficulty,
            correctAnswer: "C",
            explanation: "Total marbles = 20. P(red) = 8/20 = 2/5.",
            hint1: "Probability = favorable outcomes ÷ total outcomes.",
            choices: [
              { label: "A", text: "$\\frac{1}{3}$", isCorrect: false },
              { label: "B", text: "$\\frac{3}{5}$", isCorrect: false },
              { label: "C", text: "$\\frac{2}{5}$", isCorrect: true },
              { label: "D", text: "$\\frac{2}{3}$", isCorrect: false },
            ],
          },
        ],
      },
      {
        name: "Geometry & Trigonometry",
        slug: "geometry",
        description: "Area, volume, triangles, trigonometry, and circles",
        order: 3,
        lessons: [
          { title: "Right Triangles and Trigonometry", slug: "right-triangles-trig", contentPath: "math/geometry/right-triangles.mdx", minutes: 18, order: 0 },
          { title: "Circle Equations", slug: "circle-equations", contentPath: "math/geometry/circles.mdx", minutes: 15, order: 1 },
        ],
        questions: [
          {
            stem: "In a right triangle, one leg is 3 and the other is 4. What is the length of the hypotenuse?",
            type: "multiple_choice" as QuestionType,
            difficulty: "easy" as Difficulty,
            correctAnswer: "B",
            explanation: "By the Pythagorean theorem: $c = \\sqrt{3^2 + 4^2} = \\sqrt{9+16} = \\sqrt{25} = 5$.",
            hint1: "Use the Pythagorean theorem: $a^2 + b^2 = c^2$.",
            choices: [
              { label: "A", text: "6", isCorrect: false },
              { label: "B", text: "5", isCorrect: true },
              { label: "C", text: "$\\sqrt{7}$", isCorrect: false },
              { label: "D", text: "7", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Reading and Writing",
    slug: "reading-writing",
    description: "Information & Ideas, Craft & Structure, Expression of Ideas, and Grammar",
    icon: "book-open",
    topics: [
      {
        name: "Information and Ideas",
        slug: "information-ideas",
        description: "Central ideas, evidence, and inferences from texts and data",
        order: 0,
        lessons: [
          { title: "Finding Central Ideas", slug: "finding-central-ideas", contentPath: "reading-writing/information-ideas/central-ideas.mdx", minutes: 12, order: 0 },
          { title: "Command of Evidence", slug: "command-of-evidence", contentPath: "reading-writing/information-ideas/command-of-evidence.mdx", minutes: 15, order: 1 },
        ],
        questions: [
          {
            stem: "A researcher studying urban heat islands finds that city centers are consistently 2–5°F warmer than surrounding suburbs. Which conclusion is best supported by this finding?\n\n(Note: Urban heat islands form when buildings, roads, and other infrastructure absorb and re-emit the sun's heat more than natural landscapes.)",
            type: "multiple_choice" as QuestionType,
            difficulty: "medium" as Difficulty,
            correctAnswer: "B",
            explanation: "The data shows temperature differences between city centers and suburbs, directly supporting the conclusion that urban development increases local temperatures.",
            hint1: "Look for the answer that is directly supported by the data mentioned in the question, not one that goes beyond it.",
            choices: [
              { label: "A", text: "Suburbs are better places to live than cities.", isCorrect: false },
              { label: "B", text: "Urban development contributes to higher local temperatures.", isCorrect: true },
              { label: "C", text: "Global warming is primarily caused by cities.", isCorrect: false },
              { label: "D", text: "Researchers should study rural areas instead.", isCorrect: false },
            ],
          },
        ],
      },
      {
        name: "Craft and Structure",
        slug: "craft-structure",
        description: "Vocabulary, text structure, and cross-text analysis",
        order: 1,
        lessons: [
          { title: "Words in Context", slug: "words-in-context", contentPath: "reading-writing/craft-structure/words-in-context.mdx", minutes: 12, order: 0 },
          { title: "Text Structure and Purpose", slug: "text-structure-purpose", contentPath: "reading-writing/craft-structure/text-structure.mdx", minutes: 15, order: 1 },
        ],
        questions: [
          {
            stem: "As used in the passage, the word \"tempered\" most nearly means:",
            type: "multiple_choice" as QuestionType,
            difficulty: "medium" as Difficulty,
            correctAnswer: "C",
            explanation: "In context, 'tempered' means moderated or softened — as in enthusiasm that is held in check or made less extreme.",
            hint1: "Think about what 'tempered' means in context. Is the word used positively or negatively? Does it suggest something increased or reduced?",
            choices: [
              { label: "A", text: "Heated", isCorrect: false },
              { label: "B", text: "Strengthened", isCorrect: false },
              { label: "C", text: "Moderated", isCorrect: true },
              { label: "D", text: "Ignored", isCorrect: false },
            ],
          },
        ],
      },
      {
        name: "Expression of Ideas",
        slug: "expression-ideas",
        description: "Rhetorical synthesis and effective transitions",
        order: 2,
        lessons: [
          { title: "Transitions", slug: "transitions", contentPath: "reading-writing/expression-of-ideas/transitions.mdx", minutes: 10, order: 0 },
          { title: "Rhetorical Synthesis", slug: "rhetorical-synthesis", contentPath: "reading-writing/expression-of-ideas/rhetorical-synthesis.mdx", minutes: 15, order: 1 },
        ],
        questions: [
          {
            stem: "Which transition word best completes the following sentence?\n\n\"Scientists expected the new treatment to reduce inflammation quickly. _______, results showed that improvement was gradual and took several weeks.\"",
            type: "multiple_choice" as QuestionType,
            difficulty: "easy" as Difficulty,
            correctAnswer: "A",
            explanation: "'However' signals a contrast between the expectation (quick results) and the reality (gradual improvement). The other options don't signal contrast.",
            hint1: "What is the relationship between the two sentences? Are they in agreement or in contrast?",
            choices: [
              { label: "A", text: "However", isCorrect: true },
              { label: "B", text: "Therefore", isCorrect: false },
              { label: "C", text: "Similarly", isCorrect: false },
              { label: "D", text: "In addition", isCorrect: false },
            ],
          },
        ],
      },
      {
        name: "Standard English Conventions",
        slug: "standard-english",
        description: "Grammar, punctuation, sentence boundaries, and agreement",
        order: 3,
        lessons: [
          { title: "Subject-Verb Agreement", slug: "subject-verb-agreement", contentPath: "reading-writing/standard-english/subject-verb-agreement.mdx", minutes: 12, order: 0 },
          { title: "Sentence Boundaries", slug: "sentence-boundaries", contentPath: "reading-writing/standard-english/sentence-boundaries.mdx", minutes: 10, order: 1 },
        ],
        questions: [
          {
            stem: "Choose the option that correctly completes the sentence:\n\n\"The committee, along with several independent reviewers, _______ the final report.\"",
            type: "multiple_choice" as QuestionType,
            difficulty: "medium" as Difficulty,
            correctAnswer: "B",
            explanation: "The subject is 'the committee' (singular). Phrases like 'along with...' are parenthetical and don't change subject-verb agreement. The verb must be 'has approved' (singular).",
            hint1: "Find the true subject of the sentence. Is it singular or plural? 'Along with...' is a parenthetical phrase.",
            choices: [
              { label: "A", text: "have approved", isCorrect: false },
              { label: "B", text: "has approved", isCorrect: true },
              { label: "C", text: "are approving", isCorrect: false },
              { label: "D", text: "were approving", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  for (const subjectData of TAXONOMY) {
    console.log(`  → Seeding subject: ${subjectData.name}`);

    const subject = await prisma.subject.upsert({
      where: { slug: subjectData.slug },
      update: {},
      create: {
        name: subjectData.name,
        slug: subjectData.slug,
        description: subjectData.description,
        icon: subjectData.icon,
      },
    });

    for (const topicData of subjectData.topics) {
      console.log(`    → Topic: ${topicData.name}`);

      const topic = await prisma.topic.upsert({
        where: { slug: topicData.slug },
        update: {},
        create: {
          subjectId: subject.id,
          name: topicData.name,
          slug: topicData.slug,
          description: topicData.description,
          orderIndex: topicData.order,
        },
      });

      // Seed lessons
      for (const lessonData of topicData.lessons) {
        await prisma.lesson.upsert({
          where: { slug: lessonData.slug },
          update: {},
          create: {
            topicId: topic.id,
            title: lessonData.title,
            slug: lessonData.slug,
            contentPath: lessonData.contentPath,
            estimatedMinutes: lessonData.minutes,
            orderIndex: lessonData.order,
          },
        });
      }

      // Seed questions
      for (const qData of topicData.questions) {
        const existingQ = await prisma.question.findFirst({
          where: { stem: qData.stem, topicId: topic.id },
        });

        if (!existingQ) {
          await prisma.question.create({
            data: {
              topicId: topic.id,
              type: qData.type,
              difficulty: qData.difficulty,
              stem: qData.stem,
              correctAnswer: qData.correctAnswer,
              explanation: qData.explanation,
              hint1: qData.hint1,
              choices: {
                create: qData.choices,
              },
            },
          });
        }
      }
    }
  }

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

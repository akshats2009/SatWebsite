export type Subtopic = {
  id: string;
  name: string;
};

export type Topic = {
  id: string;
  name: string;
  slug: string;
  description: string;
  subtopics: Subtopic[];
};

export type Subject = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  topics: Topic[];
};

export const SAT_TAXONOMY: Subject[] = [
  {
    id: "math",
    name: "Math",
    slug: "math",
    description: "Algebra, Advanced Math, Problem-Solving, and Geometry",
    icon: "calculator",
    topics: [
      {
        id: "algebra",
        name: "Algebra",
        slug: "algebra",
        description: "Linear equations, systems, functions, and inequalities",
        subtopics: [
          { id: "linear-equations-one-variable", name: "Linear Equations in One Variable" },
          { id: "linear-equations-two-variables", name: "Linear Equations in Two Variables" },
          { id: "linear-functions", name: "Linear Functions" },
          { id: "systems-linear-equations", name: "Systems of Two Linear Equations" },
          { id: "linear-inequalities", name: "Linear Inequalities" },
        ],
      },
      {
        id: "advanced-math",
        name: "Advanced Math",
        slug: "advanced-math",
        description: "Nonlinear equations, quadratic, exponential, and polynomial functions",
        subtopics: [
          { id: "equivalent-expressions", name: "Equivalent Expressions" },
          { id: "nonlinear-equations", name: "Nonlinear Equations in One Variable" },
          { id: "quadratic-functions", name: "Quadratic Functions" },
          { id: "exponential-functions", name: "Exponential Functions" },
          { id: "polynomial-functions", name: "Polynomial Functions" },
          { id: "radical-rational-equations", name: "Radical and Rational Equations" },
        ],
      },
      {
        id: "data-analysis",
        name: "Problem-Solving & Data Analysis",
        slug: "data-analysis",
        description: "Ratios, percentages, statistics, and probability",
        subtopics: [
          { id: "ratios-rates-proportions", name: "Ratios, Rates, and Proportions" },
          { id: "percentages", name: "Percentages" },
          { id: "distributions", name: "Distributions and Measures of Center" },
          { id: "scatter-plots", name: "Two-Variable Data and Scatter Plots" },
          { id: "probability", name: "Probability and Conditional Probability" },
          { id: "statistical-inference", name: "Statistical Inference" },
        ],
      },
      {
        id: "geometry",
        name: "Geometry & Trigonometry",
        slug: "geometry",
        description: "Area, volume, triangles, trigonometry, and circles",
        subtopics: [
          { id: "area-volume", name: "Area and Volume Formulas" },
          { id: "lines-angles-triangles", name: "Lines, Angles, and Triangles" },
          { id: "right-triangles-trig", name: "Right Triangles and Trigonometry" },
          { id: "circles", name: "Circles" },
        ],
      },
    ],
  },
  {
    id: "reading-writing",
    name: "Reading and Writing",
    slug: "reading-writing",
    description: "Information & Ideas, Craft & Structure, Expression of Ideas, and Grammar",
    icon: "book-open",
    topics: [
      {
        id: "information-ideas",
        name: "Information and Ideas",
        slug: "information-ideas",
        description: "Central ideas, evidence, and inferences from texts and data",
        subtopics: [
          { id: "central-ideas", name: "Central Ideas and Details" },
          { id: "textual-evidence", name: "Command of Evidence (Textual)" },
          { id: "quantitative-evidence", name: "Command of Evidence (Quantitative)" },
          { id: "inferences", name: "Inferences" },
        ],
      },
      {
        id: "craft-structure",
        name: "Craft and Structure",
        slug: "craft-structure",
        description: "Vocabulary, text structure, and cross-text analysis",
        subtopics: [
          { id: "words-in-context", name: "Words in Context" },
          { id: "text-structure-purpose", name: "Text Structure and Purpose" },
          { id: "cross-text-connections", name: "Cross-Text Connections" },
        ],
      },
      {
        id: "expression-ideas",
        name: "Expression of Ideas",
        slug: "expression-ideas",
        description: "Rhetorical synthesis and effective transitions",
        subtopics: [
          { id: "rhetorical-synthesis", name: "Rhetorical Synthesis" },
          { id: "transitions", name: "Transitions" },
        ],
      },
      {
        id: "standard-english",
        name: "Standard English Conventions",
        slug: "standard-english",
        description: "Grammar, punctuation, sentence boundaries, and agreement",
        subtopics: [
          { id: "sentence-boundaries", name: "Sentence Boundaries and Punctuation" },
          { id: "subject-verb-agreement", name: "Subject-Verb Agreement" },
          { id: "pronoun-agreement", name: "Pronoun Agreement" },
          { id: "verb-tense-form", name: "Verb Tense and Form" },
          { id: "modifiers", name: "Modifiers" },
        ],
      },
    ],
  },
];

export const ALL_TOPICS = SAT_TAXONOMY.flatMap((subject) => subject.topics);
export const ALL_SUBJECTS = SAT_TAXONOMY;

import { ExamConfig } from './types'

export const EXAM_CONFIGS: ExamConfig[] = [
  {
    id: 'SAT',
    name: 'SAT',
    description: 'College admissions test covering Math and Reading & Writing.',
    scoreRange: '400–1600',
    color: 'indigo',
    subjects: [
      {
        id: 'math',
        name: 'Math',
        description: 'Algebra, advanced math, problem-solving, and data analysis.',
        questionCount: 44,
        timeLimit: 70,
        topics: ['Algebra', 'Advanced Math', 'Problem Solving & Data Analysis', 'Geometry & Trigonometry'],
      },
      {
        id: 'reading-writing',
        name: 'Reading & Writing',
        description: 'Craft & structure, information & ideas, expression of ideas, standard English conventions.',
        questionCount: 54,
        timeLimit: 64,
        topics: ['Craft & Structure', 'Information & Ideas', 'Expression of Ideas', 'Standard English Conventions'],
      },
    ],
  },
  {
    id: 'ACT',
    name: 'ACT',
    description: 'College readiness test with four sections plus optional Writing.',
    scoreRange: '1–36',
    color: 'cyan',
    subjects: [
      {
        id: 'english',
        name: 'English',
        description: 'Usage/mechanics, rhetorical skills, and grammar.',
        questionCount: 75,
        timeLimit: 45,
        topics: ['Usage & Mechanics', 'Rhetorical Skills', 'Grammar', 'Punctuation'],
      },
      {
        id: 'math',
        name: 'Math',
        description: 'Pre-algebra through trigonometry and coordinate geometry.',
        questionCount: 60,
        timeLimit: 60,
        topics: ['Pre-Algebra', 'Algebra', 'Coordinate Geometry', 'Plane Geometry', 'Trigonometry'],
      },
      {
        id: 'reading',
        name: 'Reading',
        description: 'Social studies, natural sciences, prose fiction, humanities.',
        questionCount: 40,
        timeLimit: 35,
        topics: ['Literary Narrative', 'Social Studies', 'Humanities', 'Natural Science'],
      },
      {
        id: 'science',
        name: 'Science',
        description: 'Data representation, research summaries, conflicting viewpoints.',
        questionCount: 40,
        timeLimit: 35,
        topics: ['Data Representation', 'Research Summaries', 'Conflicting Viewpoints'],
      },
    ],
  },
  {
    id: 'AP',
    name: 'AP Exams',
    description: 'Advanced Placement exams for college credit in specific subjects.',
    scoreRange: '1–5',
    color: 'emerald',
    subjects: [
      {
        id: 'calculus-ab',
        name: 'Calculus AB',
        description: 'Limits, derivatives, integrals, and the Fundamental Theorem of Calculus.',
        questionCount: 45,
        timeLimit: 105,
        topics: ['Limits & Continuity', 'Differentiation', 'Integration', 'Differential Equations'],
      },
      {
        id: 'biology',
        name: 'Biology',
        description: 'Evolution, cellular processes, genetics, ecology.',
        questionCount: 60,
        timeLimit: 90,
        topics: ['Evolution', 'Cell Biology', 'Genetics', 'Ecology', 'Physiology'],
      },
      {
        id: 'us-history',
        name: 'US History',
        description: 'American history from pre-colonial times to the present.',
        questionCount: 55,
        timeLimit: 95,
        topics: ['Colonial Era', 'Revolution & Constitution', 'Civil War', '20th Century', 'Modern America'],
      },
      {
        id: 'chemistry',
        name: 'Chemistry',
        description: 'Atomic structure, chemical bonding, thermodynamics, kinetics.',
        questionCount: 60,
        timeLimit: 90,
        topics: ['Atomic Structure', 'Bonding', 'Thermodynamics', 'Kinetics', 'Equilibrium'],
      },
      {
        id: 'english-language',
        name: 'English Language',
        description: 'Rhetoric, argumentation, synthesis, and analytical writing.',
        questionCount: 45,
        timeLimit: 60,
        topics: ['Rhetoric', 'Argumentation', 'Synthesis', 'Style & Tone'],
      },
    ],
  },
]

export const EXAM_MAP = Object.fromEntries(EXAM_CONFIGS.map(e => [e.id, e]))

export const SCORE_GRADES = [
  { min: 90, grade: 'A+', color: '#10B981' },
  { min: 80, grade: 'A', color: '#10B981' },
  { min: 70, grade: 'B', color: '#06B6D4' },
  { min: 60, grade: 'C', color: '#F59E0B' },
  { min: 50, grade: 'D', color: '#F97316' },
  { min: 0, grade: 'F', color: '#EF4444' },
]

export function getGrade(percentage: number) {
  return SCORE_GRADES.find(g => percentage >= g.min) ?? SCORE_GRADES[SCORE_GRADES.length - 1]
}

export const AP_SUBJECTS = EXAM_CONFIGS.find(e => e.id === 'AP')!.subjects

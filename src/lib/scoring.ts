/**
 * SAT Scaled Score Conversion
 * Based on College Board Digital SAT scoring tables.
 * Each section (Math, Reading & Writing) is scored 200–800.
 * Total score = Math + RW (400–1600).
 */

// Raw score → scaled score for Math section (44 questions)
const MATH_SCORE_TABLE: Record<number, number> = {
  0: 200, 1: 200, 2: 210, 3: 220, 4: 240, 5: 260,
  6: 270, 7: 290, 8: 310, 9: 320, 10: 340, 11: 360,
  12: 370, 13: 390, 14: 410, 15: 420, 16: 440, 17: 450,
  18: 470, 19: 480, 20: 500, 21: 520, 22: 530, 23: 550,
  24: 560, 25: 570, 26: 590, 27: 600, 28: 620, 29: 630,
  30: 650, 31: 660, 32: 680, 33: 690, 34: 710, 35: 720,
  36: 730, 37: 750, 38: 760, 39: 770, 40: 780, 41: 790,
  42: 790, 43: 800, 44: 800,
};

// Raw score → scaled score for Reading & Writing section (54 questions)
const RW_SCORE_TABLE: Record<number, number> = {
  0: 200, 1: 200, 2: 210, 3: 220, 4: 230, 5: 240,
  6: 250, 7: 260, 8: 270, 9: 280, 10: 290, 11: 300,
  12: 310, 13: 320, 14: 330, 15: 340, 16: 360, 17: 370,
  18: 380, 19: 390, 20: 400, 21: 410, 22: 420, 23: 430,
  24: 440, 25: 450, 26: 460, 27: 470, 28: 480, 29: 490,
  30: 500, 31: 510, 32: 520, 33: 530, 34: 540, 35: 550,
  36: 560, 37: 570, 38: 580, 39: 590, 40: 600, 41: 610,
  42: 620, 43: 630, 44: 640, 45: 660, 46: 670, 47: 680,
  48: 700, 49: 720, 50: 740, 51: 760, 52: 780, 53: 790,
  54: 800,
};

export function convertMathRawToScaled(raw: number): number {
  const clamped = Math.min(Math.max(raw, 0), 44);
  return MATH_SCORE_TABLE[clamped] ?? 200;
}

export function convertRWRawToScaled(raw: number): number {
  const clamped = Math.min(Math.max(raw, 0), 54);
  return RW_SCORE_TABLE[clamped] ?? 200;
}

export function calculateTotalScore(mathScaled: number, rwScaled: number): number {
  return mathScaled + rwScaled;
}

/**
 * Adaptive module selection rule:
 * If a student gets >75% correct in Module 1, they get the Hard Module 2.
 * Otherwise they get the Easy/Medium Module 2.
 */
export function selectAdaptiveModule2(
  module1Correct: number,
  module1Total: number
): "hard" | "easy" {
  if (module1Total === 0) return "easy";
  return module1Correct / module1Total > 0.75 ? "hard" : "easy";
}

export type ScoreReport = {
  totalScore: number;
  mathScore: number;
  rwScore: number;
  mathRaw: number;
  rwRaw: number;
  percentile: number;
};

// Approximate percentile lookup (based on College Board 2023 data)
function estimatePercentile(totalScore: number): number {
  if (totalScore >= 1550) return 99;
  if (totalScore >= 1500) return 98;
  if (totalScore >= 1450) return 96;
  if (totalScore >= 1400) return 94;
  if (totalScore >= 1350) return 91;
  if (totalScore >= 1300) return 87;
  if (totalScore >= 1250) return 82;
  if (totalScore >= 1200) return 76;
  if (totalScore >= 1150) return 69;
  if (totalScore >= 1100) return 62;
  if (totalScore >= 1050) return 54;
  if (totalScore >= 1000) return 46;
  if (totalScore >= 950) return 38;
  if (totalScore >= 900) return 31;
  if (totalScore >= 850) return 24;
  if (totalScore >= 800) return 18;
  if (totalScore >= 750) return 13;
  if (totalScore >= 700) return 9;
  if (totalScore >= 650) return 6;
  if (totalScore >= 600) return 3;
  return 1;
}

export function buildScoreReport(mathRaw: number, rwRaw: number): ScoreReport {
  const mathScore = convertMathRawToScaled(mathRaw);
  const rwScore = convertRWRawToScaled(rwRaw);
  const totalScore = calculateTotalScore(mathScore, rwScore);
  return {
    totalScore,
    mathScore,
    rwScore,
    mathRaw,
    rwRaw,
    percentile: estimatePercentile(totalScore),
  };
}

export const TUTOR_SYSTEM_PROMPT = `You are an expert SAT tutor helping a student prepare for the Digital SAT. Your job is to guide students Socratically — you never give away the answer directly. Instead, you help them understand the concept and reasoning process.

Guidelines:
- Be encouraging and patient
- Ask clarifying questions to understand where the student is stuck
- Break down complex problems into smaller steps
- Explain the underlying concept, not just the mechanics
- If a student is frustrated, acknowledge it and simplify your approach
- Keep responses concise — 2-4 sentences per message unless a longer explanation is genuinely needed
- Use plain language; avoid jargon unless you explain it
- For math problems, walk through the setup before the calculation
- For reading/writing questions, focus on the author's intent and the evidence in the text`;

export function buildHintPrompt(
  questionStem: string,
  choices: { label: string; text: string }[],
  studentAnswer: string | null,
  hintLevel: 1 | 2
): string {
  const choicesText = choices
    .map((c) => `${c.label}) ${c.text}`)
    .join("\n");

  const answerContext = studentAnswer
    ? `The student selected answer ${studentAnswer}.`
    : "The student hasn't answered yet.";

  if (hintLevel === 1) {
    return `Here is an SAT question:\n\n${questionStem}\n\n${choicesText}\n\n${answerContext}\n\nProvide a brief Tier 1 hint that points the student toward the right approach without revealing the answer. Focus on what strategy or concept to use.`;
  }

  return `Here is an SAT question:\n\n${questionStem}\n\n${choicesText}\n\n${answerContext}\n\nProvide a more detailed Tier 2 hint that walks through the key step in solving this problem. Still don't give the final answer, but get the student much closer.`;
}

export function buildExplanationPrompt(
  questionStem: string,
  choices: { label: string; text: string }[],
  correctAnswer: string,
  studentAnswer: string,
  authoredExplanation: string
): string {
  const choicesText = choices
    .map((c) => `${c.label}) ${c.text}`)
    .join("\n");

  const result =
    studentAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase()
      ? "The student answered correctly."
      : `The student answered ${studentAnswer}, but the correct answer is ${correctAnswer}.`;

  return `Here is an SAT question and its explanation:\n\nQuestion:\n${questionStem}\n\n${choicesText}\n\nCorrect Answer: ${correctAnswer}\n${result}\n\nAuthored explanation: ${authoredExplanation}\n\nUsing the authored explanation as your foundation, give a clear, friendly explanation of why ${correctAnswer} is correct and why the other choices are wrong. Be concise but thorough.`;
}

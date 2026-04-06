import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { getAnthropicClient } from "@/server/ai/client";
import { TUTOR_SYSTEM_PROMPT, buildHintPrompt } from "@/server/ai/prompts";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { questionId, studentAnswer, hintLevel = 1 } = body;

  const question = await prisma.question.findUnique({
    where: { id: questionId },
    include: { choices: { orderBy: { label: "asc" } } },
  });

  if (!question) {
    return NextResponse.json({ error: "Question not found" }, { status: 404 });
  }

  const prompt = buildHintPrompt(
    question.stem,
    question.choices,
    studentAnswer ?? null,
    hintLevel as 1 | 2
  );

  const anthropic = getAnthropicClient();

  const stream = await anthropic.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 300,
    system: TUTOR_SYSTEM_PROMPT,
    messages: [{ role: "user", content: prompt }],
  });

  // Log the interaction asynchronously
  stream.finalMessage().then((msg) => {
    prisma.aiInteraction.create({
      data: {
        userId: session.user.id,
        questionId,
        interactionType: "hint",
        aiResponse: msg.content[0].type === "text" ? msg.content[0].text : "",
        tokensUsed: msg.usage.input_tokens + msg.usage.output_tokens,
      },
    }).catch(console.error);
  });

  return new Response(stream.toReadableStream(), {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const { exam, subject, score, total, answers, topicScores } = body

  const attempt = await prisma.quizAttempt.create({
    data: {
      userId: session.user.id,
      exam,
      subject,
      score,
      total,
      answers: JSON.stringify(answers),
      topicScores: JSON.stringify(topicScores),
    },
  })

  return NextResponse.json({ id: attempt.id })
}

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const attempts = await prisma.quizAttempt.findMany({
    where: { userId: session.user.id },
    orderBy: { completedAt: 'desc' },
    take: 50,
  })

  return NextResponse.json(attempts)
}

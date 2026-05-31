import { prisma } from '../db/prisma'
import { generateEmailReply } from './ai.service'
import { DraftStatus } from '@prisma/client'

export const generateDraftFromEmail = async ({
  email,
  userId,
}: {
  email: any
  userId: string
}) => {
  console.log('STEP 1: Draft Engine Started')

  const prompt = `
You are an AI email assistant.

From: ${email.from}
Subject: ${email.subject}
Body: ${email.snippet}

Write a professional reply email.
`

  console.log('STEP 2: Prompt created')

  const aiReply = await generateEmailReply(prompt)

  console.log('STEP 3: AI response received')

  const draft = await prisma.draft.create({
    data: {
      userId,
      subject: email.subject,
      body: email.snippet,
      aiResponse: aiReply,
      status: 'pending',
      threadId: email.threadId,
      emailFrom: email.from,
    },
  })

  console.log('STEP 4: Draft saved', draft.id)

  return draft
}

export const getDrafts = async (userId: string) => {
  return prisma.draft.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  })
}

export const updateDraftStatus = async (
  draftId: string,
  status: DraftStatus,
) => {
  return prisma.draft.update({
    where: { id: draftId },
    data: { status },
  })
}

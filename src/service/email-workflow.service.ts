import {
  fetchEmailDetails,
  normalizeEmail,
  fetchUnreadEmails,
} from './gmail.service'

import { generateEmailReply } from './ai.service'
import { prisma } from '../db/prisma'

export const processUnreadEmails = async (userId: string) => {
  console.log('🚀 WORKFLOW STARTED')

  const token = await prisma.token.findFirst({ where: { userId } })

  if (!token) throw new Error('No token found')

  console.log('🔑 TOKEN FOUND')

  // STEP 1: Gmail fetch (SERVICE)
  const data = await fetchUnreadEmails(token.accessToken)

  console.log('📩 RAW EMAILS:', data)

  const messages = (data.messages || []).slice(0, 5)

  const results = []

  // STEP 2: PROCESS LOOP
  for (const msg of messages) {
    console.log('➡ Processing email:', msg.id)

    const emailData = await fetchEmailDetails(token.accessToken, msg.id)

    const email = normalizeEmail(emailData)

    console.log('📧 Normalized Email:', email)

    // STEP 3: AI
    const prompt = `
From: ${email.from}
Subject: ${email.subject}
Body: ${email.snippet}

Write a professional reply email.
`

    const aiReply = await generateEmailReply(prompt)

    console.log('🤖 AI Response received')

    // STEP 4: SAVE DRAFT (via service)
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

    console.log('💾 Draft saved:', draft.id)

    results.push(draft)
  }

  console.log('✅ WORKFLOW COMPLETED')

  return {
    processed: results.length,
    drafts: results,
  }
}

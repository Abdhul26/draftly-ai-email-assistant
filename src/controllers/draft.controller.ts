import { Request, Response } from 'express'
import { prisma } from '../db/prisma'

import { getDrafts, updateDraftStatus } from '../service/draft.service'

import { DraftStatus } from '@prisma/client'
import { sendEmail } from '../service/gmail.service'

import { generateEmailReply } from '../service/ai.service'

interface DraftParams {
  id: string
}

export const testAI = async (req: Request, res: Response) => {
  try {
    console.log('CONTROLLER HIT')

    const { subject, body, from } = req.body

    console.log('BODY:', req.body)

    const prompt = `
From: ${from}
Subject: ${subject}
Body: ${body}

Write a professional reply.
`

    // console.log('STEP 2 PROMPT:', prompt)

    const reply = await generateEmailReply(prompt)

    // console.log('STEP 3 AI RESPONSE:', reply)

    // ✅ THIS IS WHAT RETURNS TO POSTMAN
    return res.status(200).json({
      success: true,
      aiReply: reply,
    })
  } catch (error: any) {
    console.error('ERROR:', error)

    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// services/draft.service.ts
export const listDrafts = async (req: Request, res: Response) => {
  try {
    const userId = req.body.userId

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'userId required',
      })
    }

    const drafts = await getDrafts(userId)

    return res.json({
      success: true,
      data: drafts,
    })
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

export const approveDraft = async (
  req: Request<DraftParams>,
  res: Response,
) => {
  try {
    console.log('APPROVE HIT')
    console.log('PARAMS:', req.params)

    const { id } = req.params

    if (!id) {
      console.log('❌ Missing ID')
      return res.status(400).json({ message: 'Draft id is required' })
    }

    console.log('✅ Updating draft:', id)

    const draft = await updateDraftStatus(id, DraftStatus.approved)

    console.log('✅ Draft updated:', draft)

    return res.json({
      success: true,
      data: draft,
    })
  } catch (err: any) {
    console.error('❌ ERROR in approveDraft:', err)
    return res.status(500).json({ message: err.message })
  }
}

export const rejectDraft = async (req: Request<DraftParams>, res: Response) => {
  try {
    console.log('REJECT HIT')
    console.log('PARAMS:', req.params)

    const { id } = req.params

    const draft = await updateDraftStatus(id, DraftStatus.rejected)

    console.log('✅ Rejected draft:', draft)

    return res.json({
      success: true,
      data: draft,
    })
  } catch (err: any) {
    console.error('❌ ERROR in rejectDraft:', err)
    return res.status(500).json({ message: err.message })
  }
}

export const sendDraft = async (req: Request<DraftParams>, res: Response) => {
  try {
    console.log('SEND HIT')
    console.log('PARAMS:', req.params)

    const { id } = req.params

    const draft = await prisma.draft.findUnique({
      where: { id },
    })

    console.log('📦 Draft fetched:', draft)

    if (!draft) {
      console.log('❌ Draft not found')
      return res.status(404).json({ message: 'Draft not found' })
    }

    const token = await prisma.token.findFirst()

    console.log('🔑 Token:', token?.id)

    if (!token) {
      return res.status(404).json({ message: 'No token found' })
    }

    console.log('📤 Sending email...')

    await sendEmail(
      token.accessToken,
      draft.emailFrom,
      draft.subject,
      draft.aiResponse,
    )

    console.log('📨 Email sent')

    await updateDraftStatus(id, DraftStatus.sent)

    console.log('✅ Status updated to SENT')

    return res.json({
      success: true,
      message: 'Email sent successfully',
    })
  } catch (err: any) {
    console.error('❌ ERROR in sendDraft:', err)
    return res.status(500).json({ message: err.message })
  }
}

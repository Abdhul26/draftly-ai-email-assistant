import { Request, Response } from 'express'
import { generateEmailReply } from '../service/ai.service'

export const generateReply = async (req: Request, res: Response) => {
  console.log('AI CONTROLLER HIT')
  console.log('BODY:', req.body)

  const { from, subject, body } = req.body

  if (!from || !subject || !body) {
    return res.status(400).send('Missing fields')
  }

  const prompt = `
You are an AI email assistant.

From: ${from}
Subject: ${subject}
Body: ${body}

Task:
Write a professional reply.
`

  console.log('PROMPT:', prompt)

  const reply = await generateEmailReply(prompt)

  return res.json({
    draft: reply,
  })
}

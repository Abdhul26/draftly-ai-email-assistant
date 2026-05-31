// controllers/workflow.controller.ts

import { Request, Response } from 'express'
import { processUnreadEmails } from '../service/email-workflow.service'

export const processUnreadEmailsController = async (
  req: Request,
  res: Response,
) => {
  try {
    console.log('WORKFLOW CONTROLLER HIT')

    // You can later replace this with auth user
    const userId = req.body.userId

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'userId is required',
      })
    }

    const result = await processUnreadEmails(userId)

    return res.status(200).json({
      success: true,
      data: result,
    })
  } catch (error: any) {
    console.error('WORKFLOW ERROR:', error)

    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

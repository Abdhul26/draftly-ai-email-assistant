import { Request, Response } from 'express'
import { prisma } from '../db/prisma'
import {
  fetchEmailList,
  fetchEmailDetails,
  normalizeEmail,
} from '../service/gmail.service'

/**
 * STEP 1: LIST EMAILS
 */
export const listEmails = async (req: Request, res: Response) => {
  try {
    const token = await prisma.token.findFirst()

    if (!token) {
      return res.status(404).json({
        success: false,
        message: 'No token found',
      })
    }

    const data = await fetchEmailList(token.accessToken)

    return res.status(200).json({
      success: true,
      data,
    })
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

/**
 * STEP 2: GET SINGLE EMAIL + NORMALIZE
 */
export const getEmailById = async (req: Request, res: Response) => {
  try {
    console.log('CONTROLLER HIT')

    const emailId = req.params.id

    if (!emailId || Array.isArray(emailId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid emailId',
      })
    }

    const token = await prisma.token.findFirst()

    if (!token) {
      return res.status(404).json({
        success: false,
        message: 'No token found',
      })
    }

    const emailData = await fetchEmailDetails(token.accessToken, emailId)

    if (emailData?.error) {
      return res.status(400).json({
        success: false,
        message: 'Gmail API error',
        error: emailData.error,
      })
    }

    const normalized = normalizeEmail(emailData)

    return res.status(200).json({
      success: true,
      data: normalized,
    })
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

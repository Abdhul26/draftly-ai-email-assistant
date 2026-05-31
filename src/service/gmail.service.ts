import { prisma } from '../db/prisma'

export const fetchEmailList = async (accessToken: string) => {
  const res = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages',
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  return await res.json()
}

export const fetchEmailDetails = async (
  accessToken: string,
  messageId: string,
) => {
  if (!messageId) throw new Error('messageId is required')

  const res = await fetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${messageId}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  return await res.json()
}

export const normalizeEmail = (emailData: any) => {
  const headers = emailData?.payload?.headers || []

  const getHeader = (name: string) =>
    headers.find((h: any) => h.name === name)?.value || ''

  return {
    id: emailData.id,
    threadId: emailData.threadId,
    subject: getHeader('Subject'),
    from: getHeader('From'),
    to: getHeader('To'),
    date: getHeader('Date'),
    snippet: emailData.snippet,
  }
}

export const sendEmail = async (
  accessToken: string,
  to: string,
  subject: string,
  body: string,
) => {
  const res = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        raw: Buffer.from(
          `To: ${to}\r\nSubject: ${subject}\r\n\r\n${body}`,
        ).toString('base64'),
      }),
    },
  )

  return res.json()
}

export const fetchUnreadEmails = async (accessToken: string) => {
  const res = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages?q=is:unread',
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  return await res.json()
}

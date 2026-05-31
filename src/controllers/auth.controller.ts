import { Request, Response } from 'express'
import { prisma } from '../db/prisma'
import {
  getGoogleAuthUrl,
  exchangeCodeForTokens,
} from '../service/auth.service'

export const googleAuth = (req: Request, res: Response) => {
  const url = getGoogleAuthUrl()

  res.redirect(url)
}

export const googleCallback = async (req: Request, res: Response) => {
  const code = req.query.code as string

  if (!code) {
    return res.status(400).send('Missing authorization code')
  }

  // 1. Exchange code for tokens
  const tokens = await exchangeCodeForTokens(code)

  const accessToken = tokens.access_token
  const refreshToken = tokens.refresh_token

  // 2. Get user info from Google
  const userInfoRes = await fetch(
    'https://www.googleapis.com/oauth2/v2/userinfo',
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  const userInfo = await userInfoRes.json()

  const email = userInfo.email
  const name = userInfo.name

  // 3. Create or update user
  const user = await prisma.user.upsert({
    where: { email },
    update: { name },
    create: {
      email,
      name,
    },
  })

  // 4. Store tokens
  await prisma.token.upsert({
    where: { userId: user.id },
    update: {
      accessToken,
      refreshToken,
    },
    create: {
      userId: user.id,
      accessToken,
      refreshToken,
    },
  })

  // 5. Response
  res.send({
    message: 'Google account connected successfully',
    user,
  })
}

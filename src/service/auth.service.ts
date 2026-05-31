import axios from 'axios'
import { env } from '../config/env'

export const getGoogleAuthUrl = () => {
  const baseUrl = 'https://accounts.google.com/o/oauth2/v2/auth'

  const params = new URLSearchParams({
    client_id: env.googleClientId,
    redirect_uri: 'http://localhost:3000/api/v1/auth/google/callback',
    response_type: 'code',
    scope: [
      'https://www.googleapis.com/auth/gmail.readonly',
      'https://www.googleapis.com/auth/gmail.send',
      'https://www.googleapis.com/auth/userinfo.email',
    ].join(' '),
    access_type: 'offline',
    prompt: 'consent',
  })

  return `${baseUrl}?${params.toString()}`
}

export const exchangeCodeForTokens = async (code: string) => {
  const url = 'https://oauth2.googleapis.com/token'

  const response = await axios.post(url, {
    code,
    client_id: env.googleClientId,
    client_secret: env.googleClientSecret,
    redirect_uri: 'http://localhost:3000/api/v1/auth/google/callback',
    grant_type: 'authorization_code',
  })

  return response.data
}

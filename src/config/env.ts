import dotenv from 'dotenv'

dotenv.config()

export const env = {
  port: process.env.PORT || 3000,

  googleClientId: process.env.GOOGLE_CLIENT_ID || '',

  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',

  openAIApiKey: process.env.OPENAI_API_KEY || '',
}

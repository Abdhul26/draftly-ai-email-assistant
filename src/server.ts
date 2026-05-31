import app from './app'
import { prisma } from './db/prisma'

import { env } from './config/env'

const PORT = env.port

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

async function testDB() {
  const users = await prisma.user.findMany()
  console.log('DB Connected:', users)
}

testDB()

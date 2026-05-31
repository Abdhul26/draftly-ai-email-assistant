// import { prisma } from '../db/prisma'

// export const markEmailProcessed = async (messageId: string) => {
//   return prisma.emailState.upsert({
//     where: { messageId },
//     update: { status: 'processed' },
//     create: {
//       messageId,
//       status: 'processed',
//     },
//   })
// }

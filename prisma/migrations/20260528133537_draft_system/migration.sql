/*
  Warnings:

  - Added the required column `aiResponse` to the `Draft` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emailFrom` to the `Draft` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Draft` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Draft" ADD COLUMN     "aiResponse" TEXT NOT NULL,
ADD COLUMN     "emailFrom" TEXT NOT NULL,
ADD COLUMN     "emailTo" TEXT,
ADD COLUMN     "threadId" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

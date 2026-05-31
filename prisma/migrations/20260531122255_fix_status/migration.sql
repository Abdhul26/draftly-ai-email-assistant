/*
  Warnings:

  - The `status` column on the `Draft` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "DraftStatus" AS ENUM ('pending', 'approved', 'rejected', 'sent');

-- AlterTable
ALTER TABLE "Draft" DROP COLUMN "status",
ADD COLUMN     "status" "DraftStatus" NOT NULL DEFAULT 'pending';

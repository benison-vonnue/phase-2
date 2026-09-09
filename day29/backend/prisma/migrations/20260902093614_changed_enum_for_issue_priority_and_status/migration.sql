/*
  Warnings:

  - The values [low,medium,high] on the enum `IssuePriority` will be removed. If these variants are still used in the database, this will fail.
  - The values [open,resolved] on the enum `IssueStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "IssuePriority_new" AS ENUM ('0', '1', '2');
ALTER TABLE "public"."Issue" ALTER COLUMN "priority" DROP DEFAULT;
ALTER TABLE "Issue" ALTER COLUMN "priority" TYPE "IssuePriority_new" USING ("priority"::text::"IssuePriority_new");
ALTER TYPE "IssuePriority" RENAME TO "IssuePriority_old";
ALTER TYPE "IssuePriority_new" RENAME TO "IssuePriority";
DROP TYPE "public"."IssuePriority_old";
ALTER TABLE "Issue" ALTER COLUMN "priority" SET DEFAULT '0';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "IssueStatus_new" AS ENUM ('0', '1');
ALTER TABLE "public"."Issue" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Issue" ALTER COLUMN "status" TYPE "IssueStatus_new" USING ("status"::text::"IssueStatus_new");
ALTER TYPE "IssueStatus" RENAME TO "IssueStatus_old";
ALTER TYPE "IssueStatus_new" RENAME TO "IssueStatus";
DROP TYPE "public"."IssueStatus_old";
ALTER TABLE "Issue" ALTER COLUMN "status" SET DEFAULT '0';
COMMIT;

-- AlterTable
ALTER TABLE "Issue" ALTER COLUMN "status" SET DEFAULT '0',
ALTER COLUMN "priority" SET DEFAULT '0';

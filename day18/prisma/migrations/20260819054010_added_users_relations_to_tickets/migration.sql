/*
  Warnings:

  - You are about to drop the column `assignee` on the `tickets` table. All the data in the column will be lost.
  - You are about to drop the column `customer` on the `tickets` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tickets" DROP COLUMN "assignee",
DROP COLUMN "customer",
ADD COLUMN     "assignee_id" INTEGER,
ADD COLUMN     "customer_id" INTEGER;

-- AddForeignKey
ALTER TABLE "tickets" ADD CONSTRAINT "tickets_assignee_id_fkey" FOREIGN KEY ("assignee_id") REFERENCES "users"("user_id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "tickets" ADD CONSTRAINT "tickets_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "users"("user_id") ON DELETE CASCADE ON UPDATE NO ACTION;

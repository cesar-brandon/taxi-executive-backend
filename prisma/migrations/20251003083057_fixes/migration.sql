/*
  Warnings:

  - You are about to alter the column `address` on the `client` table. The data in that column could be lost. The data in that column will be cast from `Text` to `Json`.
  - You are about to alter the column `secondary_address` on the `client` table. The data in that column could be lost. The data in that column will be cast from `Text` to `Json`.

*/
-- AlterTable
ALTER TABLE `client` MODIFY `address` JSON NOT NULL,
    MODIFY `secondary_address` JSON NULL;

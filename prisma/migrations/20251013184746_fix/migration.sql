/*
  Warnings:

  - You are about to alter the column `km_price` on the `fees` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Float`.
  - You are about to alter the column `min_price` on the `fees` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Float`.

*/
-- AlterTable
ALTER TABLE `fees` MODIFY `km_price` FLOAT NOT NULL,
    MODIFY `min_price` FLOAT NOT NULL DEFAULT 5;

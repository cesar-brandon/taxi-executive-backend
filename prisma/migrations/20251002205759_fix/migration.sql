/*
  Warnings:

  - You are about to alter the column `status` on the `driver` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(3))` to `Enum(EnumId(3))`.

*/
-- AlterTable
ALTER TABLE `driver` MODIFY `status` ENUM('AVAILABLE', 'BUSY', 'OUT_OF_SERVICE') NOT NULL DEFAULT 'AVAILABLE';

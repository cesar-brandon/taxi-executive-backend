/*
  Warnings:

  - You are about to drop the column `default_address` on the `client` table. All the data in the column will be lost.
  - Added the required column `address` to the `client` table without a default value. This is not possible if the table is not empty.
  - Added the required column `secondary_address` to the `client` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `client` DROP COLUMN `default_address`,
    ADD COLUMN `address` TEXT NOT NULL,
    ADD COLUMN `secondary_address` TEXT NOT NULL,
    MODIFY `status` ENUM('ACTIVE', 'BLOCKED', 'DELETED') NULL DEFAULT 'ACTIVE';

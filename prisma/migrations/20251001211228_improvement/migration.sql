/*
  Warnings:

  - Made the column `client_id` on table `service` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `service` DROP FOREIGN KEY `service_client_id_fkey`;

-- AlterTable
ALTER TABLE `service` MODIFY `client_id` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `service` ADD CONSTRAINT `service_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `client`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

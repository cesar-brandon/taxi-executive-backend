/*
  Warnings:

  - The values [PENDING] on the enum `service_status` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `service` MODIFY `status` ENUM('UNASSIGNED', 'ASSIGNED', 'CONFIRMED', 'ON_ROUTE', 'AT_DOOR', 'WITH_CUSTOMER', 'COMPLETED', 'REJECTED', 'CANCELED') NOT NULL;

-- CreateTable
CREATE TABLE `locations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `lat` FLOAT NOT NULL,
    `long` FLOAT NOT NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NOT NULL,
    `driver_id` INTEGER NOT NULL,

    UNIQUE INDEX `locations_driver_id_key`(`driver_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `locations` ADD CONSTRAINT `locations_driver_id_fkey` FOREIGN KEY (`driver_id`) REFERENCES `driver`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

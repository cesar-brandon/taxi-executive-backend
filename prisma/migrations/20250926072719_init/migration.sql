-- CreateTable
CREATE TABLE `service` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `driver_id` INTEGER NULL,
    `client_id` INTEGER NULL,
    `origin` JSON NOT NULL,
    `destination` JSON NOT NULL,
    `status` ENUM('UNASSIGNED', 'PENDING', 'ASSIGNED', 'CONFIRMED', 'ON_ROUTE', 'AT_DOOR', 'WITH_CUSTOMER', 'COMPLETED', 'REJECTED', 'CANCELED') NOT NULL,
    `price` INTEGER NOT NULL,
    `fixed_price` INTEGER NULL,
    `charged_amount` INTEGER NOT NULL,
    `invoiced_amount` INTEGER NOT NULL,
    `payment_method` ENUM('CASH', 'CREDIT') NOT NULL,
    `paid` BOOLEAN NOT NULL DEFAULT false,
    `date` DATETIME(0) NOT NULL,
    `is_inmediate` BOOLEAN NOT NULL DEFAULT false,
    `time_to_origin` TIME(0) NULL,
    `wait_time` TIME(0) NULL,
    `comments` TEXT NULL,
    `observations` TEXT NULL,
    `incidents` TEXT NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NOT NULL,

    INDEX `service_client_id_idx`(`client_id`),
    INDEX `service_driver_id_idx`(`driver_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `client` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `prefix` TEXT NOT NULL,
    `phone` TEXT NOT NULL,
    `show_phone` BOOLEAN NOT NULL DEFAULT true,
    `email` VARCHAR(191) NOT NULL,
    `status` ENUM('ACTIVE', 'BLOCKED', 'DELETED') NULL,
    `name` TEXT NOT NULL,
    `last_name` TEXT NOT NULL,
    `info` TEXT NOT NULL,
    `default_address` TEXT NOT NULL,
    `additional_info` TEXT NOT NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NOT NULL,

    UNIQUE INDEX `client_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `driver` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `firebase_uid` VARCHAR(191) NOT NULL,
    `legal_name` TEXT NOT NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `email` VARCHAR(191) NOT NULL,
    `dni` TEXT NOT NULL,
    `car_brand` TEXT NOT NULL,
    `car_model` TEXT NOT NULL,
    `name` TEXT NOT NULL,
    `last_name` TEXT NOT NULL,
    `is_admin` BOOLEAN NOT NULL DEFAULT false,
    `status` ENUM('AVALAIBLE', 'BUSY', 'OUT_OF_SERVICE') NOT NULL DEFAULT 'AVALAIBLE',
    `driver_license` TEXT NOT NULL,
    `plates` TEXT NOT NULL,
    `phone` TEXT NOT NULL,
    `user_status` ENUM('ACTIVE', 'BLOCKED', 'DELETED') NULL,
    `last_penalty_at` TIMESTAMP(0) NULL,
    `last_scheduled_service_at` TIMESTAMP(0) NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NOT NULL,

    UNIQUE INDEX `driver_firebase_uid_key`(`firebase_uid`),
    UNIQUE INDEX `driver_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `service` ADD CONSTRAINT `service_client_id_fkey` FOREIGN KEY (`client_id`) REFERENCES `client`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `service` ADD CONSTRAINT `service_driver_id_fkey` FOREIGN KEY (`driver_id`) REFERENCES `driver`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

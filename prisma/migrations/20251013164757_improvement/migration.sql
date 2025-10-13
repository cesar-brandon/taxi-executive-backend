-- AlterTable
ALTER TABLE `service` ADD COLUMN `flight_number` TEXT NULL,
    ADD COLUMN `is_airport` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `is_van` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `luggage_type` ENUM('CABIN', 'MEDIUM', 'LARGE', 'EXTRA_LARGE') NULL,
    ADD COLUMN `num_luggage` INTEGER NULL,
    ADD COLUMN `num_passengers` INTEGER NULL;

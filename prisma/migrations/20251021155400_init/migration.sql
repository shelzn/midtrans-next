-- CreateTable
CREATE TABLE `Transaction` (
    `order_id` VARCHAR(191) NOT NULL,
    `transaction_id` VARCHAR(191) NOT NULL,
    `username` VARCHAR(191) NOT NULL,
    `product` VARCHAR(191) NOT NULL,
    `amount` INTEGER NOT NULL,
    `method` VARCHAR(191) NOT NULL,
    `qr_url` VARCHAR(191) NULL,
    `payment_code` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL,
    `expired_time` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Transaction_order_id_key`(`order_id`),
    UNIQUE INDEX `Transaction_transaction_id_key`(`transaction_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

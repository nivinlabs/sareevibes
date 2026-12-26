-- SareeVibes database schema (MySQL 8 / MariaDB, Hostinger shared hosting)
-- Import via hPanel → Databases → phpMyAdmin → Import, after creating the
-- MySQL database. Safe to re-run: tables are created only if missing.

CREATE TABLE IF NOT EXISTS products (
    id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
    slug        VARCHAR(190) NOT NULL,
    name        VARCHAR(255) NOT NULL,
    category    ENUM('Silk','Cotton','Daily Wear','Festive') NOT NULL DEFAULT 'Silk',
    price       INT UNSIGNED NOT NULL COMMENT 'Selling price in whole INR',
    mrp         INT UNSIGNED NULL COMMENT 'Optional strike-through MRP in whole INR',
    stock       INT NOT NULL DEFAULT 0,
    colour      VARCHAR(120) NOT NULL DEFAULT '',
    fabric      VARCHAR(255) NOT NULL DEFAULT '',
    description TEXT NOT NULL,
    status      ENUM('live','draft') NOT NULL DEFAULT 'draft',
    featured    TINYINT(1) NOT NULL DEFAULT 0,
    images      JSON NULL COMMENT 'JSON array of image paths, e.g. ["/api/image.php?f=abc.jpg"]',
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_products_slug (slug),
    KEY idx_products_status_category (status, category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
    id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
    email         VARCHAR(190) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_admin_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Orders tables are created now so the Razorpay checkout phase only has
-- to add endpoints, not migrations.
CREATE TABLE IF NOT EXISTS orders (
    id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
    customer_name   VARCHAR(190) NOT NULL DEFAULT '',
    customer_phone  VARCHAR(32)  NOT NULL DEFAULT '',
    customer_email  VARCHAR(190) NOT NULL DEFAULT '',
    address         TEXT NOT NULL,
    total           INT UNSIGNED NOT NULL DEFAULT 0 COMMENT 'Total in whole INR',
    payment_status  ENUM('pending','paid','failed','cod') NOT NULL DEFAULT 'pending',
    order_status    ENUM('new','confirmed','shipped','delivered','cancelled') NOT NULL DEFAULT 'new',
    razorpay_order_id   VARCHAR(64) NULL,
    razorpay_payment_id VARCHAR(64) NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_orders_status (order_status, payment_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS order_items (
    id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
    order_id    INT UNSIGNED NOT NULL,
    product_id  INT UNSIGNED NULL,
    name        VARCHAR(255) NOT NULL COMMENT 'Product name snapshot at order time',
    price       INT UNSIGNED NOT NULL COMMENT 'Unit price in whole INR at order time',
    qty         INT UNSIGNED NOT NULL DEFAULT 1,
    PRIMARY KEY (id),
    KEY idx_order_items_order (order_id),
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id)
        REFERENCES orders (id) ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product FOREIGN KEY (product_id)
        REFERENCES products (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

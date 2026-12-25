<?php
/**
 * SareeVibes API configuration — TEMPLATE.
 *
 * On the server, copy this file to `config.php` (same folder) and fill in
 * the real MySQL credentials from hPanel → Databases → MySQL Databases.
 * `config.php` is git-ignored and must NEVER be committed or shared.
 */
return [
    // MySQL (Hostinger shared hosting: host is almost always "localhost")
    'db_host' => 'localhost',
    'db_name' => 'u123456789_sareevibes',
    'db_user' => 'u123456789_seller',
    'db_pass' => 'CHANGE_ME',

    // Where uploaded product photos are stored, relative to the site root.
    // The folder must exist and be writable by PHP (755 is usually enough).
    'upload_dir' => __DIR__ . '/../uploads',
    'upload_url' => '/uploads',

    // Max photo size in bytes (5 MB).
    'max_upload_bytes' => 5 * 1024 * 1024,

    // PHP session cookie name for the seller login.
    'session_name' => 'sareevibes_admin',

    // Origins allowed to call the API with credentials (CORS).
    // Leave empty in production: the storefront is served from the same
    // domain, so no CORS is needed. For local Next.js dev against the
    // live API you could add 'http://localhost:3000'.
    'allowed_origins' => [],
];

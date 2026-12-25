<?php
/**
 * SareeVibes API configuration — TEMPLATE.
 *
 * On the server, copy this file one level ABOVE public_html, name it
 * `sareevibes-config.php`, and fill in the real MySQL credentials from
 * hPanel → Databases → MySQL Databases. Do not keep it inside public_html:
 * Hostinger's Git deploy deletes server-only files there.
 * For local development, `api/config.php` also works (git-ignored).
 * The real config must NEVER be committed or shared.
 */
return [
    // MySQL (Hostinger shared hosting: host is almost always "localhost")
    'db_host' => 'localhost',
    'db_name' => 'u123456789_sareevibes',
    'db_user' => 'u123456789_seller',
    'db_pass' => 'CHANGE_ME',

    // Max photo size in bytes (5 MB). Photos are stored in
    // sareevibes-uploads/ above public_html, created automatically.
    'max_upload_bytes' => 5 * 1024 * 1024,

    // PHP session cookie name for the seller login.
    'session_name' => 'sareevibes_admin',

    // Origins allowed to call the API with credentials (CORS).
    // Leave empty in production: the storefront is served from the same
    // domain, so no CORS is needed. For local Next.js dev against the
    // live API you could add 'http://localhost:3000'.
    'allowed_origins' => [],
];

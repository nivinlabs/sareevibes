<?php
declare(strict_types=1);

/**
 * Load config once. The live config sits one level ABOVE public_html,
 * because Hostinger's Git deploy deletes server-only files inside it;
 * api/config.php is only a fallback for local development.
 */
function sv_config(): array
{
    static $config = null;
    if ($config === null) {
        $path = dirname(__DIR__, 2) . '/sareevibes-config.php';
        if (!is_file($path)) {
            $path = __DIR__ . '/config.php';
        }
        if (!is_file($path)) {
            sv_json(['error' => 'API not configured yet: no sareevibes-config.php one level above '
                . 'public_html, and no fallback api/config.php.'], 503);
        }
        $config = require $path;
    }
    return $config;
}

function sv_db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $c = sv_config();
        $dsn = sprintf(
            'mysql:host=%s;dbname=%s;charset=utf8mb4',
            $c['db_host'],
            $c['db_name']
        );
        try {
            $pdo = new PDO($dsn, $c['db_user'], $c['db_pass'], [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
        } catch (PDOException $e) {
            error_log('SareeVibes DB connection failed: ' . $e->getMessage());
            sv_json(['error' => 'Database unavailable.'], 503);
        }
    }
    return $pdo;
}

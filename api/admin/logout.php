<?php
declare(strict_types=1);

/** POST /api/admin/logout.php → ends the seller session. */
require_once __DIR__ . '/../helpers.php';

sv_cors();

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sv_json(['error' => 'Method not allowed.'], 405);
}

sv_require_admin();
sv_require_csrf();

$_SESSION = [];
$params = session_get_cookie_params();
setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'] ?? '', $params['secure'], $params['httponly']);
session_destroy();

sv_json(['ok' => true]);

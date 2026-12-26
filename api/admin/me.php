<?php
declare(strict_types=1);

/** GET /api/admin/me.php → current seller + CSRF token, or 401. */
require_once __DIR__ . '/../helpers.php';

sv_cors();

$admin = sv_require_admin();
sv_json(['admin' => $admin, 'csrf_token' => sv_csrf_token()]);

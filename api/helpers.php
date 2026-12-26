<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

/** Send a JSON response and stop. */
function sv_json(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Same-origin by default. Only origins explicitly listed in config get
 * CORS headers (with credentials), e.g. for local development.
 */
function sv_cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = sv_config()['allowed_origins'] ?? [];
    if ($origin !== '' && in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Content-Type, X-CSRF-Token');
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
        header('Vary: Origin');
    }
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

/** Read and decode a JSON request body (empty array when absent/invalid). */
function sv_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function sv_session_start(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    $config = sv_config();
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    session_name($config['session_name'] ?? 'sareevibes_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/',
        'secure'   => $https,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

/** The logged-in admin, or null. */
function sv_current_admin(): ?array
{
    sv_session_start();
    if (empty($_SESSION['admin_id'])) {
        return null;
    }
    return [
        'id'    => (int) $_SESSION['admin_id'],
        'email' => (string) ($_SESSION['admin_email'] ?? ''),
    ];
}

/** Require a logged-in admin; 401 JSON otherwise. */
function sv_require_admin(): array
{
    $admin = sv_current_admin();
    if ($admin === null) {
        sv_json(['error' => 'Please log in as seller first.'], 401);
    }
    return $admin;
}

/** CSRF token bound to the session; created on demand. */
function sv_csrf_token(): string
{
    sv_session_start();
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/** Require the X-CSRF-Token header to match the session token. */
function sv_require_csrf(): void
{
    sv_session_start();
    $sent = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!is_string($sent) || $sent === '' || empty($_SESSION['csrf_token'])
        || !hash_equals($_SESSION['csrf_token'], $sent)) {
        sv_json(['error' => 'Invalid or missing CSRF token. Refresh and try again.'], 403);
    }
}

/** URL-safe slug from a product name. */
function sv_slugify(string $text): string
{
    $text = strtolower(trim($text));
    $text = preg_replace('/[^a-z0-9]+/', '-', $text) ?? '';
    $text = trim($text, '-');
    return $text !== '' ? substr($text, 0, 170) : 'saree';
}

/** Make a slug unique by appending -2, -3, … when needed. */
function sv_unique_slug(PDO $pdo, string $base, ?int $excludeId = null): string
{
    $slug = $base;
    $n = 1;
    $stmt = $pdo->prepare(
        'SELECT COUNT(*) FROM products WHERE slug = :slug'
        . ($excludeId !== null ? ' AND id <> :id' : '')
    );
    while (true) {
        $params = ['slug' => $slug];
        if ($excludeId !== null) {
            $params['id'] = $excludeId;
        }
        $stmt->execute($params);
        if ((int) $stmt->fetchColumn() === 0) {
            return $slug;
        }
        $n++;
        $slug = $base . '-' . $n;
    }
}

/** Allowed photo extensions and the Content-Type each is served with. */
const SV_IMAGE_TYPES = [
    'jpg'  => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'png'  => 'image/png',
    'webp' => 'image/webp',
    'gif'  => 'image/gif',
];

/**
 * Photo storage, one level above public_html so Git deploys cannot delete
 * it. Deliberately not configurable: older configs carry an `upload_dir`
 * inside public_html, which must not be honoured.
 */
function sv_upload_dir(): string
{
    return dirname(__DIR__, 2) . '/sareevibes-uploads';
}

/** True for a bare image filename: no slashes, no leading dot, known extension. */
function sv_is_image_name(string $name): bool
{
    return preg_match('/^[A-Za-z0-9_-][A-Za-z0-9._-]*\.([A-Za-z]+)$/D', $name, $m) === 1
        && isset(SV_IMAGE_TYPES[strtolower($m[1])]);
}

function sv_image_url(string $name): string
{
    return '/api/image.php?f=' . $name;
}

/** Current URL for a stored image path (also old /uploads/ ones); null if invalid. */
function sv_normalise_image(mixed $img): ?string
{
    // Repo-shipped styling photos (public/models/<slug>.webp) can sit in the
    // list so the seller can order them among the uploaded photos.
    if (is_string($img) && preg_match('#^/models/[a-z0-9-]{1,190}\.webp$#D', $img) === 1) {
        return $img;
    }
    foreach (['/api/image.php?f=', '/uploads/'] as $prefix) {
        if (is_string($img) && str_starts_with($img, $prefix)) {
            $name = substr($img, strlen($prefix));
            return sv_is_image_name($name) ? sv_image_url($name) : null;
        }
    }
    return null;
}

const SV_CATEGORIES = ['Silk', 'Cotton', 'Daily Wear', 'Festive'];

/**
 * Validate + normalise product input from the admin form.
 * Returns [cleanData, errors]; cleanData is null when errors exist.
 */
function sv_validate_product(array $in): array
{
    $errors = [];

    $name = trim((string) ($in['name'] ?? ''));
    if ($name === '' || mb_strlen($name) > 255) {
        $errors['name'] = 'Product name is required (max 255 characters).';
    }

    $category = (string) ($in['category'] ?? '');
    if (!in_array($category, SV_CATEGORIES, true)) {
        $errors['category'] = 'Choose a valid category.';
    }

    $price = filter_var($in['price'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    if ($price === false) {
        $errors['price'] = 'Price must be a whole number of rupees, at least ₹1.';
    }

    $mrp = null;
    if (isset($in['mrp']) && $in['mrp'] !== '' && $in['mrp'] !== null) {
        $mrp = filter_var($in['mrp'], FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        if ($mrp === false) {
            $errors['mrp'] = 'MRP must be a whole number of rupees.';
        }
    }

    $stock = filter_var($in['stock'] ?? 0, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0]]);
    if ($stock === false) {
        $errors['stock'] = 'Stock must be 0 or more.';
    }

    $status = (string) ($in['status'] ?? 'draft');
    if (!in_array($status, ['live', 'draft'], true)) {
        $errors['status'] = 'Status must be live or draft.';
    }

    $images = [];
    if (isset($in['images']) && is_array($in['images'])) {
        $images = array_filter(array_map('sv_normalise_image', $in['images']));
        $images = array_slice(array_values(array_unique($images)), 0, 8);
    }

    if ($errors !== []) {
        return [null, $errors];
    }

    return [[
        'name'        => $name,
        'category'    => $category,
        'price'       => $price,
        'mrp'         => $mrp,
        'stock'       => $stock,
        'colour'      => mb_substr(trim((string) ($in['colour'] ?? '')), 0, 120),
        'fabric'      => mb_substr(trim((string) ($in['fabric'] ?? '')), 0, 255),
        'description' => trim((string) ($in['description'] ?? '')),
        'status'      => $status,
        'featured'    => !empty($in['featured']) ? 1 : 0,
        'images'      => $images,
    ], []];
}

/**
 * Shape a products DB row for admin JSON output, including the exact stock
 * count (matches the frontend Product type). Public endpoints must use
 * sv_public_product_out() instead.
 */
function sv_product_out(array $row): array
{
    $images = [];
    if (!empty($row['images'])) {
        $decoded = json_decode((string) $row['images'], true);
        if (is_array($decoded)) {
            $images = array_values(array_filter(array_map('sv_normalise_image', $decoded)));
        }
    }
    return [
        'id'          => (string) $row['id'],
        'slug'        => (string) $row['slug'],
        'name'        => (string) $row['name'],
        'category'    => (string) $row['category'],
        'price'       => (int) $row['price'],
        'mrp'         => $row['mrp'] === null ? null : (int) $row['mrp'],
        'stock'       => (int) $row['stock'],
        'colour'      => (string) $row['colour'],
        'fabric'      => (string) $row['fabric'],
        'description' => (string) $row['description'],
        'status'      => (string) $row['status'],
        'featured'    => (bool) $row['featured'],
        'images'      => $images,
        'created_at'  => $row['created_at'] ?? null,
        'updated_at'  => $row['updated_at'] ?? null,
    ];
}

/**
 * Shape a products DB row for public JSON output (matches the frontend
 * StorefrontProduct type). Customers only learn whether a product is
 * available, never the stock count.
 */
function sv_public_product_out(array $row): array
{
    $product = sv_product_out($row);
    $product['available'] = $product['stock'] > 0;
    unset($product['stock']);
    return $product;
}

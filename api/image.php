<?php
declare(strict_types=1);

/**
 * GET /api/image.php?f=<filename>
 * Serves one product photo from the uploads folder outside public_html.
 * Needs no config or database. Only plain image filenames are accepted.
 */
require_once __DIR__ . '/helpers.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'HEAD') {
    sv_json(['error' => 'Method not allowed.'], 405);
}

$name = $_GET['f'] ?? null;
if (!is_string($name) || !sv_is_image_name($name)) {
    sv_json(['error' => 'Invalid image name.'], 400);
}

// Second location: photos uploaded before storage moved out of public_html.
$path = null;
foreach ([sv_upload_dir(), dirname(__DIR__) . '/uploads'] as $dir) {
    if (is_file($dir . '/' . $name)) {
        $path = $dir . '/' . $name;
        break;
    }
}
if ($path === null) {
    header('Cache-Control: no-store');
    sv_json(['error' => 'Image not found.'], 404);
}

// Compression would make the Content-Length below wrong.
ini_set('zlib.output_compression', '0');
header('Content-Type: ' . SV_IMAGE_TYPES[strtolower(pathinfo($name, PATHINFO_EXTENSION))]);
header('Content-Length: ' . filesize($path));
header('X-Content-Type-Options: nosniff');
// Names are random and never reused, so browsers can cache for good.
header('Cache-Control: public, max-age=31536000, immutable');
if ($method === 'GET') {
    readfile($path);
}

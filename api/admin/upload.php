<?php
declare(strict_types=1);

/**
 * POST /api/admin/upload.php  (multipart, field name "image")
 * Validates and stores one product photo outside public_html with a random
 * name, returns { path: "/api/image.php?f=xxxx.jpg" }.
 */
require_once __DIR__ . '/../helpers.php';

sv_cors();
sv_require_admin();
sv_require_csrf();

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sv_json(['error' => 'Method not allowed.'], 405);
}

$config = sv_config();
$file = $_FILES['image'] ?? null;
if (!is_array($file) || ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    sv_json(['error' => 'No photo received. Choose an image and try again.'], 422);
}

$maxBytes = (int) ($config['max_upload_bytes'] ?? 5 * 1024 * 1024);
if ((int) $file['size'] <= 0 || (int) $file['size'] > $maxBytes) {
    sv_json(['error' => 'Photo must be under ' . round($maxBytes / 1048576, 1) . ' MB.'], 422);
}

// Whitelist by real MIME type (not the client-supplied name/type).
$allowed = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/gif'  => 'gif',
];
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file['tmp_name']);
if (!is_string($mime) || !isset($allowed[$mime])) {
    sv_json(['error' => 'Only JPG, PNG, WebP or GIF photos are allowed.'], 422);
}
if (@getimagesize($file['tmp_name']) === false) {
    sv_json(['error' => 'That file does not look like a valid image.'], 422);
}

$dir = sv_upload_dir();
if (!is_dir($dir) && !@mkdir($dir, 0755, true)) {
    sv_json(['error' => 'Upload folder is not writable on the server.'], 500);
}

$name = bin2hex(random_bytes(16)) . '.' . $allowed[$mime];
$dest = $dir . '/' . $name;
if (!move_uploaded_file($file['tmp_name'], $dest)) {
    sv_json(['error' => 'Could not save the photo on the server.'], 500);
}
chmod($dest, 0644);

sv_json(['path' => sv_image_url($name)], 201);

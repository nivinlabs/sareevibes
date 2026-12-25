<?php
declare(strict_types=1);

/**
 * Public product endpoints (no login needed, live products only):
 *   GET /api/products.php                 → list, newest first
 *   GET /api/products.php?category=Silk   → list filtered by category
 *   GET /api/products.php?slug=my-saree   → single product
 *
 * Responses carry an `available` boolean, never the stock count.
 */
require_once __DIR__ . '/helpers.php';

sv_cors();

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    sv_json(['error' => 'Method not allowed.'], 405);
}

$pdo = sv_db();

$slug = trim((string) ($_GET['slug'] ?? ''));
if ($slug !== '') {
    $stmt = $pdo->prepare(
        "SELECT * FROM products WHERE slug = :slug AND status = 'live' LIMIT 1"
    );
    $stmt->execute(['slug' => $slug]);
    $row = $stmt->fetch();
    if (!$row) {
        sv_json(['error' => 'Product not found.'], 404);
    }
    sv_json(['product' => sv_public_product_out($row)]);
}

$category = trim((string) ($_GET['category'] ?? ''));
if ($category !== '' && in_array($category, SV_CATEGORIES, true)) {
    $stmt = $pdo->prepare(
        "SELECT * FROM products WHERE status = 'live' AND category = :category
         ORDER BY featured DESC, created_at DESC"
    );
    $stmt->execute(['category' => $category]);
} else {
    $stmt = $pdo->query(
        "SELECT * FROM products WHERE status = 'live'
         ORDER BY featured DESC, created_at DESC"
    );
}

$products = array_map('sv_public_product_out', $stmt->fetchAll());
sv_json(['products' => $products]);

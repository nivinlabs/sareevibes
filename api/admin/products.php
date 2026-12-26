<?php
declare(strict_types=1);

/**
 * Seller product management (login + CSRF required for mutations):
 *   GET    /api/admin/products.php        → all products incl. drafts
 *   GET    /api/admin/products.php?id=5   → single product
 *   POST   /api/admin/products.php        → create product
 *   PUT    /api/admin/products.php        → update product (id in body)
 *   DELETE /api/admin/products.php?id=5   → delete product
 */
require_once __DIR__ . '/../helpers.php';

sv_cors();
sv_require_admin();

$pdo = sv_db();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
    if ($id !== false && $id !== null) {
        $stmt = $pdo->prepare('SELECT * FROM products WHERE id = :id LIMIT 1');
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();
        if (!$row) {
            sv_json(['error' => 'Product not found.'], 404);
        }
        sv_json(['product' => sv_product_out($row)]);
    }
    $rows = $pdo->query('SELECT * FROM products ORDER BY created_at DESC')->fetchAll();
    sv_json(['products' => array_map('sv_product_out', $rows)]);
}

sv_require_csrf();

if ($method === 'POST' || $method === 'PUT') {
    $body = sv_body();
    [$data, $errors] = sv_validate_product($body);
    if ($data === null) {
        sv_json(['error' => 'Please fix the highlighted fields.', 'fields' => $errors], 422);
    }

    if ($method === 'POST') {
        $slug = sv_unique_slug($pdo, sv_slugify($data['name']));
        $stmt = $pdo->prepare(
            'INSERT INTO products
                (slug, name, category, price, mrp, stock, colour, fabric,
                 description, status, featured, images)
             VALUES
                (:slug, :name, :category, :price, :mrp, :stock, :colour, :fabric,
                 :description, :status, :featured, :images)'
        );
        $stmt->execute([
            'slug'        => $slug,
            'name'        => $data['name'],
            'category'    => $data['category'],
            'price'       => $data['price'],
            'mrp'         => $data['mrp'],
            'stock'       => $data['stock'],
            'colour'      => $data['colour'],
            'fabric'      => $data['fabric'],
            'description' => $data['description'],
            'status'      => $data['status'],
            'featured'    => $data['featured'],
            'images'      => json_encode($data['images']),
        ]);
        $id = (int) $pdo->lastInsertId();
        $status = 201;
    } else {
        $id = filter_var($body['id'] ?? null, FILTER_VALIDATE_INT);
        if ($id === false || $id === null) {
            sv_json(['error' => 'Product id is required for update.'], 422);
        }
        $stmt = $pdo->prepare('SELECT slug FROM products WHERE id = :id LIMIT 1');
        $stmt->execute(['id' => $id]);
        if (!$stmt->fetch()) {
            sv_json(['error' => 'Product not found.'], 404);
        }
        // Keep the existing slug so shared product links never break.
        $stmt = $pdo->prepare(
            'UPDATE products SET
                name = :name, category = :category, price = :price, mrp = :mrp,
                stock = :stock, colour = :colour, fabric = :fabric,
                description = :description, status = :status,
                featured = :featured, images = :images
             WHERE id = :id'
        );
        $stmt->execute([
            'id'          => $id,
            'name'        => $data['name'],
            'category'    => $data['category'],
            'price'       => $data['price'],
            'mrp'         => $data['mrp'],
            'stock'       => $data['stock'],
            'colour'      => $data['colour'],
            'fabric'      => $data['fabric'],
            'description' => $data['description'],
            'status'      => $data['status'],
            'featured'    => $data['featured'],
            'images'      => json_encode($data['images']),
        ]);
        $status = 200;
    }

    $stmt = $pdo->prepare('SELECT * FROM products WHERE id = :id LIMIT 1');
    $stmt->execute(['id' => $id]);
    sv_json(['product' => sv_product_out($stmt->fetch())], $status);
}

if ($method === 'DELETE') {
    $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
    if ($id === false || $id === null) {
        sv_json(['error' => 'Product id is required.'], 422);
    }
    $stmt = $pdo->prepare('DELETE FROM products WHERE id = :id');
    $stmt->execute(['id' => $id]);
    if ($stmt->rowCount() === 0) {
        sv_json(['error' => 'Product not found.'], 404);
    }
    sv_json(['ok' => true]);
}

sv_json(['error' => 'Method not allowed.'], 405);

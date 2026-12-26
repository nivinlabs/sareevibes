<?php
declare(strict_types=1);

/** POST /api/admin/login.php  { email, password } → starts seller session. */
require_once __DIR__ . '/../helpers.php';

sv_cors();

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sv_json(['error' => 'Method not allowed.'], 405);
}

$body = sv_body();
$email = strtolower(trim((string) ($body['email'] ?? '')));
$password = (string) ($body['password'] ?? '');

if ($email === '' || $password === '') {
    sv_json(['error' => 'Email and password are required.'], 422);
}

$pdo = sv_db();
$stmt = $pdo->prepare('SELECT id, email, password_hash FROM admin_users WHERE email = :email LIMIT 1');
$stmt->execute(['email' => $email]);
$admin = $stmt->fetch();

// Always run password_verify (against a dummy hash when the email is
// unknown) so response timing does not reveal which emails exist.
$hash = $admin['password_hash']
    ?? '$2y$10$usesomesillystringfore7hnbRJHxXVLeakoG8K30oukPsA.ztMG';
if (!$admin || !password_verify($password, $hash)) {
    sv_json(['error' => 'Invalid email or password.'], 401);
}

sv_session_start();
session_regenerate_id(true);
$_SESSION['admin_id'] = (int) $admin['id'];
$_SESSION['admin_email'] = (string) $admin['email'];
$_SESSION['csrf_token'] = bin2hex(random_bytes(32));

sv_json([
    'admin'      => ['id' => (int) $admin['id'], 'email' => (string) $admin['email']],
    'csrf_token' => $_SESSION['csrf_token'],
]);

<?php
declare(strict_types=1);

/**
 * ONE-TIME seller account setup.
 *
 * 1. Create the MySQL database + sareevibes-config.php (above public_html) and import schema.sql first.
 * 2. Upload this file by hand to public_html/api/ (it is deliberately left
 *    out of the deploy branch), then open
 *    https://sareevibes.com/api/install.php and create the first seller login.
 * 3. DELETE this file from the server immediately afterwards.
 *
 * Safety: this script refuses to run once any admin user exists, so it
 * cannot be used to take over the shop later — but delete it anyway.
 */
require_once __DIR__ . '/helpers.php';

$pdo = sv_db();
$count = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
if ($count > 0) {
    http_response_code(403);
    exit('Setup already completed. Delete api/install.php from the server.');
}

$error = '';
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $email = strtolower(trim((string) ($_POST['email'] ?? '')));
    $password = (string) ($_POST['password'] ?? '');
    $confirm = (string) ($_POST['confirm'] ?? '');

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = 'Enter a valid email address.';
    } elseif (strlen($password) < 10) {
        $error = 'Use a password of at least 10 characters.';
    } elseif ($password !== $confirm) {
        $error = 'Passwords do not match.';
    } else {
        $stmt = $pdo->prepare(
            'INSERT INTO admin_users (email, password_hash) VALUES (:email, :hash)'
        );
        $stmt->execute([
            'email' => $email,
            'hash'  => password_hash($password, PASSWORD_DEFAULT),
        ]);
        echo '<!doctype html><meta charset="utf-8"><title>SareeVibes setup</title>'
            . '<body style="font-family:Georgia,serif;max-width:520px;margin:60px auto;padding:0 20px">'
            . '<h1 style="color:#6d1028">Seller account created ✓</h1>'
            . '<p>Now <strong>delete <code>api/install.php</code></strong> from the server '
            . '(hPanel → File Manager), then log in at '
            . '<a href="/admin/login">/admin/login</a>.</p></body>';
        exit;
    }
}
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>SareeVibes — first-time setup</title></head>
<body style="font-family:Georgia,serif;max-width:520px;margin:60px auto;padding:0 20px;color:#2b1a1e">
  <h1 style="color:#6d1028">Create the seller login</h1>
  <p>This one-time page creates the first SareeVibes seller account.
     Delete <code>api/install.php</code> from the server right after.</p>
  <?php if ($error !== ''): ?>
    <p style="background:#f9e2e2;padding:12px 16px;border-radius:10px"><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></p>
  <?php endif; ?>
  <form method="post" style="display:grid;gap:14px;margin-top:24px">
    <label>Seller email
      <input type="email" name="email" required autocomplete="username"
             style="display:block;width:100%;padding:12px;margin-top:6px">
    </label>
    <label>Password (at least 10 characters)
      <input type="password" name="password" required minlength="10" autocomplete="new-password"
             style="display:block;width:100%;padding:12px;margin-top:6px">
    </label>
    <label>Confirm password
      <input type="password" name="confirm" required minlength="10" autocomplete="new-password"
             style="display:block;width:100%;padding:12px;margin-top:6px">
    </label>
    <button type="submit" style="background:#6d1028;color:#fff;border:0;padding:14px;border-radius:999px;font-size:1rem;cursor:pointer">
      Create seller account
    </button>
  </form>
</body>
</html>

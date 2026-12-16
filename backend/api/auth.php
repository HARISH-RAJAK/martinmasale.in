<?php
// backend/api/auth.php
require_once dirname(__DIR__) . '/config/cors.php';
require_once dirname(__DIR__) . '/config/db.php';
require_once dirname(__DIR__) . '/helpers/auth.php';
require_once dirname(__DIR__) . '/helpers/bootstrap.php';

$action = $_GET['action'] ?? 'login';
$method = $_SERVER['REQUEST_METHOD'];

$db = Database::getConnection();
ensureDatabaseSchema($db);

if ($action === 'login' && $method === 'POST') {
    $data = getJsonInput();
    $username = trim($data['username'] ?? '');
    $password = trim($data['password'] ?? '');

    if (empty($username) || empty($password)) {
        jsonResponse(false, 'Please enter both username and password.', null, 400);
    }

    // Self-heal: auto-seed default admin if admins table is empty
    $countAdmins = (int)$db->query("SELECT COUNT(*) FROM admins")->fetchColumn();
    if ($countAdmins === 0) {
        $seedHash = password_hash('password123', PASSWORD_BCRYPT);
        $seedStmt = $db->prepare("INSERT INTO admins (username, password_hash, email) VALUES ('admin', :hash, 'admin@martinmasale.com')");
        $seedStmt->execute([':hash' => $seedHash]);
    }

    $stmt = $db->prepare("SELECT * FROM admins WHERE username = :username OR email = :email LIMIT 1");
    $stmt->execute([':username' => $username, ':email' => $username]);
    $admin = $stmt->fetch();

    // Self-heal placeholder seed hash if still present from initial schema import
    $placeholderHash = '$2y$10$wI4f06Y.B9/XN1T5b7fN1u0kQyU10q69wU0c9R44Q5e2fCq1eZ4fK';
    $passwordValid = $admin && password_verify($password, $admin['password_hash']);
    if (!$passwordValid && $admin && $admin['password_hash'] === $placeholderHash && $password === 'password123') {
        $upgradedHash = password_hash('password123', PASSWORD_BCRYPT);
        $upSeed = $db->prepare("UPDATE admins SET password_hash = :hash WHERE id = :id");
        $upSeed->execute([':hash' => $upgradedHash, ':id' => $admin['id']]);
        $passwordValid = true;
    }

    if (!$passwordValid) {
        jsonResponse(false, 'Invalid username or password. Please try again.', null, 401);
    }

    $token = AuthHelper::generateToken([
        'id' => $admin['id'],
        'username' => $admin['username'],
        'email' => $admin['email']
    ]);

    jsonResponse(true, 'Login successful!', [
        'token' => $token,
        'admin' => [
            'id' => $admin['id'],
            'username' => $admin['username'],
            'email' => $admin['email']
        ]
    ]);
}

if ($action === 'verify' && $method === 'GET') {
    $admin = AuthHelper::requireAdmin();
    jsonResponse(true, 'Session valid', ['admin' => $admin]);
}

if ($action === 'change_password' && $method === 'POST') {
    $currentAdmin = AuthHelper::requireAdmin();
    $data = getJsonInput();
    $oldPass = $data['old_password'] ?? '';
    $newPass = $data['new_password'] ?? '';

    if (strlen($newPass) < 6) {
        jsonResponse(false, 'नया पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।', null, 400);
    }

    $stmt = $db->prepare("SELECT password_hash FROM admins WHERE id = :id");
    $stmt->execute([':id' => $currentAdmin['id']]);
    $admin = $stmt->fetch();

    if (!$admin || !password_verify($oldPass, $admin['password_hash'])) {
        jsonResponse(false, 'वर्तमान पासवर्ड गलत है।', null, 400);
    }

    $newHash = password_hash($newPass, PASSWORD_BCRYPT);
    $upStmt = $db->prepare("UPDATE admins SET password_hash = :hash WHERE id = :id");
    $upStmt->execute([':hash' => $newHash, ':id' => $currentAdmin['id']]);

    jsonResponse(true, 'पासवर्ड सफलतापूर्वक बदल दिया गया!');
}

jsonResponse(false, 'Invalid auth endpoint', null, 404);

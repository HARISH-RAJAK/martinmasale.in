<?php
// backend/helpers/auth.php
require_once dirname(__DIR__) . '/config/env.php';
require_once dirname(__DIR__) . '/config/cors.php';

class AuthHelper {
    private static function getSecret(): string {
        return env('JWT_SECRET', 'martin_masale_secret_key_1990_fallback');
    }

    public static function generateToken(array $payload, int $expirySeconds = 86400 * 7): string {
        $header = base64_encode(json_encode(['typ' => 'JWT', 'alg' => 'HS256']));
        $payload['exp'] = time() + $expirySeconds;
        $payload['iat'] = time();
        $payloadEncoded = base64_encode(json_encode($payload));

        $signature = hash_hmac('sha256', "{$header}.{$payloadEncoded}", self::getSecret(), true);
        $signatureEncoded = base64_encode($signature);

        return "{$header}.{$payloadEncoded}.{$signatureEncoded}";
    }

    public static function verifyToken(string $token): ?array {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            return null;
        }

        list($header, $payloadEncoded, $signatureEncoded) = $parts;

        $expectedSig = base64_encode(hash_hmac('sha256', "{$header}.{$payloadEncoded}", self::getSecret(), true));

        if (!hash_equals($expectedSig, $signatureEncoded)) {
            return null;
        }

        $payload = json_decode(base64_decode($payloadEncoded), true);
        if (!is_array($payload) || !isset($payload['exp']) || $payload['exp'] < time()) {
            return null; // Expired or malformed
        }

        return $payload;
    }

    public static function requireAdmin(): array {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION']
            ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
            ?? '';

        if (empty($authHeader) && function_exists('apache_request_headers')) {
            $headers = apache_request_headers();
            if (is_array($headers)) {
                $lower = array_change_key_case($headers, CASE_LOWER);
                $authHeader = $lower['authorization'] ?? '';
                if (empty($authHeader) && !empty($lower['x-admin-token'])) {
                    $authHeader = 'Bearer ' . trim($lower['x-admin-token']);
                }
            }
        }

        if (empty($authHeader) && !empty($_SERVER['HTTP_X_ADMIN_TOKEN'])) {
            $authHeader = 'Bearer ' . trim($_SERVER['HTTP_X_ADMIN_TOKEN']);
        }

        if (preg_match('/Bearer\s+(.+)/i', $authHeader, $matches)) {
            $token = trim($matches[1]);
            $admin = self::verifyToken($token);
            if ($admin && isset($admin['id'])) {
                return $admin;
            }
        }

        jsonResponse(false, 'Unauthorized. Please login to access the admin panel.', null, 401);
        exit;
    }
}

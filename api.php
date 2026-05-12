<?php
header('Content-Type: application/json; charset=utf-8');

// Простой пароль для защиты сохранения (можно поменять)
$admin_password = 'admin';

$data_file = __DIR__ . '/data.json';

// Получение данных
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($data_file)) {
        echo file_get_contents($data_file);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Data file not found']);
    }
    exit;
}

// Сохранение данных
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    if (!$input) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON']);
        exit;
    }

    if (!isset($input['password']) || $input['password'] !== $admin_password) {
        http_response_code(403);
        echo json_encode(['error' => 'Unauthorized']);
        exit;
    }

    // Удаляем пароль из данных перед сохранением
    $new_data = $input['data'];
    
    if (file_put_contents($data_file, json_encode($new_data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT))) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save data']);
    }
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
?>

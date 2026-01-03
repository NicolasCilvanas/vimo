<?php
header('Content-Type: application/json');

// 模拟用户验证
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $username = $data['user'] ?? '';

    if ($username == 'test') {
        echo json_encode(['status' => 'success', 'message' => '登录成功']);
    } else {
        echo json_encode(['status' => 'error', 'message' => '用户名或密码错误']);
    }
}
?>

<?php
header('Content-Type: application/json');

// 模拟下注接口
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $amount = $data['amount'] ?? 0;

    if ($amount > 0) {
        echo json_encode(['status' => 'success', 'message' => '下注成功', 'bet_amount' => $amount]);
    } else {
        echo json_encode(['status' => 'error', 'message' => '下注金额无效']);
    }
}
?>

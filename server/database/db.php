<?php

$host = 'localhost';
$dbname = 'vimo';
$username = 'root';
$password = 'LPQa0101@';

// 创建数据库连接
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo "数据库连接失败: " . $e->getMessage();
}
?>

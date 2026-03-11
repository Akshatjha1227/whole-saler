<?php
header('Content-Type: application/json');

// Database config
$host = 'localhost';
$db   = 'pharmacy_db';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
  PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
  $pdo = new PDO($dsn, $user, $pass, $options);

  // Get counts
  $medicines = $pdo->query("SELECT COUNT(*) FROM medicines")->fetchColumn();
  $orders = $pdo->query("SELECT COUNT(*) FROM orders")->fetchColumn();
  $customers = $pdo->query("SELECT COUNT(*) FROM customers")->fetchColumn();

  echo json_encode([
    'medicines' => $medicines,
    'orders' => $orders,
    'customers' => $customers
  ]);

} catch (PDOException $e) {
  http_response_code(500);
  echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}

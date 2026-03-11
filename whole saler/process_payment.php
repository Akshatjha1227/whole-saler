<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "pharmacydb";

// Create DB connection
$conn = new mysqli($host, $user, $pass, $dbname);

// Check connection
if ($conn->connect_error) {
  die("Database connection failed: " . $conn->connect_error);
}

// Get and sanitize input
$name    = $conn->real_escape_string($_POST['name'] ?? '');
$email   = $conn->real_escape_string($_POST['email'] ?? '');
$amount  = floatval($_POST['amount'] ?? 0);
$method  = $conn->real_escape_string($_POST['method'] ?? '');
$details = $conn->real_escape_string($_POST['details'] ?? '');

if (!$name || !$email || !$amount || !$method) {
  echo "All required fields must be filled.";
  exit;
}

// Insert payment
$sql = "INSERT INTO payments (name, email, amount, method, details) VALUES (?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssdss", $name, $email, $amount, $method, $details);

if ($stmt->execute()) {
  echo "success";
} else {
  echo "Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>

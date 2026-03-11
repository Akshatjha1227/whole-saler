<?php
header("Content-Type: application/json");

// Connect to MySQL
$conn = new mysqli("localhost", "root", "", "pharmacydb");

if ($conn->connect_error) {
  echo json_encode(["status" => "error", "message" => "Connection failed"]);
  exit();
}

// Read JSON input
$data = json_decode(file_get_contents("php://input"), true);

// Sanitize inputs
$name = $conn->real_escape_string($data['name']);
$address = $conn->real_escape_string($data['address']);
$phone = $conn->real_escape_string($data['phone']);
$order_id = $conn->real_escape_string($data['orderId']);
$tracking_code = $conn->real_escape_string($data['trackingCode']);
$cart_json = $conn->real_escape_string(json_encode($data['cart']));

$total = 0;
foreach ($data['cart'] as $item) {
  $total += $item['price'] * $item['quantity'];
}

// Insert into database
$sql = "INSERT INTO orders (order_id, name, address, phone, cart_items, total, tracking_code)
        VALUES ('$order_id', '$name', '$address', '$phone', '$cart_json', '$total', '$tracking_code')";

if ($conn->query($sql)) {
  echo json_encode(["status" => "success", "trackingCode" => $tracking_code]);
} else {
  echo json_encode(["status" => "error", "message" => "Failed to save order"]);
}

$conn->close();
?>

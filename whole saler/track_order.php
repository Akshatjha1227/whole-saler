<?php
header("Content-Type: application/json");

// Connect to DB
$conn = new mysqli("localhost", "root", "", "pharmacydb");
if ($conn->connect_error) {
  echo json_encode(["status" => "error", "message" => "Database connection failed"]);
  exit();
}

// Get tracking code from POST
$data = json_decode(file_get_contents("php://input"), true);
$trackingCode = isset($data["trackingCode"]) ? $conn->real_escape_string($data["trackingCode"]) : "";

if (!$trackingCode) {
  echo json_encode(["status" => "error", "message" => "Tracking code required"]);
  exit();
}

// Search for order
$sql = "SELECT * FROM orders WHERE tracking_code = '$trackingCode' LIMIT 1";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
  $order = $result->fetch_assoc();
  echo json_encode([
    "status" => "success",
    "order" => [
      "order_id" => $order["order_id"],
      "name" => $order["name"],
      "address" => $order["address"],
      "phone" => $order["phone"],
      "total" => $order["total"],
      "items" => json_decode($order["cart_items"], true),
      "created_at" => $order["created_at"]
    ]
  ]);
} else {
  echo json_encode(["status" => "error", "message" => "Order not found"]);
}

$conn->close();
?>

<?php
header("Content-Type: application/json");

// 1. Database Connection
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "pharmacydb";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
  echo json_encode(["status" => "error", "message" => "Database connection failed"]);
  exit();
}

// 2. Fetch Products
$sql = "SELECT * FROM products";
$result = $conn->query($sql);

$medicines = [];
$syringes = [];

if ($result->num_rows > 0) {
  while ($row = $result->fetch_assoc()) {
    $product = [
      "name" => $row["name"],
      "price" => $row["price"],
      "desc" => $row["description"],
      "img" => $row["image"]
    ];

    if ($row["category"] === "medicine") {
      $medicines[] = $product;
    } elseif ($row["category"] === "syringe") {
      $syringes[] = $product;
    }
  }

  echo json_encode([
    "status" => "success",
    "medicines" => $medicines,
    "syringes" => $syringes
  ]);
} else {
  echo json_encode([
    "status" => "success",
    "medicines" => [],
    "syringes" => []
  ]);
}

$conn->close();
?>

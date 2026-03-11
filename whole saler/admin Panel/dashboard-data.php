<?php
header('Content-Type: application/json');

// Database connection
$host = "localhost";
$username = "root";
$password = "";
$dbname = "pharmacy_db";

$conn = new mysqli($host, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
  echo json_encode(["error" => "Database connection failed"]);
  exit;
}

// Today's date
$today = date("Y-m-d");

// Initialize response
$response = [
  "total_medicines" => 0,
  "low_stock" => 0,
  "todays_sales" => 0.00,
  "total_customers" => 0,
  "recent_sales" => [],
  "low_stock_items" => []
];

// Total Medicines
$result = $conn->query("SELECT COUNT(*) AS count FROM medicines");
if ($result && $row = $result->fetch_assoc()) {
  $response["total_medicines"] = (int)$row["count"];
}

// Low Stock Count
$result = $conn->query("SELECT COUNT(*) AS count FROM medicines WHERE stock < min_stock");
if ($result && $row = $result->fetch_assoc()) {
  $response["low_stock"] = (int)$row["count"];
}

// Today's Sales
$result = $conn->query("SELECT SUM(amount) AS total FROM sales WHERE DATE(sale_date) = '$today'");
if ($result && $row = $result->fetch_assoc()) {
  $response["todays_sales"] = number_format((float)$row["total"], 2, '.', '');
}

// Total Customers
$result = $conn->query("SELECT COUNT(*) AS count FROM customers");
if ($result && $row = $result->fetch_assoc()) {
  $response["total_customers"] = (int)$row["count"];
}

// Recent Sales (last 5)
$result = $conn->query("
  SELECT m.name AS medicine_name, s.quantity, s.amount
  FROM sales s
  JOIN medicines m ON s.medicine_id = m.id
  ORDER BY s.sale_date DESC
  LIMIT 5
");
if ($result) {
  while ($row = $result->fetch_assoc()) {
    $response["recent_sales"][] = [
      "medicine_name" => $row["medicine_name"],
      "quantity" => (int)$row["quantity"],
      "amount" => (float)$row["amount"]
    ];
  }
}

// Low Stock Items (detailed)
$result = $conn->query("SELECT name, stock, min_stock AS min_level FROM medicines WHERE stock < min_stock");
if ($result) {
  while ($row = $result->fetch_assoc()) {
    $response["low_stock_items"][] = [
      "name" => $row["name"],
      "stock" => (int)$row["stock"],
      "min_level" => (int)$row["min_level"]
    ];
  }
}

echo json_encode($response);
$conn->close();
?>

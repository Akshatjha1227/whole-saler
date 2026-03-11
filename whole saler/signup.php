<?php
header("Content-Type: application/json");

// Database connection
$conn = new mysqli("localhost", "root", "", "pharmacydb");

if ($conn->connect_error) {
  echo json_encode(["status" => "error", "message" => "Database connection failed."]);
  exit;
}

// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

// Validate required fields
if (
  empty($data['username']) || empty($data['email']) || empty($data['gst']) ||
  empty($data['hospital']) || empty($data['hospitalType']) || empty($data['hospitalAddress']) ||
  empty($data['password'])
) {
  echo json_encode(["status" => "error", "message" => "Missing required fields."]);
  exit;
}

// Sanitize and prepare
$username = $conn->real_escape_string($data['username']);
$email = $conn->real_escape_string($data['email']);
$gst = strtoupper($conn->real_escape_string($data['gst']));
$hospital = $conn->real_escape_string($data['hospital']);
$hospitalType = $conn->real_escape_string($data['hospitalType']);
$address = $conn->real_escape_string($data['hospitalAddress']);
$passwordHash = password_hash($data['password'], PASSWORD_BCRYPT);

// Insert into database
$stmt = $conn->prepare("INSERT INTO hospital_admins (username, email, gst_number, hospital_name, hospital_type, address, password_hash)
                        VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssss", $username, $email, $gst, $hospital, $hospitalType, $address, $passwordHash);

if ($stmt->execute()) {
  echo json_encode(["status" => "success", "message" => "Registration successful."]);
} else {
  echo json_encode(["status" => "error", "message" => "Registration failed. " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>

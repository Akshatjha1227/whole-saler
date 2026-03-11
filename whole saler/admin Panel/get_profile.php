<?php
session_start();
header('Content-Type: application/json');

// Check if admin is logged in
if (!isset($_SESSION['admin_id'])) {
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

// Database connection
$host = "localhost";
$username = "root";
$password = "";
$dbname = "pharmacydb";

$conn = new mysqli($host, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}

$admin_id = $_SESSION['admin_id'];

// Fetch admin profile data
$sql = "SELECT owner_name, pharmacy_name, email, license_number, photo 
        FROM admins 
        WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $admin_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $row = $result->fetch_assoc();
    
    echo json_encode([
        'owner_name' => $row['owner_name'],
        'pharmacy_name' => $row['pharmacy_name'],
        'email' => $row['email'],
        'license_number' => $row['license_number'],
        'photo_path' => !empty($row['photo']) ? 'uploads/' . $row['photo'] : 'uploads/default.png'
    ]);
} else {
    echo json_encode(['error' => 'Admin not found']);
}

$stmt->close();
$conn->close();
?>

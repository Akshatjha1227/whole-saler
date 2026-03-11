<?php
session_start();
include 'db_connection.php'; // assumes a file that connects to MySQL

// Assume admin is logged in and session holds admin_id
$admin_id = $_SESSION['admin_id'] ?? null;

if (!$admin_id) {
    http_response_code(401);
    echo json_encode(["status" => "error", "message" => "Unauthorized"]);
    exit;
}

// Handle POST data
$name = $_POST['pharmacy_name'] ?? '';
$owner = $_POST['owner_name'] ?? '';
$photo = $_FILES['photo'] ?? null;

$upload_path = '';
if ($photo && $photo['error'] === 0) {
    $ext = pathinfo($photo['name'], PATHINFO_EXTENSION);
    $upload_path = "uploads/photos/" . uniqid() . "." . $ext;
    move_uploaded_file($photo['tmp_name'], $upload_path);
}

// Update database
$sql = "UPDATE admin SET pharmacy_name = ?, owner_name = ?" . ($upload_path ? ", photo = ?" : "") . " WHERE id = ?";
$stmt = $conn->prepare($sql);

if ($upload_path) {
    $stmt->bind_param("sssi", $name, $owner, $upload_path, $admin_id);
} else {
    $stmt->bind_param("ssi", $name, $owner, $admin_id);
}

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Profile updated successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Update failed"]);
}
?>

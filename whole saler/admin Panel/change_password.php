<?php
session_start();
include 'db_connection.php';

$admin_id = $_SESSION['admin_id'] ?? null;
if (!$admin_id) {
    http_response_code(401);
    echo json_encode(["status" => "error", "message" => "Unauthorized"]);
    exit;
}

$old_password = $_POST['old_password'] ?? '';
$new_password = $_POST['new_password'] ?? '';
$confirm_password = $_POST['confirm_password'] ?? '';

if ($new_password !== $confirm_password) {
    echo json_encode(["status" => "error", "message" => "Passwords do not match"]);
    exit;
}

// Get current password from DB
$stmt = $conn->prepare("SELECT password FROM admin WHERE id = ?");
$stmt->bind_param("i", $admin_id);
$stmt->execute();
$stmt->bind_result($hashed_password);
$stmt->fetch();
$stmt->close();

if (!password_verify($old_password, $hashed_password)) {
    echo json_encode(["status" => "error", "message" => "Old password is incorrect"]);
    exit;
}

// Hash new password
$new_hashed = password_hash($new_password, PASSWORD_DEFAULT);
$update = $conn->prepare("UPDATE admin SET password = ? WHERE id = ?");
$update->bind_param("si", $new_hashed, $admin_id);

if ($update->execute()) {
    echo json_encode(["status" => "success", "message" => "Password changed successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to update password"]);
}
?>

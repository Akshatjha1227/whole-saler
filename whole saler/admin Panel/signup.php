<?php

$host = "localhost";
$user = "root";
$pass = "";
$db = "pharmacydb";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}


// Ensure all fields are set
if (
  isset($_POST['owner'], $_POST['email'], $_POST['password'], $_POST['license']) &&
  isset($_FILES['ownerPhoto']) && isset($_FILES['licenseDoc'])
) {
  $owner = $conn->real_escape_string($_POST['owner']);
  $email = $conn->real_escape_string($_POST['email']);
  $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
  $license = $conn->real_escape_string($_POST['license']);

  // File upload handling
  $uploadDir = "uploads/";
  if (!is_dir($uploadDir)) mkdir($uploadDir);

  $photoName = basename($_FILES["ownerPhoto"]["name"]);
  $photoPath = $uploadDir . uniqid() . "_" . $photoName;
  move_uploaded_file($_FILES["ownerPhoto"]["tmp_name"], $photoPath);

  $licenseDocName = basename($_FILES["licenseDoc"]["name"]);
  $licensePath = $uploadDir . uniqid() . "_" . $licenseDocName;
  move_uploaded_file($_FILES["licenseDoc"]["tmp_name"], $licensePath);

  // Insert into DB
  $stmt = $conn->prepare("INSERT INTO admins (owner_name, email, password, license_number, photo_path,  ) VALUES (?, ?, ?, ?, ?, ?)");
  $stmt->bind_param("ssssss", $owner, $email, $password, $license, $photoPath, $licensePath);

  if ($stmt->execute()) {
    echo "Signup successful!";
  } else {
    echo "Error: " . $stmt->error;
  }

  $stmt->close();
} else {
  echo "Invalid request!";
}

$conn->close();
?>

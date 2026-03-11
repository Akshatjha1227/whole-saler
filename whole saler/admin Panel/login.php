<?php
// login.php
header('Content-Type: text/plain; charset=utf-8');

// Simulated license data (must match frontend)
$licenses = [
    "PHARMA123456" => [
        "name" => "City Hospital Pharmacy",
        "owner" => "Dr. A. Mehta"
    ],
    "PHARMA654321" => [
        "name" => "Apollo Medical Center",
        "owner" => "Ms. R. Sharma"
    ]
];

// Simulated users with hashed passwords (use password_hash to generate these!)
$users = [
    "admin@pharma.com" => [
        "password" => '$2y$10$4N2ODQ.4MXzOMpQHgPrC6OFd4Y1OvuzNV/mYmOdLLk1GoVqg4Owzi', // adminpass
        "license" => "PHARMA123456",
        "role" => "admin"
    ],
    "pharmacist@pharma.com" => [
        "password" => '$2y$10$thbB6n6TJyzSojOwJ1nFG.PfEe/g/6rP6Th4pEyUMk30F7hQmDUqy', // pharmapass
        "license" => "PHARMA654321",
        "role" => "pharmacist"
    ],
    "user@pharma.com" => [
        "password" => '$2y$10$Bv3CqI5h8TXJyO9hpV6tYunTmzMXxRFtnqfHZHogLdRuK.ysDrDla', // userpass
        "license" => "PHARMA123456",
        "role" => "user"
    ]
];

// Receive POST data
$email = isset($_POST['email']) ? strtolower(trim($_POST['email'])) : '';
$password = isset($_POST['password']) ? $_POST['password'] : '';
$license = isset($_POST['license']) ? strtoupper(trim($_POST['license'])) : '';

// Validate input
if (!$email || !$password || !$license) {
    echo "Error: Missing fields.";
    exit;
}

// Check license
if (!array_key_exists($license, $licenses)) {
    echo "Error: Invalid license number.";
    exit;
}

// Check user exists
if (!array_key_exists($email, $users)) {
    echo "Error: User not found.";
    exit;
}

$user = $users[$email];

// Check license matches user's license
if ($user['license'] !== $license) {
    echo "Error: License number does not match user.";
    exit;
}

// Verify password
if (!password_verify($password, $user['password'])) {
    echo "Error: Incorrect password.";
    exit;
}

// Success
echo "success:" . $user['role'];
exit;

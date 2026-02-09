<?php
// Step 1: Define connection variables
$host = "localhost";      // XAMPP runs MySQL on localhost
$username = "root";       // Default username in XAMPP
$password = "@Brocode2005";           // Default password is empty
$database = "travel_db";  // Your database name

// Step 2: Create connection using MySQLi
$conn = mysqli_connect($host, $username, $password, $database);

// Step 3: Check if connection was successful
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

// Optional: Uncomment the line below to confirm connection
// echo "Database connected successfully!";
?>

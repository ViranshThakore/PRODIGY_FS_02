<?php
include "auth.php";
include "config.php";

$name = $_POST['name'];
$email = $_POST['email'];
$position = $_POST['position'];
$salary = $_POST['salary'];

$sql = "INSERT INTO employees (name, email, position, salary) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sssd", $name, $email, $position, $salary);

if ($stmt->execute()) {
    echo "employee_created";
} else {
    echo "error";
}
?>

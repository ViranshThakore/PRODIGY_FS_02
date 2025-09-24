<?php
include "auth.php";
include "config.php";

$id = $_POST['id'];
$name = $_POST['name'];
$email = $_POST['email'];
$position = $_POST['position'];
$salary = $_POST['salary'];

$sql = "UPDATE employees SET name=?, email=?, position=?, salary=? WHERE id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sssdi", $name, $email, $position, $salary, $id);

if ($stmt->execute()) {
    echo "employee_updated";
} else {
    echo "error";
}
?>
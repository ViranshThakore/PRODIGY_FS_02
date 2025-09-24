<?php
include "auth.php";
include "config.php";

$id = $_POST['id'];

$sql = "DELETE FROM employees WHERE id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo "employee_deleted";
} else {
    echo "error";
}
?>
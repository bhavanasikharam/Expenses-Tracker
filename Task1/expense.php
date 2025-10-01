<?php
$file = 'expenses.json';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $expenses = json_decode(file_get_contents($file), true) ?: [];
    $expenses[] = $_POST;
    file_put_contents($file, json_encode($expenses));
    echo json_encode(["success" => true]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($file)) {
        echo file_get_contents($file);
    } else {
        echo json_encode([]);
    }
    exit;
}
?>

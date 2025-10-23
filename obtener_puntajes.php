<?php
header("Access-Control-Allow-Origin: *"); 
header('Content-Type: application/json; charset=UTF-8');

// Configuración de la base de datos (¡DEBES CAMBIAR ESTOS VALORES!)
$servername = "localhost";
$username = "root";     
$password = "";         
$dbname = "videojuego_st";

// Conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    // Si falla la conexión, devuelve un error específico
    echo json_encode(["error" => "Error de conexión a BD: " . $conn->connect_error]);
    exit();
}

// Consultar los puntajes, ordenados del mayor al menor
$sql = "SELECT nombre_jugador, curso, puntaje, recomendacion FROM puntajes ORDER BY puntaje DESC, fecha_registro DESC";
$result = $conn->query($sql);

$historial = [];

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $historial[] = $row;
    }
}

// Devolver el array JSON
echo json_encode($historial);

$conn->close();
?>
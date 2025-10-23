<?php
header("Access-Control-Allow-Origin: *"); 
header("Content-Type: application/json; charset=UTF-8");

// Configuración de la base de datos (¡DEBES CAMBIAR ESTOS VALORES!)
$servername = "localhost";
$username = "root"; 
$password = "";     
$dbname = "videojuego_st";

// Conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Error de conexión con la base de datos: " . $conn->connect_error]));
}

// Recibir datos POST (JSON)
$data = json_decode(file_get_contents('php://input'), true);

if ($data === null || !isset($data['nombre_jugador'], $data['curso'], $data['puntaje'], $data['recomendacion'])) {
    die(json_encode(["success" => false, "message" => "Datos JSON incompletos o inválidos."]));
}

$nombre = $data['nombre_jugador'];
$curso = $data['curso'];
$puntaje = $data['puntaje'];
$recomendacion = $data['recomendacion'];

// Preparar la consulta SQL (ssis: string, string, integer, string)
$stmt = $conn->prepare("INSERT INTO puntajes (nombre_jugador, curso, puntaje, recomendacion) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssis", $nombre, $curso, $puntaje, $recomendacion);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Puntaje guardado con éxito."]);
} else {
    echo json_encode(["success" => false, "message" => "Error al guardar el puntaje: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
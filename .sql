CREATE DATABASE IF NOT EXISTS `videojuego_st`;

USE `videojuego_st`;

CREATE TABLE `puntajes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre_jugador` VARCHAR(100) NOT NULL,
  `curso` VARCHAR(50) NOT NULL,
  `puntaje` INT NOT NULL,
  `recomendacion` TEXT,
  `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
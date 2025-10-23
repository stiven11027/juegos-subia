// --- 1. ESTRUCTURA DE NIVELES (10 NIVELES) ---
const niveles = [
    // Nivel 1: Pregunta Múltiple (Impresión 3D)
    {
        tema: "I3D", tipo: "multiple",
        pregunta: "¿Cuál de estos es un tipo común de material usado en impresoras 3D FDM?",
        opciones: [
            { texto: "Aluminio líquido", correcto: false },
            { texto: "PLA (Ácido Poliláctico)", correcto: true },
            { texto: "Goma de silicona", correcto: false },
            { texto: "Vidrio templado", correcto: false }
        ]
    },
    // Nivel 2: Pregunta Múltiple (Microcontroladores)
    {
        tema: "MICRO", tipo: "multiple",
        pregunta: "¿Qué componente en una placa como Arduino ejecuta las instrucciones?",
        opciones: [
            { texto: "El Diodo LED", correcto: false },
            { texto: "El Microcontrolador (chip principal)", correcto: true },
            { texto: "El Puerto USB", correcto: false },
            { texto: "El Cristal Oscilador", correcto: false }
        ]
    },
    // Nivel 3: Pregunta Múltiple (IA)
    {
        tema: "IA", tipo: "multiple",
        pregunta: "¿Cómo se llama el proceso de enseñar a un modelo de IA a reconocer patrones?",
        opciones: [
            { texto: "Compilación", correcto: false },
            { texto: "Debugging", correcto: false },
            { texto: "Entrenamiento (Training)", correcto: true },
            { texto: "Modelado 3D", correcto: false }
        ]
    },
    // Nivel 4: Pregunta Múltiple (Impresión 3D)
    {
        tema: "I3D", tipo: "multiple",
        pregunta: "¿Qué tecnología de impresión 3D utiliza resina líquida y luz UV?",
        opciones: [
            { texto: "FDM", correcto: false },
            { texto: "SLA (Stereolithography)", correcto: true },
            { texto: "SLS", correcto: false },
            { texto: "CNC", correcto: false }
        ]
    },
    // Nivel 5: Pregunta Múltiple (Microcontroladores)
    {
        tema: "MICRO", tipo: "multiple",
        pregunta: "¿Qué tipo de señal solo puede tener dos estados: ALTO (1) o BAJO (0)?",
        opciones: [
            { texto: "Señal Analógica", correcto: false },
            { texto: "Señal Digital", correcto: true },
            { texto: "Señal Mixta", correcto: false },
            { texto: "Señal de Radiofrecuencia", correcto: false }
        ]
    },
    // Nivel 6: ROMPECABEZAS (Puzzle - Microcontroladores)
    {
        tema: "MICRO", tipo: "puzzle",
        pregunta: "NIVEL 6: ROMPECABEZAS DE CONEXIÓN. Arrastra las etiquetas a la zona correcta para completar el circuito básico de Arduino. (Obtienes 10 puntos por completarlo)",
        solucion: {
            "drop_power": "drag_vcc", 
            "drop_gnd": "drag_gnd",
            "drop_signal": "drag_led",
        }
    },
    // Nivel 7: JUEGO DE MEMORIA (Memoria - IA)
    {
        tema: "IA", tipo: "memoria",
        pregunta: "NIVEL 7: MEMORIA. Encuentra las 4 parejas de conceptos de Inteligencia Artificial en el menor número de clics posible. (Obtienes 10 puntos al finalizar)",
        tarjetas: [
            "Algoritmo", "Algoritmo", 
            "Aprendizaje", "Aprendizaje", 
            "Red Neuronal", "Red Neuronal", 
            "Big Data", "Big Data"
        ]
    },
    // Nivel 8: Pregunta Múltiple (IA)
    {
        tema: "IA", tipo: "multiple",
        pregunta: "¿Qué campo de la IA se enfoca en que las máquinas entiendan y generen lenguaje humano?",
        opciones: [
            { texto: "Visión por Computadora", correcto: false },
            { texto: "Procesamiento del Lenguaje Natural (PLN)", correcto: true },
            { texto: "Robótica", correcto: false },
            { texto: "Minería de Datos", correcto: false }
        ]
    },
    // Nivel 9: Pregunta Múltiple (Impresión 3D)
    {
        tema: "I3D", tipo: "multiple",
        pregunta: "¿Cuál es el principal inconveniente de la Impresión 3D SLS (Sinterizado Láser Selectivo)?",
        opciones: [
            { texto: "Es muy lenta", correcto: false },
            { texto: "No tiene precisión", correcto: false },
            { texto: "El costo inicial y el manejo de polvos", correcto: true },
            { texto: "Requiere grandes cantidades de agua", correcto: false }
        ]
    },
    // Nivel 10: Pregunta Múltiple (Microcontroladores)
    {
        tema: "MICRO", tipo: "multiple",
        pregunta: "¿Cuál es el propósito de la función 'loop()' en un programa de Arduino?",
        opciones: [
            { texto: "Se ejecuta una sola vez al inicio del programa", correcto: false },
            { texto: "Define las configuraciones iniciales de los pines", correcto: false },
            { texto: "Se ejecuta continuamente después de la función setup()", correcto: true },
            { texto: "Es una función de depuración y pruebas", correcto: false }
        ]
    },
];

// --- 2. VARIABLES GLOBALES DE ESTADO ---
let jugador = {
    nombre: "",
    curso: "",
    puntaje: 0,
    nivelActual: 0, 
    erroresPorTema: { I3D: 0, MICRO: 0, IA: 0 }
};

// --- 3. ELEMENTOS DEL DOM ---
const inicioJuego = document.getElementById('inicio-juego');
const contenedorJuego = document.getElementById('contenedor-juego');
const resumenPuntuacion = document.getElementById('resumen-puntuacion');
const formularioInicio = document.getElementById('formulario-inicio');
const nombreJugadorSpan = document.getElementById('nombre-jugador');
const cursoJugadorSpan = document.getElementById('curso-jugador');
const nivelActualSpan = document.getElementById('nivel-actual');
const preguntaTexto = document.getElementById('pregunta-texto');
const opcionesContainer = document.getElementById('opciones-container');
const feedbackDiv = document.getElementById('feedback');
const puntajeTotalSpan = document.getElementById('puntaje-total');
const tablaPuntajesBody = document.querySelector('#tabla-puntajes tbody');


// --- 4. FUNCIONES DE LÓGICA DEL JUEGO ---

function cargarNivel() {
    if (jugador.nivelActual >= niveles.length) {
        finalizarJuego();
        return;
    }

    const nivel = niveles[jugador.nivelActual];
    nivelActualSpan.textContent = jugador.nivelActual + 1; 
    preguntaTexto.innerHTML = `<span style="color:#28a745;">[${nivel.tema}]</span> ${nivel.pregunta}`;
    opcionesContainer.innerHTML = '';
    feedbackDiv.textContent = ''; 
    feedbackDiv.style.backgroundColor = 'transparent';

    opcionesContainer.className = ''; // Limpiar clases de modo de juego

    // Lógica para Pregunta Múltiple
    if (nivel.tipo === "multiple") {
        opcionesContainer.classList.add('multiple-mode');
        nivel.opciones.forEach(opcion => {
            const tarjeta = document.createElement('div');
            tarjeta.classList.add('opcion-tarjeta');
            tarjeta.textContent = opcion.texto;
            tarjeta.addEventListener('click', () => verificarRespuesta(tarjeta, opcion, nivel.tema));
            opcionesContainer.appendChild(tarjeta);
        });
    } 
    // Lógica para Rompecabezas (Puzzle)
    else if (nivel.tipo === "puzzle") {
        opcionesContainer.classList.add('puzzle-mode');
        opcionesContainer.innerHTML = `
            <div id="puzzle-contenedor">
                <div class="componente-arduino">
                    <h3>Tarjeta Arduino</h3>
                    <div id="drop_power" class="drop-zone" data-target="drag_vcc">VCC (5V)</div>
                    <div id="drop_gnd" class="drop-zone" data-target="drag_gnd">GND</div>
                    <div id="drop_signal" class="drop-zone" data-target="drag_led">Pin Digital (Señal)</div>
                </div>
                <div class="componente-externo">
                    <h3>Componentes a Conectar</h3>
                    <div id="drag_vcc" class="drag-item" draggable="true">Alimentación (VCC)</div>
                    <div id="drag_gnd" class="drag-item" draggable="true">Tierra (GND)</div>
                    <div id="drag_led" class="drag-item" draggable="true">LED (Señal)</div>
                </div>
            </div>
            <button id="verificar-puzzle" style="margin-top: 20px;">Verificar Conexión</button>
        `;
        inicializarArrastre();
    }
    // Lógica para Memoria
    else if (nivel.tipo === "memoria") {
        opcionesContainer.classList.add('memory-grid');
        inicializarMemoria(nivel.tarjetas, nivel.tema);
    }
}

// Lógica de Respuesta Múltiple
function verificarRespuesta(tarjeta, opcion, tema) {
    document.querySelectorAll('.opcion-tarjeta').forEach(t => {
        t.style.pointerEvents = 'none';
    });

    if (opcion.correcto) {
        tarjeta.classList.add('opcion-correcta');
        feedbackDiv.textContent = "¡Correcto! +10 puntos.";
        feedbackDiv.style.backgroundColor = '#28a745';
        jugador.puntaje += 10;
    } else {
        tarjeta.classList.add('opcion-incorrecta');
        feedbackDiv.textContent = "Incorrecto. La respuesta correcta está marcada en verde.";
        feedbackDiv.style.backgroundColor = '#dc3545';
        jugador.erroresPorTema[tema]++;
        
        const opcionCorrecta = niveles[jugador.nivelActual].opciones.find(opt => opt.correcto);
        document.querySelectorAll('.opcion-tarjeta').forEach(t => {
            if (t.textContent === opcionCorrecta.texto) {
                t.classList.add('opcion-correcta');
            }
        });
    }

    setTimeout(() => {
        jugador.nivelActual++;
        cargarNivel();
    }, 2500);
}


// --- Lógica de Rompecabezas (Puzzle) ---
let currentPuzzleState = {};

function inicializarArrastre() {
    const dragItems = document.querySelectorAll('.drag-item');
    const dropZones = document.querySelectorAll('.drop-zone');
    const verificarBoton = document.getElementById('verificar-puzzle');

    dragItems.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', e.target.id);
            e.target.classList.add('dragging');
        });
        item.addEventListener('dragend', (e) => {
            e.target.classList.remove('dragging');
        });
    });

    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault(); 
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', (e) => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            
            const draggedId = e.dataTransfer.getData('text/plain');
            const draggedElement = document.getElementById(draggedId);
            const parentContainer = document.querySelector('.componente-externo');
            
            // Si la zona ya tiene un elemento, devolverlo a su contenedor original
            if (zone.children.length > 0) {
                parentContainer.appendChild(zone.children[0]);
            }

            // Mover el elemento arrastrado a la zona de destino
            zone.appendChild(draggedElement);
            
            // Actualizar el estado del puzzle
            currentPuzzleState[zone.id] = draggedId;
        });
    });
    
    verificarBoton.addEventListener('click', verificarPuzzle);
}

function verificarPuzzle() {
    const nivel = niveles[jugador.nivelActual];
    const solucion = nivel.solucion;
    let esCorrecto = true;
    let aciertos = 0;
    
    for (const dropZoneId in solucion) {
        if (currentPuzzleState[dropZoneId] !== solucion[dropZoneId]) {
            esCorrecto = false;
        } else {
            aciertos++;
        }
    }

    if (esCorrecto) {
        feedbackDiv.textContent = `¡Conexión Correcta! +10 puntos.`;
        feedbackDiv.style.backgroundColor = '#28a745';
        jugador.puntaje += 10;
        
        document.getElementById('verificar-puzzle').style.pointerEvents = 'none';
        setTimeout(() => {
            jugador.nivelActual++;
            cargarNivel();
        }, 2500);
        
    } else {
        feedbackDiv.textContent = `Conexión Incorrecta. Tienes ${aciertos} de ${Object.keys(solucion).length} aciertos. ¡Inténtalo de nuevo!`;
        feedbackDiv.style.backgroundColor = '#dc3545';
        jugador.erroresPorTema[nivel.tema]++; 
    }
}


// --- Lógica de Memoria (Memory Game) ---
let flippedCards = [];
let matchedPairs = 0;
let totalPairs = 0;
let lockBoard = false;

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function inicializarMemoria(tarjetas, tema) {
    const shuffledCards = shuffleArray([...tarjetas]);
    opcionesContainer.innerHTML = '';
    totalPairs = tarjetas.length / 2;
    matchedPairs = 0;
    lockBoard = false;
    flippedCards = [];

    shuffledCards.forEach((content, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.setAttribute('data-content', content);
        card.textContent = content;
        card.addEventListener('click', () => flipCard(card, tema));
        opcionesContainer.appendChild(card);
    });
}

function flipCard(card, tema) {
    if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        lockBoard = true;
        checkForMatch(tema);
    }
}

function checkForMatch(tema) {
    const [firstCard, secondCard] = flippedCards;
    const isMatch = firstCard.getAttribute('data-content') === secondCard.getAttribute('data-content');

    isMatch ? disableCards() : unflipCards(tema);
}

function disableCards() {
    const [firstCard, secondCard] = flippedCards;
    firstCard.classList.add('matched', 'disabled');
    secondCard.classList.add('matched', 'disabled');
    
    matchedPairs++;
    resetBoard();
    
    if (matchedPairs === totalPairs) {
        feedbackDiv.textContent = `¡Memoria Completa! +10 puntos.`;
        feedbackDiv.style.backgroundColor = '#28a745';
        jugador.puntaje += 10;
        setTimeout(() => {
            jugador.nivelActual++;
            cargarNivel();
        }, 2000);
    }
}

function unflipCards(tema) {
    jugador.erroresPorTema[tema]++;
    feedbackDiv.textContent = `No son pareja. Error en ${tema}.`;
    feedbackDiv.style.backgroundColor = '#dc3545';
    
    setTimeout(() => {
        const [firstCard, secondCard] = flippedCards;
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
        feedbackDiv.textContent = '';
        feedbackDiv.style.backgroundColor = 'transparent';
    }, 1500);
}

function resetBoard() {
    [flippedCards, lockBoard] = [[], false];
}


// --- 5. FUNCIONES DE BASE DE DATOS (MySQL/PHP) ---

function obtenerRecomendacion() {
    const errores = jugador.erroresPorTema;
    let temaMasDebil = Object.keys(errores).reduce((a, b) => errores[a] > errores[b] ? a : b);
    const totalErrores = errores.I3D + errores.MICRO + errores.IA;

    if (totalErrores === 0) {
        return "¡Excelente! Tienes un dominio completo de todos los temas.";
    }

    switch (temaMasDebil) {
        case 'I3D':
            return `Te fue bien, pero enfócate en **Impresión 3D** para la próxima vez.`;
        case 'MICRO':
            return `Necesitas reforzar tus conocimientos en **Microcontroladores** (Arduino, etc.).`;
        case 'IA':
            return `Tu área de mejora es la **Inteligencia Artificial**. ¡Sigue practicando!`;
        default:
            return "Buen esfuerzo. ¡Sigue aprendiendo!";
    }
}

function finalizarJuego() {
    contenedorJuego.style.display = 'none';
    resumenPuntuacion.style.display = 'block';
    puntajeTotalSpan.textContent = jugador.puntaje;

    guardarPuntaje(); 
    cargarTablaPuntajes();
}

function guardarPuntaje() {
    const registro = {
        nombre_jugador: jugador.nombre,
        curso: jugador.curso,
        puntaje: jugador.puntaje,
        recomendacion: obtenerRecomendacion()
    };

    fetch('guardar_puntaje.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(registro)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Puntaje guardado:', data); 
    })
    .catch((error) => {
        console.error('Error de conexión con el servidor (guardar):', error);
    });
}

function cargarTablaPuntajes() {
    tablaPuntajesBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Cargando historial desde MySQL...</td></tr>'; 

    fetch('obtener_puntajes.php')
        .then(response => response.json())
        .then(historial => {
            tablaPuntajesBody.innerHTML = ''; 

            if (historial.error) {
                tablaPuntajesBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No se pudo cargar el historial: Error de conexión con BD.</td></tr>';
                return;
            }

            if (historial.length === 0) {
                 tablaPuntajesBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Aún no hay puntajes registrados. ¡Sé el primero!</td></tr>';
                 return;
            }

            historial.forEach(registro => {
                const fila = tablaPuntajesBody.insertRow();
                fila.insertCell().textContent = registro.nombre_jugador;
                fila.insertCell().textContent = registro.curso;
                fila.insertCell().textContent = registro.puntaje;
                
                const cellRecomendacion = fila.insertCell();
                cellRecomendacion.innerHTML = registro.recomendacion;
                
                // Aplicar estilos de color según la recomendación
                if (registro.recomendacion.includes('Impresión 3D')) cellRecomendacion.style.color = '#007BFF';
                if (registro.recomendacion.includes('Microcontroladores')) cellRecomendacion.style.color = '#28a745';
                if (registro.recomendacion.includes('Inteligencia Artificial')) cellRecomendacion.style.color = '#FFC107';
            });
        })
        .catch((error) => {
            console.error('Error de conexión al obtener puntajes:', error);
            tablaPuntajesBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Error de conexión con el servidor.</td></tr>';
        });
}

// --- 6. INICIALIZACIÓN Y EVENTOS ---

formularioInicio.addEventListener('submit', (e) => {
    e.preventDefault();
    
    jugador.nombre = document.getElementById('nombre').value;
    jugador.curso = document.getElementById('curso').value;

    nombreJugadorSpan.textContent = jugador.nombre;
    cursoJugadorSpan.textContent = jugador.curso;

    inicioJuego.style.display = 'none';
    contenedorJuego.style.display = 'block';
    jugador.nivelActual = 0;
    jugador.puntaje = 0;
    jugador.erroresPorTema = { I3D: 0, MICRO: 0, IA: 0 }; 
    
    cargarNivel();
});

document.addEventListener('DOMContentLoaded', () => {
    cargarTablaPuntajes();
});
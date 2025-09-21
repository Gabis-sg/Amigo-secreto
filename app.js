// Variables
// Array
let amigos = [];

// Función para agregar amigos
function agregarAmigo() {
    let campoTexto = document.getElementById('amigo'); 
    let nombre = campoTexto.value; // Obtiene el nombre ingresado

    if (nombre === "") {
        // Si está vacío
        alert("Por favor, inserte un nombre."); 
    } else {
        // Agrega al array
        amigos.push(nombre); 
        // Limpia el campo
        campoTexto.value = ""; 
        // Muestra los nombres en pantalla
        mostrarAmigos(); 
    }
}

// Función para mostrar los amigos en pantalla
function mostrarAmigos() {
    let lista = document.getElementById('listaAmigos'); // Selecciona la lista
    lista.innerHTML = ""; // Limpia la lista antes de actualizar

    for (let i = 0; i < amigos.length; i++) { // Recorre el array
        lista.innerHTML = lista.innerHTML + "<li>" + amigos[i] + "</li>"; // Agrega cada nombre como <li>
    }
}

// Función para sortear un amigo
function sortearAmigo() {
    let resultado = document.getElementById('resultado'); // Selecciona el lugar del resultado
    resultado.innerHTML = ""; // Limpia resultado anterior

    if (amigos.length === 0) {
        alert("No hay participantes para el sorteo."); // Validación si no hay nombres
    } else {
        let indice = Math.floor(Math.random() * amigos.length); // Índice aleatorio
        let ganador = amigos[indice]; // Nombre sorteado
        resultado.innerHTML = "<li>El ganador es: " + ganador + "</li>"; // Muestra el resultado
    }
}
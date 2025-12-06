  // ----------------------------------------------------------
  // ¿Qué es JavaScript?
  // ----------------------------------------------------------
  // JavaScript es un lenguaje de programación que se ejecuta en
  // el navegador. Nos permite dar "vida" a la página web:
  // - reaccionar a clics
  // - cambiar textos o estilos
  // - mostrar u ocultar elementos
  // - etc.

  // ----------------------------------------------------------
  // VARIABLES
  // ----------------------------------------------------------
  // Una variable es un "cajón" donde guardamos un valor
  // para usarlo más tarde.

  // "let" permite crear una variable cuyo valor puede cambiar.
  let edad = 25; // aquí guardamos un número

// "const" crea una variable cuyo valor NO queremos cambiar.
const nombre = "Alba"; // aquí guardamos un texto (string)

// Tipos de datos básicos:
let numeroEjemplo = 10;             // número
let textoEjemplo = "Hola, mundo";   // texto (string)
let booleanoEjemplo = true;         // booleano (true o false)

// Podemos ver estos valores en la consola del navegador.
console.log("Edad:", edad);
console.log("Nombre:", nombre);
console.log("Número:", numeroEjemplo);
console.log("Texto:", textoEjemplo);
console.log("Booleano:", booleanoEjemplo);

// ----------------------------------------------------------
// OPERACIONES SIMPLES
// ----------------------------------------------------------

// Suma de números
let suma = 5 + 3; // 8
console.log("Resultado de la suma:", suma);

// Concatenación (unir textos)
let saludo = "Hola " + nombre + ", bienvenida a JavaScript.";
console.log(saludo);

// También podemos usar plantillas de texto (template strings)
let saludoTemplate = `Hola ${nombre}, tu edad es ${edad}`;
console.log(saludoTemplate);

// ----------------------------------------------------------
// CONDICIONALES
// ----------------------------------------------------------
// Un condicional permite ejecutar código SOLO si se cumple
// una condición (por ejemplo: si la edad es mayor de 18).

if (edad >= 18) {
  console.log("Eres mayor de edad.");
} else {
  console.log("Eres menor de edad.");
}

// ----------------------------------------------------------
// BUCLES
// ----------------------------------------------------------
// Un bucle permite repetir una acción varias veces.
// Ejemplo con "for": contamos del 1 al 5.

for (let i = 1; i <= 5; i++) {
  console.log("Número del bucle:", i);
}

// ----------------------------------------------------------
// FUNCIONES
// ----------------------------------------------------------
// Una función es como una "receta": un bloque de código al que
// le podemos poner un nombre y reutilizarlo varias veces.

// Definimos una función que recibe un nombre y muestra un saludo.
/**
 * Muestra un saludo en la consola.
 * @param {string} nombrePersona - Nombre de la persona a saludar.
 */
function saludar(nombrePersona) {
  console.log(`¡Hola, ${nombrePersona}! Esta es una función en JavaScript.`);
}

// Llamamos (ejecutamos) la función:
saludar("Alba");
saludar("Cristian");

// ----------------------------------------------------------
// DOM (Document Object Model) y eventos
// ----------------------------------------------------------
// El DOM es la representación en JavaScript de nuestra página HTML.
// Gracias al DOM podemos "buscar" elementos del HTML y modificarlos,
// por ejemplo cambiar un texto o un estilo.
//
// document.getElementById("id") busca un elemento con ese id.
// document.querySelector("selector") también puede buscar elementos
// usando selectores de CSS (por ejemplo "#mi-id" o ".mi-clase").

// Buscamos el botón y el texto que queremos cambiar.
const botonCambiarTexto = document.getElementById("btn-cambiar-texto");
const textoDinamico = document.getElementById("texto-dinamico");

// Comprobamos en la consola que los hemos encontrado.
console.log("Botón encontrado:", botonCambiarTexto);
console.log("Párrafo dinámico encontrado:", textoDinamico);

// ----------------------------------------------------------
// EVENTOS
// ----------------------------------------------------------
// Un evento es algo que ocurre en la página:
// - un clic
// - el ratón pasando por encima
// - una tecla pulsada
//
// addEventListener nos permite "escuchar" ese evento y ejecutar
// una función cuando ocurra.

// Creamos una función que cambiará el texto y el estilo del párrafo.
/**
 * Cambia el contenido del párrafo y su estilo.
 */
function cambiarTextoDinamico() {
  // Cambiamos el texto del párrafo con textContent
  textoDinamico.textContent = "¡Texto cambiado con JavaScript! 🎉";

  // Añadimos una clase para cambiar su estilo (definida en index.css)
  textoDinamico.classList.add("texto-dinamico-activo");
}

// Ahora, cuando se haga clic en el botón, se ejecutará la función.
botonCambiarTexto.addEventListener("click", cambiarTextoDinamico);

// ----------------------------------------------------------
// Resumen rápido
// ----------------------------------------------------------
// - Usamos VARIABLES para guardar datos (let, const).
// - Usamos CONDICIONALES (if/else) para tomar decisiones.
// - Usamos BUCLES (for, while) para repetir acciones.
// - Usamos FUNCIONES para agrupar código reutilizable.
// - Usamos el DOM y EVENTOS para conectar JavaScript con HTML:
//   * document.getElementById(...) para "encontrar" elementos.
//   * addEventListener("click", ...) para reaccionar a acciones del usuario.

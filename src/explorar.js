const generarCatalogo = require("./generador");

const catalogo = generarCatalogo(10000);

console.log("Primeros 5 libros:");
console.table(catalogo.slice(0, 5));

let anioAntiguo = catalogo[0].anio;
let anioReciente = catalogo[0].anio;
let totalPrestamos = 0;

const isbnUnicos = new Set();
let todosDe13 = true;

for (const libro of catalogo) {

    if (libro.anio < anioAntiguo) {
        anioAntiguo = libro.anio;
    }

    if (libro.anio > anioReciente) {
        anioReciente = libro.anio;
    }

    totalPrestamos += libro.prestamos;

    isbnUnicos.add(libro.isbn);

    if (libro.isbn.length !== 13) {
        todosDe13 = false;
    }
}

console.log("Año más antiguo:", anioAntiguo);
console.log("Año más reciente:", anioReciente);
console.log("Total de préstamos:", totalPrestamos);

console.log("Libros generados:", catalogo.length);
console.log("ISBN únicos:", isbnUnicos.size);
console.log("¿Todos los ISBN tienen 13 caracteres?", todosDe13);

if (isbnUnicos.size === catalogo.length && todosDe13) {
    console.log("Verificación correcta: ISBN únicos de 13 caracteres.");
} else {
    console.log("Error en los ISBN.");
}

console.table(catalogo);
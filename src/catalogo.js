const generarCatalogo = require("./generador");

const {
    ordenarPorIsbn,
    buscarTodosPorTitulo,
    buscarPorAutor,
    buscarPorPalabra,
    buscarPorIsbn,
    buscarPorIsbnRecursivo,
    primeraPosicionIsbn,
    buscarCopiasIsbn
} = require("./busqueda");


// Generar y ordenar el catálogo

const libros = generarCatalogo(10000, 3);

const ordenados = ordenarPorIsbn(libros);


// Seleccionar el algoritmo de búsqueda

function consultar(tipo, valor) {

    if (tipo === "titulo") {
        const resultado = buscarTodosPorTitulo(libros, valor);

        return {
            algoritmo: "Lineal",
            libros: resultado.libros,
            comparaciones: resultado.comparaciones
        };
    }

    if (tipo === "autor") {
        return {
            algoritmo: "Lineal",
            libros: buscarPorAutor(libros, valor),
            comparaciones: libros.length
        };
    }

    if (tipo === "palabra") {
        return {
            algoritmo: "Lineal",
            libros: buscarPorPalabra(libros, valor),
            comparaciones: libros.length
        };
    }

    if (tipo === "isbn") {
        const resultado = buscarCopiasIsbn(ordenados, valor);

        return {
            algoritmo: "Binaria de primera ocurrencia + recorrido",
            libros: resultado.libros,
            comparaciones: resultado.comparaciones
        };
    }

    throw new Error("Tipo de consulta inválido");
}


// Mostrar el reporte de las consultas

function mostrarReporte(tipo, valor) {

    const resultado = consultar(tipo, valor);

    console.log("\nConsulta:", tipo, "-", valor);

    console.log("Algoritmo:", resultado.algoritmo);

    console.log("Resultados encontrados:", resultado.libros.length);

    console.log("Comparaciones:", resultado.comparaciones);

    console.log("Primeros 5 resultados:");

    console.table(resultado.libros.slice(0, 5));
}


// Ejecutar las consultas de ejemplo

console.log("LIBRO ABIERTO v0.1");

console.log("Total de registros:", libros.length);

mostrarReporte("titulo", libros[0].titulo);

mostrarReporte("autor", libros[0].autor);

mostrarReporte("palabra", "bosque");

mostrarReporte("isbn", libros[0].isbn);

mostrarReporte("isbn", "0000000000000");


// Comprobar las búsquedas con ISBN repetidos

const isbn = libros[0].isbn;

console.log("\nPruebas de ISBN repetidos:");

console.log("Binaria iterativa:", buscarPorIsbn(ordenados, isbn));

console.log("Binaria recursiva:", buscarPorIsbnRecursivo(
    ordenados, isbn, 0, ordenados.length - 1
));

console.log("Primera posición:", primeraPosicionIsbn(ordenados, isbn));
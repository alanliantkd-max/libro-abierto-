const muestra = [
    {
        isbn: "9789584295125",
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        anio: 1967,
        prestamos: 412
    },
    {
        isbn: "9789588886121",
        titulo: "La vorágine",
        autor: "José Eustasio Rivera",
        anio: 1924,
        prestamos: 158
    },
    {
        isbn: "9789584270344",
        titulo: "El olvido que seremos",
        autor: "Héctor Abad Faciolince",
        anio: 2006,
        prestamos: 367
    },
    {
        isbn: "9789587047462",
        titulo: "Delirio",
        autor: "Laura Restrepo",
        anio: 2004,
        prestamos: 201
    },
    {
        isbn: "9789584264879",
        titulo: "Rosario Tijeras",
        autor: "Jorge Franco",
        anio: 1999,
        prestamos: 189
    },
    {
        isbn: "9789588948485",
        titulo: "Los ejércitos",
        autor: "Evelio Rosero",
        anio: 2007,
        prestamos: 96
    },
    {
        isbn: "9789584276049",
        titulo: "La casa de las dos palmas",
        autor: "Manuel Mejía Vallejo",
        anio: 1988,
        prestamos: 74
    },
    {
        isbn: "9789587434477",
        titulo: "Satanás",
        autor: "Mario Mendoza",
        anio: 2002,
        prestamos: 233
    }
];

// Exportar el arreglo original

module.exports = muestra;

if (require.main === module) {

    // Importar el generador de libros

    const generarCatalogo = require("./generador");

    // Importar las funciones de búsqueda

    const {
        ordenarPorIsbn,
        buscarPorIsbn,
        buscarPorIsbnRecursivo,
        buscarIsbnLineal
    } = require("./busqueda");


    // Crear una copia ordenada del arreglo original

    const ordenados = ordenarPorIsbn(muestra);

    console.log("Muestra ordenada:");
    console.table(ordenados);


    // ISBN que vamos a buscar

    const isbn = "9789587047462";
    const inexistente = "9789587047463";


    // Búsqueda binaria iterativa

    console.log("Búsqueda iterativa:");
    console.log(buscarPorIsbn(ordenados, isbn));


    // Búsqueda binaria recursiva

    console.log("Búsqueda recursiva:");
    console.log(buscarPorIsbnRecursivo(
        ordenados, isbn, 0, ordenados.length - 1
    ));


    // Buscar un ISBN inexistente

    console.log("ISBN inexistente - Iterativa:");

    console.log(buscarPorIsbn(
        ordenados, inexistente
    ));

    console.log("ISBN inexistente - Recursiva:");

    console.log(buscarPorIsbnRecursivo(
        ordenados, inexistente, 0, ordenados.length - 1
    ));


    // Comprobar que ambas versiones encuentran los ocho libros

    let coinciden = true;

    for (const libro of ordenados) {

        const a = buscarPorIsbn(
            ordenados, libro.isbn
        );

        const b = buscarPorIsbnRecursivo(
            ordenados, libro.isbn, 0, ordenados.length - 1
        );

        if (
            a.libro !== libro ||
            b.libro !== libro ||
            a.comparaciones !== b.comparaciones
        ) {
            coinciden = false;
        }
    }

    console.log("¿Ambas versiones coinciden?", coinciden);


    // Demostrar qué sucede si el catálogo no está ordenado

    const isbnRosario = "9789584264879";

    console.log("Búsqueda sin ordenar:");
    console.log(buscarPorIsbn(muestra, isbnRosario));

    console.log("Búsqueda con catálogo ordenado:");
    console.log(buscarPorIsbn(ordenados, isbnRosario));


    // Comparación entre búsqueda lineal y binaria

    const cantidades = [1000, 10000, 1000000];

    const tabla = [];

    for (const cantidad of cantidades) {

        const libros = ordenarPorIsbn(
            generarCatalogo(cantidad)
        );

        const ultimoIsbn = libros[libros.length - 1].isbn;

        const lineal = buscarIsbnLineal(
            libros, ultimoIsbn
        );

        const binaria = buscarPorIsbn(
            libros, ultimoIsbn
        );

        const recursiva = buscarPorIsbnRecursivo(
            libros, ultimoIsbn, 0, libros.length - 1
        );

        const maximo = Math.floor(Math.log2(cantidad)) + 1;

        tabla.push({
            libros: cantidad,
            lineal: lineal.comparaciones,
            binaria: binaria.comparaciones,
            recursiva: recursiva.comparaciones,
            maximo: maximo
        });
    }

    console.table(tabla);
}
function normalizar(texto) {
    return texto.trim().toLowerCase().replace(/\s+/g, " ");
}

function buscarPorTitulo(libros, titulo) {
    let comparaciones = 0;
    const tituloBuscado = normalizar(titulo);

    for (const libro of libros) {
        comparaciones++;

        if (normalizar(libro.titulo) === tituloBuscado) {
            return { libro: libro, comparaciones: comparaciones };
        }
    }

    return { libro: null, comparaciones: comparaciones };
}

function buscarPorAutor(libros, autor) {
    const resultados = [];
    const autorBuscado = normalizar(autor);

    for (const libro of libros) {
        if (normalizar(libro.autor) === autorBuscado) {
            resultados.push(libro);
        }
    }

    return resultados;
}

function buscarPorPalabra(libros, palabra) {
    const resultados = [];
    const palabraBuscada = normalizar(palabra);

    for (const libro of libros) {
        if (normalizar(libro.titulo).includes(palabraBuscada)) {
            resultados.push(libro);
        }
    }

    return resultados;
}

// Ordenar el catálogo por ISBN

function ordenarPorIsbn(libros) {
    const copia = libros.slice();

    copia.sort((a, b) => a.isbn.localeCompare(b.isbn));

    return copia;
}

// Búsqueda binaria iterativa

function buscarPorIsbn(librosOrdenados, isbn) {
    let inicio = 0;
    let fin = librosOrdenados.length - 1;
    let comparaciones = 0;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);
        const libro = librosOrdenados[medio];

        comparaciones++;

        const comparacion = libro.isbn.localeCompare(isbn);

        if (comparacion === 0) {
            return { libro: libro, comparaciones: comparaciones };
        } else if (comparacion < 0) {
            inicio = medio + 1;
        } else {
            fin = medio - 1;
        }
    }

    return { libro: null, comparaciones: comparaciones };
}

// Búsqueda binaria recursiva

function buscarPorIsbnRecursivo(librosOrdenados, isbn, inicio, fin) {
    if (inicio > fin) {
        return { libro: null, comparaciones: 0 };
    }

    const medio = Math.floor((inicio + fin) / 2);
    const libro = librosOrdenados[medio];
    const comparacion = libro.isbn.localeCompare(isbn);

    if (comparacion === 0) {
        return { libro: libro, comparaciones: 1 };
    }

    let resultado;

    if (comparacion < 0) {
        resultado = buscarPorIsbnRecursivo(
            librosOrdenados, isbn, medio + 1, fin
        );
    } else {
        resultado = buscarPorIsbnRecursivo(
            librosOrdenados, isbn, inicio, medio - 1
        );
    }

    return {
        libro: resultado.libro,
        comparaciones: resultado.comparaciones + 1
    };
}

// Búsqueda lineal por ISBN

function buscarIsbnLineal(libros, isbn) {
    let comparaciones = 0;

    for (const libro of libros) {
        comparaciones++;

        if (libro.isbn === isbn) {
            return { libro: libro, comparaciones: comparaciones };
        }
    }

    return { libro: null, comparaciones: comparaciones };
}

// Buscar todos los libros que coincidan con un título

function buscarTodosPorTitulo(libros, titulo) {
    const resultados = [];
    const tituloBuscado = normalizar(titulo);
    let comparaciones = 0;

    for (const libro of libros) {
        comparaciones++;

        if (normalizar(libro.titulo) === tituloBuscado) {
            resultados.push(libro);
        }
    }

    return {
        libros: resultados,
        comparaciones: comparaciones
    };
}


// Buscar la primera posición de un ISBN repetido

function primeraPosicionIsbn(librosOrdenados, isbn) {
    let inicio = 0;
    let fin = librosOrdenados.length - 1;
    let posicion = -1;
    let comparaciones = 0;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);

        const comparacion = librosOrdenados[medio].isbn.localeCompare(isbn);

        comparaciones++;

        if (comparacion === 0) {
            posicion = medio;
            fin = medio - 1;

        } else if (comparacion < 0) {
            inicio = medio + 1;

        } else {
            fin = medio - 1;
        }
    }

    return {
        posicion: posicion,
        comparaciones: comparaciones
    };
}


// Buscar todas las copias de un mismo ISBN

function buscarCopiasIsbn(librosOrdenados, isbn) {
    const primera = primeraPosicionIsbn(librosOrdenados, isbn);

    const resultados = [];

    let comparaciones = primera.comparaciones;

    if (primera.posicion === -1) {
        return {
            libros: resultados,
            comparaciones: comparaciones
        };
    }

    let i = primera.posicion;

    while (i < librosOrdenados.length) {
        comparaciones++;

        if (librosOrdenados[i].isbn !== isbn) {
            break;
        }

        resultados.push(librosOrdenados[i]);

        i++;
    }

    return {
        libros: resultados,
        comparaciones: comparaciones
    };
}


// Exportar todas las funciones

module.exports = {
    buscarPorTitulo,
    buscarPorAutor,
    buscarPorPalabra,
    ordenarPorIsbn,
    buscarPorIsbn,
    buscarPorIsbnRecursivo,
    buscarIsbnLineal,
    buscarTodosPorTitulo,
    primeraPosicionIsbn,
    buscarCopiasIsbn
};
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

module.exports = {
    buscarPorTitulo,
    buscarPorAutor,
    buscarPorPalabra
};
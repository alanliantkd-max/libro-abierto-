const comienzos = ["La historia", "El misterio", "El viaje", "Los secretos"];
const finales = ["del bosque", "del mar", "de la ciudad", "del tiempo"];

const nombres = ["Juan", "Laura", "Carlos", "María"];
const apellidos = ["García", "Pérez", "Rodríguez", "Gómez"];

function elegirAleatorio(lista) {
    const posicion = Math.floor(Math.random() * lista.length);
    return lista[posicion];
}

function generarCatalogo(n) {
    const catalogo = [];

    for (let i = 0; i < n; i++) {
        const libro = {
            isbn: "978" + String(i + 1).padStart(10, "0"),
            titulo: elegirAleatorio(comienzos) + " " + elegirAleatorio(finales),
            autor: elegirAleatorio(nombres) + " " + elegirAleatorio(apellidos),
            anio: Math.floor(Math.random() * 127) + 1900,
            prestamos: Math.floor(Math.random() * 501)
        };

        catalogo.push(libro);
    }

    return catalogo;
}

module.exports = generarCatalogo;
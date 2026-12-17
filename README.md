# Estantería digital

Proyecto de JavaScript que representa una muestra de ocho
libros, genera catálogos ficticios y muestra estadísticas
básicas para practicar algoritmos de búsqueda posteriormente.

## Requisitos

- Node.js
- Visual Studio Code
- Git y GitHub para el control de versiones

## Archivos

- src/muestra.js: muestra original de ocho libros.
- src/generador.js: función que genera libros ficticios.
- src/explorar.js: estadísticas y comprobación de ISBN.
- bitacora.md: decisiones técnicas y consultas previstas.

## Ejecución

Desde la carpeta del proyecto:

```bash
node src/explorar.js
```

El programa genera 10.000 libros, muestra los primeros
cinco y comprueba la unicidad y longitud de los
identificadores.

Los datos aleatorios pueden variar entre ejecuciones.

## MiniReto 2: búsqueda lineal

Se implementaron algoritmos de búsqueda lineal por título,
autor y palabra, junto con pruebas de complejidad para
catálogos de diferentes tamaños.

### Nuevos archivos

- src/busqueda.js: funciones de búsqueda lineal.
- src/probarBusqueda.js: pruebas de funcionamiento y
  medición de comparaciones.

### Ejecución de las pruebas

```bash
node src/probarBusqueda.js
```

## MiniReto 3: Búsqueda binaria

Se implementaron algoritmos de búsqueda binaria iterativa
y recursiva para localizar libros mediante su ISBN.

### Funcionalidades implementadas

- Ordenamiento de una copia del catálogo por ISBN.
- Búsqueda binaria iterativa.
- Búsqueda binaria recursiva.
- Búsqueda lineal por ISBN.
- Conteo de comparaciones.
- Comparación entre algoritmos.
- Verificación de búsquedas en catálogos sin ordenar.

### Archivos modificados

- src/busqueda.js: contiene las funciones de ordenamiento,
  búsqueda lineal y búsqueda binaria.

- src/muestras.js: contiene el arreglo original de libros,
  importa las funciones de búsqueda y ejecuta las pruebas.

### Comparación de algoritmos

| Cantidad de libros | Lineal | Iterativa | Recursiva |
|--------------------|--------|-----------|-----------|
| 1000 | 1000 | 10 | 10 |
| 10000 | 10000 | 14 | 14 |
| 1000000 | 1000000 | 20 | 20 |

### Complejidad algorítmica

- Búsqueda lineal: O(n) en el peor caso.
- Búsqueda binaria: O(log n) en el peor caso.

### Ejecución

Para ejecutar las pruebas del MiniReto 3:

```bash
node src/muestras.js
```

## MiniReto 4: Libro Abierto v0.1 — El buscador

Se integraron los algoritmos de búsqueda lineal y binaria
en un buscador que selecciona automáticamente el algoritmo
adecuado según el tipo de consulta.

### Funcionalidades

- Búsqueda por título.
- Búsqueda por autor.
- Búsqueda por palabra.
- Búsqueda por ISBN.
- Búsqueda de todas las copias de un ISBN repetido.
- Generación opcional de ISBN repetidos.
- Reporte de resultados y comparaciones.

### Archivos

- src/generador.js: generación de catálogos con la
  opción de incluir copias repetidas.
- src/busqueda.js: algoritmos de búsqueda lineal,
  binaria y de primera ocurrencia.
- src/catalogo.js: integración y ejecución del buscador.

### Ejecución

```bash
node src/catalogo.js
```

### Versión

Libro Abierto v0.1.
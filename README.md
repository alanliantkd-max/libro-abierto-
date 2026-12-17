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
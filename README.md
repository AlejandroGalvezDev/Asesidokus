# Murdoku — casos de misterio generados por procedimiento

Aplicación web (HTML + CSS + JavaScript puro, sin build ni dependencias en producción) que genera casos de Murdoku al vuelo: coloca a cada sospechoso en la escena del crimen usando lógica pura —una persona por fila, una por columna— hasta descubrir quién compartía habitación con la víctima.

Cada caso se genera de forma procedural y se verifica con un solver antes de mostrarse: está garantizado que tiene una única solución posible.

## Temáticas

El proyecto cuenta con 22 temáticas, incluida **Navidad 🎄**, con Noel, Blanca, Rodolfo, Estrella y Turrón el gato entre sus invitados —cada uno con su retrato propio según su nombre—, además de **Dragon Ball — El Misterio de las Siete Bolas** y otras temáticas con personajes, escenarios y elementos propios.

## Cómo se juega

- El tablero es una cuadrícula de N×N dividida en habitaciones.
- Cada sospechoso (y la víctima) ocupa una única casilla; nunca hay dos personas en la misma fila o en la misma columna.
- Cada sospechoso trae una pista sobre su posición.
- La víctima no tiene pista propia: su casilla es la fila/columna que sobra una vez ubicados todos los sospechosos.
- Quien acabe compartiendo habitación con la víctima es el asesino.

Tres casos añaden una regla especial: Noche de Estrellas, El Torneo de los Caballeros y Doble Crimen.

## Cómo ejecutarlo

No requiere build ni servidor: basta con abrir `index.html` en un navegador, o servirlo estáticamente:

```bash
npx serve .
# o
python3 -m http.server 8080
```

## Estructura del proyecto

```text
index.html                  punto de entrada
css/styles.css              diseño visual
js/engine.js                motor y solver
js/generator.js             generación procedural de casos
js/themes.js                catálogo de los 16 temas originales
js/theme-*.js               temáticas adicionales (Dragon Ball, Los Simpsons,
                            Stranger Things, Stranger Things 2, Harry Potter
                            y Navidad)
js/phrasing.js              generación de frases y pistas
js/app.js                   interfaz de la aplicación
test/                       pruebas automáticas
```

## Ejecutar las pruebas

```bash
npm install
node test/verify.js
node test/smoke.js
node test/solve.js
node test/extra.js
```

# Classic Snake / Snake Clasico

## English

A small classic Snake game built with plain HTML, CSS, and JavaScript.

### Features
- Grid-based movement
- Snake growth after eating food
- Random food spawning on free cells
- Score tracking
- Game over on wall or self collision
- Pause and restart controls
- Keyboard support with arrow keys or WASD
- On-screen controls for touch devices
- Core game logic covered by Node built-in tests
- Automatic deployment to GitHub Pages through GitHub Actions

### Project Structure
- `index.html`: main page
- `src/game.js`: UI rendering and input handling
- `src/gameLogic.js`: deterministic game rules
- `src/styles.css`: minimal styles
- `scripts/dev-server.js`: local static server
- `tests/gameLogic.test.js`: core logic tests
- `.github/workflows/deploy-pages.yml`: GitHub Pages deployment workflow

### Requirements
- Node.js 24+
- npm 11+

### Run Locally
```bash
npm start
```

Then open:

```text
http://localhost:3000
```

### Run Tests
```bash
npm test
```

### Controls
- Arrow keys: move
- `W`, `A`, `S`, `D`: move
- `Space`: pause or resume
- `R`: restart
- On-screen buttons: mobile-friendly movement

### Publish to GitHub and GitHub Pages
1. Create an empty repository on GitHub.
2. Add the remote URL:
```bash
git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
```
3. Commit the project:
```bash
git add .
git commit -m "Initial Snake game"
```
4. Push your branch:
```bash
git push -u origin master
```
5. In GitHub, open `Settings > Pages`.
6. Under `Source`, choose `GitHub Actions`.
7. Wait for the workflow named `Deploy GitHub Pages` to finish.
8. Your site will be available at:
```text
https://YOUR-USER.github.io/YOUR-REPO/
```

### Manual Verification Checklist
- The snake moves one cell per tick on the grid
- The snake grows and the score increases after eating food
- Food never appears on top of the snake
- Reversing directly into the opposite direction is blocked
- Hitting a wall ends the game
- Hitting the snake body ends the game
- Pause and resume work correctly
- Restart resets score, snake, and food

## Espanol

Un pequeno juego clasico de Snake hecho con HTML, CSS y JavaScript sin dependencias externas.

### Caracteristicas
- Movimiento por cuadricula
- La serpiente crece al comer comida
- La comida aparece en celdas libres
- Puntaje en pantalla
- Fin de juego al chocar con la pared o consigo misma
- Controles de pausa y reinicio
- Soporte de teclado con flechas o WASD
- Controles en pantalla para dispositivos tactiles
- Logica principal cubierta con pruebas usando Node
- Despliegue automatico en GitHub Pages mediante GitHub Actions

### Estructura del Proyecto
- `index.html`: pagina principal
- `src/game.js`: renderizado de UI y manejo de entradas
- `src/gameLogic.js`: reglas deterministas del juego
- `src/styles.css`: estilos minimos
- `scripts/dev-server.js`: servidor local estatico
- `tests/gameLogic.test.js`: pruebas de la logica principal
- `.github/workflows/deploy-pages.yml`: workflow de despliegue a GitHub Pages

### Requisitos
- Node.js 24+
- npm 11+

### Ejecutar Localmente
```bash
npm start
```

Luego abre:

```text
http://localhost:3000
```

### Ejecutar Pruebas
```bash
npm test
```

### Controles
- Flechas: mover
- `W`, `A`, `S`, `D`: mover
- `Space`: pausar o reanudar
- `R`: reiniciar
- Botones en pantalla: movimiento en moviles

### Subir a GitHub y desplegar en GitHub Pages
1. Crea un repositorio vacio en GitHub.
2. Agrega el remoto:
```bash
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
```
3. Haz el commit inicial:
```bash
git add .
git commit -m "Initial Snake game"
```
4. Sube tu rama:
```bash
git push -u origin master
```
5. En GitHub, abre `Settings > Pages`.
6. En `Source`, elige `GitHub Actions`.
7. Espera a que termine el workflow `Deploy GitHub Pages`.
8. Tu sitio quedara disponible en:
```text
https://TU-USUARIO.github.io/TU-REPO/
```

### Checklist de Verificacion Manual
- La serpiente avanza una celda por tick en la cuadricula
- La serpiente crece y el puntaje sube al comer comida
- La comida nunca aparece encima de la serpiente
- No se puede girar directamente a la direccion opuesta
- Chocar con una pared termina la partida
- Chocar con el cuerpo de la serpiente termina la partida
- Pausar y reanudar funciona correctamente
- Reiniciar restablece puntaje, serpiente y comida

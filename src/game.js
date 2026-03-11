import {
  GRID_SIZE,
  TICK_MS,
  createInitialState,
  setDirection,
  stepGame,
  togglePause
} from "./gameLogic.js";

const board = document.querySelector("#board");
const scoreValue = document.querySelector("#score");
const statusValue = document.querySelector("#status");
const pauseButton = document.querySelector("#pause-button");
const restartButton = document.querySelector("#restart-button");
const controlButtons = document.querySelectorAll("[data-direction]");

let state = createInitialState();
const cells = [];

function createBoard() {
  board.innerHTML = "";
  board.style.setProperty("--grid-size", String(GRID_SIZE));

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.setAttribute("role", "gridcell");
      board.append(cell);
      cells.push(cell);
    }
  }
}

function getCellIndex(position) {
  return position.y * GRID_SIZE + position.x;
}

function getStatusText() {
  if (state.status === "paused") {
    return "Paused. Press Space or Pause to continue.";
  }

  if (state.status === "game-over") {
    return "Game over. Press R or Restart to try again.";
  }

  if (state.status === "won") {
    return "You filled the board. Press R or Restart to play again.";
  }

  return "Use arrow keys or WASD to move.";
}

function render() {
  for (const cell of cells) {
    cell.className = "cell";
  }

  for (let index = state.snake.length - 1; index >= 0; index -= 1) {
    const segment = state.snake[index];
    const cell = cells[getCellIndex(segment)];

    if (!cell) {
      continue;
    }

    cell.classList.add("cell--snake");

    if (index === 0) {
      cell.classList.add("cell--head");
    }
  }

  if (state.food) {
    const foodCell = cells[getCellIndex(state.food)];

    if (foodCell) {
      foodCell.classList.add("cell--food");
    }
  }

  scoreValue.textContent = String(state.score);
  statusValue.textContent = getStatusText();
  pauseButton.textContent = state.status === "paused" ? "Resume" : "Pause";
}

function restartGame() {
  state = createInitialState();
  render();
}

function handleDirectionInput(direction) {
  state = setDirection(state, direction);
  render();
}

function handleKeydown(event) {
  const directionByKey = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    a: "left",
    s: "down",
    d: "right",
    W: "up",
    A: "left",
    S: "down",
    D: "right"
  };

  if (event.key in directionByKey) {
    event.preventDefault();
    handleDirectionInput(directionByKey[event.key]);
    return;
  }

  if (event.key === " " || event.key === "Spacebar" || event.key === "p" || event.key === "P") {
    event.preventDefault();
    state = togglePause(state);
    render();
    return;
  }

  if (event.key === "r" || event.key === "R") {
    event.preventDefault();
    restartGame();
  }
}

createBoard();
render();

window.addEventListener("keydown", handleKeydown);
pauseButton.addEventListener("click", () => {
  state = togglePause(state);
  render();
});
restartButton.addEventListener("click", restartGame);

for (const button of controlButtons) {
  button.addEventListener("click", () => {
    handleDirectionInput(button.dataset.direction);
  });
}

window.setInterval(() => {
  state = stepGame(state);
  render();
}, TICK_MS);

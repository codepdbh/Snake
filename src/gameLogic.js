export const GRID_SIZE = 16;
export const TICK_MS = 140;

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

const OPPOSITE_DIRECTIONS = {
  up: "down",
  down: "up",
  left: "right",
  right: "left"
};

export function createRandomInt(random = Math.random) {
  return (max) => Math.floor(random() * max);
}

export function createInitialSnake(gridSize = GRID_SIZE) {
  const center = Math.floor(gridSize / 2);

  return [
    { x: center, y: center },
    { x: center - 1, y: center },
    { x: center - 2, y: center }
  ];
}

export function samePosition(a, b) {
  return a.x === b.x && a.y === b.y;
}

export function isOppositeDirection(currentDirection, nextDirection) {
  return OPPOSITE_DIRECTIONS[currentDirection] === nextDirection;
}

export function getAvailableCells(gridSize, occupiedCells) {
  const occupied = new Set(occupiedCells.map((cell) => `${cell.x},${cell.y}`));
  const available = [];

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      const key = `${x},${y}`;

      if (!occupied.has(key)) {
        available.push({ x, y });
      }
    }
  }

  return available;
}

export function spawnFood(gridSize, occupiedCells, randomInt = createRandomInt()) {
  const available = getAvailableCells(gridSize, occupiedCells);

  if (available.length === 0) {
    return null;
  }

  return available[randomInt(available.length)];
}

export function createInitialState(options = {}) {
  const {
    gridSize = GRID_SIZE,
    randomInt = createRandomInt()
  } = options;
  const snake = createInitialSnake(gridSize);
  const food = spawnFood(gridSize, snake, randomInt);

  return {
    gridSize,
    snake,
    direction: "right",
    queuedDirection: "right",
    food,
    score: 0,
    status: food ? "running" : "won"
  };
}

export function setDirection(state, nextDirection) {
  if (!(nextDirection in DIRECTIONS)) {
    return state;
  }

  if (
    state.snake.length > 1 &&
    isOppositeDirection(state.direction, nextDirection)
  ) {
    return state;
  }

  return {
    ...state,
    queuedDirection: nextDirection
  };
}

export function togglePause(state) {
  if (state.status === "running") {
    return { ...state, status: "paused" };
  }

  if (state.status === "paused") {
    return { ...state, status: "running" };
  }

  return state;
}

export function stepGame(state, randomInt = createRandomInt()) {
  if (state.status !== "running") {
    return state;
  }

  const direction = state.queuedDirection || state.direction;
  const vector = DIRECTIONS[direction];
  const currentHead = state.snake[0];
  const nextHead = {
    x: currentHead.x + vector.x,
    y: currentHead.y + vector.y
  };
  const eatsFood = state.food ? samePosition(nextHead, state.food) : false;
  const bodyToCheck = eatsFood ? state.snake : state.snake.slice(0, -1);

  const hitsWall =
    nextHead.x < 0 ||
    nextHead.x >= state.gridSize ||
    nextHead.y < 0 ||
    nextHead.y >= state.gridSize;
  const hitsSelf = bodyToCheck.some((segment) => samePosition(segment, nextHead));

  if (hitsWall || hitsSelf) {
    return {
      ...state,
      direction,
      queuedDirection: direction,
      status: "game-over"
    };
  }

  const snake = [nextHead, ...state.snake];

  if (!eatsFood) {
    snake.pop();
  }

  const food = eatsFood ? spawnFood(state.gridSize, snake, randomInt) : state.food;

  return {
    ...state,
    snake,
    direction,
    queuedDirection: direction,
    food,
    score: eatsFood ? state.score + 1 : state.score,
    status: eatsFood && !food ? "won" : "running"
  };
}

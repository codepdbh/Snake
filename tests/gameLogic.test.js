import test from "node:test";
import assert from "node:assert/strict";

import {
  createInitialState,
  createInitialSnake,
  setDirection,
  spawnFood,
  stepGame
} from "../src/gameLogic.js";

test("initial state places food outside the starting snake", () => {
  const state = createInitialState({
    gridSize: 8,
    randomInt: () => 0
  });

  assert.ok(state.food);
  assert.ok(!state.snake.some((segment) => segment.x === state.food.x && segment.y === state.food.y));
});

test("stepGame moves the snake forward by one cell", () => {
  const state = {
    gridSize: 8,
    snake: createInitialSnake(8),
    direction: "right",
    queuedDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const nextState = stepGame(state, () => 0);

  assert.deepEqual(nextState.snake, [
    { x: 5, y: 4 },
    { x: 4, y: 4 },
    { x: 3, y: 4 }
  ]);
  assert.equal(nextState.score, 0);
});

test("setDirection ignores immediate reverse turns", () => {
  const state = {
    gridSize: 8,
    snake: createInitialSnake(8),
    direction: "right",
    queuedDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const nextState = setDirection(state, "left");

  assert.equal(nextState.queuedDirection, "right");
});

test("stepGame grows the snake and increases score after eating food", () => {
  const state = {
    gridSize: 8,
    snake: createInitialSnake(8),
    direction: "right",
    queuedDirection: "right",
    food: { x: 5, y: 4 },
    score: 0,
    status: "running"
  };

  const nextState = stepGame(state, () => 0);

  assert.equal(nextState.score, 1);
  assert.equal(nextState.snake.length, 4);
  assert.notDeepEqual(nextState.food, state.food);
});

test("stepGame marks the game over when the snake hits a wall", () => {
  const state = {
    gridSize: 4,
    snake: [
      { x: 3, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 1 }
    ],
    direction: "right",
    queuedDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const nextState = stepGame(state, () => 0);

  assert.equal(nextState.status, "game-over");
});

test("stepGame marks the game over when the snake collides with itself", () => {
  const state = {
    gridSize: 6,
    snake: [
      { x: 2, y: 2 },
      { x: 2, y: 3 },
      { x: 1, y: 3 },
      { x: 1, y: 2 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    direction: "up",
    queuedDirection: "left",
    food: { x: 5, y: 5 },
    score: 0,
    status: "running"
  };

  const nextState = stepGame(state, () => 0);

  assert.equal(nextState.status, "game-over");
});

test("spawnFood returns null when there are no empty cells left", () => {
  const occupiedCells = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: 1, y: 1 }
  ];

  assert.equal(spawnFood(2, occupiedCells, () => 0), null);
});

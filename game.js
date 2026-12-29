// Each level is a small data object, so new boards can be added without
// changing the movement or drawing code.
const levels = [
  {
    name: "First Spin",
    width: 8,
    height: 6,
    start: { x: 0, y: 2 },
    goal: { x: 7, y: 2 },
    maxTurns: 13,
    walls: [{ x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 3 }],
  },
  {
    name: "Switchback",
    width: 8,
    height: 6,
    start: { x: 0, y: 0 },
    goal: { x: 7, y: 5 },
    maxTurns: 14,
    walls: [{ x: 2, y: 0 }, { x: 2, y: 1 }, { x: 2, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }],
  },
  {
    name: "Narrow Passage",
    width: 9,
    height: 6,
    start: { x: 0, y: 5 },
    goal: { x: 8, y: 0 },
    maxTurns: 15,
    walls: [
      { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 },
      { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 },
    ],
  },
  {
    name: "Twin Barriers",
    width: 9,
    height: 7,
    start: { x: 0, y: 3 },
    goal: { x: 8, y: 3 },
    maxTurns: 17,
    walls: [
      { x: 2, y: 1 }, { x: 2, y: 2 }, { x: 2, y: 3 }, { x: 2, y: 4 }, { x: 2, y: 5 },
      { x: 6, y: 0 }, { x: 6, y: 1 }, { x: 6, y: 2 }, { x: 6, y: 4 }, { x: 6, y: 5 }, { x: 6, y: 6 },
    ],
  },
  {
    name: "Final Flywheel",
    width: 10,
    height: 7,
    start: { x: 0, y: 6 },
    goal: { x: 9, y: 0 },
    maxTurns: 19,
    walls: [
      { x: 2, y: 0 }, { x: 2, y: 1 }, { x: 2, y: 2 }, { x: 2, y: 4 }, { x: 2, y: 5 },
      { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }, { x: 5, y: 5 },
      { x: 8, y: 2 }, { x: 8, y: 3 }, { x: 8, y: 4 }, { x: 8, y: 5 },
    ],
  },
];

const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const levelSelect = document.querySelector("#level-select");
const levelName = document.querySelector("#level-name");
const turnsLeft = document.querySelector("#turns-left");
const gameStatus = document.querySelector("#game-status");
const gameMessage = document.querySelector("#game-message");
const resetButton = document.querySelector("#reset-button");
const nextButton = document.querySelector("#next-button");
const boardFrame = document.querySelector(".board-frame");

let currentLevelIndex = 0;
let playerPosition;
let turnsUsed = 0;
let gameFinished = false;
let boardLayout;

function createLevelOptions() {
  levels.forEach((level, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `Level ${index + 1}: ${level.name}`;
    levelSelect.append(option);
  });
}

function loadLevel(index) {
  currentLevelIndex = index;
  playerPosition = { ...levels[index].start };
  turnsUsed = 0;
  gameFinished = false;
  levelSelect.value = String(index);
  levelName.textContent = `Level ${index + 1} · ${levels[index].name}`;
  gameMessage.textContent = "Select an adjacent tile to move.";
  nextButton.disabled = true;
  updatePanel();
  drawBoard();
}

function updatePanel() {
  const level = levels[currentLevelIndex];
  turnsLeft.textContent = String(Math.max(0, level.maxTurns - turnsUsed));
  gameStatus.textContent = gameFinished
    ? (isAtGoal() ? "Complete" : "Out of turns")
    : "In play";
  nextButton.disabled = !isAtGoal() || currentLevelIndex === levels.length - 1;
}

function isAtGoal() {
  const goal = levels[currentLevelIndex].goal;
  return playerPosition.x === goal.x && playerPosition.y === goal.y;
}

function hasWallAt(x, y, level) {
  return level.walls.some((wall) => wall.x === x && wall.y === y);
}

function drawBoard() {
  const level = levels[currentLevelIndex];
  const bounds = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;
  const width = Math.max(1, bounds.width);
  const height = Math.max(1, bounds.height);

  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.clearRect(0, 0, width, height);

  const padding = Math.min(28, width * 0.05, height * 0.05);
  const tileSize = Math.min(
    (width - padding * 2) / level.width,
    (height - padding * 2) / level.height,
  );
  const boardWidth = tileSize * level.width;
  const boardHeight = tileSize * level.height;
  const left = (width - boardWidth) / 2;
  const top = (height - boardHeight) / 2;
  boardLayout = { left, top, tileSize };

  context.fillStyle = "#182531";
  roundedRect(left - 8, top - 8, boardWidth + 16, boardHeight + 16, 12);
  context.fill();

  for (let y = 0; y < level.height; y += 1) {
    for (let x = 0; x < level.width; x += 1) {
      const tileX = left + x * tileSize;
      const tileY = top + y * tileSize;
      context.fillStyle = (x + y) % 2 === 0 ? "#223442" : "#1e303d";
      context.fillRect(tileX + 1, tileY + 1, tileSize - 2, tileSize - 2);

      if (hasWallAt(x, y, level)) {
        drawToken(tileX + tileSize / 2, tileY + tileSize / 2, tileSize * 0.29, "#ef6c69");
        context.fillStyle = "rgb(255 255 255 / 15%)";
        context.fillRect(tileX + tileSize * 0.31, tileY + tileSize * 0.43, tileSize * 0.38, tileSize * 0.14);
      }
    }
  }

  drawToken(
    left + (level.goal.x + 0.5) * tileSize,
    top + (level.goal.y + 0.5) * tileSize,
    tileSize * 0.31,
    "#55d6be",
  );
  drawToken(
    left + (playerPosition.x + 0.5) * tileSize,
    top + (playerPosition.y + 0.5) * tileSize,
    tileSize * 0.27,
    "#61a8ff",
  );
}

function drawToken(x, y, radius, color) {
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = color;
  context.fill();
  context.lineWidth = Math.max(2, radius * 0.16);
  context.strokeStyle = "rgb(255 255 255 / 45%)";
  context.stroke();
}

function roundedRect(x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function moveToTile(x, y) {
  const level = levels[currentLevelIndex];
  const distance = Math.abs(x - playerPosition.x) + Math.abs(y - playerPosition.y);
  const isInsideBoard = x >= 0 && x < level.width && y >= 0 && y < level.height;

  if (gameFinished || !isInsideBoard || distance !== 1 || hasWallAt(x, y, level)) {
    return;
  }

  playerPosition = { x, y };
  turnsUsed += 1;

  if (isAtGoal()) {
    gameFinished = true;
    gameMessage.textContent = "Flywheel powered! Level complete.";
  } else if (turnsUsed >= level.maxTurns) {
    gameFinished = true;
    gameMessage.textContent = "No turns left. Restart and try another route.";
  } else {
    gameMessage.textContent = "Good move. Keep guiding the coil.";
  }

  updatePanel();
  drawBoard();
}

canvas.addEventListener("click", (event) => {
  if (!boardLayout) return;

  const bounds = canvas.getBoundingClientRect();
  const x = Math.floor((event.clientX - bounds.left - boardLayout.left) / boardLayout.tileSize);
  const y = Math.floor((event.clientY - bounds.top - boardLayout.top) / boardLayout.tileSize);
  moveToTile(x, y);
});

levelSelect.addEventListener("change", () => {
  loadLevel(Number(levelSelect.value));
});

resetButton.addEventListener("click", () => {
  loadLevel(currentLevelIndex);
});

nextButton.addEventListener("click", () => {
  if (currentLevelIndex < levels.length - 1 && isAtGoal()) {
    loadLevel(currentLevelIndex + 1);
  }
});

const resizeObserver = new ResizeObserver(drawBoard);
resizeObserver.observe(boardFrame);
createLevelOptions();
loadLevel(0);

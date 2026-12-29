// Each level is a small data object, so new boards can be added without
// changing the movement or drawing code.
const levels = [
  {
    name: "First Spin",
    width: 8,
    height: 6,
    start: { x: 0.8 },
    goal: { x: 7.15, radius: 0.46 },
    acceleration: 15,
    maxSpeed: 4.5,
    gravity: 17,
    jumpSpeed: 7.2,
    platforms: [
      { x1: 0.25, y1: 4.9, x2: 2.8, y2: 4.9 },
      { x1: 2.8, y1: 4.9, x2: 4.2, y2: 4.25 },
      { x1: 4.2, y1: 4.25, x2: 7.75, y2: 4.25 },
    ],
    obstacles: [
      { x: 2, width: 0.42, height: 0.62 },
      { x: 5.55, width: 0.46, height: 0.72 },
    ],
  },
  {
    name: "Switchback",
    width: 8,
    height: 6,
    start: { x: 0.7 },
    goal: { x: 7.2, radius: 0.46 },
    acceleration: 15,
    maxSpeed: 4.8,
    gravity: 17,
    jumpSpeed: 7.4,
    platforms: [
      { x1: 0.25, y1: 4.9, x2: 2.35, y2: 4.9 },
      { x1: 3.15, y1: 4.5, x2: 5.05, y2: 4.5 },
      { x1: 5.8, y1: 4.9, x2: 7.75, y2: 4.9 },
    ],
    obstacles: [
      { x: 1.65, width: 0.4, height: 0.58 },
      { x: 4.1, width: 0.45, height: 0.7 },
    ],
  },
  {
    name: "Narrow Passage",
    width: 9,
    height: 6,
    start: { x: 0.7 },
    goal: { x: 8.15, radius: 0.46 },
    acceleration: 15,
    maxSpeed: 4.8,
    gravity: 17,
    jumpSpeed: 7.4,
    platforms: [
      { x1: 0.25, y1: 4.9, x2: 2.15, y2: 4.9 },
      { x1: 2.15, y1: 4.9, x2: 3.5, y2: 3.9 },
      { x1: 3.5, y1: 3.9, x2: 5.05, y2: 3.9 },
      { x1: 5.8, y1: 4.35, x2: 7, y2: 4.7 },
      { x1: 7, y1: 4.7, x2: 8.75, y2: 4.7 },
    ],
    obstacles: [
      { x: 1.45, width: 0.42, height: 0.56 },
      { x: 4.1, width: 0.45, height: 0.68 },
    ],
  },
  {
    name: "Twin Barriers",
    width: 9,
    height: 7,
    start: { x: 0.7 },
    goal: { x: 8.15, radius: 0.46 },
    acceleration: 16,
    maxSpeed: 5,
    gravity: 17,
    jumpSpeed: 7.6,
    platforms: [
      { x1: 0.25, y1: 5.8, x2: 1.9, y2: 5.8 },
      { x1: 1.9, y1: 5.8, x2: 3.1, y2: 4.55 },
      { x1: 3.1, y1: 4.55, x2: 4.3, y2: 4.55 },
      { x1: 5, y1: 4.55, x2: 6.35, y2: 5.35 },
      { x1: 6.35, y1: 5.35, x2: 8.75, y2: 5.35 },
    ],
    obstacles: [
      { x: 3.65, width: 0.42, height: 0.65 },
      { x: 7.2, width: 0.48, height: 0.72 },
    ],
  },
  {
    name: "Final Flywheel",
    width: 10,
    height: 7,
    start: { x: 0.7 },
    goal: { x: 9.15, radius: 0.48 },
    acceleration: 16,
    maxSpeed: 5.2,
    gravity: 17,
    jumpSpeed: 7.8,
    platforms: [
      { x1: 0.25, y1: 5.8, x2: 2.2, y2: 5.8 },
      { x1: 2.2, y1: 5.8, x2: 3.4, y2: 4.65 },
      { x1: 3.4, y1: 4.65, x2: 4.9, y2: 4.65 },
      { x1: 5.55, y1: 4.65, x2: 6.6, y2: 5.35 },
      { x1: 6.6, y1: 5.35, x2: 7.5, y2: 5.35 },
      { x1: 7.85, y1: 5.2, x2: 8.55, y2: 4.75 },
      { x1: 8.55, y1: 4.75, x2: 9.75, y2: 4.75 },
    ],
    obstacles: [
      { x: 1.55, width: 0.45, height: 0.64 },
      { x: 4.05, width: 0.45, height: 0.68 },
      { x: 8.75, width: 0.42, height: 0.6 },
    ],
  },
];

const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const levelSelect = document.querySelector("#level-select");
const levelName = document.querySelector("#level-name");
const speedValue = document.querySelector("#speed-value");
const gameStatus = document.querySelector("#game-status");
const gameMessage = document.querySelector("#game-message");
const resetButton = document.querySelector("#reset-button");
const nextButton = document.querySelector("#next-button");
const boardFrame = document.querySelector(".board-frame");
const startMenu = document.querySelector("#start-menu");
const gameScreen = document.querySelector("#game-screen");
const levelOptions = document.querySelector("#level-options");
const levelDialog = document.querySelector("#level-dialog");
const instructionsDialog = document.querySelector("#instructions-dialog");
const soundDialog = document.querySelector("#sound-dialog");
const exitDialog = document.querySelector("#exit-dialog");
const soundToggle = document.querySelector("#sound-toggle");
const soundVolume = document.querySelector("#sound-volume");
const volumeValue = document.querySelector("#volume-value");

let currentLevelIndex = 0;
let marble;
let gameFinished = false;
let boardLayout;
let animationFrame = 0;
let previousFrameTime = 0;
const heldKeys = new Set();
let soundsEnabled = true;
let effectsVolume = 0.35;
let audioContext;

function createLevelOptions() {
  levels.forEach((level, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `Level ${index + 1}: ${level.name}`;
    levelSelect.append(option);
  });
}

function createLevelMenuOptions() {
  levels.forEach((level, index) => {
    const button = document.createElement("button");
    const number = document.createElement("span");
    const details = document.createElement("span");
    const title = document.createElement("strong");
    const subtitle = document.createElement("small");

    button.className = "level-option";
    button.type = "button";
    number.className = "level-number";
    number.textContent = String(index + 1).padStart(2, "0");
    title.textContent = level.name;
    subtitle.textContent = `${level.width} × ${level.height} board`;
    details.append(title, subtitle);
    button.append(number, details);
    button.addEventListener("click", () => startGame(index));
    levelOptions.append(button);
  });
}

function loadLevel(index) {
  currentLevelIndex = index;
  gameFinished = false;
  resetMarble();
  levelSelect.value = String(index);
  levelName.textContent = `Level ${index + 1} · ${levels[index].name}`;
  gameMessage.textContent = "Use ←/→ or A/D to roll. Press ↑ or Space to jump.";
  nextButton.disabled = true;
  updatePanel();
  if (!gameScreen.classList.contains("is-hidden")) drawBoard();
}

function startGame(index) {
  loadLevel(index);
  startMenu.classList.add("is-hidden");
  gameScreen.classList.remove("is-hidden");
  levelDialog.close();
  canvas.focus({ preventScroll: true });
  previousFrameTime = 0;
  window.requestAnimationFrame(drawBoard);
  startPhysicsLoop();
  playTone(520, 0.12);
}

function showDialog(dialog) {
  dialog.showModal();
  playTone(420, 0.07);
}

function playTone(frequency, duration) {
  if (!soundsEnabled || effectsVolume === 0) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") void audioContext.resume();

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(effectsVolume * 0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.addEventListener("ended", () => {
    oscillator.disconnect();
    gain.disconnect();
  }, { once: true });
  oscillator.start(now);
  oscillator.stop(now + duration);
}

function updatePanel() {
  speedValue.textContent = Math.abs(marble.velocityX).toFixed(1);
  gameStatus.textContent = gameFinished ? "Complete" : "In play";
  nextButton.disabled = !gameFinished || currentLevelIndex === levels.length - 1;
}

function isAtGoal() {
  const level = levels[currentLevelIndex];
  const goalSurface = getSurfaceY(level, level.goal.x);
  if (goalSurface === null) return false;
  return Math.abs(marble.x - level.goal.x) <= level.goal.radius
    && Math.abs(marble.y + marble.radius - goalSurface) <= level.goal.radius;
}

function resetMarble() {
  const level = levels[currentLevelIndex];
  const radius = 0.28;
  const surfaceY = getSurfaceY(level, level.start.x);
  marble = {
    x: level.start.x,
    y: surfaceY === null ? level.height - radius - 0.2 : surfaceY - radius - 0.02,
    velocityX: 0,
    velocityY: 0,
    radius,
    rotation: 0,
    onGround: surfaceY !== null,
  };
}

function getSurfaceY(level, x) {
  for (const platform of level.platforms) {
    if (x < platform.x1 || x > platform.x2) continue;
    const progress = (x - platform.x1) / (platform.x2 - platform.x1);
    return platform.y1 + (platform.y2 - platform.y1) * progress;
  }
  return null;
}

function drawBoard() {
  if (gameScreen.classList.contains("is-hidden")) return;
  const level = levels[currentLevelIndex];
  const bounds = canvas.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) return;
  const pixelRatio = window.devicePixelRatio || 1;
  const width = Math.max(1, bounds.width);
  const height = Math.max(1, bounds.height);

  const pixelWidth = Math.round(width * pixelRatio);
  const pixelHeight = Math.round(height * pixelRatio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.clearRect(0, 0, width, height);

  drawEnvironment(width, height);

  const padding = Math.min(16, width * 0.035, height * 0.035);
  const unit = Math.min(
    (width * 0.78 - padding * 2) / level.width,
    (height * 0.82 - padding * 2) / level.height,
  );
  const boardWidth = unit * level.width;
  const boardHeight = unit * level.height;
  const left = (width - boardWidth) / 2;
  const top = (height - boardHeight) / 2;
  boardLayout = { left, top, unit };

  drawTurbine(left / 2, height * 0.53, Math.min(left * 0.3, height * 0.07), true);
  drawTurbine(width - left / 2, height * 0.53, Math.min(left * 0.3, height * 0.07), false);

  const framePadding = Math.max(7, unit * 0.14);
  const frameX = left - framePadding;
  const frameY = top - framePadding;
  const frameWidth = boardWidth + framePadding * 2;
  const frameHeight = boardHeight + framePadding * 2;
  const frameGradient = context.createLinearGradient(frameX, frameY, frameX, frameY + frameHeight);
  frameGradient.addColorStop(0, "#71818c");
  frameGradient.addColorStop(0.12, "#394b59");
  frameGradient.addColorStop(0.85, "#243542");
  frameGradient.addColorStop(1, "#101c25");
  context.shadowColor = "rgb(0 0 0 / 65%)";
  context.shadowBlur = 22;
  context.shadowOffsetY = 10;
  context.fillStyle = frameGradient;
  roundedRect(frameX, frameY, frameWidth, frameHeight, 13);
  context.fill();
  context.shadowColor = "transparent";
  context.shadowBlur = 0;
  context.shadowOffsetY = 0;
  context.strokeStyle = "#82919a";
  context.lineWidth = 2;
  context.stroke();

  context.save();
  roundedRect(left, top, boardWidth, boardHeight, 5);
  context.clip();
  const stageGradient = context.createLinearGradient(left, top, left, top + boardHeight);
  stageGradient.addColorStop(0, "rgb(17 33 43 / 78%)");
  stageGradient.addColorStop(1, "rgb(8 22 30 / 88%)");
  context.fillStyle = stageGradient;
  context.fillRect(left, top, boardWidth, boardHeight);
  context.strokeStyle = "rgb(139 170 178 / 12%)";
  context.lineWidth = 1;
  for (let x = 0; x <= level.width; x += 1) {
    context.beginPath();
    context.moveTo(left + x * unit, top);
    context.lineTo(left + x * unit, top + boardHeight);
    context.stroke();
  }
  for (let y = 0; y <= level.height; y += 1) {
    context.beginPath();
    context.moveTo(left, top + y * unit);
    context.lineTo(left + boardWidth, top + y * unit);
    context.stroke();
  }
  context.restore();

  for (const platform of level.platforms) drawPlatform(platform);
  for (const obstacle of level.obstacles) drawObstacle(obstacle, level);

  const goalSurface = getSurfaceY(level, level.goal.x);
  if (goalSurface !== null) {
    drawTurbine(
      left + level.goal.x * unit,
      top + (goalSurface - 0.4) * unit,
      unit * 0.36,
      true,
    );
  }
  drawMarble();
  drawBolts(frameX, frameY, frameWidth, frameHeight, Math.max(3, unit * 0.045));
}

function drawPlatform(platform) {
  const { left, top, unit } = boardLayout;
  const x1 = left + platform.x1 * unit;
  const y1 = top + platform.y1 * unit;
  const x2 = left + platform.x2 * unit;
  const y2 = top + platform.y2 * unit;
  const lineX = x2 - x1;
  const lineY = y2 - y1;
  const length = Math.hypot(lineX, lineY);
  const downX = -lineY / length;
  const downY = lineX / length;
  const thickness = unit * 0.18;

  context.beginPath();
  context.moveTo(x1, y1);
  context.lineTo(x2, y2);
  context.lineTo(x2 + downX * thickness, y2 + downY * thickness);
  context.lineTo(x1 + downX * thickness, y1 + downY * thickness);
  context.closePath();
  const metalGradient = context.createLinearGradient(x1, y1, x1, y1 + thickness);
  metalGradient.addColorStop(0, "#82939a");
  metalGradient.addColorStop(0.18, "#445964");
  metalGradient.addColorStop(1, "#1c2d37");
  context.fillStyle = metalGradient;
  context.fill();
  context.strokeStyle = "#a9b5b8";
  context.lineWidth = Math.max(1.5, unit * 0.035);
  context.stroke();

  context.beginPath();
  context.moveTo(x1, y1);
  context.lineTo(x2, y2);
  context.strokeStyle = "#d1d9d7";
  context.lineWidth = Math.max(2, unit * 0.055);
  context.stroke();
}

function drawObstacle(obstacle, level) {
  const surfaceY = getSurfaceY(level, obstacle.x + obstacle.width / 2);
  if (surfaceY === null) return;

  const { left, top, unit } = boardLayout;
  const x = left + obstacle.x * unit;
  const y = top + (surfaceY - obstacle.height) * unit;
  const width = obstacle.width * unit;
  const height = obstacle.height * unit;
  const obstacleGradient = context.createLinearGradient(x, y, x + width, y + height);
  obstacleGradient.addColorStop(0, "#cf995d");
  obstacleGradient.addColorStop(0.2, "#5e6060");
  obstacleGradient.addColorStop(1, "#293944");
  context.fillStyle = obstacleGradient;
  roundedRect(x, y, width, height, Math.max(3, unit * 0.06));
  context.fill();
  context.strokeStyle = "#d5a56a";
  context.lineWidth = Math.max(1.5, unit * 0.035);
  context.stroke();

  context.fillStyle = "rgb(12 25 33 / 80%)";
  roundedRect(x + width * 0.15, y + height * 0.35, width * 0.7, height * 0.22, 3);
  context.fill();
  context.fillStyle = "#e0ab67";
  context.fillRect(x + width * 0.2, y + height * 0.42, width * 0.6, Math.max(2, unit * 0.035));
  drawBolts(x, y, width, height, Math.max(1.5, unit * 0.035));
}

function drawMarble() {
  if (!marble) return;
  const { left, top, unit } = boardLayout;
  const x = left + marble.x * unit;
  const y = top + marble.y * unit;
  const radius = marble.radius * unit;

  context.save();
  context.translate(x, y);
  context.rotate(marble.rotation);
  context.shadowColor = "#62caff";
  context.shadowBlur = radius * 0.9;
  const marbleGradient = context.createRadialGradient(-radius * 0.35, -radius * 0.4, radius * 0.08, 0, 0, radius);
  marbleGradient.addColorStop(0, "#e5fbff");
  marbleGradient.addColorStop(0.2, "#8bd8ff");
  marbleGradient.addColorStop(0.58, "#348ac8");
  marbleGradient.addColorStop(1, "#12365c");
  context.beginPath();
  context.arc(0, 0, radius, 0, Math.PI * 2);
  context.fillStyle = marbleGradient;
  context.fill();
  context.shadowBlur = 0;

  context.save();
  context.beginPath();
  context.arc(0, 0, radius * 0.86, 0, Math.PI * 2);
  context.clip();
  context.strokeStyle = "rgb(224 251 255 / 78%)";
  context.lineWidth = Math.max(1.5, radius * 0.11);
  context.beginPath();
  context.arc(0, 0, radius * 0.52, -Math.PI * 0.85, Math.PI * 0.85);
  context.stroke();
  context.restore();

  context.beginPath();
  context.arc(-radius * 0.34, -radius * 0.38, radius * 0.13, 0, Math.PI * 2);
  context.fillStyle = "#ffffff";
  context.fill();
  context.lineWidth = Math.max(1, radius * 0.08);
  context.strokeStyle = "rgb(221 248 255 / 70%)";
  context.beginPath();
  context.arc(0, 0, radius, 0, Math.PI * 2);
  context.stroke();
  context.restore();
}

function startPhysicsLoop() {
  if (animationFrame || gameFinished || gameScreen.classList.contains("is-hidden")) return;
  animationFrame = window.requestAnimationFrame(updatePhysicsFrame);
}

function updatePhysicsFrame(timestamp) {
  animationFrame = 0;
  if (gameScreen.classList.contains("is-hidden") || gameFinished) return;

  const deltaTime = previousFrameTime
    ? Math.min((timestamp - previousFrameTime) / 1000, 1 / 30)
    : 0;
  previousFrameTime = timestamp;
  if (deltaTime > 0) updatePhysics(deltaTime);
  drawBoard();
  updatePanel();
  animationFrame = window.requestAnimationFrame(updatePhysicsFrame);
}

function updatePhysics(deltaTime) {
  const level = levels[currentLevelIndex];
  const movingRight = heldKeys.has("ArrowRight") || heldKeys.has("KeyD");
  const movingLeft = heldKeys.has("ArrowLeft") || heldKeys.has("KeyA");
  const direction = Number(movingRight) - Number(movingLeft);
  const braking = heldKeys.has("ArrowDown");
  const previousX = marble.x;
  const previousY = marble.y;

  if (direction !== 0) {
    marble.velocityX += direction * level.acceleration * deltaTime;
  } else {
    marble.velocityX *= Math.exp(-(marble.onGround ? 2.4 : 0.3) * deltaTime);
  }
  if (braking) marble.velocityX *= Math.exp(-8 * deltaTime);
  marble.velocityX = Math.max(-level.maxSpeed, Math.min(level.maxSpeed, marble.velocityX));
  marble.velocityY = Math.min(marble.velocityY + level.gravity * deltaTime, 12);
  marble.onGround = false;

  marble.x += marble.velocityX * deltaTime;
  marble.x = Math.max(marble.radius, Math.min(level.width - marble.radius, marble.x));
  resolveObstacleCollisions(level);

  marble.y += marble.velocityY * deltaTime;
  resolveObstacleCollisions(level);
  resolvePlatformCollisions(level, previousX, previousY);
  marble.rotation += marble.velocityX * deltaTime / marble.radius;

  if (marble.y - marble.radius > level.height + 0.5) {
    resetMarble();
    gameMessage.textContent = "The marble fell into the channel and was returned to the start.";
    playTone(190, 0.16);
    return;
  }

  if (isAtGoal()) {
    gameFinished = true;
    marble.velocityX = 0;
    marble.velocityY = 0;
    gameMessage.textContent = "Flywheel powered! Level complete.";
    playTone(740, 0.22);
  }
}

function resolveObstacleCollisions(level) {
  for (const obstacle of level.obstacles) {
    const surfaceY = getSurfaceY(level, obstacle.x + obstacle.width / 2);
    if (surfaceY === null) continue;

    const left = obstacle.x;
    const right = obstacle.x + obstacle.width;
    const top = surfaceY - obstacle.height;
    const bottom = surfaceY;
    const nearestX = Math.max(left, Math.min(right, marble.x));
    const nearestY = Math.max(top, Math.min(bottom, marble.y));
    let normalX = marble.x - nearestX;
    let normalY = marble.y - nearestY;
    let distance = Math.hypot(normalX, normalY);

    if (distance >= marble.radius) continue;
    if (distance === 0) {
      const distances = [
        { distance: marble.x - left, x: -1, y: 0 },
        { distance: right - marble.x, x: 1, y: 0 },
        { distance: marble.y - top, x: 0, y: -1 },
        { distance: bottom - marble.y, x: 0, y: 1 },
      ];
      distances.sort((a, b) => a.distance - b.distance);
      normalX = distances[0].x;
      normalY = distances[0].y;
      distance = -distances[0].distance;
    } else {
      normalX /= distance;
      normalY /= distance;
    }

    marble.x += normalX * (marble.radius - distance);
    marble.y += normalY * (marble.radius - distance);
    const normalVelocity = marble.velocityX * normalX + marble.velocityY * normalY;
    if (normalVelocity < 0) {
      marble.velocityX -= normalVelocity * 1.08 * normalX;
      marble.velocityY -= normalVelocity * 1.08 * normalY;
    }
    if (normalY < -0.5) marble.onGround = true;
  }
}

function resolvePlatformCollisions(level, previousX, previousY) {
  for (const platform of level.platforms) {
    const lineX = platform.x2 - platform.x1;
    const lineY = platform.y2 - platform.y1;
    const lengthSquared = lineX * lineX + lineY * lineY;
    const projection = ((marble.x - platform.x1) * lineX + (marble.y - platform.y1) * lineY) / lengthSquared;
    if (projection < 0 || projection > 1) continue;

    const surfaceX = platform.x1 + projection * lineX;
    const surfaceY = platform.y1 + projection * lineY;
    const length = Math.sqrt(lengthSquared);
    const normalX = lineY / length;
    const normalY = -lineX / length;
    const side = (marble.x - surfaceX) * normalX + (marble.y - surfaceY) * normalY;
    const previousSide = (previousX - surfaceX) * normalX + (previousY - surfaceY) * normalY;

    if (side < 0 || side >= marble.radius || previousSide < -0.02) continue;

    const penetration = marble.radius - side;
    marble.x += normalX * penetration;
    marble.y += normalY * penetration;
    const normalVelocity = marble.velocityX * normalX + marble.velocityY * normalY;
    if (normalVelocity < 0) {
      marble.velocityX -= normalVelocity * 1.03 * normalX;
      marble.velocityY -= normalVelocity * 1.03 * normalY;
    }
    if (normalY < -0.45) {
      marble.onGround = true;
      if (Math.abs(marble.velocityY) < 0.2) marble.velocityY = 0;
    }
  }
}

function drawEnvironment(width, height) {
  const wallGradient = context.createLinearGradient(0, 0, width, height);
  wallGradient.addColorStop(0, "#172632");
  wallGradient.addColorStop(0.52, "#263845");
  wallGradient.addColorStop(1, "#111e29");
  context.fillStyle = wallGradient;
  context.fillRect(0, 0, width, height);

  const panelSize = Math.max(72, width / 8);
  for (let x = 0; x < width; x += panelSize) {
    const panelGradient = context.createLinearGradient(x, 0, x + panelSize, height);
    panelGradient.addColorStop(0, "rgb(133 153 164 / 8%)");
    panelGradient.addColorStop(0.5, "rgb(10 20 28 / 5%)");
    panelGradient.addColorStop(1, "rgb(0 0 0 / 20%)");
    context.fillStyle = panelGradient;
    context.fillRect(x, 0, panelSize - 2, height);
    context.strokeStyle = "rgb(164 183 192 / 14%)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x + panelSize - 2, 0);
    context.lineTo(x + panelSize - 2, height);
    context.stroke();
  }

  for (let y = height * 0.12; y < height; y += height * 0.28) {
    context.fillStyle = "rgb(4 13 20 / 30%)";
    context.fillRect(0, y, width, 3);
    context.fillStyle = "rgb(147 168 177 / 20%)";
    context.fillRect(0, y + 3, width, 1);
  }

  drawWaterChannel(0, height * 0.27, width, height * 0.12);
  drawWaterChannel(0, height * 0.78, width, height * 0.15);
  drawPipe(width * 0.08, height * 0.19, width * 0.84);
  drawPipe(width * 0.08, height * 0.69, width * 0.84);

  const cornerGearSize = Math.min(width * 0.035, height * 0.075, 24);
  drawGear(cornerGearSize * 1.8, cornerGearSize * 1.8, cornerGearSize, "#718590");
  drawGear(width - cornerGearSize * 1.8, height - cornerGearSize * 1.8, cornerGearSize, "#718590");

  const light = context.createRadialGradient(width * 0.5, height * 0.47, 0, width * 0.5, height * 0.47, width * 0.55);
  light.addColorStop(0, "rgb(42 105 125 / 12%)");
  light.addColorStop(1, "rgb(12 22 30 / 0%)");
  context.fillStyle = light;
  context.fillRect(0, 0, width, height);
}

function drawWaterChannel(x, y, width, height) {
  const waterGradient = context.createLinearGradient(x, y, x, y + height);
  waterGradient.addColorStop(0, "#123a50");
  waterGradient.addColorStop(0.45, "#08789a");
  waterGradient.addColorStop(1, "#0b2a3d");
  context.fillStyle = waterGradient;
  context.fillRect(x, y, width, height);

  context.save();
  context.beginPath();
  context.rect(x, y, width, height);
  context.clip();
  for (let line = 0; line < 6; line += 1) {
    const baseline = y + height * (line + 0.5) / 6;
    context.beginPath();
    for (let point = 0; point <= 40; point += 1) {
      const waveX = x + width * point / 40;
      const waveY = baseline + Math.sin(point * 0.8 + line * 1.7) * Math.max(1.5, height * 0.055);
      if (point === 0) context.moveTo(waveX, waveY);
      else context.lineTo(waveX, waveY);
    }
    context.strokeStyle = line % 2 === 0 ? "rgb(101 219 235 / 42%)" : "rgb(13 35 54 / 55%)";
    context.lineWidth = line % 2 === 0 ? 1.2 : 2;
    context.stroke();
  }
  context.restore();

  context.fillStyle = "rgb(151 199 205 / 42%)";
  context.fillRect(x, y, width, 2);
  context.fillStyle = "rgb(5 15 23 / 75%)";
  context.fillRect(x, y + height - 3, width, 3);
}

function drawPipe(x, y, width) {
  context.lineCap = "round";
  context.lineWidth = Math.max(5, Math.min(10, width * 0.012));
  context.strokeStyle = "#111c25";
  context.beginPath();
  context.moveTo(x, y + 3);
  context.lineTo(x + width, y + 3);
  context.stroke();
  context.lineWidth = Math.max(3, Math.min(7, width * 0.008));
  const pipeGradient = context.createLinearGradient(0, y - 5, 0, y + 5);
  pipeGradient.addColorStop(0, "#a0adb1");
  pipeGradient.addColorStop(0.48, "#526672");
  pipeGradient.addColorStop(1, "#263945");
  context.strokeStyle = pipeGradient;
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x + width, y);
  context.stroke();
  context.lineCap = "butt";

  for (let collarX = x + width * 0.2; collarX < x + width; collarX += width * 0.25) {
    context.fillStyle = "#a3afb4";
    roundedRect(collarX - 3, y - 6, 6, 12, 2);
    context.fill();
  }
}

function drawBolts(x, y, width, height, radius) {
  context.fillStyle = "#b0bec3";
  context.strokeStyle = "rgb(13 23 30 / 85%)";
  context.lineWidth = 1;
  for (const [boltX, boltY] of [[x, y], [x + width, y], [x, y + height], [x + width, y + height]]) {
    context.beginPath();
    context.arc(boltX, boltY, radius, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.beginPath();
    context.moveTo(boltX - radius * 0.5, boltY);
    context.lineTo(boltX + radius * 0.5, boltY);
    context.stroke();
  }
}

function drawGear(x, y, radius, color) {
  context.save();
  context.translate(x, y);
  context.beginPath();
  const teeth = 12;
  for (let tooth = 0; tooth < teeth * 4; tooth += 1) {
    const angle = tooth * Math.PI / (teeth * 2);
    const outer = tooth % 4 === 1 || tooth % 4 === 2;
    const pointRadius = outer ? radius : radius * 0.76;
    const pointX = Math.cos(angle) * pointRadius;
    const pointY = Math.sin(angle) * pointRadius;
    if (tooth === 0) context.moveTo(pointX, pointY);
    else context.lineTo(pointX, pointY);
  }
  context.closePath();
  context.fillStyle = color;
  context.fill();
  context.strokeStyle = "rgb(8 19 27 / 90%)";
  context.lineWidth = Math.max(1, radius * 0.1);
  context.stroke();
  context.beginPath();
  context.arc(0, 0, radius * 0.43, 0, Math.PI * 2);
  context.fillStyle = "#263944";
  context.fill();
  context.strokeStyle = "#aab7bb";
  context.stroke();
  context.beginPath();
  context.arc(0, 0, radius * 0.15, 0, Math.PI * 2);
  context.fillStyle = "#0e1c25";
  context.fill();
  context.restore();
}

function drawTurbine(x, y, radius, glowing) {
  if (radius < 3) return;

  context.save();
  context.shadowColor = glowing ? "#45e6dc" : "transparent";
  context.shadowBlur = glowing ? radius * 0.9 : 0;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = "#152731";
  context.fill();
  context.lineWidth = Math.max(2, radius * 0.16);
  context.strokeStyle = glowing ? "#54e1d3" : "#83959d";
  context.stroke();
  context.shadowBlur = 0;

  context.beginPath();
  context.arc(x, y, radius * 0.78, 0, Math.PI * 2);
  context.strokeStyle = glowing ? "rgb(99 255 233 / 75%)" : "#405763";
  context.lineWidth = Math.max(1, radius * 0.07);
  context.stroke();

  context.translate(x, y);
  for (let blade = 0; blade < 5; blade += 1) {
    context.save();
    context.rotate(blade * Math.PI * 2 / 5);
    context.beginPath();
    context.ellipse(0, -radius * 0.43, radius * 0.15, radius * 0.3, 0, 0, Math.PI * 2);
    context.fillStyle = glowing ? "#5acfc8" : "#758991";
    context.fill();
    context.restore();
  }

  context.beginPath();
  context.arc(0, 0, radius * 0.2, 0, Math.PI * 2);
  context.fillStyle = glowing ? "#d6fff5" : "#bdc8c9";
  context.fill();
  context.restore();
}

function roundedRect(x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

document.querySelector("#play-button").addEventListener("click", () => startGame(0));
document.querySelector("#level-menu-button").addEventListener("click", () => showDialog(levelDialog));
document.querySelector("#instructions-button").addEventListener("click", () => showDialog(instructionsDialog));
document.querySelector("#sound-settings-button").addEventListener("click", () => showDialog(soundDialog));
document.querySelector("#exit-button").addEventListener("click", () => showDialog(exitDialog));

document.querySelector("#return-menu-button").addEventListener("click", () => {
  window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  previousFrameTime = 0;
  heldKeys.clear();
  gameScreen.classList.add("is-hidden");
  startMenu.classList.remove("is-hidden");
  playTone(320, 0.08);
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

soundToggle.addEventListener("change", () => {
  soundsEnabled = soundToggle.checked;
  playTone(520, 0.1);
});

soundVolume.addEventListener("input", () => {
  effectsVolume = Number(soundVolume.value) / 100;
  volumeValue.value = `${soundVolume.value}%`;
});

window.addEventListener("keydown", (event) => {
  if (gameScreen.classList.contains("is-hidden") || gameFinished) return;
  if (event.target instanceof HTMLElement && ["INPUT", "SELECT"].includes(event.target.tagName)) return;

  const controlKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "KeyA", "KeyD"];
  if (!controlKeys.includes(event.code)) return;
  event.preventDefault();
  heldKeys.add(event.code);

  const jumpPressed = event.code === "ArrowUp" || event.code === "Space";
  if (jumpPressed && !event.repeat && marble.onGround) {
    marble.velocityY = -levels[currentLevelIndex].jumpSpeed;
    marble.onGround = false;
    playTone(480, 0.09);
  }
});

window.addEventListener("keyup", (event) => {
  heldKeys.delete(event.code);
});

window.addEventListener("blur", () => {
  heldKeys.clear();
});

levelSelect.addEventListener("change", () => {
  loadLevel(Number(levelSelect.value));
  canvas.focus({ preventScroll: true });
  previousFrameTime = 0;
  startPhysicsLoop();
});

resetButton.addEventListener("click", () => {
  loadLevel(currentLevelIndex);
  previousFrameTime = 0;
  startPhysicsLoop();
  playTone(300, 0.1);
});

nextButton.addEventListener("click", () => {
  if (currentLevelIndex < levels.length - 1 && isAtGoal()) {
    loadLevel(currentLevelIndex + 1);
    previousFrameTime = 0;
    startPhysicsLoop();
    playTone(620, 0.12);
  }
});

const resizeObserver = new ResizeObserver(drawBoard);
resizeObserver.observe(boardFrame);
createLevelOptions();
createLevelMenuOptions();
loadLevel(0);

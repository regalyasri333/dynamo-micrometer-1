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
let playerPosition;
let turnsUsed = 0;
let gameFinished = false;
let boardLayout;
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
  playerPosition = { ...levels[index].start };
  turnsUsed = 0;
  gameFinished = false;
  levelSelect.value = String(index);
  levelName.textContent = `Level ${index + 1} · ${levels[index].name}`;
  gameMessage.textContent = "Select an adjacent tile to move.";
  nextButton.disabled = true;
  updatePanel();
  if (!gameScreen.classList.contains("is-hidden")) drawBoard();
}

function startGame(index) {
  loadLevel(index);
  startMenu.classList.add("is-hidden");
  gameScreen.classList.remove("is-hidden");
  levelDialog.close();
  window.requestAnimationFrame(drawBoard);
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

  drawEnvironment(width, height);

  const padding = Math.min(18, width * 0.04, height * 0.04);
  const tileSize = Math.min(
    (width * 0.76 - padding * 2) / level.width,
    (height * 0.84 - padding * 2) / level.height,
  );
  const boardWidth = tileSize * level.width;
  const boardHeight = tileSize * level.height;
  const left = (width - boardWidth) / 2;
  const top = (height - boardHeight) / 2;
  boardLayout = { left, top, tileSize };

  drawTurbine(left / 2, height * 0.53, Math.min(left * 0.34, height * 0.09), true);
  drawTurbine(width - (left / 2), height * 0.53, Math.min(left * 0.34, height * 0.09), false);

  const framePadding = Math.max(7, tileSize * 0.14);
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
  context.lineWidth = 2;
  context.strokeStyle = "#82919a";
  context.stroke();

  drawBolts(frameX, frameY, frameWidth, frameHeight, Math.max(3, tileSize * 0.045));

  for (let y = 0; y < level.height; y += 1) {
    for (let x = 0; x < level.width; x += 1) {
      const gap = Math.max(2, tileSize * 0.055);
      const tileX = left + x * tileSize + gap / 2;
      const tileY = top + y * tileSize + gap / 2;
      const plateSize = tileSize - gap;
      drawMetalTile(tileX, tileY, plateSize, (x + y) % 2 === 0);

      if (hasWallAt(x, y, level)) {
        drawBarrier(tileX, tileY, plateSize);
      }
    }
  }

  drawTurbine(
    left + (level.goal.x + 0.5) * tileSize,
    top + (level.goal.y + 0.5) * tileSize,
    tileSize * 0.34,
    true,
  );
  drawCoil(
    left + (playerPosition.x + 0.5) * tileSize,
    top + (playerPosition.y + 0.5) * tileSize,
    tileSize * 0.3,
  );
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

function drawMetalTile(x, y, size, bright) {
  const tileGradient = context.createLinearGradient(x, y, x + size, y + size);
  tileGradient.addColorStop(0, bright ? "#536776" : "#405462");
  tileGradient.addColorStop(0.45, bright ? "#344956" : "#2d414e");
  tileGradient.addColorStop(1, "#1c2d39");
  context.fillStyle = tileGradient;
  roundedRect(x, y, size, size, Math.max(3, size * 0.08));
  context.fill();

  context.strokeStyle = "rgb(177 197 204 / 45%)";
  context.lineWidth = Math.max(1, size * 0.018);
  context.beginPath();
  context.moveTo(x + size * 0.12, y + size * 0.1);
  context.lineTo(x + size * 0.88, y + size * 0.1);
  context.stroke();

  if (size > 38) {
    context.fillStyle = "rgb(203 218 222 / 45%)";
    const boltSize = Math.max(1.5, size * 0.025);
    for (const [boltX, boltY] of [[0.13, 0.16], [0.87, 0.16], [0.13, 0.84], [0.87, 0.84]]) {
      context.beginPath();
      context.arc(x + size * boltX, y + size * boltY, boltSize, 0, Math.PI * 2);
      context.fill();
    }
  }
}

function drawBarrier(x, y, size) {
  const inset = size * 0.14;
  const barrierX = x + inset;
  const barrierY = y + inset;
  const barrierSize = size - inset * 2;
  const barrierGradient = context.createLinearGradient(barrierX, barrierY, barrierX, barrierY + barrierSize);
  barrierGradient.addColorStop(0, "#bd8251");
  barrierGradient.addColorStop(0.2, "#655a50");
  barrierGradient.addColorStop(1, "#303a40");
  context.fillStyle = barrierGradient;
  roundedRect(barrierX, barrierY, barrierSize, barrierSize, Math.max(3, size * 0.06));
  context.fill();
  context.strokeStyle = "#d29a60";
  context.lineWidth = Math.max(1.5, size * 0.035);
  context.stroke();

  context.fillStyle = "rgb(17 28 35 / 75%)";
  roundedRect(barrierX + barrierSize * 0.14, barrierY + barrierSize * 0.38, barrierSize * 0.72, barrierSize * 0.24, 3);
  context.fill();
  context.fillStyle = "#d99a5c";
  context.fillRect(barrierX + barrierSize * 0.2, barrierY + barrierSize * 0.44, barrierSize * 0.6, barrierSize * 0.08);

  drawBolts(barrierX, barrierY, barrierSize, barrierSize, Math.max(1.5, size * 0.025));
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

function drawCoil(x, y, radius) {
  context.save();
  context.shadowColor = "#48a9ff";
  context.shadowBlur = radius * 1.1;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = "#122c42";
  context.fill();
  context.lineWidth = Math.max(2, radius * 0.2);
  context.strokeStyle = "#61a8ff";
  context.stroke();
  context.shadowBlur = 0;

  context.beginPath();
  context.arc(x, y, radius * 0.56, 0, Math.PI * 2);
  context.strokeStyle = "#d9f3ff";
  context.lineWidth = Math.max(1.5, radius * 0.1);
  context.stroke();
  context.beginPath();
  context.arc(x, y, radius * 0.2, 0, Math.PI * 2);
  context.fillStyle = "#84d7ff";
  context.fill();
  context.restore();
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
    playTone(740, 0.22);
  } else if (turnsUsed >= level.maxTurns) {
    gameFinished = true;
    gameMessage.textContent = "No turns left. Restart and try another route.";
    playTone(180, 0.2);
  } else {
    gameMessage.textContent = "Good move. Keep guiding the coil.";
    playTone(360, 0.07);
  }

  updatePanel();
  drawBoard();
}

document.querySelector("#play-button").addEventListener("click", () => startGame(0));
document.querySelector("#level-menu-button").addEventListener("click", () => showDialog(levelDialog));
document.querySelector("#instructions-button").addEventListener("click", () => showDialog(instructionsDialog));
document.querySelector("#sound-settings-button").addEventListener("click", () => showDialog(soundDialog));
document.querySelector("#exit-button").addEventListener("click", () => showDialog(exitDialog));

document.querySelector("#return-menu-button").addEventListener("click", () => {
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
  playTone(300, 0.1);
});

nextButton.addEventListener("click", () => {
  if (currentLevelIndex < levels.length - 1 && isAtGoal()) {
    loadLevel(currentLevelIndex + 1);
    playTone(620, 0.12);
  }
});

const resizeObserver = new ResizeObserver(drawBoard);
resizeObserver.observe(boardFrame);
createLevelOptions();
createLevelMenuOptions();
loadLevel(0);

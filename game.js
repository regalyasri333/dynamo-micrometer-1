// Each level is a small data object, so new boards can be added without
// changing the movement or drawing code.
const levels = [
  {
    name: "Bridge Basics",
    width: 8,
    height: 6,
    start: { x: 0.8 },
    goal: { x: 7.15, radius: 0.46 },
    acceleration: 15,
    maxSpeed: 4.5,
    gravity: 17,
    jumpSpeed: 7.2,
    parTimeSeconds: 120,
    tutorial: true,
    platforms: [
      { x1: 0.25, y1: 4.9, x2: 2.75, y2: 4.9 },
      { x1: 3.45, y1: 4.9, x2: 7.75, y2: 4.9 },
    ],
    bridge: { x1: 2.75, y1: 4.9, x2: 3.45, y2: 4.9, calibrationSteps: 125 },
    obstacles: [],
  },
  {
    name: "Twin-Lane Relay",
    width: 10,
    height: 7,
    start: { x: 0.7 },
    goal: { x: 9.15, radius: 0.48 },
    acceleration: 18,
    maxSpeed: 5.8,
    gravity: 17,
    jumpSpeed: 8.1,
    parTimeSeconds: 100,
    lanes: [
      { name: "LOWER LANE", x: 0.35, y: 6.35 },
      { name: "UPPER LANE", x: 3.05, y: 4.35 },
    ],
    platforms: [
      { x1: 0.25, y1: 5.8, x2: 1.9, y2: 5.8 },
      { x1: 1.9, y1: 5.8, x2: 2.8, y2: 4.75 },
      { x1: 2.8, y1: 4.75, x2: 4, y2: 4.75 },
      { x1: 4.72, y1: 4.75, x2: 6, y2: 4.75 },
      { x1: 6, y1: 4.75, x2: 6.9, y2: 5.6 },
      { x1: 6.9, y1: 5.6, x2: 7.35, y2: 5.6 },
      { x1: 8.05, y1: 5.6, x2: 9.75, y2: 5.6 },
    ],
    bridges: [
      { name: "Upper lane", x1: 4, y1: 4.75, x2: 4.72, y2: 4.75, calibrationSteps: 125 },
      { name: "Lower lane", x1: 7.35, y1: 5.6, x2: 8.05, y2: 5.6, calibrationSteps: 175 },
    ],
    obstacles: [
      { x: 3.2, width: 0.38, height: 0.5, moving: { range: 0.32, speed: 5.4, phase: 0.4 } },
      { x: 8.7, width: 0.42, height: 0.52, moving: { range: 0.28, speed: 6.1, phase: 2.1 } },
    ],
  },
  {
    name: "Turbine Backspin",
    width: 9,
    height: 6,
    start: { x: 0.7 },
    goal: { x: 8.15, radius: 0.46 },
    acceleration: 15,
    maxSpeed: 4.8,
    gravity: 17,
    jumpSpeed: 7.4,
    parTimeSeconds: 105,
    platforms: [
      { x1: 0.25, y1: 4.9, x2: 2.15, y2: 4.9 },
      { x1: 2.15, y1: 4.9, x2: 3.5, y2: 3.9 },
      { x1: 3.5, y1: 3.9, x2: 5.05, y2: 3.9 },
      { x1: 5.8, y1: 4.35, x2: 7, y2: 4.7 },
      { x1: 7, y1: 4.7, x2: 8.75, y2: 4.7 },
    ],
    bridge: { name: "Turbine span", x1: 5.05, y1: 3.9, x2: 5.8, y2: 4.35, calibrationSteps: 160 },
    turbine: { x: 4.8, y: 1.65, radius: 0.72, speed: 2.8 },
    backspin: {
      firstDelay: 5.5,
      period: 8.5,
      duration: 0.8,
      warningDuration: 1.6,
      torque: 12,
      zone: { x1: 4.1, x2: 6.25 },
    },
    obstacles: [
      { x: 1.45, width: 0.42, height: 0.56 },
      { x: 4.1, width: 0.45, height: 0.68 },
    ],
  },
  {
    name: "Pressure Cascade",
    width: 10,
    height: 7,
    start: { x: 0.7 },
    goal: { x: 9.2, radius: 0.48 },
    acceleration: 19,
    maxSpeed: 6.2,
    gravity: 17,
    jumpSpeed: 8.2,
    parTimeSeconds: 140,
    lanes: [
      { name: "LOWER LANE", x: 0.35, y: 6.35 },
      { name: "UPPER LANE", x: 2.8, y: 4.2 },
    ],
    platforms: [
      { x1: 0.25, y1: 5.8, x2: 1.8, y2: 5.8 },
      { x1: 1.8, y1: 5.8, x2: 2.6, y2: 4.6 },
      { x1: 2.6, y1: 4.6, x2: 3.25, y2: 4.6 },
      { x1: 3.9, y1: 4.6, x2: 4.5, y2: 4.6 },
      { x1: 4.5, y1: 4.6, x2: 5.1, y2: 5.35 },
      { x1: 5.1, y1: 5.35, x2: 5.8, y2: 5.35 },
      { x1: 6.45, y1: 5.35, x2: 7, y2: 5.35 },
      { x1: 7, y1: 5.35, x2: 7.7, y2: 4.5 },
      { x1: 7.7, y1: 4.5, x2: 8.25, y2: 4.5 },
      { x1: 8.9, y1: 4.5, x2: 9.75, y2: 4.5 },
    ],
    bridges: [
      { name: "Lower intake", x1: 3.25, y1: 4.6, x2: 3.9, y2: 4.6, calibrationSteps: 110 },
      { name: "Pressure channel", x1: 5.8, y1: 5.35, x2: 6.45, y2: 5.35, calibrationSteps: 155 },
      { name: "Upper outlet", x1: 8.25, y1: 4.5, x2: 8.9, y2: 4.5, calibrationSteps: 200 },
    ],
    turbine: { x: 5, y: 1.55, radius: 0.78, speed: 2.5 },
    pressure: {
      firstHigh: 7,
      period: 10,
      highDuration: 2,
      warningDuration: 1.3,
      pushForce: 8,
      zone: { x1: 3, x2: 9.75 },
    },
    obstacles: [
      { x: 2.85, width: 0.4, height: 0.55, moving: { range: 0.12, speed: 6.5, phase: 0.4 } },
      { x: 5.3, width: 0.42, height: 0.55, moving: { range: 0.15, speed: 7, phase: 1.3 } },
      { x: 7.85, width: 0.4, height: 0.5, moving: { range: 0.12, speed: 7.3, phase: 2.5 } },
    ],
  },
  {
    name: "Final Flywheel",
    width: 10,
    height: 7,
    start: { x: 0.7 },
    goal: { x: 9.15, radius: 0.48 },
    acceleration: 19,
    maxSpeed: 6.4,
    gravity: 17,
    jumpSpeed: 8.4,
    parTimeSeconds: 170,
    finalChallenge: true,
    lanes: [
      { name: "LOWER RUN", route: "lower", surfaceY: 5.8, x: 0.45, y: 6.5 },
      { name: "UPPER RUN", route: "upper", surfaceY: 4.2, x: 2.5, y: 3.85 },
    ],
    platforms: [
      { x1: 0.25, y1: 5.8, x2: 2, y2: 5.8 },
      { x1: 2, y1: 5.8, x2: 3.1, y2: 5.8 },
      { x1: 3.8, y1: 5.8, x2: 4.95, y2: 5.8 },
      { x1: 5.6, y1: 5.8, x2: 7.3, y2: 5.8 },
      { x1: 7.3, y1: 5.8, x2: 7.95, y2: 4.75 },
      { x1: 2.35, y1: 4.2, x2: 3.4, y2: 4.2 },
      { x1: 4.05, y1: 4.2, x2: 4.95, y2: 4.2 },
      { x1: 5.6, y1: 4.2, x2: 7.3, y2: 4.2 },
      { x1: 7.3, y1: 4.2, x2: 7.95, y2: 4.75 },
      { x1: 7.95, y1: 4.75, x2: 9.75, y2: 4.75 },
    ],
    bridges: [
      { name: "Lower gate I", lane: "lower", x1: 3.1, y1: 5.8, x2: 3.8, y2: 5.8, calibrationSteps: 150 },
      { name: "Upper gate I", lane: "upper", x1: 3.4, y1: 4.2, x2: 4.05, y2: 4.2, calibrationSteps: 125 },
      { name: "Lower gate II", lane: "lower", x1: 4.95, y1: 5.8, x2: 5.6, y2: 5.8, calibrationSteps: 200 },
      { name: "Upper gate II", lane: "upper", x1: 4.95, y1: 4.2, x2: 5.6, y2: 4.2, calibrationSteps: 175 },
    ],
    turbine: { x: 5, y: 1.45, radius: 0.9, speed: 3.1 },
    backspin: {
      firstDelay: 6.5,
      period: 10.5,
      duration: 2.3,
      warningDuration: 1.8,
      torque: 12.5,
      zone: { x1: 1.8, x2: 9.6 },
    },
    obstacles: [
      { x: 2.5, width: 0.38, height: 0.58, moving: { range: 0.12, speed: 6.5, phase: 0.2 } },
      { x: 2.65, width: 0.38, height: 0.52, moving: { range: 0.12, speed: 7, phase: 1.3 } },
      { x: 4.15, width: 0.4, height: 0.58, moving: { range: 0.1, speed: 7.2, phase: 2.1 } },
      { x: 4.25, width: 0.38, height: 0.52, moving: { range: 0.1, speed: 6.8, phase: 0.8 } },
      { x: 6.15, width: 0.4, height: 0.58, moving: { range: 0.13, speed: 7.6, phase: 2.6 } },
      { x: 6.25, width: 0.4, height: 0.52, moving: { range: 0.13, speed: 7.3, phase: 0.4 } },
      { x: 8.45, width: 0.42, height: 0.6, moving: { range: 0.16, speed: 8, phase: 1.7 } },
    ],
  },
];

const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
let environmentLayer = null;
const levelSelect = document.querySelector("#level-select");
const levelName = document.querySelector("#level-name");
const speedValue = document.querySelector("#speed-value");
const gameStatus = document.querySelector("#game-status");
const gameMessage = document.querySelector("#game-message");
const resetButton = document.querySelector("#reset-button");
const nextButton = document.querySelector("#next-button");
const outcomeDialog = document.querySelector("#outcome-dialog");
const outcomeEyebrow = document.querySelector("#outcome-eyebrow");
const outcomeTitle = document.querySelector("#outcome-title");
const outcomeMessage = document.querySelector("#outcome-message");
const outcomeRetryButton = document.querySelector("#outcome-retry-button");
const outcomeNextButton = document.querySelector("#outcome-next-button");
const outcomeMenuButton = document.querySelector("#outcome-menu-button");
const boardFrame = document.querySelector(".board-frame");
const micrometerCanvas = document.querySelector("#micrometer-canvas");
const micrometerContext = micrometerCanvas.getContext("2d");
const dialPositionText = document.querySelector("#dial-position");
const dialRevolutionsText = document.querySelector("#dial-revolutions");
const calibrationValueText = document.querySelector("#calibration-value");
const polarityCanvas = document.querySelector("#polarity-canvas");
const polarityContext = polarityCanvas.getContext("2d");
const polarityStatus = document.querySelector("#polarity-status");
const selectBlockAButton = document.querySelector("#select-block-a");
const selectBlockBButton = document.querySelector("#select-block-b");
const flipPolarityButton = document.querySelector("#flip-polarity");
const bridgeRelay = document.querySelector("#bridge-relay");
const bridgeTarget = document.querySelector("#bridge-target");
const bridgeStatus = document.querySelector("#bridge-status");
const pressureStatus = document.querySelector("#pressure-status");
const tutorialCard = document.querySelector("#tutorial-card");
const tutorialStepCount = document.querySelector("#tutorial-step-count");
const tutorialTitle = document.querySelector("#tutorial-title");
const tutorialInstruction = document.querySelector("#tutorial-instruction");
const tutorialHint = document.querySelector("#tutorial-hint");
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
const progressNotice = document.querySelector("#progress-notice");
const progressStorageKey = "flywheel-coil-challenge-progress-v1";
const hudLevel = document.querySelector("#hud-level");
const hudScore = document.querySelector("#hud-score");
const hudLevelScore = document.querySelector("#hud-level-score");
const hudStars = document.querySelector("#hud-stars");
const hudTimer = document.querySelector("#hud-timer");
const hudCalibrationValue = document.querySelector("#hud-calibration-value");
const hudCalibrationTarget = document.querySelector("#hud-calibration-target");
const hudCalibrationProgress = document.querySelector("#hud-calibration-progress");
const hudBridge = document.querySelector("#hud-bridge");
const hudBridgeValue = document.querySelector("#hud-bridge-value");
const hudBridgeTarget = document.querySelector("#hud-bridge-target");
const hudMarble = document.querySelector("#hud-marble");
const hudMarbleValue = document.querySelector("#hud-marble-value");
const hudLives = document.querySelector("#hud-lives");
const hudLivesValue = document.querySelector("#hud-lives-value");
const hudPolarity = document.querySelector("#hud-polarity");
const hudPolarityA = document.querySelector("#hud-polarity-a");
const hudPolarityB = document.querySelector("#hud-polarity-b");
const hudPolarityStatus = document.querySelector("#hud-polarity-status");
const performanceCard = document.querySelector("#performance-card");
const performanceTitle = document.querySelector("#performance-title");
const performanceStars = document.querySelector("#performance-stars");
const performanceTotal = document.querySelector("#performance-total");
const performanceBreakdown = document.querySelector("#performance-breakdown");
const performanceMistakes = document.querySelector("#performance-mistakes");

const scoringRules = {
  distancePerUnit: 100,
  polarityLink: 250,
  accurateCalibration: 250,
  bridgeCrossing: 400,
  firstCompletion: 1000,
  mistakeFree: 500,
  speedWithinPar: 500,
  speedWithinExtendedPar: 250,
  extendedParMultiplier: 1.5,
};

const maximumLives = 3;
let currentLevelIndex = 0;
let marble;
let gameFinished = false;
let gameOver = false;
let lives = maximumLives;
let victoryStartedAt = 0;
let boardLayout;
let animationFrame = 0;
let previousFrameTime = 0;
let elapsedGameTime = 0;
const heldKeys = new Set();
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let soundsEnabled = true;
let effectsVolume = 0.35;
let audioContext;
let dialSteps = 0;
let dialVisualSteps = 0;
let dialAnimationFrame = 0;
let draggingDial = false;
let lastDialAngle = 0;
let dialDragRemainder = 0;
let tutorialDialMoved = false;
const polarityBlocks = [
  { name: "Block A", polarity: 1, position: 0.28, visualPosition: 0.28 },
  { name: "Block B", polarity: -1, position: 0.72, visualPosition: 0.72 },
];
let selectedPolarityBlock = 0;
let draggingPolarityBlock = false;
let polarityAnimationFrame = 0;
const bridgeAudioStates = new Map();
let levelProgress = {
  unlockedThrough: 0,
  completedLevels: [],
  bestScores: Array(levels.length).fill(0),
  bestStars: Array(levels.length).fill(0),
  totalScore: 0,
};
let score = 0;
let levelScore = 0;
let levelMistakes = 0;
let polarityScoreAwarded = false;
let repellingMistakeActive = false;
let calibratedBridges = new Set();
let crossedBridges = new Set();
let scoreEvents = [];
let scoringRouteLane = null;
let levelCompletionResult = null;
const highestScoringX = levels.map((level) => level.start.x);

function setProgressNotice(message, isError = false) {
  progressNotice.textContent = message;
  progressNotice.dataset.state = isError ? "error" : "ready";
}

function getDefaultProgress() {
  return {
    unlockedThrough: 0,
    completedLevels: [],
    bestScores: Array(levels.length).fill(0),
    bestStars: Array(levels.length).fill(0),
    totalScore: 0,
  };
}

function formatStars(stars) {
  return `${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
}

function loadProgress() {
  let savedProgress;
  try {
    savedProgress = window.localStorage.getItem(progressStorageKey);
  } catch (error) {
    console.error("Unable to read saved level progress.", error);
    setProgressNotice("Progress storage is unavailable. Unlocks will last only for this session.", true);
    return getDefaultProgress();
  }

  if (savedProgress === null) return getDefaultProgress();

  let parsedProgress;
  try {
    parsedProgress = JSON.parse(savedProgress);
  } catch (error) {
    console.error("Saved level progress is not valid JSON.", error);
    setProgressNotice("Saved progress could not be read. New unlocks will last only for this session.", true);
    return getDefaultProgress();
  }

  const completedLevels = parsedProgress && parsedProgress.completedLevels;
  const unlockedThrough = parsedProgress && parsedProgress.unlockedThrough;
  const isLegacyProgress = parsedProgress && parsedProgress.version === 1;
  const hasValidScoring = isLegacyProgress || (parsedProgress
    && parsedProgress.version === 2
    && Array.isArray(parsedProgress.bestScores)
    && parsedProgress.bestScores.length === levels.length
    && parsedProgress.bestScores.every((value) => Number.isSafeInteger(value) && value >= 0)
    && Array.isArray(parsedProgress.bestStars)
    && parsedProgress.bestStars.length === levels.length
    && parsedProgress.bestStars.every((value) => Number.isInteger(value) && value >= 0 && value <= 3)
    && Number.isSafeInteger(parsedProgress.totalScore)
    && parsedProgress.totalScore >= 0);
  const hasValidShape = parsedProgress
    && hasValidScoring
    && Number.isInteger(unlockedThrough)
    && unlockedThrough >= 0
    && unlockedThrough < levels.length
    && Array.isArray(completedLevels)
    && completedLevels.every((index) => Number.isInteger(index) && index >= 0 && index < levels.length);
  const uniqueCompletedLevels = hasValidShape ? [...new Set(completedLevels)] : [];
  const hasValidProgression = hasValidShape
    && uniqueCompletedLevels.every((index) => index <= unlockedThrough)
    && Array.from({ length: unlockedThrough }, (_, index) => index)
      .every((index) => uniqueCompletedLevels.includes(index));

  if (!hasValidProgression) {
    console.error("Saved level progress has an invalid shape or progression.");
    setProgressNotice("Saved progress is invalid. New unlocks will last only for this session.", true);
    return getDefaultProgress();
  }

  return {
    unlockedThrough,
    completedLevels: uniqueCompletedLevels,
    bestScores: isLegacyProgress ? Array(levels.length).fill(0) : parsedProgress.bestScores,
    bestStars: isLegacyProgress ? Array(levels.length).fill(0) : parsedProgress.bestStars,
    totalScore: isLegacyProgress
      ? uniqueCompletedLevels.length * scoringRules.firstCompletion
      : parsedProgress.totalScore,
  };
}

function getLevelProgressState(index) {
  if (levelProgress.completedLevels.includes(index)) return "completed";
  return index <= levelProgress.unlockedThrough ? "unlocked" : "locked";
}

function updateProgressOptions() {
  levels.forEach((level, index) => {
    const state = getLevelProgressState(index);
    const stateLabel = state.charAt(0).toUpperCase() + state.slice(1);
    const button = levelOptions.querySelectorAll(".level-option")[index];
    const stateText = button.querySelector(".level-option-state");

    button.dataset.state = state;
    button.disabled = state === "locked";
    const bestStars = levelProgress.bestStars[index] || 0;
    button.setAttribute(
      "aria-label",
      `Level ${index + 1}: ${level.name}, ${stateLabel}${bestStars ? `, best ${bestStars} of 3 stars` : ""}`,
    );
    stateText.textContent = state === "completed"
      ? `${stateLabel} · ${formatStars(bestStars)}`
      : stateLabel;

    const option = levelSelect.options[index];
    option.disabled = state === "locked";
    option.textContent = `Level ${index + 1}: ${level.name} · ${stateLabel}`;
  });
}

function awardPoints(points, reason = "") {
  if (points <= 0) return;
  score += points;
  levelScore += points;
  if (reason) scoreEvents.push({ points, reason });
}

function getBridgeScoreKey(level, bridge) {
  const index = getBridgeTargets(level).indexOf(bridge);
  return bridge.name || String(index);
}

function awardAccurateCalibration(level = levels[currentLevelIndex]) {
  const activeBridge = getNextBridgeTarget(level);
  if (!activeBridge) return;
  const bridgeState = getBridgeState(level, activeBridge);
  const bridgeKey = getBridgeScoreKey(level, activeBridge);
  if (!bridgeState.connected || !bridgeState.calibrated || calibratedBridges.has(bridgeKey)) return;

  calibratedBridges.add(bridgeKey);
  awardPoints(
    scoringRules.accurateCalibration,
    `Accurate calibration: ${activeBridge.name || "bridge"}`,
  );
}

function recordBridgeCrossings(level, previousX) {
  getRouteBridgeTargets(level).forEach((bridge) => {
    const bridgeKey = getBridgeScoreKey(level, bridge);
    const crossingPoint = bridge.x2 + marble.radius;
    if (previousX >= crossingPoint || marble.x < crossingPoint
      || !getBridgeState(level, bridge).stable || crossedBridges.has(bridgeKey)) return;

    crossedBridges.add(bridgeKey);
    if (bridge.lane) scoringRouteLane = bridge.lane;
    awardPoints(
      scoringRules.bridgeCrossing,
      `Stable bridge crossed: ${bridge.name || "bridge"}`,
    );
  });
}

function recordMistake() {
  levelMistakes += 1;
}

function getSpeedBonus(level) {
  if (elapsedGameTime <= level.parTimeSeconds) return scoringRules.speedWithinPar;
  if (elapsedGameTime <= level.parTimeSeconds * scoringRules.extendedParMultiplier) {
    return scoringRules.speedWithinExtendedPar;
  }
  return 0;
}

function renderPerformanceSummary(result) {
  performanceTitle.textContent = `Level ${currentLevelIndex + 1} cleared`;
  performanceStars.textContent = formatStars(result.stars);
  performanceStars.setAttribute("aria-label", `${result.stars} of 3 stars earned`);
  performanceTotal.textContent = `Run score: ${result.runScore.toLocaleString("en-US")} · Best: ${result.bestScore.toLocaleString("en-US")}`;
  performanceBreakdown.replaceChildren();

  const listedPoints = scoreEvents.reduce((total, event) => total + event.points, 0);
  const distancePoints = Math.max(0, levelScore - listedPoints);
  const breakdown = [
    { points: distancePoints, reason: "Marble distance" },
    ...scoreEvents,
  ].filter((event) => event.points > 0);
  if (result.speedBonus === 0) breakdown.push({ points: 0, reason: "No speed bonus" });
  breakdown.forEach((event) => {
    const item = document.createElement("li");
    item.textContent = `${event.points > 0 ? `+${event.points} · ` : ""}${event.reason}`;
    performanceBreakdown.append(item);
  });

  performanceMistakes.textContent = result.mistakes === 0
    ? "Mistakes: 0 · mistake-free bonus earned."
    : `Mistakes: ${result.mistakes} · mistake-free bonus not earned.`;
  performanceCard.hidden = false;
}

function updateDistanceScore() {
  if (marble.x <= highestScoringX[currentLevelIndex]) return;

  const distancePoints = Math.floor(
    (marble.x - highestScoringX[currentLevelIndex]) * scoringRules.distancePerUnit,
  );
  awardPoints(distancePoints);
  highestScoringX[currentLevelIndex] = marble.x;
}

function recordLevelCompletion(index) {
  if (levelCompletionResult) return levelCompletionResult;

  const level = levels[index];
  updateDistanceScore();
  const firstCompletion = !levelProgress.completedLevels.includes(index);
  if (firstCompletion) {
    awardPoints(scoringRules.firstCompletion, "First-time level clear");
  }

  const speedBonus = getSpeedBonus(level);
  if (speedBonus > 0) awardPoints(speedBonus, "Speed bonus");
  if (levelMistakes === 0) awardPoints(scoringRules.mistakeFree, "Mistake-free bonus");

  const routeBridges = level.finalChallenge && scoringRouteLane
    ? getBridgeTargets(level).filter((bridge) => bridge.lane === scoringRouteLane)
    : getRouteBridgeTargets(level);
  const allBridgesCalibrated = routeBridges.length > 0
    && routeBridges.every((bridge) => calibratedBridges.has(getBridgeScoreKey(level, bridge)));
  const allBridgesCrossed = routeBridges.length > 0
    && routeBridges.every((bridge) => crossedBridges.has(getBridgeScoreKey(level, bridge)));
  const cleanRoute = levelMistakes === 0
    && polarityScoreAwarded
    && allBridgesCalibrated
    && allBridgesCrossed;
  const stars = cleanRoute ? (speedBonus === scoringRules.speedWithinPar ? 3 : 2) : 1;

  const completedLevels = [...new Set([...levelProgress.completedLevels, index])].sort((a, b) => a - b);
  const bestScores = [...levelProgress.bestScores];
  const bestStars = [...levelProgress.bestStars];
  bestScores[index] = Math.max(bestScores[index], levelScore);
  bestStars[index] = Math.max(bestStars[index], stars);
  const nextProgress = {
    unlockedThrough: Math.max(levelProgress.unlockedThrough, Math.min(index + 1, levels.length - 1)),
    completedLevels,
    bestScores,
    bestStars,
    totalScore: score,
  };
  const result = {
    stars,
    bestStars: bestStars[index],
    runScore: levelScore,
    bestScore: bestScores[index],
    mistakes: levelMistakes,
    speedBonus,
  };
  const serializedProgress = JSON.stringify({ version: 2, ...nextProgress });

  levelProgress = nextProgress;
  updateProgressOptions();
  renderPerformanceSummary(result);
  try {
    window.localStorage.setItem(progressStorageKey, serializedProgress);
    setProgressNotice("Progress is saved in this browser. Completed levels can be replayed.");
    levelCompletionResult = { progressSaved: true, result };
    return levelCompletionResult;
  } catch (error) {
    console.error("Unable to save level progress.", error);
    setProgressNotice("This level is complete, but progress could not be saved and will be lost when this page closes.", true);
    levelCompletionResult = { progressSaved: false, result };
    return levelCompletionResult;
  }
}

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
    const stateText = document.createElement("small");

    button.className = "level-option";
    button.type = "button";
    number.className = "level-number";
    number.textContent = String(index + 1).padStart(2, "0");
    title.textContent = level.name;
    subtitle.textContent = `${level.width} × ${level.height} board`;
    stateText.className = "level-option-state";
    details.append(title, subtitle, stateText);
    button.append(number, details);
    button.addEventListener("click", () => {
      if (getLevelProgressState(index) !== "locked") startGame(index);
    });
    levelOptions.append(button);
  });
}

function loadLevel(index) {
  const level = levels[index];
  currentLevelIndex = index;
  bridgeAudioStates.clear();
  levelScore = 0;
  levelMistakes = 0;
  polarityScoreAwarded = false;
  repellingMistakeActive = false;
  calibratedBridges = new Set();
  crossedBridges = new Set();
  scoreEvents = [];
  scoringRouteLane = null;
  levelCompletionResult = null;
  performanceCard.hidden = true;
  gameFinished = false;
  gameOver = false;
  lives = maximumLives;
  victoryStartedAt = 0;
  elapsedGameTime = 0;
  if (level.tutorial) {
    tutorialDialMoved = false;
    if (dialAnimationFrame) window.cancelAnimationFrame(dialAnimationFrame);
    dialAnimationFrame = 0;
    dialSteps = 0;
    dialVisualSteps = 0;
    dialDragRemainder = 0;
    draggingDial = false;
    draggingPolarityBlock = false;
    polarityBlocks[0].polarity = 1;
    polarityBlocks[0].position = 0.28;
    polarityBlocks[0].visualPosition = 0.28;
    polarityBlocks[1].polarity = -1;
    polarityBlocks[1].position = 0.72;
    polarityBlocks[1].visualPosition = 0.72;
    selectedPolarityBlock = 0;
    updateDialReadout();
    updatePolarityControls();
  }
  resetMarble();
  levelSelect.value = String(index);
  levelName.textContent = `Level ${index + 1} · ${level.name}`;
  if (level.finalChallenge) {
    gameMessage.textContent = "Final challenge: choose a split lane, pair opposite poles, calibrate each bridge, and watch for powerful backspin.";
  } else if (level.tutorial) {
    gameMessage.textContent = "Take your time; follow the training steps before crossing the bridge.";
  } else if (level.pressure) {
    gameMessage.textContent = "Adjust the micrometer only during low pressure. Match opposite poles and clear each bridge before the next surge.";
  } else if (level.bridges) {
    gameMessage.textContent = "Twin lanes, two targets: match opposite poles, calibrate each bridge, and time your moves around the fast machinery.";
  } else if (level.backspin) {
    gameMessage.textContent = "Watch the turbine warning. Match opposite poles, set 1.60 mm, and cross only when the backspin surge has passed.";
  } else if (level.bridge) {
    gameMessage.textContent = "Pair opposite poles and set the micrometer to 1.25 mm to bridge the gap.";
  } else {
    gameMessage.textContent = "Use ←/→ or A/D to roll. Press ↑ or Space to jump.";
  }
  nextButton.disabled = true;
  updateBridgeStatus();
  updateTutorial();
  updatePanel();
  if (!gameScreen.classList.contains("is-hidden")) {
    drawBoard();
    drawMicrometer();
    renderPolarityScene();
  }
}

function startGame(index) {
  if (getLevelProgressState(index) === "locked") return;
  if (outcomeDialog.open) outcomeDialog.close();
  loadLevel(index);
  startMenu.classList.add("is-hidden");
  gameScreen.classList.remove("is-hidden");
  levelDialog.close();
  canvas.focus({ preventScroll: true });
  previousFrameTime = 0;
  window.requestAnimationFrame(drawBoard);
  window.requestAnimationFrame(drawMicrometer);
  renderPolarityScene();
  startPhysicsLoop();
  playTone(520, 0.12);
}

function showDialog(dialog) {
  dialog.showModal();
  playTone(420, 0.07);
}

function showOutcomeDialog(outcome) {
  const isVictory = outcome === "victory";
  const level = levels[currentLevelIndex];
  outcomeDialog.dataset.outcome = outcome;

  if (isVictory) {
    const result = levelCompletionResult.result;
    outcomeEyebrow.textContent = level.finalChallenge ? "All five challenges complete" : "Flywheel powered";
    outcomeTitle.textContent = level.finalChallenge ? "Victory!" : "Level complete!";
    outcomeMessage.textContent = `You earned ${formatStars(result.stars)} and scored ${result.runScore.toLocaleString("en-US")} points.`;
    if (!levelCompletionResult.progressSaved) {
      outcomeMessage.textContent += " Progress could not be saved in this browser.";
    }
  } else {
    outcomeEyebrow.textContent = "The marble ran out of lives";
    outcomeTitle.textContent = "Game over";
    outcomeMessage.textContent = `You used all ${maximumLives} lives in Level ${currentLevelIndex + 1}. Retry for a fresh attempt, or return to the main menu.`;
  }

  const hasNextLevel = isVictory && currentLevelIndex < levels.length - 1;
  outcomeNextButton.hidden = !hasNextLevel;
  outcomeNextButton.disabled = !hasNextLevel
    || getLevelProgressState(currentLevelIndex + 1) === "locked";
  heldKeys.clear();
  if (!outcomeDialog.open) showDialog(outcomeDialog);
}

function restartCurrentLevel() {
  if (outcomeDialog.open) outcomeDialog.close();
  window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  heldKeys.clear();
  previousFrameTime = 0;
  loadLevel(currentLevelIndex);
  canvas.focus({ preventScroll: true });
  startPhysicsLoop();
  playTone(300, 0.1);
}

function returnToMenu() {
  window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  previousFrameTime = 0;
  heldKeys.clear();
  if (outcomeDialog.open) outcomeDialog.close();
  gameScreen.classList.add("is-hidden");
  startMenu.classList.remove("is-hidden");
  document.querySelector("#play-button").focus({ preventScroll: true });
  playTone(320, 0.08);
}

function playTone(frequency, duration, waveform = "sine", volumeScale = 1) {
  if (!soundsEnabled || effectsVolume === 0) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") void audioContext.resume();

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  const attackDuration = Math.min(0.012, duration * 0.24);
  const sweepDuration = Math.min(0.035, duration * 0.35);
  const peakGain = Math.max(0.0002, effectsVolume * 0.08 * volumeScale);
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency * 1.04, now);
  oscillator.frequency.exponentialRampToValueAtTime(frequency, now + sweepDuration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + attackDuration);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.addEventListener("ended", () => {
    oscillator.disconnect();
    gain.disconnect();
  }, { once: true });
  oscillator.start(now);
  oscillator.stop(now + duration);
}

function playControlSound(frequency = 360) {
  playTone(frequency, 0.035, "square", 0.32);
}

function awardCorrectPolarity() {
  if (!getPolarityState().connected || polarityScoreAwarded) return;
  polarityScoreAwarded = true;
  awardPoints(scoringRules.polarityLink, "Correct opposite-polarity link");
}

function playPolarityTransition(wasConnected) {
  const isConnected = getPolarityState().connected;
  if (wasConnected === isConnected) return false;

  if (isConnected) {
    playTone(660, 0.1, "triangle", 0.7);
    window.setTimeout(() => playTone(880, 0.13, "sine", 0.6), 70);
    awardCorrectPolarity();
  } else {
    playTone(250, 0.075, "square", 0.32);
  }
  return true;
}

function playBridgeActivationSound() {
  playTone(520, 0.1, "triangle", 0.65);
  window.setTimeout(() => playTone(660, 0.12, "triangle", 0.58), 65);
  window.setTimeout(() => playTone(820, 0.16, "sine", 0.5), 130);
}

function updatePanel() {
  speedValue.textContent = Math.abs(marble.velocityX).toFixed(1);
  gameStatus.textContent = gameOver ? "Game over" : gameFinished ? "Complete" : "In play";
  nextButton.disabled = !gameFinished || gameOver || currentLevelIndex === levels.length - 1;
  updateBridgeStatus();
  updateHud();
  updateTutorial();
}

function updateHudAttribute(element, name, value) {
  if (element.getAttribute(name) !== value) element.setAttribute(name, value);
}

function updateHud() {
  const level = levels[currentLevelIndex];
  updateDistanceScore();

  const levelText = `Level ${String(currentLevelIndex + 1).padStart(2, "0")} · ${level.name}`;
  if (hudLevel.textContent !== levelText) hudLevel.textContent = levelText;
  const scoreText = score.toLocaleString("en-US");
  if (hudScore.textContent !== scoreText) hudScore.textContent = scoreText;
  const levelScoreText = `This level: ${levelScore.toLocaleString("en-US")}`;
  if (hudLevelScore.textContent !== levelScoreText) hudLevelScore.textContent = levelScoreText;
  const bestStars = levelProgress.bestStars[currentLevelIndex] || 0;
  const starsText = formatStars(bestStars);
  if (hudStars.textContent !== starsText) hudStars.textContent = starsText;
  updateHudAttribute(hudStars, "aria-label", `${bestStars} of 3 best stars`);
  const livesText = `${lives} / ${maximumLives}`;
  if (hudLivesValue.textContent !== livesText) hudLivesValue.textContent = livesText;
  updateHudAttribute(
    hudLives,
    "data-state",
    gameOver ? "unstable" : lives === 1 ? "warning" : "stable",
  );

  const totalSeconds = Math.floor(elapsedGameTime);
  const timerText = `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(totalSeconds % 60).padStart(2, "0")}`;
  if (hudTimer.textContent !== timerText) hudTimer.textContent = timerText;

  const bridgeTargets = getBridgeTargets(level);
  const activeBridge = getNextBridgeTarget(level);
  if (activeBridge) {
    const maxDeviation = Math.max(activeBridge.calibrationSteps, 250 - activeBridge.calibrationSteps);
    const deviation = Math.abs(dialSteps - activeBridge.calibrationSteps);
    const percentage = Math.max(0, Math.round((1 - deviation / maxDeviation) * 100));
    const valueText = `${percentage}%`;
    const targetText = `${activeBridge.name ? `${activeBridge.name} · ` : ""}Target ${(activeBridge.calibrationSteps * 0.01).toFixed(2)} mm`;
    if (hudCalibrationValue.textContent !== valueText) hudCalibrationValue.textContent = valueText;
    if (hudCalibrationTarget.textContent !== targetText) hudCalibrationTarget.textContent = targetText;
    if (hudCalibrationProgress.value !== percentage) hudCalibrationProgress.value = percentage;
    if (hudCalibrationProgress.textContent !== valueText) hudCalibrationProgress.textContent = valueText;
    updateHudAttribute(hudCalibrationProgress, "aria-label", `Calibration accuracy for ${activeBridge.name || "bridge"}: ${percentage}%`);
  } else {
    const completedRoute = bridgeTargets.length > 0;
    const valueText = completedRoute ? "100%" : "—";
    const targetText = completedRoute ? "Route clear" : "No bridge target";
    if (hudCalibrationValue.textContent !== valueText) hudCalibrationValue.textContent = valueText;
    if (hudCalibrationTarget.textContent !== targetText) hudCalibrationTarget.textContent = targetText;
    const progressValue = completedRoute ? 100 : 0;
    if (hudCalibrationProgress.value !== progressValue) hudCalibrationProgress.value = progressValue;
    if (hudCalibrationProgress.textContent !== valueText) hudCalibrationProgress.textContent = valueText;
    updateHudAttribute(hudCalibrationProgress, "aria-label", completedRoute ? "Bridge route complete" : "No bridge target");
  }

  if (activeBridge) {
    const state = getBridgeState(level, activeBridge);
    const statusText = state.stable
      ? "STABLE"
      : state.surgeActive || state.pressureHigh
        ? "SPIKE"
        : state.connected
          ? "CALIBRATE"
          : "UNPAIRED";
    const stateValue = state.stable
      ? "stable"
      : state.surgeActive || state.pressureHigh
        ? "warning"
        : "unstable";
    const bridgeName = activeBridge.name || `Bridge ${bridgeTargets.indexOf(activeBridge) + 1}`;
    const targetText = `${bridgeName} · ${(activeBridge.calibrationSteps * 0.01).toFixed(2)} mm`;
    if (hudBridgeValue.textContent !== statusText) hudBridgeValue.textContent = statusText;
    if (hudBridgeTarget.textContent !== targetText) hudBridgeTarget.textContent = targetText;
    updateHudAttribute(hudBridge, "data-state", stateValue);
  } else {
    const statusText = bridgeTargets.length > 0 ? "CLEARED" : "N/A";
    const targetText = bridgeTargets.length > 0 ? "No bridge ahead" : "No bridge on this level";
    if (hudBridgeValue.textContent !== statusText) hudBridgeValue.textContent = statusText;
    if (hudBridgeTarget.textContent !== targetText) hudBridgeTarget.textContent = targetText;
    updateHudAttribute(hudBridge, "data-state", bridgeTargets.length > 0 ? "stable" : "inactive");
  }

  const marbleStatus = gameOver
    ? "GAME OVER"
    : gameFinished
      ? "COMPLETE"
      : !marble.onGround
        ? "AIRBORNE"
        : Math.abs(marble.velocityX) > 0.12
          ? "ROLLING"
          : "RESTING";
  const marbleState = gameOver
    ? "unstable"
    : gameFinished
      ? "complete"
      : !marble.onGround
        ? "airborne"
        : Math.abs(marble.velocityX) > 0.12
          ? "moving"
          : "resting";
  if (hudMarbleValue.textContent !== marbleStatus) hudMarbleValue.textContent = marbleStatus;
  updateHudAttribute(hudMarble, "data-state", marbleState);

  const polarityState = getPolarityState();
  const polarityA = polarityBlocks[0].polarity > 0 ? "+" : "−";
  const polarityB = polarityBlocks[1].polarity > 0 ? "+" : "−";
  if (hudPolarityA.textContent !== polarityA) hudPolarityA.textContent = polarityA;
  if (hudPolarityB.textContent !== polarityB) hudPolarityB.textContent = polarityB;
  updateHudAttribute(hudPolarityA, "class", `hud-polarity-sign ${polarityBlocks[0].polarity > 0 ? "is-positive" : "is-negative"}`);
  updateHudAttribute(hudPolarityB, "class", `hud-polarity-sign ${polarityBlocks[1].polarity > 0 ? "is-positive" : "is-negative"}`);
  const polarityStatus = polarityState.connected ? "LINKED" : polarityState.repelling ? "REPELLING" : "UNPAIRED";
  if (hudPolarityStatus.textContent !== polarityStatus) hudPolarityStatus.textContent = polarityStatus;
  updateHudAttribute(hudPolarity, "data-state", polarityState.connected ? "connected" : polarityState.repelling ? "repelling" : "unpaired");
}

function updateDialReadout() {
  const dialPosition = dialSteps % 25;
  const revolutions = Math.floor(dialSteps / 25);
  dialPositionText.textContent = `${String(dialPosition).padStart(2, "0")} / 25`;
  dialRevolutionsText.textContent = `${revolutions} full ${revolutions === 1 ? "turn" : "turns"}`;
  calibrationValueText.textContent = `${(dialSteps * 0.01).toFixed(2)} mm`;
}

function changeDial(stepChange) {
  const pressureState = getTurbinePressureState();
  if (levels[currentLevelIndex].pressure && !pressureState.adjustmentOpen) return;

  const nextPosition = Math.max(0, Math.min(250, dialSteps + stepChange));
  if (nextPosition === dialSteps) return;

  dialSteps = nextPosition;
  if (levels[currentLevelIndex].tutorial) tutorialDialMoved = true;
  updateDialReadout();
  updateBridgeStatus();
  updateTutorial();
  playTone(720 + (dialSteps % 25) * 14, 0.028, "square", 0.28);
  if (reducedMotionPreference.matches) {
    dialVisualSteps = dialSteps;
    drawMicrometer();
  } else if (!dialAnimationFrame) {
    dialAnimationFrame = window.requestAnimationFrame(animateDial);
  }
}

function animateDial() {
  if (reducedMotionPreference.matches) {
    dialVisualSteps = dialSteps;
    dialAnimationFrame = 0;
    drawMicrometer();
    return;
  }

  const difference = dialSteps - dialVisualSteps;
  if (Math.abs(difference) < 0.01) {
    dialVisualSteps = dialSteps;
    dialAnimationFrame = 0;
    drawMicrometer();
    return;
  }

  dialVisualSteps += difference * 0.22;
  drawMicrometer();
  dialAnimationFrame = window.requestAnimationFrame(animateDial);
}

function drawMicrometer() {
  if (gameScreen.classList.contains("is-hidden")) return;
  const bounds = micrometerCanvas.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) return;

  const pixelRatio = window.devicePixelRatio || 1;
  const width = bounds.width;
  const height = bounds.height;
  const pixelWidth = Math.round(width * pixelRatio);
  const pixelHeight = Math.round(height * pixelRatio);
  if (micrometerCanvas.width !== pixelWidth || micrometerCanvas.height !== pixelHeight) {
    micrometerCanvas.width = pixelWidth;
    micrometerCanvas.height = pixelHeight;
  }
  micrometerContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  micrometerContext.clearRect(0, 0, width, height);

  const centerY = height * 0.5;
  const dialX = width * 0.79;
  const radius = Math.min(height * 0.33, width * 0.135);
  const screwTravel = Math.min(width * 0.09, height * 0.18) * (dialVisualSteps / 250);
  const spindleX = width * 0.39 - screwTravel;

  micrometerContext.fillStyle = "rgb(5 15 21 / 48%)";
  micrometerContext.beginPath();
  micrometerContext.roundRect(2, 2, width - 4, height - 4, 9);
  micrometerContext.fill();

  micrometerContext.beginPath();
  micrometerContext.moveTo(width * 0.16, height * 0.31);
  micrometerContext.lineTo(width * 0.16, height * 0.68);
  micrometerContext.quadraticCurveTo(width * 0.16, height * 0.83, width * 0.31, height * 0.83);
  micrometerContext.lineTo(width * 0.48, height * 0.83);
  micrometerContext.lineWidth = height * 0.12;
  micrometerContext.lineCap = "round";
  micrometerContext.strokeStyle = "#263b46";
  micrometerContext.stroke();
  micrometerContext.lineWidth = height * 0.075;
  micrometerContext.strokeStyle = "#72858b";
  micrometerContext.stroke();
  micrometerContext.lineCap = "butt";

  const beamGradient = micrometerContext.createLinearGradient(0, centerY - 7, 0, centerY + 7);
  beamGradient.addColorStop(0, "#c2cdcc");
  beamGradient.addColorStop(0.45, "#647880");
  beamGradient.addColorStop(1, "#263944");
  micrometerContext.fillStyle = beamGradient;
  micrometerContext.fillRect(width * 0.2, centerY - height * 0.075, dialX - width * 0.2, height * 0.15);
  micrometerContext.fillStyle = "#d1d9d5";
  micrometerContext.fillRect(width * 0.2, centerY - height * 0.075, dialX - width * 0.2, 2);

  micrometerContext.fillStyle = "#abb7b8";
  micrometerContext.fillRect(width * 0.22, centerY - height * 0.16, width * 0.045, height * 0.32);
  micrometerContext.fillStyle = "#263b45";
  micrometerContext.fillRect(width * 0.25, centerY - height * 0.1, width * 0.025, height * 0.2);

  const spindleGradient = micrometerContext.createLinearGradient(0, centerY - 5, 0, centerY + 5);
  spindleGradient.addColorStop(0, "#e0e5df");
  spindleGradient.addColorStop(0.5, "#84979b");
  spindleGradient.addColorStop(1, "#384d58");
  micrometerContext.fillStyle = spindleGradient;
  micrometerContext.fillRect(spindleX, centerY - height * 0.052, dialX - radius * 0.68 - spindleX, height * 0.104);
  micrometerContext.fillStyle = "#e3ece8";
  micrometerContext.fillRect(spindleX, centerY - height * 0.09, Math.max(2, width * 0.012), height * 0.18);

  const sleeveX = width * 0.54;
  micrometerContext.strokeStyle = "rgb(15 31 39 / 80%)";
  micrometerContext.lineWidth = 1;
  for (let mark = 0; mark < 7; mark += 1) {
    const markX = sleeveX + mark * width * 0.014;
    micrometerContext.beginPath();
    micrometerContext.moveTo(markX, centerY - height * 0.065);
    micrometerContext.lineTo(markX, centerY - (mark % 2 === 0 ? height * 0.02 : height * 0.035));
    micrometerContext.stroke();
  }

  const thimbleGradient = micrometerContext.createLinearGradient(0, centerY - height * 0.18, 0, centerY + height * 0.18);
  thimbleGradient.addColorStop(0, "#c0ccca");
  thimbleGradient.addColorStop(0.25, "#596f78");
  thimbleGradient.addColorStop(0.76, "#334952");
  thimbleGradient.addColorStop(1, "#9aa9aa");
  micrometerContext.fillStyle = thimbleGradient;
  micrometerContext.beginPath();
  micrometerContext.roundRect(dialX - radius * 0.78, centerY - height * 0.16, radius * 0.62, height * 0.32, 5);
  micrometerContext.fill();
  micrometerContext.strokeStyle = "#cad4d1";
  micrometerContext.stroke();

  drawMicrometerDial(dialX, centerY, radius, dialVisualSteps);

  micrometerContext.fillStyle = "#87989c";
  micrometerContext.beginPath();
  micrometerContext.roundRect(width * 0.95, centerY - height * 0.12, width * 0.035, height * 0.24, 4);
  micrometerContext.fill();
  micrometerContext.strokeStyle = "#c2cfcc";
  micrometerContext.stroke();
}

function drawMicrometerDial(x, y, radius, position) {
  micrometerContext.save();
  micrometerContext.shadowColor = "#48d9cb";
  micrometerContext.shadowBlur = radius * 0.55;
  micrometerContext.beginPath();
  micrometerContext.arc(x, y, radius, 0, Math.PI * 2);
  const faceGradient = micrometerContext.createRadialGradient(x - radius * 0.3, y - radius * 0.35, 1, x, y, radius);
  faceGradient.addColorStop(0, "#536e76");
  faceGradient.addColorStop(0.72, "#263e48");
  faceGradient.addColorStop(1, "#142630");
  micrometerContext.fillStyle = faceGradient;
  micrometerContext.fill();
  micrometerContext.shadowBlur = 0;
  micrometerContext.strokeStyle = "#a9bbb9";
  micrometerContext.lineWidth = Math.max(2, radius * 0.11);
  micrometerContext.stroke();

  micrometerContext.save();
  micrometerContext.translate(x, y);
  micrometerContext.rotate(position * Math.PI * 2 / 25);
  for (let tick = 0; tick < 25; tick += 1) {
    const angle = -Math.PI / 2 + tick * Math.PI * 2 / 25;
    const major = tick % 5 === 0;
    const outerRadius = radius * 0.82;
    const innerRadius = radius * (major ? 0.58 : 0.68);
    micrometerContext.beginPath();
    micrometerContext.moveTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius);
    micrometerContext.lineTo(Math.cos(angle) * outerRadius, Math.sin(angle) * outerRadius);
    micrometerContext.strokeStyle = major ? "#d9e7e1" : "#91aaa9";
    micrometerContext.lineWidth = major ? 1.8 : 1;
    micrometerContext.stroke();

    if (major) {
      const labelRadius = radius * 0.43;
      micrometerContext.fillStyle = "#e1ece5";
      micrometerContext.font = `700 ${Math.max(7, radius * 0.17)}px system-ui, sans-serif`;
      micrometerContext.textAlign = "center";
      micrometerContext.textBaseline = "middle";
      micrometerContext.fillText(String((25 - tick) % 25).padStart(2, "0"), Math.cos(angle) * labelRadius, Math.sin(angle) * labelRadius);
    }
  }
  micrometerContext.restore();

  micrometerContext.beginPath();
  micrometerContext.moveTo(x, y);
  micrometerContext.lineTo(x, y - radius * 0.72);
  micrometerContext.strokeStyle = "#5ce8d2";
  micrometerContext.lineWidth = Math.max(1.5, radius * 0.055);
  micrometerContext.stroke();

  micrometerContext.beginPath();
  micrometerContext.moveTo(x, y - radius * 1.02);
  micrometerContext.lineTo(x - radius * 0.11, y - radius * 0.82);
  micrometerContext.lineTo(x + radius * 0.11, y - radius * 0.82);
  micrometerContext.closePath();
  micrometerContext.fillStyle = "#64ead4";
  micrometerContext.fill();

  micrometerContext.beginPath();
  micrometerContext.arc(x, y, radius * 0.16, 0, Math.PI * 2);
  micrometerContext.fillStyle = "#b9fff0";
  micrometerContext.fill();
  micrometerContext.restore();
}

function getPolarityState() {
  const distance = Math.abs(polarityBlocks[0].position - polarityBlocks[1].position);
  const close = distance <= 0.23;
  const opposite = polarityBlocks[0].polarity !== polarityBlocks[1].polarity;
  return {
    connected: close && opposite,
    repelling: close && !opposite,
    samePolarity: !opposite,
  };
}

function getBridgeTargets(level = levels[currentLevelIndex]) {
  return level.bridges || (level.bridge ? [level.bridge] : []);
}

function getCurrentLane(level) {
  if (!level.finalChallenge) return null;
  const marbleSurfaceY = marble.y + marble.radius;
  return level.lanes.reduce((closest, lane) => (
    Math.abs(lane.surfaceY - marbleSurfaceY) < Math.abs(closest.surfaceY - marbleSurfaceY)
      ? lane
      : closest
  ));
}

function getRouteBridgeTargets(level, targets = getBridgeTargets(level)) {
  const currentLane = getCurrentLane(level);
  return currentLane ? targets.filter((bridge) => bridge.lane === currentLane.route) : targets;
}

function getNextBridgeTarget(level = levels[currentLevelIndex]) {
  return getRouteBridgeTargets(level)
    .find((bridge) => marble.x < bridge.x2 + marble.radius) || null;
}

function getBackspinState(level = levels[currentLevelIndex]) {
  const backspin = level.backspin;
  if (!backspin) return { active: false, warning: false, secondsUntil: Infinity };

  const timeSinceFirstSpike = elapsedGameTime - backspin.firstDelay;
  if (timeSinceFirstSpike < 0) {
    const secondsUntil = -timeSinceFirstSpike;
    return {
      active: false,
      warning: secondsUntil <= backspin.warningDuration,
      secondsUntil,
    };
  }

  const phase = timeSinceFirstSpike % backspin.period;
  if (phase < backspin.duration) {
    return { active: true, warning: false, secondsUntil: 0 };
  }

  const secondsUntil = backspin.period - phase;
  return {
    active: false,
    warning: secondsUntil <= backspin.warningDuration,
    secondsUntil,
  };
}

function getTurbinePressureState(level = levels[currentLevelIndex]) {
  const pressure = level.pressure;
  if (!pressure) {
    return { high: false, warning: false, adjustmentOpen: false, secondsUntilHigh: Infinity };
  }

  const timeUntilFirstHigh = pressure.firstHigh - elapsedGameTime;
  if (timeUntilFirstHigh > 0) {
    const warning = timeUntilFirstHigh <= pressure.warningDuration;
    return {
      high: false,
      warning,
      adjustmentOpen: !warning,
      secondsUntilHigh: timeUntilFirstHigh,
    };
  }

  const phase = (elapsedGameTime - pressure.firstHigh) % pressure.period;
  if (phase < pressure.highDuration) {
    return { high: true, warning: false, adjustmentOpen: false, secondsUntilHigh: 0 };
  }

  const secondsUntilHigh = pressure.period - phase;
  const warning = secondsUntilHigh <= pressure.warningDuration;
  return {
    high: false,
    warning,
    adjustmentOpen: !warning,
    secondsUntilHigh,
  };
}

function getBridgeState(level = levels[currentLevelIndex], bridge) {
  const targets = getBridgeTargets(level);
  if (bridge) {
    const connected = getPolarityState().connected;
    const calibrated = dialSteps === bridge.calibrationSteps;
    const surgeActive = getBackspinState(level).active;
    const pressureHigh = getTurbinePressureState(level).high;
    return {
      available: true,
      stable: connected && calibrated && !surgeActive && !pressureHigh,
      connected,
      calibrated,
      surgeActive,
      pressureHigh,
    };
  }
  if (targets.length === 0) {
    return { available: false, stable: false, connected: false, calibrated: false, bridges: [] };
  }

  const bridges = targets.map((target) => getBridgeState(level, target));
  return {
    available: true,
    stable: bridges.every((state) => state.stable),
    connected: bridges.every((state) => state.connected),
    calibrated: bridges.every((state) => state.calibrated),
    bridges,
  };
}

function updateBridgeActivationAudio(level, targets) {
  targets.forEach((bridge, index) => {
    const bridgeKey = `${currentLevelIndex}:${bridge.name || index}`;
    const stable = getBridgeState(level, bridge).stable;
    const wasStable = bridgeAudioStates.get(bridgeKey) === true;
    if (stable && !wasStable) playBridgeActivationSound();
    bridgeAudioStates.set(bridgeKey, stable);
  });
}

function updateBridgeStatus() {
  const level = levels[currentLevelIndex];
  const targets = getBridgeTargets(level);
  updateBridgeActivationAudio(level, targets);
  const repelling = getPolarityState().repelling;
  if (repelling && !repellingMistakeActive) recordMistake();
  repellingMistakeActive = repelling;
  awardCorrectPolarity();
  awardAccurateCalibration(level);
  const pressureState = getTurbinePressureState(level);
  let statusText;
  let statusType;
  if (!level.pressure) {
    pressureStatus.classList.add("is-hidden");
  } else {
    pressureStatus.classList.remove("is-hidden");
    const pressureText = pressureState.high
      ? "HIGH PRESSURE · DIAL LOCKED"
      : pressureState.warning
        ? `PRESSURE RISING · LOCK IN ${Math.max(1, Math.ceil(pressureState.secondsUntilHigh))}s`
        : `LOW PRESSURE · DIAL OPEN · SURGE IN ${Math.ceil(pressureState.secondsUntilHigh)}s`;
    if (pressureStatus.textContent !== pressureText) pressureStatus.textContent = pressureText;
    pressureStatus.dataset.state = pressureState.high ? "high" : pressureState.warning ? "warning" : "low";
  }
  if (targets.length === 0) {
    bridgeTarget.textContent = "—";
    statusText = "No bridge relay on this level.";
    statusType = "inactive";
  } else {
    const states = targets.map((bridge) => getBridgeState(level, bridge));
    const backspinState = getBackspinState(level);
    bridgeTarget.textContent = targets
      .map((bridge, index) => `${bridge.name || `Bridge ${index + 1}`} ${(bridge.calibrationSteps * 0.01).toFixed(2)} mm`)
      .join(" · ");

    if (backspinState.active) {
      statusText = "Backspin spike! The bridge is unstable—stay on solid ground.";
      statusType = "danger";
    } else if (backspinState.warning) {
      const seconds = Math.max(1, Math.ceil(backspinState.secondsUntil));
      statusText = `Turbine warning: backspin in ${seconds}s. Clear the bridge or wait for calm.`;
      statusType = "warning";
    } else if (pressureState.high) {
      statusText = "High turbine pressure! Bridges are unstable; wait for the micrometer window.";
      statusType = "danger";
    } else if (pressureState.warning) {
      statusText = `Pressure rising in ${Math.max(1, Math.ceil(pressureState.secondsUntilHigh))}s. Adjustments are paused; clear the bridge.`;
      statusType = "warning";
    } else if (targets.length === 1) {
      const state = states[0];
      const requiredValue = (targets[0].calibrationSteps * 0.01).toFixed(2);
      statusText = state.connected
        ? state.calibrated
          ? "Bridge stable — the marble can cross."
          : `Poles paired; set the micrometer to ${requiredValue} mm.`
        : `Unstable — pair opposite poles and set ${requiredValue} mm.`;
      statusType = state.stable ? "stable" : "unstable";
    } else {
      const activeLane = getCurrentLane(level);
      const routeTargets = getRouteBridgeTargets(level, targets);
      const routeStates = routeTargets.map((bridge) => getBridgeState(level, bridge));
      const nextBridgeIndex = routeTargets.findIndex((bridge) => marble.x < bridge.x2 + marble.radius);
      if (nextBridgeIndex === -1) {
        statusText = activeLane
          ? `${activeLane.name.toLowerCase()} cleared — merge at the flywheel.`
          : "Both bridge spans crossed — continue to the flywheel.";
        statusType = "stable";
      } else if (!routeStates[nextBridgeIndex].connected) {
        const nextBridge = routeTargets[nextBridgeIndex];
        const requiredValue = (nextBridge.calibrationSteps * 0.01).toFixed(2);
        statusText = level.finalChallenge
          ? `${nextBridge.name}: pair opposite poles and set ${requiredValue} mm.`
          : "Pair opposite poles to activate the bridge relays.";
        statusType = "unstable";
      } else {
        const nextBridge = routeTargets[nextBridgeIndex];
        const nextState = routeStates[nextBridgeIndex];
        const requiredValue = (nextBridge.calibrationSteps * 0.01).toFixed(2);
        statusText = nextState.stable
          ? `${nextBridge.name} stable — time your crossing with the moving machinery.`
          : `${nextBridge.name}: set the micrometer to ${requiredValue} mm.`;
        statusType = nextState.stable ? "stable" : routeStates.some((state) => state.stable) ? "connected" : "unstable";
      }
    }
  }
  bridgeRelay.dataset.state = statusType;
  if (bridgeStatus.textContent !== statusText) bridgeStatus.textContent = statusText;
  bridgeStatus.dataset.state = statusType;
}

function updateTutorial() {
  const level = levels[currentLevelIndex];
  if (!level.tutorial) {
    tutorialCard.classList.add("is-hidden");
    return;
  }

  tutorialCard.classList.remove("is-hidden");
  const previousStep = tutorialStepCount.textContent;
  const bridgeState = getBridgeState(level);
  const crossedBridge = bridgeState.stable && marble.x >= level.bridge.x2 + marble.radius;
  let step;
  if (gameOver) {
    step = {
      count: "GAME OVER",
      title: "Out of lives",
      instruction: "The marble fell into the channel too many times. Retry the level to make another attempt.",
      hint: "You start each attempt with three lives.",
      message: "No lives remain. Retry or return to the main menu.",
    };
  } else if (gameFinished) {
    step = {
      count: "COMPLETE",
      title: "Tutorial complete!",
      instruction: "You matched the poles, calibrated the micrometer, and reached the flywheel. Great work.",
      hint: "You can replay Bridge Basics any time from level selection.",
      message: "Tutorial complete—flywheel powered!",
    };
  } else if (crossedBridge) {
    step = {
      count: "STEP 5 / 5",
      title: "Reach the destination",
      instruction: "The marble is safely across. Keep rolling along the platform to the glowing flywheel.",
      hint: "Ease off the movement key or hold ↓ to slow down near the goal.",
      message: "You are safely across. Continue to the glowing flywheel.",
    };
  } else if (bridgeState.stable) {
    step = {
      count: "STEP 4 / 5",
      title: "Cross the stable bridge",
      instruction: "The cyan span is solid. Roll with → or D across the narrow bridge, then continue toward the flywheel.",
      hint: "If the bridge becomes unstable, stop and check the polarity link and 1.25 mm reading.",
      message: "Bridge secure. Roll across at your own pace.",
    };
  } else if (bridgeState.connected) {
    step = {
      count: "STEP 3 / 5",
      title: "Calibrate the bridge",
      instruction: "Keep the opposite-pole link active and set the dial to exactly 1.25 mm. The screw-thimble moves as you turn it.",
      hint: "Each small tick is 0.01 mm. Use Shift with an arrow key for five ticks at a time; jumping unlocks when the bridge is stable.",
      message: "Nice pairing. Turn the micrometer to exactly 1.25 mm.",
    };
  } else if (tutorialDialMoved) {
    step = {
      count: "STEP 2 / 5",
      title: "Pair opposite poles",
      instruction: "Select a block, then drag it close to the other. The blue + and red − should form a glowing magnetic link.",
      hint: "Same poles repel. Select Block A or B, then use the rail, or reverse a selected pole. Jumping unlocks when the bridge is stable.",
      message: "Good first turn. Now bring the opposite-polarity blocks together.",
    };
  } else {
    step = {
      count: "STEP 1 / 5",
      title: "Explore the micrometer",
      instruction: "Turn the round dial by dragging it or focusing it and pressing ←/→ or A/D. Watch the screw-thimble slide.",
      hint: "Each dial division changes the reading by 0.01 mm. Try a small turn; jumping unlocks once the bridge is stable.",
      message: "Take your time—start by turning the micrometer dial.",
    };
  }

  if (previousStep !== step.count) gameMessage.textContent = step.message;
  if (tutorialStepCount.textContent !== step.count) tutorialStepCount.textContent = step.count;
  if (tutorialTitle.textContent !== step.title) tutorialTitle.textContent = step.title;
  if (tutorialInstruction.textContent !== step.instruction) tutorialInstruction.textContent = step.instruction;
  if (tutorialHint.textContent !== step.hint) tutorialHint.textContent = step.hint;
}

function renderPolarityScene() {
  if (gameScreen.classList.contains("is-hidden")) return;
  if (polarityAnimationFrame) window.cancelAnimationFrame(polarityAnimationFrame);
  polarityAnimationFrame = 0;
  const state = drawPolarityScene();
  if ((!reducedMotionPreference.matches && state.connected) || hasPolarityMovement()) {
    polarityAnimationFrame = window.requestAnimationFrame(animatePolarityScene);
  }
}

function hasPolarityMovement() {
  return polarityBlocks.some((block) => Math.abs(block.position - block.visualPosition) > 0.001);
}

function animatePolarityScene() {
  polarityAnimationFrame = 0;
  if (gameScreen.classList.contains("is-hidden")) return;
  const state = drawPolarityScene();
  if ((!reducedMotionPreference.matches && state.connected) || hasPolarityMovement()) {
    polarityAnimationFrame = window.requestAnimationFrame(animatePolarityScene);
  }
}

function drawPolarityScene() {
  const bounds = polarityCanvas.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) return { connected: false };

  const pixelRatio = window.devicePixelRatio || 1;
  const width = bounds.width;
  const height = bounds.height;
  const pixelWidth = Math.round(width * pixelRatio);
  const pixelHeight = Math.round(height * pixelRatio);
  if (polarityCanvas.width !== pixelWidth || polarityCanvas.height !== pixelHeight) {
    polarityCanvas.width = pixelWidth;
    polarityCanvas.height = pixelHeight;
  }
  polarityContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  polarityContext.clearRect(0, 0, width, height);

  const trackX = width * 0.1;
  const trackWidth = width * 0.8;
  const railY = height * 0.73;
  const blockY = height * 0.4;
  const blockRadius = Math.min(height * 0.18, width * 0.075);
  polarityBlocks.forEach((block) => {
    const difference = block.position - block.visualPosition;
    block.visualPosition = reducedMotionPreference.matches || Math.abs(difference) < 0.001
      ? block.position
      : block.visualPosition + difference * 0.24;
  });
  const blockX = polarityBlocks.map((block) => trackX + block.visualPosition * trackWidth);
  const state = getPolarityState();

  polarityContext.fillStyle = "rgb(5 15 21 / 48%)";
  polarityContext.beginPath();
  polarityContext.roundRect(2, 2, width - 4, height - 4, 8);
  polarityContext.fill();

  const railGradient = polarityContext.createLinearGradient(0, railY - 5, 0, railY + 6);
  railGradient.addColorStop(0, "#c1cecb");
  railGradient.addColorStop(0.35, "#596d76");
  railGradient.addColorStop(1, "#263944");
  polarityContext.fillStyle = railGradient;
  polarityContext.beginPath();
  polarityContext.roundRect(trackX, railY - 4, trackWidth, 9, 4);
  polarityContext.fill();

  polarityContext.strokeStyle = "rgb(175 195 196 / 34%)";
  polarityContext.lineWidth = 1;
  for (let mark = 0; mark <= 10; mark += 1) {
    const markX = trackX + trackWidth * mark / 10;
    polarityContext.beginPath();
    polarityContext.moveTo(markX, railY + 7);
    polarityContext.lineTo(markX, railY + (mark % 5 === 0 ? 13 : 10));
    polarityContext.stroke();
  }

  if (state.connected) {
    const pulse = reducedMotionPreference.matches
      ? 0.82
      : 0.65 + Math.sin(performance.now() / 120) * 0.25;
    const startX = blockX[0] + blockRadius * 0.88;
    const endX = blockX[1] - blockRadius * 0.88;
    polarityContext.save();
    polarityContext.globalAlpha = pulse;
    polarityContext.shadowColor = "#48f2db";
    polarityContext.shadowBlur = 14;
    polarityContext.beginPath();
    polarityContext.moveTo(startX, blockY);
    polarityContext.quadraticCurveTo((startX + endX) / 2, blockY - 15, endX, blockY);
    const linkGradient = polarityContext.createLinearGradient(startX, blockY, endX, blockY);
    linkGradient.addColorStop(0, "#59a9ff");
    linkGradient.addColorStop(0.5, "#a9fff0");
    linkGradient.addColorStop(1, "#ff6864");
    polarityContext.strokeStyle = linkGradient;
    polarityContext.lineWidth = 3;
    polarityContext.stroke();
    polarityContext.restore();
  } else if (state.repelling) {
    polarityContext.fillStyle = "#ff7771";
    polarityContext.font = `800 ${Math.max(14, blockRadius * 0.9)}px system-ui, sans-serif`;
    polarityContext.textAlign = "center";
    polarityContext.textBaseline = "middle";
    polarityContext.shadowColor = "#f34f55";
    polarityContext.shadowBlur = 8;
    polarityContext.fillText("×", (blockX[0] + blockX[1]) / 2, blockY - blockRadius - 4);
    polarityContext.shadowBlur = 0;
  }

  polarityBlocks.forEach((block, index) => {
    const x = blockX[index];
    const color = block.polarity > 0 ? "#4399ff" : "#f05c58";
    const edgeColor = block.polarity > 0 ? "#a5d7ff" : "#ffc0ad";
    const blockWidth = blockRadius * 1.65;
    const blockHeight = blockRadius * 1.55;

    polarityContext.strokeStyle = "#536a73";
    polarityContext.lineWidth = Math.max(2, blockRadius * 0.18);
    polarityContext.beginPath();
    polarityContext.moveTo(x, blockY + blockHeight * 0.45);
    polarityContext.lineTo(x, railY - 3);
    polarityContext.stroke();

    polarityContext.shadowColor = color;
    polarityContext.shadowBlur = index === selectedPolarityBlock ? 12 : 5;
    const blockGradient = polarityContext.createLinearGradient(x - blockWidth / 2, blockY - blockHeight / 2, x + blockWidth / 2, blockY + blockHeight / 2);
    blockGradient.addColorStop(0, edgeColor);
    blockGradient.addColorStop(0.22, color);
    blockGradient.addColorStop(1, block.polarity > 0 ? "#194d8b" : "#8c302f");
    polarityContext.fillStyle = blockGradient;
    polarityContext.beginPath();
    polarityContext.roundRect(x - blockWidth / 2, blockY - blockHeight / 2, blockWidth, blockHeight, 5);
    polarityContext.fill();
    polarityContext.shadowBlur = 0;
    polarityContext.strokeStyle = index === selectedPolarityBlock ? "#eaffff" : edgeColor;
    polarityContext.lineWidth = index === selectedPolarityBlock ? 2 : 1;
    polarityContext.stroke();

    polarityContext.fillStyle = "#ffffff";
    polarityContext.font = `850 ${Math.max(15, blockRadius * 0.95)}px system-ui, sans-serif`;
    polarityContext.textAlign = "center";
    polarityContext.textBaseline = "middle";
    polarityContext.fillText(block.polarity > 0 ? "+" : "−", x, blockY);
    polarityContext.fillStyle = "#a9bbc0";
    polarityContext.font = `700 ${Math.max(7, blockRadius * 0.34)}px system-ui, sans-serif`;
    polarityContext.fillText(index === 0 ? "A" : "B", x, blockY + blockHeight * 0.5 + 6);
  });

  let statusText;
  let statusType = "idle";
  if (state.connected) {
    statusText = "Opposite poles paired — magnetic link active.";
    statusType = "connected";
  } else if (state.repelling) {
    statusText = "Like poles repel — no stable connection.";
    statusType = "repel";
  } else if (state.samePolarity) {
    statusText = "Both blocks share a pole. Reverse one to attract.";
  } else {
    statusText = "Move opposite poles close together to make a magnetic link.";
  }
  if (polarityStatus.textContent !== statusText) polarityStatus.textContent = statusText;
  polarityStatus.dataset.state = statusType;
  return state;
}

function updatePolarityControls() {
  const buttons = [selectBlockAButton, selectBlockBButton];
  polarityBlocks.forEach((block, index) => {
    const button = buttons[index];
    const sign = button.querySelector(".polarity-sign");
    const label = block.polarity > 0 ? "positive" : "negative";
    sign.textContent = block.polarity > 0 ? "+" : "−";
    button.classList.toggle("is-positive", block.polarity > 0);
    button.classList.toggle("is-negative", block.polarity < 0);
    button.setAttribute("aria-label", `Select ${block.name}, ${label} polarity`);
    button.setAttribute("aria-pressed", String(index === selectedPolarityBlock));
  });
}

function selectPolarityBlock(index, focusCanvas) {
  const changedSelection = selectedPolarityBlock !== index;
  selectedPolarityBlock = index;
  updatePolarityControls();
  if (focusCanvas) polarityCanvas.focus({ preventScroll: true });
  renderPolarityScene();
  if (changedSelection) playControlSound(420);
}

function movePolarityBlock(index, position) {
  const wasConnected = getPolarityState().connected;
  const otherIndex = index === 0 ? 1 : 0;
  const minimumGap = 0.18;
  const minimumPosition = index === 0 ? 0.06 : polarityBlocks[otherIndex].position + minimumGap;
  const maximumPosition = index === 0 ? polarityBlocks[otherIndex].position - minimumGap : 0.94;
  polarityBlocks[index].position = Math.max(minimumPosition, Math.min(maximumPosition, position));
  selectedPolarityBlock = index;
  updatePolarityControls();
  updateBridgeStatus();
  updateTutorial();
  renderPolarityScene();
  playPolarityTransition(wasConnected);
}

function reverseSelectedPolarity() {
  const wasConnected = getPolarityState().connected;
  polarityBlocks[selectedPolarityBlock].polarity *= -1;
  updatePolarityControls();
  updateBridgeStatus();
  updateTutorial();
  renderPolarityScene();
  if (!playPolarityTransition(wasConnected)) playControlSound(260);
}

function polarityPositionFromPointer(event) {
  const bounds = polarityCanvas.getBoundingClientRect();
  const trackStart = bounds.left + bounds.width * 0.1;
  const trackWidth = bounds.width * 0.8;
  return Math.max(0.06, Math.min(0.94, (event.clientX - trackStart) / trackWidth));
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
    environmentLayer = null;
  }
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.clearRect(0, 0, width, height);

  if (!environmentLayer) {
    environmentLayer = document.createElement("canvas");
    environmentLayer.width = pixelWidth;
    environmentLayer.height = pixelHeight;
    const environmentContext = environmentLayer.getContext("2d");
    environmentContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawEnvironment(environmentContext, width, height);
  }
  context.drawImage(environmentLayer, 0, 0, width, height);
  drawAmbientLighting(context, width, height, elapsedGameTime);
  drawWaterChannel(context, 0, height * 0.27, width, height * 0.12, elapsedGameTime);
  drawWaterChannel(context, 0, height * 0.78, width, height * 0.15, elapsedGameTime + 1.4);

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

  if (level.turbine) {
    const backspinState = getBackspinState(level);
    const pressureState = getTurbinePressureState(level);
    const rotationDirection = backspinState.active
      ? -1.6
      : pressureState.high
        ? 1.9
        : pressureState.warning
          ? 1.35
          : 1;
    drawTurbine(
      left + level.turbine.x * unit,
      top + level.turbine.y * unit,
      level.turbine.radius * unit,
      !backspinState.active && !pressureState.high,
      elapsedGameTime * level.turbine.speed * rotationDirection,
    );
  }

  for (const platform of level.platforms) drawPlatform(platform);
  for (const bridge of getBridgeTargets(level)) {
    drawBridge(bridge, getBridgeState(level, bridge).stable);
  }
  if (level.lanes) {
    context.save();
    context.fillStyle = "rgb(141 190 194 / 72%)";
    context.font = `750 ${Math.max(8, unit * 0.12)}px system-ui, sans-serif`;
    for (const lane of level.lanes) {
      context.fillText(lane.name, left + lane.x * unit, top + lane.y * unit);
    }
    context.restore();
  }
  for (const obstacle of level.obstacles) {
    if (obstacle.moving) drawObstacleMotionTrack(obstacle, level);
    drawObstacle(obstacle, level);
  }
  drawLevelWarning(level);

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
  if (level.finalChallenge && gameFinished) drawVictoryAnimation(level);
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

function drawBridge(bridge, stable) {
  const { left, top, unit } = boardLayout;
  const x1 = left + bridge.x1 * unit;
  const y1 = top + bridge.y1 * unit;
  const x2 = left + bridge.x2 * unit;
  const y2 = top + bridge.y2 * unit;

  context.save();
  if (!stable) {
    const flicker = 0.35 + (Math.sin(performance.now() / 95) + 1) * 0.18;
    context.globalAlpha = flicker;
    context.setLineDash([unit * 0.12, unit * 0.1]);
    context.strokeStyle = "#ffb46b";
    context.lineWidth = Math.max(2, unit * 0.045);
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
    context.setLineDash([]);

    const sparkX = x1 + (x2 - x1) * (0.42 + Math.sin(performance.now() / 180) * 0.08);
    const sparkY = y1 + (y2 - y1) * ((sparkX - x1) / (x2 - x1));
    context.shadowColor = "#ff9564";
    context.shadowBlur = unit * 0.22;
    context.fillStyle = "#ffe0a2";
    context.beginPath();
    context.arc(sparkX, sparkY, Math.max(2, unit * 0.045), 0, Math.PI * 2);
    context.fill();
    context.restore();
    return;
  }

  const lineX = x2 - x1;
  const lineY = y2 - y1;
  const length = Math.hypot(lineX, lineY);
  const downX = -lineY / length;
  const downY = lineX / length;
  const thickness = unit * 0.2;
  const pulse = reducedMotionPreference.matches
    ? 0.84
    : 0.84 + Math.sin(performance.now() / 150) * 0.12;
  context.globalAlpha = pulse;
  const bridgeGradient = context.createLinearGradient(x1, y1, x1, y1 + thickness);
  bridgeGradient.addColorStop(0, "#b8d5d3");
  bridgeGradient.addColorStop(0.18, "#55e6d4");
  bridgeGradient.addColorStop(1, "#1f6870");
  context.shadowColor = "#4ff5df";
  context.shadowBlur = unit * (0.16 + pulse * 0.1);
  context.beginPath();
  context.moveTo(x1, y1);
  context.lineTo(x2, y2);
  context.lineTo(x2 + downX * thickness, y2 + downY * thickness);
  context.lineTo(x1 + downX * thickness, y1 + downY * thickness);
  context.closePath();
  context.fillStyle = bridgeGradient;
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = "#c8fff3";
  context.lineWidth = Math.max(2, unit * 0.045);
  context.beginPath();
  context.moveTo(x1, y1);
  context.lineTo(x2, y2);
  context.stroke();

  for (let brace = 1; brace <= 3; brace += 1) {
    const progress = brace / 4;
    const braceX = x1 + lineX * progress;
    const braceY = y1 + lineY * progress;
    context.strokeStyle = "rgb(211 255 245 / 78%)";
    context.lineWidth = Math.max(1, unit * 0.025);
    context.beginPath();
    context.moveTo(braceX, braceY);
    context.lineTo(braceX + downX * thickness, braceY + downY * thickness);
    context.stroke();
  }
  context.restore();
}

function drawObstacle(obstacle, level) {
  const { left, top, unit } = boardLayout;
  const bounds = getObstacleBounds(obstacle, level);
  if (!bounds) return;
  const x = left + bounds.x * unit;
  const y = top + bounds.y * unit;
  const width = bounds.width * unit;
  const height = bounds.height * unit;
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

function drawObstacleMotionTrack(obstacle, level) {
  const { left, top, unit } = boardLayout;
  const surfaceY = getSurfaceY(level, obstacle.x + obstacle.width / 2);
  if (surfaceY === null) return;

  const range = obstacle.moving.range;
  const startX = left + (obstacle.x - range) * unit;
  const endX = left + (obstacle.x + obstacle.width + range) * unit;
  const trackY = top + (surfaceY + 0.14) * unit;
  context.save();
  context.setLineDash([unit * 0.08, unit * 0.07]);
  context.strokeStyle = "rgb(255 184 112 / 52%)";
  context.lineWidth = Math.max(1, unit * 0.025);
  context.beginPath();
  context.moveTo(startX, trackY);
  context.lineTo(endX, trackY);
  context.stroke();
  context.setLineDash([]);
  context.restore();
}

function drawLevelWarning(level) {
  const backspinState = getBackspinState(level);
  const pressureState = getTurbinePressureState(level);
  let warningText;
  let active;
  if (backspinState.active) {
    warningText = "BACKSPIN ACTIVE · BRIDGE UNSTABLE";
    active = true;
  } else if (backspinState.warning) {
    warningText = `BACKSPIN IN ${Math.max(1, Math.ceil(backspinState.secondsUntil))}s · CLEAR THE SPAN`;
    active = false;
  } else if (pressureState.high) {
    warningText = "HIGH PRESSURE · BRIDGES UNSTABLE";
    active = true;
  } else if (pressureState.warning) {
    warningText = `PRESSURE RISING IN ${Math.max(1, Math.ceil(pressureState.secondsUntilHigh))}s · DIAL LOCK`;
    active = false;
  } else {
    return;
  }

  const { left, top, unit } = boardLayout;
  const fontSize = Math.max(9, unit * 0.12);
  context.save();
  context.font = `800 ${fontSize}px system-ui, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  const labelWidth = Math.min(context.measureText(warningText).width + unit * 0.3, unit * 8.6);
  const labelHeight = fontSize * 1.8;
  const labelX = left + boardLayout.unit * level.width / 2 - labelWidth / 2;
  const labelY = top + unit * 0.18;
  roundedRect(labelX, labelY, labelWidth, labelHeight, 5);
  context.fillStyle = active ? "rgb(103 27 25 / 92%)" : "rgb(94 60 22 / 90%)";
  context.fill();
  context.strokeStyle = active ? "#ff8175" : "#ffd078";
  context.lineWidth = Math.max(1, unit * 0.02);
  context.stroke();
  context.fillStyle = active ? "#ffe0d8" : "#ffe5ad";
  context.fillText(warningText, labelX + labelWidth / 2, labelY + labelHeight / 2, labelWidth - unit * 0.16);
  context.restore();
}

function drawVictoryAnimation(level) {
  const { left, top, unit } = boardLayout;
  const boardWidth = unit * level.width;
  const boardHeight = unit * level.height;
  const elapsed = (performance.now() - victoryStartedAt) / 1000;
  const goalSurface = getSurfaceY(level, level.goal.x);
  const goalX = left + level.goal.x * unit;
  const goalY = top + (goalSurface - 0.4) * unit;

  context.save();
  for (let ring = 0; ring < 3; ring += 1) {
    const progress = (elapsed * 0.9 + ring / 3) % 1;
    context.globalAlpha = 1 - progress;
    context.strokeStyle = ring % 2 === 0 ? "#65f5d2" : "#ffd276";
    context.lineWidth = Math.max(2, unit * 0.035);
    context.beginPath();
    context.arc(goalX, goalY, unit * (0.45 + progress * 1.7), 0, Math.PI * 2);
    context.stroke();
  }

  for (let particle = 0; particle < 32; particle += 1) {
    const progress = (elapsed * 0.42 + particle / 32) % 1;
    const startX = (particle * 47 % 101) / 101;
    const x = left + (startX + Math.sin(elapsed * 2.4 + particle) * 0.025) * boardWidth;
    const y = top + progress * boardHeight;
    const size = Math.max(2, unit * (0.035 + (particle % 3) * 0.012));
    context.globalAlpha = 1 - progress * 0.45;
    context.fillStyle = particle % 2 === 0 ? "#62f0d2" : "#ffd276";
    context.save();
    context.translate(x, y);
    context.rotate(elapsed * 2 + particle);
    context.fillRect(-size / 2, -size / 2, size, size * 1.8);
    context.restore();
  }

  const bannerWidth = Math.min(boardWidth * 0.82, unit * 6.6);
  const bannerHeight = unit * 0.76;
  const bannerX = left + (boardWidth - bannerWidth) / 2;
  const bannerY = top + unit * 0.56;
  context.globalAlpha = Math.min(1, elapsed * 3);
  roundedRect(bannerX, bannerY, bannerWidth, bannerHeight, Math.max(5, unit * 0.08));
  context.fillStyle = "rgb(7 22 28 / 94%)";
  context.fill();
  context.strokeStyle = "#65f5d2";
  context.lineWidth = Math.max(2, unit * 0.035);
  context.stroke();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#eafff8";
  context.font = `900 ${Math.max(11, unit * 0.17)}px system-ui, sans-serif`;
  context.fillText("FINAL FLYWHEEL ONLINE", left + boardWidth / 2, bannerY + bannerHeight * 0.38, bannerWidth - unit * 0.22);
  context.fillStyle = "#8eead6";
  context.font = `750 ${Math.max(8, unit * 0.095)}px system-ui, sans-serif`;
  context.fillText("ALL FIVE CHALLENGES COMPLETE", left + boardWidth / 2, bannerY + bannerHeight * 0.72, bannerWidth - unit * 0.22);
  context.restore();
}

function getObstacleBounds(obstacle, level) {
  const moving = obstacle.moving;
  const angle = moving ? elapsedGameTime * moving.speed + moving.phase : 0;
  const x = obstacle.x + (moving ? Math.sin(angle) * moving.range : 0);
  const surfaceY = getSurfaceY(level, x + obstacle.width / 2);
  if (surfaceY === null) return null;

  return {
    x,
    y: surfaceY - obstacle.height,
    width: obstacle.width,
    height: obstacle.height,
    velocityX: moving ? Math.cos(angle) * moving.range * moving.speed : 0,
  };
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
  if (animationFrame || gameFinished || gameOver || gameScreen.classList.contains("is-hidden")) return;
  animationFrame = window.requestAnimationFrame(updatePhysicsFrame);
}

function updatePhysicsFrame(timestamp) {
  animationFrame = 0;
  if (gameScreen.classList.contains("is-hidden")
    || document.hidden
    || gameOver
    || (gameFinished && !levels[currentLevelIndex].finalChallenge)) return;

  const deltaTime = previousFrameTime
    ? Math.min((timestamp - previousFrameTime) / 1000, 1 / 30)
    : 0;
  previousFrameTime = timestamp;
  if (deltaTime > 0 && !gameFinished) updatePhysics(deltaTime);
  drawBoard();
  updatePanel();
  if (!gameOver && (!gameFinished || levels[currentLevelIndex].finalChallenge)) {
    animationFrame = window.requestAnimationFrame(updatePhysicsFrame);
  }
}

function updatePhysics(deltaTime) {
  const level = levels[currentLevelIndex];
  const movingRight = heldKeys.has("ArrowRight") || heldKeys.has("KeyD");
  const movingLeft = heldKeys.has("ArrowLeft") || heldKeys.has("KeyA");
  const direction = Number(movingRight) - Number(movingLeft);
  const braking = heldKeys.has("ArrowDown");
  const substepCount = Math.max(1, Math.ceil(deltaTime * 120));
  const substep = deltaTime / substepCount;

  for (let step = 0; step < substepCount; step += 1) {
    const previousX = marble.x;
    const previousY = marble.y;
    elapsedGameTime += substep;

    if (direction !== 0) {
      marble.velocityX += direction * level.acceleration * substep;
    } else {
      marble.velocityX *= Math.exp(-(marble.onGround ? 1.6 : 0.12) * substep);
    }
    if (braking) marble.velocityX *= Math.exp(-8 * substep);
    marble.velocityX = Math.max(-level.maxSpeed, Math.min(level.maxSpeed, marble.velocityX));
    if (level.backspin && getBackspinState(level).active
      && marble.x >= level.backspin.zone.x1 && marble.x <= level.backspin.zone.x2) {
      marble.velocityX = Math.max(-level.maxSpeed, marble.velocityX - level.backspin.torque * substep);
    }
    if (level.pressure && getTurbinePressureState(level).high
      && marble.x >= level.pressure.zone.x1 && marble.x <= level.pressure.zone.x2) {
      marble.velocityX = Math.min(level.maxSpeed, marble.velocityX + level.pressure.pushForce * substep);
    }
    marble.velocityY = Math.min(marble.velocityY + level.gravity * substep, 12);
    marble.onGround = false;

    marble.x += marble.velocityX * substep;
    resolveWorldBounds(level);
    resolveObstacleCollisions(level);
    marble.y += marble.velocityY * substep;
    resolveWorldBounds(level);
    resolveObstacleCollisions(level);
    resolvePlatformCollisions(level, previousX, previousY);
    marble.rotation += marble.velocityX * substep / marble.radius;
    recordBridgeCrossings(level, previousX);

    if (marble.y - marble.radius > level.height + 0.5) {
      recordMistake();
      lives -= 1;
      if (lives === 0) {
        gameOver = true;
        gameMessage.textContent = "No lives remain. Retry the level or return to the main menu.";
        showOutcomeDialog("game-over");
      } else {
        resetMarble();
        gameMessage.textContent = `The marble fell into the channel. ${lives} ${lives === 1 ? "life" : "lives"} remain.`;
      }
      playTone(190, 0.16);
      return;
    }

    if (isAtGoal()) {
      const completion = recordLevelCompletion(currentLevelIndex);
      gameFinished = true;
      marble.velocityX = 0;
      marble.velocityY = 0;
      if (level.finalChallenge) {
        victoryStartedAt = performance.now();
        gameMessage.textContent = completion.progressSaved
          ? "Final Flywheel online! All five challenges complete."
          : "Final Flywheel online, but progress could not be saved.";
      } else {
        gameMessage.textContent = completion.progressSaved
          ? "Flywheel powered! Level complete."
          : "Level complete, but progress could not be saved.";
      }
      showOutcomeDialog("victory");
      playTone(740, 0.22);
      return;
    }
  }
}

function resolveWorldBounds(level) {
  if (marble.x < marble.radius) {
    applyCollisionResponse(1, 0, marble.radius - marble.x, 0.35, 0.2);
  } else if (marble.x > level.width - marble.radius) {
    applyCollisionResponse(-1, 0, marble.x - (level.width - marble.radius), 0.35, 0.2);
  }

  if (marble.y < marble.radius) {
    applyCollisionResponse(0, 1, marble.radius - marble.y, 0.25, 0.15);
  }
}

function applyCollisionResponse(normalX, normalY, penetration, restitution, friction, surfaceVelocityX = 0, surfaceVelocityY = 0) {
  marble.x += normalX * penetration;
  marble.y += normalY * penetration;

  const relativeVelocityX = marble.velocityX - surfaceVelocityX;
  const relativeVelocityY = marble.velocityY - surfaceVelocityY;
  const normalVelocity = relativeVelocityX * normalX + relativeVelocityY * normalY;
  if (normalVelocity >= 0) return;

  const normalImpulse = -(1 + restitution) * normalVelocity;
  let adjustedVelocityX = relativeVelocityX + normalImpulse * normalX;
  let adjustedVelocityY = relativeVelocityY + normalImpulse * normalY;

  const tangentX = -normalY;
  const tangentY = normalX;
  const tangentVelocity = adjustedVelocityX * tangentX + adjustedVelocityY * tangentY;
  const frictionImpulse = Math.min(Math.abs(tangentVelocity), friction * normalImpulse);
  const frictionDirection = Math.sign(tangentVelocity);
  adjustedVelocityX -= frictionDirection * frictionImpulse * tangentX;
  adjustedVelocityY -= frictionDirection * frictionImpulse * tangentY;
  marble.velocityX = adjustedVelocityX + surfaceVelocityX;
  marble.velocityY = adjustedVelocityY + surfaceVelocityY;
}

function resolveObstacleCollisions(level) {
  for (const obstacle of level.obstacles) {
    const bounds = getObstacleBounds(obstacle, level);
    if (!bounds) continue;

    const left = bounds.x;
    const right = bounds.x + bounds.width;
    const top = bounds.y;
    const bottom = bounds.y + bounds.height;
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

    applyCollisionResponse(normalX, normalY, marble.radius - distance, 0.32, 0.24, bounds.velocityX);
    if (normalY < -0.5) marble.onGround = true;
  }
}

function resolvePlatformCollisions(level, previousX, previousY) {
  const stableBridges = getBridgeTargets(level)
    .filter((bridge) => getBridgeState(level, bridge).stable);
  const platforms = stableBridges.length > 0
    ? [...level.platforms, ...stableBridges]
    : level.platforms;
  for (const platform of platforms) {
    const lineX = platform.x2 - platform.x1;
    const lineY = platform.y2 - platform.y1;
    const lengthSquared = lineX * lineX + lineY * lineY;
    const rawProjection = ((marble.x - platform.x1) * lineX + (marble.y - platform.y1) * lineY) / lengthSquared;
    const projection = Math.max(0, Math.min(1, rawProjection));

    const surfaceX = platform.x1 + projection * lineX;
    const surfaceY = platform.y1 + projection * lineY;
    const length = Math.sqrt(lengthSquared);
    const deltaX = marble.x - surfaceX;
    const deltaY = marble.y - surfaceY;
    const distance = Math.hypot(deltaX, deltaY);
    if (distance >= marble.radius) continue;

    let normalX;
    let normalY;
    if (distance > 0.0001) {
      normalX = deltaX / distance;
      normalY = deltaY / distance;
    } else {
      const baseNormalX = lineY / length;
      const baseNormalY = -lineX / length;
      const previousSide = (previousX - surfaceX) * baseNormalX + (previousY - surfaceY) * baseNormalY;
      const side = previousSide >= 0 ? 1 : -1;
      normalX = baseNormalX * side;
      normalY = baseNormalY * side;
    }

    applyCollisionResponse(normalX, normalY, marble.radius - distance, 0.12, 0.18);
    if (normalY < -0.45) {
      marble.onGround = true;
    }
  }
}

function drawEnvironment(targetContext, width, height) {
  const wallGradient = targetContext.createLinearGradient(0, 0, width, height);
  wallGradient.addColorStop(0, "#172632");
  wallGradient.addColorStop(0.52, "#263845");
  wallGradient.addColorStop(1, "#111e29");
  targetContext.fillStyle = wallGradient;
  targetContext.fillRect(0, 0, width, height);

  const panelSize = Math.max(72, width / 8);
  for (let x = 0; x < width; x += panelSize) {
    const panelGradient = targetContext.createLinearGradient(x, 0, x + panelSize, height);
    panelGradient.addColorStop(0, "rgb(133 153 164 / 8%)");
    panelGradient.addColorStop(0.5, "rgb(10 20 28 / 5%)");
    panelGradient.addColorStop(1, "rgb(0 0 0 / 20%)");
    targetContext.fillStyle = panelGradient;
    targetContext.fillRect(x, 0, panelSize - 2, height);
    targetContext.strokeStyle = "rgb(164 183 192 / 14%)";
    targetContext.lineWidth = 1;
    targetContext.beginPath();
    targetContext.moveTo(x + panelSize - 2, 0);
    targetContext.lineTo(x + panelSize - 2, height);
    targetContext.stroke();
  }

  for (let y = height * 0.12; y < height; y += height * 0.28) {
    targetContext.fillStyle = "rgb(4 13 20 / 30%)";
    targetContext.fillRect(0, y, width, 3);
    targetContext.fillStyle = "rgb(147 168 177 / 20%)";
    targetContext.fillRect(0, y + 3, width, 1);
  }

  drawPipe(targetContext, width * 0.08, height * 0.19, width * 0.84);
  drawPipe(targetContext, width * 0.08, height * 0.69, width * 0.84);

  const cornerGearSize = Math.min(width * 0.035, height * 0.075, 24);
  drawGear(targetContext, cornerGearSize * 1.8, cornerGearSize * 1.8, cornerGearSize, "#718590");
  drawGear(targetContext, width - cornerGearSize * 1.8, height - cornerGearSize * 1.8, cornerGearSize, "#718590");

  const light = targetContext.createRadialGradient(width * 0.5, height * 0.47, 0, width * 0.5, height * 0.47, width * 0.55);
  light.addColorStop(0, "rgb(42 105 125 / 12%)");
  light.addColorStop(1, "rgb(12 22 30 / 0%)");
  targetContext.fillStyle = light;
  targetContext.fillRect(0, 0, width, height);
}

function drawAmbientLighting(targetContext, width, height, elapsed) {
  if (reducedMotionPreference.matches) return;

  const phase = elapsed * 0.42;
  const lightX = width * (0.5 + Math.sin(phase) * 0.18);
  const lightY = height * (0.45 + Math.cos(phase * 0.7) * 0.08);
  const light = targetContext.createRadialGradient(lightX, lightY, 0, lightX, lightY, width * 0.42);
  light.addColorStop(0, "rgb(67 190 190 / 7%)");
  light.addColorStop(0.55, "rgb(38 122 145 / 3%)");
  light.addColorStop(1, "rgb(12 22 30 / 0%)");
  targetContext.save();
  targetContext.globalCompositeOperation = "screen";
  targetContext.fillStyle = light;
  targetContext.fillRect(0, 0, width, height);
  targetContext.restore();
}

function drawWaterChannel(targetContext, x, y, width, height, elapsed) {
  const phase = reducedMotionPreference.matches ? 0 : elapsed * 2.4;
  const waterGradient = targetContext.createLinearGradient(x, y, x, y + height);
  waterGradient.addColorStop(0, "#123a50");
  waterGradient.addColorStop(0.28, "#08789a");
  waterGradient.addColorStop(0.56, "#159cb1");
  waterGradient.addColorStop(1, "#0b2a3d");
  targetContext.fillStyle = waterGradient;
  targetContext.fillRect(x, y, width, height);

  targetContext.save();
  targetContext.beginPath();
  targetContext.rect(x, y, width, height);
  targetContext.clip();
  for (let line = 0; line < 5; line += 1) {
    const baseline = y + height * (line + 0.5) / 5;
    targetContext.beginPath();
    for (let point = 0; point <= 32; point += 1) {
      const progress = point / 32;
      const waveX = x + progress * width;
      const direction = line % 2 === 0 ? 1 : -0.75;
      const waveY = baseline + Math.sin(point * 0.78 + line * 1.7 + phase * direction) * Math.max(1.5, height * 0.055);
      if (point === 0) targetContext.moveTo(waveX, waveY);
      else targetContext.lineTo(waveX, waveY);
    }
    targetContext.strokeStyle = line % 2 === 0 ? "rgb(128 239 242 / 48%)" : "rgb(13 35 54 / 55%)";
    targetContext.lineWidth = line % 2 === 0 ? 1.2 : 2;
    targetContext.stroke();
  }

  for (let ripple = 0; ripple < 3; ripple += 1) {
    const progress = (phase * 0.08 + ripple / 3) % 1;
    const rippleX = x + progress * width;
    const rippleY = y + height * (0.3 + (ripple % 2) * 0.4);
    targetContext.globalAlpha = (1 - progress) * 0.34;
    targetContext.strokeStyle = "#b8ffff";
    targetContext.lineWidth = 1;
    targetContext.beginPath();
    targetContext.ellipse(rippleX, rippleY, Math.max(3, width * 0.012), Math.max(1, height * 0.06), 0, 0, Math.PI * 2);
    targetContext.stroke();
  }
  targetContext.restore();
  targetContext.globalAlpha = 1;

  targetContext.fillStyle = "rgb(151 224 224 / 52%)";
  targetContext.fillRect(x, y, width, 2);
  targetContext.fillStyle = "rgb(5 15 23 / 75%)";
  targetContext.fillRect(x, y + height - 3, width, 3);
}

function drawPipe(targetContext, x, y, width) {
  targetContext.lineCap = "round";
  targetContext.lineWidth = Math.max(5, Math.min(10, width * 0.012));
  targetContext.strokeStyle = "#111c25";
  targetContext.beginPath();
  targetContext.moveTo(x, y + 3);
  targetContext.lineTo(x + width, y + 3);
  targetContext.stroke();
  targetContext.lineWidth = Math.max(3, Math.min(7, width * 0.008));
  const pipeGradient = targetContext.createLinearGradient(0, y - 5, 0, y + 5);
  pipeGradient.addColorStop(0, "#a0adb1");
  pipeGradient.addColorStop(0.48, "#526672");
  pipeGradient.addColorStop(1, "#263945");
  targetContext.strokeStyle = pipeGradient;
  targetContext.beginPath();
  targetContext.moveTo(x, y);
  targetContext.lineTo(x + width, y);
  targetContext.stroke();
  targetContext.lineCap = "butt";

  for (let collarX = x + width * 0.2; collarX < x + width; collarX += width * 0.25) {
    targetContext.fillStyle = "#a3afb4";
    roundedRect(collarX - 3, y - 6, 6, 12, 2, targetContext);
    targetContext.fill();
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

function drawGear(targetContext, x, y, radius, color) {
  targetContext.save();
  targetContext.translate(x, y);
  targetContext.beginPath();
  const teeth = 12;
  for (let tooth = 0; tooth < teeth * 4; tooth += 1) {
    const angle = tooth * Math.PI / (teeth * 2);
    const outer = tooth % 4 === 1 || tooth % 4 === 2;
    const pointRadius = outer ? radius : radius * 0.76;
    const pointX = Math.cos(angle) * pointRadius;
    const pointY = Math.sin(angle) * pointRadius;
    if (tooth === 0) targetContext.moveTo(pointX, pointY);
    else targetContext.lineTo(pointX, pointY);
  }
  targetContext.closePath();
  targetContext.fillStyle = color;
  targetContext.fill();
  targetContext.strokeStyle = "rgb(8 19 27 / 90%)";
  targetContext.lineWidth = Math.max(1, radius * 0.1);
  targetContext.stroke();
  targetContext.beginPath();
  targetContext.arc(0, 0, radius * 0.43, 0, Math.PI * 2);
  targetContext.fillStyle = "#263944";
  targetContext.fill();
  targetContext.strokeStyle = "#aab7bb";
  targetContext.stroke();
  targetContext.beginPath();
  targetContext.arc(0, 0, radius * 0.15, 0, Math.PI * 2);
  targetContext.fillStyle = "#0e1c25";
  targetContext.fill();
  targetContext.restore();
}

function drawTurbine(x, y, radius, glowing, rotation = 0) {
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
  context.rotate(rotation);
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

function roundedRect(x, y, width, height, radius, targetContext = context) {
  targetContext.beginPath();
  targetContext.roundRect(x, y, width, height, radius);
}

document.querySelector("#play-button").addEventListener("click", () => startGame(0));
document.querySelector("#level-menu-button").addEventListener("click", () => showDialog(levelDialog));
document.querySelector("#instructions-button").addEventListener("click", () => showDialog(instructionsDialog));
document.querySelector("#sound-settings-button").addEventListener("click", () => showDialog(soundDialog));
document.querySelector("#exit-button").addEventListener("click", () => showDialog(exitDialog));

document.querySelector("#return-menu-button").addEventListener("click", returnToMenu);
outcomeRetryButton.addEventListener("click", restartCurrentLevel);
outcomeNextButton.addEventListener("click", () => {
  if (!gameFinished || gameOver || currentLevelIndex >= levels.length - 1) return;
  startGame(currentLevelIndex + 1);
});
outcomeMenuButton.addEventListener("click", returnToMenu);

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
    playTone(480, 0.055, "sine", 0.4);
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog && dialog !== outcomeDialog) dialog.close();
  });
});
outcomeDialog.addEventListener("cancel", (event) => event.preventDefault());

soundToggle.addEventListener("change", () => {
  soundsEnabled = soundToggle.checked;
  playTone(520, 0.1);
});

soundVolume.addEventListener("input", () => {
  effectsVolume = Number(soundVolume.value) / 100;
  volumeValue.value = `${soundVolume.value}%`;
});

micrometerCanvas.addEventListener("pointerdown", (event) => {
  const bounds = micrometerCanvas.getBoundingClientRect();
  const centerX = bounds.left + bounds.width * 0.79;
  const centerY = bounds.top + bounds.height * 0.5;
  const radius = Math.min(bounds.height * 0.33, bounds.width * 0.135);
  if (Math.hypot(event.clientX - centerX, event.clientY - centerY) > radius * 1.15) return;

  draggingDial = true;
  dialDragRemainder = 0;
  lastDialAngle = Math.atan2(event.clientY - centerY, event.clientX - centerX);
  micrometerCanvas.setPointerCapture(event.pointerId);
  micrometerCanvas.focus({ preventScroll: true });
  event.preventDefault();
});

micrometerCanvas.addEventListener("pointermove", (event) => {
  if (!draggingDial) return;
  const bounds = micrometerCanvas.getBoundingClientRect();
  const centerX = bounds.left + bounds.width * 0.79;
  const centerY = bounds.top + bounds.height * 0.5;
  const angle = Math.atan2(event.clientY - centerY, event.clientX - centerX);
  let angleChange = angle - lastDialAngle;
  if (angleChange > Math.PI) angleChange -= Math.PI * 2;
  if (angleChange < -Math.PI) angleChange += Math.PI * 2;
  lastDialAngle = angle;
  dialDragRemainder += angleChange * 25 / (Math.PI * 2);

  const wholeSteps = Math.trunc(dialDragRemainder);
  if (wholeSteps !== 0) {
    changeDial(wholeSteps);
    dialDragRemainder -= wholeSteps;
  }
});

function stopDialDrag(event) {
  draggingDial = false;
  if (micrometerCanvas.hasPointerCapture(event.pointerId)) {
    micrometerCanvas.releasePointerCapture(event.pointerId);
  }
}

micrometerCanvas.addEventListener("pointerup", stopDialDrag);
micrometerCanvas.addEventListener("pointercancel", stopDialDrag);

micrometerCanvas.addEventListener("keydown", (event) => {
  const direction = event.code === "ArrowRight" || event.code === "KeyD"
    ? 1
    : event.code === "ArrowLeft" || event.code === "KeyA"
      ? -1
      : 0;
  if (direction === 0) return;

  event.preventDefault();
  event.stopPropagation();
  changeDial(direction * (event.shiftKey ? 5 : 1));
});

micrometerCanvas.addEventListener("wheel", (event) => {
  event.preventDefault();
  changeDial(event.deltaY < 0 ? 1 : -1);
}, { passive: false });

selectBlockAButton.addEventListener("click", () => selectPolarityBlock(0, true));
selectBlockBButton.addEventListener("click", () => selectPolarityBlock(1, true));
flipPolarityButton.addEventListener("click", () => {
  reverseSelectedPolarity();
  polarityCanvas.focus({ preventScroll: true });
});

polarityCanvas.addEventListener("pointerdown", (event) => {
  const bounds = polarityCanvas.getBoundingClientRect();
  const trackStart = bounds.left + bounds.width * 0.1;
  const trackWidth = bounds.width * 0.8;
  const centerY = bounds.top + bounds.height * 0.4;
  const blockRadius = Math.min(bounds.height * 0.18, bounds.width * 0.075);
  let hitBlock = -1;
  let nearestDistance = blockRadius * 1.5;

  polarityBlocks.forEach((block, index) => {
    const centerX = trackStart + block.position * trackWidth;
    const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);
    if (distance < nearestDistance) {
      hitBlock = index;
      nearestDistance = distance;
    }
  });

  if (hitBlock !== -1) {
    selectedPolarityBlock = hitBlock;
    updatePolarityControls();
  } else {
    movePolarityBlock(selectedPolarityBlock, polarityPositionFromPointer(event));
  }

  draggingPolarityBlock = true;
  polarityCanvas.setPointerCapture(event.pointerId);
  polarityCanvas.focus({ preventScroll: true });
  renderPolarityScene();
  event.preventDefault();
});

polarityCanvas.addEventListener("pointermove", (event) => {
  if (draggingPolarityBlock) {
    movePolarityBlock(selectedPolarityBlock, polarityPositionFromPointer(event));
  }
});

function stopPolarityBlockDrag(event) {
  draggingPolarityBlock = false;
  if (polarityCanvas.hasPointerCapture(event.pointerId)) {
    polarityCanvas.releasePointerCapture(event.pointerId);
  }
}

polarityCanvas.addEventListener("pointerup", stopPolarityBlockDrag);
polarityCanvas.addEventListener("pointercancel", stopPolarityBlockDrag);

polarityCanvas.addEventListener("keydown", (event) => {
  if (event.code === "Digit1" || event.code === "Numpad1") {
    event.preventDefault();
    event.stopPropagation();
    selectPolarityBlock(0, false);
    return;
  }
  if (event.code === "Digit2" || event.code === "Numpad2") {
    event.preventDefault();
    event.stopPropagation();
    selectPolarityBlock(1, false);
    return;
  }
  if (event.code === "KeyP") {
    event.preventDefault();
    event.stopPropagation();
    reverseSelectedPolarity();
    return;
  }

  const direction = event.code === "ArrowRight" || event.code === "KeyD"
    ? 1
    : event.code === "ArrowLeft" || event.code === "KeyA"
      ? -1
      : 0;
  if (direction === 0) return;

  event.preventDefault();
  event.stopPropagation();
  movePolarityBlock(selectedPolarityBlock, polarityBlocks[selectedPolarityBlock].position + direction * (event.shiftKey ? 0.08 : 0.025));
});

canvas.addEventListener("pointerdown", () => {
  canvas.focus({ preventScroll: true });
});

window.addEventListener("keydown", (event) => {
  if (gameScreen.classList.contains("is-hidden") || gameFinished || gameOver) return;
  if (event.target instanceof HTMLElement && ["INPUT", "SELECT"].includes(event.target.tagName)) return;

  const controlKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "KeyA", "KeyD"];
  if (!controlKeys.includes(event.code)) return;
  event.preventDefault();
  heldKeys.add(event.code);

  const jumpPressed = event.code === "ArrowUp" || event.code === "Space";
  if (!event.repeat && !jumpPressed) {
    const controlFrequency = event.code === "ArrowDown"
      ? 240
      : event.code === "ArrowLeft" || event.code === "KeyA"
        ? 300
        : 380;
    playControlSound(controlFrequency);
  }
  const tutorialBridgeReady = !levels[currentLevelIndex].tutorial || getBridgeState().stable;
  if (jumpPressed && !tutorialBridgeReady) {
    gameMessage.textContent = "No rush—stabilize the bridge first. Jumping unlocks when it is safe.";
    return;
  }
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

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    heldKeys.clear();
    window.cancelAnimationFrame(animationFrame);
    window.cancelAnimationFrame(dialAnimationFrame);
    window.cancelAnimationFrame(polarityAnimationFrame);
    animationFrame = 0;
    dialAnimationFrame = 0;
    polarityAnimationFrame = 0;
    previousFrameTime = 0;
    return;
  }

  if (gameScreen.classList.contains("is-hidden")) return;
  previousFrameTime = 0;
  if (!gameOver && (!gameFinished || levels[currentLevelIndex].finalChallenge) && !animationFrame) {
    animationFrame = window.requestAnimationFrame(updatePhysicsFrame);
  }
  if (!reducedMotionPreference.matches && dialVisualSteps !== dialSteps) {
    dialAnimationFrame = window.requestAnimationFrame(animateDial);
  }
  drawMicrometer();
  renderPolarityScene();
});

levelSelect.addEventListener("change", () => {
  const selectedIndex = Number(levelSelect.value);
  if (getLevelProgressState(selectedIndex) === "locked") {
    levelSelect.value = String(currentLevelIndex);
    return;
  }
  loadLevel(selectedIndex);
  canvas.focus({ preventScroll: true });
  previousFrameTime = 0;
  startPhysicsLoop();
});

resetButton.addEventListener("click", restartCurrentLevel);

nextButton.addEventListener("click", () => {
  if (gameFinished && !gameOver && currentLevelIndex < levels.length - 1) {
    startGame(currentLevelIndex + 1);
  }
});

const resizeObserver = new ResizeObserver(drawBoard);
resizeObserver.observe(boardFrame);
const micrometerResizeObserver = new ResizeObserver(drawMicrometer);
micrometerResizeObserver.observe(micrometerCanvas);
const polarityResizeObserver = new ResizeObserver(renderPolarityScene);
polarityResizeObserver.observe(polarityCanvas);
levelProgress = loadProgress();
score = levelProgress.totalScore;
createLevelOptions();
createLevelMenuOptions();
updateProgressOptions();
loadLevel(0);
updateDialReadout();
updatePolarityControls();

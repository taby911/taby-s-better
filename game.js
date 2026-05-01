// 获取页面元素，后面会用它们更新游戏画面和数据
const difficultySelect = document.getElementById("difficultySelect");
const gameArea = document.getElementById("gameArea");
const target = document.getElementById("target");
const message = document.getElementById("message");
const timeText = document.getElementById("timeText");
const scoreText = document.getElementById("scoreText");
const hitText = document.getElementById("hitText");
const missText = document.getElementById("missText");
const emptyText = document.getElementById("emptyText");
const rateText = document.getElementById("rateText");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

// 不同难度的配置：visible 是圆点显示时间，interval 是圆点出现间隔
const DIFFICULTIES = {
  practice: { name: "练习", visible: 500, interval: 1000 },
  normal: { name: "普通", visible: 300, interval: 900 },
  hard: { name: "困难", visible: 200, interval: 700 },
  hell: { name: "地狱", visible: 100, interval: 600 },
  extreme: { name: "极限", visible: 50, interval: 500 }
};

// 游戏固定时长：30 秒，也就是 30000 毫秒
const GAME_DURATION = 30000;
const TARGET_SIZE = 46;

// 游戏过程中会变化的数据
let score = 0;
let hits = 0;
let misses = 0;
let emptyClicks = 0;
let isPlaying = false;
let isTargetVisible = false;
let startTime = 0;
let chosenDifficulty = DIFFICULTIES.practice;
let showTimer = null;
let hideTimer = null;
let countdownTimer = null;

// 开始游戏，也用于重新开始
function startGame() {
  chosenDifficulty = DIFFICULTIES[difficultySelect.value];
  score = 0;
  hits = 0;
  misses = 0;
  emptyClicks = 0;
  isPlaying = true;
  isTargetVisible = false;
  startTime = Date.now();

  clearAllTimers();
  hideTarget();
  updateStats();

  timeText.textContent = "30.0s";
  message.textContent = `${chosenDifficulty.name}模式开始！`;
  startBtn.classList.add("hidden");
  restartBtn.classList.add("hidden");
  difficultySelect.disabled = true;

  scheduleNextTarget();
  countdownTimer = setInterval(updateCountdown, 100);
}

// 安排下一次红点出现
function scheduleNextTarget() {
  if (!isPlaying) {
    return;
  }

  showTimer = setTimeout(showTarget, chosenDifficulty.interval);
}

// 显示红色圆点
function showTarget() {
  if (!isPlaying) {
    return;
  }

  const areaWidth = gameArea.clientWidth;
  const areaHeight = gameArea.clientHeight;
  const maxX = areaWidth - TARGET_SIZE;
  const maxY = areaHeight - TARGET_SIZE;

  target.style.left = `${randomNumber(0, maxX)}px`;
  target.style.top = `${randomNumber(0, maxY)}px`;
  target.classList.remove("hidden");
  message.textContent = "";
  isTargetVisible = true;

  // 如果显示时间结束还没有被点中，就算漏点
  hideTimer = setTimeout(missTarget, chosenDifficulty.visible);
}

// 点中红点
function hitTarget(event) {
  // 阻止这次点击继续传到游戏区域，否则会同时被算成点空
  event.stopPropagation();

  if (!isPlaying || !isTargetVisible) {
    return;
  }

  score += 10;
  hits += 1;
  message.textContent = "+10";

  clearTimeout(hideTimer);
  hideTarget();
  updateStats();
  scheduleNextTarget();
}

// 红点超时未点中
function missTarget() {
  if (!isPlaying || !isTargetVisible) {
    return;
  }

  score -= 2;
  misses += 1;
  message.textContent = "漏点 -2";

  hideTarget();
  updateStats();
  scheduleNextTarget();
}

// 点击游戏区域但没有点中红点
function clickEmptyArea() {
  if (!isPlaying) {
    return;
  }

  score -= 1;
  emptyClicks += 1;
  message.textContent = "点空 -1";
  updateStats();
}

// 隐藏红点
function hideTarget() {
  isTargetVisible = false;
  target.classList.add("hidden");
}

// 更新倒计时
function updateCountdown() {
  const passedTime = Date.now() - startTime;
  const remainingTime = Math.max(GAME_DURATION - passedTime, 0);

  timeText.textContent = `${(remainingTime / 1000).toFixed(1)}s`;

  if (remainingTime <= 0) {
    endGame();
  }
}

// 结束游戏，显示最终统计
function endGame() {
  if (!isPlaying) {
    return;
  }

  isPlaying = false;
  clearAllTimers();
  hideTarget();
  updateStats();

  difficultySelect.disabled = false;
  restartBtn.classList.remove("hidden");

  message.innerHTML =
    `游戏结束<br>` +
    `最终得分：${score}<br>` +
    `命中次数：${hits}<br>` +
    `漏点次数：${misses}<br>` +
    `点空次数：${emptyClicks}<br>` +
    `命中率：${getHitRate()}%`;
}

// 更新页面上的分数、次数、命中率
function updateStats() {
  scoreText.textContent = score;
  hitText.textContent = hits;
  missText.textContent = misses;
  emptyText.textContent = emptyClicks;
  rateText.textContent = `${getHitRate()}%`;
}

// 计算命中率：命中次数 / 红点总出现次数
function getHitRate() {
  const totalTargets = hits + misses;

  if (totalTargets === 0) {
    return 0;
  }

  return Math.round((hits / totalTargets) * 100);
}

// 生成 min 到 max 之间的随机整数
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 清除所有定时器，避免重新开始时旧计时还在运行
function clearAllTimers() {
  clearTimeout(showTimer);
  clearTimeout(hideTimer);
  clearInterval(countdownTimer);
}

// 绑定点击事件
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
target.addEventListener("click", hitTarget);
gameArea.addEventListener("click", clickEmptyArea);

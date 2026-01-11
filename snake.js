// Элементы DOM
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const menu = document.getElementById('menu');
const gameOverScreen = document.getElementById('game-over');
const finalScore = document.getElementById('final-score');

// Переменные игры
let snake = [{x: 200, y: 200}, {x: 190, y: 200}];
let food = {x: 0, y: 0};
let dx = 10, dy = 0;
let score = 0;
let gameOver = false;
let gameInterval;

// Цвета для пиксельной змейки
const colors = {
  head: '#4caf50', // Зелёный
  body: '#388e3c', // Тёмно‑зелёный
  tail: '#1b5e20', // Очень тёмно‑зелёный
  food: '#f44336'  // Красный
};

// Генерация еды
function randomFood() {
  food.x = Math.floor(Math.random() * 39) * 10;
  food.y = Math.floor(Math.random() * 39) * 10;
}

// Отрисовка
function draw() {
  // Фон
  ctx.fillStyle = '#f0f8ff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Змейка (пиксельная отрисовка)
  snake.forEach((part, i) => {
    let color = colors.body;
    if (i === 0) color = colors.head; // Голова
    if (i === snake.length - 1) color = colors.tail; // Хвост

    ctx.fillStyle = color;
    ctx.fillRect(part.x, part.y, 10, 10);

    // Глаза на голове (2 пикселя)
    if (i === 0) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(part.x + 2, part.y + 2, 2, 2); // Левый глаз
      ctx.fillRect(part.x + 6, part.y + 2, 2, 2); // Правый глаз
    }
  });

  // Еда с анимацией пульсации
  ctx.globalAlpha = 0.8 + 0.2 * Math.sin(Date.now() / 200);
  ctx.fillStyle = colors.food;
  ctx.fillRect(food.x, food.y, 10, 10);
  ctx.globalAlpha = 1;
}

// Обновление игры
function update() {
  if (gameOver) return;

  const head = {x: snake[0].x + dx, y: snake[0].y + dy};

  // Проверка на столкновение с собой
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      gameOver = true;
      showGameOver();
      return;
    }
  }

  // Телепортация при выходе за границы
  if (head.x < 0) head.x = canvas.width - 10;
  if (head.x >= canvas.width) head.x = 0;
  if (head.y < 0) head.y = canvas.height - 10;
  if (head.y >= canvas.height) head.y = 0;

  snake.unshift(head);

  // Поедание еды
  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreDisplay.textContent = 'Счёт: ' + score;
    randomFood();
  } else {
    snake.pop(); // Удаляем хвост, если еда не съедена
  }

  draw();
}

// Показать экран конца игры
function showGameOver() {
  clearInterval(gameInterval);
  finalScore.textContent = score;
  gameOverScreen.style.display = 'block';
}

// Старт игры
function startGame() {
  menu.style.display = 'none';
  gameOver = false;
  score = 0;
  scoreDisplay.textContent = 'Счёт: 0';
  snake = [{x: 200, y: 200}, {x: 190, y: 200}];
  dx = 10; dy = 0;
  randomFood();
  gameInterval = setInterval(update, 100);
}

// Перезапуск игры
function restartGame() {
  gameOverScreen.style.display = 'none';
  startGame();
}

// Обработка клавиш
document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp':
      if (dy === 0) { dx = 0; dy = -10; }
      break;
    case 'ArrowDown':
      if (dy === 0) { dx = 0; dy = 10; }
      break;
    case 'ArrowLeft':
      if (dx === 0) { dx = -10; dy = 0; }
      break;
    case 'ArrowRight':
      if (dx === 0) { dx = 10; dy = 0; }
      break;
  }
});

// Автозапуск после загрузки страницы (опционально)
window.addEventListener('load', () => {
  // Можно автоматически показать меню или начать игру
  // startGame(); // Раскомментируйте для автостарта
});

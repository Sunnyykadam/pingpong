// Get canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Get other elements
const scoreDisplay = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

// Game variables
let leftPaddle = { x: 10, y: 150, width: 10, height: 100 };
let rightPaddle = { x: 780, y: 150, width: 10, height: 100 };
let ball = { x: 400, y: 200, dx: 5, dy: 5, radius: 10 };
let leftScore = 0;
let rightScore = 0;
let gameRunning = true;

// Key handling
let keys = {};
document.addEventListener('keydown', (e) => { keys[e.key] = true; });
document.addEventListener('keyup', (e) => { keys[e.key] = false; });

// Update game state
function update() {
    if (!gameRunning) return;

    // Move left paddle
    if (keys['w'] && leftPaddle.y > 0) {
        leftPaddle.y -= 5;
    }
    if (keys['s'] && leftPaddle.y < canvas.height - leftPaddle.height) {
        leftPaddle.y += 5;
    }

    // Move right paddle
    if (keys['ArrowUp'] && rightPaddle.y > 0) {
        rightPaddle.y -= 5;
    }
    if (keys['ArrowDown'] && rightPaddle.y < canvas.height - rightPaddle.height) {
        rightPaddle.y += 5;
    }

    // Move ball
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Ball collision with top and bottom walls
    if (ball.y - ball.radius <= 0 || ball.y + ball.radius >= canvas.height) {
        ball.dy = -ball.dy;
    }

    // Ball collision with left paddle
    if (ball.x - ball.radius <= leftPaddle.x + leftPaddle.width &&
        ball.y >= leftPaddle.y &&
        ball.y <= leftPaddle.y + leftPaddle.height &&
        ball.dx < 0) {
        ball.dx = -ball.dx;
    }

    // Ball collision with right paddle
    if (ball.x + ball.radius >= rightPaddle.x &&
        ball.y >= rightPaddle.y &&
        ball.y <= rightPaddle.y + rightPaddle.height &&
        ball.dx > 0) {
        ball.dx = -ball.dx;
    }

    // Scoring
    if (ball.x < 0) {
        rightScore++;
        resetBall();
    }
    if (ball.x > canvas.width) {
        leftScore++;
        resetBall();
    }

    // Check for game over
    if (leftScore >= 10 || rightScore >= 10) {
        gameRunning = false;
        restartBtn.style.display = 'block';
    }

    updateScore();
}

// Reset ball to center
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = -ball.dx; // Reverse direction
}

// Update score display
function updateScore() {
    scoreDisplay.textContent = `Player 1: ${leftScore} | Player 2: ${rightScore}`;
}

// Draw game elements
function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw paddles
    ctx.fillStyle = 'white';
    ctx.fillRect(leftPaddle.x, leftPaddle.y, leftPaddle.width, leftPaddle.height);
    ctx.fillRect(rightPaddle.x, rightPaddle.y, rightPaddle.width, rightPaddle.height);

    // Draw ball
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
}

// Game loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Restart game
restartBtn.addEventListener('click', () => {
    leftScore = 0;
    rightScore = 0;
    gameRunning = true;
    resetBall();
    restartBtn.style.display = 'none';
    updateScore();
});

// Start the game
gameLoop();
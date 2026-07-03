const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ball = {
    x: 100,
    y: 250,
    radius: 20,
    velocity: 0,
    gravity: 0.5,
    jump: -8
}; 

const goal = {
    x: 400,
    width: 60,
    gap: 170,
    topHeight: 180,
    speed: 3
};

let score = 0;
let gameOver = false;

function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#F7D117";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#009739";
    ctx.stroke();
    ctx.closePath();
}

function update() {
    ball.velocity += ball.gravity;
    ball.y += ball.velocity;

    // Stop at the ground
    if (ball.y > canvas.height - 140) {
        ball.y = canvas.height - 140;
        ball.velocity = 0;
    }

    // Stop at the top
    if (ball.y < ball.radius) {
        ball.y = ball.radius;
        ball.velocity = 0;
    }
    // Collision with top goal
if (
    ball.x + ball.radius > goal.x &&
    ball.x - ball.radius < goal.x + goal.width &&
    ball.y - ball.radius < goal.topHeight
) {
    gameOver = true;
}

// Collision with bottom goal
if (
    ball.x + ball.radius > goal.x &&
    ball.x - ball.radius < goal.x + goal.width &&
    ball.y + ball.radius > goal.topHeight + goal.gap
) {
    gameOver = true;
}
}

function drawBackground() {
    ctx.fillStyle = "#87CEEB";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#006400";
    ctx.fillRect(0, canvas.height - 120, canvas.width, 120);
}

function drawGoal() {

    ctx.fillStyle = "#FFD700";

    // Top goalpost
    ctx.fillRect(goal.x, 0, goal.width, goal.topHeight);

    // Bottom goalpost
    ctx.fillRect(
        goal.x,
        goal.topHeight + goal.gap,
        goal.width,
        canvas.height - (goal.topHeight +
            goal.gap) - 120
    );

    goal.x -= goal.speed;

    if (goal.x < -goal.width) {
        goal.x = canvas.width;
        goal.topHeight = 80 + Math.random() * 220;
        score++;
    }
}

function drawScore() {
    ctx.fillStyle = "white";
    ctx.font = "30px Arial";
    ctx.fillText("Score: " + score, 20, 40);
}

function resetGame() {
    ball.y = 250;
    ball.velocity = 0;
    
    goal.x=canvas.width;
    goal.topHeight = 180;

    score = 0;
    gameOver = false;

}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (gameOver) {
    ctx.fillStyle = "red";
    ctx.font = "40px Arial";
    ctx.fillText("GAME OVER", 90, 250);

    ctx.font = "22px Arial";
    ctx.fillText("Press R to Restart", 90, 300);

    return;
}

    drawBackground();
    update();
    drawGoal();
    drawBall();
    drawScore();

    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", function(e) {
    if (e.code === "Space") {
        ball.velocity = ball.jump;
    }
    if (gameOver && e.key.toLowerCase()=="r"){
       resetGame();
    }
});

canvas.addEventListener("click", function() {
    ball.velocity = ball.jump;
});

gameLoop();
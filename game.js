const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// SETTINGS
const WIDTH = 1300;
const HEIGHT = 720;

const CANDY_SIZE = 30;
const BUCKET_WIDTH = 80;
const BUCKET_HEIGHT = 15;

const CANDY_SPEED = 5;
const BUCKET_SPEED = 15;

// COLORS
const GREY = "grey";
const YELLOW = "yellow";
const WHITE = "white";
const RED = "red";

// GAME VARIABLES
let candyX = 200;
let candyY = 50;

let boxX = 200;
let score = 0;
let lifeline = 5;

let leftPressed = false;
let rightPressed = false;

// Random reset
function resetCandy() {
    candyY = 50;
    candyX = Math.floor(Math.random() * (WIDTH - CANDY_SIZE));
}

resetCandy();

// Keyboard controls
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") leftPressed = true;
    if (e.key === "ArrowRight") rightPressed = true;
    if (e.key === "x" || e.key === "X") location.reload();
});

document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft") leftPressed = false;
    if (e.key === "ArrowRight") rightPressed = false;
});

function drawText() {
    ctx.fillStyle = YELLOW;
    ctx.font = "24px Arial";
    ctx.fillText("Score: " + score, 1100, 40);
    ctx.fillText("Lifeline: " + lifeline, 1100, 70);
}

function drawCandy() {
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.arc(candyX + CANDY_SIZE / 2, candyY + CANDY_SIZE / 2, CANDY_SIZE / 2, 0, Math.PI * 2);
    ctx.fill();
}

function drawBucket(boxY) {
    ctx.fillStyle = WHITE;
    ctx.fillRect(boxX, boxY, BUCKET_WIDTH, BUCKET_HEIGHT);
}

function gameLoop() {
    ctx.fillStyle = GREY;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    let boxY = HEIGHT - 60; // bucket bottom position

    // move bucket
    if (leftPressed) {
        boxX -= BUCKET_SPEED;
        if (boxX < 0) boxX = 0;
    }
    if (rightPressed) {
        boxX += BUCKET_SPEED;
        if (boxX > WIDTH - BUCKET_WIDTH) boxX = WIDTH - BUCKET_WIDTH;
    }

    // candy fall
    candyY += CANDY_SPEED;

    // check collision
    if (candyY >= boxY) {
        if (candyX >= boxX && candyX <= boxX + BUCKET_WIDTH - 10) {
            score++;
        } else {
            lifeline--;
            if (lifeline === 0) {
                ctx.fillStyle = RED;
                ctx.font = "40px Arial";
                ctx.fillText("Game Over! Final Score: " + score, 350, HEIGHT / 2);
                return;
            }
        }
        resetCandy();
    }

    drawText();
    drawCandy();
    drawBucket(boxY);

    requestAnimationFrame(gameLoop);
}

gameLoop();

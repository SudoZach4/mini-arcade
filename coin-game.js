{
class Enemy {
    constructor(canvasWidth, canvasHeight) {
        this.size = 25;
        this.x = Math.floor(Math.random() * (canvasWidth - this.size));
        this.y = Math.floor(Math.random() * (canvasHeight - this.size));
        if (this.x < 150 && this.y < 150 ) {
            this.x +=  150;
        }
        this.speedX = (2 + Math.random() * 2) * (Math.random() < 0.5 ? -1 : 1);
        this.speedY = (2 + Math.random() * 2) * (Math.random() < 0.5 ? -1 : 1);
}
    update(canvasWidth, canvasHeight) {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x <= 0 || this.x + this.size >= canvasWidth) {
            this.speedX *= -1
        }
        if (this.y <= 0 || this.y + this.size >= canvasHeight){
            this.speedY *= -1
        }
    }
     draw(ctx) {
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
    hitsPlayer(player) {
        return player.x < this.x + this.size &&
        player.x + player.size > this.x &&
        player.y < this.y + this.size &&
         player.y + player.size > this.y
    }
}
const particles = []
const canvas = document.querySelector("#game-canvas")
const scoreText = document.querySelector("#coin-score")
const highScoreText = document.querySelector("#high-score-text")
const ctx = canvas.getContext("2d");
const coin = { x: 200, y: 200, size: 20 };
const player = { x: 50, y: 50, size: 30, speed: 3};
let enemies = [new Enemy(canvas.width, canvas.height)];
const keys = {};
const boostButton = document.querySelector("#speed-boost-btn");
let shakeTime = 0;
let highScore = Number(localStorage.getItem("coinHighScore") || 0)
highScoreText.textContent = "High Score: " + highScore
let score = 0
let isBoostActive = false;



window.addEventListener("keydown", (event) => {
    if (activeGame !== "coin-panel") return;
    if (event.key === "ArrowUp" || event.key === "ArrowDown" || event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault()
    }
    if (event.key === " ") {
        activateBoost();
    }
  keys[event.key] = true;
});
window.addEventListener("keyup", (event) => {
  keys[event.key] = false;
});
function activateBoost() {
    if (score >= 5 && !isBoostActive) {
        score -= 5;
        scoreText.textContent = "Score: " + score;
        isBoostActive = true;
        player.speed = 10;
         setTimeout(() => {
            player.speed = 3;
            isBoostActive = false;
         }, 3000);
         boostButton.blur();
    }
}

boostButton.addEventListener("click", () => {
    activateBoost();
})

function spawnParticles(x, y, color) {
    for (let i = 0; i < 15; i++) { 
        particles.push({
            x:x,
            y:y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8,
            life: 30,
            color:color,
        })
     }
}

function gameLoop() {
    if (activeGame !== "coin-panel") {
        requestAnimationFrame(gameLoop)
         return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    if (shakeTime > 0) {
        ctx.translate((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20);
        shakeTime -= 1;
    }
    ctx.fillStyle = "gold";
    ctx.fillRect(coin.x, coin.y, coin.size, coin.size);
    ctx.fillStyle = "blue";
    ctx.fillRect(player.x, player.y, player.size, player.size);
    ctx.fillStyle = "red";

    if (
        keys["ArrowRight"]
    ) {
         player.x += player.speed;
    }
    if (
        keys["ArrowLeft"] 
    ) {
        player.x -= player.speed;
    }
      if (
        keys["ArrowDown"]
    ) {
         player.y += player.speed;
    }
    if (
        keys["ArrowUp"]
    ) {
        player.y -= player.speed;
    }  
    if (player.x < 0) player.x = 0;
    if (player.x + player.size > canvas.width) player.x = canvas.width - player.size;
    if (player.y < 0) player.y = 0;
    if (player.y + player.size > canvas.height) player.y = canvas.height - player.size;
    if (
  player.x < coin.x + coin.size &&
  player.x + player.size > coin.x &&
  player.y < coin.y + coin.size &&
  player.y + player.size > coin.y
) {
    playCoinSound();
    score += 1;
    if (score % 5 === 0) { enemies.push(new Enemy(canvas.width, canvas.height));
        score += 10;
        scoreText.textContent = "Score: " + score;
    }
    scoreText.textContent = "Score: " + score;
    if (score > highScore) {
        highScore = score;
        highScoreText.textContent = "High Score: " + highScore;
        localStorage.setItem("coinHighScore", highScore)
    }
    spawnParticles(coin.x, coin.y, "gold");

    coin.x = Math.floor(Math.random() * 450);
    coin.y = Math.floor(Math.random() * 350);

}
    enemies.forEach((enemy) => { 
        enemy.update(canvas.width, canvas.height);
        enemy.draw(ctx);
        if (enemy.hitsPlayer(player)) {
            playGameOverSound();
            shakeTime = 25;
            spawnParticles(player.x, player.y, "red" );
            score = 0;
            scoreText.textContent = "Score: " + score;
            for (let k in keys) keys[k] = false;
            player.x = 50; player.y = 50;
            enemies = [new Enemy(canvas.width, canvas.height)];
        }
     })
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 4, 4);
        if (p.life <= 0) { particles.splice(i, 1); }
    }
    ctx.restore();
    requestAnimationFrame(gameLoop);

}

gameLoop();
}
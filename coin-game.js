{
const particles = []
const canvas = document.querySelector("#game-canvas")
const scoreText = document.querySelector("#coin-score")
const highScoreText = document.querySelector("#high-score-text")
const ctx = canvas.getContext("2d");
const coin = { x: 200, y: 200, size: 20 };
const player = { x: 50, y: 50, size: 30, speed: 3};
const enemy = { x: 300, y: 150, size: 30, speedX: 3, speedY: 3 };
const keys = {};
const boostButton = document.querySelector("#speed-boost-btn");
let shakeTime = 0;
let highScore = Number(localStorage.getItem("coinHighScore") || 0)
highScoreText.textContent = "High Score: " + highScore
let score = 0
let isBoostActive = false;



window.addEventListener("keydown", (event) => {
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
    ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);
    enemy.x += enemy.speedX;
    enemy.y += enemy.speedY;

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
    if (enemy.x <= 0 || enemy.x + enemy.size >= canvas.width) {
        enemy.speedX *= -1
    }
    if (enemy.y <= 0 || enemy.y + enemy.size >= canvas.height){
        enemy.speedY *= -1
    }



    if (
  player.x < coin.x + coin.size &&
  player.x + player.size > coin.x &&
  player.y < coin.y + coin.size &&
  player.y + player.size > coin.y
) {
    playCoinSound();
    score += 1;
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
if (
  player.x < enemy.x + enemy.size &&
  player.x + player.size > enemy.x &&
  player.y < enemy.y + enemy.size &&
  player.y + player.size > enemy.y
) {
     playGameOverSound() 

    spawnParticles(player.x, player.y, "red");
    shakeTime = 25;
    score = 0;
    scoreText.textContent ="Score: " + score;
    for (let k in keys) keys[k] = false;
    player.x = 50; player.y = 50;
    enemy.x = 300; enemy.y = 150;

}
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.v += p.vy;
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
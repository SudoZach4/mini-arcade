{ let score = 0;
let pointsPerClick = 1;
let hasUpgrade = false;
let hasAutoClicker = false;
let timerId = null;


const scoreText = document.querySelector("#clicker-score");
const button = document.querySelector("#click-btn");
const upgradeButton = document.querySelector("#click-upgrade-btn");
const resetButton = document.querySelector("#click-reset-btn");
const autoClicker = document.querySelector("#auto-click-btn")


button.addEventListener("click", () => {
  playClickSound()
  score += pointsPerClick;
  scoreText.textContent = "Score: " + score;
});

upgradeButton.addEventListener("click", () => {
  if (score >= 10 && !hasUpgrade) {
    score -= 10;                // Pay the 10-point cost
    pointsPerClick = 5;         // Boost future clicks to +5
    hasUpgrade = true;          // 3. Flip to true so it can never be bought again
    
    scoreText.textContent = "Score: " + score;
    upgradeButton.textContent = "Purchased!";
    upgradeButton.disabled = true; // Grays out the button in HTML
  }
});

resetButton.addEventListener("click", () => {
    score = 0;
    pointsPerClick = 1;
    upgradeButton.disabled = false;
    upgradeButton.textContent = "Upgrade Click (Cost: 10 points)";
    hasUpgrade = false;
    hasAutoClicker = false;
    clearInterval(timerId)
    autoClicker.disabled = false;
     scoreText.textContent = "Score: " + score;
})

autoClicker.addEventListener("click", () => {
    if (score >= 25 && !hasAutoClicker) {
        score -= 25;
        hasAutoClicker = true;
        scoreText.textContent = "Score: " + score;
        autoClicker.disabled = true;
        autoClicker.textContent = "Purchased!";

        timerId = setInterval(() => {score += pointsPerClick; scoreText.textContent = "Score: " + score;}, 1000);
    }
})
}
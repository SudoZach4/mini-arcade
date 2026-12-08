{ let score = 0;
let pointsPerClick = 1;
let pointsPerSecond = 0;


setInterval(() => { if (pointsPerSecond > 0) {
  score += pointsPerSecond;
  scoreText.textContent = "Score: " + score;
}}, 1000);



const scoreText = document.querySelector("#clicker-score");
const button = document.querySelector("#click-btn");
const resetButton = document.querySelector("#click-reset-btn");
const shopContainer = document.querySelector("#upgrade-shop");

const upgrades = [
  {name: "Double Tap", cost: 10, clickBonus: 2, autoBonus: 0, purchased: false},
  {name: "Python Script", cost: 25, clickBonus: 0, autoBonus: 2, purchased: false},
  {name: "Mechinacal Keyboard", cost: 75, clickBonus: 8, autoBonus: 0, purchased: false},
  {name: "AWS Lambda Bot", cost: 150, clickBonus: 0, autoBonus: 10, purchased: false},
  {name: "Overclocked CPU", cost: 350, clickBonus: 20, autoBonus: 15, purchased: false},
  {name: "Quatum Mainframe", cost: 800, clickBonus: 50, autoBonus: 50, purchased: false}
]

function renderShop() { 
  shopContainer.innerHTML = "";
  upgrades.forEach(upgrade => {
    const btn = document.createElement("button");
    if (upgrade.purchased === true) {
      btn.textContent = "Purchased!";
    }
    else {
      btn.textContent = upgrade.name + " (Cost: " + upgrade.cost + ")"
      
    }
    btn.disabled = upgrade.purchased;
    btn.addEventListener("click", () => {if (score >= upgrade.cost && !upgrade.purchased) {
      score -= upgrade.cost;
      pointsPerClick += upgrade.clickBonus;
      pointsPerSecond += upgrade.autoBonus;
      upgrade.purchased = true;
      playCoinSound()
      scoreText.textContent = "Score: " + score;
      renderShop()
    } 
  })
  shopContainer.appendChild(btn);
    });

}
button.addEventListener("click", () => {
  playClickSound()
  score += pointsPerClick;
  scoreText.textContent = "Score: " + score;
});

resetButton.addEventListener("click", () => {
    score = 0;
    pointsPerClick = 1;
    pointsPerSecond = 0;
    upgrades.forEach((upgrade) => { 
      upgrade.purchased = false;
     }) 
    scoreText.textContent = "Score: " + score;
    renderShop();
    playClickSound();
})
renderShop()
}

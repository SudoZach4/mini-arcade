let activeGame = "clicker-panel";
const tabButtons = document.querySelectorAll(".tab-btn");
const gameCards = document.querySelectorAll(".game-card");
tabButtons.forEach((btn) => {
   btn.addEventListener("click", () => { 
    activeGame = btn.dataset.game;
    gameCards.forEach((card) => {
        card.classList.toggle("hidden", card.id !== activeGame)
    })
    tabButtons.forEach((b) => {
        b.classList.toggle("active-tab", b === btn)
     })
   })
})

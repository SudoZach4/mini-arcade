{
    const gridSize = 20;
    const canvas = document.querySelector("#snake-canvas");
    const ctx = canvas.getContext("2d");
    let snake = [{ x: 200, y: 200 }, { x: 180, y: 200 }, { x: 160, y: 200 }];
    let dx = gridSize;
    let dy = 0;
    let apple = { x: 100, y: 100 };
    let score = 0;
    let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
    const ScoreText = document.querySelector("#snake-score")
    const snakeHighScore = document.querySelector("#snake-high-score")
    snakeHighScore.textContent = "High Score: " + highScore


    window.addEventListener("keydown", (event) => {
        if (activeGame !== "snake-panel") return;
        const key = event.key;
        if (key === "ArrowUp" && dy !== gridSize) {
            dx = 0; dy = -gridSize;
        }
         if (key === "ArrowDown" && dy !== -gridSize) {
            dx = 0; dy = gridSize;
        } 
        if (key === "ArrowLeft" && dx !== gridSize) {
            dx = -gridSize; dy = 0;        
        }
         if (key === "ArrowRight" && dx !== -gridSize) {
            dx = gridSize; dy = 0;        
        }

    })
    setInterval(() => { 
        if (activeGame !== "snake-panel") return;
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        const hitWall = head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height;
        const hitSelf = snake.some((segment) => segment.x === head.x && segment.y === head.y);
        if (hitWall || hitSelf) {
            score = 0;
            playGameOverSound()
            ScoreText.textContent = "Score: " + score;
            snake = [{ x: 200, y: 200 }, { x: 180, y: 200 }, { x: 160, y: 200 }];
            dx = gridSize; dy = 0;
            return;
        }
        snake.unshift(head);
        if (head.x === apple.x && head.y === apple.y) {
            playCoinSound();
            score += 1;
            ScoreText.textContent = "Score: " + score;
            if (score > highScore) {
                highScore = score;
                snakeHighScore.textContent = "High Score: " + highScore;
                localStorage.setItem("snakeHighScore", highScore)
            }
            apple.x = Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize;
            apple.y = Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize;
        }
        else {
            snake.pop()
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "red";
        ctx.fillRect(apple.x, apple.y, gridSize - 2, gridSize - 2);
        snake.forEach((segment) => { 
            ctx.fillStyle = "#22c55e";
            ctx.fillRect(segment.x, segment.y, gridSize - 2, gridSize - 2);
         })
     }, 120);
}
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// 遊戲配置
const GRID_SIZE = 20;
const CELL_SIZE = canvas.width / GRID_SIZE;

// 遊戲狀態
let snake = [{x: 10, y: 10}];
let food = getRandomPosition();
let direction = {x: 1, y: 0};
let nextDirection = {x: 1, y: 0};
let score = 0;
let gameOver = false;
let gameRunning = false;
let gameLoopInterval = null;
let currentSpeed = 100; // 默認速度
let difficultyName = '普通'; // 難度名稱

/**
 * 獲取隨機食物位置
 */
function getRandomPosition() {
    return {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
    };
}

/**
 * 檢查是否在蛇身上
 */
function isPartOfSnake(pos) {
    return snake.some(segment => segment.x === pos.x && segment.y === pos.y);
}

/**
 * 生成食物（避免與蛇重疊）
 */
function generateFood() {
    let newFood;
    do {
        newFood = getRandomPosition();
    } while (isPartOfSnake(newFood));
    return newFood;
}

/**
 * 遊戲更新邏輯
 */
function update() {
    if (gameOver) return;

    // 更新方向
    direction = nextDirection;

    // 計算新的頭部位置
    const head = snake[0];
    const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y
    };

    // 檢查是否撞牆
    if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        endGame();
        return;
    }

    // 檢查是否撞到自己
    if (isPartOfSnake(newHead)) {
        endGame();
        return;
    }

    // 將新頭部添加到蛇
    snake.unshift(newHead);

    // 檢查是否吃到食物
    if (newHead.x === food.x && newHead.y === food.y) {
        score++;
        document.getElementById('score').textContent = score;
        food = generateFood();
    } else {
        // 如果沒有吃到食物，移除尾部
        snake.pop();
    }
}

/**
 * 繪製遊戲
 */
function draw() {
    // 清除畫布
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 繪製網格
    ctx.strokeStyle = 'rgba(100, 100, 100, 0.1)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(canvas.width, i * CELL_SIZE);
        ctx.stroke();
    }

    // 繪製蛇
    snake.forEach((segment, index) => {
        if (index === 0) {
            // 蛇頭 - 綠色
            ctx.fillStyle = '#4CAF50';
        } else {
            // 蛇身 - 淺綠色
            ctx.fillStyle = '#81C784';
        }
        ctx.fillRect(
            segment.x * CELL_SIZE + 1,
            segment.y * CELL_SIZE + 1,
            CELL_SIZE - 2,
            CELL_SIZE - 2
        );

        // 添加蛇眼睛（頭部）
        if (index === 0) {
            ctx.fillStyle = 'white';
            const eyeOffset = CELL_SIZE / 4;
            const eyeSize = CELL_SIZE / 8;
            
            // 根據方向繪製眼睛
            let eyeX1, eyeY1, eyeX2, eyeY2;
            if (direction.x === 1) { // 向右
                eyeX1 = segment.x * CELL_SIZE + eyeSize * 3;
                eyeY1 = segment.y * CELL_SIZE + eyeSize * 2;
                eyeX2 = segment.x * CELL_SIZE + eyeSize * 3;
                eyeY2 = segment.y * CELL_SIZE + eyeSize * 5;
            } else if (direction.x === -1) { // 向左
                eyeX1 = segment.x * CELL_SIZE + eyeSize;
                eyeY1 = segment.y * CELL_SIZE + eyeSize * 2;
                eyeX2 = segment.x * CELL_SIZE + eyeSize;
                eyeY2 = segment.y * CELL_SIZE + eyeSize * 5;
            } else if (direction.y === -1) { // 向上
                eyeX1 = segment.x * CELL_SIZE + eyeSize * 2;
                eyeY1 = segment.y * CELL_SIZE + eyeSize;
                eyeX2 = segment.x * CELL_SIZE + eyeSize * 5;
                eyeY2 = segment.y * CELL_SIZE + eyeSize;
            } else { // 向下
                eyeX1 = segment.x * CELL_SIZE + eyeSize * 2;
                eyeY1 = segment.y * CELL_SIZE + eyeSize * 3;
                eyeX2 = segment.x * CELL_SIZE + eyeSize * 5;
                eyeY2 = segment.y * CELL_SIZE + eyeSize * 3;
            }
            ctx.fillRect(eyeX1, eyeY1, eyeSize, eyeSize);
            ctx.fillRect(eyeX2, eyeY2, eyeSize, eyeSize);
        }
    });

    // 繪製食物
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.arc(
        food.x * CELL_SIZE + CELL_SIZE / 2,
        food.y * CELL_SIZE + CELL_SIZE / 2,
        CELL_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

/**
 * 遊戲循環
 */
function gameLoop() {
    if (gameRunning) {
        update();
        draw();
    }
}

/**
 * 結束遊戲
 */
function endGame() {
    gameOver = true;
    gameRunning = false;
    document.getElementById('finalScore').textContent = `遊戲結束！最終分數: ${score}`;
    document.getElementById('gameOverMessage').style.display = 'block';
}

/**
 * 重置遊戲
 */
function resetGame() {
    snake = [{x: 10, y: 10}];
    food = generateFood();
    direction = {x: 1, y: 0};
    nextDirection = {x: 1, y: 0};
    score = 0;
    gameOver = false;
    gameRunning = true;
    document.getElementById('score').textContent = '0';
    document.getElementById('gameOverMessage').style.display = 'none';
    document.getElementById('gameCanvas').style.display = 'block';
    document.getElementById('difficultyPanel').style.display = 'none';
    
    // 清除舊的遊戲循環
    if (gameLoopInterval) {
        clearInterval(gameLoopInterval);
    }
    
    // 啟動新的遊戲循環
    gameLoopInterval = setInterval(gameLoop, currentSpeed);
}

/**
 * 鍵盤控制
 */
document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();

    // 重新開始遊戲
    if (key === 'r') {
        if (gameOver) {
            resetGame();
        } else {
            // 如果遊戲還在進行，R 鍵顯示難度選擇面板
            gameRunning = false;
            if (gameLoopInterval) {
                clearInterval(gameLoopInterval);
            }
            document.getElementById('gameCanvas').style.display = 'none';
            document.getElementById('difficultyPanel').style.display = 'flex';
            document.getElementById('gameOverMessage').style.display = 'none';
        }
        return;
    }

    // 方向控制
    switch (key) {
        case 'arrowup':
        case 'w':
            if (direction.y === 0) {
                nextDirection = {x: 0, y: -1};
                event.preventDefault();
            }
            break;
        case 'arrowdown':
        case 's':
            if (direction.y === 0) {
                nextDirection = {x: 0, y: 1};
                event.preventDefault();
            }
            break;
        case 'arrowleft':
        case 'a':
            if (direction.x === 0) {
                nextDirection = {x: -1, y: 0};
                event.preventDefault();
            }
            break;
        case 'arrowright':
        case 'd':
            if (direction.x === 0) {
                nextDirection = {x: 1, y: 0};
                event.preventDefault();
            }
            break;
    }
});

// 難度選擇按鈕事件
document.querySelectorAll('.difficulty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentSpeed = parseInt(btn.dataset.speed);
        difficultyName = btn.dataset.difficulty;
        
        // 設置難度顯示
        const difficultyMap = {
            'easy': '簡單',
            'normal': '普通',
            'hard': '困難',
            'extreme': '地獄'
        };
        document.getElementById('difficulty').textContent = difficultyMap[difficultyName];
        
        // 開始遊戲
        resetGame();
    });
});

// 初始繪製
draw();

# 貪吃蛇遊戲 🐍

一個使用 Python Flask 和 HTML5 Canvas 製作的最小可玩貪吃蛇遊戲。

## 功能特性

✅ **20×20 的方格網格**
- 經典貪吃蛇遊戲場景

✅ **方向鍵 / WASD 控制**
- 支援 ↑↓←→ 方向鍵
- 支援 W、A、S、D 鍵

✅ **吃食物增長**
- 紅色圓形為食物
- 蛇吃到食物獲得 1 分
- 蛇身長度 +1

✅ **Game Over 判定**
- 撞到牆壁 → 遊戲結束
- 咬到自己 → 遊戲結束
- 顯示最終分數

✅ **重新開始**
- 按 R 鍵重新開始遊戲

## 安裝與運行

### 1. 安裝依賴

```bash
pip install flask
```

### 2. 運行遊戲

在項目目錄下運行：

```bash
python app.py
```

### 3. 打開遊戲

在瀏覽器中打開：

```
http://localhost:5000
```

## 遊戲操作

| 操作 | 按鍵 |
|------|------|
| 向上移動 | ↑ 或 W |
| 向下移動 | ↓ 或 S |
| 向左移動 | ← 或 A |
| 向右移動 | → 或 D |
| 重新開始 | R |

## 遊戲規則

1. **目標**：控制綠色蛇吃紅色食物，盡可能得到高分
2. **加分**：每吃到一個食物得 1 分，蛇身長度增加 1
3. **遊戲結束條件**：
   - 蛇頭撞到邊界牆壁
   - 蛇頭撞到蛇身
4. **重新開始**：遊戲結束後按 R 鍵重新開始

## 項目結構

```
snake_game/
├── app.py              # Flask 應用主文件
├── templates/
│   └── index.html      # 遊戲頁面 HTML
├── static/
│   ├── style.css       # 樣式表
│   └── game.js         # 遊戲邏輯
└── README.md           # 本文件
```

## 技術棧

- **後端**：Python Flask
- **前端**：HTML5, CSS3, JavaScript (Canvas API)
- **遊戲引擎**：原生 JavaScript

## 難度調整

如果想調整遊戲難度，可以修改 `game.js` 中的循環速度：

```javascript
let gameLoopInterval = setInterval(gameLoop, 100); // 100ms = 簡單難度
// 改成 80, 60, 40 可以提高難度
```

## 許可證

MIT License

---

祝你玩得開心！🎮

// Game configuration and main loop
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const width = CONFIG.CANVAS_WIDTH;
const height = CONFIG.CANVAS_HEIGHT;

// Game state
let gameState = 'menu';
let score = 0;
let destroyed = 0;
let highScore = parseInt(localStorage.getItem('spaceRunnerHighScore')) || 0;
let animationId;
let lastShootTime = 0;

// Update displays
document.getElementById('highScore').textContent = highScore;
document.getElementById('score').textContent = score;
document.getElementById('destroyed').textContent = destroyed;

// Game data object
const gameData = {
    player: null,
    obstacles: [],
    bullets: [],
    stars: [],
    powerups: [],
    speed: CONFIG.OBSTACLE_SPEED,
    spawnTimer: 0,
    spawnInterval: CONFIG.SPAWN_INTERVAL,
    keys: {},
    frame: 0
};

// Initialize game
function initGame() {
    gameData.player = createPlayer(width, height);
    gameData.stars = createStars(width, height, CONFIG.STAR_COUNT);
    gameData.obstacles = [];
    gameData.bullets = [];
    gameData.powerups = [];
    gameData.speed = CONFIG.OBSTACLE_SPEED;
    gameData.spawnInterval = CONFIG.SPAWN_INTERVAL;
    gameData.spawnTimer = 0;
    gameData.frame = 0;
    score = 0;
    destroyed = 0;
    lastShootTime = 0;
    updateScoreDisplay();
    updateCooldownBar(1);
}

// Update score displays
function updateScoreDisplay() {
    document.getElementById('score').textContent = score;
    document.getElementById('destroyed').textContent = destroyed;
}

// Update cooldown bar
function updateCooldownBar(percentage) {
    const fill = document.getElementById('cooldownFill');
    fill.style.width = (percentage * 100) + '%';
}

// Keyboard event listeners
document.addEventListener('keydown', (e) => {
    gameData.keys[e.key] = true;
    
    // Shooting
    if (e.key === ' ' && gameState === 'playing') {
        e.preventDefault();
        const now = Date.now();
        if (now - lastShootTime >= CONFIG.SHOOT_COOLDOWN) {
            shootBullet(gameData.player, gameData.bullets);
            lastShootTime = now;
        }
    }
    
    // Pause
    if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && gameState === 'playing') {
        e.preventDefault();
        pauseGame();
    } else if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && gameState === 'paused') {
        e.preventDefault();
        resumeGame();
    }
});

document.addEventListener('keyup', (e) => {
    gameData.keys[e.key] = false;
});

// Check collisions
function checkCollisions() {
    const p = gameData.player;
    
    // Check obstacle collisions with player
    for (let obs of gameData.obstacles) {
        const dx = p.x - obs.x;
        const dy = p.y - obs.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < (p.width / 2 + obs.size / 2) * 0.7) {
            endGame();
            return false;
        }
    }

    // Check bullet collisions with obstacles
    for (let i = gameData.bullets.length - 1; i >= 0; i--) {
        const bullet = gameData.bullets[i];
        
        for (let j = gameData.obstacles.length - 1; j >= 0; j--) {
            const obs = gameData.obstacles[j];
            const dx = bullet.x - obs.x;
            const dy = bullet.y - obs.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < (bullet.size + obs.size / 2)) {
                gameData.bullets.splice(i, 1);
                
                if (obs.type === 'blackhole') {
                    obs.hits = (obs.hits || 0) + 1;
                    if (obs.hits >= CONFIG.BLACKHOLE_HITS) {
                        gameData.obstacles.splice(j, 1);
                        score += CONFIG.SCORE_BLACKHOLE;
                        destroyed++;
                    }
                } else {
                    gameData.obstacles.splice(j, 1);
                    if (obs.type === 'asteroid') {
                        score += CONFIG.SCORE_ASTEROID;
                    } else if (obs.type === 'enemy') {
                        score += CONFIG.SCORE_ENEMY;
                    }
                    destroyed++;
                }
                updateScoreDisplay();
                break;
            }
        }
    }

    // Check powerup collisions
    gameData.powerups = gameData.powerups.filter(pu => {
        const dx = p.x - pu.x;
        const dy = p.y - pu.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < (p.width / 2 + pu.size / 2)) {
            score += CONFIG.SCORE_POWERUP;
            updateScoreDisplay();
            return false;
        }
        return true;
    });

    return true;
}

// Main game loop
function gameLoop() {
    if (gameState !== 'playing') return;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, height);

    updateStars(gameData.stars, height, width);
    drawStars(ctx, gameData.stars);

    applyGravity(gameData.player, gameData.obstacles);
    updatePlayer(gameData.player, gameData.keys, width);
    updateObstacles(gameData, width, height);
    updateBullets(gameData.bullets, height);
    updatePowerups(gameData, width, height);

    const alive = checkCollisions();
    if (!alive) return;

    gameData.obstacles.forEach(obs => drawObstacle(ctx, obs));
    gameData.bullets.forEach(bullet => drawBullet(ctx, bullet));
    gameData.powerups.forEach(pu => drawPowerup(ctx, pu));
    drawPlayer(ctx, gameData.player);

    gameData.frame++;
    if (gameData.frame % 10 === 0) {
        score += 1;
        updateScoreDisplay();
    }

    if (gameData.frame % 600 === 0) {
        gameData.speed += 0.2;
    }

    const now = Date.now();
    const cooldownProgress = Math.min(1, (now - lastShootTime) / CONFIG.SHOOT_COOLDOWN);
    updateCooldownBar(cooldownProgress);

    animationId = requestAnimationFrame(gameLoop);
}

function startGame() {
    gameState = 'playing';
    initGame();
    
    document.getElementById('menuOverlay').classList.add('hidden');
    document.getElementById('pauseOverlay').classList.add('hidden');
    document.getElementById('gameOverOverlay').classList.add('hidden');
    
    gameLoop();
}

function pauseGame() {
    gameState = 'paused';
    cancelAnimationFrame(animationId);
    document.getElementById('pauseOverlay').classList.remove('hidden');
}

function resumeGame() {
    gameState = 'playing';
    document.getElementById('pauseOverlay').classList.add('hidden');
    gameLoop();
}

function endGame() {
    gameState = 'gameover';
    cancelAnimationFrame(animationId);
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalDestroyed').textContent = destroyed;
    
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('spaceRunnerHighScore', highScore);
        document.getElementById('highScore').textContent = highScore;
        document.getElementById('newHighScoreText').style.display = 'block';
    } else {
        document.getElementById('newHighScoreText').style.display = 'none';
    }
    
    document.getElementById('gameOverOverlay').classList.remove('hidden');
}

window.addEventListener('load', () => {
    initGame();
});
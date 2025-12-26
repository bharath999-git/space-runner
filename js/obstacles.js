// Obstacle, powerup, and bullet management

function createStars(canvasWidth, canvasHeight, count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            size: Math.random() * 2,
            speed: Math.random() * 2 + 1
        });
    }
    return stars;
}

function updateStars(stars, canvasHeight, canvasWidth) {
    stars.forEach(star => {
        star.y += star.speed;
        if (star.y > canvasHeight) {
            star.y = 0;
            star.x = Math.random() * canvasWidth;
        }
    });
}

function spawnObstacle(gameData, canvasWidth) {
    const types = ['asteroid', 'asteroid', 'enemy', 'blackhole'];
    const type = types[Math.floor(Math.random() * types.length)];
    const size = type === 'blackhole' ? 50 : (30 + Math.random() * 30);
    
    gameData.obstacles.push({
        x: Math.random() * (canvasWidth - size) + size / 2,
        y: -size,
        size: size,
        type: type,
        speed: gameData.speed + Math.random(),
        rotation: 0,
        hits: 0
    });
}

function updateObstacles(gameData, canvasWidth, canvasHeight) {
    gameData.obstacles = gameData.obstacles.filter(obs => {
        obs.y += obs.speed;
        if (obs.type === 'asteroid') {
            obs.rotation += 0.05;
        }
        return obs.y < canvasHeight + obs.size;
    });

    gameData.spawnTimer++;
    if (gameData.spawnTimer > gameData.spawnInterval) {
        spawnObstacle(gameData, canvasWidth);
        gameData.spawnTimer = 0;
        if (gameData.spawnInterval > CONFIG.MIN_SPAWN_INTERVAL) {
            gameData.spawnInterval -= 0.5;
        }
    }
}

function spawnPowerup(gameData, canvasWidth) {
    if (Math.random() < 0.01) {
        gameData.powerups.push({
            x: Math.random() * (canvasWidth - 20) + 10,
            y: -20,
            size: 20,
            speed: 2
        });
    }
}

function updatePowerups(gameData, canvasWidth, canvasHeight) {
    gameData.powerups = gameData.powerups.filter(p => {
        p.y += p.speed;
        return p.y < canvasHeight + p.size;
    });
    spawnPowerup(gameData, canvasWidth);
}

function updateBullets(bullets, canvasHeight) {
    for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= bullets[i].speed;
        
        if (bullets[i].y < -10) {
            bullets.splice(i, 1);
        }
    }
}
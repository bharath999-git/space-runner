// Player creation and management

function createPlayer(canvasWidth, canvasHeight) {
    return {
        x: canvasWidth / 2,
        y: canvasHeight - 100,
        width: CONFIG.PLAYER_WIDTH,
        height: CONFIG.PLAYER_HEIGHT,
        speed: CONFIG.PLAYER_SPEED,
        dx: 0,
        gravityX: 0,
        gravityY: 0
    };
}

function updatePlayer(player, keys, canvasWidth) {
    player.gravityX = 0;
    player.gravityY = 0;
    
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        player.dx = -player.speed;
    } else if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        player.dx = player.speed;
    } else {
        player.dx = 0;
    }

    player.x += player.dx + player.gravityX;
    player.y += player.gravityY;

    if (player.x < player.width / 2) {
        player.x = player.width / 2;
    }
    if (player.x > canvasWidth - player.width / 2) {
        player.x = canvasWidth - player.width / 2;
    }
    if (player.y < player.height / 2) {
        player.y = player.height / 2;
    }
    if (player.y > CONFIG.CANVAS_HEIGHT - player.height / 2) {
        player.y = CONFIG.CANVAS_HEIGHT - player.height / 2;
    }
}

function applyGravity(player, obstacles) {
    obstacles.forEach(obs => {
        if (obs.type === 'blackhole') {
            const dx = obs.x - player.x;
            const dy = obs.y - player.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < CONFIG.GRAVITY_RADIUS && distance > 0) {
                const force = CONFIG.GRAVITY_STRENGTH * (1 - distance / CONFIG.GRAVITY_RADIUS);
                player.gravityX += (dx / distance) * force;
                player.gravityY += (dy / distance) * force;
            }
        }
    });
}

function shootBullet(player, bullets) {
    bullets.push({
        x: player.x,
        y: player.y - player.height / 2,
        size: CONFIG.BULLET_SIZE,
        speed: CONFIG.BULLET_SPEED
    });
}
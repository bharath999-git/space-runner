// All rendering/drawing functions

function drawStars(ctx, stars) {
    ctx.fillStyle = '#ffffff';
    stars.forEach(star => {
        ctx.globalAlpha = 0.8;
        ctx.fillRect(star.x, star.y, star.size, star.size);
        ctx.globalAlpha = 1;
    });
}

function drawPlayer(ctx, player) {
    ctx.fillStyle = '#4f46e5';
    ctx.beginPath();
    ctx.ellipse(player.x, player.y, player.width / 2, player.height / 3, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#6366f1';
    ctx.beginPath();
    ctx.ellipse(player.x, player.y - 5, player.width / 3, player.height / 4, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#818cf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(player.x, player.y, player.width / 2 + 2, player.height / 3 + 2, 0, 0, Math.PI * 2);
    ctx.stroke();
}

function drawObstacle(ctx, obs) {
    if (obs.type === 'asteroid') {
        ctx.fillStyle = '#78716c';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const radius = obs.size / 2 + Math.sin(i + obs.rotation) * 5;
            const x = obs.x + Math.cos(angle) * radius;
            const y = obs.y + Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#57534e';
        ctx.lineWidth = 2;
        ctx.stroke();
        
    } else if (obs.type === 'enemy') {
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.ellipse(obs.x, obs.y, obs.size / 2, obs.size / 3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(obs.x, obs.y - 3, obs.size / 3, obs.size / 4, 0, 0, Math.PI * 2);
        ctx.fill();
        
    } else if (obs.type === 'blackhole') {
        const gradient = ctx.createRadialGradient(obs.x, obs.y, 0, obs.x, obs.y, obs.size / 2);
        gradient.addColorStop(0, '#000000');
        gradient.addColorStop(0.5, '#4c1d95');
        gradient.addColorStop(1, '#7c3aed');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(obs.x, obs.y, obs.size / 2, 0, Math.PI * 2);
        ctx.fill();
        
        if (obs.hits > 0) {
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(obs.x, obs.y, obs.size / 2 + 5, 0, Math.PI * 2);
            ctx.stroke();
            
            ctx.fillStyle = '#ef4444';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(obs.hits + '/' + CONFIG.BLACKHOLE_HITS, obs.x, obs.y + 5);
        }
        
        ctx.strokeStyle = 'rgba(124, 58, 237, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(obs.x, obs.y, CONFIG.GRAVITY_RADIUS, 0, Math.PI * 2);
        ctx.stroke();
    }
}

function drawPowerup(ctx, powerup) {
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(powerup.x, powerup.y, powerup.size / 2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(powerup.x - 5, powerup.y);
    ctx.lineTo(powerup.x + 5, powerup.y);
    ctx.moveTo(powerup.x, powerup.y - 5);
    ctx.lineTo(powerup.x, powerup.y + 5);
    ctx.stroke();
}

function drawBullet(ctx, bullet) {
    const gradient = ctx.createRadialGradient(
        bullet.x, bullet.y, 0,
        bullet.x, bullet.y, bullet.size
    );
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.5, '#6366f1');
    gradient.addColorStop(1, '#4f46e5');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(bullet.x, bullet.y, bullet.size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#6366f1';
    ctx.beginPath();
    ctx.arc(bullet.x, bullet.y, bullet.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(bullet.x, bullet.y, bullet.size / 2, 0, Math.PI * 2);
    ctx.fill();
}
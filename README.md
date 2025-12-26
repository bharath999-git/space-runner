---

## 📖 README.md 
```markdown
# 🚀 Space Runner - Enhanced Edition

A fast-paced space survival game with shooting mechanics and gravity physics!

## 🎮 How to Play

1. Open `index.html` in your web browser
2. Click "Start Game"
3. **Move**: Arrow Keys (← →) or A/D keys
4. **Shoot**: SPACE bar (energy bullets)
5. **Pause**: P key or ESC
6. Survive as long as possible!

## 🎯 Game Mechanics

### Obstacles
- **🪨 Asteroids**: Rotate and drift - destroy for 10 points
- **👾 Enemy UFOs**: Fast moving threats - destroy for 25 points
- **⚫ Black Holes**: Pull you in with gravity! Need 3 hits to destroy (100 points)

### Power System
- **💚 Green Orbs**: Collect for +50 points
- **🔫 Energy Bullets**: Unlimited ammo, 0.3s cooldown
- **⚫ Gravity Wells**: Black holes pull your UFO - fight the drift!

### Scoring
- Survival: +1 point every 10 frames
- Asteroid destroyed: +10 points
- Enemy UFO destroyed: +25 points
- Black hole destroyed: +100 points (3 hits required)
- Power-up collected: +50 points

## 🏗️ Professional File Structure
```
space-runner/
├── index.html          # Main HTML structure
├── css/
│   └── style.css       # All styling + animations
├── js/
│   ├── config.js       # Game constants & settings
│   ├── game.js         # Main loop, collisions, state
│   ├── player.js       # Movement, shooting, gravity
│   ├── obstacles.js    # Spawning & bullet management
│   └── render.js       # Canvas drawing functions
└── README.md           # This file
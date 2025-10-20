# Snake Game - Gulper.io Style

A premium snake game inspired by gulper.io, built with Phaser 3 and featuring smooth animations, neon glow effects, and fluid gameplay.

## 🎮 Controls

- **WASD** or **Arrow Keys** - Steer your snake
- **Shift** or **Spacebar** - Speed boost
- **R** - Restart game (after death)
- **G** - Grow snake (debug mode)

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The game will automatically open in your browser at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 📋 Features Implemented

### ✅ Step 1: Basic Snake Head with Controls
- Phaser 3 game setup with Vite
- Modular project structure
- 1280x720 canvas with 3840x3840 game world
- Glowing neon cyan snake head
- Smooth keyboard controls (WASD/Arrows)
- Angular velocity steering for smooth turns
- Speed boost mechanic (Shift/Spacebar)
- Camera following the player
- World boundaries

### ✅ Step 2: Smooth Snake Body
- **Position history tracking** - Records the head's path for body segments to follow
- **15 initial body segments** with neon glow effect
- **Smooth interpolation** - Body segments smoothly follow the head's trail
- **Perfect spacing** - Segments maintain consistent distance (12px)
- **Growth system** - Snake can grow dynamically
- **Boost visual feedback** - Entire snake glows brighter when boosting
- **Length display** - On-screen counter showing current length
- Modular Snake class (src/entities/Snake.js:1-217)

### ✅ Step 3: Food System with Particle Effects
- **100 glowing food orbs** scattered across the world
- **Three vibrant colors** - Magenta (#ff00ff), Yellow (#ffff00), Hot Pink (#ff0080)
- **Pulsing animation** - Orbs gently scale and rotate for visual appeal
- **Collision detection** - Distance-based collision between snake head and food
- **Particle explosions** - 12 particles burst outward when food is eaten
- **Auto-respawn** - New food spawns immediately to maintain 100 orbs
- **Snake growth** - +3 segments per food eaten
- **Score system** - +10 points per food eaten
- **Enhanced UI** - Length, Score, and Food count displays
- Modular Food class (src/entities/Food.js:1-105)
- FoodManager for spawning and collision (src/entities/FoodManager.js:1-93)

### ✅ Step 4: AI-Controlled Snakes
- **5 AI snakes** with unique colors (Orange, Green, Pink, Purple, Gold)
- **Smart food-seeking** - AI detects food within 300px and moves toward it
- **Wandering behavior** - Randomly changes direction when no food nearby
- **Dynamic growth** - AI snakes grow when they eat food
- **Competitive gameplay** - Race against AI to collect food
- **Smooth AI movement** - Uses same physics as player with adjusted speeds
- **Intelligent pathfinding** - Calculates shortest rotation to target
- **Spawns away from player** - AI snakes start at least 500px from player
- AISnake class extending Snake (src/entities/AISnake.js:1-161)

### ✅ Step 5: Collision Detection System
- **Player vs AI collision** - Hit an AI snake's body and you die
- **AI vs Player collision** - AI dies if it hits your body
- **AI vs AI collision** - AI snakes can kill each other
- **Distance-based detection** - 15px collision radius for precise hits
- **Skip first segments** - Prevents unfair self-collision on tight turns
- **Death particle explosions** - 30 colored particles + white ring effect
- **Camera shake on death** - Screen shake when player dies
- **Game over screen** - Shows final score and length
- **AI respawn system** - Dead AI snakes respawn after 3 seconds
- **Restart functionality** - Press R to restart after game over
- Collision methods in Snake class (src/entities/Snake.js:209-224)
- Death handlers in GameScene (src/scenes/GameScene.js:326-393)

### ✅ Step 6: Premium Visual Polish
- **Smooth continuous bodies** - Snakes rendered as flowing curves, not discrete circles
- **Catmull-Rom spline interpolation** - Ultra-smooth curves using Phaser's curve system
- **Multi-layer rendering** - Dark outline + glow layer + main body + bright center
- **14px body width** - Perfect thickness for visibility and collision
- **Dynamic Graphics API** - Body redrawn every frame for ultra-smooth animation
- **Professional appearance** - Matches premium .io game quality like gulper.io
- Smooth spline rendering (src/entities/Snake.js:106-161)

## 🎨 Design

The game features a classic neon aesthetic with:
- **Cyan** (#00ffff) - Player snake
- **Orange** (#ff6600) - AI snake 1
- **Green** (#00ff00) - AI snake 2
- **Pink** (#ff0099) - AI snake 3
- **Purple** (#9900ff) - AI snake 4
- **Gold** (#ffcc00) - AI snake 5
- **Magenta** (#ff00ff) - Food orbs
- **Yellow** (#ffff00) - Food orbs & score display
- **Hot Pink** (#ff0080) - Food orbs & food counter
- Dark background (#0a0a0a) for maximum glow effect

## 🏗️ Project Structure

```
snake/
├── src/
│   ├── main.js              # Entry point
│   ├── config.js            # Phaser configuration & constants
│   ├── scenes/
│   │   └── GameScene.js     # Main game scene with UI
│   └── entities/
│       ├── Snake.js         # Base snake entity with body segments
│       ├── AISnake.js       # AI-controlled snake behavior
│       ├── Food.js          # Food orb with animations
│       └── FoodManager.js   # Food spawning & collision
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies
```

## 🛠️ Tech Stack

- **Phaser 3** - Game engine
- **Vite** - Build tool and dev server
- **JavaScript (ES6 Modules)** - Modern JavaScript

## 📝 Notes

**ALL STEPS COMPLETE! 🎉**

You now have a **premium, production-quality snake game** inspired by gulper.io:

### ✨ Core Features:
- **Smooth continuous snake bodies** - Flowing curves like professional .io games
- **Physics-based movement** - Momentum, acceleration, and smooth turning
- **5 intelligent AI opponents** - Food-seeking behavior and competition
- **100 glowing food orbs** - Scattered across a massive 3840x3840 world
- **Complete collision system** - Player vs AI, AI vs AI detection
- **Particle effects** - Explosions when eating and dying
- **Dynamic respawning** - AI snakes respawn after 3 seconds
- **Game over & restart** - Full game loop with score tracking

### 🎨 Premium Polish:
- Catmull-Rom spline curve rendering for ultra-smooth bodies
- Multi-layer snake rendering (outline + glow + body + center)
- Neon glow effects on all elements
- Smooth camera following
- Professional gulper.io-style appearance

**The game is FULLY PLAYABLE with premium visuals!** 🐍✨🤖💥

import Phaser from 'phaser';
import { WORLD_WIDTH, WORLD_HEIGHT, AI_COUNT, COLLISION_RADIUS, RESPAWN_DELAY } from '../config.js';
import { SKINS, getSkin, getRandomAISkin } from '../config/skins.js';
import { FOOD_TYPES } from '../config/food.js';
import Snake from '../entities/Snake.js';
import AISnake from '../entities/AISnake.js';
import FoodManager from '../entities/FoodManager.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    // This is where you would load custom image files:

    // Snake head images (64x64px):
    // this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
    // this.load.image('snake-head-dragon', 'assets/images/snake-head-dragon.png');
    // this.load.image('snake-head-robot', 'assets/images/snake-head-robot.png');
    // this.load.image('snake-head-neon', 'assets/images/snake-head-neon.png');
    // this.load.image('snake-head-golden', 'assets/images/snake-head-golden.png');

    // Food orb images (36x36px):
    // this.load.image('food-orb-magenta', 'assets/images/food-orb-magenta.png');
    // this.load.image('food-orb-cyan', 'assets/images/food-orb-cyan.png');
    // this.load.image('food-orb-yellow', 'assets/images/food-orb-yellow.png');
    // this.load.image('food-orb-green', 'assets/images/food-orb-green.png');
    // this.load.image('food-orb-orange', 'assets/images/food-orb-orange.png');

    // For now, we'll generate textures procedurally as placeholders
    // You can replace these by adding PNG files to public/assets/images/
  }

  create() {
    // Generate placeholder head textures for all skins
    this.generateHeadTextures();

    // Generate placeholder food textures
    this.generateFoodTextures();

    // Set world bounds
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    // Create space gradient background
    this.createSpaceBackground();

    // Create grid background
    this.createGrid();

    // Create particle texture for food eat effects
    this.createParticleTexture();

    // Create crown texture for largest snake
    this.createCrownTexture();

    // Create the player snake at the center of the world with default skin
    const playerSkin = getSkin('default'); // You can change this to any skin!
    this.playerSnake = new Snake(
      this,
      WORLD_WIDTH / 2,
      WORLD_HEIGHT / 2,
      playerSkin
    );

    // Initialize food manager
    this.foodManager = new FoodManager(this);

    // Create AI snakes
    this.aiSnakes = [];
    this.spawnAISnakes();

    // Set up camera to follow the player snake's head
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.cameras.main.startFollow(this.playerSnake.head, true, 0.1, 0.1);

    // Set up keyboard controls
    this.setupControls();

    // Score tracking
    this.score = 0;
    this.foodEaten = 0;
    this.kills = 0;

    // Game state
    this.isPlayerDead = false;
    this.isPaused = false;

    // Track AI respawn timers
    this.aiRespawnTimers = [];

    // Create UI
    this.createUI();
  }

  createSpaceBackground() {
    // Create a space-themed gradient background
    const graphics = this.add.graphics();
    graphics.setDepth(-2000); // Behind everything including grid

    // Create gradient from deep blue/purple at top to dark blue/black at bottom
    const gradientSteps = 50;
    const stepHeight = WORLD_HEIGHT / gradientSteps;

    for (let i = 0; i < gradientSteps; i++) {
      const progress = i / gradientSteps;

      // Interpolate colors for space theme
      // Top: Deep space blue/purple (#0a0a2e)
      // Middle: Dark blue (#16213e)
      // Bottom: Very dark blue/black (#0f0f1e)
      const r = Math.floor(10 + progress * 5);
      const g = Math.floor(10 + Math.sin(progress * Math.PI) * 20);
      const b = Math.floor(46 - progress * 16);

      const color = (r << 16) | (g << 8) | b;

      graphics.fillStyle(color, 1.0);
      graphics.fillRect(0, i * stepHeight, WORLD_WIDTH, stepHeight + 1);
    }

    console.log('Space gradient background created');
  }

  createGrid() {
    // Create a faint white grid background for spatial awareness
    const graphics = this.add.graphics();
    graphics.setDepth(-1000); // Ensure it's behind everything

    // Grid settings
    const gridSize = 100; // Grid cell size in pixels
    const lineColor = 0xffffff; // White
    const lineAlpha = 0.08; // Very faint (8% opacity)
    const lineWidth = 1;

    // Set line style
    graphics.lineStyle(lineWidth, lineColor, lineAlpha);

    // Draw vertical lines
    for (let x = 0; x <= WORLD_WIDTH; x += gridSize) {
      graphics.moveTo(x, 0);
      graphics.lineTo(x, WORLD_HEIGHT);
    }

    // Draw horizontal lines
    for (let y = 0; y <= WORLD_HEIGHT; y += gridSize) {
      graphics.moveTo(0, y);
      graphics.lineTo(WORLD_WIDTH, y);
    }

    // Stroke all lines at once
    graphics.strokePath();

    console.log('Grid background created');
  }

  createParticleTexture() {
    // Create a small glowing particle texture
    const graphics = this.add.graphics();

    // Center at 6, 6 (half of 12x12 texture)
    const centerX = 6;
    const centerY = 6;

    // Outer glow
    graphics.fillStyle(0xffffff, 0.3);
    graphics.fillCircle(centerX, centerY, 6);

    graphics.fillStyle(0xffffff, 0.6);
    graphics.fillCircle(centerX, centerY, 4);

    // Core
    graphics.fillStyle(0xffffff, 1.0);
    graphics.fillCircle(centerX, centerY, 2);

    graphics.generateTexture('food_particle', 12, 12);
    graphics.destroy();
  }

  createCrownTexture() {
    // Create a golden crown texture (32x32)
    const graphics = this.add.graphics();
    const centerX = 16;
    const centerY = 16;

    // Gold color
    const goldColor = 0xFFD700;
    const darkGold = 0xDAA520;

    // Crown base (trapezoid shape)
    graphics.fillStyle(goldColor, 1.0);
    graphics.beginPath();
    graphics.moveTo(centerX - 10, centerY + 6); // bottom left
    graphics.lineTo(centerX - 12, centerY - 2); // top left
    graphics.lineTo(centerX + 12, centerY - 2); // top right
    graphics.lineTo(centerX + 10, centerY + 6); // bottom right
    graphics.closePath();
    graphics.fillPath();

    // Crown points (3 triangular points)
    graphics.fillStyle(goldColor, 1.0);
    // Left point
    graphics.fillTriangle(
      centerX - 10, centerY - 2,
      centerX - 6, centerY - 10,
      centerX - 2, centerY - 2
    );
    // Middle point
    graphics.fillTriangle(
      centerX - 2, centerY - 2,
      centerX, centerY - 12,
      centerX + 2, centerY - 2
    );
    // Right point
    graphics.fillTriangle(
      centerX + 2, centerY - 2,
      centerX + 6, centerY - 10,
      centerX + 10, centerY - 2
    );

    // Add jewels (small colored circles on crown points)
    graphics.fillStyle(0xFF0000, 1.0); // Red jewel
    graphics.fillCircle(centerX, centerY - 11, 2);

    graphics.fillStyle(0x0000FF, 1.0); // Blue jewels
    graphics.fillCircle(centerX - 6, centerY - 9, 1.5);
    graphics.fillCircle(centerX + 6, centerY - 9, 1.5);

    // Outline for definition
    graphics.lineStyle(1, darkGold, 1.0);
    graphics.strokeRect(centerX - 10, centerY - 2, 20, 8);

    graphics.generateTexture('crown', 32, 32);
    graphics.destroy();

    console.log('Crown texture created');
  }

  generateHeadTextures() {
    // Generate head textures for all skins
    // These are placeholders - replace by loading PNG files in preload()

    Object.values(SKINS).forEach(skin => {
      // Skip if texture already exists (loaded from file)
      if (this.textures.exists(skin.headTexture)) return;

      // Generate procedural head texture
      const graphics = this.add.graphics();
      const centerX = 32;
      const centerY = 32;

      // BLACK OUTLINE (draw first, so it's behind)
      graphics.fillStyle(0x000000, 0.9);
      graphics.fillCircle(centerX, centerY, 24);

      // Outer glow (reduced opacity for cleaner look)
      graphics.fillStyle(skin.glowColor, 0.1);
      graphics.fillCircle(centerX, centerY, 22);

      // Main head color
      graphics.fillStyle(skin.bodyColor, 1.0);
      graphics.fillCircle(centerX, centerY, 18);

      // Eyes with black outlines (positioned to the right - snake faces right)
      graphics.fillStyle(0x000000, 1.0);
      graphics.fillCircle(centerX + 10, centerY - 6, 5); // Top eye outline
      graphics.fillCircle(centerX + 10, centerY + 6, 5); // Bottom eye outline

      graphics.fillStyle(skin.eyeColor, 1.0);
      graphics.fillCircle(centerX + 10, centerY - 6, 4); // Top eye
      graphics.fillCircle(centerX + 10, centerY + 6, 4); // Bottom eye

      // Pupils
      graphics.fillStyle(skin.pupilColor, 1.0);
      graphics.fillCircle(centerX + 11, centerY - 6, 2);
      graphics.fillCircle(centerX + 11, centerY + 6, 2);

      // Generate texture (64x64)
      graphics.generateTexture(skin.headTexture, 64, 64);
      graphics.destroy();

      console.log(`Generated head texture: ${skin.headTexture}`);
    });
  }

  generateFoodTextures() {
    // Generate food textures for all food types
    // These are placeholders - replace by loading PNG files in preload()

    Object.values(FOOD_TYPES).forEach(foodType => {
      // Skip if texture already exists (loaded from file)
      if (this.textures.exists(foodType.texture)) return;

      // Generate procedural food texture
      const graphics = this.add.graphics();
      const centerX = 18; // Half of 36x36
      const centerY = 18;

      // Draw glowing neon orb with multiple layers
      // Outer glow (largest, most transparent)
      graphics.fillStyle(foodType.glowColor, 0.15);
      graphics.fillCircle(centerX, centerY, 18);

      graphics.fillStyle(foodType.color, 0.3);
      graphics.fillCircle(centerX, centerY, 14);

      graphics.fillStyle(foodType.color, 0.5);
      graphics.fillCircle(centerX, centerY, 10);

      graphics.fillStyle(foodType.color, 0.7);
      graphics.fillCircle(centerX, centerY, 7);

      // Core bright center
      graphics.fillStyle(foodType.color, 1.0);
      graphics.fillCircle(centerX, centerY, 4);

      // Generate texture (36x36)
      graphics.generateTexture(foodType.texture, 36, 36);
      graphics.destroy();

      console.log(`Generated food texture: ${foodType.texture}`);
    });
  }

  createUI() {
    // Create UI container
    const padding = 16;

    // Length display
    this.lengthText = this.add.text(padding, padding, '', {
      fontSize: '20px',
      fill: '#00ffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 4
    });
    this.lengthText.setScrollFactor(0);
    this.lengthText.setDepth(100);

    // Score display
    this.scoreText = this.add.text(padding, padding + 30, '', {
      fontSize: '18px',
      fill: '#ffff00',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 4
    });
    this.scoreText.setScrollFactor(0);
    this.scoreText.setDepth(100);

    // Food count display
    this.foodText = this.add.text(padding, padding + 55, '', {
      fontSize: '16px',
      fill: '#ff00ff',
      fontFamily: 'Arial',
      stroke: '#000000',
      strokeThickness: 3
    });
    this.foodText.setScrollFactor(0);
    this.foodText.setDepth(100);

    // Kill count display
    this.killsText = this.add.text(padding, padding + 75, '', {
      fontSize: '16px',
      fill: '#ff0000',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 3
    });
    this.killsText.setScrollFactor(0);
    this.killsText.setDepth(100);

    // Game over text (hidden by default)
    this.gameOverText = this.add.text(640, 300, '', {
      fontSize: '48px',
      fill: '#ff0000',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 6,
      align: 'center'
    });
    this.gameOverText.setOrigin(0.5);
    this.gameOverText.setScrollFactor(0);
    this.gameOverText.setDepth(200);
    this.gameOverText.setVisible(false);

    // Restart instruction text
    this.restartText = this.add.text(640, 380, 'Press R to Restart', {
      fontSize: '24px',
      fill: '#ffff00',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 4
    });
    this.restartText.setOrigin(0.5);
    this.restartText.setScrollFactor(0);
    this.restartText.setDepth(200);
    this.restartText.setVisible(false);

    // Pause text
    this.pauseText = this.add.text(640, 300, 'PAUSED\n\nPress P to Resume', {
      fontSize: '48px',
      fill: '#00ffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 6,
      align: 'center'
    });
    this.pauseText.setOrigin(0.5);
    this.pauseText.setScrollFactor(0);
    this.pauseText.setDepth(200);
    this.pauseText.setVisible(false);

    // Create radar/minimap
    this.createRadar();
  }

  createRadar() {
    // Radar dimensions and position (bottom-right corner)
    this.radarSize = 180;
    this.radarX = 1280 - this.radarSize - 16; // 16px from right edge
    this.radarY = 720 - this.radarSize - 16; // 16px from bottom edge

    // Create radar background
    this.radarBg = this.add.graphics();
    this.radarBg.setScrollFactor(0);
    this.radarBg.setDepth(90);

    // Semi-transparent dark background
    this.radarBg.fillStyle(0x000000, 0.7);
    this.radarBg.fillRect(this.radarX, this.radarY, this.radarSize, this.radarSize);

    // Border
    this.radarBg.lineStyle(2, 0x00ffff, 0.8);
    this.radarBg.strokeRect(this.radarX, this.radarY, this.radarSize, this.radarSize);

    // Create radar graphics for drawing dots
    this.radarGraphics = this.add.graphics();
    this.radarGraphics.setScrollFactor(0);
    this.radarGraphics.setDepth(91);

    console.log('Radar minimap created');
  }

  updateRadar() {
    // Clear previous radar dots
    this.radarGraphics.clear();

    // Calculate scale factor (world to radar)
    const scaleX = this.radarSize / WORLD_WIDTH;
    const scaleY = this.radarSize / WORLD_HEIGHT;

    // Draw player position (bright cyan dot)
    if (this.playerSnake && !this.isPlayerDead) {
      const playerRadarX = this.radarX + (this.playerSnake.head.x * scaleX);
      const playerRadarY = this.radarY + (this.playerSnake.head.y * scaleY);

      this.radarGraphics.fillStyle(0x00ffff, 1.0);
      this.radarGraphics.fillCircle(playerRadarX, playerRadarY, 4);
    }

    // Draw AI snakes (red dots)
    for (const aiSnake of this.aiSnakes) {
      const aiRadarX = this.radarX + (aiSnake.head.x * scaleX);
      const aiRadarY = this.radarY + (aiSnake.head.y * scaleY);

      this.radarGraphics.fillStyle(0xff0000, 0.8);
      this.radarGraphics.fillCircle(aiRadarX, aiRadarY, 3);
    }
  }

  spawnAISnakes() {
    for (let i = 0; i < AI_COUNT; i++) {
      // Random position, but not too close to player
      let x, y;
      let tooClose = true;

      while (tooClose) {
        x = Phaser.Math.Between(200, WORLD_WIDTH - 200);
        y = Phaser.Math.Between(200, WORLD_HEIGHT - 200);

        // Check distance from player
        const distanceFromPlayer = Phaser.Math.Distance.Between(
          x,
          y,
          WORLD_WIDTH / 2,
          WORLD_HEIGHT / 2
        );

        // Must be at least 500px away from player
        if (distanceFromPlayer > 500) {
          tooClose = false;
        }
      }

      // Create AI snake with random skin
      const aiSkin = getRandomAISkin();
      const aiSnake = new AISnake(this, x, y, aiSkin);

      this.aiSnakes.push(aiSnake);
    }

    console.log(`Spawned ${AI_COUNT} AI snakes with random skins`);
  }

  setupControls() {
    // Create keyboard input objects
    this.cursors = this.input.keyboard.createCursorKeys();

    // WASD keys and other controls
    this.keys = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      boost1: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      boost2: Phaser.Input.Keyboard.KeyCodes.SPACE,
      restart: Phaser.Input.Keyboard.KeyCodes.R,
      pause: Phaser.Input.Keyboard.KeyCodes.P,
      // Debug key to test growth
      grow: Phaser.Input.Keyboard.KeyCodes.G
    });

    // Debug: Press G to make the snake grow
    this.keys.grow.on('down', () => {
      if (!this.isPlayerDead) {
        this.playerSnake.grow(5);
        console.log(`Snake length: ${this.playerSnake.getLength()}`);
      }
    });

    // Restart key
    this.keys.restart.on('down', () => {
      if (this.isPlayerDead) {
        this.scene.restart();
      }
    });

    // Pause key
    this.keys.pause.on('down', () => {
      if (!this.isPlayerDead) {
        this.togglePause();
      }
    });
  }

  togglePause() {
    this.isPaused = !this.isPaused;

    if (this.isPaused) {
      console.log('Game paused');
      this.pauseText.setVisible(true);
    } else {
      console.log('Game resumed');
      this.pauseText.setVisible(false);
    }
  }

  update(time, delta) {
    if (!this.playerSnake) return;

    // Update radar (always update, even when paused, so we can see positions)
    this.updateRadar();

    // Don't update game if paused
    if (this.isPaused) return;

    // Only update player if alive
    if (!this.isPlayerDead) {
      // Update the player snake
      this.playerSnake.update();

      // Handle steering input
      const leftPressed = this.keys.left.isDown || this.cursors.left.isDown;
      const rightPressed = this.keys.right.isDown || this.cursors.right.isDown;
      this.playerSnake.handleSteering(leftPressed, rightPressed);

      // Handle speed boost input
      const boostPressed = this.keys.boost1.isDown || this.keys.boost2.isDown;
      this.playerSnake.handleSpeedBoost(boostPressed);

      // Check for food collisions with player
      const foodResult = this.foodManager.checkCollision(this.playerSnake);
      if (foodResult.eaten) {
        this.onFoodEaten(foodResult.points, foodResult.growthAmount);
      }

      // Check player collision with AI snakes
      this.checkPlayerCollisions();
    }

    // Update AI snakes
    for (let i = this.aiSnakes.length - 1; i >= 0; i--) {
      const aiSnake = this.aiSnakes[i];

      aiSnake.update();
      aiSnake.updateAI(time, this.foodManager);

      // Check if AI snake ate food
      const foodResult = this.foodManager.checkCollision(aiSnake);
      if (foodResult.eaten) {
        // AI snake grows
        aiSnake.grow(foodResult.growthAmount);
      }

      // Check AI collisions with player and other AI
      this.checkAICollisions(aiSnake, i);
    }

    // Update UI
    this.updateUI();

    // Update crown display for largest snake
    this.updateLargestSnake();
  }

  updateLargestSnake() {
    // Find the largest snake (player or AI)
    let largestSnake = this.playerSnake;
    let largestLength = this.isPlayerDead ? 0 : this.playerSnake.getLength();

    // Check AI snakes
    for (const aiSnake of this.aiSnakes) {
      const aiLength = aiSnake.getLength();
      if (aiLength > largestLength) {
        largestSnake = aiSnake;
        largestLength = aiLength;
      }
    }

    // Show crown on largest snake, hide on all others
    if (!this.isPlayerDead) {
      this.playerSnake.showCrown(largestSnake === this.playerSnake);
    }

    for (const aiSnake of this.aiSnakes) {
      aiSnake.showCrown(largestSnake === aiSnake);
    }
  }

  checkPlayerCollisions() {
    // Check if player head collides with any AI snake body
    for (const aiSnake of this.aiSnakes) {
      const collision = aiSnake.checkCollisionWithSegments(
        this.playerSnake.head.x,
        this.playerSnake.head.y,
        COLLISION_RADIUS
      );

      if (collision) {
        this.onPlayerDeath();
        return;
      }
    }
  }

  checkAICollisions(aiSnake, aiIndex) {
    // Check if AI head collides with player body
    if (!this.isPlayerDead) {
      const collisionWithPlayer = this.playerSnake.checkCollisionWithSegments(
        aiSnake.head.x,
        aiSnake.head.y,
        COLLISION_RADIUS
      );

      if (collisionWithPlayer) {
        this.onAIDeath(aiSnake, aiIndex, true); // true = killed by player
        return;
      }
    }

    // Check if AI head collides with other AI bodies
    for (let j = 0; j < this.aiSnakes.length; j++) {
      if (j === aiIndex) continue; // Skip self

      const otherAI = this.aiSnakes[j];
      const collisionWithAI = otherAI.checkCollisionWithSegments(
        aiSnake.head.x,
        aiSnake.head.y,
        COLLISION_RADIUS
      );

      if (collisionWithAI) {
        this.onAIDeath(aiSnake, aiIndex, false); // false = killed by other AI
        return;
      }
    }
  }

  onFoodEaten(points, growthAmount) {
    // Increase score
    this.score += points;

    // Track food eaten for width progression
    this.foodEaten++;

    // Grow the snake and update food count for width calculation
    this.playerSnake.grow(growthAmount);
    this.playerSnake.setFoodEaten(this.foodEaten);

    // Play a satisfying sound effect (we'll add audio later)
    // For now, just log to console
    console.log(`Food eaten! Score: ${this.score}, Length: ${this.playerSnake.getLength()}, Food eaten: ${this.foodEaten}`);
  }

  updateUI() {
    // Update all UI text
    if (this.playerSnake && !this.isPlayerDead) {
      this.lengthText.setText(`Length: ${this.playerSnake.getLength()}`);
      this.scoreText.setText(`Score: ${this.score}`);
      this.foodText.setText(`Food: ${this.foodManager.getFoodCount()}`);
      this.killsText.setText(`Kills: ${this.kills}`);
    }
  }

  onPlayerDeath() {
    console.log('Player died!');

    // Set player as dead
    this.isPlayerDead = true;

    // Destroy player snake (will trigger particles)
    this.playerSnake.destroy();

    // Show game over screen
    this.gameOverText.setText(`GAME OVER!\n\nFinal Score: ${this.score}\nLength: ${this.playerSnake.getLength()}\nKills: ${this.kills}`);
    this.gameOverText.setVisible(true);
    this.restartText.setVisible(true);

    // Camera shake effect
    this.cameras.main.shake(500, 0.01);
  }

  onAIDeath(aiSnake, aiIndex, killedByPlayer = false) {
    console.log('AI snake died!');

    // Increment kill count if player killed the AI
    if (killedByPlayer) {
      this.kills++;
      console.log(`Player kills: ${this.kills}`);
    }

    // Get the skin of the dead AI (or assign new random one)
    const skin = aiSnake.skin;

    // Destroy AI snake (will trigger particles)
    aiSnake.destroy();

    // Remove from array
    this.aiSnakes.splice(aiIndex, 1);

    // Schedule respawn
    this.time.delayedCall(RESPAWN_DELAY, () => {
      this.respawnAISnake(skin);
    });
  }

  respawnAISnake(skin) {
    // Find a random spawn location away from player
    let x, y;
    let validSpawn = false;

    while (!validSpawn) {
      x = Phaser.Math.Between(200, WORLD_WIDTH - 200);
      y = Phaser.Math.Between(200, WORLD_HEIGHT - 200);

      // Check distance from player (if alive)
      if (!this.isPlayerDead) {
        const distanceFromPlayer = Phaser.Math.Distance.Between(
          x,
          y,
          this.playerSnake.head.x,
          this.playerSnake.head.y
        );

        if (distanceFromPlayer > 500) {
          validSpawn = true;
        }
      } else {
        validSpawn = true;
      }
    }

    // Create new AI snake with same skin
    const aiSnake = new AISnake(this, x, y, skin);
    this.aiSnakes.push(aiSnake);

    console.log('AI snake respawned with skin:', skin.name);
  }
}

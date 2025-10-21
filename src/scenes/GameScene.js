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

    // Create grid background
    this.createGrid();

    // Create particle texture for food eat effects
    this.createParticleTexture();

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

    // Game state
    this.isPlayerDead = false;

    // Track AI respawn timers
    this.aiRespawnTimers = [];

    // Create UI
    this.createUI();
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

      // Outer glow
      graphics.fillStyle(skin.glowColor, 0.15);
      graphics.fillCircle(centerX, centerY, 32);

      graphics.fillStyle(skin.glowColor, 0.3);
      graphics.fillCircle(centerX, centerY, 28);

      graphics.fillStyle(skin.bodyColor, 0.5);
      graphics.fillCircle(centerX, centerY, 24);

      // Main head
      graphics.fillStyle(skin.bodyColor, 0.9);
      graphics.fillCircle(centerX, centerY, 20);

      graphics.fillStyle(skin.bodyColor, 1.0);
      graphics.fillCircle(centerX, centerY, 16);

      // Eyes (positioned to the right - snake faces right)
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

    // WASD keys
    this.keys = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      boost1: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      boost2: Phaser.Input.Keyboard.KeyCodes.SPACE,
      restart: Phaser.Input.Keyboard.KeyCodes.R,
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
  }

  update(time, delta) {
    if (!this.playerSnake) return;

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
        this.onAIDeath(aiSnake, aiIndex);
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
        this.onAIDeath(aiSnake, aiIndex);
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
    }
  }

  onPlayerDeath() {
    console.log('Player died!');

    // Set player as dead
    this.isPlayerDead = true;

    // Destroy player snake (will trigger particles)
    this.playerSnake.destroy();

    // Show game over screen
    this.gameOverText.setText(`GAME OVER!\n\nFinal Score: ${this.score}\nLength: ${this.playerSnake.getLength()}`);
    this.gameOverText.setVisible(true);
    this.restartText.setVisible(true);

    // Camera shake effect
    this.cameras.main.shake(500, 0.01);
  }

  onAIDeath(aiSnake, aiIndex) {
    console.log('AI snake died!');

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

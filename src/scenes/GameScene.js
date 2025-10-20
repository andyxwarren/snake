import Phaser from 'phaser';
import { WORLD_WIDTH, WORLD_HEIGHT, FOOD_GROWTH_AMOUNT, AI_COUNT, AI_COLORS, COLLISION_RADIUS, RESPAWN_DELAY } from '../config.js';
import Snake from '../entities/Snake.js';
import AISnake from '../entities/AISnake.js';
import FoodManager from '../entities/FoodManager.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // Set world bounds
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    // Create particle texture for food eat effects
    this.createParticleTexture();

    // Create the player snake at the center of the world
    this.playerSnake = new Snake(
      this,
      WORLD_WIDTH / 2,
      WORLD_HEIGHT / 2,
      0x00ffff // Cyan color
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

    // Game state
    this.isPlayerDead = false;

    // Track AI respawn timers
    this.aiRespawnTimers = [];

    // Create UI
    this.createUI();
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

      // Create AI snake with unique color
      const color = AI_COLORS[i];
      const aiSnake = new AISnake(this, x, y, color);

      this.aiSnakes.push(aiSnake);
    }

    console.log(`Spawned ${AI_COUNT} AI snakes`);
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
      if (this.foodManager.checkCollision(this.playerSnake)) {
        this.onFoodEaten();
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
      if (this.foodManager.checkCollision(aiSnake)) {
        // AI snake grows
        aiSnake.grow(FOOD_GROWTH_AMOUNT);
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

  onFoodEaten() {
    // Increase score
    this.score += 10;

    // Grow the snake
    this.playerSnake.grow(FOOD_GROWTH_AMOUNT);

    // Play a satisfying sound effect (we'll add audio later)
    // For now, just log to console
    console.log(`Food eaten! Score: ${this.score}, Length: ${this.playerSnake.getLength()}`);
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

    // Get the color of the dead AI
    const color = aiSnake.color;

    // Destroy AI snake (will trigger particles)
    aiSnake.destroy();

    // Remove from array
    this.aiSnakes.splice(aiIndex, 1);

    // Schedule respawn
    this.time.delayedCall(RESPAWN_DELAY, () => {
      this.respawnAISnake(color);
    });
  }

  respawnAISnake(color) {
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

    // Create new AI snake
    const aiSnake = new AISnake(this, x, y, color);
    this.aiSnakes.push(aiSnake);

    console.log('AI snake respawned!');
  }
}

import Phaser from 'phaser';
import { SNAKE_SPEED, SNAKE_BOOST_SPEED, SNAKE_TURN_SPEED } from '../config.js';

export default class Snake {
  constructor(scene, x, y, color = 0x00ffff) {
    this.scene = scene;
    this.color = color;

    // Movement properties
    this.currentSpeed = SNAKE_SPEED;
    this.isBoosting = false;

    // Body properties - ENHANCED
    this.bodyWidth = 24; // Increased from 14 for better visibility
    this.segmentSpacing = 2; // Decreased from 4 for smoother curves
    this.bodyLength = 80; // Increased for smoother appearance

    // Position history for smooth following
    this.positionHistory = [];
    this.historyMaxLength = 500;

    // Create graphics for body rendering
    this.bodyGraphics = this.scene.add.graphics();
    this.bodyGraphics.setDepth(-1); // Behind the head

    // Create the head
    this.createHead(x, y);
  }

  createHead(x, y) {
    // Create a larger, more prominent head
    const graphics = this.scene.add.graphics();

    // Center the graphics at 30, 30 (half of 60x60 texture)
    const centerX = 30;
    const centerY = 30;

    // Outer glow (largest, most transparent)
    graphics.fillStyle(this.color, 0.15);
    graphics.fillCircle(centerX, centerY, 30);

    graphics.fillStyle(this.color, 0.3);
    graphics.fillCircle(centerX, centerY, 26);

    graphics.fillStyle(this.color, 0.5);
    graphics.fillCircle(centerX, centerY, 22);

    graphics.fillStyle(this.color, 0.7);
    graphics.fillCircle(centerX, centerY, 18);

    // Main head body
    graphics.fillStyle(this.color, 0.9);
    graphics.fillCircle(centerX, centerY, 14);

    // Bright center
    graphics.fillStyle(this.color, 1.0);
    graphics.fillCircle(centerX, centerY, 10);

    // Add eyes for direction indication (pointing right by default)
    // White part of eyes
    graphics.fillStyle(0xffffff, 1.0);
    graphics.fillCircle(centerX + 8, centerY - 5, 3); // Top right eye
    graphics.fillCircle(centerX + 8, centerY + 5, 3); // Bottom right eye

    // Eye pupils (looking forward)
    graphics.fillStyle(0x000000, 1.0);
    graphics.fillCircle(centerX + 9, centerY - 5, 1.5);
    graphics.fillCircle(centerX + 9, centerY + 5, 1.5);

    // Generate texture
    const textureName = `snakeHead_${this.color}_${Date.now()}`;
    graphics.generateTexture(textureName, 60, 60);
    graphics.destroy();

    // Create the head sprite
    this.head = this.scene.physics.add.sprite(x, y, textureName);
    this.head.setCollideWorldBounds(true);
    this.head.setBounce(0);
    this.head.setDamping(false);
    this.head.setMaxVelocity(SNAKE_BOOST_SPEED);
    this.head.setDepth(1); // In front of body

    // Start moving forward
    this.scene.physics.velocityFromRotation(
      this.head.rotation,
      SNAKE_SPEED,
      this.head.body.velocity
    );

    // Initialize position history
    for (let i = 0; i < this.bodyLength; i++) {
      this.positionHistory.push({
        x: this.head.x,
        y: this.head.y
      });
    }
  }

  grow(amount = 15) {
    // Add more segments to the snake
    this.bodyLength += amount;
  }

  update() {
    // Record current head position
    this.positionHistory.unshift({
      x: this.head.x,
      y: this.head.y
    });

    // Limit history length
    if (this.positionHistory.length > this.bodyLength) {
      this.positionHistory.length = this.bodyLength;
    }

    // Render the body
    this.renderBody();

    // Keep the snake moving forward at current speed
    this.scene.physics.velocityFromRotation(
      this.head.rotation,
      this.currentSpeed,
      this.head.body.velocity
    );
  }

  renderBody() {
    // Clear previous frame
    this.bodyGraphics.clear();

    // Need at least 2 points to draw
    if (this.positionHistory.length < 2) return;

    // Sample points for smooth rendering
    const sampleRate = Math.max(1, Math.floor(this.segmentSpacing));
    const points = [];

    for (let i = 0; i < this.positionHistory.length; i += sampleRate) {
      points.push(this.positionHistory[i]);
    }

    // Make sure we have enough points
    if (points.length < 2) return;

    // Draw multiple layers with tapered tail effect
    this.drawBodyWithTaper(points);
  }

  drawBodyWithTaper(points) {
    if (points.length < 2) return;

    // Create smooth spline curve ONCE
    const path = new Phaser.Curves.Spline(points);
    const smoothPoints = path.getSpacedPoints(Math.min(points.length * 2, 100));

    if (smoothPoints.length < 2) return;

    // Draw circles at each point with decreasing size (simple and effective)
    for (let i = 0; i < smoothPoints.length; i++) {
      const point = smoothPoints[i];

      // Calculate taper factor (1 at head, 0.4 at tail)
      const taperFactor = 1 - (i / smoothPoints.length) * 0.6;

      // Draw multiple layers for each point
      // Dark outline
      this.bodyGraphics.fillStyle(0x000000, 0.6);
      this.bodyGraphics.fillCircle(point.x, point.y, (this.bodyWidth / 2 + 3) * taperFactor);

      // Outer glow
      this.bodyGraphics.fillStyle(this.color, 0.3);
      this.bodyGraphics.fillCircle(point.x, point.y, (this.bodyWidth / 2 + 1) * taperFactor);

      // Main body
      this.bodyGraphics.fillStyle(this.color, 0.95);
      this.bodyGraphics.fillCircle(point.x, point.y, (this.bodyWidth / 2) * taperFactor);

      // Bright center
      this.bodyGraphics.fillStyle(this.color, 1.0);
      this.bodyGraphics.fillCircle(point.x, point.y, (this.bodyWidth / 2 * 0.6) * taperFactor);

      // Ultra bright core
      this.bodyGraphics.fillStyle(0xffffff, 0.7);
      this.bodyGraphics.fillCircle(point.x, point.y, (this.bodyWidth / 2 * 0.3) * taperFactor);
    }
  }

  handleSteering(leftPressed, rightPressed) {
    // Reset angular velocity
    this.head.setAngularVelocity(0);

    if (leftPressed) {
      this.head.setAngularVelocity(-SNAKE_TURN_SPEED);
    } else if (rightPressed) {
      this.head.setAngularVelocity(SNAKE_TURN_SPEED);
    }
  }

  handleSpeedBoost(boostPressed) {
    if (boostPressed && !this.isBoosting) {
      // Start boosting
      this.isBoosting = true;
      this.currentSpeed = SNAKE_BOOST_SPEED;

      // Add visual feedback - make the head glow brighter
      this.head.setTint(0xffffff);
      this.head.setScale(1.15); // Slightly larger when boosting

      // Add boost particle trail
      this.createBoostTrail();
    } else if (!boostPressed && this.isBoosting) {
      // Stop boosting
      this.isBoosting = false;
      this.currentSpeed = SNAKE_SPEED;

      // Remove visual feedback
      this.head.clearTint();
      this.head.setScale(1.0);

      // Stop boost trail
      if (this.boostEmitter) {
        this.boostEmitter.stop();
        this.scene.time.delayedCall(500, () => {
          if (this.boostEmitter) {
            this.boostEmitter.destroy();
            this.boostEmitter = null;
          }
        });
      }
    }

    // Update boost trail position
    if (this.isBoosting && this.boostEmitter) {
      this.boostEmitter.setPosition(this.head.x, this.head.y);
    }
  }

  createBoostTrail() {
    // Create particle trail effect during boost
    if (this.boostEmitter) {
      this.boostEmitter.destroy();
    }

    this.boostEmitter = this.scene.add.particles(this.head.x, this.head.y, 'food_particle', {
      speed: { min: 20, max: 60 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.4, end: 0 },
      alpha: { start: 0.8, end: 0 },
      tint: this.color,
      lifespan: 300,
      frequency: 30,
      blendMode: 'ADD'
    });

    this.boostEmitter.setDepth(0);
  }

  getLength() {
    return this.bodyLength;
  }

  checkCollisionWithSegments(x, y, collisionRadius) {
    // Check if a point (x, y) collides with any body segment
    // Skip the first few segments to prevent self-collision on tight turns
    const skipSegments = 15;

    for (let i = skipSegments; i < this.positionHistory.length; i += 3) {
      const segment = this.positionHistory[i];
      const distance = Phaser.Math.Distance.Between(x, y, segment.x, segment.y);

      if (distance < collisionRadius + this.bodyWidth / 2) {
        return true;
      }
    }

    return false;
  }

  createDeathParticles() {
    // Create explosion particles at head position
    const particles = this.scene.add.particles(this.head.x, this.head.y, 'food_particle', {
      speed: { min: 100, max: 300 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.2, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: this.color,
      lifespan: 1200,
      quantity: 40,
      blendMode: 'ADD',
      gravityY: 0
    });

    // Create ring explosion effect
    const ringParticles = this.scene.add.particles(this.head.x, this.head.y, 'food_particle', {
      speed: { min: 150, max: 250 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.0, end: 0 },
      alpha: { start: 0.9, end: 0 },
      tint: 0xffffff,
      lifespan: 1000,
      quantity: 25,
      blendMode: 'ADD',
      gravityY: 0
    });

    // Auto-destroy particle emitters after animation
    this.scene.time.delayedCall(1500, () => {
      particles.destroy();
      ringParticles.destroy();
    });
  }

  destroy() {
    // Create death particles
    this.createDeathParticles();

    // Destroy boost emitter if active
    if (this.boostEmitter) {
      this.boostEmitter.destroy();
      this.boostEmitter = null;
    }

    // Clean up graphics and head
    this.bodyGraphics.destroy();
    this.head.destroy();
    this.positionHistory = [];
  }
}

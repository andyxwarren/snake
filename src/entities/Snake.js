import Phaser from 'phaser';
import { SNAKE_SPEED, SNAKE_BOOST_SPEED, SNAKE_TURN_SPEED } from '../config.js';

export default class Snake {
  constructor(scene, x, y, skin) {
    this.scene = scene;
    this.skin = skin; // Store the entire skin object
    this.color = skin.bodyColor; // Body color
    this.glowColor = skin.glowColor; // Glow color
    this.trailColor = skin.trailColor; // Trail effect color

    // Movement properties
    this.currentSpeed = SNAKE_SPEED;
    this.isBoosting = false;

    // Body properties - Discrete segments
    this.baseWidth = 20; // Base segment diameter
    this.widthIncrement = 4; // Width increase per 20 food
    this.foodEaten = 0; // Track food eaten for width progression
    this.segmentSpacing = 18; // Distance between segment centers

    // Discrete segments array (each segment has {x, y})
    this.segments = [];

    // Create graphics for body rendering
    this.bodyGraphics = this.scene.add.graphics();
    this.bodyGraphics.setDepth(-1); // Behind the head

    // Create the head
    this.createHead(x, y);
  }

  createHead(x, y) {
    // Use the pre-generated head texture from the skin
    // If you add a PNG file with this name to public/assets/images/,
    // it will be used instead of the procedural texture

    // Create the head sprite using the skin's head texture
    this.head = this.scene.physics.add.sprite(x, y, this.skin.headTexture);
    this.head.setCollideWorldBounds(true);
    this.head.setBounce(0);
    this.head.setDamping(false);
    this.head.setMaxVelocity(SNAKE_BOOST_SPEED);
    this.head.setDepth(1); // In front of body

    // Create crown sprite (hidden by default)
    this.crown = this.scene.add.sprite(x, y, 'crown');
    this.crown.setDepth(2); // Above head
    this.crown.setVisible(false);
    this.crown.setScale(0.8);

    // Start moving forward
    this.scene.physics.velocityFromRotation(
      this.head.rotation,
      SNAKE_SPEED,
      this.head.body.velocity
    );

    // Initialize with 3 body segments behind the head
    for (let i = 1; i <= 3; i++) {
      this.segments.push({
        x: this.head.x - (i * this.segmentSpacing),
        y: this.head.y
      });
    }
  }

  grow(amount = 1) {
    // Add discrete segments to the tail
    for (let i = 0; i < amount; i++) {
      // Add new segment at the position of the last segment
      const lastSegment = this.segments[this.segments.length - 1];
      if (lastSegment) {
        this.segments.push({
          x: lastSegment.x,
          y: lastSegment.y
        });
      }
    }
  }

  setFoodEaten(count) {
    // Update food eaten count for width calculation
    this.foodEaten = count;
    const newWidth = this.getCurrentWidth();
    console.log(`Food eaten: ${count}, Current width: ${newWidth}px`);
  }

  getCurrentWidth() {
    // Calculate current segment width based on food eaten
    // 20px base + 4px per 20 food eaten
    const widthTier = Math.floor(this.foodEaten / 20);
    return this.baseWidth + (widthTier * this.widthIncrement);
  }

  update() {
    // Update segment positions to follow the head and previous segments
    this.updateSegments();

    // Render the body with discrete circles
    this.renderBody();

    // Update head scale based on width progression
    this.updateHeadScale();

    // Update crown position to follow head
    this.updateCrown();

    // Keep the snake moving forward at current speed
    this.scene.physics.velocityFromRotation(
      this.head.rotation,
      this.currentSpeed,
      this.head.body.velocity
    );
  }

  updateCrown() {
    // Position crown above the head
    this.crown.x = this.head.x;
    this.crown.y = this.head.y - 25; // Above the head
    this.crown.rotation = this.head.rotation; // Rotate with head
  }

  showCrown(show) {
    this.crown.setVisible(show);
  }

  updateSegments() {
    // Each segment follows the one in front of it
    if (this.segments.length === 0) return;

    // First segment follows the head
    let targetX = this.head.x;
    let targetY = this.head.y;

    for (let i = 0; i < this.segments.length; i++) {
      const segment = this.segments[i];

      // Calculate direction to target (previous segment or head)
      const dx = targetX - segment.x;
      const dy = targetY - segment.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Only move if distance exceeds spacing
      if (distance > this.segmentSpacing) {
        const angle = Math.atan2(dy, dx);
        segment.x = targetX - Math.cos(angle) * this.segmentSpacing;
        segment.y = targetY - Math.sin(angle) * this.segmentSpacing;
      }

      // This segment becomes the target for the next segment
      targetX = segment.x;
      targetY = segment.y;
    }
  }

  updateHeadScale() {
    // Scale head proportionally to current width
    const currentWidth = this.getCurrentWidth();
    const scale = currentWidth / this.baseWidth;

    // Only update scale if not boosting (boosting sets scale to 1.15)
    if (!this.isBoosting) {
      this.head.setScale(scale);
    } else {
      // When boosting, apply both boost and width scale
      this.head.setScale(scale * 1.15);
    }
  }

  renderBody() {
    // Clear previous frame
    this.bodyGraphics.clear();

    // Get current width for all segments
    const currentWidth = this.getCurrentWidth();
    const baseRadius = currentWidth / 2;

    // Create pulsating effect using scene time
    const time = this.scene.time.now;
    const pulseSpeed = 3500; // 3.5 second cycle (slower)
    const pulseAmount = 0.2; // 20% size variation (more pronounced)
    const pulse = 1 + Math.sin(time / pulseSpeed * Math.PI * 2) * pulseAmount;

    // Draw each segment as a discrete circle with outline
    for (let i = 0; i < this.segments.length; i++) {
      const segment = this.segments[i];

      // Apply pulse effect
      const radius = baseRadius * pulse;

      // Draw BLACK OUTLINE first (larger circle) - 4px for better visual separation
      this.bodyGraphics.lineStyle(4, 0x000000, 0.9);
      this.bodyGraphics.fillStyle(this.color, 1.0);
      this.bodyGraphics.fillCircle(segment.x, segment.y, radius);
      this.bodyGraphics.strokeCircle(segment.x, segment.y, radius);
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
      // Scale is handled in updateHeadScale()

      // Add boost particle trail
      this.createBoostTrail();
    } else if (!boostPressed && this.isBoosting) {
      // Stop boosting
      this.isBoosting = false;
      this.currentSpeed = SNAKE_SPEED;

      // Remove visual feedback
      this.head.clearTint();
      // Scale is handled in updateHeadScale()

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
    // Create particle trail effect during boost using skin's trail color
    if (this.boostEmitter) {
      this.boostEmitter.destroy();
    }

    this.boostEmitter = this.scene.add.particles(this.head.x, this.head.y, 'food_particle', {
      speed: { min: 20, max: 60 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.5, end: 0 },
      alpha: { start: 0.9, end: 0 },
      tint: this.trailColor, // Use skin's trail color
      lifespan: 400,
      frequency: 25,
      blendMode: 'ADD'
    });

    this.boostEmitter.setDepth(0);
  }

  getLength() {
    // Return number of segments + head
    return this.segments.length + 1;
  }

  checkCollisionWithSegments(x, y, collisionRadius) {
    // Check if a point (x, y) collides with any body segment
    // Skip the first few segments to prevent self-collision on tight turns
    const skipSegments = 2;
    const currentWidth = this.getCurrentWidth();

    for (let i = skipSegments; i < this.segments.length; i++) {
      const segment = this.segments[i];
      const distance = Phaser.Math.Distance.Between(x, y, segment.x, segment.y);

      if (distance < collisionRadius + currentWidth / 2) {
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

    // Clean up graphics, crown, and head
    this.bodyGraphics.destroy();
    this.crown.destroy();
    this.head.destroy();
    this.segments = [];
  }
}

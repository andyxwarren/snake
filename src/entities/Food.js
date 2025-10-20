import Phaser from 'phaser';

export default class Food {
  constructor(scene, x, y, color) {
    this.scene = scene;
    this.color = color;

    // Create the food sprite
    this.sprite = this.createFoodSprite(x, y);

    // Add floating animation
    this.addFloatingAnimation();
  }

  createFoodSprite(x, y) {
    // Create a graphics object for the food orb
    const graphics = this.scene.add.graphics();

    // Center the graphics at 18, 18 (half of 36x36 texture)
    const centerX = 18;
    const centerY = 18;

    // Draw glowing neon orb with multiple layers
    // Outer glow (largest, most transparent)
    graphics.fillStyle(this.color, 0.15);
    graphics.fillCircle(centerX, centerY, 18);

    graphics.fillStyle(this.color, 0.3);
    graphics.fillCircle(centerX, centerY, 14);

    graphics.fillStyle(this.color, 0.5);
    graphics.fillCircle(centerX, centerY, 10);

    graphics.fillStyle(this.color, 0.7);
    graphics.fillCircle(centerX, centerY, 7);

    // Core bright center
    graphics.fillStyle(this.color, 1.0);
    graphics.fillCircle(centerX, centerY, 4);

    // Generate unique texture name
    const textureName = `food_${this.color}_${Math.random()}`;
    graphics.generateTexture(textureName, 36, 36);
    graphics.destroy();

    // Create the food sprite
    const sprite = this.scene.add.sprite(x, y, textureName);
    sprite.setDepth(-2); // Behind snake segments

    return sprite;
  }

  addFloatingAnimation() {
    // Add gentle pulsing effect
    this.scene.tweens.add({
      targets: this.sprite,
      scale: { from: 1.0, to: 1.15 },
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Add subtle rotation
    this.scene.tweens.add({
      targets: this.sprite,
      angle: 360,
      duration: 3000,
      repeat: -1,
      ease: 'Linear'
    });
  }

  createEatParticles() {
    // Create particle effect when food is eaten
    const particles = this.scene.add.particles(this.sprite.x, this.sprite.y, 'food_particle', {
      speed: { min: 50, max: 150 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.6, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: this.color,
      lifespan: 600,
      quantity: 12,
      blendMode: 'ADD'
    });

    // Auto-destroy particle emitter after animation
    this.scene.time.delayedCall(800, () => {
      particles.destroy();
    });
  }

  getPosition() {
    return { x: this.sprite.x, y: this.sprite.y };
  }

  destroy() {
    // Clean up tweens
    this.scene.tweens.killTweensOf(this.sprite);

    // Create eat particles
    this.createEatParticles();

    // Destroy sprite
    this.sprite.destroy();
  }
}

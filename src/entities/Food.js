import Phaser from 'phaser';

export default class Food {
  constructor(scene, x, y, foodType) {
    this.scene = scene;
    this.foodType = foodType; // Store entire food type object
    this.color = foodType.color;
    this.glowColor = foodType.glowColor;
    this.points = foodType.points;
    this.growthAmount = foodType.growthAmount;

    // Create the food sprite using the pre-generated texture
    this.sprite = this.createFoodSprite(x, y);

    // Add floating animation
    this.addFloatingAnimation();
  }

  createFoodSprite(x, y) {
    // Use the pre-generated texture from the food type
    // If you add a PNG file with this name to public/assets/images/,
    // it will be used instead of the procedural texture

    // Create the food sprite using the food type's texture
    const sprite = this.scene.add.sprite(x, y, this.foodType.texture);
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
    // Create dramatic multi-layered particle explosion when food is eaten
    const x = this.sprite.x;
    const y = this.sprite.y;

    // Layer 1: Fast explosive burst (main explosion)
    const explosionParticles = this.scene.add.particles(x, y, 'food_particle', {
      speed: { min: 200, max: 400 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.2, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: this.color,
      lifespan: 800,
      quantity: 30,
      blendMode: 'ADD',
      gravityY: 0
    });

    // Layer 2: Shockwave ring
    const ringParticles = this.scene.add.particles(x, y, 'food_particle', {
      speed: { min: 150, max: 250 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.5, end: 0 },
      alpha: { start: 0.8, end: 0 },
      tint: 0xffffff,
      lifespan: 600,
      quantity: 20,
      blendMode: 'ADD',
      gravityY: 0
    });

    // Layer 3: Slow glowing particles
    const glowParticles = this.scene.add.particles(x, y, 'food_particle', {
      speed: { min: 30, max: 80 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.8, end: 0 },
      alpha: { start: 0.9, end: 0 },
      tint: this.glowColor,
      lifespan: 1000,
      quantity: 15,
      blendMode: 'ADD',
      gravityY: 0
    });

    // Layer 4: Sparkles
    const sparkles = this.scene.add.particles(x, y, 'food_particle', {
      speed: { min: 100, max: 300 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.4, end: 0 },
      alpha: { start: 1, end: 0 },
      tint: 0xffffff,
      lifespan: 500,
      quantity: 25,
      blendMode: 'ADD',
      gravityY: 0
    });

    // Auto-destroy all particle emitters after animation
    this.scene.time.delayedCall(1200, () => {
      explosionParticles.destroy();
      ringParticles.destroy();
      glowParticles.destroy();
      sparkles.destroy();
    });
  }

  getPosition() {
    return { x: this.sprite.x, y: this.sprite.y };
  }

  getCollisionRadius() {
    // Base radius is 18px (half of 36px texture)
    // The outer glow extends to the full 18px radius
    // Account for current scale from pulse animation
    const baseRadius = 18;
    const currentScale = this.sprite.scale;

    // Add a small buffer to include the full glow gradient
    // and account for snake head size overlap
    const buffer = 24;

    return (baseRadius * currentScale) + buffer;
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

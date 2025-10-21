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

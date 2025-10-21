import Phaser from 'phaser';
import Food from './Food.js';
import { getRandomFoodType } from '../config/food.js';
import { WORLD_WIDTH, WORLD_HEIGHT, FOOD_COUNT, FOOD_COLLISION_RADIUS } from '../config.js';

export default class FoodManager {
  constructor(scene) {
    this.scene = scene;
    this.foodItems = [];
    this.spawnMargin = 100; // Keep food away from edges

    // Spawn initial food
    this.spawnInitialFood();
  }

  spawnInitialFood() {
    for (let i = 0; i < FOOD_COUNT; i++) {
      this.spawnFood();
    }
  }

  spawnFood() {
    // Random position within world bounds
    const x = Phaser.Math.Between(
      this.spawnMargin,
      WORLD_WIDTH - this.spawnMargin
    );
    const y = Phaser.Math.Between(
      this.spawnMargin,
      WORLD_HEIGHT - this.spawnMargin
    );

    // Random food type from pool
    const foodType = getRandomFoodType();

    // Create food item
    const food = new Food(this.scene, x, y, foodType);
    this.foodItems.push(food);

    return food;
  }

  checkCollision(snake) {
    // Check if snake head overlaps with any food
    const headX = snake.head.x;
    const headY = snake.head.y;

    for (let i = this.foodItems.length - 1; i >= 0; i--) {
      const food = this.foodItems[i];
      const foodPos = food.getPosition();

      // Get dynamic collision radius that matches current food scale
      // This accounts for the pulsing animation at all times
      const collisionDistance = food.getCollisionRadius();

      // Calculate distance between snake head and food
      const distance = Phaser.Math.Distance.Between(
        headX,
        headY,
        foodPos.x,
        foodPos.y
      );

      if (distance < collisionDistance) {
        // Food eaten! Store food properties before destroying
        const growthAmount = food.growthAmount;
        const points = food.points;

        // Handle food eaten
        this.onFoodEaten(food, i);

        // Return food properties for scoring/growth
        return { eaten: true, growthAmount, points };
      }
    }

    return { eaten: false };
  }

  onFoodEaten(food, index) {
    // Remove from array
    this.foodItems.splice(index, 1);

    // Destroy food (will trigger particles)
    food.destroy();

    // Spawn a new food to maintain count
    this.spawnFood();
  }

  getFoodCount() {
    return this.foodItems.length;
  }

  destroy() {
    // Clean up all food items
    this.foodItems.forEach(food => {
      this.scene.tweens.killTweensOf(food.sprite);
      food.sprite.destroy();
    });
    this.foodItems = [];
  }
}

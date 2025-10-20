import Phaser from 'phaser';
import Snake from './Snake.js';
import { AI_SPEED, AI_TURN_SPEED, AI_DETECTION_RANGE, AI_WANDER_TIME } from '../config.js';

export default class AISnake extends Snake {
  constructor(scene, x, y, color) {
    super(scene, x, y, color);

    // Override speed for AI
    this.currentSpeed = AI_SPEED;
    this.turnSpeed = AI_TURN_SPEED;

    // AI behavior properties
    this.targetFood = null;
    this.wanderDirection = 0; // -1 = left, 0 = straight, 1 = right
    this.lastWanderChange = 0;
    this.wanderChangeInterval = AI_WANDER_TIME;

    // AI state
    this.isAI = true;
  }

  updateAI(time, foodManager) {
    // Find nearest food within detection range
    this.targetFood = this.findNearestFood(foodManager);

    if (this.targetFood) {
      // Food-seeking behavior
      this.seekFood();
    } else {
      // Wandering behavior
      this.wander(time);
    }

    // Apply the movement
    this.applyMovement();
  }

  findNearestFood(foodManager) {
    let nearestFood = null;
    let nearestDistance = AI_DETECTION_RANGE;

    for (const food of foodManager.foodItems) {
      const foodPos = food.getPosition();
      const distance = Phaser.Math.Distance.Between(
        this.head.x,
        this.head.y,
        foodPos.x,
        foodPos.y
      );

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestFood = food;
      }
    }

    return nearestFood;
  }

  seekFood() {
    // Calculate angle to food
    const foodPos = this.targetFood.getPosition();
    const angleToFood = Phaser.Math.Angle.Between(
      this.head.x,
      this.head.y,
      foodPos.x,
      foodPos.y
    );

    // Get current heading
    const currentAngle = this.head.rotation;

    // Calculate shortest rotation direction
    let angleDiff = angleToFood - currentAngle;

    // Normalize angle difference to -PI to PI
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

    // Determine turn direction
    const turnThreshold = 0.1; // Deadzone to prevent jittering

    if (angleDiff > turnThreshold) {
      // Turn right
      this.head.setAngularVelocity(this.turnSpeed);
    } else if (angleDiff < -turnThreshold) {
      // Turn left
      this.head.setAngularVelocity(-this.turnSpeed);
    } else {
      // Go straight
      this.head.setAngularVelocity(0);
    }
  }

  wander(time) {
    // Change direction periodically
    if (time - this.lastWanderChange > this.wanderChangeInterval) {
      this.lastWanderChange = time;

      // Random chance to change direction
      const rand = Math.random();

      if (rand < 0.3) {
        this.wanderDirection = -1; // Turn left
      } else if (rand < 0.6) {
        this.wanderDirection = 1; // Turn right
      } else {
        this.wanderDirection = 0; // Go straight
      }

      // Randomize next change interval
      this.wanderChangeInterval = Phaser.Math.Between(
        AI_WANDER_TIME * 0.5,
        AI_WANDER_TIME * 1.5
      );
    }

    // Apply wander direction
    if (this.wanderDirection < 0) {
      this.head.setAngularVelocity(-this.turnSpeed);
    } else if (this.wanderDirection > 0) {
      this.head.setAngularVelocity(this.turnSpeed);
    } else {
      this.head.setAngularVelocity(0);
    }
  }

  applyMovement() {
    // Keep the snake moving forward
    this.scene.physics.velocityFromRotation(
      this.head.rotation,
      this.currentSpeed,
      this.head.body.velocity
    );
  }

  // Override update to use AI speed
  update() {
    // Record current head position
    this.positionHistory.unshift({
      x: this.head.x,
      y: this.head.y
    });

    // Limit history length to prevent memory issues
    if (this.positionHistory.length > this.bodyLength) {
      this.positionHistory.length = this.bodyLength;
    }

    // Render the body
    this.renderBody();

    // Movement is handled by updateAI, not here
    // But we still need to apply velocity for AI
    this.applyMovement();
  }
}

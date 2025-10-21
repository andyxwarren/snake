import Phaser from 'phaser';
import Snake from './Snake.js';
import { AI_SPEED, AI_TURN_SPEED, AI_DETECTION_RANGE, AI_WANDER_TIME } from '../config.js';

export default class AISnake extends Snake {
  constructor(scene, x, y, skin) {
    super(scene, x, y, skin);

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

    // Danger detection
    this.dangerDetectionRange = 150; // Look ahead for danger
    this.boundaryAvoidanceDistance = 200; // Distance from world edge to start avoiding
  }

  updateAI(time, foodManager) {
    // Priority system: Safety > Food > Wander

    // 1. Check for danger (other snakes or boundaries)
    const dangerDirection = this.detectDanger();

    if (dangerDirection !== null) {
      // Danger detected! Avoid it
      this.avoidDanger(dangerDirection);
    } else {
      // 2. No immediate danger, look for food
      this.targetFood = this.findNearestFood(foodManager);

      if (this.targetFood) {
        // Food-seeking behavior
        this.seekFood();
      } else {
        // 3. No food nearby, wander
        this.wander(time);
      }
    }

    // Apply the movement
    this.applyMovement();
  }

  detectDanger() {
    // Check for danger in multiple directions ahead
    const lookAheadDistance = this.dangerDetectionRange;
    const checkAngles = [-0.5, 0, 0.5]; // Left, straight, right

    // Get all snakes in the game
    const allSnakes = [this.scene.playerSnake, ...this.scene.aiSnakes];

    for (const angle of checkAngles) {
      const checkAngle = this.head.rotation + angle;
      const checkX = this.head.x + Math.cos(checkAngle) * lookAheadDistance;
      const checkY = this.head.y + Math.sin(checkAngle) * lookAheadDistance;

      // Check world boundaries
      if (checkX < this.boundaryAvoidanceDistance ||
          checkX > this.scene.physics.world.bounds.width - this.boundaryAvoidanceDistance ||
          checkY < this.boundaryAvoidanceDistance ||
          checkY > this.scene.physics.world.bounds.height - this.boundaryAvoidanceDistance) {
        return 'boundary';
      }

      // Check for other snakes
      for (const snake of allSnakes) {
        if (snake === this || !snake || snake === this.scene.playerSnake && this.scene.isPlayerDead) continue;

        // Check collision with snake segments
        if (snake.checkCollisionWithSegments && snake.checkCollisionWithSegments(checkX, checkY, 30)) {
          return angle < 0 ? 'left' : (angle > 0 ? 'right' : 'straight');
        }
      }
    }

    return null; // No danger
  }

  avoidDanger(dangerDirection) {
    // Turn away from danger
    if (dangerDirection === 'straight' || dangerDirection === 'boundary') {
      // Danger straight ahead, turn randomly left or right
      const avoidDirection = Math.random() < 0.5 ? -1 : 1;
      this.head.setAngularVelocity(this.turnSpeed * avoidDirection * 1.5); // Turn faster when avoiding
    } else if (dangerDirection === 'left') {
      // Danger on left, turn right
      this.head.setAngularVelocity(this.turnSpeed * 1.5);
    } else if (dangerDirection === 'right') {
      // Danger on right, turn left
      this.head.setAngularVelocity(-this.turnSpeed * 1.5);
    }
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

  // Override update to use AI movement instead of player input
  update() {
    // Update segment positions to follow the head and previous segments
    this.updateSegments();

    // Render the body with discrete circles
    this.renderBody();

    // Update head scale based on width progression
    this.updateHeadScale();

    // Movement is handled by updateAI and applyMovement
    // AI doesn't use the parent's velocityFromRotation
    this.applyMovement();
  }
}

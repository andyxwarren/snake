import Phaser from 'phaser';
import GameScene from './scenes/GameScene.js';

// Game configuration
export const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 1280,
  height: 720,
  backgroundColor: '#0a0a0a',
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
      gravity: { x: 0, y: 0 }
    }
  },
  scene: [GameScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  render: {
    pixelArt: false,
    antialias: true
  }
};

// Game constants
export const WORLD_WIDTH = 3840;
export const WORLD_HEIGHT = 3840;
export const SNAKE_SPEED = 200;
export const SNAKE_BOOST_SPEED = 400;
export const SNAKE_TURN_SPEED = 150;

// Food constants
export const FOOD_COUNT = 100; // Total food orbs in the world
export const FOOD_COLORS = [0xff00ff, 0xffff00, 0xff0080]; // Magenta, Yellow, Hot Pink
export const FOOD_GROWTH_AMOUNT = 1; // Segments added per food eaten
export const FOOD_COLLISION_RADIUS = 40; // Distance for food collision (includes glow)

// AI constants
export const AI_COUNT = 5; // Number of AI snakes
export const AI_COLORS = [0xff6600, 0x00ff00, 0xff0099, 0x9900ff, 0xffcc00]; // Orange, Green, Pink, Purple, Gold
export const AI_SPEED = 180; // Slightly slower than player
export const AI_TURN_SPEED = 120;
export const AI_DETECTION_RANGE = 300; // Range for food detection
export const AI_WANDER_TIME = 2000; // Time between direction changes (ms)

// Collision constants
export const COLLISION_RADIUS = 15; // Distance for collision detection
export const DEATH_PARTICLE_COUNT = 30; // Particles on death
export const RESPAWN_DELAY = 3000; // Time before AI respawns (ms)

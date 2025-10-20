import Phaser from 'phaser';
import { config } from './config.js';

// Create and start the game
const game = new Phaser.Game(config);

// Log game initialization
console.log('🐍 Snake Game Initialized!');
console.log('Controls:');
console.log('  WASD or Arrow Keys - Steer');
console.log('  Shift or Spacebar - Speed Boost');

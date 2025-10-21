// Script to create a test snake head PNG using Canvas
// Run with: node scripts/create-test-image.js

import { createCanvas } from 'canvas';
import fs from 'fs';
import path from 'path';

// Create output directory if it doesn't exist
const outputDir = path.join(process.cwd(), 'public', 'assets', 'images');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Create a 64x64 canvas
const canvas = createCanvas(64, 64);
const ctx = canvas.getContext('2d');

// Clear canvas (transparent background)
ctx.clearRect(0, 0, 64, 64);

// Center point
const centerX = 32;
const centerY = 32;

// Draw a test snake head (cyan with glow)
// Outer glow
ctx.fillStyle = 'rgba(0, 255, 255, 0.15)';
ctx.beginPath();
ctx.arc(centerX, centerY, 32, 0, Math.PI * 2);
ctx.fill();

// Mid glow
ctx.fillStyle = 'rgba(0, 255, 255, 0.3)';
ctx.beginPath();
ctx.arc(centerX, centerY, 28, 0, Math.PI * 2);
ctx.fill();

// Main head
ctx.fillStyle = 'rgba(0, 255, 255, 0.9)';
ctx.beginPath();
ctx.arc(centerX, centerY, 20, 0, Math.PI * 2);
ctx.fill();

// Core
ctx.fillStyle = 'rgba(0, 255, 255, 1.0)';
ctx.beginPath();
ctx.arc(centerX, centerY, 16, 0, Math.PI * 2);
ctx.fill();

// Eyes (facing right)
ctx.fillStyle = 'rgba(255, 255, 255, 1.0)';
ctx.beginPath();
ctx.arc(centerX + 10, centerY - 6, 4, 0, Math.PI * 2);
ctx.fill();
ctx.beginPath();
ctx.arc(centerX + 10, centerY + 6, 4, 0, Math.PI * 2);
ctx.fill();

// Pupils
ctx.fillStyle = 'rgba(0, 0, 0, 1.0)';
ctx.beginPath();
ctx.arc(centerX + 11, centerY - 6, 2, 0, Math.PI * 2);
ctx.fill();
ctx.beginPath();
ctx.arc(centerX + 11, centerY + 6, 2, 0, Math.PI * 2);
ctx.fill();

// Save the image
const outputPath = path.join(outputDir, 'snake-head-default.png');
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync(outputPath, buffer);

console.log('✅ Test image created successfully!');
console.log(`📁 Location: ${outputPath}`);
console.log('🎮 Now update GameScene.js to load this image!');

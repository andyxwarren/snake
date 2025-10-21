// Snake Skin Configuration System
// Each skin defines the visual appearance of a snake

export const SKINS = {
  // Default cyan snake
  default: {
    id: 'default',
    name: 'Classic',
    headTexture: 'snake-head-default',
    bodyColor: 0x00ffff,
    glowColor: 0x00ffff,
    eyeColor: 0xffffff,
    pupilColor: 0x000000,
    trailColor: 0x00ffff,
    description: 'The classic cyan snake'
  },

  // Dragon-themed snake
  dragon: {
    id: 'dragon',
    name: 'Dragon',
    headTexture: 'snake-head-dragon',
    bodyColor: 0xff0000,
    glowColor: 0xff6600,
    eyeColor: 0xffff00,
    pupilColor: 0xff0000,
    trailColor: 0xff6600,
    description: 'Fierce dragon with fire trail'
  },

  // Robot-themed snake
  robot: {
    id: 'robot',
    name: 'Robot',
    headTexture: 'snake-head-robot',
    bodyColor: 0x888888,
    glowColor: 0x00ff00,
    eyeColor: 0x00ff00,
    pupilColor: 0x003300,
    trailColor: 0x00ff00,
    description: 'Mechanical snake with electric trail'
  },

  // Neon purple snake
  neon: {
    id: 'neon',
    name: 'Neon',
    headTexture: 'snake-head-neon',
    bodyColor: 0xff00ff,
    glowColor: 0xff00ff,
    eyeColor: 0xffffff,
    pupilColor: 0xff00ff,
    trailColor: 0xff00ff,
    description: 'Vibrant neon purple snake'
  },

  // Golden premium snake
  golden: {
    id: 'golden',
    name: 'Golden',
    headTexture: 'snake-head-golden',
    bodyColor: 0xffaa00,
    glowColor: 0xffff00,
    eyeColor: 0xffffff,
    pupilColor: 0xff8800,
    trailColor: 0xffaa00,
    description: 'Premium golden snake'
  }
};

// AI snakes use these skins (can be customized)
export const AI_SKINS = ['default', 'dragon', 'robot', 'neon', 'golden'];

// Get skin by ID
export function getSkin(skinId) {
  return SKINS[skinId] || SKINS.default;
}

// Get random AI skin
export function getRandomAISkin() {
  const randomId = AI_SKINS[Math.floor(Math.random() * AI_SKINS.length)];
  return getSkin(randomId);
}

// Food Configuration System
// Each food type defines visual appearance and properties

export const FOOD_TYPES = {
  // Classic magenta orb
  classic: {
    id: 'classic',
    name: 'Classic Orb',
    texture: 'food-orb-magenta',
    color: 0xff00ff,
    glowColor: 0xff00ff,
    points: 10,
    growthAmount: 15
  },

  // Cyan energy orb
  energy: {
    id: 'energy',
    name: 'Energy Orb',
    texture: 'food-orb-cyan',
    color: 0x00ffff,
    glowColor: 0x00ffff,
    points: 10,
    growthAmount: 15
  },

  // Yellow star orb
  star: {
    id: 'star',
    name: 'Star Orb',
    texture: 'food-orb-yellow',
    color: 0xffff00,
    glowColor: 0xffff00,
    points: 10,
    growthAmount: 15
  },

  // Green health orb
  health: {
    id: 'health',
    name: 'Health Orb',
    texture: 'food-orb-green',
    color: 0x00ff00,
    glowColor: 0x00ff00,
    points: 10,
    growthAmount: 15
  },

  // Orange power orb
  power: {
    id: 'power',
    name: 'Power Orb',
    texture: 'food-orb-orange',
    color: 0xff8800,
    glowColor: 0xffaa00,
    points: 10,
    growthAmount: 15
  }
};

// Food pool for random spawning
export const FOOD_POOL = ['classic', 'energy', 'star', 'health', 'power'];

// Get food type by ID
export function getFoodType(foodId) {
  return FOOD_TYPES[foodId] || FOOD_TYPES.classic;
}

// Get random food type
export function getRandomFoodType() {
  const randomId = FOOD_POOL[Math.floor(Math.random() * FOOD_POOL.length)];
  return getFoodType(randomId);
}

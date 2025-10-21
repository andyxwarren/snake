# 🎨 Snake Game - Customization System Guide

## Overview

Your snake game now has a complete **skin and food customization system** that allows you to easily create and switch between different snake appearances and food types!

---

## 🎮 **Current System**

### **What's Implemented:**

#### **Snake Skins:**
✅ **5 Built-in Skins** - Default, Dragon, Robot, Neon, Golden
✅ **Procedural Head Generation** - Temporary textures generated at runtime
✅ **Skin Configuration** - Easy-to-edit skin definitions
✅ **Random AI Skins** - Each AI snake gets a different appearance
✅ **Dynamic Body Colors** - Body color matches the skin
✅ **Custom Trail Effects** - Boost particles use skin-specific colors

#### **Food System:**
✅ **5 Food Types** - Classic (Magenta), Energy (Cyan), Star (Yellow), Health (Green), Power (Orange)
✅ **Procedural Food Textures** - Auto-generated glowing orbs
✅ **Food Configuration** - Customizable points and growth amounts
✅ **Random Food Spawning** - Variety of food across the world
✅ **Image Support** - Ready for custom food orb PNGs

---

## 📁 **Project Structure**

```
snake/
├── public/
│   └── assets/
│       └── images/          ← Add your custom PNGs here!
├── src/
│   ├── config/
│   │   ├── skins.js         ← Snake skin definitions
│   │   └── food.js          ← Food type definitions
│   ├── entities/
│   │   ├── Snake.js         ← Uses skins
│   │   ├── AISnake.js       ← Uses skins
│   │   ├── Food.js          ← Uses food types
│   │   └── FoodManager.js   ← Spawns food
│   └── scenes/
│       └── GameScene.js     ← Generates/loads all textures
```

---

## 🎨 **How to Add Custom Images**

### **Step 1: Create Your Images**

Create PNG files with transparent backgrounds:

#### **Snake Head Images:**

| Image Type | Filename | Size | Description |
|------------|----------|------|-------------|
| Default Head | `snake-head-default.png` | 64x64px | Classic cyan snake |
| Dragon Head | `snake-head-dragon.png` | 64x64px | Red dragon snake |
| Robot Head | `snake-head-robot.png` | 64x64px | Gray robot snake |
| Neon Head | `snake-head-neon.png` | 64x64px | Purple neon snake |
| Golden Head | `snake-head-golden.png` | 64x64px | Gold premium snake |

**Design Tips:**
- Use transparent background (PNG with alpha channel)
- Snake should face **RIGHT** by default
- Include eyes or other features
- Use bright, vibrant colors that glow well

#### **Food Orb Images:**

| Image Type | Filename | Size | Description |
|------------|----------|------|-------------|
| Classic Orb | `food-orb-magenta.png` | 36x36px | Magenta food orb |
| Energy Orb | `food-orb-cyan.png` | 36x36px | Cyan energy orb |
| Star Orb | `food-orb-yellow.png` | 36x36px | Yellow star orb |
| Health Orb | `food-orb-green.png` | 36x36px | Green health orb |
| Power Orb | `food-orb-orange.png` | 36x36px | Orange power orb |

**Design Tips:**
- Use transparent background (PNG with alpha channel)
- Create glowing, circular orbs
- Center the design in the 36x36 canvas
- Use vibrant colors that pop on dark backgrounds

### **Step 2: Add to Assets Folder**

Place your PNG files in: `public/assets/images/`

```
public/
└── assets/
    └── images/
        ├── snake-head-default.png
        ├── snake-head-dragon.png
        ├── snake-head-robot.png
        ├── snake-head-neon.png
        ├── snake-head-golden.png
        ├── food-orb-magenta.png
        ├── food-orb-cyan.png
        ├── food-orb-yellow.png
        ├── food-orb-green.png
        └── food-orb-orange.png
```

### **Step 3: Enable Image Loading**

In `src/scenes/GameScene.js`, update the `preload()` method:

```javascript
preload() {
  // Load custom snake head images
  this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
  this.load.image('snake-head-dragon', 'assets/images/snake-head-dragon.png');
  this.load.image('snake-head-robot', 'assets/images/snake-head-robot.png');
  this.load.image('snake-head-neon', 'assets/images/snake-head-neon.png');
  this.load.image('snake-head-golden', 'assets/images/snake-head-golden.png');

  // Load custom food orb images
  this.load.image('food-orb-magenta', 'assets/images/food-orb-magenta.png');
  this.load.image('food-orb-cyan', 'assets/images/food-orb-cyan.png');
  this.load.image('food-orb-yellow', 'assets/images/food-orb-yellow.png');
  this.load.image('food-orb-green', 'assets/images/food-orb-green.png');
  this.load.image('food-orb-orange', 'assets/images/food-orb-orange.png');
}
```

**That's it!** The game will automatically use your images instead of procedural textures.

---

## 🍔 **How to Create New Food Types**

### **Add a New Food Type**

Edit `src/config/food.js`:

```javascript
export const FOOD_TYPES = {
  // ... existing food types ...

  // Your new custom food type
  diamond: {
    id: 'diamond',
    name: 'Diamond Orb',
    texture: 'food-orb-diamond',
    color: 0x00ffff,        // Cyan
    glowColor: 0xffffff,    // White glow
    points: 50,             // Worth more points!
    growthAmount: 30        // Makes you grow more!
  }
};

// Add to spawn pool
export const FOOD_POOL = ['classic', 'energy', 'star', 'health', 'power', 'diamond'];
```

### **Food Type Properties:**

- **id**: Unique identifier for the food type
- **name**: Display name
- **texture**: Texture key to use (matches image filename)
- **color**: Main color of the orb
- **glowColor**: Glow effect color
- **points**: Score value when eaten
- **growthAmount**: How much the snake grows (in segments)

### **Creating Special Food:**

You can create rare or powerful food with different properties:

```javascript
// Super food - rare, high value
superFood: {
  id: 'superFood',
  name: 'Super Food',
  texture: 'food-orb-super',
  color: 0xffd700,      // Gold
  glowColor: 0xffff00,  // Yellow glow
  points: 100,          // Lots of points!
  growthAmount: 50      // Huge growth!
}
```

---

## ⚙️ **How to Create New Skins**

### **Add a New Skin Definition**

Edit `src/config/skins.js`:

```javascript
export const SKINS = {
  // ... existing skins ...

  // Your new custom skin
  vampire: {
    id: 'vampire',
    name: 'Vampire',
    headTexture: 'snake-head-vampire',
    bodyColor: 0x8B0000,      // Dark red
    glowColor: 0xFF0000,       // Bright red
    eyeColor: 0xFF0000,        // Red eyes
    pupilColor: 0x000000,      // Black pupils
    trailColor: 0x8B0000,      // Dark red trail
    description: 'Bloodthirsty vampire snake'
  }
};
```

### **Use Your New Skin**

**For Player:**
```javascript
// In GameScene.js create() method
const playerSkin = getSkin('vampire'); // Change to your skin ID
this.playerSnake = new Snake(this, x, y, playerSkin);
```

**For AI:**
```javascript
// Add to AI_SKINS array in skins.js
export const AI_SKINS = ['default', 'dragon', 'robot', 'neon', 'golden', 'vampire'];
```

---

## 🎯 **Changing Player Skin**

### **Method 1: Hardcode in GameScene**

In `src/scenes/GameScene.js`:

```javascript
create() {
  // Change 'default' to any skin ID
  const playerSkin = getSkin('dragon'); // ← Change this!
  this.playerSnake = new Snake(this, x, y, playerSkin);
}
```

### **Method 2: Add Skin Selection Menu** (Future Feature)

You could add a menu where players select skins before starting:

```javascript
// Pseudocode for future implementation
const selectedSkinId = this.registry.get('selectedSkin') || 'default';
const playerSkin = getSkin(selectedSkinId);
```

---

## 🎨 **Color Customization**

### **Body Colors**

Each skin has customizable colors:

```javascript
bodyColor: 0x00ffff,    // Main body color (cyan)
glowColor: 0x00ffff,    // Glow/outline color
eyeColor: 0xffffff,     // Eye whites
pupilColor: 0x000000,   // Eye pupils
trailColor: 0x00ffff,   // Boost trail particles
```

**Color Format:** Hex numbers (0xRRGGBB)
- Red: `0xFF0000`
- Green: `0x00FF00`
- Blue: `0x0000FF`
- Cyan: `0x00FFFF`
- Magenta: `0xFF00FF`
- Yellow: `0xFFFF00`

---

## 🖼️ **Image Specifications**

### **Snake Head Images**

- **Format:** PNG with transparency
- **Size:** 64x64 pixels
- **Orientation:** Facing RIGHT
- **Content:**
  - Glowing neon-style head
  - Eyes or other features
  - Vibrant colors that stand out on dark background

### **Example Photoshop/Figma Setup (Head):**

1. **Canvas:** 64x64px
2. **Background:** Transparent
3. **Layers:**
   - Outer glow (large, faint)
   - Mid glow (medium, brighter)
   - Main head shape
   - Eyes
   - Details

### **Food Orb Images**

- **Format:** PNG with transparency
- **Size:** 36x36 pixels
- **Orientation:** Centered
- **Content:**
  - Circular glowing orb
  - Centered in canvas
  - Bright, vibrant colors
  - Optional sparkle/shine effects

### **Example Photoshop/Figma Setup (Food):**

1. **Canvas:** 36x36px
2. **Background:** Transparent
3. **Center point:** 18, 18
4. **Layers:**
   - Outer glow (radius ~18px, low opacity)
   - Mid glow (radius ~14px, medium opacity)
   - Core orb (radius ~10px, high opacity)
   - Bright center (radius ~4px, full opacity)
   - Optional sparkles/stars

---

## 🚀 **Advanced: Animated Heads**

You can even use sprite sheets for animated heads!

### **Create Animated Skin:**

```javascript
// In skins.js
animated_dragon: {
  id: 'animated_dragon',
  name: 'Animated Dragon',
  headTexture: 'dragon-sprite-sheet', // Sprite sheet
  headAnimation: 'dragon-idle',       // Animation key
  bodyColor: 0xff0000,
  // ... other properties
}
```

### **Load Sprite Sheet:**

```javascript
// In GameScene.js preload()
this.load.spritesheet('dragon-sprite-sheet', 'assets/images/dragon-head.png', {
  frameWidth: 64,
  frameHeight: 64
});
```

### **Create Animation:**

```javascript
// In GameScene.js create()
this.anims.create({
  key: 'dragon-idle',
  frames: this.anims.generateFrameNumbers('dragon-sprite-sheet', { start: 0, end: 3 }),
  frameRate: 8,
  repeat: -1
});
```

---

## 📊 **Testing Your Skins**

### **Quick Test:**

1. **Hard refresh browser:** `Ctrl + Shift + R`
2. **Check console** for texture generation logs
3. **Press G** to grow snake and see body colors
4. **Hold Shift/Space** to see trail effect color

### **Debug Console Commands:**

Open browser console (F12) and you should see:

```
Generated head texture: snake-head-default
Generated head texture: snake-head-dragon
...
Spawned 5 AI snakes with random skins
```

---

## 💡 **Pro Tips**

### **For Best Visual Results:**

1. **Match colors** - Body color should complement head design
2. **High contrast eyes** - Make eyes stand out
3. **Glow effects** - Use bright, saturated colors
4. **Test on dark bg** - Game has dark background
5. **Size correctly** - Heads should fill most of 64x64 area

### **For Easy Management:**

1. **Name consistently** - Use `snake-head-{skinid}.png` format
2. **Version control** - Keep PSD/Figma files for editing
3. **Test procedural first** - See generated version before making PNG
4. **Document colors** - Note hex codes for consistency

---

## 🎮 **Current Skins & Food**

### **Snake Skins:**

| Skin | Body Color | Description |
|------|------------|-------------|
| **Default** | Cyan (#00ffff) | Classic cyan snake |
| **Dragon** | Red (#ff0000) | Fierce dragon with fire trail |
| **Robot** | Gray (#888888) | Mechanical snake with electric trail |
| **Neon** | Magenta (#ff00ff) | Vibrant neon purple |
| **Golden** | Orange (#ffaa00) | Premium golden snake |

### **Food Types:**

| Food | Color | Points | Growth | Description |
|------|-------|--------|--------|-------------|
| **Classic** | Magenta (#ff00ff) | 10 | 15 | Standard magenta orb |
| **Energy** | Cyan (#00ffff) | 10 | 15 | Cyan energy orb |
| **Star** | Yellow (#ffff00) | 10 | 15 | Yellow star orb |
| **Health** | Green (#00ff00) | 10 | 15 | Green health orb |
| **Power** | Orange (#ff8800) | 10 | 15 | Orange power orb |

---

## 🔧 **Troubleshooting**

### **Images Not Loading?**

- ✅ Check file path: `public/assets/images/`
- ✅ Check filename matches texture name in `skins.js` or `food.js`
- ✅ Hard refresh browser: `Ctrl + Shift + R`
- ✅ Check console for loading errors

### **Quarter Circle Issues?**

- ✅ Make sure images are properly centered
- ✅ Snake heads: 64x64px, Food orbs: 36x36px
- ✅ Verify transparent background
- ✅ Check centering: heads at (32,32), food at (18,18)

### **Colors Don't Match?**

- ✅ Update `bodyColor` in `skins.js` for snakes
- ✅ Update `color` in `food.js` for food orbs
- ✅ Remember: Snake bodies are procedural, heads are images
- ✅ Food orbs are fully image-based when loaded

### **Food Not Spawning?**

- ✅ Check `FOOD_POOL` array includes your new food type ID
- ✅ Verify food type is defined in `FOOD_TYPES` object
- ✅ Check console for texture generation logs
- ✅ Ensure texture name matches between food.js and preload()

---

## 🎯 **Next Steps**

### **Quick Wins:**

1. Create one custom head PNG and test it
2. Create custom food orb PNGs with unique designs
3. Change player skin to see different appearances
4. Add new food types with special properties

### **Future Enhancements:**

#### **Snake Customization:**
- 🎨 **Skin selection menu** - Let players choose before starting
- 🏆 **Unlockable skins** - Earn skins through gameplay
- 💰 **Premium skins** - Special skins with unique effects
- ✨ **Animated skins** - Moving eyes, pulsing glow
- 🎭 **Seasonal skins** - Holiday-themed appearances

#### **Food System:**
- 🍔 **Rare food** - Special food with higher spawn chance
- ⚡ **Power-ups** - Food that gives temporary abilities
- 💎 **Bonus food** - High-value food worth more points
- 🎲 **Random effects** - Food with special behaviors
- 🌟 **Combo system** - Eating same food type consecutively

---

## 📞 **Need Help?**

The customization system is designed to be simple and extensible. Start with small changes and build from there!

**Quick Reference:**
- Snake skin definitions: `src/config/skins.js`
- Food type definitions: `src/config/food.js`
- Add images: `public/assets/images/`
- Change player skin: `src/scenes/GameScene.js` - `getSkin('default')`
- Load images: `src/scenes/GameScene.js` - `preload()` method

### **File Locations:**

```
src/config/skins.js       ← Define new snake skins
src/config/food.js        ← Define new food types
src/scenes/GameScene.js   ← Change player skin & load images
public/assets/images/     ← Add your PNG files here
```

**Happy customizing! 🎨🐍🍔**

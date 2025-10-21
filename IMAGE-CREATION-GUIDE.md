# 🎨 How to Create and Add Images to Your Snake Game

## Quick Start (5 Minutes)

### **Step 1: Create Your Image**

#### **Option A: Online (Easiest - No Software Needed)**

1. **Go to Photopea** (free online Photoshop): https://www.photopea.com/

2. **Create New File:**
   - File → New
   - Width: 64px
   - Height: 64px
   - Background: Transparent
   - Click "Create"

3. **Draw Your Snake Head:**
   - Select **Ellipse Tool** (U)
   - Hold Shift to draw perfect circles
   - Draw from outside to inside:
     ```
     Layer 1: 64px circle, Cyan (#00ffff), 15% opacity
     Layer 2: 56px circle, Cyan (#00ffff), 30% opacity
     Layer 3: 48px circle, Cyan (#00ffff), 90% opacity
     Layer 4: 32px circle, Cyan (#00ffff), 100% opacity
     ```

4. **Add Eyes:**
   - Two 8px white circles at positions: (42, 26) and (42, 38)
   - Two 4px black circles (pupils) at: (44, 26) and (44, 38)

5. **Export:**
   - File → Export As → PNG
   - Save as: `snake-head-default.png`

#### **Option B: Using Windows Paint 3D**

1. **Open Paint 3D** (comes with Windows 10/11)

2. **New Document:**
   - Menu → New
   - Canvas → Resize canvas → 64 x 64 pixels
   - Turn on "Transparent canvas"

3. **Draw Circles:**
   - Use 2D shapes → Circle
   - Draw multiple circles from large to small
   - Make them cyan/blue
   - Add white circles for eyes

4. **Save:**
   - Menu → Save as → Image
   - Save as PNG: `snake-head-default.png`

---

### **Step 2: Add Image to Your Project**

1. **Navigate to your project folder:**
   ```
   C:\Users\Andyx\Documents\projects\snake\
   ```

2. **Create the images folder if it doesn't exist:**
   ```
   public\assets\images\
   ```

3. **Copy your PNG file into that folder:**
   ```
   public\
   └── assets\
       └── images\
           └── snake-head-default.png  ← Put your file here!
   ```

---

### **Step 3: Load the Image in Your Game**

Open `src/scenes/GameScene.js` and find the `preload()` method:

**BEFORE (commented out):**
```javascript
preload() {
  // This is where you would load custom image files:

  // Snake head images (64x64px):
  // this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
```

**AFTER (uncommented):**
```javascript
preload() {
  // Load custom snake head image
  this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
}
```

---

### **Step 4: Test It!**

1. **Save the file** (Ctrl+S)

2. **Go to your browser:** http://localhost:3001/

3. **Hard refresh:** Ctrl + Shift + R

4. **Look at your snake!** It should now have your custom head image!

5. **Check the console (F12):**
   - Should NOT see "Generated head texture: snake-head-default"
   - This means it's using your image instead of procedural generation!

---

## Troubleshooting

### **Image Not Showing?**

1. **Check the file path:**
   ```
   public/assets/images/snake-head-default.png
   ```

2. **Check filename matches exactly:**
   - Must be lowercase
   - Must be `.png` extension
   - No spaces in filename

3. **Check browser console (F12):**
   - Look for loading errors
   - Red text indicates problems

4. **Hard refresh:** Ctrl + Shift + R

5. **Check file size:**
   - Open the PNG in File Explorer
   - Should be a few KB
   - If it's 0 KB, the file is corrupted

### **Image Looks Blurry?**

- Make sure it's exactly 64x64 pixels
- Check it has transparent background
- Ensure it's saved as PNG (not JPG)

### **Wrong Size?**

- Snake heads: **64x64 pixels**
- Food orbs: **36x36 pixels**

---

## Create a Custom Food Orb

Same process, but smaller:

1. **Create 36x36 canvas** (transparent)

2. **Draw concentric circles:**
   ```
   36px circle - Magenta (#ff00ff) - 15% opacity
   28px circle - Magenta (#ff00ff) - 30% opacity
   20px circle - Magenta (#ff00ff) - 70% opacity
   8px circle  - Magenta (#ff00ff) - 100% opacity
   ```

3. **Save as:** `food-orb-magenta.png`

4. **Put in:** `public/assets/images/`

5. **Load in GameScene.js:**
   ```javascript
   this.load.image('food-orb-magenta', 'assets/images/food-orb-magenta.png');
   ```

---

## Professional Design Tips

### **For Snake Heads:**

1. **Facing Right** - Snake should point to the right →
2. **Centered** - Design centered in 64x64 canvas
3. **Use Glow** - Multiple layers with decreasing opacity
4. **High Contrast Eyes** - White eyes with black pupils stand out
5. **Vibrant Colors** - Neon/bright colors work best on dark background

### **For Food Orbs:**

1. **Circular** - Keep them round for best results
2. **Centered** - Center at 18,18 in 36x36 canvas
3. **Glowing** - Outer layers very transparent
4. **Bright Core** - Center should be 100% opacity
5. **Simple** - Don't overcomplicate; they're small on screen

---

## Quick Reference: Image Specs

| Asset Type | Size | Format | Orientation | Transparency |
|------------|------|--------|-------------|--------------|
| Snake Head | 64x64px | PNG | Facing Right | Yes |
| Food Orb | 36x36px | PNG | Centered | Yes |

### **Layer Structure for Snake Head:**

```
Layer 1 (bottom): Outer glow - 64px - 15% opacity
Layer 2: Mid glow - 56px - 30% opacity
Layer 3: Body - 48px - 90% opacity
Layer 4: Core - 32px - 100% opacity
Layer 5: Eyes - 8px white circles - 100% opacity
Layer 6 (top): Pupils - 4px black circles - 100% opacity
```

---

## Example: Full Workflow

Let's create a **Dragon Snake Head** from scratch:

### **1. Design (Photopea/Photoshop):**

```
Canvas: 64x64px, transparent

Layers:
- Outer glow: 64px circle, #ff0000 (red), 15% opacity
- Mid glow: 56px circle, #ff0000, 30% opacity
- Body: 48px circle, #ff0000, 90% opacity
- Core: 32px circle, #ff0000, 100% opacity
- Eyes: Two 8px circles, #ffff00 (yellow), 100% opacity
- Pupils: Two 4px circles, #000000 (black), 100% opacity
```

### **2. Export:**
- Save as: `snake-head-dragon.png`
- Location: `public/assets/images/`

### **3. Load in Game:**

Edit `src/scenes/GameScene.js`:

```javascript
preload() {
  this.load.image('snake-head-dragon', 'assets/images/snake-head-dragon.png');
}
```

### **4. Use the Skin:**

Edit `src/scenes/GameScene.js` in the `create()` method:

```javascript
// Change from 'default' to 'dragon'
const playerSkin = getSkin('dragon');
```

### **5. Test:**
- Save file
- Refresh browser (Ctrl + Shift + R)
- See your dragon snake!

---

## Advanced: Batch Create Multiple Skins

Once you create one snake head:

1. **Duplicate the layer structure**
2. **Change colors only:**
   - Select all colored layers
   - Use Hue/Saturation adjustment (Ctrl+U)
   - Shift hue to get different colors
3. **Export each variation:**
   - `snake-head-robot.png` (gray/silver)
   - `snake-head-neon.png` (purple/magenta)
   - `snake-head-golden.png` (gold/yellow)

4. **Load all in preload():**
```javascript
preload() {
  this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
  this.load.image('snake-head-dragon', 'assets/images/snake-head-dragon.png');
  this.load.image('snake-head-robot', 'assets/images/snake-head-robot.png');
  this.load.image('snake-head-neon', 'assets/images/snake-head-neon.png');
  this.load.image('snake-head-golden', 'assets/images/snake-head-golden.png');
}
```

---

## Resources

### **Free Online Tools:**
- **Photopea** (Photoshop clone): https://www.photopea.com/
- **Pixlr** (Simple editor): https://pixlr.com/
- **Remove.bg** (Remove backgrounds): https://www.remove.bg/

### **Free Desktop Software:**
- **GIMP** (Like Photoshop): https://www.gimp.org/
- **Krita** (Great for digital art): https://krita.org/
- **Paint.NET** (Windows): https://www.getpaint.net/

### **Inspiration:**
- Look at your current procedural heads in the game
- Check out gulper.io for inspiration
- Google "neon glow icon" for ideas

---

## Summary Checklist

- [ ] Create 64x64px PNG with transparent background
- [ ] Center your design at position (32, 32)
- [ ] Use multiple layers for glow effect
- [ ] Save as `snake-head-[skinname].png`
- [ ] Copy to `public/assets/images/`
- [ ] Add load command in `preload()` method
- [ ] Hard refresh browser (Ctrl + Shift + R)
- [ ] Check browser console for errors
- [ ] Test in game!

**You're ready to create custom assets! 🎨**

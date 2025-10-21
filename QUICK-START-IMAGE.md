# 🚀 Quick Start: Add Your First Custom Image (2 Minutes)

## Step-by-Step Example

### **What We're Going to Do:**
Create a simple test image and load it into your game to replace the default cyan snake head.

---

## **Step 1: Create a Test Image (30 seconds)**

### **Option A: Download a Test Image**

I'll help you create one, but first, let's use a **placeholder** approach:

1. **Open any image editor** (even Paint!)
2. **Create a 64x64 image**
3. **Draw ANYTHING** (even just a colored circle)
4. **Save as PNG** with transparent background
5. **Name it:** `snake-head-default.png`

### **Option B: Use an Online Tool (Recommended)**

1. Go to: **https://www.photopea.com/**

2. Click **"File" → "New"**
   - Width: `64`
   - Height: `64`
   - Click "Create"

3. **Select Ellipse Tool** (press `U`)

4. **Draw a circle:**
   - Click and drag while holding `Shift`
   - Fill it with bright cyan: `#00ffff`

5. **Add simple eyes:**
   - Draw two small white circles on the right side

6. **Export:**
   - File → Export As → PNG
   - Name: `snake-head-default.png`
   - **Download it**

---

## **Step 2: Add Image to Project (10 seconds)**

1. **Open File Explorer**

2. **Navigate to:**
   ```
   C:\Users\Andyx\Documents\projects\snake\public\assets\images\
   ```

3. **Copy your PNG file into this folder**

4. **Verify the filename:**
   ```
   snake-head-default.png
   ```
   ✅ All lowercase
   ✅ Exact spelling
   ✅ `.png` extension

---

## **Step 3: Enable Image Loading (30 seconds)**

**Open:** `src/scenes/GameScene.js`

**Find this code** (around line 14):

```javascript
preload() {
  // This is where you would load custom image files:

  // Snake head images (64x64px):
  // this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
```

**Change it to:**

```javascript
preload() {
  // Load custom snake head image
  this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
```

**That's it!** Just remove the `//` comment markers.

---

## **Step 4: Test It! (10 seconds)**

1. **Save the file:** `Ctrl + S`

2. **Go to browser:** http://localhost:3001/

3. **Hard refresh:** `Ctrl + Shift + R`

4. **Look at your snake!** 🎉

---

## **What Should Happen:**

### **✅ SUCCESS - You'll see:**
- Your custom image as the snake head
- The game works normally
- Console shows no errors

### **Console Check (Press F12):**

**BEFORE (using procedural):**
```
Generated head texture: snake-head-default
```

**AFTER (using your image):**
```
(No "Generated head texture" message - it loaded your PNG!)
```

---

## **Troubleshooting:**

### **Problem: Still seeing the procedural head?**

1. **Check file location:**
   ```
   public/assets/images/snake-head-default.png
   ```

2. **Check filename is EXACT:**
   - No spaces
   - All lowercase
   - Exactly: `snake-head-default.png`

3. **Hard refresh:** Ctrl + Shift + R

4. **Check browser console (F12):**
   - Look for red error messages
   - Common error: "Failed to load resource"
   - This means wrong file path

### **Problem: Game crashes?**

- Check that the image is actually a PNG
- Make sure it's 64x64 pixels
- Ensure it has transparency (not a white background)

### **Problem: Image looks wrong?**

- Make sure it's facing **RIGHT** (→ direction)
- Check size is exactly 64x64px
- Verify transparent background

---

## **Next Steps:**

Once this works, you can:

1. **Create better images** using the full guide in `IMAGE-CREATION-GUIDE.md`

2. **Add more skins:**
   ```javascript
   preload() {
     this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
     this.load.image('snake-head-dragon', 'assets/images/snake-head-dragon.png');
     this.load.image('snake-head-robot', 'assets/images/snake-head-robot.png');
   }
   ```

3. **Add food images:**
   ```javascript
   this.load.image('food-orb-magenta', 'assets/images/food-orb-magenta.png');
   ```

4. **Switch player skin:**
   In `create()` method, change:
   ```javascript
   const playerSkin = getSkin('dragon'); // Try different skins!
   ```

---

## **Visual Reference:**

### **Your Project Structure:**
```
snake/
├── public/
│   └── assets/
│       └── images/
│           └── snake-head-default.png  ← Your image goes here!
│
├── src/
│   └── scenes/
│       └── GameScene.js  ← Edit this file's preload() method
```

### **Code Location:**

**File:** `src/scenes/GameScene.js`

**Find:**
```javascript
  preload() {
    // This is where you would load custom image files:
    ...
  }
```

**Add:**
```javascript
  preload() {
    // Load custom snake head image
    this.load.image('snake-head-default', 'assets/images/snake-head-default.png');
  }
```

---

## **Complete Example:**

Here's the EXACT code that should be in your `preload()` method after adding an image:

```javascript
preload() {
  // Load custom snake head image
  this.load.image('snake-head-default', 'assets/images/snake-head-default.png');

  // You can add more images here:
  // this.load.image('snake-head-dragon', 'assets/images/snake-head-dragon.png');
  // this.load.image('food-orb-magenta', 'assets/images/food-orb-magenta.png');
}
```

---

## **Recap:**

1. ✅ Create 64x64 PNG image
2. ✅ Save as `snake-head-default.png`
3. ✅ Put in `public/assets/images/`
4. ✅ Uncomment line in `preload()` method
5. ✅ Save and refresh browser
6. ✅ See your custom image in the game!

**You're done! 🎮**

For more detailed design tips, see: `IMAGE-CREATION-GUIDE.md`

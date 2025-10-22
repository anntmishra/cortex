# Cortex Extension Icons

## Required Icon Sizes

Create the following icon files with the Cortex logo (purple/indigo gradient hexagon):

- **icon16.png** (16x16px) - Toolbar icon
- **icon32.png** (32x32px) - Windows systems
- **icon48.png** (48x48px) - Extension management page
- **icon128.png** (128x128px) - Chrome Web Store listing

## Design Guidelines

### Colors
- Primary: `#6366f1` (Indigo-500)
- Secondary: `#8b5cf6` (Purple-500)
- Background: Transparent or `#0a0a0f`

### Logo Style
- Hexagon outline with gradient stroke
- Small circle in center
- Clean, modern look
- Works on light and dark backgrounds

## Creating Icons

### Option 1: Design Tool (Figma/Sketch/Illustrator)
1. Create artboards for each size (16, 32, 48, 128)
2. Draw hexagon with gradient
3. Add center circle
4. Export as PNG with transparency

### Option 2: Online Icon Generator
1. Use a tool like [favicon.io](https://favicon.io)
2. Upload your logo SVG
3. Generate multiple sizes
4. Download and rename files

### Option 3: Quick SVG to PNG Conversion

```bash
# If you have ImageMagick installed
convert -background transparent -size 16x16 logo.svg icon16.png
convert -background transparent -size 32x32 logo.svg icon32.png
convert -background transparent -size 48x48 logo.svg icon48.png
convert -background transparent -size 128x128 logo.svg icon128.png
```

## SVG Template

Here's a simple SVG you can use as a base:

```svg
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Hexagon -->
  <path d="M64 8 L16 38 L16 90 L64 120 L112 90 L112 38 Z" 
        fill="url(#grad)" 
        stroke="white" 
        stroke-width="4"/>
  
  <!-- Center circle -->
  <circle cx="64" cy="64" r="20" fill="white"/>
</svg>
```

Save this as `logo.svg` and convert to PNG at required sizes.

## Temporary Placeholder

For development, you can use placeholder icons. Once ready for production:

1. Create proper icons with the design above
2. Replace files in this directory
3. Update manifest.json if paths change
4. Test extension with new icons

## Testing Icons

After adding icons:
1. Reload extension in Chrome
2. Check toolbar icon (16px)
3. Check extension details page (48px)
4. Check chrome://extensions page (128px)
5. Verify icons look crisp on Retina displays

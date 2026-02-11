# Public Assets

This directory should contain public assets like images and favicon.

## Required Files (Add These):

### Logo
- Place company logo as: `public/logo.png`
- Recommended size: 200x80px
- Format: PNG with transparent background

### Favicon
- Place favicon as: `public/favicon.ico`
- Size: 32x32px or 16x16px
- Can generate from logo at: https://favicon.io/

### Images (Optional)
- `public/images/motor-repair.jpg` - Hero section background
- `public/images/services/` - Service images
- `public/images/team/` - Team photos

## Current Structure:

```
public/
├── favicon.ico (add this)
├── logo.png (add this)
└── images/ (optional)
    ├── hero-bg.jpg
    └── services/
```

## How to Add:

1. Create `public` folder in project root
2. Add your logo and favicon files
3. Images will be automatically served at `/logo.png`, `/favicon.ico`, etc.

The website will work without these files, but adding them will make it look more professional.

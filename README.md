# SATYAM ANMOL Futuristic Portfolio

Static premium portfolio website for SATYAM ANMOL, IT Operations and Security Executive at PROFILE INDIA.

## Run

Open `index.html` directly in a browser.

No React, Next.js, Tailwind, Bootstrap, backend, or build step is required.

## Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── hero-bg.png
│   │   ├── project1.png
│   │   ├── project2.png
│   │   └── logo.png
│   ├── icons/
│   └── fonts/
└── js/
    ├── three.min.js
    ├── particles.min.js
    ├── gsap.min.js
    └── vanilla-tilt.min.js
```

## Image Replacement

Replace files inside `assets/images/` with your real images using the same file names:

- `profile.jpg`
- `hero-bg.png`
- `project1.png`
- `project2.png`
- `logo.png`

## Library Notes

The `js/` files are lightweight loaders for the allowed libraries from CDN:

- Three.js
- GSAP
- Particles.js
- Vanilla Tilt

For fully offline use, replace each loader with the matching official minified library file. If a library cannot load, `script.js` still uses optimized vanilla fallbacks for the 3D canvas, tilt, particles, and reveal animations.

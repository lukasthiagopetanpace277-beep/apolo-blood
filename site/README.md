# Apolo Blood website

The site is a static, dependency-free landing page.

- `index.html`: semantic content and sections.
- `styles.css`: responsive design system, typography, colors and reduced-motion handling.
- `app.js`: small WebGL 1.0 hero visualization and mobile navigation.
- `../blood/site/scene_model.blood`: declarative scene model and easing function in Blood.

## Rendering boundary

Blood does not directly call browser APIs in this prototype. The Blood module models scene state and transition intent. The browser adapter in JavaScript renders that state through WebGL. A future WASM/JS bridge can serialize scene updates over a small versioned ABI once Blood's WebAssembly target and browser integration are verified.

Open `index.html` directly or serve this folder with a static server. The animation respects `prefers-reduced-motion`.

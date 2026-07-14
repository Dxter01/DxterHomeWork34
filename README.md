# The Fireflies — Webpack Project

An atmospheric single-page site themed around the Fireflies faction (The Last of Us), built to demonstrate a custom Webpack configuration.

## About

A promotional page for joining the TLOU fraction, featuring a themed background image, a logo, text, and background music that can be turned on or off by clicking the logo.

## Tech Stack

- **Webpack 5** — project bundling and build
- **SCSS** — styling
- **JavaScript (ES6+)** — page logic
- **lodash** — example of optimized external library usage (named import)

## Webpack Features Implemented

- ✅ Filename hashing (`[name].[contenthash].js`) to prevent browser caching issues
- ✅ Local font support (`@font-face`, Bebas Neue)
- ✅ Image handling (logo, background image)
- ✅ CSS/SCSS integration
- ✅ Optimized external library usage (`lodash/sum` — named import instead of the whole library)

## Installation & Usage

1. Clone the repository:
```bash
git clone https://github.com/Dxter01/DxterHomeWork34.git
cd DxterHomeWork34
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

The build output will appear in the `dist/` folder. Open `dist/index.html` in your browser to view the page.

## Project Structure

```
src/
  images/       — logo and background image
  fonts/        — local font (Bebas Neue)
  styles/       — SCSS styles
  audio/        — background music
  main.js       — entry point
index.html      — page template
webpack.config.js — Webpack configuration
```

## Author

Dxter01

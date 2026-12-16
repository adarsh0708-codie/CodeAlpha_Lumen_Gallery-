# CodeAlpha_ImageGallery

A responsive image gallery built for the **CodeAlpha Frontend Development Internship (Task 1)**, using plain HTML, CSS and JavaScript with no frameworks.

## Features

- Masonry-style grid layout that adapts from phones to wide desktops
- Lightbox viewer with next/previous buttons, close button, photo counter and caption
- Keyboard controls: `←` `→` to navigate, `Esc` to close, focus kept inside the viewer
- Swipe left/right on touch devices
- **Bonus:** category filters (Nature, City, Food, Technology)
- Hover zoom, caption reveal and smooth transitions
- Accessible: semantic buttons, ARIA labels, visible focus, reduced-motion support
- Lazy-loaded images with a fallback if a photo fails to load

## Project structure

```
CodeAlpha_ImageGallery/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

Open `index.html` in any browser. No build step is needed.

## Customize

Edit the `PHOTOS` array at the top of `script.js` to add your own images. Each entry takes an Unsplash photo ID (or change the `u()` helper to use local paths), a `title` and a `category`.

## Live demo

Enable GitHub Pages (Settings → Pages → Deploy from branch → `main` / root) and add the link here.

## Credits

Photos from [Unsplash](https://unsplash.com). Fonts: Bricolage Grotesque and DM Sans (Google Fonts).

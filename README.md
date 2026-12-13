# Luma Field — Interactive Spotlight Reveal

A React + Vite showcase for a global mouse-following spotlight. A transparent WebGL layer darkens the page and uses a feathered radial shader to reveal the real content underneath the pointer.

## Stack

- React 19 and Vite
- Tailwind CSS v4
- Motion for React (motion/react) for spring-smoothed pointer tracking
- Three.js / WebGL for the full-viewport fragment shader
- Lenis for smooth desktop scrolling

## Run locally

~~~bash
npm install
npm run dev
~~~

Production checks:

~~~bash
npm run lint
npm run build
~~~

## Light and dark themes

Use the theme control in the header to switch between the original warm paper palette and a coordinated charcoal-and-brass dark palette. The selected theme is saved in local storage and restored on the next visit. A small early head script applies the saved theme before the app paints to avoid a light-to-dark flash.

The spotlight overlay also adjusts its darkness for the active theme. Theme tokens and the main dark-mode component overrides live in src/index.css; the dark-mode spotlight value is in src/components/spotlight/spotlight-config.js.

## How the reveal works

The site content is rendered only once. SpotlightCanvas mounts a single transparent Three.js renderer above the application content. Its fragment shader draws a black overlay whose alpha is reduced inside a radial area around the pointer.

Motion values receive pointer coordinates, and spring values interpolate them before they are passed to shader uniforms. The renderer only redraws when those spring values change or the viewport is resized; it does not run a separate permanent animation loop.

The canvas uses pointer-events: none, so links, buttons, text selection, and scrolling remain native.

## Project structure

~~~text
src/
  components/
    spotlight/
      SpotlightCanvas.jsx
      spotlight-config.js
      spotlight-shader.js
  App.jsx
  index.css
  main.jsx
public/
  favicon.svg
~~~

## Tuning the spotlight

Edit src/components/spotlight/spotlight-config.js:

| Setting | Purpose |
| --- | --- |
| darkness | Overlay opacity outside the reveal |
| radius | Clear centre radius in CSS pixels |
| feather | Width of the soft radial transition |
| maxDevicePixelRatio | Caps GPU drawing resolution |
| spring | Pointer follow stiffness, damping, and mass |
| activeSpring | Fade-in and fade-out response |

The current values are tuned for a broad, soft desktop reveal. Adjust radius and feather together to change the illuminated footprint without introducing a hard edge.

## Behaviour and accessibility

- Full spotlight is enabled only for fine-pointer devices.
- Touch-first devices retain the normal, undimmed page and native scrolling.
- The spotlight is disabled when prefers-reduced-motion: reduce is active.
- WebGL initialization failure leaves the website fully usable.
- The renderer, shader material, geometry, listeners, and Motion subscriptions are cleaned up on unmount.
- Device pixel ratio is capped to limit GPU cost.
- Lenis is not used to track the pointer; the shader remains viewport-fixed while the document scrolls.

## Global integration

SpotlightCanvas is mounted once at the application shell level. New sections and components are automatically covered; they do not need spotlight-specific classes or duplicated markup.

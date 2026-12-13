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
    layout/
      Header.jsx
      Footer.jsx
    sections/
      Hero.jsx
      Philosophy.jsx
      ImageBanner.jsx
      VisualGallery.jsx
      EditorialStories.jsx
      LandscapeFeature.jsx
      Manifesto.jsx
      ClosingSection.jsx
    spotlight/
      SpotlightCanvas.jsx
      spotlight-config.js
      spotlight-shader.js
    ui/
      Photo.jsx
      Reveal.jsx
  data/
    gallery.js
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

The current values are tuned for a broad, soft desktop reveal. The shader keeps a fully clear centre and eases into the darker surround only after the configured radius. Adjust radius and feather together to change the illuminated footprint without introducing a hard edge.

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


## Editorial photography

The homepage uses a curated set of photographs hosted by Unsplash. Image sizing is requested through the Unsplash image CDN, while each photo entry keeps its original Unsplash page, photographer credit, and descriptive alt text in `src/data/gallery.js`.

Photographs are used under the Unsplash License:
- [Anastashia Nadya Angkasa — Architectural passage](https://unsplash.com/photos/modern-architectural-passage-with-sunlight-and-shadows-XnAubvnRnYU)
- [Miguel Picq — Concrete courtyard](https://unsplash.com/photos/minimalist-concrete-courtyard-with-white-furniture-plants-and-geometric-shadows-poEga0PVyPs)
- [Johnny Ho — Concrete hallway](https://unsplash.com/photos/concrete-hallway-with-dramatic-light-and-shadow-Nmr7gGlfOXg)
- [GONG TY — Minimalist sculpture gallery](https://unsplash.com/photos/modern-sculptures-in-a-minimalist-exhibition-space-lfYJqoe1c7g)
- [Maria Lupan — Stone and marble still life](https://unsplash.com/photos/coral-and-stones-stacked-on-marble-slabs-tZazecUVh7w)
- [Liana S — Sunlight on concrete floor](https://unsplash.com/photos/sunlight-reflecting-on-a-concrete-floor-indoors-1RDclPFRD2w)
- [Fumiaki Hayashi — Sunlight through blinds](https://unsplash.com/photos/sunlight-streams-through-blinds-onto-modern-interior-architecture-jPfQE8paD04)
- [Mountain mist — Unsplash](https://unsplash.com/photos/une-vue-sur-une-montagne-couverte-de-brouillard-atCOAzc9v3g)
- [Johannes Plenio — Through the fog](https://unsplash.com/photos/gray-rocky-mountain-with-trees-during-golden-hour-photo-51TpweqbK0E)

The homepage keeps its editorial photography data separate from the presentation components. Replace or reorder imagery by editing `src/data/gallery.js`.


## Refined hero, header, and gallery

The hero uses a wider left content column and a balanced image column, without a fixed max-width page wrapper. The masthead uses a centred editorial navigation layout and a minimal icon-only theme control. The photo journal is a 10-frame responsive bento grid; its image data remains centralised in `src/data/gallery.js`.

The dark palette uses deeper near-black surfaces with warm ivory typography and muted brass. The spotlight shader retains a fully transparent core and a separate soft feather region, while its initial pointer activation snaps directly to the first pointer event to avoid a dimmed first reveal.

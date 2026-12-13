<p align="center">
  <img src="public/favicon.svg" alt="Luma Field logo" width="88" height="88" />
</p>

<h1 align="center">Luma Field</h1>

<p align="center"><em>An Interactive Study in Light</em></p>

<p align="center">
  A visual experience exploring light, shadow, form, and perspective through a cursor-responsive WebGL reveal.
</p>

<p align="center">
  <a href="https://dark-background-reveal-mouse.vercel.app/">Live Experience</a>
  ·
  <a href="https://github.com/VishalChoudhary01/Luma-Field-Spotlight">Repository</a>
</p>

---

## Overview

Luma Field is an editorial visual experience built around a simple interaction: a moving field of light reveals the page beneath a dark overlay. The rest of the site extends that idea through architectural photography, restrained transitions, circular typography, and a scroll-linked image composition.

The spotlight is rendered once at the application level, so it covers the page without requiring individual sections to implement their own reveal effect. It is a visual layer rather than an input layer: links, buttons, text selection, and page scrolling remain available underneath it.

## The experience

- **Cursor-led reveal** — a soft circular aperture follows pointer movement and eases into place.
- **Ambient loading reveal** — the same spotlight canvas drifts across the loading screen before switching to pointer control.
- **Editorial sections** — architecture, material, landscape, and image-led storytelling.
- **Circular typography** — two independently rotating text rings surround a fixed image.
- **Scroll composition** — a single architectural photograph is divided into clipped planes that move apart as the section scrolls.
- **Light and dark themes** — theme-aware surfaces, text, accents, loader, spotlight opacity, and scrollbar.
- **Responsive behavior** — the spotlight is limited to fine-pointer devices; touch-first users retain the undimmed page.

## Technology

| Area | Technology | Use in this project |
| --- | --- | --- |
| UI | React 19 | Application shell, sections, and reusable components |
| Tooling | Vite 8 | Development server and production bundling |
| Language | JavaScript (ES modules) | Application and configuration source |
| Styling | Tailwind CSS 4 | Utility-first layouts and responsive styling |
| CSS integration | `@tailwindcss/vite` | Tailwind v4 integration in the Vite pipeline |
| Animation | Motion 15 (`motion/react`) | Spring-smoothed pointer values, transitions, reveals, and scroll transforms |
| Real-time graphics | Three.js | WebGL renderer, scene, camera, geometry, and shader material |
| Shader language | GLSL | Per-fragment spotlight, feather, darkness, and ambient glow |
| Smooth scrolling | Lenis | Root page scrolling and scroll progress integration |
| Linting | Oxlint | Source linting through the project script |

The spotlight uses **Three.js directly**. It does not use a React Three Fiber canvas. Small interface icons are authored as inline SVG, and the repository also contains an SVG symbol file at `public/icons.svg`.

## Architecture

The application is composed in `src/App.jsx`. Page sections are ordinary React components; shared visual behavior is handled by the spotlight, loader, reveal, photo, orbit, and scrollbar components.

### High-level application flow

~~~~mermaid
flowchart TD
  Entry["src/main.jsx"] --> App["src/App.jsx"]
  App --> Sections["Page sections"]
  App --> Loader["PageLoader"]
  App --> Spotlight["SpotlightCanvas"]
  App --> Lenis["ReactLenis root"]
  Sections --> UI["Shared UI components"]
  Sections --> Data["src/data/gallery.js"]
  Spotlight --> Motion["Motion values and springs"]
  Motion --> Uniforms["Shader uniform updates"]
  Config["spotlight-config.js"] --> Uniforms
  Shader["GLSL shader source"] --> Material["Three.js ShaderMaterial"]
  Uniforms --> Material
  Material --> Renderer["Three.js renderer"]
  Renderer --> Canvas["Fixed transparent canvas"]
~~~~

### Source structure

~~~~text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Header.jsx
│   │   ├── loading/
│   │   │   └── PageLoader.jsx
│   │   ├── sections/
│   │   │   ├── CircularOrbitSection.jsx
│   │   │   ├── ClosingSection.jsx
│   │   │   ├── EditorialStories.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── ImageBanner.jsx
│   │   │   ├── LandscapeFeature.jsx
│   │   │   ├── Manifesto.jsx
│   │   │   ├── ParallaxSection.jsx
│   │   │   ├── Philosophy.jsx
│   │   │   └── VisualGallery.jsx
│   │   ├── spotlight/
│   │   │   ├── SpotlightCanvas.jsx
│   │   │   ├── spotlight-config.js
│   │   │   └── spotlight-shader.js
│   │   └── ui/
│   │       ├── CircularTextOrbit.jsx
│   │       ├── Photo.jsx
│   │       ├── Reveal.jsx
│   │       └── ScrollProgressBar.jsx
│   ├── data/
│   │   └── gallery.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
~~~~

### Important files

| File or directory | Responsibility |
| --- | --- |
| `src/main.jsx` | Imports global CSS and mounts the React application in `#root` under `StrictMode`. |
| `src/App.jsx` | Composes the page, manages theme and initial loading state, mounts the single spotlight canvas, and conditionally wraps the page in Lenis. |
| `src/index.css` | Imports Tailwind, defines theme tokens and breakpoints, and contains global rules plus the custom scrollbar styles. |
| `src/data/gallery.js` | Holds image metadata and the ten gallery entries independently of their presentation components. |
| `src/components/sections/` | Contains the page's editorial, gallery, orbit, and parallax sections. |
| `src/components/spotlight/` | Contains WebGL setup, spotlight configuration, and GLSL shader source. |
| `src/components/loading/PageLoader.jsx` | Renders the loading surface and its exit transition. |
| `src/components/ui/` | Contains reusable image, reveal, circular orbit, and scroll-position components. |
| `src/components/layout/` | Contains the header, theme control, and footer. |
| `public/favicon.svg` | The Luma Field mark used by the browser and this README. |
| `vite.config.js` | Configures the React plugin, React Compiler preset, and Tailwind v4 Vite plugin. |

## Spotlight and shader system

The spotlight is the central technical feature. `SpotlightCanvas.jsx` creates one transparent Three.js renderer and places it in a fixed, pointer-transparent canvas above the application content.

### Render setup

The canvas creates:

1. A `THREE.WebGLRenderer` with alpha enabled, antialiasing disabled, depth and stencil buffers disabled, and a low-power preference.
2. A `THREE.Scene`.
3. An `THREE.OrthographicCamera` spanning clip space from -1 to 1.
4. A `THREE.PlaneGeometry(2, 2)` that fills the viewport.
5. A `THREE.ShaderMaterial` using the vertex and fragment shader strings exported from `spotlight-shader.js`.

The clear color is transparent. The plane therefore acts as a full-viewport overlay: the fragment shader controls the overlay's per-pixel color and alpha while the actual page remains rendered underneath.

### Motion values to shader uniforms

Pointer coordinates and activation are represented as Motion values. `useSpring` smooths the pointer's horizontal and vertical coordinates, the active state, and the reveal radius. The render function reads those spring values and writes them to shader uniforms before calling `renderer.render(scene, camera)`.

~~~~mermaid
flowchart LR
  Pointer["Pointer movement"] --> Values["pointerX / pointerY"]
  Ambient["Random ambient drift"] --> Values
  Values --> Springs["Motion useSpring"]
  Active["Active state"] --> Springs
  Springs --> Render["Render callback"]
  Config["SPOTLIGHT_CONFIG"] --> Render
  Render --> Uniforms["Shader uniforms"]
  Uniforms --> Fragment["Fragment shader"]
  Fragment --> Pixels["Overlay pixels"]
~~~~

The pointer is read in viewport CSS pixels. JavaScript multiplies it by the renderer's pixel ratio before updating `uPointer`. In the fragment shader, `gl_FragCoord` and the pointer coordinate are brought back to CSS-pixel space using `uDpr`; the shader also flips the pointer's vertical coordinate to match WebGL's fragment coordinate orientation.

### Uniform reference

| Uniform | Source | Purpose |
| --- | --- | --- |
| `uResolution` | Renderer drawing-buffer size | Current drawing-buffer dimensions |
| `uPointer` | Smoothed pointer position | Spotlight centre in drawing-buffer coordinates |
| `uDpr` | Renderer pixel ratio | Maps drawing-buffer pixels to CSS pixels |
| `uRadius` | Configured radius multiplied by the smoothed active value | Clear centre radius |
| `uFeather` | Spotlight configuration | Width of the soft edge beyond the radius |
| `uDarkness` | Configuration and active theme/mode | Darkness outside the reveal |
| `uActive` | Smoothed active state | Blends the reveal in or out |
| `uGlowColor` | Theme-aware configuration | Ambient glow tint |
| `uGlowStrength` | Ambient mode and theme | Strength of the optional loading glow |

### Fragment shader behavior

The shader in `spotlight-shader.js` evaluates each fragment:

- It calculates the distance from the fragment to the pointer.
- `smoothstep(uRadius, uRadius + uFeather, distanceFromPointer)` creates the feathered transition from the clear centre to the dark surround.
- `uActive` blends the feathered reveal into the inactive, uniformly dark overlay.
- In ambient mode, a second falloff creates a soft glow around the moving centre.
- The glow and dark overlay alpha are combined before writing the final fragment color.

The vertex shader is intentionally small: it writes the plane's clip-space position directly to `gl_Position`. The visual work happens in the fragment shader.

### Configuration

Edit `src/components/spotlight/spotlight-config.js` to tune the effect.

| Setting | Current value | Purpose |
| --- | ---: | --- |
| `darkness` | `0.72` | Light-theme pointer-mode darkness |
| `darkModeDarkness` | `0.74` | Dark-theme pointer-mode darkness |
| `radius` | `258` | Base reveal radius in CSS pixels |
| `feather` | `176` | Soft transition width in CSS pixels |
| `maxDevicePixelRatio` | `1.5` | Upper limit for drawing-buffer pixel ratio |
| `ambientDarkness` | `0.78` | Light-theme loading overlay darkness |
| `ambientDarkModeDarkness` | `0.82` | Dark-theme loading overlay darkness |
| `ambientStartDelayMs` | `420` | Delay before the first ambient move |
| `ambientMoveMinMs` / `ambientMoveMaxMs` | `2100` / `3100` | Random interval between ambient targets |

Spring settings and ambient glow colors are defined in the same configuration object. Adjust the radius and feather together to change the aperture without creating a hard edge.

### Rendering lifecycle and cleanup

The renderer is event-driven rather than driven by a permanent animation loop. It renders when spring values change, the theme causes a refresh, or the viewport is resized. Ambient movement schedules a new random target with a timeout; the Motion springs animate between those targets and trigger renders.

The component also:

- Hides the canvas when fine pointer/hover support is unavailable or reduced motion is requested.
- Uses a capped device pixel ratio to limit drawing-buffer cost.
- Handles resize by updating renderer size, pixel ratio, and resolution uniform.
- Hides the canvas if the WebGL context is lost or initialization fails.
- Removes pointer, resize, visibility, and window event listeners on cleanup.
- Unsubscribes Motion value listeners and disposes the geometry, material, and renderer.

The canvas has `pointer-events: none`, so it does not intercept interaction with the page below it.

## Motion and visual composition

Motion is used for interaction and presentation rather than as a replacement for the WebGL renderer.

| Area | Implementation |
| --- | --- |
| Pointer smoothing | `useMotionValue` and `useSpring` in `SpotlightCanvas.jsx` |
| Section reveals | `Reveal.jsx` uses opacity and vertical movement with viewport entry |
| Gallery cards | `VisualGallery.jsx` animates cards into view and scales images on hover |
| Circular typography | `CircularTextOrbit.jsx` rotates two SVG text rings independently around a stationary image |
| Hero details | `Hero.jsx` rotates its circular label and coordinates the hero reveal with initial loading |
| Editorial accents | Image banner labels and other decorative details use restrained Motion transitions |
| Parallax | `ParallaxSection.jsx` maps scroll progress to image scale, position, clipping planes, and text opacity |
| Loader | `PageLoader.jsx` uses `AnimatePresence` for its surface and content exit |

### Circular orbit

`CircularTextOrbit.jsx` renders two SVG paths with `textPath` content. The outer ring rotates clockwise over 34 seconds; the inner ring rotates counterclockwise over 26 seconds. Their markers rotate with their respective ring. The centre photograph remains fixed. Each instance generates unique SVG path IDs with `useId`.

### Scroll-linked architectural composition

`ParallaxSection.jsx` uses `useScroll` with the section as its target and `useTransform` to map `scrollYProgress` to:

- Background image scale and vertical offset.
- Horizontal movement of left and right clipped image planes.
- Vertical movement of upper and lower planes.
- Opacity and vertical position of editorial text.

The clipped planes reuse the same architectural image so the separated layers remain aligned with the underlying scene. The section uses a sticky viewport while its outer section provides the scroll distance. When reduced motion is enabled, the section presents a static composition instead of the animated planes.

## Initial loading lifecycle

The initial loader and the spotlight share the same application lifecycle. `SpotlightCanvas` is mounted once; `App.jsx` changes its mode from `ambient` to `pointer` after the page is ready. It is not replaced with a second canvas.

The app waits for three readiness conditions:

1. The browser `window` load event has fired.
2. The hero image has loaded and its image decode promise has settled. A failed hero image also releases this condition so the loader cannot remain stuck.
3. `document.fonts.ready` has settled after the load event.

When all three conditions are satisfied, the app schedules the entry state on the next animation frame. The hero reveal becomes active, `isLoading` becomes false, the spotlight switches to pointer mode, the custom scrollbar appears, and the loader exits.

~~~~mermaid
sequenceDiagram
  participant Browser
  participant App
  participant Hero
  participant Fonts
  participant Loader
  participant Spotlight
  Browser->>App: window load event
  Hero->>App: hero image decoded or failed
  App->>Fonts: wait for document.fonts.ready
  App->>App: verify all readiness flags
  App->>App: schedule entry on animation frame
  App->>Hero: set entered state
  App->>Spotlight: switch ambient mode to pointer mode
  App->>Loader: remove loading surface and content
~~~~

`PageLoader.jsx` uses `AnimatePresence` to fade the background surface and loader content out. The spotlight canvas sits above the loader surface and below the loader content, so the ambient light remains visible while the status text stays legible.

## Smooth scrolling and custom scrollbar

`App.jsx` wraps the page in `ReactLenis` when reduced motion is not requested. The root Lenis options are:

| Option | Value |
| --- | ---: |
| `lerp` | `0.085` |
| `smoothWheel` | `true` |
| `syncTouch` | `false` |
| `wheelMultiplier` | `0.9` |

When `useReducedMotion()` is active, the app renders the page without the Lenis wrapper.

`ScrollProgressBar.jsx` provides a custom vertical page-position control. It measures document height and viewport size, updates as the page scrolls or resizes, and observes document size changes with `ResizeObserver`. The thumb can be dragged, and the control supports arrow keys, Page Up/Down, Home, and End. It calls Lenis `scrollTo` when available and falls back to native `window.scrollTo`.

The browser scrollbar chrome is hidden in `src/index.css`, but native page scrolling is not disabled. The custom rail has a translucent, blurred track and a more prominent theme-aware thumb. Light and dark values are maintained as CSS custom properties.

## Themes, styling, and responsive layout

Tailwind CSS v4 is imported in `src/index.css` and integrated through `@tailwindcss/vite` in `vite.config.js`. The stylesheet defines:

- Shared design tokens through `@theme inline`.
- A custom `dark` variant based on `data-theme`.
- Light and dark CSS variables for surfaces, text, lines, accents, and scrollbar colors.
- DM Sans, Manrope, and DM Mono font families.
- `mobile` and `tablet` Tailwind breakpoints.
- Global base styles, selection colors, image grain texture, and custom scrollbar styles.

`App.jsx` owns the theme state. It stores the selection under the local-storage key `luma-field-theme`, updates `data-theme` on the document element, and updates the browser theme color. `index.html` contains a small early script that reads the saved theme before React mounts to reduce a theme flash on initial paint.

The header and footer use the same circular L mark and wordmark. The browser favicon uses the matching mark in `public/favicon.svg`.

## Photography and content data

`src/data/gallery.js` keeps photo metadata and gallery entries separate from the section components. The image helper builds Unsplash CDN image URLs from photo IDs and requested widths. Each photo object includes descriptive alt text and source/photographer metadata; `galleryItems` defines the ten image cards and their labels.

The shared `Photo.jsx` component uses asynchronous image decoding and defaults to lazy loading. The hero overrides this with eager loading and high fetch priority because its decode state is part of the page-entry lifecycle. Other sections and gallery images are loaded lazily.

Photography source links and photographer fields are maintained alongside the image data. Review those individual source pages and the [Unsplash License](https://unsplash.com/license) before reusing or redistributing imagery.

## Getting started

### Requirements

- Node.js and npm installed.
- A Node.js version compatible with the Vite version declared in `package.json`.

The repository does not currently declare a specific Node.js engine range.

### Install and run

~~~~bash
git clone https://github.com/VishalChoudhary01/Luma-Field-Spotlight.git
cd Luma-Field-Spotlight
npm ci
npm run dev
~~~~

Vite prints the local development URL in the terminal.

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run lint` | Runs Oxlint |
| `npm run build` | Creates the production build |
| `npm run preview` | Serves the generated production build locally |

### Production build

~~~~bash
npm run lint
npm run build
npm run preview
~~~~

Vite writes the production output to `dist/` using its default build configuration.

## Deployment

The live experience is deployed at [dark-background-reveal-mouse.vercel.app](https://dark-background-reveal-mouse.vercel.app/).

No custom `vercel.json` or other repository-specific Vercel deployment configuration is present in the inspected source tree. The Vercel project settings therefore remain the source of truth for deployment configuration. The application build command is `npm run build`, and the standard Vite output directory is `dist`.

## Performance and accessibility

The implementation includes the following safeguards:

- **Event-driven WebGL rendering:** no permanent render loop is used for the spotlight.
- **GPU limits:** the renderer uses low-power settings and caps device pixel ratio at 1.5.
- **Resource cleanup:** Motion subscriptions, browser listeners, geometry, material, and renderer are cleaned up when the canvas unmounts.
- **Graceful WebGL fallback:** the page remains usable if WebGL initialization fails or its context is lost.
- **Input passthrough:** the fixed spotlight canvas does not capture pointer events.
- **Touch behavior:** the spotlight is hidden on devices without fine-pointer and hover support.
- **Reduced motion:** spotlight rendering is disabled; orbit and scroll-linked movement become static; the app skips Lenis.
- **Image loading:** non-hero photography is lazy-loaded, while the hero image is prioritized for the initial reveal.
- **Keyboard access:** the theme control is a button, the page navigation uses links, and the custom scrollbar supports keyboard movement and exposes its current value.

## Where to make changes

| To change… | Edit… |
| --- | --- |
| Spotlight darkness, radius, feather, springs, ambient timing, or glow | `src/components/spotlight/spotlight-config.js` |
| Spotlight math and visual falloff | `src/components/spotlight/spotlight-shader.js` |
| Three.js setup, pointer handling, ambient movement, and render lifecycle | `src/components/spotlight/SpotlightCanvas.jsx` |
| Page composition, readiness gates, theme state, and Lenis options | `src/App.jsx` |
| Initial loader content and exit animation | `src/components/loading/PageLoader.jsx` |
| Header navigation and theme control | `src/components/layout/Header.jsx` |
| Section content and layout | The matching component in `src/components/sections/` |
| Circular text paths and rotation speeds | `src/components/ui/CircularTextOrbit.jsx` |
| Scroll-linked image planes and text timing | `src/components/sections/ParallaxSection.jsx` |
| Scrollbar behavior | `src/components/ui/ScrollProgressBar.jsx` and the matching styles in `src/index.css` |
| Theme colors, fonts, breakpoints, and global styling | `src/index.css` |
| Photo sources, alt text, credits, and gallery order | `src/data/gallery.js` |

## License and attribution

The repository does not include a project-level software license file. Photography source and attribution metadata are maintained in `src/data/gallery.js`; consult the linked source pages and the applicable image license before reuse.

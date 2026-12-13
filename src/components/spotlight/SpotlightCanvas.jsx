import { useEffect, useRef } from "react";
import { useMotionValue, useSpring } from "motion/react";
import * as THREE from "three";
import { SPOTLIGHT_CONFIG } from "./spotlight-config";
import {
  spotlightFragmentShader,
  spotlightVertexShader,
} from "./spotlight-shader";

function randomBetween(min, max) {
  if (max <= min) return (min + max) * 0.5;
  return min + Math.random() * (max - min);
}

function SpotlightCanvas({ theme = "light", mode = "pointer" }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const modeRef = useRef(mode);
  const renderRef = useRef(null);
  themeRef.current = theme;
  modeRef.current = mode;

  useEffect(() => {
    renderRef.current?.();
  }, [theme]);

  const initialX =
    mode === "ambient" && typeof window !== "undefined" ? window.innerWidth * 0.5 : 0;
  const initialY =
    mode === "ambient" && typeof window !== "undefined" ? window.innerHeight * 0.5 : 0;

  const pointerX = useMotionValue(initialX);
  const pointerY = useMotionValue(initialY);
  const active = useMotionValue(mode === "ambient" ? 1 : 0);

  const smoothX = useSpring(pointerX, SPOTLIGHT_CONFIG.spring);
  const smoothY = useSpring(pointerY, SPOTLIGHT_CONFIG.spring);
  const smoothActive = useSpring(active, SPOTLIGHT_CONFIG.activeSpring);
  const smoothRadius = useSpring(active, SPOTLIGHT_CONFIG.radiusSpring);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Touch-first devices and reduced-motion users get a clean static loader.
    if (!finePointer.matches || reducedMotion.matches) {
      canvas.style.display = "none";
      return undefined;
    }

    let renderer;
    let material;
    let geometry;
    let uniforms;
    let disposed = false;
    let pointerInside = false;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
        premultipliedAlpha: false,
      });

      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, SPOTLIGHT_CONFIG.maxDevicePixelRatio)
      );
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      const drawingBufferSize = new THREE.Vector2();
      renderer.getDrawingBufferSize(drawingBufferSize);

      uniforms = {
        uResolution: { value: drawingBufferSize },
        uPointer: {
          value: new THREE.Vector2(
            window.innerWidth * renderer.getPixelRatio() * 0.5,
            window.innerHeight * renderer.getPixelRatio() * 0.5
          ),
        },
        uDpr: { value: renderer.getPixelRatio() },
        uRadius: { value: SPOTLIGHT_CONFIG.radius },
        uFeather: { value: SPOTLIGHT_CONFIG.feather },
        uDarkness: { value: SPOTLIGHT_CONFIG.darkness },
        uActive: { value: modeRef.current === "ambient" ? 1 : 0 },
        uGlowColor: { value: new THREE.Color(SPOTLIGHT_CONFIG.ambientLightGlowColor) },
        uGlowStrength: { value: 0 },
      };

      material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: spotlightVertexShader,
        fragmentShader: spotlightFragmentShader,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      });
      geometry = new THREE.PlaneGeometry(2, 2);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 1;
      scene.add(new THREE.Mesh(geometry, material));

      const render = () => {
        if (disposed || !renderer || !uniforms) return;

        const dpr = renderer.getPixelRatio();
        const isAmbient = modeRef.current === "ambient";
        const isDark = themeRef.current === "dark";

        uniforms.uPointer.value.set(smoothX.get() * dpr, smoothY.get() * dpr);
        uniforms.uActive.value = smoothActive.get();
        uniforms.uRadius.value = SPOTLIGHT_CONFIG.radius * smoothRadius.get();
        uniforms.uDarkness.value = isAmbient
          ? isDark
            ? SPOTLIGHT_CONFIG.ambientDarkModeDarkness
            : SPOTLIGHT_CONFIG.ambientDarkness
          : isDark
            ? SPOTLIGHT_CONFIG.darkModeDarkness
            : SPOTLIGHT_CONFIG.darkness;
        uniforms.uGlowStrength.value = isAmbient
          ? isDark
            ? SPOTLIGHT_CONFIG.ambientDarkGlow
            : SPOTLIGHT_CONFIG.ambientLightGlow
          : 0;
        uniforms.uGlowColor.value.setHex(
          isDark
            ? SPOTLIGHT_CONFIG.ambientDarkGlowColor
            : SPOTLIGHT_CONFIG.ambientLightGlowColor
        );

        renderer.render(scene, camera);
      };

      renderRef.current = render;

      const unsubscribeX = smoothX.on("change", render);
      const unsubscribeY = smoothY.on("change", render);
      const unsubscribeActive = smoothActive.on("change", render);
      const unsubscribeRadius = smoothRadius.on("change", render);

      const handlePointerMove = (event) => {
        if (modeRef.current === "ambient" || event.pointerType === "touch") return;

        if (!pointerInside) {
          pointerInside = true;
          // Re-entry starts at the live cursor position; only the aperture size animates.
          pointerX.jump(event.clientX);
          pointerY.jump(event.clientY);
          smoothX.jump(event.clientX);
          smoothY.jump(event.clientY);
        } else {
          pointerX.set(event.clientX);
          pointerY.set(event.clientY);
        }

        active.set(1);
      };

      const handlePointerLeave = () => {
        if (modeRef.current === "ambient") return;
        pointerInside = false;
        active.set(0);
      };

      const handleResize = () => {
        if (!renderer || disposed) return;
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, SPOTLIGHT_CONFIG.maxDevicePixelRatio)
        );
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        renderer.getDrawingBufferSize(uniforms.uResolution);
        uniforms.uDpr.value = renderer.getPixelRatio();
        render();
      };

      const handleVisibilityChange = () => {
        if (document.visibilityState === "hidden") {
          active.set(0);
        } else if (modeRef.current === "ambient") {
          active.set(1);
        }
      };

      const handleContextLost = (event) => {
        event.preventDefault();
        canvas.style.display = "none";
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("blur", handlePointerLeave);
      window.addEventListener("resize", handleResize, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
      document.addEventListener("visibilitychange", handleVisibilityChange);
      canvas.addEventListener("webglcontextlost", handleContextLost, false);

      render();

      return () => {
        disposed = true;
        renderRef.current = null;
        unsubscribeX();
        unsubscribeY();
        unsubscribeActive();
        unsubscribeRadius();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("blur", handlePointerLeave);
        window.removeEventListener("resize", handleResize);
        document.removeEventListener("mouseleave", handlePointerLeave);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        canvas.removeEventListener("webglcontextlost", handleContextLost, false);
        geometry?.dispose();
        material?.dispose();
        renderer?.dispose();
      };
    } catch (error) {
      // WebGL is an enhancement. Initialization failure must not affect usability.
      console.warn("Spotlight WebGL could not be initialized.", error);
      canvas.style.display = "none";
    }

    return () => {
      disposed = true;
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
    };
  }, [active, pointerX, pointerY, smoothActive, smoothRadius, smoothX, smoothY]);

  useEffect(() => {
    if (mode !== "ambient") {
      active.set(0);
      return undefined;
    }

    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    active.set(1);

    const centerX = window.innerWidth * 0.5;
    const centerY = window.innerHeight * 0.5;
    pointerX.jump(centerX);
    pointerY.jump(centerY);
    smoothX.jump(centerX);
    smoothY.jump(centerY);

    let timer;
    const drift = () => {
      const horizontalMargin = Math.min(
        SPOTLIGHT_CONFIG.radius + SPOTLIGHT_CONFIG.feather * 0.45,
        window.innerWidth * 0.24
      );
      const verticalMargin = Math.min(
        SPOTLIGHT_CONFIG.radius + SPOTLIGHT_CONFIG.feather * 0.35,
        window.innerHeight * 0.24
      );

      pointerX.set(randomBetween(horizontalMargin, window.innerWidth - horizontalMargin));
      pointerY.set(randomBetween(verticalMargin, window.innerHeight - verticalMargin));
      timer = window.setTimeout(
        drift,
        SPOTLIGHT_CONFIG.ambientMoveMinMs +
          Math.random() *
            (SPOTLIGHT_CONFIG.ambientMoveMaxMs - SPOTLIGHT_CONFIG.ambientMoveMinMs)
      );
    };

    timer = window.setTimeout(drift, SPOTLIGHT_CONFIG.ambientStartDelayMs);

    return () => window.clearTimeout(timer);
  }, [mode, active, pointerX, pointerY, smoothX, smoothY]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[70] h-full w-full"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

export default SpotlightCanvas;

import { useEffect, useRef } from "react";
import { useMotionValue, useSpring } from "motion/react";
import * as THREE from "three";
import { SPOTLIGHT_CONFIG } from "./spotlight-config";
import {
  spotlightFragmentShader,
  spotlightVertexShader,
} from "./spotlight-shader";

function SpotlightCanvas({ theme = "light" }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const renderRef = useRef(null);
  themeRef.current = theme;

  useEffect(() => {
    renderRef.current?.();
  }, [theme]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const active = useMotionValue(0);

  const smoothX = useSpring(pointerX, SPOTLIGHT_CONFIG.spring);
  const smoothY = useSpring(pointerY, SPOTLIGHT_CONFIG.spring);
  const smoothActive = useSpring(active, SPOTLIGHT_CONFIG.activeSpring);
  const smoothRadius = useSpring(active, SPOTLIGHT_CONFIG.radiusSpring);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Touch-first devices and reduced-motion users get the unobstructed page.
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
        uActive: { value: 0 },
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
        uniforms.uPointer.value.set(smoothX.get() * dpr, smoothY.get() * dpr);
        uniforms.uActive.value = smoothActive.get();
        uniforms.uRadius.value = SPOTLIGHT_CONFIG.radius * smoothRadius.get();
        uniforms.uDarkness.value =
          themeRef.current === "dark"
            ? SPOTLIGHT_CONFIG.darkModeDarkness
            : SPOTLIGHT_CONFIG.darkness;
        renderer.render(scene, camera);
      };

      renderRef.current = render;

      const unsubscribeX = smoothX.on("change", render);
      const unsubscribeY = smoothY.on("change", render);
      const unsubscribeActive = smoothActive.on("change", render);
      const unsubscribeRadius = smoothRadius.on("change", render);

      const handlePointerMove = (event) => {
        if (event.pointerType === "touch") return;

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
        if (document.visibilityState === "hidden") active.set(0);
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

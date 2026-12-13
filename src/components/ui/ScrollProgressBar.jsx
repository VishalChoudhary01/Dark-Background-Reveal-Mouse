import { useCallback, useEffect, useRef, useState } from "react";

const INITIAL_METRICS = {
  progress: 0,
  thumbHeight: 36,
  trackHeight: 144,
  scrollable: false,
};

function ScrollProgressBar({ lenisRef }) {
  const railRef = useRef(null);
  const dragOffsetRef = useRef(null);
  const maxScrollRef = useRef(0);
  const metricsRef = useRef(INITIAL_METRICS);
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [isDragging, setIsDragging] = useState(false);

  metricsRef.current = metrics;

  const updateMetrics = useCallback(() => {
    const root = document.documentElement;
    const scrollHeight = Math.max(root.scrollHeight, document.body.scrollHeight);
    const viewportHeight = window.innerHeight;
    const maxScroll = Math.max(scrollHeight - viewportHeight, 0);
    const trackHeight = railRef.current?.clientHeight || 144;
    const thumbHeight = Math.min(
      trackHeight,
      Math.max(36, trackHeight * (viewportHeight / Math.max(scrollHeight, 1)))
    );
    const scrollTop = window.scrollY || root.scrollTop || 0;

    maxScrollRef.current = maxScroll;
    setMetrics({
      progress: maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0,
      thumbHeight,
      trackHeight,
      scrollable: maxScroll > 1,
    });
  }, []);

  const scrollTo = useCallback(
    (top, immediate = true) => {
      const nextTop = Math.min(maxScrollRef.current, Math.max(0, top));
      const lenis = lenisRef?.current?.lenis;

      if (lenis?.scrollTo) {
        lenis.scrollTo(nextTop, { immediate });
      } else {
        window.scrollTo({
          top: nextTop,
          behavior: immediate ? "auto" : "smooth",
        });
      }
    },
    [lenisRef]
  );

  const setScrollFromPointer = useCallback(
    (clientY) => {
      const rail = railRef.current;
      const offset = dragOffsetRef.current;
      if (!rail || offset === null) return;

      const rect = rail.getBoundingClientRect();
      const thumbHeight = metricsRef.current.thumbHeight;
      const availableTrack = Math.max(rect.height - thumbHeight, 1);
      const nextThumbTop = Math.min(availableTrack, Math.max(0, clientY - rect.top - offset));
      const progress = nextThumbTop / availableTrack;
      scrollTo(progress * maxScrollRef.current, true);
    },
    [scrollTo]
  );

  const handlePointerDown = (event) => {
    if (event.button !== 0 || !metricsRef.current.scrollable) return;
    event.preventDefault();

    const rail = railRef.current;
    const thumb = rail?.querySelector("[data-scroll-thumb]");
    if (!rail || !thumb) return;

    const railRect = rail.getBoundingClientRect();
    const thumbRect = thumb.getBoundingClientRect();
    const pointerOnThumb = event.clientY >= thumbRect.top && event.clientY <= thumbRect.bottom;

    dragOffsetRef.current = pointerOnThumb
      ? event.clientY - thumbRect.top
      : metricsRef.current.thumbHeight / 2;

    rail.setPointerCapture(event.pointerId);
    setIsDragging(true);
    setScrollFromPointer(event.clientY);
  };

  const handlePointerMove = (event) => {
    if (dragOffsetRef.current === null) return;
    event.preventDefault();
    setScrollFromPointer(event.clientY);
  };

  const endDragging = () => {
    dragOffsetRef.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (event) => {
    const currentTop = metricsRef.current.progress * maxScrollRef.current;
    const viewportStep = window.innerHeight * 0.88;
    let nextTop;

    switch (event.key) {
      case "ArrowDown":
        nextTop = currentTop + 72;
        break;
      case "ArrowUp":
        nextTop = currentTop - 72;
        break;
      case "PageDown":
        nextTop = currentTop + viewportStep;
        break;
      case "PageUp":
        nextTop = currentTop - viewportStep;
        break;
      case "Home":
        nextTop = 0;
        break;
      case "End":
        nextTop = maxScrollRef.current;
        break;
      default:
        return;
    }

    event.preventDefault();
    scrollTo(nextTop, false);
  };

  useEffect(() => {
    updateMetrics();

    window.addEventListener("scroll", updateMetrics, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });

    const lenis = lenisRef?.current?.lenis;
    lenis?.on?.("scroll", updateMetrics);

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateMetrics);
      resizeObserver.observe(document.documentElement);
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener("scroll", updateMetrics);
      window.removeEventListener("resize", updateMetrics);
      lenis?.off?.("scroll", updateMetrics);
      resizeObserver?.disconnect();
    };
  }, [lenisRef, updateMetrics]);

  const thumbTravel = Math.max(metrics.trackHeight - metrics.thumbHeight, 0);
  const thumbOffset = metrics.progress * thumbTravel;
  const progressValue = Math.round(metrics.progress * 100);

  return (
    <div
      ref={railRef}
      className={"custom-scrollbar" + (isDragging ? " is-dragging" : "")}
      role="scrollbar"
      aria-label="Page scroll position"
      aria-controls="main-content"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progressValue}
      aria-valuetext={progressValue + " percent of page"}
      tabIndex={metrics.scrollable ? 0 : -1}
      hidden={!metrics.scrollable}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDragging}
      onPointerCancel={endDragging}
      onLostPointerCapture={endDragging}
      onKeyDown={handleKeyDown}
    >
      <span className="custom-scrollbar__track" aria-hidden="true" />
      <span
        data-scroll-thumb
        className="custom-scrollbar__thumb"
        aria-hidden="true"
        style={{
          height: metrics.thumbHeight + "px",
          transform: "translate3d(0, " + thumbOffset + "px, 0)",
        }}
      />
    </div>
  );
}

export default ScrollProgressBar;

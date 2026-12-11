import { useEffect, useRef } from "react";

/**
 * PixelCompanion
 * Fixed pixel-art avatar that travels down a thin right-hand rail as the user
 * scrolls the home page. Modular by design: swap the inline SVG sprite (or
 * replace it with an <img>) without touching the scroll logic.
 *
 * Performance notes:
 * - Passive scroll listener, coalesced into one requestAnimationFrame tick.
 * - Movement only via `transform: translate3d(...)` (GPU compositor, zero layout).
 * - Frame switching (idle/walk) via a data attribute + CSS, no React re-renders.
 * - `prefers-reduced-motion` users get a static sprite. Hidden below 900px.
 */

const PIXEL_PALETTE = {
  H: "#23282f", // hair
  S: "#f2c79a", // skin
  E: "#1a1d23", // eyes
  T: "#0f4c5c", // shirt (brand primary)
  G: "#43c59e", // collar accent (brand secondary)
  P: "#2a3440", // pants
  D: "#43c59e", // sneakers
};

// 12x16 sprite: shared head + torso, two leg poses.
const SPRITE_BODY = [
  "....HHHH....",
  "...HHHHHH...",
  "..HHHHHHHH..",
  "..HSSSSSSH..",
  "..SESSSSES..",
  "..SSSSSSSS..",
  "...SSSSSS...",
  "....GGGG....",
  "..TTTTTTTT..",
  "..TTTTTTTT..",
  "..STTTTTTS..",
  "...PPPPPP...",
];

const SPRITE_LEGS_IDLE = [
  "....PPPP....",
  "....PPPP....",
  "....DDDD....",
  "............",
];

const SPRITE_LEGS_WALK = [
  "...PP..PP...",
  "...PP..PP...",
  "...DD..DD...",
  "............",
];

const renderPixels = (rows, offsetY) =>
  rows.flatMap((row, y) =>
    row.split("").map((char, x) => {
      if (char === ".") return null;
      return (
        <rect
          key={`${offsetY + y}-${x}`}
          x={x}
          y={offsetY + y}
          width={1}
          height={1}
          fill={PIXEL_PALETTE[char]}
        />
      );
    })
  );

const IDLE_TIMEOUT_MS = 220;

const PixelCompanion = () => {
  const trackRef = useRef(null);
  const spriteRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const sprite = spriteRef.current;
    if (!track || !sprite) return undefined;

    // Reduced motion: leave the sprite static at the top of the rail.
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let frameRequestId = null;
    let resizeRequestId = null;
    let idleTimer = null;
    let lastScrollY = window.scrollY;
    let travel = 0;

    const measure = () => {
      travel = Math.max(track.clientHeight - sprite.offsetHeight, 0);
    };

    const updateSprite = () => {
      frameRequestId = null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      sprite.style.transform = `translate3d(0, ${(progress * travel).toFixed(
        1
      )}px, 0)`;

      // Walk while scrolling, back to idle shortly after it stops.
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      if (delta > 1) {
        sprite.dataset.frame = "walk";
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          sprite.dataset.frame = "idle";
        }, IDLE_TIMEOUT_MS);
      }
    };

    const onScroll = () => {
      if (frameRequestId === null) {
        frameRequestId = requestAnimationFrame(updateSprite);
      }
    };

    const onResize = () => {
      if (resizeRequestId === null) {
        resizeRequestId = requestAnimationFrame(() => {
          resizeRequestId = null;
          measure();
          updateSprite();
        });
      }
    };

    measure();
    updateSprite();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frameRequestId !== null) cancelAnimationFrame(frameRequestId);
      if (resizeRequestId !== null) cancelAnimationFrame(resizeRequestId);
      window.clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div className="pixel-companion" aria-hidden="true">
      <div className="pixel-companion__track" ref={trackRef}>
        <div className="pixel-companion__sprite" ref={spriteRef} data-frame="idle">
          <svg
            viewBox="0 0 12 16"
            width="42"
            height="56"
            shapeRendering="crispEdges"
            focusable="false"
          >
            {renderPixels(SPRITE_BODY, 0)}
            <g data-pixel-frame="idle">{renderPixels(SPRITE_LEGS_IDLE, 12)}</g>
            <g data-pixel-frame="walk">{renderPixels(SPRITE_LEGS_WALK, 12)}</g>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default PixelCompanion;

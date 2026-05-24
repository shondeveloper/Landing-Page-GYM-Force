import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const previousBodyCursor = document.body.style.cursor;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const hasFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (prefersReducedMotion || !hasFinePointer) {
      cursor.style.display = "none";
      document.body.style.cursor = "auto";
      return () => {
        document.body.style.cursor = previousBodyCursor;
      };
    }

    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer")
      ) {
        isHoveringRef.current = true;
      }
    };

    const handleMouseOut = () => {
      isHoveringRef.current = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    let animId = 0;
    let isRunning = false;

    const animate = () => {
      if (document.visibilityState !== "visible") {
        isRunning = false;
        return;
      }

      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.08;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.08;

      const size = isHoveringRef.current ? 40 : 12;
      cursor.style.transform = `translate(${posRef.current.x - size / 2}px, ${posRef.current.y - size / 2}px)`;
      cursor.style.width = `${size}px`;
      cursor.style.height = `${size}px`;

      animId = requestAnimationFrame(animate);
    };

    const start = () => {
      if (isRunning || document.visibilityState !== "visible") return;
      isRunning = true;
      animId = requestAnimationFrame(animate);
    };

    const stop = () => {
      isRunning = false;
      cancelAnimationFrame(animId);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        start();
      } else {
        stop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.body.style.cursor = previousBodyCursor;
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        backgroundColor: "#E0523F",
        mixBlendMode: "exclusion",
        pointerEvents: "none",
        zIndex: 9999,
        transition: "width 0.3s ease, height 0.3s ease",
      }}
    />
  );
}

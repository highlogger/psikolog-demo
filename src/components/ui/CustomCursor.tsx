"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isTouch, setIsTouch] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorX = useSpring(x, springConfig);
  const cursorY = useSpring(y, springConfig);
  const cursorDotX = useSpring(dotX, { damping: 15, stiffness: 500, mass: 0.1 });
  const cursorDotY = useSpring(dotY, { damping: 15, stiffness: 500, mass: 0.1 });

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);

      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, [data-cursor-hover], [data-cursor-text], input, textarea, select, [role="button"]'
      );

      if (interactive) {
        setIsHovering(true);
        const textAttr = (interactive as HTMLElement).dataset?.cursorText;
        if (textAttr) setCursorText(textAttr);
      } else {
        setIsHovering(false);
        setCursorText("");
      }
    },
    [x, y, dotX, dotY, isVisible]
  );

  const handleMouseDown = () => setIsClicking(true);
  const handleMouseUp = () => setIsClicking(false);
  const handleMouseLeave = () => setIsVisible(false);
  const handleMouseEnter = () => setIsVisible(true);

  useEffect(() => {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [handleMouseMove]);

  if (isTouch) return null;

  return (
    <>
      {/* Main cursor ring */}
      <motion.div
        ref={cursorRef}
        className="pointer-events-none fixed z-[9999] flex items-center justify-center"
        style={{
          left: cursorX,
          top: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isHovering ? 64 : isClicking ? 28 : 36,
          height: isHovering ? 64 : isClicking ? 28 : 36,
          borderColor: isHovering
            ? "rgba(90, 130, 86, 0.6)"
            : "rgba(90, 130, 86, 0.35)",
          borderWidth: isClicking ? 2.5 : 1.5,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="rounded-full border transition-colors duration-300"
          style={{
            width: "100%",
            height: "100%",
            borderColor: "inherit",
            borderWidth: "inherit",
          }}
        />
        {cursorText && (
          <span className="absolute text-xs font-medium tracking-wider text-[var(--color-primary-600)] whitespace-nowrap">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center dot */}
      <motion.div
        ref={cursorDotRef}
        className="pointer-events-none fixed z-[9999] rounded-full bg-[var(--color-primary-500)]"
        style={{
          left: cursorDotX,
          top: cursorDotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isHovering ? 0 : 6,
          height: isHovering ? 0 : 6,
          scale: isClicking ? 0.5 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </>
  );
}

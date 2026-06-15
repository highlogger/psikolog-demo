"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion } from "motion/react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  strength?: number;
  dataCursorText?: string;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  type = "button",
  strength = 0.3,
  dataCursorText,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = (e.clientX - centerX) * strength;
    const distY = (e.clientY - centerY) * strength;
    setPosition({ x: distX, y: distY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const motionProps = {
    ref,
    animate: { x: position.x, y: position.y },
    transition: { type: "spring" as const, stiffness: 150, damping: 15, mass: 0.1 },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  };

  const buttonContent = (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      data-cursor-hover
      data-cursor-text={dataCursorText}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <motion.div {...motionProps}>
        <a href={href}>{buttonContent}</a>
      </motion.div>
    );
  }

  return (
    <motion.div {...motionProps}>
      <button type={type} onClick={onClick}>
        {buttonContent}
      </button>
    </motion.div>
  );
}

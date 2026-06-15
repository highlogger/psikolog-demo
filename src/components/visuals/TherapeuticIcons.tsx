"use client";

import { motion } from "motion/react";

export function MindIcon() {
  return (
    <motion.svg
      viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      whileHover={{ rotate: [0, -5, 5, 0] }}
      transition={{ duration: 0.6 }}
    >
      <defs>
        <linearGradient id="mindGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5a8256" />
          <stop offset="100%" stopColor="#749c70" />
        </linearGradient>
        <radialGradient id="mindGlow">
          <stop offset="0%" stopColor="#5a8256" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#5a8256" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="url(#mindGlow)" />
      <path d="M26 20 Q32 8 38 20 Q48 18 44 28 Q56 30 48 40 Q42 44 38 52 Q32 56 26 52 Q22 44 16 40 Q8 30 20 28 Q16 18 26 20Z" stroke="url(#mindGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="28" cy="30" r="3" fill="url(#mindGrad)" opacity="0.6" />
      <circle cx="36" cy="30" r="3" fill="url(#mindGrad)" opacity="0.6" />
      <path d="M27 38 Q32 42 37 38" stroke="url(#mindGrad)" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="32" cy="32" r="2" fill="url(#mindGrad)" />
    </motion.svg>
  );
}

export function HeartIcon() {
  return (
    <motion.svg
      viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <defs>
        <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eab60a" />
          <stop offset="100%" stopColor="#ca8d05" />
        </linearGradient>
        <radialGradient id="heartGlow">
          <stop offset="0%" stopColor="#eab60a" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#eab60a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="url(#heartGlow)" />
      <path d="M32 46C32 46 14 34 14 24C14 17 19 12 26 12C29 12 31 13.5 32 15C33 13.5 35 12 38 12C45 12 50 17 50 24C50 34 32 46 32 46Z" stroke="url(#heartGrad)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
    </motion.svg>
  );
}

export function GrowthIcon() {
  return (
    <motion.svg
      viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      whileHover={{ rotate: [0, -3, 3, 0] }}
      transition={{ duration: 0.5 }}
    >
      <defs>
        <linearGradient id="growthGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#385237" />
          <stop offset="100%" stopColor="#749c70" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="#5a8256" opacity="0.07" />
      {/* Stem */}
      <path d="M32 48V28" stroke="url(#growthGrad)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M32 38 Q26 34 22 36 M32 28 Q38 24 42 26 M32 32 Q26 30 22 32" stroke="url(#growthGrad)" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Leaf fills */}
      <ellipse cx="22" cy="36" rx="6" ry="3" fill="#749c70" opacity="0.25" transform="rotate(-20 22 36)" />
      <ellipse cx="42" cy="26" rx="6" ry="3" fill="#749c70" opacity="0.25" transform="rotate(20 42 26)" />
      <ellipse cx="22" cy="32" rx="5" ry="2.5" fill="#749c70" opacity="0.2" transform="rotate(-15 22 32)" />
    </motion.svg>
  );
}

export function ShieldIcon() {
  return (
    <motion.svg
      viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
    >
      <defs>
        <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#466744" />
          <stop offset="100%" stopColor="#5a8256" />
        </linearGradient>
      </defs>
      <path d="M32 10L16 20V34C16 44 22 52 32 56C42 52 48 44 48 34V20L32 10Z" stroke="url(#shieldGrad)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      <path d="M27 32L31 36L38 28" stroke="url(#shieldGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

export function StarIcon() {
  return (
    <motion.svg
      viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
    >
      <defs>
        <linearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fce04a" />
          <stop offset="100%" stopColor="#eab60a" />
        </linearGradient>
      </defs>
      <path d="M32 12L36.5 26H50.5L39 35L42.5 49L32 40L21.5 49L25 35L13.5 26H27.5L32 12Z" stroke="url(#starGrad)" strokeWidth="2" fill="none" strokeLinejoin="round" />
    </motion.svg>
  );
}

export function ChatIcon() {
  return (
    <motion.svg
      viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      whileHover={{ scale: 1.05 }}
    >
      <defs>
        <linearGradient id="chatGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5a8256" />
          <stop offset="100%" stopColor="#9dbb9a" />
        </linearGradient>
      </defs>
      <path d="M16 18H48V38H32L22 48V38H16V18Z" stroke="url(#chatGrad)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      <circle cx="26" cy="28" r="1.5" fill="url(#chatGrad)" />
      <circle cx="32" cy="28" r="1.5" fill="url(#chatGrad)" />
      <circle cx="38" cy="28" r="1.5" fill="url(#chatGrad)" />
    </motion.svg>
  );
}

export function CompassIcon() {
  return (
    <motion.svg
      viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      whileHover={{ rotate: 15 }}
      transition={{ type: "spring", stiffness: 200, damping: 10 }}
    >
      <circle cx="32" cy="32" r="22" stroke="#5a8256" strokeWidth="2.5" fill="none" />
      <circle cx="32" cy="32" r="2" fill="#5a8256" />
      <path d="M32 10L34 30L32 32L30 30L32 10Z" fill="#ca8d05" opacity="0.8" />
      <path d="M32 54L30 34L32 32L34 34L32 54Z" fill="#5a8256" opacity="0.6" />
      <path d="M10 32L30 30L32 32L30 34L10 32Z" fill="#5a8256" opacity="0.4" />
      <path d="M54 32L34 34L32 32L34 30L54 32Z" fill="#5a8256" opacity="0.4" />
    </motion.svg>
  );
}

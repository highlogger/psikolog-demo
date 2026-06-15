"use client";

import { motion } from "motion/react";

export function ClinicIllustration() {
  return (
    <motion.div
      className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <svg
        viewBox="0 0 400 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#faf9f7" />
            <stop offset="100%" stopColor="#f3f1ed" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e7e3db" />
            <stop offset="100%" stopColor="#d5cfc3" />
          </linearGradient>
          <linearGradient id="plantGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a8256" />
            <stop offset="100%" stopColor="#385237" />
          </linearGradient>
          <linearGradient id="plantGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#749c70" />
            <stop offset="100%" stopColor="#466744" />
          </linearGradient>
          <radialGradient id="sunGlow">
            <stop offset="0%" stopColor="#fef5c4" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#fef5c4" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#fef5c4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampGlow">
            <stop offset="0%" stopColor="#fefbe8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#fefbe8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky / Window view */}
        <rect x="0" y="0" width="400" height="500" fill="#f4f7f4" />

        {/* Sun glow through window */}
        <circle cx="320" cy="80" r="120" fill="url(#sunGlow)" />

        {/* Window */}
        <rect x="60" y="40" width="180" height="200" rx="10" fill="#c5d7c3" opacity="0.5" />
        <rect x="70" y="50" width="160" height="180" rx="8" fill="#e3ebe2" stroke="#c5d7c3" strokeWidth="3" />
        {/* Window cross */}
        <line x1="150" y1="50" x2="150" y2="230" stroke="#c5d7c3" strokeWidth="3" />
        <line x1="70" y1="140" x2="230" y2="140" stroke="#c5d7c3" strokeWidth="3" />
        {/* Trees through window */}
        <circle cx="130" cy="170" r="30" fill="#9dbb9a" opacity="0.6" />
        <circle cx="180" cy="180" r="25" fill="#749c70" opacity="0.5" />
        <circle cx="100" cy="185" r="20" fill="#5a8256" opacity="0.4" />
        <rect x="128" y="200" width="4" height="30" fill="#5a8256" opacity="0.5" rx="2" />
        <rect x="178" y="205" width="4" height="25" fill="#5a8256" opacity="0.5" rx="2" />

        {/* Walls */}
        <rect x="0" y="40" width="60" height="420" fill="url(#wallGrad)" />
        <rect x="240" y="40" width="160" height="420" fill="url(#wallGrad)" />
        <rect x="60" y="240" width="180" height="220" fill="url(#wallGrad)" />
        <rect x="0" y="240" width="60" height="220" fill="url(#wallGrad)" />

        {/* Floor */}
        <rect x="0" y="400" width="400" height="100" fill="url(#floorGrad)" />
        <line x1="0" y1="400" x2="400" y2="400" stroke="#bdb4a4" strokeWidth="1.5" />

        {/* Sofa/Couch */}
        <rect x="100" y="360" width="200" height="45" rx="12" fill="#749c70" />
        <rect x="100" y="355" width="200" height="18" rx="9" fill="#5a8256" />
        {/* Sofa legs */}
        <rect x="115" y="405" width="8" height="20" rx="3" fill="#3d2b1f" />
        <rect x="277" y="405" width="8" height="20" rx="3" fill="#3d2b1f" />
        {/* Cushions */}
        <rect x="115" y="348" width="50" height="16" rx="8" fill="#9dbb9a" opacity="0.5" />
        <rect x="235" y="348" width="50" height="16" rx="8" fill="#9dbb9a" opacity="0.5" />

        {/* Coffee table */}
        <rect x="155" y="405" width="90" height="8" rx="3" fill="#938775" />
        <rect x="165" y="413" width="6" height="25" rx="2" fill="#7a6f62" />
        <rect x="229" y="413" width="6" height="25" rx="2" fill="#7a6f62" />

        {/* Plant (left) */}
        <rect x="35" y="330" width="14" height="30" rx="4" fill="#8b6f47" /> {/* pot */}
        <path d="M42 330 Q30 290 20 300 M42 330 Q50 285 60 295 M42 330 Q40 280 42 290 M42 330 Q55 295 70 290 M42 330 Q35 275 30 280 M42 330 Q60 278 65 270" stroke="url(#plantGrad)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="20" cy="297" r="6" fill="url(#plantGrad2)" />
        <circle cx="60" cy="292" r="6" fill="url(#plantGrad2)" />
        <circle cx="42" cy="287" r="6" fill="url(#plantGrad2)" />
        <circle cx="68" cy="288" r="5" fill="url(#plantGrad2)" />
        <circle cx="30" cy="278" r="5" fill="url(#plantGrad2)" />
        <circle cx="63" cy="268" r="5" fill="url(#plantGrad2)" />

        {/* Plant (right) */}
        <rect x="310" y="310" width="18" height="35" rx="5" fill="#8b6f47" />
        <path d="M319 310 Q305 270 295 280 M319 310 Q330 265 340 275 M319 310 Q318 258 322 268 M319 310 Q340 270 350 265 M319 310 Q305 255 300 260" stroke="#466744" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="295" cy="278" r="8" fill="#5a8256" />
        <circle cx="340" cy="273" r="8" fill="#5a8256" />
        <circle cx="322" cy="265" r="7" fill="#5a8256" />
        <circle cx="348" cy="263" r="6" fill="#5a8256" />
        <circle cx="302" cy="258" r="6" fill="#5a8256" />

        {/* Lamp */}
        <rect x="295" y="250" width="4" height="80" fill="#bdb4a4" rx="2" />
        <path d="M275 250 Q297 240 319 250 Z" fill="#f3f1ed" stroke="#d5cfc3" strokeWidth="1.5" />
        <circle cx="297" cy="252" r="25" fill="url(#lampGlow)" />

        {/* Wall art / frame */}
        <rect x="120" y="265" width="70" height="55" rx="4" fill="white" stroke="#d5cfc3" strokeWidth="2.5" />
        {/* Abstract art in frame */}
        <circle cx="145" cy="290" r="12" fill="#fce04a" opacity="0.4" />
        <circle cx="160" cy="300" r="8" fill="#749c70" opacity="0.4" />
        <path d="M135 305 Q145 280 155 305 Q165 280 175 305" stroke="#5a8256" strokeWidth="2" fill="none" opacity="0.5" />

        {/* Rug */}
        <ellipse cx="200" cy="440" rx="130" ry="30" fill="#e3ebe2" opacity="0.5" />
        <ellipse cx="200" cy="440" rx="110" ry="22" fill="#c5d7c3" opacity="0.3" />
        <ellipse cx="200" cy="440" rx="90" ry="14" fill="#9dbb9a" opacity="0.2" />

        {/* Floating decorative elements */}
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="60" cy="130" r="3" fill="#fce04a" opacity="0.3" />
        </motion.g>
        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <circle cx="280" cy="160" r="2.5" fill="#749c70" opacity="0.25" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

export function TherapyRoomIllustration() {
  return (
    <motion.div
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--color-primary-50)] to-[var(--color-accent-50)] shadow-lg"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <radialGradient id="softGlow">
            <stop offset="0%" stopColor="#fef5c4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#fef5c4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background */}
        <rect width="400" height="300" fill="#f4f7f4" />

        {/* Warm glow */}
        <circle cx="200" cy="180" r="180" fill="url(#softGlow)" />

        {/* Two chairs facing each other (therapy setup) */}
        {/* Left chair */}
        <rect x="60" y="140" width="80" height="60" rx="12" fill="#e7e3db" />
        <rect x="60" y="135" width="80" height="18" rx="9" fill="#d5cfc3" />
        <rect x="70" y="200" width="8" height="40" rx="3" fill="#938775" />
        <rect x="122" y="200" width="8" height="40" rx="3" fill="#938775" />
        {/* Armrests */}
        <rect x="50" y="165" width="12" height="35" rx="4" fill="#d5cfc3" />
        <rect x="138" y="165" width="12" height="35" rx="4" fill="#d5cfc3" />

        {/* Right chair */}
        <rect x="260" y="140" width="80" height="60" rx="12" fill="#e7e3db" />
        <rect x="260" y="135" width="80" height="18" rx="9" fill="#d5cfc3" />
        <rect x="270" y="200" width="8" height="40" rx="3" fill="#938775" />
        <rect x="322" y="200" width="8" height="40" rx="3" fill="#938775" />
        <rect x="250" y="165" width="12" height="35" rx="4" fill="#d5cfc3" />
        <rect x="338" y="165" width="12" height="35" rx="4" fill="#d5cfc3" />

        {/* Small table between chairs */}
        <rect x="185" y="185" width="30" height="5" rx="2" fill="#bdb4a4" />
        <rect x="193" y="190" width="4" height="20" rx="1.5" fill="#938775" />

        {/* Tissue box on table */}
        <rect x="192" y="178" width="16" height="8" rx="2" fill="white" />
        <path d="M196 178 L196 186 M204 178 L204 186" stroke="#d5cfc3" strokeWidth="0.8" />

        {/* Small plant */}
        <rect x="355" y="195" width="12" height="18" rx="3" fill="#8b6f47" />
        <circle cx="361" cy="188" r="10" fill="#5a8256" opacity="0.7" />
        <circle cx="356" cy="192" r="6" fill="#749c70" opacity="0.6" />

        {/* Rug */}
        <ellipse cx="200" cy="240" rx="140" ry="25" fill="#c5d7c3" opacity="0.3" />
        <ellipse cx="200" cy="240" rx="120" ry="18" fill="#9dbb9a" opacity="0.2" />

        {/* Floor line */}
        <line x1="0" y1="240" x2="400" y2="240" stroke="#e7e3db" strokeWidth="1" />
        <rect x="0" y="240" width="400" height="60" fill="#f3f1ed" />

        {/* Decorative dots */}
        <circle cx="30" cy="60" r="2" fill="#fce04a" opacity="0.3" />
        <circle cx="370" cy="80" r="3" fill="#749c70" opacity="0.25" />
        <circle cx="350" cy="50" r="1.5" fill="#fce04a" opacity="0.2" />
      </svg>
    </motion.div>
  );
}

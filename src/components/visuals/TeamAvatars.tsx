"use client";

import { motion } from "motion/react";

const AVATAR_CONFIGS = {
  ayse: {
    gradientId: "grad-ayse",
    skinTone: "#f5d5c8",
    hairColor: "#3d2b1f",
    clothingColor: "#5a8256",
    accentColor: "#749c70",
    glasses: true,
    hairStyle: "long",
    gender: "female",
  },
  mehmet: {
    gradientId: "grad-mehmet",
    skinTone: "#e8c9a0",
    hairColor: "#2a2a2a",
    clothingColor: "#1a3a5c",
    accentColor: "#2e6b8a",
    glasses: false,
    hairStyle: "short",
    gender: "male",
  },
  zeynep: {
    gradientId: "grad-zeynep",
    skinTone: "#f0cfb5",
    hairColor: "#5c3d2e",
    clothingColor: "#7c4d6b",
    accentColor: "#a0638b",
    glasses: false,
    hairStyle: "bob",
    gender: "female",
  },
  ali: {
    gradientId: "grad-ali",
    skinTone: "#e6c8a5",
    hairColor: "#1a1a1a",
    clothingColor: "#2d5a3d",
    accentColor: "#4a8c5c",
    glasses: true,
    hairStyle: "short",
    gender: "male",
  },
};

function FemaleLongHair({ skinTone, hairColor, glasses, clothingColor }: typeof AVATAR_CONFIGS.ayse) {
  return (
    <svg viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Background circle */}
      <circle cx="100" cy="115" r="90" fill="url(#grad-bg-ayse)" opacity="0.3" />
      <defs>
        <radialGradient id="grad-bg-ayse">
          <stop offset="0%" stopColor="#5a8256" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#5a8256" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Hair back */}
      <ellipse cx="100" cy="108" rx="62" ry="78" fill={hairColor} />
      <path d="M40 120 Q35 180 55 220 Q75 245 100 248 Q125 245 145 220 Q165 180 160 120" fill={hairColor} />

      {/* Neck */}
      <rect x="85" y="155" width="30" height="35" rx="10" fill={skinTone} />

      {/* Body/Clothing */}
      <path d="M55 185 Q50 220 60 260 L140 260 Q150 220 145 185 Z" fill={clothingColor} />
      <path d="M55 185 Q100 200 145 185 Q130 195 100 200 Q70 195 55 185Z" fill={clothingColor} opacity="0.5" />

      {/* Face */}
      <ellipse cx="100" cy="105" rx="42" ry="48" fill={skinTone} />

      {/* Hair front strands */}
      <path d="M58 70 Q50 130 55 170 Q58 185 65 175 Q60 130 62 70" fill={hairColor} />
      <path d="M142 70 Q150 130 145 170 Q142 185 135 175 Q140 130 138 70" fill={hairColor} />

      {/* Eyebrows */}
      <path d="M73 92 Q80 87 90 90" stroke={hairColor} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M110 90 Q120 87 127 92" stroke={hairColor} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <ellipse cx="82" cy="100" rx="8" ry="5.5" fill="white" />
      <ellipse cx="118" cy="100" rx="8" ry="5.5" fill="white" />
      <circle cx="83" cy="100" r="3.5" fill="#4a3728" />
      <circle cx="119" cy="100" r="3.5" fill="#4a3728" />
      <circle cx="84" cy="98" r="1.2" fill="white" />
      <circle cx="120" cy="98" r="1.2" fill="white" />

      {/* Glasses */}
      {glasses && (
        <>
          <circle cx="82" cy="100" r="13" stroke="#4a4a4a" strokeWidth="1.8" fill="none" />
          <circle cx="118" cy="100" r="13" stroke="#4a4a4a" strokeWidth="1.8" fill="none" />
          <path d="M95 100 L105 100" stroke="#4a4a4a" strokeWidth="1.8" />
        </>
      )}

      {/* Nose */}
      <path d="M100 102 L98 112 Q100 115 102 112" stroke={skinTone === "#f5d5c8" ? "#e8b8a0" : "#d4a885"} strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Mouth */}
      <path d="M88 125 Q94 132 100 132 Q106 132 112 125" stroke="#c97a6a" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Blush */}
      <ellipse cx="70" cy="115" rx="10" ry="5" fill="#f0b8a8" opacity="0.35" />
      <ellipse cx="130" cy="115" rx="10" ry="5" fill="#f0b8a8" opacity="0.35" />
    </svg>
  );
}

function MaleShortHair({ skinTone, hairColor, glasses, clothingColor }: typeof AVATAR_CONFIGS.mehmet) {
  return (
    <svg viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="100" cy="115" r="90" fill="url(#grad-bg-mehmet)" opacity="0.3" />
      <defs>
        <radialGradient id="grad-bg-mehmet">
          <stop offset="0%" stopColor="#1a3a5c" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#1a3a5c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Neck */}
      <rect x="84" y="155" width="32" height="38" rx="12" fill={skinTone} />

      {/* Body/Clothing */}
      <path d="M50 190 Q48 225 55 260 L145 260 Q152 225 150 190 Z" fill={clothingColor} />
      <path d="M60 190 L70 260 M140 190 L130 260 M100 190 L100 260" stroke={clothingColor} strokeWidth="8" opacity="0.3" />

      {/* Collar */}
      <path d="M75 185 L100 215 L125 185" fill="white" opacity="0.15" />

      {/* Face */}
      <ellipse cx="100" cy="105" rx="44" ry="50" fill={skinTone} />

      {/* Hair */}
      <path d="M56 95 Q56 50 100 45 Q144 50 144 95 Q144 70 120 55 Q100 50 80 55 Q56 70 56 95Z" fill={hairColor} />
      <path d="M56 95 Q60 70 75 58 L75 65 Q62 78 60 95" fill={hairColor} />
      <path d="M144 95 Q140 70 125 58 L125 65 Q138 78 140 95" fill={hairColor} />

      {/* Eyebrows */}
      <path d="M72 88 Q80 84 92 87" stroke={hairColor} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M108 87 Q120 84 128 88" stroke={hairColor} strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <ellipse cx="82" cy="98" rx="7" ry="5" fill="white" />
      <ellipse cx="118" cy="98" rx="7" ry="5" fill="white" />
      <circle cx="83" cy="98" r="3" fill="#3a2a1a" />
      <circle cx="119" cy="98" r="3" fill="#3a2a1a" />
      <circle cx="84" cy="96" r="1" fill="white" />

      {/* Glasses */}
      {glasses && (
        <>
          <rect x="69" y="90" width="26" height="18" rx="4" stroke="#3a3a3a" strokeWidth="1.8" fill="none" />
          <rect x="105" y="90" width="26" height="18" rx="4" stroke="#3a3a3a" strokeWidth="1.8" fill="none" />
          <path d="M95 99 L105 99" stroke="#3a3a3a" strokeWidth="1.8" />
        </>
      )}

      {/* Nose */}
      <path d="M100 100 L98 110 Q100 114 102 110" stroke="#d4a885" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Mouth */}
      <path d="M90 123 Q100 128 110 123" stroke="#c97a6a" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function FemaleBobHair({ skinTone, hairColor, clothingColor }: typeof AVATAR_CONFIGS.zeynep) {
  return (
    <svg viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="100" cy="115" r="90" fill="url(#grad-bg-zeynep)" opacity="0.3" />
      <defs>
        <radialGradient id="grad-bg-zeynep">
          <stop offset="0%" stopColor="#7c4d6b" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#7c4d6b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Hair back */}
      <ellipse cx="100" cy="105" rx="58" ry="68" fill={hairColor} />

      {/* Neck */}
      <rect x="84" y="155" width="32" height="35" rx="10" fill={skinTone} />

      {/* Clothing */}
      <path d="M52 185 Q48 220 58 260 L142 260 Q152 220 148 185 Z" fill={clothingColor} />

      {/* Face */}
      <ellipse cx="100" cy="105" rx="42" ry="47" fill={skinTone} />

      {/* Hair - bob style */}
      <path d="M42 80 Q40 55 70 48 Q100 42 130 48 Q160 55 158 80 Q160 130 145 160 Q130 170 120 165 Q110 160 110 140 Q110 120 100 115 Q90 120 90 140 Q90 160 80 165 Q70 170 55 160 Q40 130 42 80Z" fill={hairColor} />

      {/* Bangs */}
      <path d="M55 60 Q70 38 100 35 Q130 38 145 60 Q130 50 100 48 Q70 50 55 60Z" fill={hairColor} opacity="0.7" />

      {/* Eyebrows */}
      <path d="M72 92 Q80 88 90 91" stroke={hairColor} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M110 91 Q120 88 128 92" stroke={hairColor} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <ellipse cx="80" cy="100" rx="8" ry="5.5" fill="white" />
      <ellipse cx="120" cy="100" rx="8" ry="5.5" fill="white" />
      <circle cx="81" cy="100" r="3.5" fill="#4a3520" />
      <circle cx="121" cy="100" r="3.5" fill="#4a3520" />
      <circle cx="82" cy="98" r="1.2" fill="white" />
      <circle cx="122" cy="98" r="1.2" fill="white" />
      {/* Eyelashes */}
      <path d="M74 96 Q72 94 73 93" stroke={hairColor} strokeWidth="1" fill="none" />
      <path d="M114 96 Q112 94 113 93" stroke={hairColor} strokeWidth="1" fill="none" />

      {/* Nose */}
      <path d="M100 102 L98 112 Q100 115 102 112" stroke="#e0b098" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Mouth */}
      <path d="M88 124 Q94 132 100 132 Q106 132 112 124" stroke="#d08070" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Blush */}
      <ellipse cx="68" cy="114" rx="10" ry="5" fill="#f0b8a8" opacity="0.35" />
      <ellipse cx="132" cy="114" rx="10" ry="5" fill="#f0b8a8" opacity="0.35" />
    </svg>
  );
}

export function TeamAvatar({ name, size = "lg" }: { name: "ayse" | "mehmet" | "zeynep" | "ali"; size?: "sm" | "lg" }) {
  const config = AVATAR_CONFIGS[name];
  const sizeClasses = size === "lg" ? "w-full h-full" : "w-24 h-24 md:w-32 md:h-32";

  return (
    <motion.div
      className={`relative ${sizeClasses} rounded-2xl overflow-hidden`}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-50)] to-[var(--color-primary-100)]" />
      {name === "ayse" && <FemaleLongHair {...config} />}
      {name === "mehmet" && <MaleShortHair {...config} />}
      {name === "zeynep" && <FemaleBobHair {...config} />}
      {name === "ali" && <MaleShortHair {...config} />}
    </motion.div>
  );
}

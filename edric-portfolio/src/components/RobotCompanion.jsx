export default function RobotCompanion({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="AI Robot companion illustration"
      className={className}
    >
      <defs>
        {/* Main pearl-white anime cel-shading */}
        <linearGradient id="armorLight" x1="80" y1="30" x2="220" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F1EFEA" />
          <stop offset="100%" stopColor="#D8D6D0" />
        </linearGradient>

        {/* Cool-warm shadow side */}
        <linearGradient id="armorShade" x1="50" y1="80" x2="170" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4E2DC" />
          <stop offset="100%" stopColor="#B8B6B0" />
        </linearGradient>

        {/* Deep mechanical charcoal */}
        <linearGradient id="mechDark" x1="90" y1="140" x2="180" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4B4C4F" />
          <stop offset="55%" stopColor="#323336" />
          <stop offset="100%" stopColor="#1F2022" />
        </linearGradient>

        {/* Soft eye iris */}
        <radialGradient id="androidIris" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#EBF4F8" />
          <stop offset="65%" stopColor="#9AB6C4" />
          <stop offset="100%" stopColor="#4F636E" />
        </radialGradient>
      </defs>

      {/* ==================== TORSO & CHEST ==================== */}
      <g>
        {/* Back/Right Collar & Clavicle */}
        <path
          d="M114 176 C140 164, 198 168, 224 190 L248 242 L106 238 Z"
          fill="url(#armorLight)"
          stroke="#262624"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Dark Mechanical Neck Column */}
        <path
          d="M129 140 L122 184 C140 192, 166 190, 180 180 L174 134 Z"
          fill="url(#mechDark)"
          stroke="#262624"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Neck Tendons & Ribbing */}
        <path
          d="M140 144 L135 186 M158 142 L156 186"
          stroke="#202124"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M127 156 Q152 162 175 154 M125 168 Q152 175 177 166"
          stroke="#6A6B6E"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Collarbone Trim */}
        <path
          d="M114 176 C128 192, 168 192, 188 176"
          fill="none"
          stroke="#262624"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M118 184 C132 198, 166 198, 185 184"
          stroke="#A6A49E"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Sculpted White Chest Plates */}
        <path
          d="M102 204 C122 194, 188 194, 226 212 L236 286 C198 296, 134 296, 102 282 Z"
          fill="url(#armorLight)"
          stroke="#262624"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Chest Left Shading */}
        <path
          d="M102 204 L126 214 L126 288 L102 282 Z"
          fill="url(#armorShade)"
          opacity="0.7"
        />
        {/* Center Sternum Seam & Pectoral Lines */}
        <path
          d="M132 196 L128 288"
          stroke="#4A4945"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M104 242 C116 250, 126 252, 129 252 M131 252 C154 254, 194 248, 222 234"
          stroke="#7A7872"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M150 202 L166 226 M198 206 L188 228"
          stroke="#B3B1AA"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Dark Mechanical Midsection / Abdomen */}
        <path
          d="M106 282 C136 294, 194 294, 228 284 L224 352 C188 360, 138 360, 110 350 Z"
          fill="url(#mechDark)"
          stroke="#262624"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Ribbed Waist Segments */}
        <path
          d="M108 302 Q166 312 226 302 M109 320 Q166 330 225 320 M110 338 Q166 348 224 338"
          stroke="#595A5E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M138 292 L134 354 M176 293 L176 355"
          stroke="#222325"
          strokeWidth="1.8"
        />

        {/* Lower Pelvis White Plate */}
        <path
          d="M110 350 C142 360, 188 360, 224 352 L226 380 H108 Z"
          fill="url(#armorLight)"
          stroke="#262624"
          strokeWidth="2.1"
        />
      </g>

      {/* ==================== NEAREST ARM (VIEWER LEFT) ==================== */}
      <g>
        {/* Inner Dark Shoulder Socket */}
        <circle
          cx="94"
          cy="226"
          r="24"
          fill="url(#mechDark)"
          stroke="#262624"
          strokeWidth="2.1"
        />
        <circle cx="92" cy="228" r="14" stroke="#5A5B5E" strokeWidth="1.5" />

        {/* Sculpted Shoulder Pauldron Cap */}
        <path
          d="M54 218 C52 184, 82 170, 112 176 C124 186, 126 206, 114 216 C96 220, 72 222, 54 218 Z"
          fill="url(#armorLight)"
          stroke="#262624"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M56 214 C72 204, 96 202, 116 208"
          stroke="#A8A69F"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Upper Arm Armor (Bicep) */}
        <path
          d="M54 226 C48 250, 48 278, 54 298 L88 294 C94 274, 94 248, 86 228 C76 222, 62 222, 54 226 Z"
          fill="url(#armorLight)"
          stroke="#262624"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Upper Arm Shading & Seam */}
        <path
          d="M54 226 C49 250, 49 278, 54 298 L66 296 C62 276, 62 248, 66 224 Z"
          fill="url(#armorShade)"
          opacity="0.75"
        />
        <path d="M72 232 L72 290" stroke="#9C9A93" strokeWidth="1.4" strokeLinecap="round" />

        {/* Dark Mechanical Elbow Hinge */}
        <path
          d="M54 298 C60 288, 82 288, 90 296 L96 312 C82 320, 62 320, 52 310 Z"
          fill="url(#mechDark)"
          stroke="#262624"
          strokeWidth="2"
        />
        <circle cx="72" cy="304" r="6" fill="#5A5B5E" stroke="#262624" strokeWidth="1.5" />

        {/* Forearm (angled gently forward toward hip) */}
        <path
          d="M50 310 L62 380 H112 L94 308 C82 302, 62 302, 50 310 Z"
          fill="url(#armorLight)"
          stroke="#262624"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M50 310 L62 380 H76 L64 306 Z"
          fill="url(#armorShade)"
          opacity="0.7"
        />
        <path d="M76 318 L86 376" stroke="#8F8D86" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* ==================== 3/4 SCULPTED ANDROID HEAD ==================== */}
      <g transform="rotate(-2 142 94)">
        {/* Main Cranium & Jaw Silhouette (facing slightly left/forward) */}
        <path
          d="M104 68
             C104 36, 134 22, 162 26
             C192 30, 206 56, 202 92
             C199 116, 188 134, 170 144
             C154 154, 134 156, 120 150
             C110 145, 106 136, 105 126
             C102 122, 100 116, 102 110
             C98 106, 97 100, 101 94
             C99 84, 101 74, 104 68 Z"
          fill="url(#armorLight)"
          stroke="#262624"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />

        {/* Soft Left-Edge & Jaw Shading */}
        <path
          d="M106 130 C118 148, 146 154, 174 138 C162 152, 136 156, 118 148 C110 144, 107 136, 106 130 Z"
          fill="url(#armorShade)"
        />
        <path
          d="M164 27 C190 32, 204 58, 200 94 C198 112, 190 126, 178 136 C188 118, 192 92, 186 64 C182 44, 172 34, 164 27 Z"
          fill="url(#armorShade)"
          opacity="0.7"
        />

        {/* Top Headband / Cranium Seam */}
        <path
          d="M134 27 C150 28, 166 42, 172 78"
          stroke="#4E4D49"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M108 58 C126 52, 148 54, 166 64"
          stroke="#C2C0B9"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Faceplate Jaw / Cheek Panel Seam */}
        <path
          d="M158 106 C152 126, 142 142, 128 150"
          stroke="#9E9C95"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Eyebrows (Calm subtle ridge) */}
        <path
          d="M103 82 C108 79, 116 79, 120 82"
          stroke="#5C5B57"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M130 83 C137 79, 148 80, 154 84"
          stroke="#5C5B57"
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Left Eye (Foreshortened 3/4 view) */}
        <path
          d="M103 90 C107 86, 115 86, 119 91 C116 96, 107 96, 103 90 Z"
          fill="#FFFFFF"
          stroke="#262624"
          strokeWidth="1.7"
        />
        <circle cx="111" cy="91" r="3.4" fill="url(#androidIris)" stroke="#262624" strokeWidth="0.9" />
        <circle cx="111" cy="91" r="1.5" fill="#1F2022" />
        <circle cx="112.2" cy="89.6" r="0.9" fill="#FFFFFF" />

        {/* Right Eye (Closer to center) */}
        <path
          d="M131 92 C136 87, 147 87, 152 92 C148 97, 136 97, 131 92 Z"
          fill="#FFFFFF"
          stroke="#262624"
          strokeWidth="1.8"
        />
        <circle cx="141" cy="92" r="4" fill="url(#androidIris)" stroke="#262624" strokeWidth="1" />
        <circle cx="141" cy="92" r="1.8" fill="#1F2022" />
        <circle cx="142.4" cy="90.5" r="1" fill="#FFFFFF" />

        {/* Sculpted Nose Bridge & Tip */}
        <path
          d="M121 90 L115 110 C114 113, 117 115, 121 114"
          stroke="#5E5D58"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Calm Sculpted Lips */}
        <path
          d="M113 128 Q121 130 130 128"
          stroke="#4A4945"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M117 133 Q122 135 126 133"
          stroke="#A8A69F"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Circular Ear-Pod / Headset Dome (Right Temple) */}
        <g>
          <ellipse
            cx="175"
            cy="98"
            rx="16"
            ry="20"
            fill="url(#armorLight)"
            stroke="#262624"
            strokeWidth="2.1"
          />
          <ellipse
            cx="173"
            cy="98"
            rx="10"
            ry="13"
            fill="url(#armorShade)"
            stroke="#4A4945"
            strokeWidth="1.6"
          />
          <ellipse cx="172" cy="98" rx="4.5" ry="6" fill="#2E2F31" />
        </g>
      </g>
    </svg>
  );
}
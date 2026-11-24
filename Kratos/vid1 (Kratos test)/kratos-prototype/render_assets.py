#!/usr/bin/env python3
"""Render Mythic Ink & Ember layered SVG assets via Playwright Chromium at 1280x720."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-prototype/assets/layers")
OUT.mkdir(parents=True, exist_ok=True)

COMMON_DEFS = """
<defs>
  <filter id="glow-fire" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="8" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="glow-strong" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="18" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="glow-blue" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="12" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="soft-blur" x="-10%" y="-10%" width="120%" height="120%">
    <feGaussianBlur stdDeviation="3.5"/>
  </filter>
  <filter id="ink-shadow" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000000" flood-opacity="0.75"/>
  </filter>
</defs>
"""

SVGS = {}

# ==============================================================================
# 1. SPARTA BATTLEFIELD (3 parallax layers: sky, midground ruins, foreground)
# ==============================================================================
SVGS["sparta_sky"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="840" viewBox="0 0 1500 840">
  {COMMON_DEFS}
  <defs>
    <linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#09070f"/>
      <stop offset="45%" stop-color="#1b1124"/>
      <stop offset="78%" stop-color="#4e1818"/>
      <stop offset="100%" stop-color="#b83816"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="35%" cy="72%" r="45%">
      <stop offset="0%" stop-color="#ff6a22" stop-opacity="0.75"/>
      <stop offset="45%" stop-color="#a82012" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#09070f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1500" height="840" fill="url(#skyS)"/>
  <rect width="1500" height="840" fill="url(#sunGlow)"/>
  <!-- Angular stylized storm clouds (Samurai Jack / Hades geometric bands) -->
  <path d="M-20,160 L260,110 L480,150 L740,85 L1060,140 L1320,90 L1520,130 L1520,0 L-20,0 Z" fill="#07050c" opacity="0.88"/>
  <path d="M-20,250 L210,195 L420,235 L680,170 L950,220 L1240,175 L1520,220 L1520,120 L1300,150 L1020,115 L720,165 L450,125 L200,175 Z" fill="#130b1c" opacity="0.72"/>
  <!-- Far jagged Greek mountains -->
  <path d="M-20,560 L140,420 L290,480 L470,360 L640,470 L820,385 L1010,490 L1210,350 L1410,450 L1520,410 L1520,840 L-20,840 Z" fill="#180d14"/>
  <!-- Distant burning citadel glow -->
  <polygon points="440,440 470,355 505,440" fill="#250f14"/>
  <rect x="452" y="395" width="38" height="45" fill="#250f14"/>
  <circle cx="470" cy="435" r="90" fill="#ff5518" opacity="0.22" filter="url(#glow-strong)"/>
</svg>
"""

SVGS["sparta_mid"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="840" viewBox="0 0 1500 840">
  {COMMON_DEFS}
  <!-- Ruined Greek Doric Temple & broken columns -->
  <g fill="#0e090f" stroke="#d95b26" stroke-width="2" stroke-opacity="0.45">
    <!-- Ground ridge -->
    <path d="M-20,620 L240,585 L520,610 L860,575 L1180,605 L1520,570 L1520,840 L-20,840 Z" fill="#0d080d" stroke="none"/>
    <!-- Left shattered column -->
    <polygon points="120,610 135,280 185,295 198,610" fill="#130b12"/>
    <line x1="148" y1="290" x2="144" y2="600" stroke="#080408" stroke-width="4"/>
    <line x1="166" y1="295" x2="165" y2="600" stroke="#080408" stroke-width="4"/>
    <!-- Rim highlight on left column -->
    <polyline points="185,295 198,610" fill="none" stroke="#ff7a33" stroke-width="3" opacity="0.8"/>
    <!-- Second tilted broken column -->
    <polygon points="275,605 295,390 342,375 348,605" fill="#120a11"/>
    <polyline points="342,375 348,605" fill="none" stroke="#ff6b26" stroke-width="2.5" opacity="0.7"/>
    <!-- Broken pediment & fallen spears -->
    <polygon points="400,608 465,545 555,560 595,608" fill="#160b11"/>
    <!-- Planted Spartan spears & broken shields -->
    <line x1="590" y1="600" x2="625" y2="455" stroke="#221218" stroke-width="5"/>
    <polygon points="625,455 618,478 632,475" fill="#d96b30"/>
    <line x1="650" y1="598" x2="635" y2="475" stroke="#1b0e14" stroke-width="4"/>
    <ellipse cx="705" cy="592" rx="38" ry="20" transform="rotate(-14 705 592)" fill="#241012" stroke="#c87d32" stroke-width="3"/>
    <!-- Right ruined colonnade -->
    <polygon points="1160,605 1175,240 1230,240 1245,605" fill="#110910"/>
    <polygon points="1290,600 1305,310 1355,325 1368,600" fill="#0f080e"/>
    <polyline points="1175,240 1160,605" fill="none" stroke="#ff742e" stroke-width="3" opacity="0.7"/>
  </g>
  <!-- Horizon fires -->
  <g filter="url(#glow-fire)">
    <path d="M430,585 Q450,515 470,555 Q490,490 510,585 Z" fill="#ff5e1a" opacity="0.85"/>
    <path d="M450,585 Q468,535 485,585 Z" fill="#ffd25a" opacity="0.9"/>
    <path d="M890,580 Q910,525 930,560 Q945,515 960,580 Z" fill="#ff4714" opacity="0.7"/>
  </g>
</svg>
"""

SVGS["sparta_fg"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="840" viewBox="0 0 1500 840">
  <!-- Heavy black foreground framing rock & fallen broken pillar -->
  <path d="M-20,840 L-20,655 L180,690 L310,745 L460,730 L640,785 L890,760 L1180,715 L1390,665 L1520,640 L1520,840 Z" fill="#050306"/>
  <path d="M-20,655 L180,690 L310,745" fill="none" stroke="#c94b1e" stroke-width="2.5" opacity="0.5"/>
  <!-- Foreground silhouetted spear on far left -->
  <line x1="65" y1="840" x2="115" y2="540" stroke="#050306" stroke-width="11"/>
  <polygon points="115,540 100,585 124,588" fill="#050306"/>
</svg>
"""

# ==============================================================================
# 2. KRATOS STANDING CUTOUT (Transparent PNG, Sharp Angular Graphic-Novel Style)
# ==============================================================================
SVGS["kratos_stand"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="900" viewBox="0 0 760 900">
  {COMMON_DEFS}
  <defs>
    <linearGradient id="ashSkin" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0%" stop-color="#ece8e1"/>
      <stop offset="52%" stop-color="#c6bfb8"/>
      <stop offset="100%" stop-color="#6b6260"/>
    </linearGradient>
    <linearGradient id="crimsonTat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#d61c1c"/>
      <stop offset="100%" stop-color="#7a090c"/>
    </linearGradient>
    <linearGradient id="bladeFire" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff099"/>
      <stop offset="35%" stop-color="#ff7a18"/>
      <stop offset="100%" stop-color="#9e1b08"/>
    </linearGradient>
    <linearGradient id="capeRed" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8a1114"/>
      <stop offset="100%" stop-color="#2b0408"/>
    </linearGradient>
  </defs>

  <g filter="url(#ink-shadow)">
    <!-- Back flowing Spartan waist sash / tattered cloak behind legs -->
    <path d="M265,495 L205,790 L285,765 L315,820 L445,805 L495,755 L535,785 L490,495 Z" fill="url(#capeRed)" stroke="#080406" stroke-width="6" stroke-linejoin="round"/>
    <!-- Heavy Mignola black ink shadow folds on cloak -->
    <path d="M295,520 L255,755 L320,730 L345,520 Z" fill="#090406" opacity="0.72"/>
    <path d="M430,520 L460,775 L505,745 L475,520 Z" fill="#090406" opacity="0.65"/>

    <!-- LEFT BLADE OF CHAOS (hanging chained in left hand) -->
    <g transform="translate(85,490) rotate(12)">
      <path d="M95,20 L118,22 L105,195 L62,255 L22,235 L48,185 L40,145 L68,140 L76,90 Z" fill="#2d262b" stroke="#070406" stroke-width="6" stroke-linejoin="round"/>
      <!-- Molten glowing rune edge -->
      <path d="M62,255 L22,235 L48,185 L40,145 L68,140" fill="none" stroke="url(#bladeFire)" stroke-width="6" filter="url(#glow-fire)"/>
      <path d="M72,175 L88,165 L78,210" fill="none" stroke="#ff962e" stroke-width="4" filter="url(#glow-fire)"/>
    </g>

    <!-- RIGHT BLADE OF CHAOS -->
    <g transform="translate(515,495) rotate(-14)">
      <path d="M35,20 L58,18 L78,105 L108,145 L100,190 L132,238 L88,260 L44,195 Z" fill="#2d262b" stroke="#070406" stroke-width="6" stroke-linejoin="round"/>
      <path d="M88,260 L132,238 L100,190 L108,145" fill="none" stroke="url(#bladeFire)" stroke-width="6" filter="url(#glow-fire)"/>
      <path d="M72,170 L90,185 L78,220" fill="none" stroke="#ff962e" stroke-width="4" filter="url(#glow-fire)"/>
    </g>

    <!-- MUSCULAR TORSO & SHOULDERS (Broad angular V-taper) -->
    <path d="M220,265 L315,220 L445,220 L540,265 L585,365 L555,515 L495,515 L480,410 L465,535 L295,535 L280,410 L265,515 L205,515 L175,365 Z"
          fill="url(#ashSkin)" stroke="#080406" stroke-width="7" stroke-linejoin="round"/>

    <!-- Heavy comic-ink pec, rib & ab shadow planes (Mike Mignola style) -->
    <path d="M380,275 L465,275 L485,355 L380,368 Z" fill="#0c080b" opacity="0.72"/>
    <path d="M380,380 L462,380 L452,515 L380,515 Z" fill="#0c080b" opacity="0.62"/>
    <path d="M475,250 L540,265 L585,365 L555,515 L505,515 L515,360 Z" fill="#090508" opacity="0.82"/>
    <!-- Left pec definition line -->
    <path d="M275,345 L368,365 L372,290" fill="none" stroke="#080406" stroke-width="6" stroke-linejoin="round"/>
    <!-- Abdominal scar -->
    <path d="M330,415 L418,455" stroke="#8a2c2c" stroke-width="6" stroke-linecap="round"/>

    <!-- ICONIC CRIMSON TATTOO (Sweeping over left shoulder & torso) -->
    <path d="M235,255 L290,230 L340,295 L300,365 L345,455 L310,520 L282,470 L255,375 L220,335 Z"
          fill="url(#crimsonTat)" stroke="#080406" stroke-width="4" stroke-linejoin="round"/>
    <path d="M210,340 L265,365 L252,415 L195,390 Z" fill="url(#crimsonTat)" stroke="#080406" stroke-width="4"/>

    <!-- HEAVY BRONZE-IRON CHAINS WRAPPED ON FOREARMS -->
    <g fill="#453d40" stroke="#080406" stroke-width="4">
      <!-- Left forearm chains -->
      <rect x="195" y="420" width="78" height="22" rx="6" transform="rotate(-8 234 431)"/>
      <rect x="198" y="446" width="76" height="22" rx="6" transform="rotate(6 236 457)"/>
      <rect x="200" y="472" width="74" height="22" rx="6" transform="rotate(-5 237 483)"/>
      <!-- Right forearm chains -->
      <rect x="488" y="420" width="78" height="22" rx="6" transform="rotate(8 527 431)"/>
      <rect x="486" y="446" width="76" height="22" rx="6" transform="rotate(-6 524 457)"/>
      <rect x="486" y="472" width="74" height="22" rx="6" transform="rotate(5 523 483)"/>
    </g>
    <!-- Glowing seared embers under chains -->
    <path d="M204,442 L268,446 M206,468 L266,472 M494,442 L556,446 M494,468 L556,472" stroke="#ff6a1a" stroke-width="3" filter="url(#glow-fire)"/>

    <!-- SPARTAN BELT & GOLD FLEECE WAISTGUARD -->
    <path d="M285,515 L475,515 L488,570 L272,570 Z" fill="#5e1412" stroke="#080406" stroke-width="6"/>
    <polygon points="355,515 405,515 415,570 345,570" fill="#c9933b" stroke="#080406" stroke-width="5"/>
    <!-- Greek key belt accent -->
    <path d="M295,542 L340,542 M420,542 L465,542" stroke="#d9a143" stroke-width="5"/>

    <!-- CHISELED ANGULAR HEAD (Zero chibi! Sharp Spartan jaw & brow) -->
    <path d="M322,120 L345,88 L415,88 L438,120 L432,198 L398,236 L362,236 L328,198 Z"
          fill="url(#ashSkin)" stroke="#080406" stroke-width="7" stroke-linejoin="round"/>
    <!-- Right half head heavy Mignola black shadow -->
    <path d="M384,88 L415,88 L438,120 L432,198 L398,236 L380,236 L388,160 Z" fill="#090508" opacity="0.82"/>
    <!-- Crimson eye tattoo stripe -->
    <path d="M335,102 L362,92 L366,188 L344,205 L335,155 Z" fill="url(#crimsonTat)"/>
    <!-- Sharp furrowed brow shadow -->
    <polygon points="326,136 380,152 434,136 432,158 380,166 328,158" fill="#080406"/>
    <!-- Fierce glowing narrow eyes -->
    <polygon points="342,152 368,156 365,163 345,160" fill="#ffdf8e" filter="url(#glow-fire)"/>
    <polygon points="392,156 418,152 415,160 395,163" fill="#ffdf8e" filter="url(#glow-fire)"/>
    <!-- Angular nose & stern mouth -->
    <path d="M380,162 L374,188 L385,191" fill="none" stroke="#080406" stroke-width="4"/>
    <path d="M358,205 L380,200 L402,205" fill="none" stroke="#080406" stroke-width="5"/>
    <!-- Sharp angular Spartan goatee -->
    <polygon points="354,208 380,218 406,208 398,244 380,256 362,244" fill="#0c070a" stroke="#080406" stroke-width="4"/>

    <!-- MOLTEN EMBER RIM-LIGHT STROKE (Left lit edge — replaces Kino's white sticker border!) -->
    <path d="M345,88 L322,120 L328,198 M290,230 L220,265 L175,365 L205,515"
          fill="none" stroke="#ff8c38" stroke-width="4" stroke-linecap="round" opacity="0.85" filter="url(#glow-fire)"/>
  </g>
</svg>
"""

# ==============================================================================
# 3. KRATOS TIGHT CLOSE-UP FACE (Shot 2: Emotional Punch-In)
# ==============================================================================
SVGS["kratos_closeup"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  {COMMON_DEFS}
  <defs>
    <radialGradient id="cuBg" cx="30%" cy="55%" r="75%">
      <stop offset="0%" stop-color="#8f1c10"/>
      <stop offset="45%" stop-color="#2b0a0e"/>
      <stop offset="100%" stop-color="#060408"/>
    </radialGradient>
    <linearGradient id="cuSkin" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="#f2ece4"/>
      <stop offset="50%" stop-color="#bfb6ae"/>
      <stop offset="100%" stop-color="#3a3034"/>
    </linearGradient>
    <linearGradient id="cuRed" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e31e1e"/>
      <stop offset="100%" stop-color="#70070a"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#cuBg)"/>
  <!-- Dramatic diagonal ink slash bars in background -->
  <polygon points="0,0 440,0 240,720 0,720" fill="#090407" opacity="0.55"/>
  <polygon points="940,0 1280,0 1280,720 790,720" fill="#060306" opacity="0.8"/>

  <!-- Massive chiseled Kratos head & neck filling frame -->
  <g transform="translate(640,380)">
    <!-- Broad neck & traps -->
    <path d="M-380,360 L-220,160 L220,160 L380,360 Z" fill="#181216" stroke="#050305" stroke-width="10"/>
    <path d="M-290,360 L-190,190 L-95,360 Z" fill="url(#cuRed)" opacity="0.9"/>
    <!-- Chiseled skull & jaw -->
    <path d="M-220,-240 L-145,-330 L145,-330 L220,-240 L205,35 L100,185 L-100,185 L-205,35 Z"
          fill="url(#cuSkin)" stroke="#050305" stroke-width="12" stroke-linejoin="round"/>
    <!-- Crimson eye tattoo -->
    <path d="M-175,-295 L-85,-325 L-65,65 L-135,125 L-185,-80 Z" fill="url(#cuRed)"/>
    <!-- Eye scar -->
    <path d="M70,-125 L125,25" stroke="#851c1c" stroke-width="12" stroke-linecap="round"/>
    <!-- Heavy Mignola black ink shadow covering right half of face -->
    <path d="M15,-330 L145,-330 L220,-240 L205,35 L100,185 L10,185 L45,-65 Z" fill="#080408" opacity="0.84"/>
    <!-- Deep furrowed brow ridge -->
    <polygon points="-210,-115 0,-52 210,-115 204,-40 0,-5 -204,-40" fill="#070407"/>
    <!-- Brow wrinkle lines -->
    <path d="M-110,-150 L-20,-120 M110,-150 L20,-120 M-70,-185 L70,-185" stroke="#080406" stroke-width="8" stroke-linecap="round"/>
    <!-- Glowing intense eyes -->
    <polygon points="-148,-62 -52,-42 -62,-18 -140,-30" fill="#ffe28c" filter="url(#glow-fire)"/>
    <polygon points="52,-42 148,-62 140,-30 62,-18" fill="#ffe28c" filter="url(#glow-fire)"/>
    <!-- Pupils -->
    <circle cx="-98" cy="-41" r="9" fill="#2b0806"/>
    <circle cx="98" cy="-41" r="9" fill="#2b0806"/>
    <!-- Chiseled nose -->
    <polygon points="0,-45 -24,42 14,50 28,36" fill="#090508" opacity="0.8"/>
    <!-- Grim clenched mouth -->
    <path d="M-85,95 L0,82 L85,95" fill="none" stroke="#070407" stroke-width="10" stroke-linecap="round"/>
    <!-- Angular beard / goatee -->
    <polygon points="-108,108 0,140 108,108 88,225 0,262 -88,225" fill="#090508" stroke="#050305" stroke-width="8"/>
    <!-- Fiery rim light on left cheekbone & temple -->
    <path d="M-145,-330 L-220,-240 L-205,35 L-100,185" fill="none" stroke="#ff8029" stroke-width="8" filter="url(#glow-fire)" opacity="0.9"/>
  </g>
</svg>
"""

# ==============================================================================
# 4. ARES - GOD OF WAR (Shot 3: Towering Low-Angle Silhouette)
# ==============================================================================
SVGS["ares_scene"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="840" viewBox="0 0 1500 840">
  {COMMON_DEFS}
  <defs>
    <linearGradient id="aresSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#14040a"/>
      <stop offset="45%" stop-color="#5c0d10"/>
      <stop offset="85%" stop-color="#c93514"/>
      <stop offset="100%" stop-color="#ff832b"/>
    </linearGradient>
    <radialGradient id="aresHalo" cx="68%" cy="38%" r="48%">
      <stop offset="0%" stop-color="#ffaa33" stop-opacity="0.85"/>
      <stop offset="45%" stop-color="#cc2410" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#14040a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1500" height="840" fill="url(#aresSky)"/>
  <rect width="1500" height="840" fill="url(#aresHalo)"/>
  <!-- Fiery war-god hair / burning mane -->
  <g filter="url(#glow-strong)">
    <path d="M890,260 Q850,110 950,60 Q980,140 1020,30 Q1065,130 1125,70 Q1145,165 1190,130 Q1175,245 1110,295 Z" fill="#ff5e14"/>
    <path d="M930,245 Q955,140 1015,90 Q1055,165 1105,120 Q1115,215 1070,265 Z" fill="#ffd454"/>
  </g>
  <!-- Colossal towering Ares silhouette (right-of-center, space on left for title) -->
  <g>
    <!-- Giant spiked spider-like war-god back appendages -->
    <path d="M870,440 L710,270 L660,390 L745,355 L845,495 Z" fill="#090306"/>
    <path d="M1170,440 L1350,240 L1410,380 L1315,340 L1200,500 Z" fill="#090306"/>
    <!-- Massive horned bronze-black pauldrons & torso -->
    <path d="M680,840 L740,460 L820,380 L940,340 L1100,340 L1220,380 L1300,460 L1370,840 Z"
          fill="#0a0407" stroke="#ff7a29" stroke-width="4" stroke-opacity="0.75"/>
    <!-- Geometric bronze armor chest plates -->
    <polygon points="870,430 1020,475 1170,430 1135,585 1020,625 905,585" fill="#1c0b0e" stroke="#d97a2b" stroke-width="3"/>
    <polygon points="945,480 1020,510 1095,480 1075,565 1020,585 965,565" fill="#0a0407" stroke="#ff8f33" stroke-width="2.5"/>
    <!-- Ares Head & fiery beard -->
    <polygon points="955,215 1020,175 1085,215 1078,325 1020,375 962,325" fill="#0a0407" stroke="#ff7a29" stroke-width="3.5"/>
    <!-- Flaming beard -->
    <path d="M962,315 L990,410 L1020,385 L1050,410 L1078,315 Z" fill="#ff5514" filter="url(#glow-fire)"/>
    <!-- Blazing god eyes -->
    <polygon points="975,260 1008,272 1002,285 975,274" fill="#fff099" filter="url(#glow-fire)"/>
    <polygon points="1065,260 1032,272 1038,285 1065,274" fill="#fff099" filter="url(#glow-fire)"/>
  </g>
  <!-- Jagged foreground obsidian mountain ridge -->
  <path d="M-20,840 L-20,680 L190,610 L380,695 L610,640 L840,730 L1120,685 L1520,760 L1520,840 Z" fill="#050205"/>
</svg>
"""

# ==============================================================================
# 5. KRATOS SLASH ACTION POSE (Shot 4: Dynamic Climax Lunge)
# ==============================================================================
SVGS["kratos_slash"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="820" viewBox="0 0 960 820">
  {COMMON_DEFS}
  <defs>
    <linearGradient id="ashAct" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f2ede6"/>
      <stop offset="55%" stop-color="#bfb6af"/>
      <stop offset="100%" stop-color="#4f4548"/>
    </linearGradient>
    <linearGradient id="fireBlade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fff5a8"/>
      <stop offset="40%" stop-color="#ff7a18"/>
      <stop offset="100%" stop-color="#b81b0a"/>
    </linearGradient>
  </defs>
  <g filter="url(#ink-shadow)">
    <!-- Whipping glowing iron chains behind -->
    <path d="M180,460 Q80,350 120,210 Q160,120 265,165" fill="none" stroke="#362c30" stroke-width="14" stroke-dasharray="18 10" stroke-linecap="round"/>
    <path d="M180,460 Q80,350 120,210 Q160,120 265,165" fill="none" stroke="#ff7a22" stroke-width="4" stroke-dasharray="18 10" filter="url(#glow-fire)"/>
    <path d="M620,410 Q780,340 845,220" fill="none" stroke="#362c30" stroke-width="14" stroke-dasharray="18 10" stroke-linecap="round"/>
    <path d="M620,410 Q780,340 845,220" fill="none" stroke="#ff7a22" stroke-width="4" stroke-dasharray="18 10" filter="url(#glow-fire)"/>

    <!-- Flowing Spartan sash -->
    <path d="M360,480 L220,760 L370,720 L485,780 L550,510 Z" fill="#7d0f12" stroke="#080406" stroke-width="7"/>

    <!-- Lunging angled torso -->
    <path d="M300,260 L450,205 L605,275 L555,500 L365,515 Z" fill="url(#ashAct)" stroke="#070406" stroke-width="8" stroke-linejoin="round"/>
    <!-- Heavy black torso shadow -->
    <path d="M475,220 L605,275 L555,500 L460,508 Z" fill="#090508" opacity="0.78"/>
    <!-- Crimson tattoo -->
    <path d="M315,255 L395,225 L445,320 L395,410 L435,505 L368,512 L335,380 Z" fill="#cf1919" stroke="#070406" stroke-width="4"/>

    <!-- Extended front slashing right arm -->
    <path d="M555,275 L735,235 L780,305 L605,365 Z" fill="url(#ashAct)" stroke="#070406" stroke-width="8" stroke-linejoin="round"/>
    <!-- Extended back whipping left arm -->
    <path d="M325,295 L165,395 L205,465 L370,375 Z" fill="url(#ashAct)" stroke="#070406" stroke-width="8" stroke-linejoin="round"/>

    <!-- FRONT BLAZING BLADE OF CHAOS (huge dramatic foreshortened weapon) -->
    <g transform="translate(715,155) rotate(-18)">
      <path d="M10,120 L45,105 L165,30 L215,95 L130,175 L85,155 L45,180 Z" fill="#292126" stroke="#070406" stroke-width="7" stroke-linejoin="round"/>
      <path d="M45,105 L165,30 L215,95 L130,175" fill="none" stroke="url(#fireBlade)" stroke-width="10" filter="url(#glow-strong)"/>
    </g>

    <!-- BACK BLAZING BLADE OF CHAOS -->
    <g transform="translate(40,395) rotate(28)">
      <path d="M130,25 L160,45 L75,165 L15,120 L55,55 Z" fill="#292126" stroke="#070406" stroke-width="7" stroke-linejoin="round"/>
      <path d="M75,165 L15,120 L55,55" fill="none" stroke="url(#fireBlade)" stroke-width="8" filter="url(#glow-fire)"/>
    </g>

    <!-- ROARING HEAD -->
    <g transform="translate(460,175) rotate(8)">
      <path d="M-58,-68 L-30,-96 L36,-96 L62,-62 L55,22 L22,64 L-26,64 L-56,18 Z"
            fill="url(#ashAct)" stroke="#070406" stroke-width="7" stroke-linejoin="round"/>
      <path d="M-48,-82 L-16,-94 L-12,18 L-38,34 Z" fill="#cf1919"/>
      <path d="M12,-96 L36,-96 L62,-62 L55,22 L22,64 L10,64 Z" fill="#090508" opacity="0.8"/>
      <!-- Fierce glowing eyes -->
      <polygon points="-42,-28 -10,-20 -14,-10 -40,-16" fill="#fff099" filter="url(#glow-fire)"/>
      <polygon points="14,-20 46,-28 42,-16 18,-10" fill="#fff099" filter="url(#glow-fire)"/>
      <!-- Wide roaring mouth with teeth -->
      <polygon points="-28,12 28,12 22,44 -22,44" fill="#1c0507" stroke="#070406" stroke-width="5"/>
      <line x1="-22" y1="20" x2="22" y2="20" stroke="#f0ebe4" stroke-width="5"/>
      <line x1="-18" y1="38" x2="18" y2="38" stroke="#f0ebe4" stroke-width="4"/>
    </g>
  </g>
</svg>
"""

# ==============================================================================
# 6. MOUNT OLYMPUS CLIFFHANGER (Shot 5: Far Olympus + FG Kratos Back Silhouette)
# ==============================================================================
SVGS["olympus_bg"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="840" viewBox="0 0 1500 840">
  {COMMON_DEFS}
  <defs>
    <linearGradient id="olySky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050712"/>
      <stop offset="48%" stop-color="#111d38"/>
      <stop offset="82%" stop-color="#274066"/>
      <stop offset="100%" stop-color="#0d1424"/>
    </linearGradient>
    <radialGradient id="olyGlow" cx="58%" cy="34%" r="42%">
      <stop offset="0%" stop-color="#9be0ff" stop-opacity="0.72"/>
      <stop offset="45%" stop-color="#3c6ca8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#050712" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1500" height="840" fill="url(#olySky)"/>
  <rect width="1500" height="840" fill="url(#olyGlow)"/>
  <!-- Towering Mount Olympus Peak -->
  <path d="M360,840 L680,260 L870,185 L1060,260 L1380,840 Z" fill="#10192b" stroke="#6aa9e0" stroke-width="2" stroke-opacity="0.45"/>
  <!-- Highlighted snowy/marble mountain facet -->
  <polygon points="870,185 1060,260 980,520 840,480" fill="#1d2e4d"/>
  <!-- Glowing Marble Temples at the Summit -->
  <g filter="url(#glow-blue)">
    <polygon points="805,190 870,155 935,190" fill="#d9f1ff"/>
    <rect x="818" y="190" width="104" height="36" fill="#9bc7e8"/>
    <line x1="832" y1="190" x2="832" y2="226" stroke="#1c2f4f" stroke-width="5"/>
    <line x1="854" y1="190" x2="854" y2="226" stroke="#1c2f4f" stroke-width="5"/>
    <line x1="886" y1="190" x2="886" y2="226" stroke="#1c2f4f" stroke-width="5"/>
    <line x1="908" y1="190" x2="908" y2="226" stroke="#1c2f4f" stroke-width="5"/>
  </g>
  <!-- Branching electric lightning bolt striking Olympus -->
  <polyline points="865,0 845,75 885,95 860,160" fill="none" stroke="#e6f8ff" stroke-width="6" filter="url(#glow-blue)"/>
  <polyline points="845,75 795,115" fill="none" stroke="#9be0ff" stroke-width="3" filter="url(#glow-blue)"/>
  <!-- Dark storm clouds framing top -->
  <path d="M-20,145 L280,95 L560,140 L820,65 L1120,125 L1520,80 L1520,0 L-20,0 Z" fill="#050712" opacity="0.9"/>
</svg>
"""

SVGS["olympus_fg"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="840" viewBox="0 0 1500 840">
  {COMMON_DEFS}
  <!-- Dark foreground cliff ledge on left/bottom -->
  <path d="M-20,840 L-20,560 L290,545 L470,615 L590,740 L810,775 L1520,810 L1520,840 Z" fill="#06050a"/>
  <path d="M-20,560 L290,545 L470,615" fill="none" stroke="#6aa9e0" stroke-width="3" opacity="0.55"/>
  <!-- Kratos seen from behind on cliff edge, overlooking Olympus -->
  <g transform="translate(245,355)">
    <!-- Broad back silhouette -->
    <path d="M35,85 L95,55 L185,55 L245,85 L230,210 L195,210 L188,265 L92,265 L85,210 L50,210 Z" fill="#0a080f" stroke="#5c93c9" stroke-width="3" stroke-opacity="0.7"/>
    <!-- Iconic crimson back tattoo glowing dimly -->
    <path d="M85,68 L135,62 L175,155 L145,220 L108,210 L120,150 Z" fill="#b81616" opacity="0.88"/>
    <!-- Bald head from behind -->
    <ellipse cx="140" cy="30" rx="34" ry="38" fill="#0a080f" stroke="#7cb8ed" stroke-width="2.5" stroke-opacity="0.7"/>
    <!-- Blades of Chaos crossed on his back, glowing faintly with embers -->
    <line x1="70" y1="65" x2="210" y2="205" stroke="#ff6e22" stroke-width="6" filter="url(#glow-fire)" opacity="0.8"/>
    <line x1="210" y1="65" x2="70" y2="205" stroke="#ff6e22" stroke-width="6" filter="url(#glow-fire)" opacity="0.8"/>
  </g>
</svg>
"""

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    for name, svg in SVGS.items():
        # Extract width/height from svg tag
        import re
        w = int(re.search(r'width="(\d+)"', svg).group(1))
        h = int(re.search(r'height="(\d+)"', svg).group(1))
        page.set_viewport_size({"width": w, "height": h})
        page.set_content(f"<html><body style='margin:0;padding:0;background:transparent;overflow:hidden'>{svg}</body></html>")
        out_path = OUT / f"{name}.png"
        page.screenshot(path=str(out_path), omit_background=True)
        print(f"Rendered {name}.png ({w}x{h})")
    browser.close()

#!/usr/bin/env python3
"""
Style #10: HANDMADE CUTOUT (Don't Starve / Paper-Craft Diorama Puppet)
- Warm parchment/cardstock tones, sketchy charcoal ink (#1c1714), cross-hatching
- Layered paper drop shadows between torso, head, arms, spears, and diorama hills
- 4 distinct camera angles: 3/4 kneeling, extreme eye close-up, OTS Ares, low-angle roar
"""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles/handmade")
OUT.mkdir(parents=True, exist_ok=True)

DEFS = """
<defs>
  <filter id="pap" x="-25%" y="-25%" width="150%" height="150%">
    <feDropShadow dx="5" dy="8" stdDeviation="5" flood-color="#0a0806" flood-opacity="0.62"/>
  </filter>
  <filter id="pap-soft" x="-25%" y="-25%" width="150%" height="150%">
    <feDropShadow dx="3" dy="5" stdDeviation="3.5" flood-color="#0a0806" flood-opacity="0.48"/>
  </filter>
  <filter id="gf" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="6" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <linearGradient id="skyP1" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#2b2420"/>
    <stop offset="50%" stop-color="#4d392e"/>
    <stop offset="86%" stop-color="#8c4e32"/>
    <stop offset="100%" stop-color="#c47c45"/>
  </linearGradient>
  <linearGradient id="skyP2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#241614"/>
    <stop offset="52%" stop-color="#6e271e"/>
    <stop offset="100%" stop-color="#bf5d2a"/>
  </linearGradient>
</defs>
"""

INK = "#1c1714"
SKIN = "#ebe2d3"
SKIN_SH = "#cbbca8"
SKIN_DK = "#877766"
RED = "#b82c26"
RED_SH = "#751b18"
GOLD = "#d49c42"

PARTS = {}

# --- BG 1: Layered Paper-Diorama Spartan Battlefield (each ridge casts a cardboard shadow!) ---
PARTS["bg_battle"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#skyP1)"/>
  <!-- Paper-cut hanging storm clouds with cardstock shadows -->
  <g filter="url(#pap)">
    <path d="M-20,170 Q150,95 310,152 Q520,82 740,145 Q980,75 1230,148 Q1360,115 1460,140 L1460,0 L-20,0 Z" fill="#241e1a" stroke="{INK}" stroke-width="4"/>
  </g>
  <!-- Paper sun/moon disk -->
  <circle cx="720" cy="410" r="195" fill="#e6cfa8" opacity="0.22"/>
  <!-- Far cardboard mountain cutout -->
  <g filter="url(#pap)">
    <path d="M-20,575 L180,425 L370,485 L610,365 L840,475 L1120,385 L1460,465 L1460,810 L-20,810 Z" fill="#3b3029" stroke="{INK}" stroke-width="4.5"/>
    <!-- Sketchy mountain hatching -->
    <path d="M560,415 L605,395 M550,435 L600,415 M540,455 L595,435 M1080,425 L1125,408 M1075,445 L1120,428" stroke="{INK}" stroke-width="2.5" opacity="0.55"/>
  </g>
  <!-- Midground cardboard broken Doric columns -->
  <g filter="url(#pap)" stroke="{INK}" stroke-width="5" stroke-linejoin="round">
    <polygon points="105,645 122,250 184,268 198,645" fill="#52443a"/>
    <line x1="142" y1="264" x2="136" y2="635" stroke="{INK}" stroke-width="3" opacity="0.5"/>
    <line x1="164" y1="270" x2="162" y2="635" stroke="{INK}" stroke-width="3" opacity="0.5"/>
    <polygon points="242,635 260,375 312,358 320,635" fill="#473a31"/>
    <polygon points="1165,630 1182,235 1245,235 1258,630" fill="#45382f"/>
    <line x1="1202" y1="242" x2="1196" y2="620" stroke="{INK}" stroke-width="3" opacity="0.5"/>
  </g>
  <!-- Foreground cardboard ground ridge -->
  <g filter="url(#pap)">
    <path d="M-20,655 Q340,612 720,652 Q1100,612 1460,648 L1460,810 L-20,810 Z" fill="#29211c" stroke="{INK}" stroke-width="5"/>
  </g>
</svg>"""

PARTS["bg_ares"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#skyP2)"/>
  <circle cx="910" cy="365" r="300" fill="#e89a4a" opacity="0.24"/>
  <g filter="url(#pap)">
    <path d="M-20,165 Q280,95 580,158 Q920,82 1260,152 L1460,130 L1460,0 L-20,0 Z" fill="#1f1412" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <g filter="url(#pap)">
    <path d="M-20,665 L240,572 L510,645 L790,582 L1090,652 L1340,592 L1460,635 L1460,810 L-20,810 Z" fill="#241915" stroke="{INK}" stroke-width="5"/>
  </g>
</svg>"""

# --- SHOT 1: 3/4-VIEW KNEELING HANDMADE CUTOUT KRATOS ---
PARTS["kratos_kneel_34"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="660" height="620" viewBox="0 0 660 620">
  {DEFS}
  <ellipse cx="320" cy="566" rx="220" ry="26" fill="#0d0a08" opacity="0.5"/>
  <!-- Back kneeling leg -->
  <g filter="url(#pap-soft)">
    <path d="M210,415 L125,475 L155,548 L275,555 L295,495 Z" fill="{SKIN_SH}" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
  </g>
  <!-- Paper-cut skirt -->
  <g filter="url(#pap-soft)">
    <path d="M205,365 L385,375 L415,525 L315,548 L225,520 L185,460 Z" fill="{RED}" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M205,365 L275,372 L270,535 L225,520 L185,460 Z" fill="{RED_SH}"/>
    <path d="M235,445 L268,432 M238,464 L270,452 M242,482 L272,472" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
  </g>
  <!-- Planted front knee & leather sandal -->
  <g filter="url(#pap-soft)">
    <path d="M335,415 L445,425 L435,555 L368,555 L362,482 L320,468 Z" fill="{SKIN}" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M366,510 L438,510 L446,560 L358,560 Z" fill="#5c3828" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
  </g>
  <!-- Hunched torso cutout -->
  <g filter="url(#pap)">
    <path d="M205,245 C225,185 288,162 355,172 C412,182 442,222 435,278 L398,385 L225,382 C198,335 190,285 205,245 Z"
          fill="{SKIN}" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M205,245 C222,195 268,172 308,170 L292,380 L225,382 C198,335 190,285 205,245 Z" fill="{SKIN_SH}"/>
    <path d="M235,192 C275,172 315,172 348,185 L372,262 L322,302 L348,378 L302,380 L275,288 L225,245 Z"
          fill="{RED}" stroke="{INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Hand-inked cross-hatching -->
    <path d="M220,285 L252,272 M224,302 L256,288 M228,318 L260,305 M356,285 L392,276 M358,302 L390,294" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
    <path d="M218,358 L404,368 L400,406 L214,396 Z" fill="#52201b" stroke="{INK}" stroke-width="5"/>
    <polygon points="325,360 382,364 378,406 318,402" fill="{GOLD}" stroke="{INK}" stroke-width="5"/>
  </g>
  <!-- Separate layered arm cutout casting shadow onto torso -->
  <g filter="url(#pap)">
    <path d="M252,248 C222,258 206,298 228,348 L295,432 L348,412 L292,332 L302,272 Z"
          fill="{SKIN}" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <g fill="#6b5e54" stroke="{INK}" stroke-width="4">
      <rect x="242" y="346" width="58" height="15" rx="4" transform="rotate(-24 271 353)"/>
      <rect x="258" y="368" width="58" height="15" rx="4" transform="rotate(-24 287 375)"/>
      <rect x="274" y="390" width="58" height="15" rx="4" transform="rotate(-24 303 397)"/>
    </g>
    <path d="M294,414 L352,398 L368,432 L316,448 Z" fill="{SKIN}" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
  </g>
  <!-- Separate layered sketchy 3/4 head casting paper shadow! -->
  <g filter="url(#pap)" transform="translate(385,152) scale(1.1)">
    <path d="M-54,-22 C-56,-76 -26,-98 14,-96 C48,-94 68,-68 68,-26 L62,36 C54,58 34,74 8,74 C-22,74 -46,56 -52,26 Z"
          fill="{SKIN}" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-54,-22 C-56,-76 -26,-98 4,-96 L-6,70 C-28,66 -46,50 -52,26 Z" fill="{SKIN_SH}"/>
    <path d="M-26,-86 L8,-92 L24,28 L-8,44 L-28,-20 Z" fill="{RED}"/>
    <!-- Sketchy cheek hatching -->
    <path d="M-42,-18 L-24,-24 M-44,-4 L-26,-10 M-42,10 L-24,4" stroke="{INK}" stroke-width="2.5" opacity="0.55"/>
    <path d="M-52,-4 C-68,-4 -68,26 -48,28" fill="{SKIN_SH}" stroke="{INK}" stroke-width="5"/>
    <!-- Expressive Don't-Starve sketchy eye + dark bag underneath -->
    <ellipse cx="30" cy="-6" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
    <circle cx="35" cy="-5" r="5" fill="{INK}"/>
    <path d="M16,14 Q30,20 44,14" fill="none" stroke="{INK}" stroke-width="2.5" opacity="0.65"/>
    <path d="M-2,-34 L36,-18 L66,-26" fill="none" stroke="{INK}" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M54,-14 L72,10 L54,18" fill="{SKIN}" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Gritted sketchy teeth -->
    <path d="M18,30 L56,28 L52,46 L16,44 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>
    <line x1="18" y1="37" x2="54" y2="37" stroke="{INK}" stroke-width="2.5"/>
    <line x1="34" y1="29" x2="34" y2="45" stroke="{INK}" stroke-width="2"/>
    <path d="M10,46 L56,46 L48,80 L24,88 L6,74 Z" fill="{INK}"/>
  </g>
</svg>"""

# --- SHOT 2: SKETCHY EXTREME CLOSE-UP ON EYES & BROW ---
def make_eye_cu(intense=False):
    brow_y = 262 if not intense else 290
    eye_fill = "#ffed9e" if intense else "#fffaf0"
    eye_glow = 'filter="url(#gf)"' if intense else ""
    pup_r = 12 if intense else 20
    speed = """
      <g stroke="#e07428" stroke-width="4" opacity="0.4">
        <line x1="0" y1="80" x2="260" y2="210"/><line x1="1280" y1="90" x2="1020" y2="220"/>
        <line x1="0" y1="640" x2="270" y2="500"/><line x1="1280" y1="620" x2="1010" y2="490"/>
      </g>""" if intense else ""
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  {DEFS}
  <rect width="1280" height="720" fill="#261e1a"/>
  <g filter="url(#pap)">
    <path d="M185,-40 C155,140 165,420 225,760 L1055,760 C1115,420 1125,140 1095,-40 Z" fill="{SKIN}" stroke="{INK}" stroke-width="10"/>
    <path d="M685,-40 L1095,-40 C1125,140 1115,420 1055,760 L665,760 L710,360 Z" fill="{SKIN_SH}"/>
    <path d="M275,-40 L485,-40 L505,760 L300,760 Z" fill="{RED}"/>
    <!-- Cross-hatching along shadowed temple -->
    <path d="M960,120 L1045,95 M968,155 L1052,130 M975,190 L1058,165 M980,480 L1045,455 M976,515 L1042,490" stroke="{INK}" stroke-width="4" opacity="0.5"/>
    <path d="M845,140 L925,530" stroke="{RED_SH}" stroke-width="16" stroke-linecap="round"/>
    <path d="M460,155 Q640,175 820,155 M510,205 Q640,222 770,205" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>
    <!-- Expressive Don't-Starve sketchy eyes + under-eye dark bags -->
    <ellipse cx="435" cy="{brow_y+85}" rx="122" ry="62" fill="{eye_fill}" stroke="{INK}" stroke-width="9" {eye_glow}/>
    <ellipse cx="845" cy="{brow_y+85}" rx="122" ry="62" fill="{eye_fill}" stroke="{INK}" stroke-width="9" {eye_glow}/>
    <circle cx="435" cy="{brow_y+88}" r="{pup_r}" fill="{INK}"/>
    <circle cx="845" cy="{brow_y+88}" r="{pup_r}" fill="{INK}"/>
    <path d="M350,{brow_y+168} Q435,{brow_y+192} 520,{brow_y+168} M760,{brow_y+168} Q845,{brow_y+192} 930,{brow_y+168}" fill="none" stroke="{INK}" stroke-width="5" opacity="0.55"/>
    <!-- Heavy sketchy brows slamming down -->
    <polygon points="245,{brow_y-15} 640,{brow_y+82} 1035,{brow_y-15} 1020,{brow_y+45} 640,{brow_y+120} 260,{brow_y+45}" fill="{INK}"/>
    <path d="M625,{brow_y+115} L602,540 L652,555" fill="none" stroke="{INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  {speed}
  <rect x="0" y="0" width="1280" height="58" fill="#14100d"/>
  <rect x="0" y="662" width="1280" height="58" fill="#14100d"/>
</svg>"""

PARTS["kratos_eye_cu_1"] = make_eye_cu(False)
PARTS["kratos_eye_cu_2"] = make_eye_cu(True)

# --- SHOT 3: OTS KRATOS & COLOSSAL HANDMADE PAPER ARES ---
PARTS["kratos_ots"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="560" height="520" viewBox="0 0 560 520">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M-20,520 L-20,255 C45,195 155,172 285,182 C385,192 455,255 485,355 L520,520 Z" fill="{SKIN_DK}" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <path d="M55,215 C115,188 185,182 238,188 L295,345 L215,430 L135,345 Z" fill="{RED_SH}" stroke="{INK}" stroke-width="4.5"/>
    <path d="M35,345 L105,320 M42,375 L112,350 M52,405 L118,382" stroke="{INK}" stroke-width="3.5" opacity="0.55"/>
  </g>
  <g filter="url(#pap)">
    <path d="M168,145 C164,65 205,28 265,28 C322,28 362,65 358,138 C354,185 322,222 268,225 C212,225 174,192 168,145 Z"
          fill="{SKIN_DK}" stroke="{INK}" stroke-width="7.5"/>
    <path d="M275,32 C328,38 358,76 356,138 C354,172 336,198 315,212 M345,195 C405,215 452,272 480,355"
          fill="none" stroke="#f0a848" stroke-width="8" stroke-linecap="round" filter="url(#gf)"/>
  </g>
</svg>"""

PARTS["ares_body"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="820" viewBox="0 0 900 820">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M300,295 C235,175 305,75 375,118 C395,42 465,18 485,98 C535,38 610,75 585,165 C650,135 660,235 585,305 Z"
          fill="#d95922" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M348,275 C315,185 375,118 422,142 C442,88 492,86 500,144 C542,114 582,165 542,275 Z" fill="#f0b64a"/>
  </g>
  <g filter="url(#pap)">
    <path d="M275,455 L95,285 L145,425 L230,395 L265,525 Z" fill="#3b2620" stroke="{INK}" stroke-width="7"/>
    <path d="M625,455 L815,270 L765,420 L680,390 L635,525 Z" fill="#3b2620" stroke="{INK}" stroke-width="7"/>
    <path d="M130,820 L190,455 C235,380 325,340 450,340 C575,340 665,380 710,455 L770,820 Z" fill="#422822" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>
    <rect x="378" y="285" width="144" height="90" fill="#422822"/>
    <path d="M188,462 C222,388 300,350 366,346 L334,468 L198,502 Z" fill="#9c5128" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M712,462 C678,388 600,350 534,346 L566,468 L702,502 Z" fill="#7d3d1e" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="340,442 450,488 560,442 532,615 450,655 368,615" fill="#633325" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="365,462 450,498 535,462 520,485 450,518 380,485" fill="{GOLD}"/>
    <!-- Cross-hatching on armor -->
    <path d="M385,530 L425,510 M392,555 L435,532 M475,510 L515,530" stroke="{INK}" stroke-width="3.5" opacity="0.6"/>
  </g>
  <rect x="384" y="275" width="132" height="68" rx="12" fill="#210908"/>
  <ellipse cx="450" cy="306" rx="46" ry="20" fill="#e65e20" opacity="0.6" filter="url(#gf)"/>
  <g filter="url(#pap)">
    <path d="M364,215 C370,148 410,126 450,126 C490,126 530,148 536,215 L528,288 L372,288 Z" fill="#4a2c24" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <path d="M402,282 L498,282 L494,292 L406,292 Z" fill="#f5e7cc"/>
    <ellipse cx="412" cy="242" rx="22" ry="15" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <ellipse cx="488" cy="242" rx="22" ry="15" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <circle cx="412" cy="243" r="5" fill="{INK}"/>
    <circle cx="488" cy="243" r="5" fill="{INK}"/>
    <path d="M372,212 L450,238 L528,212" fill="none" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>
  </g>
</svg>"""

PARTS["ares_jaw"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" viewBox="0 0 240 190">
  {DEFS}
  <g filter="url(#pap-soft)">
    <path d="M44,16 L196,16 L182,84 L120,168 L58,84 Z" fill="#d95922" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M64,18 L176,18 L164,72 L120,136 L76,72 Z" fill="#f0b64a"/>
    <path d="M78,16 L162,16 L154,32 L86,32 Z" fill="#4a2c24"/>
  </g>
</svg>"""

# --- SHOT 4: HANDMADE PAPER-CRAFT HERO RIG ---
PARTS["kratos_torso"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="520" viewBox="0 0 460 520">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M135,305 L96,500 L184,480 L235,510 L318,484 L368,498 L330,305 Z" fill="{RED}" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M240,315 L268,500 L318,484 L368,498 L330,305 Z" fill="{RED_SH}"/>
  </g>
  <g filter="url(#pap)">
    <path d="M74,98 C108,52 170,38 230,38 C290,38 352,52 386,98 C396,142 365,198 342,248 L330,318 L138,318 L126,248 C103,198 64,142 74,98 Z"
          fill="{SKIN}" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M242,42 C298,44 350,58 382,100 C390,142 360,196 338,246 L326,314 L236,314 L248,195 Z" fill="{SKIN_SH}"/>
    <path d="M86,86 C114,60 150,48 178,44 L212,114 C182,148 168,188 194,258 L178,314 L142,314 L128,238 C110,185 80,138 86,86 Z"
          fill="{RED}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Sketchy cross-hatching on shadowed pec/ribs -->
    <path d="M270,110 L330,92 M276,130 L336,112 M272,215 L322,202 M268,235 L318,222" stroke="{INK}" stroke-width="3" opacity="0.55"/>
    <path d="M122,155 Q172,174 222,155 M242,155 Q292,174 342,155" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M132,294 L336,294 L342,340 L126,340 Z" fill="#52201b" stroke="{INK}" stroke-width="5.5"/>
    <polygon points="196,292 272,292 280,342 188,342" fill="{GOLD}" stroke="{INK}" stroke-width="5.5"/>
  </g>
</svg>"""

def make_head(expr):
    if expr == "grit":
        eyes = f'''
          <ellipse cx="92" cy="132" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
          <ellipse cx="144" cy="132" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
          <circle cx="94" cy="133" r="5" fill="{INK}"/>
          <circle cx="142" cy="133" r="5" fill="{INK}"/>'''
        mouth = f'''
          <path d="M88,162 Q118,155 148,162 L144,180 Q118,185 92,180 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <line x1="90" y1="171" x2="146" y2="171" stroke="{INK}" stroke-width="3"/>
          <line x1="108" y1="160" x2="108" y2="181" stroke="{INK}" stroke-width="2.5"/>
          <line x1="128" y1="160" x2="128" y2="181" stroke="{INK}" stroke-width="2.5"/>'''
    else:
        eyes = f'''
          <ellipse cx="92" cy="132" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
          <ellipse cx="144" cy="132" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
          <circle cx="94" cy="133" r="3.5" fill="{INK}"/>
          <circle cx="142" cy="133" r="3.5" fill="{INK}"/>'''
        mouth = f'''
          <path d="M82,154 Q118,142 154,154 L146,200 Q118,212 90,200 Z" fill="#471314" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M88,156 Q118,148 148,156 L145,168 Q118,162 91,168 Z" fill="#fffaf0" stroke="{INK}" stroke-width="3"/>
          <path d="M92,188 Q118,196 144,188 L146,198 Q118,207 90,198 Z" fill="#fffaf0" stroke="{INK}" stroke-width="3"/>'''
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="236" height="260" viewBox="0 0 236 260">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M82,195 L154,195 L164,248 L72,248 Z" fill="{SKIN_SH}" stroke="{INK}" stroke-width="6"/>
    <path d="M58,100 C56,42 84,20 118,20 C152,20 180,42 178,100 C176,162 152,202 118,208 C84,202 60,162 58,100 Z"
          fill="{SKIN}" stroke="{INK}" stroke-width="6.5"/>
    <path d="M130,24 C158,34 174,58 174,100 C172,158 150,196 120,204 L132,120 Z" fill="{SKIN_SH}"/>
    <path d="M74,42 C84,30 96,25 104,24 L108,160 L86,178 L74,116 Z" fill="{RED}"/>
    <path d="M138,104 L152,146" stroke="{RED_SH}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M88,176 L118,186 L148,176 L140,218 L118,232 L96,218 Z" fill="{INK}"/>
    {eyes}
    <path d="M80,152 Q92,158 104,152 M132,152 Q144,158 156,152" fill="none" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
    <path d="M62,102 L112,124 M174,102 L124,124" stroke="{INK}" stroke-width="7.5" stroke-linecap="round"/>
    {mouth}
  </g>
</svg>"""

PARTS["kratos_head_grit"] = make_head("grit")
PARTS["kratos_head_roar"] = make_head("roar")

def make_arm(side, blade=False):
    fill = SKIN if side == "L" else SKIN_SH
    tat = f'<path d="M192,135 L242,158 L228,195 L178,172 Z" fill="{RED}" stroke="{INK}" stroke-width="3.5"/>' if side == "L" else ""
    b_svg = ""
    if blade:
        b_svg = f"""
        <g transform="translate(155,295) rotate(-132)" filter="url(#pap-soft)">
          <path d="M-12,-14 L42,-22 L152,-52 C198,-58 238,-36 258,2 C220,16 184,26 138,34 L98,12 L42,22 L-12,14 Z"
                fill="#42362e" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M152,-52 C198,-58 238,-36 258,2 C220,16 184,26 138,34" fill="none" stroke="#ff942e" stroke-width="10" stroke-linecap="round" filter="url(#gf)"/>
        </g>"""
    fg = 'transform="translate(440,0) scale(-1,1)"' if side == "R" else ""
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="440" viewBox="0 0 440 440">
  {DEFS}
  <g {fg} filter="url(#pap)">
    {b_svg}
    <path d="M292,98 C258,76 205,94 182,142 L154,205 L128,278 L184,296 L216,222 L252,182 C288,168 312,124 292,98 Z"
          fill="{fill}" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    {tat}
    <g fill="#6b5e54" stroke="{INK}" stroke-width="4.5">
      <rect x="136" y="214" width="66" height="16" rx="4" transform="rotate(18 169 222)"/>
      <rect x="128" y="236" width="66" height="16" rx="4" transform="rotate(18 161 244)"/>
      <rect x="120" y="258" width="64" height="16" rx="4" transform="rotate(18 152 266)"/>
    </g>
    <path d="M126,272 L182,288 L174,322 C164,332 136,332 122,318 L116,292 Z"
          fill="{fill}" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
  </g>
</svg>"""

PARTS["kratos_arm_L"] = make_arm("L", False)
PARTS["kratos_arm_R"] = make_arm("R", False)
PARTS["kratos_arm_L_blade"] = make_arm("L", True)
PARTS["kratos_arm_R_blade"] = make_arm("R", True)

PARTS["spear"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
  {DEFS}
  <g filter="url(#pap-soft)">
    <rect x="120" y="37" width="400" height="16" fill="#634430" stroke="{INK}" stroke-width="4.5"/>
    <polygon points="10,45 138,18 114,45 138,72" fill="#ded5c8" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M128,45 L182,78 L158,52 L198,66 L146,45 Z" fill="{RED}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>
  </g>
</svg>"""

PARTS["chain_whip"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="540" height="120" viewBox="0 0 540 120">
  {DEFS}
  <g filter="url(#pap-soft)">
    <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#ff8829" stroke-width="20" stroke-dasharray="26 14" stroke-linecap="round" filter="url(#gf)" opacity="0.75"/>
    <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="{INK}" stroke-width="14" stroke-dasharray="26 14" stroke-linecap="round"/>
    <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#998b7d" stroke-width="6" stroke-dasharray="26 14" stroke-linecap="round"/>
  </g>
</svg>"""

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    for name, svg in PARTS.items():
        w = int(re.search(r'width="(\d+)"', svg).group(1))
        h = int(re.search(r'height="(\d+)"', svg).group(1))
        page.set_viewport_size({"width": w, "height": h})
        page.set_content(f"<!doctype html><html><body style='margin:0;padding:0;background:transparent;width:{w}px;height:{h}px;overflow:hidden'>{svg}</body></html>")
        page.wait_for_timeout(45)
        page.screenshot(path=str(OUT / f"{name}.png"), omit_background=True, clip={"x": 0, "y": 0, "width": w, "height": h})
    browser.close()
print("Rendered Handmade Cutout parts:", len(PARTS))

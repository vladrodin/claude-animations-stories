#!/usr/bin/env python3
"""
V4 Asset Fixes — Fixes EVERY anatomy, pose, prop-grip, tangent, and VFX error from QA audit:
  - kratos_block_sword.png: Kratos actually gripping bronze sword overhead with BOTH hands
  - kratos_oath_pose.png: Kratos kneeling & throwing arms cleanly up toward sky
  - kratos_chains_pain.png: Chains physically wrapped ONTO forearms + > < pain face
  - kratos_blades_ignite.png: Blades gripped cleanly in fists + hanging chains (zero chest-bar!)
  - ares_cast.png: Ares WITH actual bronze-armored arms & hands thrusting chains forward!
  - Real VFX: lightning_fork_1/2, wrist_flames_1/2, hammer_smear
  - env_mid_clean.png: Banners moved out of center-head tangent zones
"""
import re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

SRC_V3 = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-v3/parts")
SRC_PILOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-pilot/parts")
OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-v4/parts")
OUT.mkdir(parents=True, exist_ok=True)

for p in SRC_V3.glob("*.png"):
    shutil.copy2(p, OUT / p.name)
for name in ["kratos_kneel_34", "kratos_eye_cu_1", "kratos_eye_cu_2", "bg_sky_fire"]:
    p = SRC_PILOT / f"{name}.png"
    if p.exists():
        shutil.copy2(p, OUT / f"{name}.png")

INK = "#1c1714"
DEFS = """
<defs>
  <filter id="pap" x="-25%" y="-25%" width="150%" height="150%">
    <feDropShadow dx="4" dy="7" stdDeviation="4" flood-color="#080605" flood-opacity="0.58"/>
  </filter>
  <filter id="pap-lg" x="-25%" y="-25%" width="150%" height="150%">
    <feDropShadow dx="6" dy="10" stdDeviation="6" flood-color="#080605" flood-opacity="0.62"/>
  </filter>
  <filter id="gf" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="6" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="gf-big" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="14" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
"""

SVGS = {}

# 1. Clean env_mid (banners moved to far margins — ZERO banner-out-of-head tangents!)
SVGS["env_mid_clean"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1680" height="945" viewBox="0 0 1680 945">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M-40,675 Q260,625 560,665 Q910,610 1280,655 Q1480,625 1720,645 L1720,945 L-40,945 Z" fill="#362822" stroke="{INK}" stroke-width="5"/>
  </g>
  <g filter="url(#pap)" stroke="{INK}" stroke-width="5" stroke-linejoin="round">
    <polygon points="85,685 102,280 166,280 180,685" fill="#594a3e"/>
    <polygon points="215,680 230,280 292,280 305,680" fill="#524338"/>
    <polygon points="345,675 360,425 414,405 424,675" fill="#4a3d33"/>
    <polygon points="65,285 325,285 312,232 80,232" fill="#635346"/>
    <line x1="126" y1="290" x2="120" y2="670" stroke="{INK}" stroke-width="3" opacity="0.55"/>
    <line x1="148" y1="290" x2="146" y2="670" stroke="{INK}" stroke-width="3" opacity="0.55"/>
  </g>
  <!-- Banners placed cleanly at far edges, NEVER behind center/left-third heads! -->
  <g filter="url(#pap)">
    <line x1="1480" y1="655" x2="1460" y2="365" stroke="{INK}" stroke-width="9"/>
    <path d="M1460,375 L1575,395 L1535,432 L1585,462 L1466,470 Z" fill="#9c2420" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
  <!-- Burning siege wreckage on right + low firelight -->
  <g filter="url(#pap)">
    <polygon points="1295,660 1355,475 1485,505 1535,660" fill="#3d2a20" stroke="{INK}" stroke-width="5.5"/>
    <path d="M1335,555 Q1355,465 1395,510 Q1425,435 1455,510 Q1485,475 1500,555 Z" fill="#e65c1c" stroke="{INK}" stroke-width="4.5" filter="url(#gf)"/>
    <path d="M1365,555 Q1395,490 1425,522 Q1445,478 1472,555 Z" fill="#ffd45c"/>
    <path d="M510,662 Q528,605 550,632 Q568,595 588,662 Z" fill="#e65c1c" stroke="{INK}" stroke-width="3.5" filter="url(#gf)"/>
    <path d="M528,662 Q548,625 568,662 Z" fill="#ffd45c"/>
  </g>
  <g stroke="{INK}" stroke-width="5" stroke-linecap="round">
    <line x1="945" y1="658" x2="972" y2="525"/>
    <line x1="1020" y1="655" x2="1002" y2="540"/>
  </g>
</svg>"""

# 2. KRATOS PROPERLY GRIPPING BRONZE SWORD OVERHEAD WITH BOTH HANDS (Zero airplane wings!)
SVGS["kratos_block_sword"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="520" viewBox="0 0 460 520">
  {DEFS}
  <g filter="url(#pap)">
    <!-- Skirt -->
    <path d="M158,365 L138,485 L228,468 L322,485 L302,365 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Torso -->
    <path d="M138,232 C162,204 298,204 322,232 L306,374 L154,374 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M150,222 L192,206 L220,282 L188,370 L154,370 Z" fill="#b82c26"/>
    <path d="M254,242 L292,230 M258,260 L296,246" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
    <rect x="150" y="352" width="160" height="26" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
    <rect x="206" y="348" width="48" height="34" fill="#d49c42" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <!-- Head braced grimly behind raised sword -->
  <g filter="url(#pap)">
    <path d="M154,158 C152,92 186,74 230,74 C274,74 308,92 306,158 C304,212 276,242 230,246 C184,242 156,212 154,158 Z" fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M174,90 L204,78 L206,232 L176,220 Z" fill="#b82c26"/>
    <ellipse cx="200" cy="158" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
    <ellipse cx="260" cy="158" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
    <circle cx="205" cy="155" r="4.5" fill="{INK}"/>
    <circle cx="265" cy="155" r="4.5" fill="{INK}"/>
    <path d="M174,132 L222,152 M286,132 L238,152" stroke="{INK}" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M200,198 Q230,192 260,198 L256,214 Q230,218 204,214 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4"/>
    <line x1="202" y1="206" x2="258" y2="206" stroke="{INK}" stroke-width="2.5"/>
    <path d="M202,216 L258,216 L248,250 L230,258 L212,250 Z" fill="{INK}"/>
  </g>
  <!-- Bronze Sword held SOLIDLY overhead at defensive slant by BOTH hands! -->
  <g filter="url(#pap)" transform="translate(240,128) rotate(-18)">
    <rect x="-155" y="-10" width="66" height="20" rx="5" fill="#5c3824" stroke="{INK}" stroke-width="5"/>
    <rect x="-92" y="-30" width="18" height="60" rx="4" fill="#d49c42" stroke="{INK}" stroke-width="5"/>
    <polygon points="-74,-16 168,-20 212,0 168,20 -74,16" fill="#d9cfc2" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
  </g>
  <!-- Both arms raised cleanly UP to grip the hilt and brace the blade! -->
  <g filter="url(#pap)">
    <path d="M148,236 L104,195 L122,152 L162,168 L148,195 L178,225 Z" fill="#ded4c5" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="132" cy="154" r="22" fill="#ebe2d3" stroke="{INK}" stroke-width="5"/>
    <path d="M312,236 L346,188 L306,118 L272,136 L300,185 L284,225 Z" fill="#c4b8a8" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="288" cy="122" r="22" fill="#ded4c5" stroke="{INK}" stroke-width="5"/>
  </g>
</svg>"""

# 3. KRATOS KNEELING OATH POSE (Arms raised cleanly UP toward storm sky, zero backward elbows!)
SVGS["kratos_oath_pose"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="500" viewBox="0 0 460 500">
  {DEFS}
  <g filter="url(#pap)">
    <!-- Kneeling legs & skirt -->
    <path d="M148,370 L118,455 L230,450 L342,455 L312,370 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Arms raised cleanly UP and outward begging the sky! -->
    <path d="M150,248 L88,162 L116,125 L162,188 L178,228 Z" fill="#ded4c5" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="96" cy="136" r="22" fill="#ebe2d3" stroke="{INK}" stroke-width="5"/>
    <path d="M310,248 L372,162 L344,125 L298,188 L282,228 Z" fill="#c4b8a8" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="364" cy="136" r="22" fill="#ded4c5" stroke="{INK}" stroke-width="5"/>
    <!-- Torso -->
    <path d="M142,235 C166,208 294,208 318,235 L304,376 L156,376 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M154,226 L194,212 L222,286 L190,372 L156,372 Z" fill="#b82c26"/>
    <rect x="152" y="354" width="156" height="24" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
    <rect x="206" y="350" width="48" height="32" fill="#d49c42" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <!-- Head thrown back roaring up at sky -->
  <g filter="url(#pap)" transform="translate(230,152) rotate(-10)">
    <path d="M-74,-8 C-76,-72 -42,-90 0,-90 C42,-90 76,-72 74,-8 C72,44 44,74 0,78 C-44,74 -72,44 -74,-8 Z" fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M-54,-74 L-24,-86 L-22,64 L-52,54 Z" fill="#b82c26"/>
    <ellipse cx="-28" cy="-14" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <ellipse cx="28" cy="-14" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <circle cx="-28" cy="-20" r="3.5" fill="{INK}"/>
    <circle cx="28" cy="-20" r="3.5" fill="{INK}"/>
    <path d="M-56,-42 L-8,-18 M56,-42 L8,-18" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>
    <path d="M-34,18 Q0,8 34,18 L26,56 Q0,66 -26,56 Z" fill="#471314" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-28,20 Q0,13 28,20 L25,30 Q0,24 -25,30 Z" fill="#fffaf0"/>
    <path d="M-22,46 Q0,52 22,46 L24,54 Q0,60 -24,54 Z" fill="#fffaf0"/>
  </g>
</svg>"""

# 4. ARES WITH ACTUAL THRUSTING ARMS & HANDS (Driving burning chains forward!)
SVGS["ares_cast"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="820" viewBox="0 0 960 820">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M322,292 C260,175 332,75 402,118 C424,42 495,18 516,98 C566,38 642,75 616,165 C682,135 692,235 616,302 Z"
          fill="#cf5222" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M376,272 C344,185 404,118 452,142 C472,88 522,86 530,144 C572,114 612,165 572,272 Z" fill="#ebb24c"/>
    <path d="M195,820 L245,455 C285,390 365,355 480,355 C595,355 675,390 715,455 L765,820 Z" fill="#473028" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <rect x="412" y="285" width="136" height="90" fill="#473028"/>
    <path d="M240,462 C272,394 342,360 404,356 L376,472 L250,502 Z" fill="#9c5128" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M720,462 C688,394 618,360 556,356 L584,472 L710,502 Z" fill="#824020" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="380,448 480,492 580,448 555,612 480,648 405,612" fill="#633628" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="405,468 480,502 555,468 542,490 480,520 418,490" fill="#d49c42"/>
  </g>
  <!-- ARES'S ACTUAL REACHING BRONZE-ARMORED ARM & CLAWED HAND THRUSTING LEFT TOWARD KRATOS! -->
  <g filter="url(#pap-lg)">
    <path d="M285,445 L145,495 L165,565 L325,525 Z" fill="#52352c" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M225,468 L140,495 L158,562 L245,542 Z" fill="#9c5128" stroke="{INK}" stroke-width="6.5"/>
    <!-- Blazing glowing fist launching chains -->
    <circle cx="132" cy="528" r="44" fill="#ff942e" opacity="0.55" filter="url(#gf-big)"/>
    <path d="M148,488 L88,498 L76,535 L108,568 L162,558 Z" fill="#52352c" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
  </g>
  <!-- Head + Flaming Beard (seamless!) -->
  <g filter="url(#pap-lg)">
    <path d="M382,212 C382,140 422,120 480,120 C538,120 578,140 578,212 L568,292 L392,292 Z" fill="#52352c" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M404,282 L556,282 L542,350 L480,432 L418,350 Z" fill="#cf5222" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M424,284 L536,284 L524,338 L480,400 L436,338 Z" fill="#ebb24c"/>
    <rect x="434" y="280" width="92" height="22" rx="4" fill="#210908" stroke="{INK}" stroke-width="4"/>
    <line x1="438" y1="286" x2="522" y2="286" stroke="#fff2d6" stroke-width="5"/>
    <ellipse cx="442" cy="238" rx="24" ry="18" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <ellipse cx="518" cy="238" rx="24" ry="18" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <circle cx="444" cy="240" r="6" fill="{INK}"/>
    <circle cx="516" cy="240" r="6" fill="{INK}"/>
    <path d="M402,208 L480,234 L558,208" fill="none" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>
  </g>
</svg>"""

# 5. KRATOS CHAINS SEARING PAIN POSE (Chains physically wrapped ONTO forearms + > < agony face!)
SVGS["kratos_chains_pain"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="560" height="520" viewBox="0 0 560 520">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M208,365 L188,485 L278,468 L372,485 L352,365 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M188,232 C212,204 348,204 372,232 L356,374 L204,374 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M200,222 L242,206 L270,282 L238,370 L204,370 Z" fill="#b82c26"/>
    <rect x="200" y="352" width="160" height="26" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
    <rect x="256" y="348" width="48" height="34" fill="#d49c42" stroke="{INK}" stroke-width="4.5"/>
    <!-- Arms pulled slightly outward/tensed with glowing chains PHYSICALLY WRAPPED ONTO FOREARMS! -->
    <path d="M195,244 L134,315 L162,382 L205,368 L192,312 L218,266 Z" fill="#ded4c5" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M365,244 L426,315 L398,382 L355,368 L368,312 L342,266 Z" fill="#c4b8a8" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Glowing seared iron chains physically clamped around wrists & trailing off-screen! -->
    <path d="M0,375 Q80,355 155,355" fill="none" stroke="#ff8224" stroke-width="18" stroke-dasharray="22 12" filter="url(#gf)" opacity="0.85"/>
    <path d="M0,375 Q80,355 155,355" fill="none" stroke="{INK}" stroke-width="12" stroke-dasharray="22 12"/>
    <path d="M405,355 Q480,355 560,375" fill="none" stroke="#ff8224" stroke-width="18" stroke-dasharray="22 12" filter="url(#gf)" opacity="0.85"/>
    <path d="M405,355 Q480,355 560,375" fill="none" stroke="{INK}" stroke-width="12" stroke-dasharray="22 12"/>
    <!-- Wrapped glowing wrist rings -->
    <g fill="#5c4e44" stroke="#ff942e" stroke-width="4">
      <rect x="136" y="328" width="54" height="14" rx="4" transform="rotate(-14 163 335)"/>
      <rect x="142" y="348" width="54" height="14" rx="4" transform="rotate(-14 169 355)"/>
      <rect x="370" y="328" width="54" height="14" rx="4" transform="rotate(14 397 335)"/>
      <rect x="364" y="348" width="54" height="14" rx="4" transform="rotate(14 391 355)"/>
    </g>
  </g>
  <!-- Head with > < searing agony face! -->
  <g filter="url(#pap)">
    <path d="M204,152 C202,86 236,68 280,68 C324,68 358,86 356,152 C354,206 326,236 280,240 C234,236 206,206 204,152 Z" fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M224,84 L254,72 L256,226 L226,214 Z" fill="#b82c26"/>
    <polyline points="228,142 266,154 228,166" fill="none" stroke="{INK}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="332,142 294,154 332,166" fill="none" stroke="{INK}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M224,126 L270,144 M336,126 L290,144" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>
    <path d="M246,188 Q280,180 314,188 L308,210 Q280,216 252,210 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="248" y1="199" x2="312" y2="199" stroke="{INK}" stroke-width="3"/>
    <path d="M252,212 L308,212 L298,246 L280,256 L262,246 Z" fill="{INK}"/>
  </g>
</svg>"""

# 6. KRATOS BLADES IGNITED POSE (Blades gripped cleanly forward/out, chains dangling naturally!)
SVGS["kratos_blades_ignite"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="680" height="520" viewBox="0 0 680 520">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M268,365 L248,485 L338,468 L432,485 L412,365 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Arms thrown wide holding blazing curved Blades of Chaos naturally! -->
    <path d="M255,248 L158,282 L172,332 L268,302 Z" fill="#ded4c5" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M425,248 L522,282 L508,332 L412,302 Z" fill="#c4b8a8" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Dangling glowing chains hanging naturally DOWN from his wrists (never cutting across his chest!) -->
    <path d="M185,318 Q165,410 120,465" fill="none" stroke="#ff8224" stroke-width="14" stroke-dasharray="18 10" filter="url(#gf)" opacity="0.85"/>
    <path d="M185,318 Q165,410 120,465" fill="none" stroke="{INK}" stroke-width="8" stroke-dasharray="18 10"/>
    <path d="M495,318 Q515,410 560,465" fill="none" stroke="#ff8224" stroke-width="14" stroke-dasharray="18 10" filter="url(#gf)" opacity="0.85"/>
    <path d="M495,318 Q515,410 560,465" fill="none" stroke="{INK}" stroke-width="8" stroke-dasharray="18 10"/>
    <!-- Blazing curved Blades of Chaos gripped firmly in both fists! -->
    <g transform="translate(158,305) rotate(-145)">
      <path d="M-10,-12 L34,-18 L122,-46 C164,-52 198,-30 212,2 C182,16 150,24 112,30 L78,10 L34,18 L-10,12 Z" fill="#42362e" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M122,-46 C164,-52 198,-30 212,2 C182,16 150,24 112,30" fill="none" stroke="#ff942e" stroke-width="10" stroke-linecap="round" filter="url(#gf)"/>
    </g>
    <g transform="translate(522,305) scale(-1,1) rotate(-145)">
      <path d="M-10,-12 L34,-18 L122,-46 C164,-52 198,-30 212,2 C182,16 150,24 112,30 L78,10 L34,18 L-10,12 Z" fill="#42362e" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M122,-46 C164,-52 198,-30 212,2 C182,16 150,24 112,30" fill="none" stroke="#ff942e" stroke-width="10" stroke-linecap="round" filter="url(#gf)"/>
    </g>
    <!-- Torso -->
    <path d="M248,232 C272,204 408,204 432,232 L416,374 L264,374 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M260,222 L302,206 L330,282 L298,370 L264,370 Z" fill="#b82c26"/>
    <rect x="260" y="352" width="160" height="26" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
    <rect x="316" y="348" width="48" height="34" fill="#d49c42" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <!-- Roaring Head -->
  <g filter="url(#pap)">
    <path d="M264,152 C262,86 296,68 340,68 C384,68 418,86 416,152 C414,206 386,236 340,240 C294,236 266,206 264,152 Z" fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M284,84 L314,72 L316,226 L286,214 Z" fill="#b82c26"/>
    <ellipse cx="310" cy="152" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <ellipse cx="370" cy="152" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <circle cx="312" cy="153" r="3.5" fill="{INK}"/>
    <circle cx="368" cy="153" r="3.5" fill="{INK}"/>
    <path d="M280,118 L332,148 M400,118 L348,148" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>
    <path d="M304,186 Q340,174 376,186 L366,226 Q340,238 314,226 Z" fill="#471314" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M310,188 Q340,180 370,188 L366,199 Q340,193 314,199 Z" fill="#fffaf0"/>
    <path d="M316,214 Q340,220 364,214 L366,222 Q340,228 314,222 Z" fill="#fffaf0"/>
  </g>
</svg>"""

# 7. REAL ANIMATED VFX: Jagged Branching Lightning Bolts + Wrist Flames + Hammer Smear!
SVGS["lightning_fork_1"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="720" viewBox="0 0 520 720">
  {DEFS}
  <g filter="url(#gf-big)">
    <polyline points="280,0 235,145 305,195 210,365 275,415 175,650" fill="none" stroke="#ffcf5c" stroke-width="22" stroke-linejoin="miter"/>
    <polyline points="235,145 115,250 140,295" fill="none" stroke="#ffcf5c" stroke-width="11"/>
    <polyline points="210,365 365,455 395,520" fill="none" stroke="#ffcf5c" stroke-width="10"/>
  </g>
  <polyline points="280,0 235,145 305,195 210,365 275,415 175,650" fill="none" stroke="#ffffff" stroke-width="9"/>
  <polyline points="235,145 115,250 140,295" fill="none" stroke="#ffffff" stroke-width="4"/>
</svg>"""

SVGS["lightning_fork_2"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="720" viewBox="0 0 520 720">
  {DEFS}
  <g filter="url(#gf-big)">
    <polyline points="240,0 295,160 220,225 320,385 245,445 335,680" fill="none" stroke="#ffe082" stroke-width="20"/>
    <polyline points="295,160 410,270" fill="none" stroke="#ffe082" stroke-width="10"/>
  </g>
  <polyline points="240,0 295,160 220,225 320,385 245,445 335,680" fill="none" stroke="#ffffff" stroke-width="8"/>
</svg>"""

SVGS["wrist_flames_1"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  {DEFS}
  <g filter="url(#gf)">
    <path d="M40,150 Q25,85 68,102 Q75,35 102,88 Q140,55 135,150 Z" fill="#ff621c" stroke="{INK}" stroke-width="4"/>
    <path d="M58,150 Q65,98 92,112 Q106,72 118,150 Z" fill="#ffe066"/>
  </g>
</svg>"""

SVGS["wrist_flames_2"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  {DEFS}
  <g filter="url(#gf)">
    <path d="M35,150 Q48,68 82,95 Q98,25 122,92 Q152,72 140,150 Z" fill="#ff621c" stroke="{INK}" stroke-width="4"/>
    <path d="M55,150 Q78,88 100,108 Q116,82 124,150 Z" fill="#ffe066"/>
  </g>
</svg>"""

SVGS["hammer_smear"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="0 0 420 420">
  {DEFS}
  <path d="M310,45 C175,65 75,165 55,325 L138,315 C152,205 215,135 325,112 Z" fill="#f0e4d0" opacity="0.72" filter="url(#gf)"/>
  <path d="M295,62 C185,82 98,172 78,318" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
</svg>"""

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    for name, svg in SVGS.items():
        w = int(re.search(r'width="(\d+)"', svg).group(1))
        h = int(re.search(r'height="(\d+)"', svg).group(1))
        page.set_viewport_size({"width": w, "height": h})
        page.set_content(f"<!doctype html><html><body style='margin:0;padding:0;background:transparent;width:{w}px;height:{h}px;overflow:hidden'>{svg}</body></html>")
        page.wait_for_timeout(45)
        page.screenshot(path=str(OUT / f"{name}.png"), omit_background=True, clip={"x": 0, "y": 0, "width": w, "height": h})
    browser.close()
print("Rendered V4 fixes:", len(SVGS), "parts")

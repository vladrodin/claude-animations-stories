#!/usr/bin/env python3
"""
Build the complete Card #10 'Handmade Cutout' Asset Kit for all 16 shots of the Kratos Pilot.
Reuses the 18 verified exact Card #10 parts from handmade_exact/parts/ and renders 15 new
matching Card #10 characters, props, and diorama layers.
"""
import re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

SRC_EXACT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles/handmade_exact/parts")
OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-pilot/parts")
OUT.mkdir(parents=True, exist_ok=True)

# Copy all 18 verified exact Card #10 parts
for p in SRC_EXACT.glob("*.png"):
    shutil.copy2(p, OUT / p.name)

INK = "#1c1714"
DEFS = """
<defs>
  <filter id="pap" x="-25%" y="-25%" width="150%" height="150%">
    <feDropShadow dx="4" dy="7" stdDeviation="4" flood-color="#000000" flood-opacity="0.55"/>
  </filter>
  <filter id="pap-lg" x="-25%" y="-25%" width="150%" height="150%">
    <feDropShadow dx="6" dy="10" stdDeviation="6" flood-color="#000000" flood-opacity="0.58"/>
  </filter>
  <filter id="gf" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="6" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <linearGradient id="fireSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#381612"/>
    <stop offset="48%" stop-color="#a8341c"/>
    <stop offset="100%" stop-color="#f09c3a"/>
  </linearGradient>
</defs>
"""

SVGS = {}

# 1. Card #10 Kratos Blink Head (for Finn's seeded natural blinks every 2.7-4.2s!)
SVGS["kratos_head_blink"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="110 35 240 240">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M154,142 C152,76 186,58 230,58 C274,58 308,76 306,142 C304,196 276,226 230,230 C184,226 156,196 154,142 Z"
          fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M174,74 L204,62 L206,216 L176,204 Z" fill="#b82c26"/>
    <!-- Closed curved blink lashes -->
    <path d="M182,146 Q200,158 218,146 M242,146 Q260,158 278,146" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M176,122 L220,136 M284,122 L240,136" stroke="{INK}" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M202,202 L258,202 L248,236 L230,246 L212,236 Z" fill="{INK}"/>
    <path d="M204,192 Q230,182 256,192" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>
  </g>
</svg>"""

# 2. Card #10 Spartan Soldier (bronze Corinthian helmet, red plume, round shield, spear)
SVGS["spartan_soldier"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">
  {DEFS}
  <g filter="url(#pap)">
    <!-- Spear behind -->
    <line x1="238" y1="22" x2="225" y2="370" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>
    <line x1="238" y1="22" x2="225" y2="370" stroke="#6b4a33" stroke-width="5"/>
    <polygon points="240,6 226,42 252,42" fill="#e6dccd" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Red cloak & compact puppet body -->
    <path d="M98,195 L72,345 L155,334 L222,345 L208,195 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M105,190 L215,190 L205,300 L115,300 Z" fill="#c49445" stroke="{INK}" stroke-width="5.5"/>
    <!-- Helmet plume -->
    <path d="M106,82 C112,32 162,22 204,48 C218,62 214,88 198,96 Z" fill="#b82c26" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Corinthian bronze helmet head -->
    <path d="M102,135 C102,82 128,68 160,68 C192,68 218,82 218,135 C218,180 194,202 160,206 C126,202 102,180 102,135 Z"
          fill="#d49c42" stroke="{INK}" stroke-width="6"/>
    <!-- Dark T-visor with glowing stern eyes -->
    <path d="M126,125 L194,125 L190,148 L170,148 L168,188 L152,188 L150,148 L130,148 Z" fill="{INK}"/>
    <circle cx="144" cy="137" r="4" fill="#fffaf0"/>
    <circle cx="176" cy="137" r="4" fill="#fffaf0"/>
    <!-- Large round bronze Spartan shield with Lambda chevron -->
    <circle cx="175" cy="272" r="78" fill="#d49c42" stroke="{INK}" stroke-width="6"/>
    <circle cx="175" cy="272" r="64" fill="#b88232" stroke="{INK}" stroke-width="3"/>
    <polyline points="148,302 175,238 202,302" fill="none" stroke="#9c2c28" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>"""

# 3. Card #10 Barbarian Soldier (horned fur helm, wild beard, battle axe)
SVGS["barbarian_soldier"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">
  {DEFS}
  <g filter="url(#pap)">
    <!-- Battle axe raised -->
    <line x1="74" y1="68" x2="96" y2="305" stroke="{INK}" stroke-width="11" stroke-linecap="round"/>
    <path d="M22,82 C36,52 68,52 84,74 L78,128 C58,142 32,134 22,82 Z" fill="#8c837a" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Shaggy fur torso -->
    <path d="M98,195 L78,352 L160,338 L242,352 L222,195 Z" fill="#523b2c" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M110,192 L210,192 L222,248 L160,262 L98,248 Z" fill="#6b513e" stroke="{INK}" stroke-width="5"/>
    <!-- Horned helm + wild Don't-Starve head -->
    <path d="M108,108 C72,96 62,62 78,42 C82,66 96,80 120,84 Z" fill="#ded5c8" stroke="{INK}" stroke-width="5"/>
    <path d="M212,108 C248,96 258,62 242,42 C238,66 224,80 200,84 Z" fill="#ded5c8" stroke="{INK}" stroke-width="5"/>
    <path d="M104,136 C104,84 130,70 160,70 C190,70 216,84 216,136 C216,180 192,204 160,208 C128,204 104,180 104,136 Z"
          fill="#d9c4ad" stroke="{INK}" stroke-width="6"/>
    <path d="M104,118 C108,76 132,68 160,68 C188,68 212,76 216,118 Z" fill="#544b45" stroke="{INK}" stroke-width="5.5"/>
    <ellipse cx="140" cy="140" rx="14" ry="12" fill="#fffaf0" stroke="{INK}" stroke-width="4"/>
    <ellipse cx="180" cy="140" rx="14" ry="12" fill="#fffaf0" stroke="{INK}" stroke-width="4"/>
    <circle cx="138" cy="141" r="4" fill="{INK}"/>
    <circle cx="178" cy="141" r="4" fill="{INK}"/>
    <path d="M122,122 L154,132 M198,122 L166,132" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>
    <!-- Wild shaggy beard -->
    <path d="M114,164 L206,164 L196,222 L160,238 L124,222 Z" fill="#3b281e" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M138,176 L182,176 L178,194 L142,194 Z" fill="#fffaf0" stroke="{INK}" stroke-width="3.5"/>
  </g>
</svg>"""

# 4. Card #10 COLOSSAL BARBARIAN KING + ANVIL WAR HAMMER (Shot 7)
SVGS["barbarian_king"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="680" height="680" viewBox="0 0 680 680">
  {DEFS}
  <g filter="url(#pap-lg)">
    <!-- Massive War Hammer raised overhead! -->
    <line x1="215" y1="88" x2="365" y2="495" stroke="{INK}" stroke-width="24" stroke-linecap="round"/>
    <line x1="215" y1="88" x2="365" y2="495" stroke="#5c3e2b" stroke-width="14"/>
    <!-- Anvil-sized iron hammer head -->
    <g transform="translate(210,122) rotate(-22)">
      <path d="M-128,-56 L128,-56 L146,0 L128,56 L-128,56 L-146,0 Z" fill="#544d48" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>
      <rect x="-105" y="-42" width="210" height="84" fill="#6b625c" stroke="{INK}" stroke-width="4"/>
      <path d="M-75,-28 L-35,-42 M-70,-8 L-30,-22 M45,18 L85,4" stroke="{INK}" stroke-width="4" opacity="0.6"/>
    </g>
    <!-- Giant fur-cloaked torso -->
    <path d="M235,335 L185,665 L575,665 L535,335 Z" fill="#4a3428" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M215,315 C275,265 495,265 555,315 L575,415 L455,442 L385,415 L315,442 L195,415 Z" fill="#6e5340" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <!-- Iron skull belt & crossed straps -->
    <line x1="270" y1="355" x2="490" y2="575" stroke="{INK}" stroke-width="24"/>
    <line x1="490" y1="355" x2="270" y2="575" stroke="{INK}" stroke-width="24"/>
    <!-- Massive raised gripping arm -->
    <path d="M255,365 L178,295 L232,235 L298,295 Z" fill="#d9c2ab" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <!-- Oversized Card #10 King Head with horned iron crown -->
    <path d="M312,180 C252,158 238,108 262,72 C270,110 292,132 332,142 Z" fill="#e6dccd" stroke="{INK}" stroke-width="7"/>
    <path d="M468,180 C528,158 542,108 518,72 C510,110 488,132 448,142 Z" fill="#e6dccd" stroke="{INK}" stroke-width="7"/>
    <path d="M302,228 C300,152 338,130 390,130 C442,130 480,152 478,228 C476,292 442,326 390,330 C338,326 304,292 302,228 Z"
          fill="#d9c2ab" stroke="{INK}" stroke-width="8"/>
    <path d="M304,192 C310,138 345,126 390,126 C435,126 470,138 476,192 Z" fill="#47403c" stroke="{INK}" stroke-width="7"/>
    <ellipse cx="358" cy="226" rx="22" ry="17" fill="#fffaf0" stroke="{INK}" stroke-width="5"/>
    <ellipse cx="422" cy="226" rx="22" ry="17" fill="#fffaf0" stroke="{INK}" stroke-width="5"/>
    <circle cx="352" cy="228" r="6" fill="{INK}"/>
    <circle cx="416" cy="228" r="6" fill="{INK}"/>
    <path d="M330,198 L382,216 M450,198 L398,216" stroke="{INK}" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M312,262 L468,262 L452,354 L390,382 L328,354 Z" fill="#2e1e17" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <!-- Wicked grinning teeth -->
    <path d="M348,278 Q390,298 432,278 L426,304 Q390,322 354,304 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
  </g>
</svg>"""

# 5. Barbarian King Silhouette (Shot 15 freeze-frame impact!)
SVGS["barbarian_king_sil"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="680" height="680" viewBox="0 0 680 680">
  {DEFS}
  <g fill="#14100d" stroke="#f09438" stroke-width="3.5" stroke-opacity="0.7" filter="url(#pap-lg)">
    <path d="M235,335 L185,665 L575,665 L535,335 Z"/>
    <path d="M215,315 C275,265 495,265 555,315 L575,415 L195,415 Z"/>
    <path d="M312,180 C252,158 238,108 262,72 C270,110 292,132 332,142 Z"/>
    <path d="M468,180 C528,158 542,108 518,72 C510,110 488,132 448,142 Z"/>
    <path d="M302,228 C300,152 338,130 390,130 C442,130 480,152 478,228 C476,292 442,326 390,330 C338,326 304,292 302,228 Z"/>
  </g>
</svg>"""

SVGS["war_hammer"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220">
  {DEFS}
  <g filter="url(#pap)">
    <rect x="165" y="95" width="24" height="115" rx="6" fill="#5c3e2b" stroke="{INK}" stroke-width="5.5"/>
    <path d="M52,32 L308,32 L326,88 L308,144 L52,144 L34,88 Z" fill="#544d48" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="75" y="46" width="210" height="84" fill="#6b625c" stroke="{INK}" stroke-width="3.5"/>
  </g>
</svg>"""

# 6. Hand-Drawn Parchment Battle Scroll (Shot 4: 3 victories -> RED X + DEFEAT stamp!)
SVGS["scroll_map"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="820" height="500" viewBox="0 0 820 500">
  {DEFS}
  <g filter="url(#pap-lg)">
    <!-- Rolled wooden scroll ends -->
    <rect x="34" y="42" width="38" height="416" rx="14" fill="#6b4a33" stroke="{INK}" stroke-width="6"/>
    <rect x="748" y="42" width="38" height="416" rx="14" fill="#6b4a33" stroke="{INK}" stroke-width="6"/>
    <!-- Parchment sheet -->
    <rect x="64" y="60" width="692" height="380" rx="8" fill="#ebd9b7" stroke="{INK}" stroke-width="6"/>
    <rect x="82" y="78" width="656" height="344" fill="none" stroke="#8a6c48" stroke-width="3" stroke-dasharray="10 6"/>
    <!-- Dashed Greek campaign path -->
    <path d="M165,285 Q310,165 410,255 T655,215" fill="none" stroke="#6e4b30" stroke-width="5" stroke-dasharray="12 10"/>
    <!-- 3 battle node circles -->
    <circle cx="175" cy="278" r="34" fill="#d9c198" stroke="{INK}" stroke-width="5"/>
    <circle cx="410" cy="255" r="34" fill="#d9c198" stroke="{INK}" stroke-width="5"/>
    <circle cx="645" cy="222" r="34" fill="#d9c198" stroke="{INK}" stroke-width="5"/>
    <!-- Decorative mountain doodles on map -->
    <polyline points="255,345 282,302 310,345" fill="none" stroke="#6e4b30" stroke-width="4"/>
    <polyline points="495,165 522,122 550,165" fill="none" stroke="#6e4b30" stroke-width="4"/>
  </g>
</svg>"""

# 7. Props: Snapping Spear halves, Rolling Spartan Helmet, Bronze Sword & Broken Halves
SVGS["spear_half_L"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="90" viewBox="0 0 300 90">
  {DEFS}
  <g filter="url(#pap)">
    <polygon points="12,45 128,20 108,45 128,70" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="116,37 282,37 265,48 286,54 116,54" fill="#634632" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
</svg>"""

SVGS["spear_half_R"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="280" height="90" viewBox="0 0 280 90">
  {DEFS}
  <g filter="url(#pap)">
    <polygon points="16,37 268,37 268,54 12,54 32,46" fill="#634632" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
</svg>"""

SVGS["spartan_helmet"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M44,82 C52,24 118,14 166,46 C184,64 178,94 156,102 Z" fill="#b82c26" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M46,130 C46,72 74,56 110,56 C146,56 174,72 174,130 C174,176 148,198 110,202 C72,198 46,176 46,130 Z"
          fill="#d49c42" stroke="{INK}" stroke-width="6"/>
    <path d="M74,118 L146,118 L142,144 L120,144 L118,186 L102,186 L100,144 L78,144 Z" fill="{INK}"/>
  </g>
</svg>"""

SVGS["bronze_sword"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="120" viewBox="0 0 460 120">
  {DEFS}
  <g filter="url(#pap)">
    <rect x="24" y="48" width="76" height="24" rx="6" fill="#5c3824" stroke="{INK}" stroke-width="5"/>
    <rect x="94" y="24" width="20" height="72" rx="5" fill="#d49c42" stroke="{INK}" stroke-width="5"/>
    <polygon points="114,40 388,36 442,60 388,84 114,80" fill="#d9cfc2" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <line x1="120" y1="60" x2="395" y2="60" stroke="{INK}" stroke-width="3" opacity="0.5"/>
  </g>
</svg>"""

SVGS["broken_sword_1"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="100" viewBox="0 0 240 100">
  {DEFS}
  <g filter="url(#pap)">
    <rect x="18" y="38" width="64" height="22" rx="5" fill="#5c3824" stroke="{INK}" stroke-width="5"/>
    <rect x="78" y="18" width="18" height="62" rx="4" fill="#d49c42" stroke="{INK}" stroke-width="5"/>
    <polygon points="96,34 216,32 198,50 220,66 96,66" fill="#d9cfc2" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>"""

SVGS["broken_sword_2"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="100" viewBox="0 0 220 100">
  {DEFS}
  <g filter="url(#pap)">
    <polygon points="16,32 158,30 206,50 158,70 12,68 32,50" fill="#d9cfc2" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>"""

# 8. Shot 11 Sky Split (fire sky + left/right sliding cardboard clouds)
SVGS["bg_sky_fire"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#fireSky)"/>
  <!-- Blazing vertical fire pillar descending from heaven -->
  <rect x="595" y="0" width="250" height="810" fill="#ff741f" opacity="0.72" filter="url(#gf)"/>
  <rect x="655" y="0" width="130" height="810" fill="#ffe68c" opacity="0.88" filter="url(#gf)"/>
  <g filter="url(#pap-lg)">
    <path d="M-20,665 L240,575 L510,645 L790,582 L1090,652 L1340,592 L1460,635 L1460,810 L-20,810 Z" fill="#241915" stroke="{INK}" stroke-width="5"/>
  </g>
</svg>"""

SVGS["cloud_L"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="460" viewBox="0 0 840 460">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M0,0 L790,0 L740,120 Q810,210 735,310 Q640,390 480,350 Q310,415 160,340 Q60,380 0,310 Z" fill="#26201b" stroke="{INK}" stroke-width="6"/>
  </g>
</svg>"""

SVGS["cloud_R"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="460" viewBox="0 0 840 460">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M50,0 L840,0 L840,320 Q760,385 650,340 Q490,410 340,348 Q190,385 105,305 Q35,210 100,118 Z" fill="#26201b" stroke="{INK}" stroke-width="6"/>
  </g>
</svg>"""

# 9. Shot 16: Card #10 Kratos Back-View Walk-Off (crossed glowing Blades on back!)
SVGS["kratos_back_walk"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="360" height="440" viewBox="0 0 360 440">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M112,295 L96,412 L180,398 L264,412 L248,295 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M84,185 L54,262 L84,316 L116,304 L106,252 L118,210 Z" fill="#ded4c5" stroke="{INK}" stroke-width="5"/>
    <path d="M276,185 L306,262 L276,316 L244,304 L254,252 L242,210 Z" fill="#c4b8a8" stroke="{INK}" stroke-width="5"/>
    <path d="M96,178 C118,154 242,154 264,178 L250,305 L110,305 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M116,168 L168,158 L195,234 L165,302 L124,302 Z" fill="#b82c26"/>
    <!-- Crossed Blades of Chaos strapped to back, glowing dimly -->
    <line x1="112" y1="162" x2="248" y2="288" stroke="{INK}" stroke-width="14" stroke-linecap="round"/>
    <line x1="112" y1="162" x2="248" y2="288" stroke="#ff8a2b" stroke-width="5" filter="url(#gf)"/>
    <line x1="248" y1="162" x2="112" y2="288" stroke="{INK}" stroke-width="14" stroke-linecap="round"/>
    <line x1="248" y1="162" x2="112" y2="288" stroke="#ff8a2b" stroke-width="5" filter="url(#gf)"/>
    <rect x="108" y="286" width="144" height="24" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
    <!-- Bald Card #10 head from behind -->
    <path d="M114,102 C112,46 142,30 180,30 C218,30 248,46 246,102 C244,148 218,174 180,178 C142,174 116,148 114,102 Z"
          fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M134,42 L162,32 L164,162 L136,154 Z" fill="#b82c26"/>
  </g>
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
print("Built complete pilot asset kit:", len(list(OUT.glob("*.png"))), "PNG parts")

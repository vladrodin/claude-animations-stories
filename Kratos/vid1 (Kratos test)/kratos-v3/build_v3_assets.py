#!/usr/bin/env python3
"""
V3 Quality Upgrade — Rich 4-Layer 2.5D Paper-Diorama Environment + 5-Emotion Card #10 Rig
+ Articulated Barbarian King (body + swinging hammer arm) + Ares descending.
"""
import re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

SRC_PILOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-pilot/parts")
OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-v3/parts")
OUT.mkdir(parents=True, exist_ok=True)

# Copy core verified Card #10 limbs/props
for name in [
    "kratos_torso", "kratos_arm_L", "kratos_arm_R", "kratos_arm_L_blade", "kratos_arm_R_blade",
    "kratos_ots", "ares_body", "ares_jaw", "bronze_sword", "broken_sword_1", "broken_sword_2",
    "chain_whip", "cloud_L", "cloud_R", "war_hammer", "barbarian_king_sil", "spartan_helmet"
]:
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
  <filter id="far-blur" x="-5%" y="-5%" width="110%" height="110%">
    <feGaussianBlur stdDeviation="2.0"/>
  </filter>
  <linearGradient id="skyV3" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#17121b"/>
    <stop offset="38%" stop-color="#3d2226"/>
    <stop offset="72%" stop-color="#8c3b23"/>
    <stop offset="100%" stop-color="#db7e39"/>
  </linearGradient>
  <radialGradient id="sunV3" cx="56%" cy="62%" r="48%">
    <stop offset="0%" stop-color="#ffcf75" stop-opacity="0.72"/>
    <stop offset="45%" stop-color="#d45b24" stop-opacity="0.32"/>
    <stop offset="100%" stop-color="#17121b" stop-opacity="0"/>
  </radialGradient>
</defs>
"""

SVGS = {}

# ==============================================================================
# 4-LAYER 2.5D PARALLAX DIORAMA ENVIRONMENT (Rich details, zero bland hills!)
# ==============================================================================
# LAYER 0: Far Storm Sky + Swirling Clouds + Burning Distant Acropolis (1680x945)
SVGS["env_sky"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1680" height="945" viewBox="0 0 1680 945">
  {DEFS}
  <rect width="1680" height="945" fill="url(#skyV3)"/>
  <rect width="1680" height="945" fill="url(#sunV3)"/>
  <g filter="url(#far-blur)">
    <!-- Dramatic swirling paper-cut storm cloud banks -->
    <path d="M-40,185 Q180,95 410,165 Q680,70 980,155 Q1290,65 1520,145 L1720,120 L1720,0 L-40,0 Z" fill="#171118" stroke="{INK}" stroke-width="4"/>
    <path d="M-40,290 Q240,215 490,265 Q780,185 1110,255 Q1380,195 1720,245 L1720,150 Q1380,120 1060,185 Q710,115 420,195 Q180,140 -40,210 Z" fill="#2b1921" opacity="0.82"/>
    <!-- Rising distant battle smoke plumes -->
    <path d="M360,590 Q320,440 410,330 Q470,410 440,590 Z" fill="#211418" opacity="0.58"/>
    <path d="M1260,560 Q1210,410 1320,285 Q1390,375 1345,560 Z" fill="#211418" opacity="0.62"/>
    <!-- Far mountain range & distant burning Greek Acropolis -->
    <path d="M-40,625 L190,465 L395,525 L645,380 L895,515 L1160,415 L1430,505 L1720,435 L1720,945 L-40,945 Z" fill="#2b1a1c" stroke="{INK}" stroke-width="3"/>
    <!-- Distant Acropolis temple silhouette on peak (x=645) -->
    <g fill="#3b2020">
      <polygon points="585,385 645,345 705,385"/>
      <rect x="598" y="385" width="94" height="42"/>
      <rect x="610" y="390" width="10" height="36" fill="#db7e39" opacity="0.55"/>
      <rect x="632" y="390" width="10" height="36" fill="#db7e39" opacity="0.55"/>
      <rect x="654" y="390" width="10" height="36" fill="#db7e39" opacity="0.55"/>
      <rect x="676" y="390" width="10" height="36" fill="#db7e39" opacity="0.55"/>
    </g>
  </g>
</svg>"""

# LAYER 1: Mid-Back Ruined Temple, Burning Siege Wreckage, Flapping Spartan Banners & Planted Spears
SVGS["env_mid"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1680" height="945" viewBox="0 0 1680 945">
  {DEFS}
  <!-- Midground ridge with warm firelight edge -->
  <g filter="url(#pap-lg)">
    <path d="M-40,675 Q260,625 560,665 Q910,610 1280,655 Q1480,625 1720,645 L1720,945 L-40,945 Z" fill="#362822" stroke="{INK}" stroke-width="5"/>
  </g>
  <!-- Shattered Doric Temple Colonnade on Left (with cracked architrave & cross-hatching!) -->
  <g filter="url(#pap)" stroke="{INK}" stroke-width="5" stroke-linejoin="round">
    <polygon points="95,685 112,280 176,280 190,685" fill="#594a3e"/>
    <polygon points="225,680 240,280 302,280 315,680" fill="#524338"/>
    <polygon points="355,675 370,415 426,395 436,675" fill="#4a3d33"/>
    <!-- Broken temple lintel roof slab resting across first 2 columns -->
    <polygon points="75,285 335,285 322,232 90,232" fill="#635346"/>
    <!-- Fluting & ink cracks -->
    <line x1="136" y1="290" x2="130" y2="670" stroke="{INK}" stroke-width="3" opacity="0.55"/>
    <line x1="158" y1="290" x2="156" y2="670" stroke="{INK}" stroke-width="3" opacity="0.55"/>
    <line x1="264" y1="290" x2="260" y2="670" stroke="{INK}" stroke-width="3" opacity="0.55"/>
    <path d="M115,355 L155,340 M120,378 L158,364 M242,410 L285,396" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
  </g>
  <!-- Tattered Crimson Spartan War Banners blowing in the wind -->
  <g filter="url(#pap)">
    <line x1="485" y1="670" x2="505" y2="385" stroke="{INK}" stroke-width="9"/>
    <path d="M505,395 L615,418 L575,450 L628,478 L498,488 Z" fill="#a82722" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="1185" y1="655" x2="1165" y2="365" stroke="{INK}" stroke-width="9"/>
    <path d="M1165,375 L1285,395 L1245,432 L1295,462 L1172,470 Z" fill="#9c2420" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
  <!-- Burning Wooden Siege Wreckage & Cel Flames on Right -->
  <g filter="url(#pap)">
    <polygon points="1335,660 1395,455 1545,485 1595,660" fill="#3d2a20" stroke="{INK}" stroke-width="5.5"/>
    <line x1="1365" y1="655" x2="1535" y2="495" stroke="{INK}" stroke-width="8"/>
    <line x1="1395" y1="475" x2="1565" y2="655" stroke="{INK}" stroke-width="8"/>
    <!-- Stylized cel-shaded paper flames! -->
    <path d="M1375,545 Q1395,445 1435,495 Q1465,415 1495,495 Q1530,455 1545,545 Z" fill="#e65c1c" stroke="{INK}" stroke-width="4.5" filter="url(#gf)"/>
    <path d="M1405,545 Q1435,475 1465,510 Q1485,460 1515,545 Z" fill="#ffd45c"/>
    <!-- Midground small blaze near center-left -->
    <path d="M685,662 Q705,595 728,625 Q748,582 768,662 Z" fill="#e65c1c" stroke="{INK}" stroke-width="3.5" filter="url(#gf)"/>
    <path d="M704,662 Q726,618 748,662 Z" fill="#ffd45c"/>
  </g>
  <!-- Planted tilted spears & shattered shields along ridge -->
  <g stroke="{INK}" stroke-width="5" stroke-linecap="round">
    <line x1="835" y1="658" x2="862" y2="515"/>
    <line x1="912" y1="655" x2="892" y2="532"/>
    <line x1="1045" y1="652" x2="1072" y2="520"/>
  </g>
</svg>"""

# LAYER 2: Action Plane Detailed Mud, Cracked Marble Slabs, Grass Tufts & Battle Debris
SVGS["env_ground"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1680" height="945" viewBox="0 0 1680 945">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M-40,745 Q340,715 760,742 Q1220,712 1720,738 L1720,945 L-40,945 Z" fill="#2b221c" stroke="{INK}" stroke-width="5.5"/>
  </g>
  <!-- Cracked marble floor slabs & scattered stones -->
  <g stroke="{INK}" stroke-width="4" stroke-linejoin="round">
    <polygon points="220,775 385,762 420,815 245,828" fill="#4f443b"/>
    <polygon points="1080,768 1245,758 1280,812 1105,822" fill="#473d35"/>
    <ellipse cx="780" cy="798" rx="46" ry="20" transform="rotate(-10 780 798)" fill="#b88435" stroke="{INK}" stroke-width="4.5"/>
    <!-- Grass tufts -->
    <path d="M165,752 L152,722 L172,742 L182,716 L186,748" fill="#47422c"/>
    <path d="M565,748 L554,724 L574,740 L586,718 L588,746" fill="#47422c"/>
    <path d="M1365,746 L1352,720 L1372,738 L1384,714 L1388,744" fill="#47422c"/>
  </g>
</svg>"""

# LAYER 3: Dark Foreground Framing Silhouette (1.65x Parallax -> instant 3D diorama feel!)
SVGS["env_fg"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1680" height="945" viewBox="0 0 1680 945">
  {DEFS}
  <g fill="#120e0b" stroke="{INK}" stroke-width="6">
    <!-- Left foreground jagged rock & broken column chunk -->
    <path d="M-40,945 L-40,705 L115,745 L210,825 L310,945 Z"/>
    <!-- Right foreground jagged rock + dark tilted foreground spear -->
    <path d="M1380,945 L1465,805 L1575,725 L1720,685 L1720,945 Z"/>
    <line x1="1585" y1="945" x2="1510" y2="490" stroke="#120e0b" stroke-width="18"/>
    <polygon points="1510,490 1492,555 1534,548" fill="#120e0b"/>
  </g>
</svg>"""

# ==============================================================================
# 5 EXPRESSIVE CARD #10 KRATOS HEADS (shock, beg, pain > <, grit, roar!)
# ==============================================================================
def make_kratos_head(expr):
    if expr == "shock":
        # Wide-eyed shock, TINY shrunken pupils, raised quivering brows, sweat drop, gasped mouth!
        face = f"""
          <ellipse cx="198" cy="142" rx="22" ry="20" fill="#fffaf0" stroke="{INK}" stroke-width="5"/>
          <ellipse cx="262" cy="142" rx="22" ry="20" fill="#fffaf0" stroke="{INK}" stroke-width="5"/>
          <circle cx="201" cy="143" r="3.2" fill="{INK}"/>
          <circle cx="259" cy="143" r="3.2" fill="{INK}"/>
          <path d="M174,112 Q198,100 220,114 M286,112 Q262,100 240,114" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>
          <path d="M286,102 Q296,118 286,125 Q276,118 286,102 Z" fill="#8ad8ff" stroke="{INK}" stroke-width="3.5"/>
          <ellipse cx="230" cy="192" rx="16" ry="13" fill="#471314" stroke="{INK}" stroke-width="4.5"/>"""
    elif expr == "beg":
        # Eyes darted UPWARD toward the sky, eyebrows tilted up in raw desperation!
        face = f"""
          <ellipse cx="198" cy="144" rx="20" ry="18" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
          <ellipse cx="262" cy="144" rx="20" ry="18" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
          <circle cx="198" cy="133" r="5" fill="{INK}"/>
          <circle cx="262" cy="133" r="5" fill="{INK}"/>
          <path d="M176,124 L218,112 M284,124 L242,112" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>
          <path d="M184,168 Q198,176 212,168 M248,168 Q262,176 276,168" fill="none" stroke="{INK}" stroke-width="2.5" opacity="0.65"/>
          <path d="M204,194 Q230,184 256,194" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>"""
    elif expr == "pain":
        # EYES SQUEEZED SHUT (> <) in searing agony + gritted teeth + tension veins!
        face = f"""
          <polyline points="178,132 216,144 178,156" fill="none" stroke="{INK}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="282,132 244,144 282,156" fill="none" stroke="{INK}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M174,116 L220,134 M286,116 L240,134" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>
          <path d="M196,178 Q230,170 264,178 L258,200 Q230,206 202,200 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <line x1="198" y1="189" x2="262" y2="189" stroke="{INK}" stroke-width="3"/>
          <line x1="216" y1="176" x2="216" y2="201" stroke="{INK}" stroke-width="2.5"/>
          <line x1="230" y1="175" x2="230" y2="202" stroke="{INK}" stroke-width="2.5"/>
          <line x1="244" y1="176" x2="244" y2="201" stroke="{INK}" stroke-width="2.5"/>
          <path d="M280,96 Q290,112 280,118 Q270,112 280,96 Z" fill="#8ad8ff" stroke="{INK}" stroke-width="3.5"/>"""
    elif expr == "grit":
        face = f"""
          <ellipse cx="200" cy="144" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
          <ellipse cx="260" cy="144" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
          <circle cx="202" cy="145" r="4.5" fill="{INK}"/>
          <circle cx="258" cy="145" r="4.5" fill="{INK}"/>
          <path d="M174,114 L222,138 M286,114 L238,138" stroke="{INK}" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M200,182 Q230,176 260,182 L256,198 Q230,202 204,198 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4"/>
          <line x1="202" y1="190" x2="258" y2="190" stroke="{INK}" stroke-width="2.5"/>"""
    else:  # roar
        face = f"""
          <ellipse cx="200" cy="142" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
          <ellipse cx="260" cy="142" rx="19" ry="16" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
          <circle cx="202" cy="143" r="3.5" fill="{INK}"/>
          <circle cx="258" cy="143" r="3.5" fill="{INK}"/>
          <path d="M170,108 L222,138 M290,108 L238,138" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>
          <path d="M194,176 Q230,164 266,176 L256,216 Q230,228 204,216 Z" fill="#471314" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M200,178 Q230,170 260,178 L256,189 Q230,183 204,189 Z" fill="#fffaf0"/>
          <path d="M206,204 Q230,210 254,204 L256,212 Q230,218 204,212 Z" fill="#fffaf0"/>"""
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="110 35 240 240">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M154,142 C152,76 186,58 230,58 C274,58 308,76 306,142 C304,196 276,226 230,230 C184,226 156,196 154,142 Z"
          fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M174,74 L204,62 L206,216 L176,204 Z" fill="#b82c26"/>
    <path d="M266,95 L292,86 M268,110 L294,102" stroke="{INK}" stroke-width="2.5" opacity="0.5"/>
    <path d="M202,202 L258,202 L248,236 L230,246 L212,236 Z" fill="{INK}"/>
    {face}
  </g>
</svg>"""

for e in ["shock", "beg", "pain", "grit", "roar"]:
    SVGS[f"head_{e}"] = make_kratos_head(e)

# ==============================================================================
# ARTICULATED BARBARIAN KING (Body + Separate Swinging Hammer Arm!)
# ==============================================================================
SVGS["king_body"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="580" viewBox="160 60 520 580">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M235,335 L185,625 L575,625 L535,335 Z" fill="#4a3428" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M215,315 C275,265 495,265 555,315 L575,415 L455,442 L385,415 L315,442 L195,415 Z" fill="#6e5340" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <line x1="270" y1="355" x2="490" y2="575" stroke="{INK}" stroke-width="24"/>
    <line x1="490" y1="355" x2="270" y2="575" stroke="{INK}" stroke-width="24"/>
    <!-- Horned King Head -->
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
    <path d="M348,278 Q390,298 432,278 L426,304 Q390,322 354,304 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
  </g>
</svg>"""

# Separate swinging hammer arm (shoulder pivot at (390, 320) -> norm (0.78, 0.72))
SVGS["king_hammer_arm"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="500" height="440" viewBox="0 0 500 440">
  {DEFS}
  <g filter="url(#pap-lg)">
    <!-- Massive handle & anvil head swinging left -->
    <line x1="155" y1="88" x2="385" y2="330" stroke="{INK}" stroke-width="24" stroke-linecap="round"/>
    <line x1="155" y1="88" x2="385" y2="330" stroke="#5c3e2b" stroke-width="14"/>
    <g transform="translate(155,108) rotate(-42)">
      <path d="M-128,-54 L128,-54 L144,0 L128,54 L-128,54 L-144,0 Z" fill="#544d48" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>
      <rect x="-105" y="-40" width="210" height="80" fill="#6b625c" stroke="{INK}" stroke-width="4"/>
    </g>
    <!-- Muscular gripping arm -->
    <path d="M395,295 L292,235 L252,285 L368,365 Z" fill="#d9c2ab" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <circle cx="275" cy="252" r="28" fill="#d9c2ab" stroke="{INK}" stroke-width="7"/>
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
print("Rendered V3 quality assets:", len(SVGS), "new + copied total:", len(list(OUT.glob("*.png"))))

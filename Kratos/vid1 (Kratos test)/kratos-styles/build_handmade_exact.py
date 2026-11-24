#!/usr/bin/env python3
"""
EXACT Card #10 'Handmade Cutout' Puppet Rig & 12-Second Animated Scene.
Preserves Card #10's EXACT head shape, compact Don't-Starve puppet proportions,
eyes, cross-hatching, matte parchment palette, and clean layered cardboard drop shadows
(zero heavy muddy grain, zero tall superhero proportions).
"""
import json, math, re, subprocess
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles")
OUT = ROOT / "handmade_exact"
PARTS_DIR = OUT / "parts"
PARTS_DIR.mkdir(parents=True, exist_ok=True)

W, H, FPS = 1280, 720, 30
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
    <feGaussianBlur stdDeviation="5" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <linearGradient id="bgGrad1" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#383028"/>
    <stop offset="60%" stop-color="#2c241e"/>
    <stop offset="100%" stop-color="#1f1a15"/>
  </linearGradient>
  <linearGradient id="bgGradAres" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#2e1d18"/>
    <stop offset="58%" stop-color="#5e281d"/>
    <stop offset="100%" stop-color="#261814"/>
  </linearGradient>
</defs>
"""

SVGS = {}

# --- CLEAN MATTE PAPER-THEATRE BACKDROPS (Matching Card #10's exact #383028/#473d33/#1f1a15 palette!) ---
SVGS["bg_battle"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#bgGrad1)"/>
  <!-- Soft parchment backdrop stage frame -->
  <rect x="40" y="36" width="1360" height="738" rx="14" fill="#473d33" opacity="0.42"/>
  <circle cx="720" cy="400" r="190" fill="#d9cbb8" opacity="0.14"/>
  <!-- Cardboard clouds -->
  <g filter="url(#pap-lg)">
    <path d="M-20,160 Q180,95 360,148 Q580,82 820,142 Q1080,85 1460,138 L1460,0 L-20,0 Z" fill="#26201a" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <!-- Layered cardboard hills & ruined columns -->
  <g filter="url(#pap-lg)">
    <path d="M-20,575 L210,435 L420,492 L660,378 L890,480 L1160,392 L1460,468 L1460,810 L-20,810 Z" fill="#3b322a" stroke="{INK}" stroke-width="4.5"/>
    <path d="M620,430 L662,412 M612,450 L656,432 M1125,432 L1168,415" stroke="{INK}" stroke-width="2.5" opacity="0.5"/>
  </g>
  <g filter="url(#pap)" stroke="{INK}" stroke-width="5" stroke-linejoin="round">
    <polygon points="118,645 134,265 190,280 202,645" fill="#52473c"/>
    <polygon points="248,638 262,388 310,374 318,638" fill="#473d33"/>
    <polygon points="1175,635 1190,250 1248,250 1260,635" fill="#4a4036"/>
  </g>
  <g filter="url(#pap-lg)">
    <path d="M-20,652 Q360,612 720,648 Q1080,612 1460,645 L1460,810 L-20,810 Z" fill="#29221c" stroke="{INK}" stroke-width="5"/>
  </g>
</svg>"""

SVGS["bg_ares"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#bgGradAres)"/>
  <circle cx="910" cy="360" r="285" fill="#e69e4c" opacity="0.22"/>
  <g filter="url(#pap-lg)">
    <path d="M-20,162 Q280,95 580,152 Q920,82 1260,148 L1460,126 L1460,0 L-20,0 Z" fill="#241612" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <g filter="url(#pap-lg)">
    <path d="M-20,662 L240,575 L510,645 L790,582 L1090,652 L1340,592 L1460,635 L1460,810 L-20,810 Z" fill="#261b16" stroke="{INK}" stroke-width="5"/>
  </g>
</svg>"""

# --- EXACT CARD #10 KRATOS TORSO + SKIRT (Compact 1:2.2 Puppet Proportions!) ---
SVGS["kratos_torso"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="50 175 360 360">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M158,358 L138,478 L228,462 L322,478 L302,358 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
  </g>
  <g filter="url(#pap)">
    <path d="M138,224 C162,196 298,196 322,224 L306,368 L154,368 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M150,214 L192,198 L220,274 L188,364 L154,364 Z" fill="#b82c26"/>
    <!-- Exact Card #10 sketchy cross-hatch pen lines -->
    <path d="M254,235 L292,222 M258,252 L296,238 M262,268 L298,256 M258,310 L292,300" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
    <rect x="150" y="346" width="160" height="26" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
    <rect x="206" y="342" width="48" height="34" fill="#d49c42" stroke="{INK}" stroke-width="4.5"/>
  </g>
</svg>"""

# --- EXACT CARD #10 KRATOS HEADS (grim, grit, roar — IDENTICAL silhouette & eyes to Card #10!) ---
def make_exact_head(expr):
    if expr == "grim":
        brows = f'<path d="M176,120 L220,134 M284,120 L240,134" stroke="{INK}" stroke-width="6.5" stroke-linecap="round"/>'
        efill, eglow, pr = "#fffaf0", "", 5.2
        mouth = f'<path d="M204,192 Q230,182 256,192" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>'
    elif expr == "grit":
        brows = f'<path d="M174,114 L222,138 M286,114 L238,138" stroke="{INK}" stroke-width="7.5" stroke-linecap="round"/>'
        efill, eglow, pr = "#fffaf0", "", 4.5
        mouth = f'''
          <path d="M200,182 Q230,176 260,182 L256,198 Q230,202 204,198 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>
          <line x1="202" y1="190" x2="258" y2="190" stroke="{INK}" stroke-width="2.5"/>
          <line x1="220" y1="180" x2="220" y2="199" stroke="{INK}" stroke-width="2"/>
          <line x1="240" y1="180" x2="240" y2="199" stroke="{INK}" stroke-width="2"/>'''
    else:  # roar
        brows = f'<path d="M172,110 L222,138 M288,110 L238,138" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
        efill, eglow, pr = "#ffed99", 'filter="url(#gf)"', 3.5
        mouth = f'''
          <path d="M196,178 Q230,168 264,178 L256,214 Q230,224 204,214 Z" fill="#471314" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M202,180 Q230,173 258,180 L255,190 Q230,184 205,190 Z" fill="#fffaf0"/>
          <path d="M206,204 Q230,210 254,204 L256,212 Q230,218 204,212 Z" fill="#fffaf0"/>'''
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="110 35 240 240">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M154,142 C152,76 186,58 230,58 C274,58 308,76 306,142 C304,196 276,226 230,230 C184,226 156,196 154,142 Z"
          fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M174,74 L204,62 L206,216 L176,204 Z" fill="#b82c26"/>
    <!-- Exact Card #10 Don't Starve eyes + dark bags -->
    <ellipse cx="200" cy="144" rx="18" ry="15" fill="{efill}" stroke="{INK}" stroke-width="4.5" {eglow}/>
    <ellipse cx="260" cy="144" rx="18" ry="15" fill="{efill}" stroke="{INK}" stroke-width="4.5" {eglow}/>
    <circle cx="202" cy="145" r="{pr}" fill="{INK}"/>
    <circle cx="258" cy="145" r="{pr}" fill="{INK}"/>
    <path d="M188,168 Q200,174 212,168 M248,168 Q260,174 272,168" fill="none" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
    {brows}
    <path d="M202,202 L258,202 L248,236 L230,246 L212,236 Z" fill="{INK}"/>
    {mouth}
  </g>
</svg>"""

SVGS["kratos_head_grim"] = make_exact_head("grim")
SVGS["kratos_head_grit"] = make_exact_head("grit")
SVGS["kratos_head_roar"] = make_exact_head("roar")

# --- EXACT CARD #10 COMPACT PAPER-CUT ARMS (+ Gripped Blades variant!) ---
def make_exact_arm(side, blade=False):
    fill = "#ded4c5" if side == "L" else "#c4b8a8"
    b_svg = ""
    if blade:
        b_svg = f"""
        <g transform="translate(106,368) rotate(-130)" filter="url(#pap)">
          <path d="M-8,-12 L34,-18 L112,-42 C148,-46 176,-28 190,2 C164,14 136,22 102,28 L72,10 L34,18 L-8,12 Z"
                fill="#42362e" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M112,-42 C148,-46 176,-28 190,2 C164,14 136,22 102,28" fill="none" stroke="#ff942e" stroke-width="8" stroke-linecap="round" filter="url(#gf)"/>
        </g>"""
    fg = 'transform="translate(300,0) scale(-1,1)"' if side == "R" else ""
    # Local canvas: 300x300, viewBox 20 180 300 300 -> shoulder pivot at (142,248) -> norm (122/300, 68/300) = (0.407, 0.227) for L
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 160 320 320">
  {DEFS}
  <g {fg} filter="url(#pap)">
    {b_svg}
    <path d="M142,232 L82,316 L112,386 L152,374 L142,308 L164,258 Z" fill="{fill}" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Chains snug on wrist -->
    <rect x="94" y="330" width="46" height="12" rx="3" transform="rotate(-14 117 336)" fill="#6b5e54" stroke="{INK}" stroke-width="3.5"/>
    <rect x="98" y="348" width="46" height="12" rx="3" transform="rotate(-14 121 354)" fill="#6b5e54" stroke="{INK}" stroke-width="3.5"/>
  </g>
</svg>"""

SVGS["kratos_arm_L"] = make_exact_arm("L", False)
SVGS["kratos_arm_R"] = make_exact_arm("R", False)
SVGS["kratos_arm_L_blade"] = make_exact_arm("L", True)
SVGS["kratos_arm_R_blade"] = make_exact_arm("R", True)

# --- EXACT CARD #10 3/4-VIEW KNEELING PUPPET (Same compact Don't Starve proportions!) ---
SVGS["kratos_kneel_34"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="480" viewBox="0 0 460 480">
  {DEFS}
  <ellipse cx="225" cy="438" rx="145" ry="18" fill="#0d0a08" opacity="0.45"/>
  <!-- Back kneeling leg & red skirt -->
  <g filter="url(#pap)">
    <path d="M142,330 L96,385 L125,432 L218,434 L225,380 Z" fill="#c4b8a8" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M138,308 L268,314 L288,420 L215,432 L148,412 L126,370 Z" fill="#9c2c28" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M235,342 L318,348 L312,434 L264,434 L260,384 L226,374 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <rect x="260" y="405" width="56" height="30" rx="4" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <!-- Compact Card #10 torso leaning slightly forward -->
  <g filter="url(#pap)">
    <path d="M142,212 C164,180 264,180 288,214 L274,322 L144,320 Z" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M156,204 L206,188 L234,256 L204,318 L156,318 Z" fill="#b82c26"/>
    <path d="M226,232 L262,220 M230,248 L266,236 M232,264 L266,252" stroke="{INK}" stroke-width="2.5" opacity="0.55"/>
    <rect x="142" y="302" width="134" height="24" fill="#52201b" stroke="{INK}" stroke-width="4.5"/>
    <rect x="218" y="298" width="42" height="30" fill="#d49c42" stroke="{INK}" stroke-width="4.5"/>
  </g>
  <!-- Compact arm braced on knee -->
  <g filter="url(#pap)">
    <path d="M174,225 L146,294 L212,358 L246,342 L198,284 L206,242 Z" fill="#ded4c5" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <rect x="172" y="306" width="44" height="11" rx="3" transform="rotate(-24 194 311)" fill="#6b5e54" stroke="{INK}" stroke-width="3.5"/>
    <rect x="184" y="322" width="44" height="11" rx="3" transform="rotate(-24 206 327)" fill="#6b5e54" stroke="{INK}" stroke-width="3.5"/>
  </g>
  <!-- Exact Card #10 oversized Don't-Starve head turned 3/4 right! -->
  <g filter="url(#pap)" transform="translate(242,126)">
    <path d="M-74,-2 C-76,-68 -42,-86 2,-86 C46,-86 80,-68 78,-2 C76,52 48,82 2,86 C-44,82 -72,52 -74,-2 Z"
          fill="#ebe2d3" stroke="{INK}" stroke-width="6"/>
    <path d="M-46,-74 L-12,-84 L4,68 L-34,62 Z" fill="#b82c26"/>
    <!-- Exact Card #10 eyes looking right! -->
    <ellipse cx="22" cy="0" rx="18" ry="15" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
    <ellipse cx="62" cy="0" rx="14" ry="14" fill="#fffaf0" stroke="{INK}" stroke-width="4.5"/>
    <circle cx="28" cy="1" r="5" fill="{INK}"/>
    <circle cx="65" cy="1" r="4.5" fill="{INK}"/>
    <path d="M10,22 Q22,28 34,22 M52,22 Q62,27 72,22" fill="none" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>
    <path d="M-2,-24 L42,-10 M76,-20 L48,-10" stroke="{INK}" stroke-width="6.5" stroke-linecap="round"/>
    <!-- Gritted teeth + goatee -->
    <path d="M14,40 Q42,35 66,40 L62,54 Q42,58 18,54 Z" fill="#fffaf0" stroke="{INK}" stroke-width="4"/>
    <line x1="16" y1="47" x2="64" y2="47" stroke="{INK}" stroke-width="2.5"/>
    <path d="M14,56 L64,56 L54,88 L36,96 L18,88 Z" fill="{INK}"/>
  </g>
</svg>"""

# --- EXACT CARD #10 EYE CLOSE-UP (Matches Card #10's exact oval eyes & curved bags!) ---
def make_eye_cu(intense=False):
    efill = "#ffed99" if intense else "#fffaf0"
    eglow = 'filter="url(#gf)"' if intense else ""
    pr = 12 if intense else 20
    by = 285 if intense else 258
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  {DEFS}
  <rect width="1280" height="720" fill="#2b241e"/>
  <g filter="url(#pap-lg)">
    <path d="M190,-40 C160,150 175,440 245,760 L1035,760 C1105,440 1120,150 1090,-40 Z" fill="#ebe2d3" stroke="{INK}" stroke-width="10"/>
    <path d="M295,-40 L485,-40 L500,760 L315,760 Z" fill="#b82c26"/>
    <!-- Sketchy cross-hatch lines on right cheek -->
    <path d="M930,130 L1020,104 M940,168 L1030,142 M948,205 L1036,180 M950,490 L1025,465 M945,528 L1020,502" stroke="{INK}" stroke-width="4" opacity="0.5"/>
    <ellipse cx="445" cy="{by+88}" rx="112" ry="86" fill="{efill}" stroke="{INK}" stroke-width="9" {eglow}/>
    <ellipse cx="835" cy="{by+88}" rx="112" ry="86" fill="{efill}" stroke="{INK}" stroke-width="9" {eglow}/>
    <circle cx="452" cy="{by+92}" r="{pr}" fill="{INK}"/>
    <circle cx="828" cy="{by+92}" r="{pr}" fill="{INK}"/>
    <!-- Exact Card #10 curved under-eye tension bags -->
    <path d="M365,{by+196} Q445,{by+224} 525,{by+196} M755,{by+196} Q835,{by+224} 915,{by+196}" fill="none" stroke="{INK}" stroke-width="5.5" opacity="0.58"/>
    <path d="M275,{by-8} L590,{by+65} M1005,{by-8} L690,{by+65}" stroke="{INK}" stroke-width="26" stroke-linecap="round"/>
  </g>
  <rect x="0" y="0" width="1280" height="52" fill="#171310"/>
  <rect x="0" y="668" width="1280" height="52" fill="#171310"/>
</svg>"""

SVGS["kratos_eye_cu_1"] = make_eye_cu(False)
SVGS["kratos_eye_cu_2"] = make_eye_cu(True)

# --- EXACT CARD #10 OTS KRATOS & PAPER-PUPPET ARES ---
SVGS["kratos_ots"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="480" viewBox="0 0 520 480">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M-20,480 L-20,245 C50,198 155,186 270,196 C355,204 415,260 440,350 L470,480 Z" fill="#9c9082" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M62,218 C115,196 178,192 226,198 L272,338 L198,412 L130,335 Z" fill="#8f2420" stroke="{INK}" stroke-width="4"/>
    <path d="M40,340 L102,318 M48,368 L110,346" stroke="{INK}" stroke-width="3.5" opacity="0.55"/>
  </g>
  <g filter="url(#pap-lg)">
    <path d="M135,148 C132,58 178,24 245,24 C312,24 358,58 355,148 C352,216 312,254 245,260 C178,254 138,216 135,148 Z"
          fill="#aba092" stroke="{INK}" stroke-width="7"/>
    <path d="M262,28 C320,38 354,74 352,148 C350,192 332,226 305,242" fill="none" stroke="#f0a848" stroke-width="8" stroke-linecap="round" filter="url(#gf)"/>
  </g>
</svg>"""

SVGS["ares_body"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="820" viewBox="0 0 900 820">
  {DEFS}
  <g filter="url(#pap-lg)">
    <path d="M292,292 C230,175 302,75 372,118 C394,42 465,18 486,98 C536,38 612,75 586,165 C652,135 662,235 586,302 Z"
          fill="#cf5222" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M346,272 C314,185 374,118 422,142 C442,88 492,86 500,144 C542,114 582,165 542,272 Z" fill="#ebb24c"/>
  </g>
  <g filter="url(#pap-lg)">
    <path d="M165,820 L215,455 C255,390 335,355 450,355 C565,355 645,390 685,455 L735,820 Z" fill="#473028" stroke="{INK}" stroke-width="7.5" stroke-linejoin="round"/>
    <rect x="382" y="285" width="136" height="90" fill="#473028"/>
    <path d="M210,462 C242,394 312,360 374,356 L346,472 L220,502 Z" fill="#9c5128" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M690,462 C658,394 588,360 526,356 L554,472 L680,502 Z" fill="#824020" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="350,448 450,492 550,448 525,612 450,648 375,612" fill="#633628" stroke="{INK}" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="375,468 450,502 525,468 512,490 450,520 388,490" fill="#d49c42"/>
    <path d="M395,535 L432,518 M402,558 L440,540 M472,518 L510,535" stroke="{INK}" stroke-width="3" opacity="0.55"/>
  </g>
  <rect x="386" y="275" width="128" height="68" rx="12" fill="#210908"/>
  <g filter="url(#pap-lg)">
    <!-- Matching Card #10 oversized Don't-Starve puppet head for Ares! -->
    <path d="M352,212 C352,140 392,120 450,120 C508,120 548,140 548,212 L538,288 L362,288 Z" fill="#52352c" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M404,282 L496,282 L492,292 L408,292 Z" fill="#f5e7cc"/>
    <ellipse cx="412" cy="238" rx="24" ry="18" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <ellipse cx="488" cy="238" rx="24" ry="18" fill="#ffed99" stroke="{INK}" stroke-width="5" filter="url(#gf)"/>
    <circle cx="414" cy="240" r="6" fill="{INK}"/>
    <circle cx="486" cy="240" r="6" fill="{INK}"/>
    <path d="M372,208 L450,234 L528,208" fill="none" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>
  </g>
</svg>"""

SVGS["ares_jaw"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" viewBox="0 0 240 190">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M44,16 L196,16 L182,84 L120,168 L58,84 Z" fill="#cf5222" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M64,18 L176,18 L164,72 L120,136 L76,72 Z" fill="#ebb24c"/>
    <path d="M78,16 L162,16 L154,32 L86,32 Z" fill="#52352c"/>
  </g>
</svg>"""

SVGS["spear"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
  {DEFS}
  <g filter="url(#pap)">
    <rect x="120" y="37" width="400" height="15" fill="#634632" stroke="{INK}" stroke-width="4.5"/>
    <polygon points="10,45 138,18 114,45 138,72" fill="#e6dccd" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M128,45 L182,78 L158,52 L198,66 L146,45 Z" fill="#b82c26" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>
  </g>
</svg>"""

SVGS["chain_whip"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="540" height="120" viewBox="0 0 540 120">
  {DEFS}
  <g filter="url(#pap)">
    <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#ff8829" stroke-width="18" stroke-dasharray="26 14" stroke-linecap="round" filter="url(#gf)" opacity="0.72"/>
    <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="{INK}" stroke-width="13" stroke-dasharray="26 14" stroke-linecap="round"/>
    <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#998b7d" stroke-width="5.5" stroke-dasharray="26 14" stroke-linecap="round"/>
  </g>
</svg>"""

# 1. Rasterize all exact Card #10 parts
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    for name, svg in SVGS.items():
        w = int(re.search(r'width="(\d+)"', svg).group(1))
        h = int(re.search(r'height="(\d+)"', svg).group(1))
        page.set_viewport_size({"width": w, "height": h})
        page.set_content(f"<!doctype html><html><body style='margin:0;padding:0;background:transparent;width:{w}px;height:{h}px;overflow:hidden'>{svg}</body></html>")
        page.wait_for_timeout(45)
        page.screenshot(path=str(PARTS_DIR / f"{name}.png"), omit_background=True, clip={"x": 0, "y": 0, "width": w, "height": h})
    browser.close()
print("Rendered exact Card #10 parts:", len(SVGS))

# 2. Composite & animate!
import sys
sys.path.insert(0, str(ROOT))
import animate_style2_variants as eng

P = {}
for k in ["bg_battle", "bg_ares", "kratos_eye_cu_1", "kratos_eye_cu_2"]:
    P[k] = eng.load_rgb(PARTS_DIR / f"{k}.png")
for k in ["kratos_kneel_34", "kratos_ots", "ares_body", "ares_jaw", "spear", "chain_whip",
          "kratos_torso", "kratos_head_grim", "kratos_head_grit", "kratos_head_roar",
          "kratos_arm_L", "kratos_arm_R", "kratos_arm_L_blade", "kratos_arm_R_blade"]:
    P[k] = eng.load_rgba(PARTS_DIR / f"{k}.png")

def draw_exact_hero(canvas, cx, cy, scale=1.0, expr="grit", breath_t=0.0, arm_L_ang=0.0, arm_R_ang=0.0, show_blades=False, pop=1.0):
    s = scale * pop
    s_x = s * (1.0 + 0.012 * math.sin(breath_t * 3.2))
    s_y = s * (1.0 - 0.012 * math.sin(breath_t * 3.2))
    bob = 4.0 * s * math.sin(breath_t * 3.2)
    # Compact Card #10 shoulder & neck attachment points
    shL_x, shL_y = cx - 92 * s_x, cy - 102 * s_y + bob
    shR_x, shR_y = cx + 92 * s_x, cy - 102 * s_y + bob
    armL = P["kratos_arm_L_blade"] if show_blades else P["kratos_arm_L"]
    armR = P["kratos_arm_R_blade"] if show_blades else P["kratos_arm_R"]
    # Pivot on 320x320 (viewBox 0 160 320 320): shoulder is at (142, 248) -> norm (0.444, 0.275) for L, (0.556, 0.275) for R
    eng.paste_part(canvas, armR, shR_x, shR_y, scale_x=s, angle_deg=arm_R_ang, pivot=(0.556, 0.275))
    eng.paste_part(canvas, armL, shL_x, shL_y, scale_x=s, angle_deg=arm_L_ang, pivot=(0.444, 0.275))
    eng.paste_part(canvas, P["kratos_torso"], cx, cy + bob, scale_x=s_x, scale_y=s_y, pivot=(0.5, 0.5))
    # Oversized Card #10 head perched right on torso!
    eng.paste_part(canvas, P[f"kratos_head_{expr}"], cx, cy - 134 * s_y + bob, scale_x=s * 1.04, scale_y=s * 1.04, pivot=(0.5, 0.85))
    return canvas

def render_exact_frame(t, total_dur):
    T1_END, T2_END, T3_END = 2.45, 4.15, 7.60
    CLAMP_T, ROAR_T = 8.55, 9.45

    if t < T1_END:
        u = t / T1_END
        frame = eng.crop_zoom(P["bg_battle"], scale=1.04 + 0.08 * u, cx=0.48 + 0.03 * u, cy=0.52)
        breath = 1.0 + 0.015 * math.sin(t * 4.2)
        trem = 2.5 * math.sin(t * 46) if t > 1.4 else 0.0
        eng.paste_part(frame, P["kratos_kneel_34"], 365 + trem, 445, scale_x=1.05 + 0.04 * u, scale_y=(1.05 + 0.04 * u) * breath)
        for st, sx_end, sy, sang in [(0.45, 795, 290, -10), (0.95, 745, 405, 2), (1.45, 810, 515, 12)]:
            if t >= st:
                p = eng.ease_out_back((t - st) / 0.24, s=1.35)
                eng.paste_part(frame, P["spear"], 1540 + (sx_end - 1540) * p, sy, scale_x=1.05, angle_deg=sang, pivot=(0.15, 0.5))
        frame = eng.draw_embers(frame, t, 0.55)
        if t < 0.25:
            frame = (frame.astype(np.float32) * (t / 0.25)).astype(np.uint8)

    elif t < T2_END:
        lt = t - T1_END
        u = lt / (T2_END - T1_END)
        intense = lt >= 0.72
        img_cu = P["kratos_eye_cu_2"] if intense else P["kratos_eye_cu_1"]
        shx = 7.0 * max(0.0, 1.0 - (lt - 0.72) / 0.30) * math.sin(lt * 95) if intense else 0.0
        shy = 5.0 * max(0.0, 1.0 - (lt - 0.72) / 0.30) * math.cos(lt * 88) if intense else 0.0
        frame = eng.crop_zoom(img_cu, scale=1.02 + 0.14 * eng.ease_out_cubic(u), cx=0.50 + shx / W, cy=0.50 + shy / H)
        frame = eng.draw_embers(frame, t, 0.55)
        if intense and (lt - 0.72) < 0.06:
            frame = np.clip(frame.astype(np.float32) * 0.55 + 255.0 * 0.45, 0, 255).astype(np.uint8)

    elif t < T3_END:
        lt = t - T2_END
        u = lt / (T3_END - T2_END)
        rumble = 6.0 * max(0.0, 1.0 - lt / 1.1) * math.sin(lt * 55)
        frame = eng.crop_zoom(P["bg_ares"], scale=1.03 + 0.08 * u, cx=0.50, cy=0.50 + rumble / H)
        rise = eng.ease_out_cubic(lt / 1.0)
        ares_s = 0.96 + 0.06 * u
        ares_x, ares_y = 890, 700 - rise * 285 + 6 * math.sin(t * 2.1)
        eng.paste_part(frame, P["ares_body"], ares_x, ares_y, scale_x=ares_s, pivot=(0.5, 0.5))
        jaw_drop = 24.0 * abs(math.sin((lt - 1.1) * 9.5)) + 5.0 if 1.1 <= lt <= 3.1 else 0.0
        eng.paste_part(frame, P["ares_jaw"], ares_x, ares_y - 124 * ares_s + jaw_drop, scale_x=ares_s, pivot=(0.5, 0.10))
        eng.paste_part(frame, P["kratos_ots"], 175 - 24 * u, 545 + 10 * u, scale_x=0.95 + 0.08 * u, pivot=(0.45, 0.55))
        frame = eng.draw_embers(frame, t, 0.75)
        ta = eng.clamp((lt - 0.80) / 0.35) * eng.clamp((T3_END - 0.20 - t) / 0.25)
        frame = eng.draw_title(frame, "ARES", "GOD OF WAR", ta, x=64, y=95, align="left")

    else:
        lt = t - T3_END
        dt_clamp, dt_roar = t - CLAMP_T, t - ROAR_T
        shx, shy = 0.0, 0.0
        if 0.0 <= dt_clamp < 0.32:
            dec = 1.0 - dt_clamp / 0.32
            shx, shy = 12 * dec * math.sin(dt_clamp * 90), 9 * dec * math.cos(dt_clamp * 82)
        elif 0.06 <= dt_roar < 0.45:
            dec = 1.0 - (dt_roar - 0.06) / 0.39
            shx, shy = 18 * dec * math.sin(dt_roar * 95), 14 * dec * math.cos(dt_roar * 86)

        frame = eng.crop_zoom(P["bg_battle"], scale=1.12 + 0.12 * eng.ease_out_cubic(lt / 3.5), cx=0.50 + shx / W, cy=0.50 + shy / H)
        frame = (frame.astype(np.float32) * 0.78).astype(np.uint8)

        if t < CLAMP_T:
            expr, armL, armR, blades, pop = "grit", 8.0, -8.0, False, 1.0
        elif t < ROAR_T:
            p = eng.ease_out_cubic(dt_clamp / 0.25)
            expr, armL, armR, blades = "grit", 8.0 - 20.0 * p, -8.0 + 20.0 * p, False
            pop = 1.0 + 0.06 * math.exp(-dt_clamp * 14.0)
        else:
            p = eng.ease_out_back(dt_roar / 0.28, s=1.35)
            expr, armL, armR, blades = "roar", -12.0 + 82.0 * p, 12.0 - 82.0 * p, True
            pop = 1.0 + 0.08 * math.exp(-dt_roar * 12.0)

        draw_exact_hero(frame, W * 0.5 + shx, 475 + shy, scale=1.22 + 0.08 * eng.ease_out_cubic(lt / 3.5),
                        expr=expr, breath_t=t, arm_L_ang=armL, arm_R_ang=armR, show_blades=blades, pop=pop)

        if t >= 8.15:
            cp = eng.ease_out_cubic((t - 8.15) / 0.38)
            cy_c = 470 if t < ROAR_T else 390
            lx = -260 + (440 - (-260)) * cp
            rx = 1540 + (840 - 1540) * cp
            eng.paste_part(frame, P["chain_whip"], lx, cy_c + shy, scale_x=0.92, angle_deg=10, pivot=(0.95, 0.5))
            eng.paste_part(frame, P["chain_whip"], rx, cy_c + shy, scale_x=0.92, angle_deg=-10, pivot=(0.05, 0.5), flip_x=True)

        frame = eng.draw_embers(frame, t, 0.85)
        frame = eng.draw_sparks(frame, dt_roar)
        if 0.0 <= dt_roar < 0.068:
            frame = np.clip(frame.astype(np.float32) * 0.38 + 255.0 * 0.62, 0, 255).astype(np.uint8)
        elif 0.0 <= dt_clamp < 0.05:
            frame = np.clip(frame.astype(np.float32) * 0.65 + 255.0 * 0.35, 0, 255).astype(np.uint8)
        ta = eng.clamp((dt_roar - 0.12) / 0.28) * eng.clamp((total_dur - 0.45 - t) / 0.40)
        frame = eng.draw_title(frame, "BLADES OF CHAOS", "", ta, y=H - 125, align="center")
        if t > total_dur - 0.55:
            frame = (frame.astype(np.float32) * eng.clamp((total_dur - t) / 0.55)).astype(np.uint8)
    return frame

with open(ROOT / "audio/timings.json") as f:
    total_dur = json.load(f)["total_dur"]

# Proof 2x2 sheet
f4 = [cv2.resize(render_exact_frame(ts, total_dur), (640, 360)) for ts in [1.8, 3.4, 6.0, 10.0]]
proof = np.vstack([np.hstack([f4[0], f4[1]]), np.hstack([f4[2], f4[3]])])
Image.fromarray(proof).save(OUT / "handmade_exact_proof.jpg", quality=93)

# Render crisp MP4 (clean matte paper look, ZERO heavy snow-grain!)
out_mp4 = OUT / "handmade_exact_kratos.mp4"
cmd = [
    "ffmpeg", "-y",
    "-f", "rawvideo", "-vcodec", "rawvideo",
    "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
    "-i", "-", "-i", str(ROOT / "audio/mix.wav"),
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-shortest", str(out_mp4)
]
proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
for fi in range(int(round(total_dur * FPS))):
    proc.stdin.write(render_exact_frame(fi / FPS, total_dur).tobytes())
proc.stdin.close()
ret = proc.wait()
print(f"Rendered exact Card #10 MP4 -> {out_mp4} (exit={ret})")

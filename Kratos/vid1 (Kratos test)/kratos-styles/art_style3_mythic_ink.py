#!/usr/bin/env python3
"""
STYLE 3: Greek Mythic Ink & Gold (Red-Figure Vase / Darkest Dungeon inspired)
- Warm terracotta, aged parchment, obsidian black, and tarnished gold palette
- Pitch-black ink silhouette characters with bold crimson tattoos, gold armor trim,
  ash-ivory rim highlights, and blazing amber/gold eyes
- Subtle Greek meander motifs & stark chiaroscuro contrast
"""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles/style3")
OUT.mkdir(parents=True, exist_ok=True)

DEFS = """
<defs>
  <filter id="glow-gold" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="8" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <linearGradient id="vaseSky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#2b120e"/>
    <stop offset="45%" stop-color="#8a331d"/>
    <stop offset="85%" stop-color="#d47235"/>
    <stop offset="100%" stop-color="#e8b068"/>
  </linearGradient>
  <linearGradient id="vaseAres" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#1a0605"/>
    <stop offset="50%" stop-color="#7a1812"/>
    <stop offset="100%" stop-color="#d96a26"/>
  </linearGradient>
</defs>
"""

PARTS = {}

# --- BG 1: Greek Terracotta & Obsidian Battlefield ---
PARTS["bg_battle"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#vaseSky)"/>
  <!-- Giant mythological terracotta sun/moon halo behind ruins -->
  <circle cx="720" cy="430" r="290" fill="#f2c47c" opacity="0.28"/>
  <circle cx="720" cy="430" r="286" fill="none" stroke="#f2c47c" stroke-width="3" opacity="0.45"/>
  <!-- Stylized Greek meander border bands at top & bottom -->
  <rect x="0" y="0" width="1440" height="22" fill="#0d0707"/>
  <line x1="0" y1="26" x2="1440" y2="26" stroke="#d99f45" stroke-width="2.5" opacity="0.7"/>
  <!-- Obsidian jagged mountains & ruined Doric columns -->
  <path d="M-20,565 L200,425 L390,485 L610,365 L830,480 L1080,385 L1290,470 L1460,420 L1460,810 L-20,810 Z" fill="#1c0b09"/>
  <g fill="#0c0606" stroke="#d99f45" stroke-width="2" stroke-opacity="0.5">
    <polygon points="110,630 125,245 178,265 190,630"/>
    <polygon points="245,620 260,365 308,350 315,620"/>
    <polygon points="1180,625 1195,225 1248,225 1260,625"/>
  </g>
  <path d="M-20,685 L320,655 L740,695 L1120,660 L1460,685 L1460,810 L-20,810 Z" fill="#0a0505"/>
</svg>
"""

PARTS["bg_ares"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#vaseAres)"/>
  <!-- Mythic concentric gold war-halo behind Ares -->
  <circle cx="960" cy="370" r="300" fill="#f5a73d" opacity="0.22"/>
  <circle cx="960" cy="370" r="295" fill="none" stroke="#f0b654" stroke-width="4" stroke-dasharray="16 12" opacity="0.65"/>
  <rect x="0" y="0" width="1440" height="22" fill="#0a0404"/>
  <line x1="0" y1="26" x2="1440" y2="26" stroke="#d99f45" stroke-width="2.5" opacity="0.7"/>
  <path d="M-20,670 L240,575 L510,650 L820,590 L1140,665 L1460,605 L1460,810 L-20,810 Z" fill="#0a0404"/>
</svg>
"""

# --- ARES (Obsidian Ink Silhouette + Blazing Gold Armor Trim & Fire) ---
PARTS["ares_body"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="820" viewBox="0 0 900 820">
  {DEFS}
  <!-- Stylized gold-crimson flame crown -->
  <path d="M305,275 C240,155 315,75 378,118 C395,42 465,18 485,98 C535,38 608,75 582,162 C645,132 658,225 582,292 Z"
        fill="#e6581c" filter="url(#glow-gold)"/>
  <path d="M348,255 C318,175 375,118 422,142 C442,88 492,86 500,144 C542,114 580,164 542,255 Z" fill="#ffd666"/>
  <!-- Colossal pitch-black ink body with fine gold Greek engraving -->
  <path d="M130,820 L190,455 C235,380 325,340 450,340 C575,340 665,380 710,455 L770,820 Z"
        fill="#0b0505" stroke="#e6a947" stroke-width="4"/>
  <!-- Gold engraved chest motif -->
  <polygon points="340,442 450,488 560,442 532,615 450,655 368,615" fill="none" stroke="#e6a947" stroke-width="4.5"/>
  <polygon points="375,470 450,502 525,470 505,575 450,602 395,575" fill="#1f0a09" stroke="#e6a947" stroke-width="2.5"/>
  <!-- Head upper -->
  <path d="M364,215 C370,148 410,126 450,126 C490,126 530,148 536,215 L528,295 L372,295 Z"
        fill="#0b0505" stroke="#e6a947" stroke-width="3.5"/>
  <!-- Blazing molten gold eyes -->
  <polygon points="390,232 436,248 428,264 390,250" fill="#ffe885" filter="url(#glow-gold)"/>
  <polygon points="510,232 464,248 472,264 510,250" fill="#ffe885" filter="url(#glow-gold)"/>
</svg>
"""

PARTS["ares_jaw"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" viewBox="0 0 240 190">
  {DEFS}
  <path d="M46,20 L194,20 L180,86 L120,168 L60,86 Z" fill="#e6581c" filter="url(#glow-gold)"/>
  <path d="M68,22 L172,22 L160,72 L120,132 L80,72 Z" fill="#ffd666"/>
  <polygon points="78,22 162,22 150,52 120,64 90,52" fill="#0b0505"/>
</svg>
"""

# --- KRATOS TORSO (Obsidian Silhouette + Bold Crimson Tattoo + Gold Trim!) ---
PARTS["kratos_torso"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="520" viewBox="0 0 460 520">
  {DEFS}
  <!-- Tattered ink-black waist sash with crimson & gold trim -->
  <path d="M135,305 L96,502 L184,482 L235,512 L318,486 L368,500 L330,305 Z"
        fill="#140707" stroke="#d99f45" stroke-width="3.5"/>
  <path d="M135,305 L112,488 L154,482 L168,315 Z" fill="#991818"/>
  <!-- Pitch-black ink silhouette torso with ash-ivory rim light -->
  <path d="M74,98 C108,52 170,38 230,38 C290,38 352,52 386,98 C396,142 365,198 342,248 L330,318 L138,318 L126,248 C103,198 64,142 74,98 Z"
        fill="#0d0708"/>
  <!-- Crisp ash-white sculpted pectoral/shoulder highlight (Red-Figure engraving!) -->
  <path d="M142,46 C108,56 84,78 74,98 C66,128 80,166 100,202" fill="none" stroke="#f0e4d0" stroke-width="5" stroke-linecap="round"/>
  <path d="M124,155 Q172,172 220,155 M242,155 Q290,172 338,155" fill="none" stroke="#f0e4d0" stroke-width="3" opacity="0.55"/>
  <!-- BOLD CRIMSON TATTOO POPPING OFF OBSIDIAN SILHOUETTE -->
  <path d="M86,86 C114,60 150,48 178,44 L212,114 C182,148 168,188 194,258 L178,314 L142,314 L128,238 C110,185 80,138 86,86 Z"
        fill="#d62020"/>
  <!-- Tarnished gold Spartan belt -->
  <path d="M132,294 L336,294 L342,340 L126,340 Z" fill="#2b0c0c" stroke="#e6a947" stroke-width="4"/>
  <polygon points="196,292 272,292 280,342 188,342" fill="#e6a947"/>
  <polygon points="212,306 256,306 260,328 208,328" fill="#0d0708"/>
</svg>
"""

def make_head_s3(expr):
    if expr == "grim":
        eyes = '''
          <polygon points="78,118 108,125 104,134 80,129" fill="#ffe680" filter="url(#glow-gold)"/>
          <polygon points="158,118 128,125 132,134 156,129" fill="#ffe680" filter="url(#glow-gold)"/>
        '''
        mouth = '<path d="M98,166 Q118,160 138,166" fill="none" stroke="#f0e4d0" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>'
    elif expr == "grit":
        eyes = '''
          <polygon points="76,120 108,130 104,137 78,130" fill="#ffbe42" filter="url(#glow-gold)"/>
          <polygon points="160,120 128,130 132,137 158,130" fill="#ffbe42" filter="url(#glow-gold)"/>
        '''
        mouth = '''
          <path d="M90,159 Q118,153 146,159 L142,175 Q118,179 94,175 Z" fill="#f0e4d0"/>
          <line x1="92" y1="167" x2="144" y2="167" stroke="#0d0708" stroke-width="3"/>
          <line x1="108" y1="156" x2="108" y2="176" stroke="#0d0708" stroke-width="2.5"/>
          <line x1="128" y1="156" x2="128" y2="176" stroke="#0d0708" stroke-width="2.5"/>
        '''
    else:  # roar!
        eyes = '''
          <polygon points="72,114 110,128 104,140 76,130" fill="#fff2a6" filter="url(#glow-gold)"/>
          <polygon points="164,114 126,128 132,140 160,130" fill="#fff2a6" filter="url(#glow-gold)"/>
        '''
        mouth = '''
          <path d="M84,150 Q118,140 152,150 L146,198 Q118,208 90,198 Z" fill="#8f1414" stroke="#f0e4d0" stroke-width="3"/>
          <path d="M90,152 Q118,146 146,152 L143,163 Q118,158 93,163 Z" fill="#f0e4d0"/>
          <path d="M94,186 Q118,192 142,186 L144,195 Q118,202 92,195 Z" fill="#f0e4d0"/>
        '''
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="236" height="260" viewBox="0 0 236 260">
  {DEFS}
  <path d="M82,195 L154,195 L164,248 L72,248 Z" fill="#0d0708"/>
  <path d="M62,92 C62,42 86,22 118,22 C150,22 174,42 174,92 L166,162 C154,186 138,202 118,206 C98,202 82,186 70,162 Z"
        fill="#0d0708"/>
  <!-- Ash-ivory rim highlight on cranium/jaw -->
  <path d="M96,26 C72,38 62,62 62,92 L70,162 C80,184 96,198 114,204" fill="none" stroke="#f0e4d0" stroke-width="4.5" stroke-linecap="round"/>
  <!-- Bold crimson eye stripe -->
  <path d="M74,42 C84,30 96,25 104,24 L108,154 L86,174 L74,116 Z" fill="#d62020"/>
  <!-- Beard silhouette -->
  <path d="M90,174 L118,184 L146,174 L138,214 L118,228 L98,214 Z" fill="#0d0708" stroke="#d99f45" stroke-width="2" stroke-opacity="0.6"/>
  {eyes}
  {mouth}
</svg>
"""

PARTS["kratos_head_grim"] = make_head_s3("grim")
PARTS["kratos_head_grit"] = make_head_s3("grit")
PARTS["kratos_head_roar"] = make_head_s3("roar")

PARTS["kratos_arm_L"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
  {DEFS}
  <path d="M175,38 C142,25 102,42 88,88 L62,188 L112,202 L148,118 C172,102 188,68 175,38 Z" fill="#0d0708"/>
  <path d="M95,78 L142,105 L128,142 L82,115 Z" fill="#d62020"/>
  <path d="M142,32 C112,38 92,62 84,96 L56,195" fill="none" stroke="#f0e4d0" stroke-width="4" stroke-linecap="round"/>
  <!-- Glowing seared gold-ember chains -->
  <g fill="#261412" stroke="#e6a947" stroke-width="3.5">
    <rect x="52" y="182" width="60" height="14" rx="4" transform="rotate(14 82 189)"/>
    <rect x="48" y="204" width="60" height="14" rx="4" transform="rotate(14 78 211)"/>
    <rect x="44" y="226" width="58" height="14" rx="4" transform="rotate(14 73 233)"/>
  </g>
  <path d="M46,236 L100,250 L90,286 L44,274 Z" fill="#0d0708" stroke="#f0e4d0" stroke-width="3"/>
</svg>
"""

PARTS["kratos_arm_R"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
  {DEFS}
  <path d="M65,38 C98,25 138,42 152,88 L178,188 L128,202 L92,118 C68,102 52,68 65,38 Z" fill="#0d0708"/>
  <g fill="#261412" stroke="#e6a947" stroke-width="3.5">
    <rect x="128" y="182" width="60" height="14" rx="4" transform="rotate(-14 158 189)"/>
    <rect x="132" y="204" width="60" height="14" rx="4" transform="rotate(-14 162 211)"/>
    <rect x="138" y="226" width="58" height="14" rx="4" transform="rotate(-14 167 233)"/>
  </g>
  <path d="M194,236 L140,250 L150,286 L196,274 Z" fill="#0d0708" stroke="#d99f45" stroke-width="2.5"/>
</svg>
"""

PARTS["blade_glow"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">
  {DEFS}
  <path d="M22,82 L75,68 L195,38 C242,32 282,52 302,88 C264,98 228,108 182,118 L142,96 L82,108 Z"
        fill="#0d0708" stroke="#e6a947" stroke-width="4"/>
  <path d="M195,38 C242,32 282,52 302,88 C264,98 228,108 182,118" fill="none" stroke="#ff9924" stroke-width="10" stroke-linecap="round" filter="url(#glow-gold)"/>
  <path d="M135,76 L195,62 L235,76" fill="none" stroke="#ffe680" stroke-width="4" filter="url(#glow-gold)"/>
</svg>
"""

PARTS["spear"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
  <rect x="120" y="38" width="400" height="14" fill="#0c0606"/>
  <polygon points="10,45 135,20 112,45 135,70" fill="#0c0606" stroke="#e6a947" stroke-width="3.5"/>
  <path d="M128,45 L178,76 L156,52 L196,65 L146,45 Z" fill="#c92020"/>
</svg>
"""

PARTS["chain_whip"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="540" height="120" viewBox="0 0 540 120">
  {DEFS}
  <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#ff9424" stroke-width="18" stroke-dasharray="26 14" stroke-linecap="round" filter="url(#glow-gold)" opacity="0.85"/>
  <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#0c0606" stroke-width="10" stroke-dasharray="26 14" stroke-linecap="round"/>
</svg>
"""

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    for name, svg in PARTS.items():
        w = int(re.search(r'width="(\d+)"', svg).group(1))
        h = int(re.search(r'height="(\d+)"', svg).group(1))
        page.set_viewport_size({"width": w, "height": h})
        page.set_content(f"<!doctype html><html><body style='margin:0;padding:0;background:transparent;width:{w}px;height:{h}px;overflow:hidden'>{svg}</body></html>")
        page.screenshot(path=str(OUT / f"{name}.png"), omit_background=True, clip={"x": 0, "y": 0, "width": w, "height": h})
    browser.close()
print("Style 3 parts rendered:", len(PARTS))

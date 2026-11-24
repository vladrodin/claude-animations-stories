#!/usr/bin/env python3
"""
STYLE 2: Clean Bold 2D Cartoon (Avatar / Castle Crashers-proportioned, NOT chibi)
- Crisp thick dark ink outlines (#120d14, 5-7px) with vibrant 2-tone cel shading
- Super expressive eyes with pupils, dynamic arched brows, bold comic mouth shapes
- Soft atmospheric cartoon-painted backgrounds so characters pop cleanly
"""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles/style2")
OUT.mkdir(parents=True, exist_ok=True)

DEFS = """
<defs>
  <filter id="glow-fire" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="7" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="bg-blur" x="-5%" y="-5%" width="110%" height="110%">
    <feGaussianBlur stdDeviation="4"/>
  </filter>
  <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#1b2642"/>
    <stop offset="55%" stop-color="#5c3147"/>
    <stop offset="88%" stop-color="#cc5a38"/>
    <stop offset="100%" stop-color="#f2a24b"/>
  </linearGradient>
  <linearGradient id="skyAres2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#210c17"/>
    <stop offset="50%" stop-color="#871c22"/>
    <stop offset="100%" stop-color="#f07829"/>
  </linearGradient>
</defs>
"""

PARTS = {}

# --- BG 1: Softly blurred cartoon-painted Greek battlefield ---
PARTS["bg_battle"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#sky2)"/>
  <g filter="url(#bg-blur)">
    <!-- Soft cartoon cloud puffs -->
    <path d="M-20,165 Q140,95 280,150 Q440,85 630,145 Q840,75 1040,145 Q1240,90 1460,145 L1460,0 L-20,0 Z" fill="#182038" opacity="0.85"/>
    <ellipse cx="420" cy="495" rx="220" ry="90" fill="#f7963e" opacity="0.32"/>
    <!-- Distant hills & temple -->
    <path d="M-20,565 Q240,420 520,490 Q860,395 1180,485 Q1340,440 1460,470 L1460,810 L-20,810 Z" fill="#3b2236"/>
    <!-- Broken columns with warm rim -->
    <g stroke="#1b1020" stroke-width="4">
      <rect x="115" y="295" width="66" height="330" rx="6" fill="#4f2d3e"/>
      <rect x="245" y="395" width="58" height="230" rx="6" fill="#462636"/>
      <rect x="1185" y="265" width="72" height="350" rx="6" fill="#402333"/>
    </g>
    <path d="M-20,650 Q380,605 780,645 Q1140,605 1460,640 L1460,810 L-20,810 Z" fill="#291724"/>
  </g>
</svg>
"""

PARTS["bg_ares"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#skyAres2)"/>
  <g filter="url(#bg-blur)">
    <circle cx="960" cy="390" r="320" fill="#ffbe42" opacity="0.32"/>
    <path d="M-20,175 Q280,115 580,175 Q920,95 1240,165 L1460,145 L1460,0 L-20,0 Z" fill="#1c0913" opacity="0.88"/>
    <path d="M-20,665 L220,580 L470,645 L740,590 L1030,655 L1310,595 L1460,640 L1460,810 L-20,810 Z" fill="#210b15"/>
  </g>
</svg>
"""

# --- ARES (Clean Bold 2D Cartoon with thick ink outlines & 2-tone cel!) ---
PARTS["ares_body"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="820" viewBox="0 0 900 820">
  {DEFS}
  <!-- Cartoon flame mane -->
  <path d="M300,275 C235,165 305,70 375,115 C395,40 465,18 485,100 C535,38 610,75 585,165 C650,135 660,235 585,295 Z"
        fill="#ff681c" stroke="#14090e" stroke-width="9" stroke-linejoin="round"/>
  <path d="M348,255 C315,175 375,115 422,140 C442,88 492,85 500,145 C542,112 582,165 542,255 Z" fill="#ffd24c"/>
  <!-- Massive cartoon bronze armor torso -->
  <path d="M130,820 L190,455 C235,380 325,340 450,340 C575,340 665,380 710,455 L770,820 Z"
        fill="#3b1d24" stroke="#14090e" stroke-width="10" stroke-linejoin="round"/>
  <!-- 2-tone cartoon bronze pauldrons -->
  <path d="M185,465 C220,385 300,348 368,345 L335,470 L195,505 Z" fill="#b85928" stroke="#14090e" stroke-width="8" stroke-linejoin="round"/>
  <path d="M202,445 C232,395 288,365 348,358 L335,392 L212,462 Z" fill="#f5a842"/>
  <path d="M715,465 C680,385 600,348 532,345 L565,470 L705,505 Z" fill="#8f3f1d" stroke="#14090e" stroke-width="8" stroke-linejoin="round"/>
  <!-- Chest plate -->
  <polygon points="340,440 450,485 560,440 532,615 450,655 368,615" fill="#5e2a28" stroke="#14090e" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="365,460 450,496 535,460 520,485 450,518 380,485" fill="#f09c3a"/>
  <!-- Head upper -->
  <path d="M362,215 C368,148 408,125 450,125 C492,125 532,148 538,215 L530,295 L370,295 Z"
        fill="#472126" stroke="#14090e" stroke-width="9" stroke-linejoin="round"/>
  <!-- Bold comic eyes -->
  <polygon points="388,228 438,246 430,264 388,250" fill="#fff29e" stroke="#14090e" stroke-width="5" filter="url(#glow-fire)"/>
  <polygon points="512,228 462,246 470,264 512,250" fill="#fff29e" stroke="#14090e" stroke-width="5" filter="url(#glow-fire)"/>
  <!-- Heavy furrowed brow -->
  <path d="M372,212 L450,238 L528,212" fill="none" stroke="#14090e" stroke-width="11" stroke-linecap="round"/>
</svg>
"""

PARTS["ares_jaw"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" viewBox="0 0 240 190">
  {DEFS}
  <path d="M44,20 L196,20 L182,86 L120,168 L58,86 Z" fill="#f5641b" stroke="#14090e" stroke-width="8" stroke-linejoin="round"/>
  <path d="M64,22 L176,22 L164,74 L120,136 L76,74 Z" fill="#ffc947"/>
  <path d="M74,22 L166,22 L154,54 L120,66 L86,54 Z" fill="#2b0c12" stroke="#14090e" stroke-width="6"/>
  <path d="M84,26 L156,26 L152,38 L88,38 Z" fill="#fff2d6"/>
</svg>
"""

# --- KRATOS TORSO (Clean Bold 2D Cartoon — crisp outlines, 2-tone cel!) ---
PARTS["kratos_torso"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="520" viewBox="0 0 460 520">
  {DEFS}
  <!-- Waist cloth -->
  <path d="M135,305 L96,500 L184,480 L235,510 L318,484 L368,498 L330,305 Z"
        fill="#b82328" stroke="#140d14" stroke-width="8" stroke-linejoin="round"/>
  <path d="M240,315 L268,500 L318,484 L368,498 L330,305 Z" fill="#7d151b"/>
  <!-- Heroic cartoon torso (clean dark ink outline + flat 2-tone shading) -->
  <path d="M74,98 C108,52 170,38 230,38 C290,38 352,52 386,98 C396,142 365,198 342,248 L330,318 L138,318 L126,248 C103,198 64,142 74,98 Z"
        fill="#ebe4dc" stroke="#140d14" stroke-width="8" stroke-linejoin="round"/>
  <!-- 2-tone cel shadow on right side -->
  <path d="M242,42 C298,44 350,58 382,100 C390,142 360,196 338,246 L326,314 L236,314 L248,195 Z" fill="#bfb5ad"/>
  <!-- Crimson tattoo -->
  <path d="M86,86 C114,60 150,48 178,44 L212,114 C182,148 168,188 194,258 L178,314 L142,314 L128,238 C110,185 80,138 86,86 Z"
        fill="#d6242a" stroke="#140d14" stroke-width="5" stroke-linejoin="round"/>
  <!-- Clean cartoon pec & ab lines -->
  <path d="M122,155 Q172,174 222,155 M242,155 Q292,174 342,155 M232,142 L232,272" fill="none" stroke="#140d14" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M174,218 L274,258" stroke="#a63238" stroke-width="6" stroke-linecap="round"/>
  <!-- Spartan belt -->
  <path d="M132,294 L336,294 L342,340 L126,340 Z" fill="#6b1a1c" stroke="#140d14" stroke-width="7" stroke-linejoin="round"/>
  <polygon points="196,292 272,292 280,342 188,342" fill="#e6a93e" stroke="#140d14" stroke-width="7" stroke-linejoin="round"/>
</svg>
"""

def make_head_s2(expr):
    if expr == "grim":
        brows = '<path d="M68,104 L112,118 M168,104 L124,118" stroke="#140d14" stroke-width="9" stroke-linecap="round"/>'
        eyes = '''
          <path d="M74,116 L108,124 L106,138 L76,134 Z" fill="#ffffff" stroke="#140d14" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M162,116 L128,124 L130,138 L160,134 Z" fill="#ffffff" stroke="#140d14" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="94" cy="127" r="5" fill="#140d14"/>
          <circle cx="142" cy="127" r="5" fill="#140d14"/>
        '''
        mouth = '<path d="M96,166 Q118,158 140,166" fill="none" stroke="#140d14" stroke-width="6" stroke-linecap="round"/>'
    elif expr == "grit":
        brows = '<path d="M66,96 L112,122 M170,96 L124,122" stroke="#140d14" stroke-width="10" stroke-linecap="round"/>'
        eyes = '''
          <path d="M74,118 L108,128 L105,140 L76,135 Z" fill="#ffffff" stroke="#140d14" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M162,118 L128,128 L131,140 L160,135 Z" fill="#ffffff" stroke="#140d14" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="96" cy="129" r="4" fill="#140d14"/>
          <circle cx="140" cy="129" r="4" fill="#140d14"/>
          <!-- Comic sweat drop on temple -->
          <path d="M162,76 Q172,92 162,98 Q152,92 162,76 Z" fill="#7fd4ff" stroke="#140d14" stroke-width="3.5"/>
        '''
        mouth = '''
          <path d="M88,158 Q118,151 148,158 L144,177 Q118,182 92,177 Z" fill="#ffffff" stroke="#140d14" stroke-width="5" stroke-linejoin="round"/>
          <line x1="90" y1="167" x2="146" y2="167" stroke="#140d14" stroke-width="3.5"/>
          <line x1="106" y1="156" x2="106" y2="178" stroke="#140d14" stroke-width="3"/>
          <line x1="118" y1="155" x2="118" y2="179" stroke="#140d14" stroke-width="3"/>
          <line x1="130" y1="156" x2="130" y2="178" stroke="#140d14" stroke-width="3"/>
        '''
    else:  # roar!
        brows = '<path d="M62,90 L112,122 M174,90 L124,122" stroke="#140d14" stroke-width="11" stroke-linecap="round"/>'
        eyes = '''
          <path d="M72,114 L108,126 L104,140 L74,134 Z" fill="#fff29c" stroke="#140d14" stroke-width="5" stroke-linejoin="round" filter="url(#glow-fire)"/>
          <path d="M164,114 L128,126 L132,140 L162,134 Z" fill="#fff29c" stroke="#140d14" stroke-width="5" stroke-linejoin="round" filter="url(#glow-fire)"/>
        '''
        mouth = '''
          <path d="M82,150 Q118,138 154,150 L146,198 Q118,210 90,198 Z" fill="#470f18" stroke="#140d14" stroke-width="6" stroke-linejoin="round"/>
          <path d="M88,152 Q118,144 148,152 L145,164 Q118,158 91,164 Z" fill="#ffffff" stroke="#140d14" stroke-width="3.5"/>
          <path d="M92,186 Q118,194 144,186 L146,196 Q118,205 90,196 Z" fill="#ffffff" stroke="#140d14" stroke-width="3.5"/>
        '''
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="236" height="260" viewBox="0 0 236 260">
  {DEFS}
  <path d="M82,195 L154,195 L164,248 L72,248 Z" fill="#c7bdb5" stroke="#140d14" stroke-width="7"/>
  <!-- Stylized heroic cartoon head (NOT a round chibi circle!) -->
  <path d="M60,92 C60,40 86,20 118,20 C150,20 176,40 176,92 L166,164 C154,190 138,205 118,208 C98,205 82,190 70,164 Z"
        fill="#ebe4dc" stroke="#140d14" stroke-width="8" stroke-linejoin="round"/>
  <!-- 2-tone cel cheek shadow -->
  <path d="M132,26 C158,34 172,56 172,92 L163,162 C152,186 138,200 120,204 L132,120 Z" fill="#bfb5ad"/>
  <!-- Crimson tattoo -->
  <path d="M74,42 C84,30 96,25 104,24 L108,156 L86,174 L74,116 Z" fill="#d6242a"/>
  <!-- Eye scar -->
  <path d="M138,104 L152,146" stroke="#a63238" stroke-width="4.5" stroke-linecap="round"/>
  <!-- Ears -->
  <path d="M60,115 C46,115 46,148 64,150" fill="#ebe4dc" stroke="#140d14" stroke-width="6.5"/>
  <path d="M176,115 C190,115 190,148 172,150" fill="#bfb5ad" stroke="#140d14" stroke-width="6.5"/>
  <!-- Nose -->
  <path d="M118,122 L111,146 L124,148" fill="none" stroke="#140d14" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Goatee -->
  <path d="M88,174 L118,184 L148,174 L140,214 L118,230 L96,214 Z" fill="#21181f" stroke="#140d14" stroke-width="6" stroke-linejoin="round"/>
  {brows}
  {eyes}
  {mouth}
</svg>
"""

PARTS["kratos_head_grim"] = make_head_s2("grim")
PARTS["kratos_head_grit"] = make_head_s2("grit")
PARTS["kratos_head_roar"] = make_head_s2("roar")

PARTS["kratos_arm_L"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
  {DEFS}
  <path d="M175,38 C142,25 102,42 88,88 L62,188 L112,202 L148,118 C172,102 188,68 175,38 Z"
        fill="#ebe4dc" stroke="#140d14" stroke-width="7.5" stroke-linejoin="round"/>
  <path d="M95,78 L142,105 L128,142 L82,115 Z" fill="#d6242a" stroke="#140d14" stroke-width="4.5"/>
  <g stroke="#140d14" stroke-width="5.5">
    <rect x="50" y="180" width="64" height="16" rx="6" transform="rotate(14 82 188)" fill="#6e6873"/>
    <rect x="46" y="202" width="64" height="16" rx="6" transform="rotate(14 78 210)" fill="#59535e"/>
    <rect x="42" y="224" width="62" height="16" rx="6" transform="rotate(14 73 232)" fill="#6e6873"/>
  </g>
  <path d="M46,236 L100,250 L90,286 L44,274 Z" fill="#ebe4dc" stroke="#140d14" stroke-width="7" stroke-linejoin="round"/>
</svg>
"""

PARTS["kratos_arm_R"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
  {DEFS}
  <path d="M65,38 C98,25 138,42 152,88 L178,188 L128,202 L92,118 C68,102 52,68 65,38 Z"
        fill="#bfb5ad" stroke="#140d14" stroke-width="7.5" stroke-linejoin="round"/>
  <g stroke="#140d14" stroke-width="5.5">
    <rect x="126" y="180" width="64" height="16" rx="6" transform="rotate(-14 158 188)" fill="#59535e"/>
    <rect x="130" y="202" width="64" height="16" rx="6" transform="rotate(-14 162 210)" fill="#47424c"/>
    <rect x="136" y="224" width="62" height="16" rx="6" transform="rotate(-14 167 232)" fill="#59535e"/>
  </g>
  <path d="M194,236 L140,250 L150,286 L196,274 Z" fill="#bfb5ad" stroke="#140d14" stroke-width="7" stroke-linejoin="round"/>
</svg>
"""

PARTS["blade_glow"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">
  {DEFS}
  <path d="M22,82 L75,68 L195,38 C242,32 282,52 302,88 C264,98 228,108 182,118 L142,96 L82,108 Z"
        fill="#473c45" stroke="#140d14" stroke-width="7" stroke-linejoin="round"/>
  <path d="M195,38 C242,32 282,52 302,88 C264,98 228,108 182,118" fill="none" stroke="#ff9429" stroke-width="11" stroke-linecap="round" filter="url(#glow-fire)"/>
  <path d="M195,38 C242,32 282,52 302,88" fill="none" stroke="#fff29c" stroke-width="4.5" stroke-linecap="round"/>
</svg>
"""

PARTS["spear"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
  <rect x="120" y="37" width="400" height="16" fill="#633a28" stroke="#140d14" stroke-width="5"/>
  <polygon points="10,45 138,18 114,45 138,72" fill="#d4d2d9" stroke="#140d14" stroke-width="6" stroke-linejoin="round"/>
  <path d="M128,45 L182,78 L158,52 L198,66 L146,45 Z" fill="#cc2329" stroke="#140d14" stroke-width="4.5" stroke-linejoin="round"/>
</svg>
"""

PARTS["chain_whip"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="540" height="120" viewBox="0 0 540 120">
  {DEFS}
  <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#ff8224" stroke-width="20" stroke-dasharray="26 14" stroke-linecap="round" filter="url(#glow-fire)" opacity="0.8"/>
  <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#140d14" stroke-width="14" stroke-dasharray="26 14" stroke-linecap="round"/>
  <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#787280" stroke-width="6" stroke-dasharray="26 14" stroke-linecap="round"/>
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
print("Style 2 parts rendered:", len(PARTS))

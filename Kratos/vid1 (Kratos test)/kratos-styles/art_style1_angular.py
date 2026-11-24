#!/usr/bin/env python3
"""
STYLE 1: Sharp Angular Cel (Samurai Jack / Genndy Tartakovsky Primal inspired)
- LINELESS (zero black ink outlines — pure sculpted color & shadow shapes!)
- Warm burnt-ochre, crimson, ash-ivory, and deep bruised-indigo palette
- Articulated transparent parts: Kratos torso, head (3 expressions), left/right arms,
  Blades of Chaos, chains, barbarian spears, colossal Ares body + speaking jaw, layered BGs.
"""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles/style1")
OUT.mkdir(parents=True, exist_ok=True)

DEFS = """
<defs>
  <filter id="glow-fire" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="7" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="glow-big" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="16" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#191326"/>
    <stop offset="48%" stop-color="#471d2c"/>
    <stop offset="82%" stop-color="#a83b24"/>
    <stop offset="100%" stop-color="#e37e32"/>
  </linearGradient>
  <linearGradient id="skyAres" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#1c0812"/>
    <stop offset="45%" stop-color="#6e161d"/>
    <stop offset="85%" stop-color="#cf441f"/>
    <stop offset="100%" stop-color="#f79f3b"/>
  </linearGradient>
  <linearGradient id="skinLit" x1="0" y1="0" x2="1" y2="0.4">
    <stop offset="0%" stop-color="#f0e7db"/>
    <stop offset="65%" stop-color="#d4c7b8"/>
    <stop offset="100%" stop-color="#a39286"/>
  </linearGradient>
  <linearGradient id="skinShad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#7d6c68"/>
    <stop offset="100%" stop-color="#473a3d"/>
  </linearGradient>
  <linearGradient id="bladeHot" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fff4b8"/>
    <stop offset="35%" stop-color="#ff8c24"/>
    <stop offset="100%" stop-color="#b52612"/>
  </linearGradient>
</defs>
"""

PARTS = {}

# --- BG 1: Battlefield (Lineless Samurai Jack geometric ruins & clouds) ---
PARTS["bg_battle"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#sky1)"/>
  <!-- Stylized sweeping flat clouds -->
  <path d="M-20,130 C160,90 290,155 480,115 C670,75 820,145 1040,105 C1210,75 1350,115 1460,95 L1460,0 L-20,0 Z" fill="#130e1f"/>
  <path d="M-20,235 C190,195 360,250 560,210 C780,165 980,245 1220,200 C1340,180 1410,205 1460,190 L1460,115 C1280,145 1080,125 890,165 C650,210 380,145 -20,195 Z" fill="#2b162b" opacity="0.72"/>
  <!-- Far ochre-violet mountain range -->
  <path d="M-20,540 L170,405 L335,470 L535,345 L725,465 L915,380 L1145,480 L1320,365 L1460,445 L1460,810 L-20,810 Z" fill="#361826"/>
  <!-- Distant ruined Greek acropolis silhouette -->
  <g fill="#4f1e26">
    <rect x="492" y="318" width="90" height="36"/>
    <polygon points="484,320 537,294 590,320"/>
    <rect x="502" y="324" width="10" height="30" fill="#a83b24" opacity="0.5"/>
    <rect x="524" y="324" width="10" height="30" fill="#a83b24" opacity="0.5"/>
    <rect x="546" y="324" width="10" height="30" fill="#a83b24" opacity="0.5"/>
    <rect x="568" y="324" width="10" height="30" fill="#a83b24" opacity="0.5"/>
  </g>
  <!-- Midground broken Doric columns (lit amber right edge, deep purple-brown body) -->
  <g>
    <path d="M-20,610 C220,575 490,625 790,585 C1060,550 1280,595 1460,565 L1460,810 L-20,810 Z" fill="#21111c"/>
    <polygon points="95,605 112,265 162,285 174,605" fill="#2c1622"/>
    <polygon points="152,281 162,285 174,605 160,605" fill="#d9672b" opacity="0.75"/>
    <polygon points="220,600 236,385 282,368 290,600" fill="#26121e"/>
    <polygon points="274,371 282,368 290,600 279,600" fill="#cf5d25" opacity="0.65"/>
    <!-- Right broken temple architrave -->
    <polygon points="1170,590 1185,245 1235,245 1248,590" fill="#1e0f1a"/>
    <polygon points="1185,245 1196,245 1182,590 1170,590" fill="#e07430" opacity="0.7"/>
    <polygon points="1285,585 1298,320 1344,338 1354,585" fill="#190d16"/>
  </g>
  <!-- Foreground rocky ground -->
  <path d="M-20,695 L260,665 L560,705 L940,670 L1250,695 L1460,660 L1460,810 L-20,810 Z" fill="#120912"/>
</svg>
"""

# --- BG 2: Ares Sky (Lineless crimson storm) ---
PARTS["bg_ares"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
  {DEFS}
  <rect width="1440" height="810" fill="url(#skyAres)"/>
  <circle cx="960" cy="420" r="340" fill="#ff9e36" opacity="0.28" filter="url(#glow-big)"/>
  <path d="M-20,180 C220,120 440,210 720,130 C1020,55 1240,165 1460,115 L1460,0 L-20,0 Z" fill="#1a060f" opacity="0.9"/>
  <path d="M-20,650 L210,560 L440,635 L680,585 L920,665 L1210,590 L1460,645 L1460,810 L-20,810 Z" fill="#1a0810"/>
</svg>
"""

# --- ARES BODY & JAW (Articulated colossal lineless silhouette!) ---
PARTS["ares_body"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="820" viewBox="0 0 900 820">
  {DEFS}
  <!-- Blazing sculptural fire mane behind head -->
  <g filter="url(#glow-fire)">
    <path d="M310,270 C245,155 315,75 375,115 C390,45 455,20 475,95 C525,35 595,65 575,155 C635,125 655,215 585,285 Z" fill="#ff5e1a"/>
    <path d="M350,255 C320,175 375,115 420,140 C435,85 485,80 495,140 C535,105 575,155 540,255 Z" fill="#ffcb47"/>
  </g>
  <!-- Spiked war-god shoulder blades -->
  <path d="M275,455 L95,285 L145,425 L230,395 L265,525 Z" fill="#240b12"/>
  <path d="M625,455 L815,270 L765,420 L680,390 L635,525 Z" fill="#240b12"/>
  <!-- Massive sculpted bronze-shadow armor torso -->
  <path d="M135,820 L195,455 C230,390 315,345 450,345 C585,345 670,390 705,455 L765,820 Z" fill="#1c080e"/>
  <!-- Lit bronze-gold shoulder & chest armor facets (lineless!) -->
  <path d="M195,455 C230,395 295,360 355,352 L320,465 L205,495 Z" fill="#8c3b1b"/>
  <path d="M195,455 C225,405 275,375 325,362 L305,402 L212,462 Z" fill="#f09a38"/>
  <path d="M705,455 C670,395 605,360 545,352 L580,465 L695,495 Z" fill="#632514"/>
  <!-- Chest plate geometric motif -->
  <polygon points="335,445 450,490 565,445 530,615 450,655 370,615" fill="#331116"/>
  <polygon points="360,462 450,498 540,462 525,482 450,515 375,482" fill="#e88a30"/>
  <!-- Head upper skull & brow (jaw is separate so Ares actually SPEAKS!) -->
  <path d="M368,215 C375,155 415,130 450,130 C485,130 525,155 532,215 L525,295 L375,295 Z" fill="#1c080e"/>
  <!-- Brow ridge amber highlight -->
  <path d="M375,215 L450,242 L525,215 L515,202 L450,226 L385,202 Z" fill="#d96b27"/>
  <!-- Glowing fierce eyes -->
  <polygon points="392,235 436,250 428,264 392,250" fill="#fff2a6" filter="url(#glow-fire)"/>
  <polygon points="508,235 464,250 472,264 508,250" fill="#fff2a6" filter="url(#glow-fire)"/>
  <!-- Cheek/nose planes -->
  <polygon points="450,245 436,288 464,288" fill="#3d1418"/>
</svg>
"""

PARTS["ares_jaw"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" viewBox="0 0 240 190">
  {DEFS}
  <!-- Flaming war-god beard + jaw piece that drops open when speaking -->
  <path d="M45,20 L195,20 L182,82 L120,168 L58,82 Z" fill="#e85417" filter="url(#glow-fire)"/>
  <path d="M62,22 L178,22 L166,72 L120,138 L74,72 Z" fill="#ffb838"/>
  <polygon points="75,22 165,22 152,50 120,62 88,50" fill="#1c080e"/>
</svg>
"""

# --- KRATOS TORSO (Sculpted organic lineless Spartan anatomy!) ---
PARTS["kratos_torso"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="460" height="520" viewBox="0 0 460 520">
  {DEFS}
  <!-- Flowing crimson Spartan waist cloth & sash -->
  <path d="M135,305 L95,505 L185,485 L235,515 L320,488 L372,502 L332,305 Z" fill="#8f181c"/>
  <path d="M235,315 L268,505 L320,488 L372,502 L332,305 Z" fill="#520c12"/>
  <path d="M135,305 L110,490 L145,485 L162,315 Z" fill="#c72824"/>
  <!-- Muscular V-tapered torso (sculpted Bezier curves, ZERO black outlines!) -->
  <path d="M72,98 C105,52 168,38 230,38 C292,38 355,52 388,98 C398,142 365,198 342,248 L330,318 L138,318 L126,248 C103,198 62,142 72,98 Z" fill="url(#skinLit)"/>
  <!-- Right half deep sculpted shadow plane (Samurai Jack chiaroscuro) -->
  <path d="M235,38 C295,38 355,52 388,98 C398,142 365,198 342,248 L330,318 L230,318 L242,195 L235,115 Z" fill="url(#skinShad)"/>
  <!-- Pectoral & rib planes -->
  <path d="M118,148 C152,162 195,162 225,148 L225,168 C192,180 148,176 116,160 Z" fill="#9c8a80"/>
  <path d="M242,148 C275,162 315,160 348,144 L344,164 C312,178 272,178 242,166 Z" fill="#3a2d31"/>
  <!-- Iconic crimson sweeping tattoo across left shoulder & ribs -->
  <path d="M84,84 C112,58 148,46 178,42 L212,112 C182,146 168,188 194,258 L178,315 L142,315 L128,238 C110,185 78,136 84,84 Z" fill="#c71c22"/>
  <path d="M108,162 L162,188 L154,228 L100,200 Z" fill="#9e141a"/>
  <!-- Abdominal scar -->
  <path d="M172,220 L278,262" stroke="#8f292e" stroke-width="6" stroke-linecap="round"/>
  <!-- Warm amber rim light along left shoulder -->
  <path d="M142,46 C108,56 84,78 72,98 C65,126 78,162 96,195" fill="none" stroke="#ffac4d" stroke-width="5" stroke-linecap="round"/>
  <!-- Bronze & crimson Spartan belt -->
  <path d="M132,294 L336,294 L342,340 L126,340 Z" fill="#4f1215"/>
  <polygon points="196,292 272,292 280,342 188,342" fill="#d99b38"/>
  <polygon points="234,292 272,292 280,342 234,342" fill="#996420"/>
  <rect x="142" y="312" width="38" height="8" rx="3" fill="#e6ad49"/>
  <rect x="288" y="312" width="38" height="8" rx="3" fill="#a87024"/>
</svg>
"""

# --- KRATOS HEADS (3 EXPRESSIONS: grim, grit/desperate, roar!) ---
def make_head_s1(expr):
    if expr == "grim":
        brows = '<polygon points="64,98 118,116 172,98 168,114 118,128 68,114" fill="#2b1e22"/>'
        eyes = '''
          <polygon points="78,118 106,124 103,132 80,127" fill="#fff2cc"/>
          <polygon points="158,118 130,124 133,132 156,127" fill="#fff2cc"/>
          <circle cx="94" cy="125" r="3.5" fill="#241418"/>
          <circle cx="142" cy="125" r="3.5" fill="#241418"/>
        '''
        mouth = '<path d="M96,166 Q118,159 140,166" fill="none" stroke="#2b1e22" stroke-width="5" stroke-linecap="round"/>'
    elif expr == "grit":
        brows = '<polygon points="62,92 118,122 174,92 170,112 118,136 66,112" fill="#24171c"/>'
        eyes = '''
          <polygon points="78,120 107,128 104,135 80,129" fill="#ffe699"/>
          <polygon points="158,120 129,128 132,135 156,129" fill="#ffe699"/>
          <circle cx="95" cy="128" r="3.2" fill="#241418"/>
          <circle cx="141" cy="128" r="3.2" fill="#241418"/>
        '''
        mouth = '''
          <path d="M90,158 Q118,152 146,158 L142,175 Q118,179 94,175 Z" fill="#f5efe6"/>
          <line x1="92" y1="166" x2="144" y2="166" stroke="#362428" stroke-width="2.5"/>
          <line x1="106" y1="156" x2="106" y2="176" stroke="#362428" stroke-width="2"/>
          <line x1="118" y1="155" x2="118" y2="177" stroke="#362428" stroke-width="2"/>
          <line x1="130" y1="156" x2="130" y2="176" stroke="#362428" stroke-width="2"/>
        '''
    else:  # roar!
        brows = '<polygon points="58,86 118,120 178,86 172,108 118,134 64,108" fill="#1f1216"/>'
        eyes = '''
          <polygon points="74,116 108,126 104,136 78,128" fill="#fff099" filter="url(#glow-fire)"/>
          <polygon points="162,116 128,126 132,136 158,128" fill="#fff099" filter="url(#glow-fire)"/>
        '''
        mouth = '''
          <path d="M84,152 Q118,142 152,152 L146,196 Q118,206 90,196 Z" fill="#29090d"/>
          <path d="M90,154 Q118,147 146,154 L143,164 Q118,158 93,164 Z" fill="#f5efe6"/>
          <path d="M94,186 Q118,192 142,186 L144,195 Q118,202 92,195 Z" fill="#f5efe6"/>
        '''
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="236" height="260" viewBox="0 0 236 260">
  {DEFS}
  <!-- Neck -->
  <path d="M82,195 L154,195 L164,248 L72,248 Z" fill="#9c8c84"/>
  <path d="M118,195 L154,195 L164,248 L118,248 Z" fill="#59494b"/>
  <!-- Sculpted chiseled Spartan skull & jawline (curved cranium + angular cheek/jaw) -->
  <path d="M62,92 C62,42 86,22 118,22 C150,22 174,42 174,92 L166,162 C154,186 138,202 118,206 C98,202 82,186 70,162 Z" fill="url(#skinLit)"/>
  <!-- Right half shadow plane -->
  <path d="M118,22 C150,22 174,42 174,92 L166,162 C154,186 138,202 118,206 Z" fill="url(#skinShad)"/>
  <!-- Crimson eye tattoo stripe -->
  <path d="M74,42 C84,30 96,25 104,24 L108,154 L86,174 L74,116 Z" fill="#c71c22"/>
  <!-- Right eye scar -->
  <path d="M138,104 L152,146" stroke="#992a2e" stroke-width="4" stroke-linecap="round"/>
  <!-- Sculpted cheekbones & nose -->
  <polygon points="118,118 110,148 126,148" fill="#806c68"/>
  <!-- Sharp Spartan goatee -->
  <path d="M90,174 L118,184 L146,174 L138,214 L118,228 L98,214 Z" fill="#24181c"/>
  {brows}
  {eyes}
  {mouth}
  <!-- Amber rim light on left cranium/jaw -->
  <path d="M94,26 C72,38 62,62 62,92 L70,162" fill="none" stroke="#ffad4d" stroke-width="4.5" stroke-linecap="round"/>
</svg>
"""

PARTS["kratos_head_grim"] = make_head_s1("grim")
PARTS["kratos_head_grit"] = make_head_s1("grit")
PARTS["kratos_head_roar"] = make_head_s1("roar")

# --- KRATOS ARMS (Articulated with Chains + Optional Ignited Blades) ---
PARTS["kratos_arm_L"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
  {DEFS}
  <!-- Pivot near top-right (165, 55) -->
  <path d="M175,38 C142,25 102,42 88,88 L62,188 L112,202 L148,118 C172,102 188,68 175,38 Z" fill="url(#skinLit)"/>
  <path d="M95,78 L142,105 L128,142 L82,115 Z" fill="#c71c22"/>
  <!-- Gauntlet + wrapped iron chains -->
  <path d="M58,175 L116,192 L106,246 L48,230 Z" fill="#4f4347"/>
  <rect x="52" y="182" width="60" height="12" rx="4" transform="rotate(14 82 188)" fill="#6e6066"/>
  <rect x="48" y="202" width="60" height="12" rx="4" transform="rotate(14 78 208)" fill="#6e6066"/>
  <rect x="44" y="222" width="58" height="12" rx="4" transform="rotate(14 73 228)" fill="#6e6066"/>
  <!-- Fist -->
  <path d="M46,232 L100,246 L90,282 L44,270 Z" fill="#d9ccc0"/>
  <path d="M142,32 C112,38 92,62 84,96 L56,195" fill="none" stroke="#ffac4d" stroke-width="4" stroke-linecap="round"/>
</svg>
"""

PARTS["kratos_arm_R"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
  {DEFS}
  <!-- Pivot near top-left (75, 55) -->
  <path d="M65,38 C98,25 138,42 152,88 L178,188 L128,202 L92,118 C68,102 52,68 65,38 Z" fill="url(#skinShad)"/>
  <path d="M182,175 L124,192 L134,246 L192,230 Z" fill="#362c30"/>
  <rect x="128" y="182" width="60" height="12" rx="4" transform="rotate(-14 158 188)" fill="#594c52"/>
  <rect x="132" y="202" width="60" height="12" rx="4" transform="rotate(-14 162 208)" fill="#594c52"/>
  <rect x="138" y="222" width="58" height="12" rx="4" transform="rotate(-14 167 228)" fill="#594c52"/>
  <path d="M194,232 L140,246 L150,282 L196,270 Z" fill="#7d6c68"/>
</svg>
"""

PARTS["blade_glow"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">
  {DEFS}
  <!-- Curved jagged Blade of Chaos (lineless molten edge) -->
  <path d="M22,82 L75,68 L195,38 C242,32 282,52 302,88 C264,98 228,108 182,118 L142,96 L82,108 Z" fill="#2e2329"/>
  <path d="M195,38 C242,32 282,52 302,88 C264,98 228,108 182,118" fill="none" stroke="url(#bladeHot)" stroke-width="10" stroke-linecap="round" filter="url(#glow-fire)"/>
  <path d="M135,76 L195,62 L235,76" fill="none" stroke="#ffcf5c" stroke-width="4" filter="url(#glow-fire)"/>
</svg>
"""

PARTS["spear"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
  <rect x="120" y="38" width="400" height="14" fill="#2b191d"/>
  <polygon points="10,45 135,20 112,45 135,70" fill="#b8a9a2"/>
  <polygon points="10,45 135,20 112,45" fill="#f2e7dc"/>
  <path d="M128,45 L178,76 L156,52 L196,65 L146,45 Z" fill="#9e1920"/>
</svg>
"""

PARTS["chain_whip"] = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="540" height="120" viewBox="0 0 540 120">
  {DEFS}
  <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#ff7a1f" stroke-width="18" stroke-dasharray="26 14" stroke-linecap="round" filter="url(#glow-fire)" opacity="0.8"/>
  <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#42353a" stroke-width="10" stroke-dasharray="26 14" stroke-linecap="round"/>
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
print("Style 1 parts rendered:", len(PARTS))

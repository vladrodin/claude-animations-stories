#!/usr/bin/env python3
"""
Build 3 distinct sub-variations of Style 2 (Bold 2D Cartoon), each with 4 true camera angles:
  - Shot 1: 3/4-View Kneeling & Surrounded (kratos_kneel_34)
  - Shot 2: Tight Extreme Close-Up on Eyes/Brow/Tattoo (kratos_eye_cu_1 -> kratos_eye_cu_2)
  - Shot 3: Over-the-Shoulder (OTS) looking up at Colossal Speaking Ares (kratos_ots + ares)
  - Shot 4: Low-Angle Heroic Chain-Clamp & Roaring Blades (articulated hero rig)

Sub-styles:
  - s2a: Sharp Anime-Cartoon (Invincible / Avatar — sleeker proportions, crisp shadow blocks, warm rim light)
  - s2b: Chunky Heavy-Ink Comic (Hellboy / Darkest Dungeon-lite — thick heavy ink shadows, massive shoulders/weapons, hatching)
  - s2c: Expressive TV-Cartoon (Gravity Falls / stylized 2D — bigger expressive eyes & brows, vibrant warm cel colors)
"""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles/v2")
ROOT.mkdir(parents=True, exist_ok=True)

PALETTES = {
    "s2a": {  # Sharp Anime-Cartoon (Invincible / Avatar)
        "ink": "#100c14", "sw": 5.0, "sw_thin": 3.0,
        "skin": "#ece4dc", "skin_sh": "#aba09b", "skin_dk": "#5c5054",
        "red": "#cc1e28", "red_sh": "#7a0e16",
        "gold": "#e8a838", "gold_sh": "#9e621c",
        "sky1": ("#12192e", "#3d2138", "#b84326", "#f08d3a"),
        "sky2": ("#170912", "#78151d", "#e05a22"),
        "rim": "#ffad4a", "heavy_ink": False, "cartoon_big_eyes": False,
        "ares_skin": "#2e161d", "ares_arm": "#a64c24", "ares_hi": "#f2a441",
    },
    "s2b": {  # Chunky Heavy-Ink Comic (Hellboy / Darkest Dungeon-lite)
        "ink": "#090609", "sw": 9.0, "sw_thin": 5.0,
        "skin": "#e6ddd3", "skin_sh": "#948782", "skin_dk": "#0d080c",
        "red": "#b8141c", "red_sh": "#5c080d",
        "gold": "#d9922b", "gold_sh": "#784612",
        "sky1": ("#0d0b14", "#2e141f", "#912a18", "#d96726"),
        "sky2": ("#0f0509", "#5c0e13", "#c43f16"),
        "rim": "#ff7e29", "heavy_ink": True, "cartoon_big_eyes": False,
        "ares_skin": "#14080c", "ares_arm": "#7d3116", "ares_hi": "#e07b28",
    },
    "s2c": {  # Expressive TV-Cartoon (Vibrant, charismatic, big eyes/brows)
        "ink": "#1a1221", "sw": 6.5, "sw_thin": 3.8,
        "skin": "#f5eee6", "skin_sh": "#cfc3bc", "skin_dk": "#8f7e7d",
        "red": "#e62932", "red_sh": "#9c1622",
        "gold": "#f7bd42", "gold_sh": "#bd7b24",
        "sky1": ("#1f3059", "#69375c", "#db6a3b", "#ffba52"),
        "sky2": ("#291021", "#9e242e", "#ff8730"),
        "rim": "#ffd266", "heavy_ink": False, "cartoon_big_eyes": True,
        "ares_skin": "#522530", "ares_arm": "#d46a31", "ares_hi": "#ffc452",
    },
}

def common_defs(p):
    return f"""
    <defs>
      <filter id="gf" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="7" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="blur4" x="-5%" y="-5%" width="110%" height="110%">
        <feGaussianBlur stdDeviation="3.5"/>
      </filter>
      <linearGradient id="gSky1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="{p['sky1'][0]}"/>
        <stop offset="48%" stop-color="{p['sky1'][1]}"/>
        <stop offset="82%" stop-color="{p['sky1'][2]}"/>
        <stop offset="100%" stop-color="{p['sky1'][3]}"/>
      </linearGradient>
      <linearGradient id="gSky2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="{p['sky2'][0]}"/>
        <stop offset="52%" stop-color="{p['sky2'][1]}"/>
        <stop offset="100%" stop-color="{p['sky2'][2]}"/>
      </linearGradient>
      <linearGradient id="bladeHot" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff4b8"/>
        <stop offset="42%" stop-color="#ff8c24"/>
        <stop offset="100%" stop-color="#c42512"/>
      </linearGradient>
    </defs>"""

def make_bgs(p):
    d = common_defs(p)
    ink, sw = p["ink"], p["sw"]
    bg1 = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
      {d}
      <rect width="1440" height="810" fill="url(#gSky1)"/>
      <g filter="url(#blur4)">
        <path d="M-20,175 Q180,95 360,155 Q580,85 820,150 Q1080,80 1460,145 L1460,0 L-20,0 Z" fill="{p['sky1'][0]}" opacity="0.88"/>
        <path d="M-20,565 L190,430 L390,485 L620,375 L860,475 L1140,395 L1460,460 L1460,810 L-20,810 Z" fill="{p['sky1'][1]}" opacity="0.9"/>
        <g stroke="{ink}" stroke-width="{sw*0.7}">
          <polygon points="105,635 122,255 182,272 195,635" fill="{p['sky1'][1]}"/>
          <polygon points="240,625 258,380 310,365 318,625" fill="{p['sky1'][1]}"/>
          <polygon points="1165,620 1182,235 1245,235 1258,620" fill="{p['sky1'][0]}"/>
        </g>
        <path d="M-20,645 Q360,600 760,645 Q1120,605 1460,640 L1460,810 L-20,810 Z" fill="{ink}" opacity="0.88"/>
      </g>
    </svg>"""
    bg2 = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810">
      {d}
      <rect width="1440" height="810" fill="url(#gSky2)"/>
      <g filter="url(#blur4)">
        <circle cx="960" cy="370" r="320" fill="{p['ares_hi']}" opacity="0.28"/>
        <path d="M-20,175 Q280,105 580,165 Q920,85 1260,155 L1460,135 L1460,0 L-20,0 Z" fill="{p['sky2'][0]}" opacity="0.9"/>
        <path d="M-20,665 L240,575 L500,645 L780,585 L1080,655 L1340,595 L1460,635 L1460,810 L-20,810 Z" fill="{ink}"/>
      </g>
    </svg>"""
    return bg1, bg2

def make_kneel_34(p):
    """Shot 1: Dynamic 3/4-VIEW KNEELING battered Kratos looking right toward incoming spears!"""
    d = common_defs(p)
    ink, sw, swt = p["ink"], p["sw"], p["sw_thin"]
    heavy = p["heavy_ink"]
    big_e = p["cartoon_big_eyes"]
    # Chunky comic gets wider shoulders/fists; TV-cartoon gets slightly bigger expressive head/eye
    head_sc = "scale(1.12)" if big_e else ("scale(0.95)" if heavy else "scale(1.0)")
    hatch = '<path d="M265,300 L295,285 M272,316 L304,300 M280,332 L310,318" stroke="#090609" stroke-width="4" stroke-linecap="round"/>' if heavy else ""
    rim = f'<path d="M235,195 C265,172 325,168 375,190" fill="none" stroke="{p["rim"]}" stroke-width="5" stroke-linecap="round"/>' if not big_e else ""
    eye_h = 18 if big_e else 12
    pup_r = 5.5 if big_e else 3.8
    sh_col = p["skin_dk"] if heavy else p["skin_sh"]

    return f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="660" height="620" viewBox="0 0 660 620">
      {d}
      <!-- Ground contact shadow -->
      <ellipse cx="320" cy="565" rx="220" ry="28" fill="#000000" opacity="0.45"/>
      <!-- Back kneeling leg (left leg bent back) -->
      <path d="M210,415 L125,475 L155,548 L275,555 L295,495 Z" fill="{p['skin_sh']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <!-- Crimson Spartan skirt / waist cloth draped over knee -->
      <path d="M205,365 L385,375 L415,525 L315,548 L225,520 L185,460 Z" fill="{p['red']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <path d="M205,365 L275,372 L270,535 L225,520 L185,460 Z" fill="{p['red_sh']}"/>
      <!-- Front bent knee & shin planted firmly -->
      <path d="M335,415 L445,425 L435,555 L368,555 L362,482 L320,468 Z" fill="{p['skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <!-- Leather sandal & greave strap -->
      <path d="M366,510 L438,510 L446,560 L358,560 Z" fill="#4f291c" stroke="{ink}" stroke-width="{sw*0.85}" stroke-linejoin="round"/>
      <!-- Hunched 3/4 muscular torso leaning forward right -->
      <path d="M205,245 C225,185 288,162 355,172 C412,182 442,222 435,278 L398,385 L225,382 C198,335 190,285 205,245 Z"
            fill="{p['skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <!-- Torso shadow block -->
      <path d="M205,245 C222,195 268,172 308,170 L292,380 L225,382 C198,335 190,285 205,245 Z" fill="{sh_col}"/>
      <!-- Crimson sweeping tattoo across back/shoulder/chest -->
      <path d="M235,192 C275,172 315,172 348,185 L372,262 L322,302 L348,378 L302,380 L275,288 L225,245 Z"
            fill="{p['red']}" stroke="{ink}" stroke-width="{swt}" stroke-linejoin="round"/>
      {hatch}
      {rim}
      <!-- Gold & crimson Spartan belt -->
      <path d="M218,358 L404,368 L400,406 L214,396 Z" fill="{p['red_sh']}" stroke="{ink}" stroke-width="{sw*0.9}"/>
      <polygon points="325,360 382,364 378,406 318,402" fill="{p['gold']}" stroke="{ink}" stroke-width="{sw*0.85}"/>
      <!-- Front supporting arm planted on knee/ground with wrapped chains -->
      <path d="M252,248 C222,258 206,298 228,348 L295,432 L348,412 L292,332 L302,272 Z"
            fill="{p['skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <g fill="#5e5766" stroke="{ink}" stroke-width="{swt*1.1}">
        <rect x="242" y="346" width="58" height="15" rx="5" transform="rotate(-24 271 353)"/>
        <rect x="258" y="368" width="58" height="15" rx="5" transform="rotate(-24 287 375)"/>
        <rect x="274" y="390" width="58" height="15" rx="5" transform="rotate(-24 303 397)"/>
      </g>
      <!-- Clenched fist resting on knee -->
      <path d="M294,414 L352,398 L368,432 L316,448 Z" fill="{p['skin']}" stroke="{ink}" stroke-width="{sw*0.9}" stroke-linejoin="round"/>
      <!-- 3/4-VIEW HEAD looking fiercely right -->
      <g transform="translate(385,158) {head_sc}">
        <!-- Skull & strong jaw in 3/4 profile -->
        <path d="M-54,-22 C-56,-76 -26,-98 14,-96 C48,-94 68,-68 68,-26 L62,36 C54,58 34,74 8,74 C-22,74 -46,56 -52,26 Z"
              fill="{p['skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
        <!-- Back-of-head shadow -->
        <path d="M-54,-22 C-56,-76 -26,-98 4,-96 L-6,70 C-28,66 -46,50 -52,26 Z" fill="{sh_col}"/>
        <!-- Crimson eye stripe on left cheek/temple -->
        <path d="M-26,-86 L8,-92 L24,28 L-8,44 L-28,-20 Z" fill="{p['red']}"/>
        <!-- Ear -->
        <path d="M-52,-4 C-68,-4 -68,26 -48,28" fill="{p['skin_sh']}" stroke="{ink}" stroke-width="{sw*0.8}"/>
        <!-- Sharp furrowed brow -->
        <path d="M-2,-34 L36,-18 L66,-28" fill="none" stroke="{ink}" stroke-width="{sw*1.2}" stroke-linecap="round"/>
        <!-- Expressive 3/4 eye looking right -->
        <path d="M6,-20 L48,-12 L44,{eye_h-12} L8,{eye_h-16} Z" fill="#ffffff" stroke="{ink}" stroke-width="{swt*1.1}" stroke-linejoin="round"/>
        <circle cx="34" cy="{(eye_h/2)-15}" r="{pup_r}" fill="{ink}"/>
        <!-- Nose bridge -->
        <path d="M54,-14 L72,10 L54,18" fill="{p['skin']}" stroke="{ink}" stroke-width="{sw*0.8}" stroke-linejoin="round"/>
        <!-- Gritted desperate teeth -->
        <path d="M18,30 L56,28 L52,46 L16,44 Z" fill="#ffffff" stroke="{ink}" stroke-width="{swt*1.1}" stroke-linejoin="round"/>
        <line x1="18" y1="37" x2="54" y2="37" stroke="{ink}" stroke-width="3"/>
        <line x1="34" y1="29" x2="34" y2="45" stroke="{ink}" stroke-width="2.5"/>
        <!-- Goatee -->
        <path d="M10,46 L56,46 L48,80 L24,88 L6,74 Z" fill="#1c141c" stroke="{ink}" stroke-width="{sw*0.8}" stroke-linejoin="round"/>
        <!-- Sweat drop for tension -->
        <path d="M-28,-46 Q-20,-32 -28,-26 Q-36,-32 -28,-46 Z" fill="#7fd8ff" stroke="{ink}" stroke-width="3"/>
      </g>
    </svg>"""

def make_eye_closeup(p, intense=False):
    """Shot 2: Dramatic EXTREME CLOSE-UP on Kratos's eyes, furrowed brow, crimson tattoo & scar!"""
    d = common_defs(p)
    ink, sw = p["ink"], p["sw"] * 1.35
    heavy = p["heavy_ink"]
    big_e = p["cartoon_big_eyes"]
    sh_col = p["skin_dk"] if heavy else p["skin_sh"]
    brow_y = 265 if not intense else 292
    eye_fill = "#fff09c" if intense else "#ffffff"
    eye_glow = 'filter="url(#gf)"' if intense else ""
    pup_r = 11 if intense else (22 if big_e else 16)
    eye_h = 88 if big_e else 62
    speed = """
      <g stroke="#ff8024" stroke-width="4" opacity="0.35">
        <line x1="0" y1="80" x2="260" y2="210"/><line x1="1280" y1="90" x2="1020" y2="220"/>
        <line x1="0" y1="640" x2="270" y2="500"/><line x1="1280" y1="620" x2="1010" y2="490"/>
      </g>""" if intense else ""
    hatch = '<path d="M780,140 L840,115 M790,175 L860,145 M805,210 L870,182" stroke="#090609" stroke-width="7" stroke-linecap="round"/>' if heavy else ""

    return f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
      {d}
      <rect width="1280" height="720" fill="{p['sky2'][0]}"/>
      <!-- Massive close-up sculpted face filling frame (curved temples & cheekbones!) -->
      <path d="M185,-40 C155,140 165,420 225,760 L1055,760 C1115,420 1125,140 1095,-40 Z" fill="{p['skin']}" stroke="{ink}" stroke-width="{sw}"/>
      <!-- Right side deep shadow plane -->
      <path d="M685,-40 L1095,-40 C1125,140 1115,420 1055,760 L665,760 L710,360 Z" fill="{sh_col}"/>
      <!-- Bold Crimson Eye Tattoo running straight down left eye -->
      <path d="M275,-40 L485,-40 L505,760 L300,760 Z" fill="{p['red']}"/>
      <!-- Dramatic right-eye vertical scar -->
      <path d="M845,140 L925,530" stroke="{p['red_sh']}" stroke-width="18" stroke-linecap="round"/>
      <path d="M845,140 L925,530" stroke="{ink}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
      {hatch}
      <!-- Forehead tension wrinkles -->
      <path d="M460,155 Q640,175 820,155 M510,205 Q640,222 770,205" fill="none" stroke="{ink}" stroke-width="{sw*0.7}" stroke-linecap="round"/>
      <!-- Left & Right intense eyes -->
      <path d="M295,{brow_y+30} L555,{brow_y+68} L535,{brow_y+68+eye_h} L315,{brow_y+30+eye_h-10} Z"
            fill="{eye_fill}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round" {eye_glow}/>
      <path d="M985,{brow_y+30} L725,{brow_y+68} L745,{brow_y+68+eye_h} L965,{brow_y+30+eye_h-10} Z"
            fill="{eye_fill}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round" {eye_glow}/>
      <circle cx="435" cy="{brow_y+55+eye_h*0.42}" r="{pup_r}" fill="{ink}"/>
      <circle cx="845" cy="{brow_y+55+eye_h*0.42}" r="{pup_r}" fill="{ink}"/>
      <!-- Heavy furrowed brows slamming down over eyes -->
      <polygon points="245,{brow_y-15} 640,{brow_y+82} 1035,{brow_y-15} 1020,{brow_y+45} 640,{brow_y+120} 260,{brow_y+45}" fill="{ink}"/>
      <!-- Crisp comic nose bridge line & side shadow -->
      <path d="M625,{brow_y+115} L602,540 L652,555" fill="none" stroke="{ink}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="642,{brow_y+115} 685,548 652,555" fill="{sh_col}" opacity="0.85"/>
      <!-- Warm fiery rim highlight along curved left temple -->
      <path d="M188,0 C162,165 172,420 226,720" fill="none" stroke="{p['rim']}" stroke-width="14" filter="url(#gf)" opacity="0.8"/>
      {speed}
      <!-- Cinematic letterbox bars for extreme close-up punch -->
      <rect x="0" y="0" width="1280" height="62" fill="#060408"/>
      <rect x="0" y="658" width="1280" height="62" fill="#060408"/>
    </svg>"""

def make_ots_kratos(p):
    """Shot 3: Foreground Over-the-Shoulder (OTS) Kratos looking UP at colossal Ares!"""
    d = common_defs(p)
    ink, sw = p["ink"], p["sw"] * 1.25
    return f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="560" height="520" viewBox="0 0 560 520">
      {d}
      <!-- Broad back & left shoulder foreground framing -->
      <path d="M-20,520 L-20,255 C45,195 155,172 285,182 C385,192 455,255 485,355 L520,520 Z"
            fill="{p['skin_dk']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <!-- Crimson back tattoo visible over shoulder -->
      <path d="M55,215 C115,188 185,182 238,188 L295,345 L215,430 L135,345 Z"
            fill="{p['red_sh']}" stroke="{ink}" stroke-width="{sw*0.6}"/>
      <!-- Bald head from behind-left looking UP right toward Ares -->
      <path d="M168,145 C164,65 205,28 265,28 C322,28 362,65 358,138 C354,185 322,222 268,225 C212,225 174,192 168,145 Z"
            fill="{p['skin_dk']}" stroke="{ink}" stroke-width="{sw}"/>
      <!-- Fiery orange rim light from Ares illuminating Kratos's right temple & shoulder! -->
      <path d="M275,32 C328,38 358,76 356,138 C354,172 336,198 315,212 M345,195 C405,215 452,272 480,355"
            fill="none" stroke="{p['rim']}" stroke-width="9" stroke-linecap="round" filter="url(#gf)"/>
    </svg>"""

def make_ares(p):
    d = common_defs(p)
    ink, sw = p["ink"], p["sw"] * 1.2
    heavy = p["heavy_ink"]
    big_e = p["cartoon_big_eyes"]
    eye_h = 24 if big_e else 16
    hatch = '<path d="M385,530 L425,510 M392,555 L435,532 M475,510 L515,530" stroke="#090609" stroke-width="5"/>' if heavy else ""

    body = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="820" viewBox="0 0 900 820">
      {d}
      <path d="M300,295 C235,175 305,75 375,118 C395,42 465,18 485,98 C535,38 610,75 585,165 C650,135 660,235 585,305 Z"
            fill="#ff621c" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round" filter="url(#gf)"/>
      <path d="M348,275 C315,185 375,118 422,142 C442,88 492,86 500,144 C542,114 582,165 542,275 Z" fill="#ffd24c"/>
      <path d="M275,455 L95,285 L145,425 L230,395 L265,525 Z" fill="{p['ares_skin']}" stroke="{ink}" stroke-width="{sw}"/>
      <path d="M625,455 L815,270 L765,420 L680,390 L635,525 Z" fill="{p['ares_skin']}" stroke="{ink}" stroke-width="{sw}"/>
      <path d="M130,820 L190,455 C235,380 325,340 450,340 C575,340 665,380 710,455 L770,820 Z" fill="{p['ares_skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <rect x="378" y="285" width="144" height="90" fill="{p['ares_skin']}"/>
      <path d="M188,462 C222,388 300,350 366,346 L334,468 L198,502 Z" fill="{p['ares_arm']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <path d="M204,442 C232,395 288,365 348,358 L335,392 L212,462 Z" fill="{p['ares_hi']}"/>
      <path d="M712,462 C678,388 600,350 534,346 L566,468 L702,502 Z" fill="{p['ares_arm']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <polygon points="340,442 450,488 560,442 532,615 450,655 368,615" fill="{p['ares_arm']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <polygon points="365,462 450,498 535,462 520,485 450,518 380,485" fill="{p['ares_hi']}"/>
      {hatch}
      <rect x="384" y="275" width="132" height="68" rx="12" fill="#210508"/>
      <ellipse cx="450" cy="306" rx="46" ry="20" fill="#ff5514" opacity="0.6" filter="url(#gf)"/>
      <path d="M364,215 C370,148 410,126 450,126 C490,126 530,148 536,215 L528,288 L372,288 Z" fill="{p['ares_skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <path d="M402,282 L498,282 L494,292 L406,292 Z" fill="#ffe8c2"/>
      <polygon points="386,224 438,242 430,{242+eye_h} 386,{224+eye_h}" fill="#fff29e" stroke="{ink}" stroke-width="{sw*0.5}" filter="url(#gf)"/>
      <polygon points="514,224 462,242 470,{242+eye_h} 514,{224+eye_h}" fill="#fff29e" stroke="{ink}" stroke-width="{sw*0.5}" filter="url(#gf)"/>
      <path d="M372,212 L450,238 L528,212" fill="none" stroke="{ink}" stroke-width="{sw*1.2}" stroke-linecap="round"/>
    </svg>"""
    jaw = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" viewBox="0 0 240 190">
      {d}
      <path d="M44,16 L196,16 L182,84 L120,168 L58,84 Z" fill="#f5641b" stroke="{ink}" stroke-width="{sw*0.85}" stroke-linejoin="round" filter="url(#gf)"/>
      <path d="M64,18 L176,18 L164,72 L120,136 L76,72 Z" fill="#ffc947"/>
      <path d="M78,16 L162,16 L154,32 L86,32 Z" fill="{p['ares_skin']}"/>
    </svg>"""
    return body, jaw

def make_hero_rig(p):
    """Shot 4: Articulated hero torso, grit/roar heads, seamless bent arms (+ gripped blades)."""
    d = common_defs(p)
    ink, sw, swt = p["ink"], p["sw"], p["sw_thin"]
    heavy = p["heavy_ink"]
    big_e = p["cartoon_big_eyes"]
    sh_col = p["skin_dk"] if heavy else p["skin_sh"]
    sh_w = 18 if heavy else 0  # chunky comic gets broader shoulders
    hatch = '<path d="M145,195 L185,180 M152,215 L192,200 M265,195 L305,210" stroke="#090609" stroke-width="5" stroke-linecap="round"/>' if heavy else ""

    torso = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="460" height="520" viewBox="0 0 460 520">
      {d}
      <path d="M135,305 L96,500 L184,480 L235,510 L318,484 L368,498 L330,305 Z" fill="{p['red']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <path d="M240,315 L268,500 L318,484 L368,498 L330,305 Z" fill="{p['red_sh']}"/>
      <path d="M{74-sh_w},98 C108,52 170,38 230,38 C290,38 352,52 {386+sh_w},98 C{396+sh_w},142 365,198 342,248 L330,318 L138,318 L126,248 C103,198 {64-sh_w},142 {74-sh_w},98 Z"
            fill="{p['skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
      <path d="M242,42 C298,44 350,58 {382+sh_w},100 C{390+sh_w},142 360,196 338,246 L326,314 L236,314 L248,195 Z" fill="{sh_col}"/>
      <path d="M{86-sh_w//2},86 C114,60 150,48 178,44 L212,114 C182,148 168,188 194,258 L178,314 L142,314 L128,238 C110,185 {80-sh_w//2},138 {86-sh_w//2},86 Z"
            fill="{p['red']}" stroke="{ink}" stroke-width="{swt}" stroke-linejoin="round"/>
      <path d="M122,155 Q172,174 222,155 M242,155 Q292,174 342,155 M232,142 L232,272" fill="none" stroke="{ink}" stroke-width="{swt*1.3}" stroke-linecap="round"/>
      {hatch}
      <path d="M132,294 L336,294 L342,340 L126,340 Z" fill="{p['red_sh']}" stroke="{ink}" stroke-width="{sw}"/>
      <polygon points="196,292 272,292 280,342 188,342" fill="{p['gold']}" stroke="{ink}" stroke-width="{sw}"/>
    </svg>"""

    def make_head(expr):
        eye_h = 22 if big_e else 14
        if expr == "grit":
            eyes = f'''
              <path d="M72,114 L109,126 L105,{126+eye_h} L74,{118+eye_h} Z" fill="#ffffff" stroke="{ink}" stroke-width="{swt}" stroke-linejoin="round"/>
              <path d="M164,114 L127,126 L131,{126+eye_h} L162,{118+eye_h} Z" fill="#ffffff" stroke="{ink}" stroke-width="{swt}" stroke-linejoin="round"/>
              <circle cx="94" cy="{120+eye_h*0.45}" r="{5 if big_e else 3.8}" fill="{ink}"/>
              <circle cx="142" cy="{120+eye_h*0.45}" r="{5 if big_e else 3.8}" fill="{ink}"/>'''
            mouth = f'''
              <path d="M88,158 Q118,151 148,158 L144,177 Q118,182 92,177 Z" fill="#ffffff" stroke="{ink}" stroke-width="{swt*1.2}" stroke-linejoin="round"/>
              <line x1="90" y1="167" x2="146" y2="167" stroke="{ink}" stroke-width="3.5"/>
              <line x1="108" y1="156" x2="108" y2="178" stroke="{ink}" stroke-width="3"/>
              <line x1="128" y1="156" x2="128" y2="178" stroke="{ink}" stroke-width="3"/>'''
        else:
            eyes = f'''
              <path d="M70,112 L109,125 L105,{125+eye_h} L72,{116+eye_h} Z" fill="#fff29c" stroke="{ink}" stroke-width="{swt*1.1}" stroke-linejoin="round" filter="url(#gf)"/>
              <path d="M166,112 L127,125 L131,{125+eye_h} L164,{116+eye_h} Z" fill="#fff29c" stroke="{ink}" stroke-width="{swt*1.1}" stroke-linejoin="round" filter="url(#gf)"/>'''
            mouth = f'''
              <path d="M82,150 Q118,138 154,150 L146,198 Q118,210 90,198 Z" fill="#470f18" stroke="{ink}" stroke-width="{sw*0.9}" stroke-linejoin="round"/>
              <path d="M88,152 Q118,144 148,152 L145,164 Q118,158 91,164 Z" fill="#ffffff" stroke="{ink}" stroke-width="3"/>
              <path d="M92,186 Q118,194 144,186 L146,196 Q118,205 90,196 Z" fill="#ffffff" stroke="{ink}" stroke-width="3"/>'''
        return f"""
        <svg xmlns="http://www.w3.org/2000/svg" width="236" height="260" viewBox="0 0 236 260">
          {d}
          <path d="M82,195 L154,195 L164,248 L72,248 Z" fill="{p['skin_sh']}" stroke="{ink}" stroke-width="{sw}"/>
          <path d="M60,92 C60,40 86,20 118,20 C150,20 176,40 176,92 L166,164 C154,190 138,205 118,208 C98,205 82,190 70,164 Z"
                fill="{p['skin']}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
          <path d="M130,24 C158,34 172,56 172,92 L163,162 C152,186 138,200 120,204 L132,120 Z" fill="{sh_col}"/>
          <path d="M74,42 C84,30 96,25 104,24 L108,156 L86,174 L74,116 Z" fill="{p['red']}"/>
          <path d="M138,104 L152,146" stroke="{p['red_sh']}" stroke-width="5" stroke-linecap="round"/>
          <path d="M60,115 C46,115 46,148 64,150" fill="{p['skin']}" stroke="{ink}" stroke-width="{sw*0.85}"/>
          <path d="M176,115 C190,115 190,148 172,150" fill="{sh_col}" stroke="{ink}" stroke-width="{sw*0.85}"/>
          <path d="M88,174 L118,184 L148,174 L140,214 L118,230 L96,214 Z" fill="#1c141c" stroke="{ink}" stroke-width="{sw*0.85}" stroke-linejoin="round"/>
          <path d="M62,92 L112,122 M174,92 L124,122" stroke="{ink}" stroke-width="{sw*1.3}" stroke-linecap="round"/>
          {eyes}
          {mouth}
        </svg>"""

    def make_arm(side, blade=False):
        fill = p["skin"] if side == "L" else p["skin_sh"]
        tat = f'<path d="M192,135 L242,158 L228,195 L178,172 Z" fill="{p["red"]}" stroke="{ink}" stroke-width="{swt}"/>' if side == "L" else ""
        b_svg = ""
        if blade:
            bsc = 1.15 if heavy else 1.0
            b_svg = f"""
            <g transform="translate(155,295) rotate(-132) scale({bsc})">
              <path d="M-12,-14 L42,-22 L152,-52 C198,-58 238,-36 258,2 C220,16 184,26 138,34 L98,12 L42,22 L-12,14 Z"
                    fill="#3d323b" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
              <path d="M152,-52 C198,-58 238,-36 258,2 C220,16 184,26 138,34" fill="none" stroke="url(#bladeHot)" stroke-width="11" stroke-linecap="round" filter="url(#gf)"/>
            </g>"""
        fg = 'transform="translate(440,0) scale(-1,1)"' if side == "R" else ""
        return f"""
        <svg xmlns="http://www.w3.org/2000/svg" width="440" height="440" viewBox="0 0 440 440">
          {d}
          <g {fg}>
            {b_svg}
            <path d="M292,98 C258,76 205,94 182,142 L154,205 L128,278 L184,296 L216,222 L252,182 C288,168 312,124 292,98 Z"
                  fill="{fill}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
            {tat}
            <g fill="#6b6473" stroke="{ink}" stroke-width="{swt*1.2}">
              <rect x="136" y="214" width="66" height="16" rx="6" transform="rotate(18 169 222)"/>
              <rect x="128" y="236" width="66" height="16" rx="6" transform="rotate(18 161 244)"/>
              <rect x="120" y="258" width="64" height="16" rx="6" transform="rotate(18 152 266)"/>
            </g>
            <path d="M126,272 L182,288 L174,322 C164,332 136,332 122,318 L116,292 Z"
                  fill="{fill}" stroke="{ink}" stroke-width="{sw}" stroke-linejoin="round"/>
          </g>
        </svg>"""

    return {
        "kratos_torso": torso,
        "kratos_head_grit": make_head("grit"),
        "kratos_head_roar": make_head("roar"),
        "kratos_arm_L": make_arm("L", False),
        "kratos_arm_R": make_arm("R", False),
        "kratos_arm_L_blade": make_arm("L", True),
        "kratos_arm_R_blade": make_arm("R", True),
    }

def make_props(p):
    d = common_defs(p)
    ink, sw = p["ink"], p["sw"]
    spear = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
      <rect x="120" y="37" width="400" height="16" fill="#5c3626" stroke="{ink}" stroke-width="{sw*0.7}"/>
      <polygon points="10,45 138,18 114,45 138,72" fill="#e2e0e8" stroke="{ink}" stroke-width="{sw*0.85}" stroke-linejoin="round"/>
      <path d="M128,45 L182,78 L158,52 L198,66 L146,45 Z" fill="{p['red']}" stroke="{ink}" stroke-width="{sw*0.6}" stroke-linejoin="round"/>
    </svg>"""
    chain = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="540" height="120" viewBox="0 0 540 120">
      {d}
      <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#ff8224" stroke-width="20" stroke-dasharray="26 14" stroke-linecap="round" filter="url(#gf)" opacity="0.8"/>
      <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="{ink}" stroke-width="14" stroke-dasharray="26 14" stroke-linecap="round"/>
      <path d="M10,60 Q140,25 270,62 T530,58" fill="none" stroke="#857f8f" stroke-width="6" stroke-dasharray="26 14" stroke-linecap="round"/>
    </svg>"""
    return spear, chain

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page()
    for code, pal in PALETTES.items():
        out = ROOT / code
        out.mkdir(parents=True, exist_ok=True)
        bg1, bg2 = make_bgs(pal)
        ares_b, ares_j = make_ares(pal)
        spear, chain = make_props(pal)
        items = {
            "bg_battle": bg1,
            "bg_ares": bg2,
            "kratos_kneel_34": make_kneel_34(pal),
            "kratos_eye_cu_1": make_eye_closeup(pal, False),
            "kratos_eye_cu_2": make_eye_closeup(pal, True),
            "kratos_ots": make_ots_kratos(pal),
            "ares_body": ares_b,
            "ares_jaw": ares_j,
            "spear": spear,
            "chain_whip": chain,
        }
        items.update(make_hero_rig(pal))
        for name, svg in items.items():
            w = int(re.search(r'width="(\d+)"', svg).group(1))
            h = int(re.search(r'height="(\d+)"', svg).group(1))
            page.set_viewport_size({"width": w, "height": h})
            page.set_content(f"<!doctype html><html><body style='margin:0;padding:0;background:transparent;width:{w}px;height:{h}px;overflow:hidden'>{svg}</body></html>")
            page.wait_for_timeout(45)
            page.screenshot(path=str(out / f"{name}.png"), omit_background=True, clip={"x": 0, "y": 0, "width": w, "height": h})
        print(f"Rendered {code}: {len(items)} parts")
    browser.close()

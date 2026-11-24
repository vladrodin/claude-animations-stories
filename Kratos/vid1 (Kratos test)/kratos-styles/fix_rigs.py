#!/usr/bin/env python3
"""
Upgrade articulated arm+fist, arm+blade, Ares jaw, and spear SVGs across all 3 styles:
- Seamless muscular bent warrior arms (zero detached fists!)
- Blades of Chaos directly gripped in fists (zero floating blades!)
- Seamless Ares neck + open mouth cavity + single clean animated jaw
"""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles")

DEFS_MAP = {
    "style1": """
    <defs>
      <filter id="gf" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="7" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <linearGradient id="skinL" x1="0" y1="0" x2="1" y2="0.5">
        <stop offset="0%" stop-color="#f0e7db"/><stop offset="100%" stop-color="#b5a598"/>
      </linearGradient>
      <linearGradient id="skinR" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#877671"/><stop offset="100%" stop-color="#4d3f42"/>
      </linearGradient>
      <linearGradient id="bladeHot" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff4b8"/><stop offset="40%" stop-color="#ff8c24"/><stop offset="100%" stop-color="#b52612"/>
      </linearGradient>
    </defs>""",
    "style2": """
    <defs>
      <filter id="gf" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="7" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <linearGradient id="bladeHot" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff4b8"/><stop offset="40%" stop-color="#ff8c24"/><stop offset="100%" stop-color="#c92d14"/>
      </linearGradient>
    </defs>""",
    "style3": """
    <defs>
      <filter id="gf" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="8" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <linearGradient id="bladeHot" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff0a6"/><stop offset="45%" stop-color="#ff9924"/><stop offset="100%" stop-color="#c93612"/>
      </linearGradient>
    </defs>""",
}

def make_arm(style, side, with_blade=False):
    """
    Seamless bent muscular warrior arm.
    Canvas: 440x440. Shoulder pivot is at (280, 120) for L, mirrored for R.
    Fist center is at (155, 295) for L, (285, 295) for R.
    """
    defs = DEFS_MAP[style]
    if style == "style1":
        fill = "url(#skinL)" if side == "L" else "url(#skinR)"
        stroke_attr = ""
        tat_col = "#c71c22"
        chain_fill, chain_stroke = "#5e5057", "#2e2429"
        fist_fill = "#e6dacd" if side == "L" else "#7d6c68"
        blade_fill, blade_stroke = "#2b2126", ""
        rim = '<path d="M250,92 C210,104 180,140 172,188 L142,272" fill="none" stroke="#ffad4d" stroke-width="5" stroke-linecap="round"/>' if side == "L" else ""
    elif style == "style2":
        fill = "#ebe4dc" if side == "L" else "#bfb5ad"
        stroke_attr = 'stroke="#140d14" stroke-width="8" stroke-linejoin="round"'
        tat_col = "#d6242a"
        chain_fill, chain_stroke = "#6e6873", "#140d14"
        fist_fill = fill
        blade_fill, blade_stroke = "#473c45", 'stroke="#140d14" stroke-width="7" stroke-linejoin="round"'
        rim = ""
    else:
        fill = "#0d0708"
        stroke_attr = ""
        tat_col = "#d62020"
        chain_fill, chain_stroke = "#261412", "#e6a947"
        fist_fill = "#0d0708"
        blade_fill, blade_stroke = "#0d0708", 'stroke="#e6a947" stroke-width="4" stroke-linejoin="round"'
        rim = '<path d="M250,92 C210,104 180,140 172,188 L142,272" fill="none" stroke="#f0e4d0" stroke-width="4.5" stroke-linecap="round"/>' if side == "L" else ""

    tat = f'<path d="M192,135 L242,158 L228,195 L178,172 Z" fill="{tat_col}"/>' if side == "L" else ""
    blade_svg = ""
    if with_blade:
        blade_svg = f"""
        <!-- Curved jagged Blade of Chaos gripped directly in fist at (155, 295) -->
        <g transform="translate(155,295) rotate(-132)">
          <path d="M-12,-14 L42,-22 L152,-52 C198,-58 238,-36 258,2 C220,16 184,26 138,34 L98,12 L42,22 L-12,14 Z"
                fill="{blade_fill}" {blade_stroke}/>
          <path d="M152,-52 C198,-58 238,-36 258,2 C220,16 184,26 138,34"
                fill="none" stroke="url(#bladeHot)" stroke-width="11" stroke-linecap="round" filter="url(#gf)"/>
          <path d="M88,-8 L155,-22 L195,-6" fill="none" stroke="#ffe47a" stroke-width="4" filter="url(#gf)"/>
        </g>"""

    flip_g = 'transform="translate(440,0) scale(-1,1)"' if side == "R" else ""
    return f"""
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="440" viewBox="0 0 440 440">
  {defs}
  <g {flip_g}>
    {blade_svg}
    <!-- Single seamless bent muscular arm: deltoid -> bicep -> bent forearm -> wrist -->
    <path d="M292,98 C258,76 205,94 182,142 L154,205 L128,278 L184,296 L216,222 L252,182 C288,168 312,124 292,98 Z"
          fill="{fill}" {stroke_attr}/>
    {tat}
    {rim}
    <!-- Wrapped iron forearm chains snug around forearm -->
    <g fill="{chain_fill}" stroke="{chain_stroke}" stroke-width="4.5">
      <rect x="136" y="214" width="66" height="16" rx="6" transform="rotate(18 169 222)"/>
      <rect x="128" y="236" width="66" height="16" rx="6" transform="rotate(18 161 244)"/>
      <rect x="120" y="258" width="64" height="16" rx="6" transform="rotate(18 152 266)"/>
    </g>
    <!-- Clenched fist directly overlapping wrist at (155, 295) -->
    <path d="M126,272 L182,288 L174,322 C164,332 136,332 122,318 L116,292 Z"
          fill="{fist_fill}" {stroke_attr}/>
  </g>
</svg>"""

def make_ares(style):
    defs = DEFS_MAP[style]
    if style == "style1":
        torso_fill, torso_st = "#1c080e", ""
        pauld_L, pauld_R = "#8c3b1b", "#632514"
        head_fill = "#1c080e"
        eye_fill, eye_st = "#fff2a6", ""
        jaw_outer, jaw_inner, jaw_st = "#e85417", "#ffb838", ""
        chest_fill, chest_trim = "#331116", "#e88a30"
    elif style == "style2":
        torso_fill, torso_st = "#3b1d24", 'stroke="#14090e" stroke-width="9" stroke-linejoin="round"'
        pauld_L, pauld_R = "#b85928", "#8f3f1d"
        head_fill = "#472126"
        eye_fill, eye_st = "#fff29e", 'stroke="#14090e" stroke-width="5"'
        jaw_outer, jaw_inner, jaw_st = "#f5641b", "#ffc947", 'stroke="#14090e" stroke-width="8" stroke-linejoin="round"'
        chest_fill, chest_trim = "#5e2a28", "#f09c3a"
    else:
        torso_fill, torso_st = "#0b0505", 'stroke="#e6a947" stroke-width="4" stroke-linejoin="round"'
        pauld_L, pauld_R = "#1a0909", "#140707"
        head_fill = "#0b0505"
        eye_fill, eye_st = "#ffe885", ""
        jaw_outer, jaw_inner, jaw_st = "#e6581c", "#ffd666", ""
        chest_fill, chest_trim = "#1f0a09", "#e6a947"

    body = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="820" viewBox="0 0 900 820">
  {defs}
  <!-- Blazing flame mane -->
  <path d="M300,295 C235,175 305,75 375,118 C395,42 465,18 485,98 C535,38 610,75 585,165 C650,135 660,235 585,305 Z"
        fill="#ff5e1a" filter="url(#gf)"/>
  <path d="M348,275 C315,185 375,118 422,142 C442,88 492,86 500,144 C542,114 582,165 542,275 Z" fill="#ffd24c"/>
  <!-- Spiked war-god shoulder blades -->
  <path d="M275,455 L95,285 L145,425 L230,395 L265,525 Z" fill="#1c080e"/>
  <path d="M625,455 L815,270 L765,420 L680,390 L635,525 Z" fill="#1c080e"/>
  <!-- Massive torso + thick neck (NO floating gap!) -->
  <path d="M130,820 L190,455 C235,380 325,340 450,340 C575,340 665,380 710,455 L770,820 Z" fill="{torso_fill}" {torso_st}/>
  <rect x="378" y="285" width="144" height="90" fill="{torso_fill}"/>
  <!-- Pauldrons -->
  <path d="M188,462 C222,388 300,350 366,346 L334,468 L198,502 Z" fill="{pauld_L}" {torso_st}/>
  <path d="M712,462 C678,388 600,350 534,346 L566,468 L702,502 Z" fill="{pauld_R}" {torso_st}/>
  <!-- Chest plate -->
  <polygon points="340,442 450,488 560,442 532,615 450,655 368,615" fill="{chest_fill}" {torso_st}/>
  <polygon points="365,462 450,498 535,462 520,485 450,518 380,485" fill="{chest_trim}"/>
  <!-- Dark glowing open-mouth throat cavity (revealed when jaw drops!) -->
  <rect x="384" y="275" width="132" height="68" rx="12" fill="#210508"/>
  <ellipse cx="450" cy="306" rx="46" ry="20" fill="#ff5514" opacity="0.55" filter="url(#gf)"/>
  <!-- Upper skull & brow -->
  <path d="M364,215 C370,148 410,126 450,126 C490,126 530,148 536,215 L528,288 L372,288 Z" fill="{head_fill}" {torso_st}/>
  <!-- Upper teeth line along bottom of upper skull -->
  <path d="M402,282 L498,282 L494,292 L406,292 Z" fill="#ffe8c2" opacity="0.9"/>
  <!-- Glowing eyes -->
  <polygon points="388,228 438,246 430,264 388,250" fill="{eye_fill}" {eye_st} filter="url(#gf)"/>
  <polygon points="512,228 462,246 470,264 512,250" fill="{eye_fill}" {eye_st} filter="url(#gf)"/>
</svg>"""

    jaw = f"""
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" viewBox="0 0 240 190">
  {defs}
  <!-- Single clean flaming beard + lower jaw -->
  <path d="M44,16 L196,16 L182,84 L120,168 L58,84 Z" fill="{jaw_outer}" {jaw_st} filter="url(#gf)"/>
  <path d="M64,18 L176,18 L164,72 L120,136 L76,72 Z" fill="{jaw_inner}"/>
  <path d="M78,16 L162,16 L154,32 L86,32 Z" fill="{head_fill}"/>
</svg>"""
    return body, jaw

def make_spear(style):
    if style == "style1":
        return """<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
          <rect x="120" y="38" width="400" height="14" fill="#2b191d"/>
          <polygon points="10,45 135,20 112,45 135,70" fill="#b8a9a2"/>
          <polygon points="10,45 135,20 112,45" fill="#f2e7dc"/>
          <path d="M128,45 L178,76 L156,52 L196,65 L146,45 Z" fill="#9e1920"/>
        </svg>"""
    elif style == "style2":
        return """<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
          <rect x="120" y="37" width="400" height="16" fill="#633a28" stroke="#140d14" stroke-width="5"/>
          <polygon points="10,45 138,18 114,45 138,72" fill="#e2e0e8" stroke="#140d14" stroke-width="6" stroke-linejoin="round"/>
          <path d="M128,45 L182,78 L158,52 L198,66 L146,45 Z" fill="#d6242a" stroke="#140d14" stroke-width="4.5" stroke-linejoin="round"/>
        </svg>"""
    else:
        return """<svg xmlns="http://www.w3.org/2000/svg" width="520" height="90" viewBox="0 0 520 90">
          <rect x="120" y="38" width="400" height="14" fill="#0c0606"/>
          <polygon points="10,45 135,20 112,45 135,70" fill="#0c0606" stroke="#e6a947" stroke-width="4"/>
          <path d="M128,45 L178,76 L156,52 L196,65 L146,45 Z" fill="#d62020"/>
        </svg>"""

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    for style in ["style1", "style2", "style3"]:
        out = ROOT / style
        ares_b, ares_j = make_ares(style)
        items = {
            "kratos_arm_L": make_arm(style, "L", False),
            "kratos_arm_R": make_arm(style, "R", False),
            "kratos_arm_L_blade": make_arm(style, "L", True),
            "kratos_arm_R_blade": make_arm(style, "R", True),
            "ares_body": ares_b,
            "ares_jaw": ares_j,
            "spear": make_spear(style),
        }
        for name, svg in items.items():
            w = int(re.search(r'width="(\d+)"', svg).group(1))
            h = int(re.search(r'height="(\d+)"', svg).group(1))
            page.set_viewport_size({"width": w, "height": h})
            page.set_content(f"<!doctype html><html><body style='margin:0;padding:0;background:transparent;width:{w}px;height:{h}px;overflow:hidden'>{svg}</body></html>")
            page.wait_for_timeout(50)
            page.screenshot(path=str(out / f"{name}.png"), omit_background=True, clip={"x": 0, "y": 0, "width": w, "height": h})
        print(f"Upgraded {style} rigs (7 parts)")
    browser.close()

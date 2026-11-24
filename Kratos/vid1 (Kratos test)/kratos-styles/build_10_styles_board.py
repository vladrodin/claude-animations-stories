#!/usr/bin/env python3
"""
Render a 5x2 (10-style) Art Direction Comparison Board of KRATOS.
Every style is genuinely different in proportions, head shape, linework, eye language,
and shading — all designed to be EASY TO ANIMATE for YouTube lore videos.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

OUT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles/board10")
OUT.mkdir(parents=True, exist_ok=True)

CW, CH = 460, 520

STYLES = []

# ------------------------------------------------------------------
# 1. DARK-CUTE SCULPTED CHIBI (Hollow Knight / Cult of the Lamb vibe)
# ------------------------------------------------------------------
STYLES.append(("01 · DARK-CUTE CHIBI", "Sculpted chibi head, moody shading, giant blades", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <radialGradient id="b1" cx="50%" cy="45%" r="60%"><stop offset="0%" stop-color="#3d1e2b"/><stop offset="100%" stop-color="#140c14"/></radialGradient>
    <filter id="g1"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="460" height="520" fill="url(#b1)"/>
  <!-- Giant stubby fiery blades -->
  <path d="M98,325 L48,245 C42,210 75,188 105,215 L125,295 Z" fill="#2b2129" stroke="#0d080d" stroke-width="7" stroke-linejoin="round"/>
  <path d="M48,245 C42,210 75,188 105,215" fill="none" stroke="#ff8c24" stroke-width="8" stroke-linecap="round" filter="url(#g1)"/>
  <path d="M362,325 L412,245 C418,210 385,188 355,215 L335,295 Z" fill="#2b2129" stroke="#0d080d" stroke-width="7" stroke-linejoin="round"/>
  <path d="M412,245 C418,210 385,188 355,215" fill="none" stroke="#ff8c24" stroke-width="8" stroke-linecap="round" filter="url(#g1)"/>
  <!-- Compact stubby heroic chibi torso + skirt -->
  <path d="M168,355 L148,455 L230,445 L312,455 L292,355 Z" fill="#a81c22" stroke="#0d080d" stroke-width="7" stroke-linejoin="round"/>
  <rect x="158" y="270" width="144" height="105" rx="34" fill="#dfd7cf" stroke="#0d080d" stroke-width="7"/>
  <path d="M235,272 L272,272 C292,272 300,288 300,305 L300,348 C300,365 288,373 272,373 L235,373 Z" fill="#b3a7a0"/>
  <path d="M166,282 L205,274 L224,335 L198,372 L166,348 Z" fill="#cf1f26"/>
  <rect x="160" y="346" width="140" height="24" rx="6" fill="#5e1417" stroke="#0d080d" stroke-width="6"/>
  <rect x="208" y="343" width="44" height="30" rx="5" fill="#e6a639" stroke="#0d080d" stroke-width="6"/>
  <!-- Stubby arms with chains -->
  <path d="M162,288 C126,294 106,315 104,344 L142,356 L165,325 Z" fill="#dfd7cf" stroke="#0d080d" stroke-width="7" stroke-linejoin="round"/>
  <path d="M298,288 C334,294 354,315 356,344 L318,356 L295,325 Z" fill="#b3a7a0" stroke="#0d080d" stroke-width="7" stroke-linejoin="round"/>
  <!-- Big Sculpted Chibi Head (squarish-rounded, moody shadow, glowing eyes!) -->
  <path d="M126,155 C126,82 168,58 230,58 C292,58 334,82 334,155 C334,232 292,268 230,268 C168,268 126,232 126,155 Z"
        fill="#ebe4dc" stroke="#0d080d" stroke-width="8"/>
  <path d="M238,60 C295,64 330,90 330,155 C330,228 292,264 234,266 L248,165 Z" fill="#b8aca5"/>
  <!-- Crimson stripe -->
  <path d="M155,74 C172,64 190,60 202,60 L204,242 L168,248 L152,185 Z" fill="#cf1f26"/>
  <!-- Moody dark eye-shadow mask + glowing fierce slit eyes -->
  <path d="M138,148 Q230,178 322,148 L314,195 Q230,214 146,195 Z" fill="#170e17"/>
  <polygon points="162,166 212,178 206,192 166,184" fill="#ffe680" filter="url(#g1)"/>
  <polygon points="298,166 248,178 254,192 294,184" fill="#ffe680" filter="url(#g1)"/>
  <!-- Tiny fierce frown + cute-sharp goatee -->
  <path d="M206,222 Q230,214 254,222" fill="none" stroke="#0d080d" stroke-width="6" stroke-linecap="round"/>
  <polygon points="198,236 230,248 262,236 250,276 230,288 210,276" fill="#1c131c" stroke="#0d080d" stroke-width="6" stroke-linejoin="round"/>
</svg>"""))

# ------------------------------------------------------------------
# 2. LINELESS GEOMETRIC PUPPET (Rover Explains / South Park / Kurzgesagt)
# ------------------------------------------------------------------
STYLES.append(("02 · GEOMETRIC PUPPET", "Rover / South Park lineless flat shapes + big eyes", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <linearGradient id="b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#222a40"/><stop offset="100%" stop-color="#3c2638"/></linearGradient>
    <filter id="ds2"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000" flood-opacity="0.35"/></filter>
  </defs>
  <rect width="460" height="520" fill="url(#b2)"/>
  <g filter="url(#ds2)">
    <!-- Simple geometric skirt & legs -->
    <rect x="165" y="375" width="130" height="90" rx="18" fill="#b8252a"/>
    <rect x="230" y="375" width="65" height="90" rx="18" fill="#8f1a20"/>
    <!-- Rounded trapezoid torso (zero outlines!) -->
    <rect x="148" y="235" width="164" height="158" rx="44" fill="#ebe3db"/>
    <path d="M230,235 L268,235 C292,235 312,255 312,279 L312,350 C312,374 292,393 268,393 L230,393 Z" fill="#cfc5bd"/>
    <path d="M156,248 L198,236 L220,315 L186,388 L152,360 Z" fill="#d9262c"/>
    <rect x="148" y="360" width="164" height="28" rx="8" fill="#631518"/>
    <rect x="206" y="356" width="48" height="36" rx="8" fill="#f2b238"/>
    <!-- Simple mitten-arms -->
    <rect x="102" y="255" width="52" height="122" rx="26" transform="rotate(14 128 316)" fill="#ebe3db"/>
    <rect x="306" y="255" width="52" height="122" rx="26" transform="rotate(-14 332 316)" fill="#cfc5bd"/>
    <rect x="92" y="325" width="52" height="20" rx="8" transform="rotate(14 118 335)" fill="#6d6875"/>
    <rect x="316" y="325" width="52" height="20" rx="8" transform="rotate(-14 342 335)" fill="#585361"/>
    <!-- Rounded-rectangle Rover/South-Park head -->
    <rect x="136" y="64" width="188" height="186" rx="54" fill="#f2ebe4"/>
    <path d="M230,64 L270,64 C300,64 324,88 324,118 L324,196 C324,226 300,250 270,250 L230,250 Z" fill="#d4cac2"/>
    <path d="M162,68 L196,64 L196,242 L162,236 Z" fill="#d9262c"/>
    <!-- Big overlapping South-Park / Rover oval eyes -->
    <ellipse cx="204" cy="154" rx="28" ry="34" fill="#ffffff"/>
    <ellipse cx="256" cy="154" rx="28" ry="34" fill="#ffffff"/>
    <circle cx="210" cy="158" r="8" fill="#18131c"/>
    <circle cx="250" cy="158" r="8" fill="#18131c"/>
    <!-- Thick flat angry geometric eyebrows -->
    <rect x="168" y="114" width="62" height="15" rx="6" transform="rotate(16 199 121)" fill="#241c24"/>
    <rect x="230" y="114" width="62" height="15" rx="6" transform="rotate(-16 261 121)" fill="#241c24"/>
    <!-- Simple expressive clenched teeth bar + flat goatee -->
    <rect x="196" y="200" width="68" height="18" rx="6" fill="#ffffff"/>
    <line x1="198" y1="209" x2="262" y2="209" stroke="#241c24" stroke-width="2.5"/>
    <path d="M196,220 L264,220 L254,256 C244,264 216,264 206,256 Z" fill="#241c24"/>
  </g>
</svg>"""))

# ------------------------------------------------------------------
# 3. SHARP ANGULAR PAPER-CUT (Samurai Jack / Genndy Tartakovsky)
# ------------------------------------------------------------------
STYLES.append(("03 · ANGULAR PAPER-CUT", "Samurai Jack lineless razor shapes & split shadow", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <linearGradient id="b3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#211224"/><stop offset="100%" stop-color="#a83820"/></linearGradient>
    <filter id="g3"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="460" height="520" fill="url(#b3)"/>
  <circle cx="230" cy="240" r="165" fill="#f08a35" opacity="0.22"/>
  <!-- Tall heroic V-taper silhouette, ZERO outlines -->
  <polygon points="158,365 130,500 230,480 330,500 302,365" fill="#8f171b"/>
  <polygon points="230,365 258,488 330,500 302,365" fill="#4f0b10"/>
  <polygon points="118,215 178,185 282,185 342,215 318,368 142,368" fill="#f0e7db"/>
  <polygon points="230,185 282,185 342,215 318,368 230,368" fill="#594a4d"/>
  <!-- Razor-sharp crimson tattoo -->
  <polygon points="132,208 182,186 216,258 185,305 206,368 164,368 148,295" fill="#cf1b22"/>
  <!-- Sharp angular arms -->
  <polygon points="118,215 80,295 102,388 142,380 132,302 152,248" fill="#f0e7db"/>
  <polygon points="342,215 380,295 358,388 318,380 328,302 308,248" fill="#594a4d"/>
  <!-- Belt -->
  <polygon points="142,348 318,348 324,382 136,382" fill="#4d1014"/>
  <polygon points="202,346 258,346 266,384 194,384" fill="#e8a438"/>
  <!-- Chiseled skull & razor jaw -->
  <polygon points="182,92 204,64 256,64 278,92 272,158 246,192 214,192 188,158" fill="#f0e7db"/>
  <polygon points="230,64 256,64 278,92 272,158 246,192 230,192" fill="#594a4d"/>
  <polygon points="190,78 214,65 218,165 198,178 188,132" fill="#cf1b22"/>
  <!-- Razor brow shadow + narrow glowing eyes -->
  <polygon points="184,114 230,130 276,114 274,132 230,144 186,132" fill="#1f1418"/>
  <polygon points="196,128 220,134 218,140 198,135" fill="#ffe68c" filter="url(#g3)"/>
  <polygon points="264,128 240,134 242,140 262,135" fill="#ffe68c" filter="url(#g3)"/>
  <polygon points="208,170 230,178 252,170 245,204 230,214 215,204" fill="#1f1418"/>
  <!-- Warm amber rim edge -->
  <polyline points="204,64 182,92 188,158" fill="none" stroke="#ffad4d" stroke-width="4"/>
  <polyline points="178,185 118,215 80,295 102,388" fill="none" stroke="#ffad4d" stroke-width="4"/>
</svg>"""))

# ------------------------------------------------------------------
# 4. RUBBERHOSE / BOUNCY NOODLE CARTOON (Adventure Time / Cuphead-lite)
# ------------------------------------------------------------------
STYLES.append(("04 · BOUNCY CARTOON", "Adventure Time / Cuphead thick ink & noodle limbs", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <rect width="460" height="520" fill="#293852"/>
  <circle cx="230" cy="260" r="175" fill="#f5b856" opacity="0.22"/>
  <!-- Bouncy rubberhose legs -->
  <path d="M192,385 Q182,438 178,478" fill="none" stroke="#140f17" stroke-width="26" stroke-linecap="round"/>
  <path d="M192,385 Q182,438 178,478" fill="none" stroke="#f0e8df" stroke-width="14" stroke-linecap="round"/>
  <path d="M268,385 Q278,438 282,478" fill="none" stroke="#140f17" stroke-width="26" stroke-linecap="round"/>
  <path d="M268,385 Q278,438 282,478" fill="none" stroke="#f0e8df" stroke-width="14" stroke-linecap="round"/>
  <!-- Curved noodle arms holding fiery cartoon blades! -->
  <path d="M168,268 Q102,262 96,326" fill="none" stroke="#140f17" stroke-width="28" stroke-linecap="round"/>
  <path d="M168,268 Q102,262 96,326" fill="none" stroke="#f0e8df" stroke-width="16" stroke-linecap="round"/>
  <path d="M292,268 Q358,262 364,326" fill="none" stroke="#140f17" stroke-width="28" stroke-linecap="round"/>
  <path d="M292,268 Q358,262 364,326" fill="none" stroke="#f0e8df" stroke-width="16" stroke-linecap="round"/>
  <!-- Big chunky cartoon fists -->
  <circle cx="96" cy="336" r="24" fill="#f0e8df" stroke="#140f17" stroke-width="6"/>
  <circle cx="364" cy="336" r="24" fill="#f0e8df" stroke="#140f17" stroke-width="6"/>
  <!-- Rounded pear-like hero torso -->
  <path d="M158,248 C158,205 190,192 230,192 C270,192 302,205 302,248 L292,368 L168,368 Z" fill="#f0e8df" stroke="#140f17" stroke-width="7"/>
  <path d="M170,210 L204,198 L222,285 L190,362 L166,340 Z" fill="#e62c32"/>
  <path d="M162,348 L298,348 L314,412 L146,412 Z" fill="#d4242a" stroke="#140f17" stroke-width="7" stroke-linejoin="round"/>
  <rect x="208" y="344" width="44" height="28" rx="6" fill="#ffbe3b" stroke="#140f17" stroke-width="6"/>
  <!-- Expressive rounded-bean cartoon head -->
  <ellipse cx="230" cy="142" rx="68" ry="74" fill="#f0e8df" stroke="#140f17" stroke-width="7"/>
  <path d="M180,84 L208,72 L210,198 L178,190 Z" fill="#e62c32"/>
  <!-- Big pie-cut / expressive cartoon eyes -->
  <ellipse cx="204" cy="138" rx="18" ry="24" fill="#ffffff" stroke="#140f17" stroke-width="5"/>
  <ellipse cx="256" cy="138" rx="18" ry="24" fill="#ffffff" stroke="#140f17" stroke-width="5"/>
  <circle cx="208" cy="140" r="8" fill="#140f17"/>
  <circle cx="252" cy="140" r="8" fill="#140f17"/>
  <circle cx="211" cy="136" r="3" fill="#ffffff"/>
  <circle cx="255" cy="136" r="3" fill="#ffffff"/>
  <!-- Thick angry comic brows -->
  <path d="M176,108 L224,124 M284,108 L236,124" stroke="#140f17" stroke-width="9" stroke-linecap="round"/>
  <!-- Wide shouting cartoon mouth -->
  <path d="M198,176 Q230,164 262,176 Q256,204 230,204 Q204,204 198,176 Z" fill="#52101a" stroke="#140f17" stroke-width="5"/>
  <path d="M204,178 Q230,170 256,178 L254,186 L206,186 Z" fill="#ffffff"/>
  <path d="M204,202 L230,210 L256,202 L248,228 L230,236 L212,228 Z" fill="#140f17"/>
</svg>"""))

# ------------------------------------------------------------------
# 5. DARKEST DUNGEON / MIGNOLA HEAVY-INK (Blacked-Out Eye Sockets!)
# ------------------------------------------------------------------
STYLES.append(("05 · DARKEST DUNGEON", "Heavy black ink pools, shadowed eye sockets, gritty", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <radialGradient id="b5" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#521614"/><stop offset="100%" stop-color="#0a0608"/></radialGradient>
    <filter id="g5"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="460" height="520" fill="url(#b5)"/>
  <!-- Massive heavy-ink hunched warrior silhouette -->
  <path d="M150,375 L125,495 L230,475 L335,495 L310,375 Z" fill="#6e1116" stroke="#080507" stroke-width="10" stroke-linejoin="round"/>
  <path d="M105,230 L165,180 L295,180 L355,230 L330,380 L130,380 Z" fill="#cfc4b8" stroke="#080507" stroke-width="10" stroke-linejoin="round"/>
  <!-- Deep pitch-black Mignola ink shadow covering right 55% + under-pecs -->
  <path d="M225,180 L295,180 L355,230 L330,380 L215,380 L240,265 Z" fill="#080507"/>
  <path d="M135,275 L220,285 L215,305 L140,295 Z" fill="#080507"/>
  <!-- Hatching lines -->
  <path d="M152,320 L185,308 M156,336 L190,324 M160,352 L192,340" stroke="#080507" stroke-width="4.5"/>
  <!-- Blood-crimson tattoo -->
  <path d="M122,216 L176,184 L208,265 L178,318 L195,375 L155,375 L138,295 Z" fill="#a8131a"/>
  <!-- Massive heavy-ink arms -->
  <path d="M105,230 L68,315 L98,412 L144,402 L130,318 L146,260 Z" fill="#cfc4b8" stroke="#080507" stroke-width="9" stroke-linejoin="round"/>
  <path d="M355,230 L392,315 L362,412 L316,402 L330,318 L314,260 Z" fill="#080507" stroke="#080507" stroke-width="9" stroke-linejoin="round"/>
  <!-- Belt -->
  <rect x="132" y="352" width="196" height="34" fill="#2b080a" stroke="#080507" stroke-width="8"/>
  <polygon points="198,348 262,348 270,390 190,390" fill="#c9892e" stroke="#080507" stroke-width="8"/>
  <!-- Jagged gaunt Darkest Dungeon head with BLACKED-OUT EYE SOCKETS! -->
  <path d="M174,108 L196,68 L264,68 L286,108 L278,180 L248,214 L212,214 L182,180 Z" fill="#cfc4b8" stroke="#080507" stroke-width="10" stroke-linejoin="round"/>
  <path d="M232,68 L264,68 L286,108 L278,180 L248,214 L228,214 Z" fill="#080507"/>
  <path d="M184,84 L212,72 L214,185 L190,194 Z" fill="#a8131a"/>
  <!-- Signature Darkest Dungeon deep black shadowed eye sockets + tiny piercing glowing pupils -->
  <polygon points="180,118 230,136 280,118 274,158 230,164 186,158" fill="#080507"/>
  <circle cx="206" cy="142" r="4.5" fill="#ffd966" filter="url(#g5)"/>
  <circle cx="254" cy="142" r="4.5" fill="#ffd966" filter="url(#g5)"/>
  <!-- Grim jaw shadow & goatee -->
  <path d="M202,186 L258,186 L248,224 L230,236 L212,224 Z" fill="#080507"/>
</svg>"""))

# ------------------------------------------------------------------
# 6. MINIMAL BEAN / WALLACE-EVOLVED (Ultra-Fast Production!)
# ------------------------------------------------------------------
STYLES.append(("06 · MINIMAL BEAN", "Wallace / Extra Credits upgraded — fastest to animate", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <rect width="460" height="520" fill="#2e2733"/>
  <ellipse cx="230" cy="458" rx="108" ry="18" fill="#17131a"/>
  <!-- Simple fiery swords at sides -->
  <path d="M115,355 L68,285 L94,272 L134,340 Z" fill="#3a323d" stroke="#141017" stroke-width="5" stroke-linejoin="round"/>
  <path d="M68,285 L94,272" stroke="#ff8024" stroke-width="6" stroke-linecap="round"/>
  <path d="M345,355 L392,285 L366,272 L326,340 Z" fill="#3a323d" stroke="#141017" stroke-width="5" stroke-linejoin="round"/>
  <path d="M392,285 L366,272" stroke="#ff8024" stroke-width="6" stroke-linecap="round"/>
  <!-- Single capsule bean body! -->
  <rect x="150" y="102" width="160" height="335" rx="80" fill="#f2ece6" stroke="#141017" stroke-width="7"/>
  <!-- Crimson iconic stripe down capsule -->
  <path d="M174,120 C186,110 200,105 212,104 L212,355 L172,355 Z" fill="#d92329"/>
  <!-- Spartan red skirt on bottom of capsule -->
  <path d="M152,345 L308,345 L308,395 C308,425 275,440 230,440 C185,440 152,425 152,395 Z" fill="#b81f24" stroke="#141017" stroke-width="7"/>
  <rect x="208" y="340" width="44" height="24" rx="5" fill="#f0b035" stroke="#141017" stroke-width="5"/>
  <!-- Simple expressive dot eyes + angry V-brows + goatee -->
  <circle cx="204" cy="182" r="9" fill="#141017"/>
  <circle cx="256" cy="182" r="9" fill="#141017"/>
  <path d="M184,160 L220,174 M276,160 L240,174" stroke="#141017" stroke-width="7" stroke-linecap="round"/>
  <path d="M210,214 Q230,204 250,214" fill="none" stroke="#141017" stroke-width="5" stroke-linecap="round"/>
  <path d="M206,224 L254,224 L244,248 L230,256 L216,248 Z" fill="#141017"/>
  <!-- Cute tiny stick/pill hands -->
  <circle cx="128" cy="348" r="20" fill="#f2ece6" stroke="#141017" stroke-width="6"/>
  <circle cx="332" cy="348" r="20" fill="#f2ece6" stroke="#141017" stroke-width="6"/>
</svg>"""))

# ------------------------------------------------------------------
# 7. MODERN ARCADE VECTOR (Story Arcade evolved + glowing accents)
# ------------------------------------------------------------------
STYLES.append(("07 · ARCADE VECTOR", "Story Arcade evolved — sleek gradients & neon glow", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <linearGradient id="b7" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b101f"/><stop offset="100%" stop-color="#1e2842"/></linearGradient>
    <linearGradient id="sk7" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dce2eb"/><stop offset="100%" stop-color="#8b95a6"/></linearGradient>
    <filter id="g7"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="460" height="520" fill="url(#b7)"/>
  <!-- Subtle arcade HUD accent -->
  <rect x="22" y="22" width="142" height="24" rx="4" fill="#0d1526" stroke="#47b2ff" stroke-width="1.5" opacity="0.8"/>
  <rect x="30" y="30" width="88" height="8" rx="2" fill="#ff5e24"/>
  <!-- Sleek geometric vector torso -->
  <path d="M160,360 L142,475 L318,475 L300,360 Z" fill="#7a1924" stroke="#0c111c" stroke-width="5"/>
  <path d="M135,220 L185,190 L275,190 L325,220 L302,362 L158,362 Z" fill="url(#sk7)" stroke="#0c111c" stroke-width="5" stroke-linejoin="round"/>
  <path d="M148,212 L192,192 L222,272 L190,360 L158,360 Z" fill="#d92332"/>
  <!-- Glowing molten forearm rings -->
  <rect x="98" y="232" width="44" height="145" rx="16" fill="url(#sk7)" stroke="#0c111c" stroke-width="5"/>
  <rect x="318" y="232" width="44" height="145" rx="16" fill="url(#sk7)" stroke="#0c111c" stroke-width="5"/>
  <line x1="100" y1="322" x2="140" y2="322" stroke="#ff7a24" stroke-width="6" filter="url(#g7)"/>
  <line x1="320" y1="322" x2="360" y2="322" stroke="#ff7a24" stroke-width="6" filter="url(#g7)"/>
  <!-- Geometric belt -->
  <rect x="154" y="346" width="152" height="26" rx="4" fill="#1b2233" stroke="#0c111c" stroke-width="4"/>
  <rect x="206" y="342" width="48" height="34" rx="4" fill="#f0a835" stroke="#0c111c" stroke-width="4"/>
  <!-- Sleek angular-oval vector head -->
  <rect x="174" y="72" width="112" height="128" rx="36" fill="url(#sk7)" stroke="#0c111c" stroke-width="5"/>
  <path d="M192,74 L216,74 L216,196 L192,190 Z" fill="#d92332"/>
  <!-- Neon glowing arcade eyes -->
  <polygon points="188,128 220,136 218,146 190,140" fill="#ffdf73" filter="url(#g7)"/>
  <polygon points="272,128 240,136 242,146 270,140" fill="#ffdf73" filter="url(#g7)"/>
  <path d="M206,174 L230,182 L254,174 L246,204 L230,212 L214,204 Z" fill="#182030"/>
</svg>"""))

# ------------------------------------------------------------------
# 8. CHIBI-ANIME / NENDOROID CEL (MapleStory / Anime Chibi!)
# ------------------------------------------------------------------
STYLES.append(("08 · ANIME CHIBI CEL", "Thin anime ink, sharp anime eyes & glossy cel shine", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <linearGradient id="b8" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d2442"/><stop offset="100%" stop-color="#61283b"/></linearGradient>
  </defs>
  <rect width="460" height="520" fill="url(#b8)"/>
  <!-- Compact anime-chibi body (1:2.4 ratio, thin crisp 3.5px ink) -->
  <path d="M174,365 L154,462 L230,450 L306,462 L286,365 Z" fill="#c7242c" stroke="#1c121f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M168,268 C178,248 282,248 292,268 L286,370 L174,370 Z" fill="#f7f1eb" stroke="#1c121f" stroke-width="4"/>
  <path d="M235,258 C268,258 286,264 290,270 L284,368 L235,368 Z" fill="#d9cfc9"/>
  <path d="M174,264 L206,256 L224,318 L200,368 L174,352 Z" fill="#e0242c"/>
  <rect x="172" y="348" width="116" height="22" rx="4" fill="#6b181f" stroke="#1c121f" stroke-width="3.5"/>
  <polygon points="210,346 250,346 256,374 204,374" fill="#f5b83d" stroke="#1c121f" stroke-width="3.5"/>
  <!-- Anime-chibi arms -->
  <path d="M168,274 L126,338 L156,354 L182,306 Z" fill="#f7f1eb" stroke="#1c121f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M292,274 L334,338 L304,354 L278,306 Z" fill="#d9cfc9" stroke="#1c121f" stroke-width="4" stroke-linejoin="round"/>
  <!-- Big expressive Anime-Chibi Head with pointed chin -->
  <path d="M132,155 C132,78 172,56 230,56 C288,56 328,78 328,155 C328,215 288,252 230,264 C172,252 132,215 132,155 Z"
        fill="#f7f1eb" stroke="#1c121f" stroke-width="4.5"/>
  <!-- Glossy anime cranium highlight -->
  <ellipse cx="195" cy="86" rx="28" ry="11" transform="rotate(-18 195 86)" fill="#ffffff" opacity="0.8"/>
  <!-- Crimson stripe -->
  <path d="M158,74 C174,64 190,59 202,58 L204,248 L172,238 L154,185 Z" fill="#e0242c"/>
  <!-- Sharp anime eyes with amber iris + white specular shine! -->
  <g>
    <path d="M156,154 L212,168 L206,196 L160,188 Z" fill="#ffffff" stroke="#1c121f" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="188" cy="176" rx="13" ry="15" fill="#d97a1e"/>
    <circle cx="188" cy="178" r="7" fill="#1c121f"/>
    <circle cx="182" cy="170" r="4.5" fill="#ffffff"/>
    <path d="M304,154 L248,168 L254,196 L300,188 Z" fill="#ffffff" stroke="#1c121f" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="272" cy="176" rx="13" ry="15" fill="#d97a1e"/>
    <circle cx="272" cy="178" r="7" fill="#1c121f"/>
    <circle cx="266" cy="170" r="4.5" fill="#ffffff"/>
  </g>
  <!-- Sharp anime furrowed brows -->
  <path d="M152,138 L216,158 M308,138 L244,158" stroke="#1c121f" stroke-width="6.5" stroke-linecap="round"/>
  <!-- Small sharp nose + anime scowl + goatee -->
  <path d="M228,198 L224,208 L232,208" fill="none" stroke="#1c121f" stroke-width="3"/>
  <path d="M210,224 Q230,217 250,224" fill="none" stroke="#1c121f" stroke-width="4" stroke-linecap="round"/>
  <polygon points="204,242 230,252 256,242 244,274 230,282 216,274" fill="#261c29" stroke="#1c121f" stroke-width="3.5" stroke-linejoin="round"/>
</svg>"""))

# ------------------------------------------------------------------
# 9. GREEK RED-FIGURE VASE / MYTHIC WOODBLOCK
# ------------------------------------------------------------------
STYLES.append(("09 · GREEK VASE INK", "Terracotta, obsidian & gold — unmistakable identity", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <linearGradient id="b9" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c95d28"/><stop offset="100%" stop-color="#e39d52"/></linearGradient>
    <filter id="g9"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="460" height="520" fill="url(#b9)"/>
  <circle cx="230" cy="240" r="165" fill="none" stroke="#120908" stroke-width="6" stroke-dasharray="18 10" opacity="0.5"/>
  <!-- Top & bottom Greek border -->
  <rect x="0" y="0" width="460" height="22" fill="#120908"/>
  <rect x="0" y="498" width="460" height="22" fill="#120908"/>
  <!-- Obsidian vase-figure silhouette with engraved gold/ivory inner lines -->
  <path d="M156,365 L132,485 L230,470 L328,485 L304,365 Z" fill="#120908" stroke="#f0c878" stroke-width="3"/>
  <path d="M118,220 C145,186 315,186 342,220 L318,368 L142,368 Z" fill="#120908"/>
  <path d="M132,212 L182,190 L216,262 L186,312 L202,366 L160,366 L146,296 Z" fill="#c71d1d"/>
  <path d="M158,262 Q192,276 222,262 M238,262 Q268,276 302,262" fill="none" stroke="#f0c878" stroke-width="3"/>
  <!-- Arms -->
  <path d="M118,220 L78,305 L104,392 L144,382 L134,308 L150,255 Z" fill="#120908" stroke="#f0c878" stroke-width="2.5"/>
  <path d="M342,220 L382,305 L356,392 L316,382 L326,308 L310,255 Z" fill="#120908" stroke="#f0c878" stroke-width="2.5"/>
  <!-- Gold belt -->
  <rect x="142" y="346" width="176" height="28" fill="#120908" stroke="#f0c878" stroke-width="4"/>
  <rect x="204" y="344" width="52" height="32" fill="#f0c878"/>
  <!-- Head silhouette with fiery gold eyes & crimson stripe -->
  <path d="M178,104 C178,66 202,54 230,54 C258,54 282,66 282,104 L274,174 L248,204 L212,204 L186,174 Z" fill="#120908" stroke="#f0c878" stroke-width="3"/>
  <path d="M190,68 L214,58 L216,178 L194,186 Z" fill="#c71d1d"/>
  <polygon points="194,122 222,132 218,142 196,134" fill="#ffe885" filter="url(#g9)"/>
  <polygon points="266,122 238,132 242,142 264,134" fill="#ffe885" filter="url(#g9)"/>
  <path d="M210,174 Q230,168 250,174" fill="none" stroke="#f0c878" stroke-width="3"/>
</svg>"""))

# ------------------------------------------------------------------
# 10. PAPER-CRAFT / SKETCHY CUTOUT (Don't Starve / Handmade Tactile)
# ------------------------------------------------------------------
STYLES.append(("10 · HANDMADE CUTOUT", "Don't Starve sketchy ink + layered paper drop shadows", f"""
<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 460 520">
  <defs>
    <filter id="pap"><feDropShadow dx="4" dy="7" stdDeviation="4" flood-color="#000" flood-opacity="0.55"/></filter>
    <linearGradient id="b10" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#383028"/><stop offset="100%" stop-color="#1f1a15"/></linearGradient>
  </defs>
  <rect width="460" height="520" fill="url(#b10)"/>
  <!-- Subtle parchment grid texture feel -->
  <rect x="24" y="24" width="412" height="472" rx="10" fill="#473d33" opacity="0.45"/>
  <!-- Layered paper-cut pieces with individual drop shadows (handmade puppet feel!) -->
  <g filter="url(#pap)">
    <path d="M158,358 L138,478 L228,462 L322,478 L302,358 Z" fill="#9c2c28" stroke="#1c1714" stroke-width="5" stroke-linejoin="round"/>
  </g>
  <g filter="url(#pap)">
    <path d="M126,232 L82,316 L112,386 L152,374 L142,308 L156,262 Z" fill="#ded4c5" stroke="#1c1714" stroke-width="5" stroke-linejoin="round"/>
    <path d="M334,232 L378,316 L348,386 L308,374 L318,308 L304,262 Z" fill="#c4b8a8" stroke="#1c1714" stroke-width="5" stroke-linejoin="round"/>
  </g>
  <g filter="url(#pap)">
    <path d="M138,224 C162,196 298,196 322,224 L306,368 L154,368 Z" fill="#e6dccd" stroke="#1c1714" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M150,214 L192,198 L220,274 L188,364 L154,364 Z" fill="#b82c26"/>
    <!-- Sketchy cross-hatch pen lines -->
    <path d="M254,235 L292,222 M258,252 L296,238 M262,268 L298,256 M258,310 L292,300" stroke="#1c1714" stroke-width="2.5" opacity="0.6"/>
    <rect x="150" y="346" width="160" height="26" fill="#52201b" stroke="#1c1714" stroke-width="4.5"/>
    <rect x="206" y="342" width="48" height="34" fill="#d49c42" stroke="#1c1714" stroke-width="4.5"/>
  </g>
  <g filter="url(#pap)">
    <!-- Slightly oversized sketchy Don't-Starve-inspired head -->
    <path d="M154,142 C152,76 186,58 230,58 C274,58 308,76 306,142 C304,196 276,226 230,230 C184,226 156,196 154,142 Z"
          fill="#ebe2d3" stroke="#1c1714" stroke-width="6"/>
    <path d="M174,74 L204,62 L206,216 L176,204 Z" fill="#b82c26"/>
    <!-- Hand-drawn sketchy eyes with dark bags underneath -->
    <ellipse cx="200" cy="144" rx="18" ry="15" fill="#fffaf0" stroke="#1c1714" stroke-width="4.5"/>
    <ellipse cx="260" cy="144" rx="18" ry="15" fill="#fffaf0" stroke="#1c1714" stroke-width="4.5"/>
    <circle cx="202" cy="145" r="5" fill="#1c1714"/>
    <circle cx="258" cy="145" r="5" fill="#1c1714"/>
    <path d="M176,120 L220,134 M284,120 L240,134" stroke="#1c1714" stroke-width="6" stroke-linecap="round"/>
    <path d="M188,168 Q200,174 212,168 M248,168 Q260,174 272,168" fill="none" stroke="#1c1714" stroke-width="2.5" opacity="0.6"/>
    <path d="M204,192 Q230,182 256,192" fill="none" stroke="#1c1714" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M202,202 L258,202 L248,236 L230,246 L212,236 Z" fill="#1c1714"/>
  </g>
</svg>"""))

# Render all 10 cards via Playwright Chrome
cards = []
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.set_viewport_size({"width": CW, "height": CH})
    for idx, (title, sub, svg) in enumerate(STYLES, 1):
        page.set_content(f"<!doctype html><html><body style='margin:0;padding:0;width:{CW}px;height:{CH}px;overflow:hidden'>{svg}</body></html>")
        page.wait_for_timeout(45)
        out_p = OUT / f"card_{idx:02d}.png"
        page.screenshot(path=str(out_p), clip={"x": 0, "y": 0, "width": CW, "height": CH})
        cards.append((title, sub, out_p))
    browser.close()

# Assemble 5x2 labeled Studio Style Board
FONT_T = ImageFont.truetype("/System/Library/Fonts/Supplemental/Copperplate.ttc", 22)
FONT_S = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 14)
FONT_H = ImageFont.truetype("/System/Library/Fonts/Supplemental/Copperplate.ttc", 36)

COLS, ROWS = 5, 2
PAD, LABEL_H, HEADER_H = 18, 56, 76
TW, TH = 360, 407
BW = COLS * TW + (COLS + 1) * PAD
BH = HEADER_H + ROWS * (TH + LABEL_H) + (ROWS + 1) * PAD

board = Image.new("RGB", (BW, BH), (12, 11, 16))
draw = ImageDraw.Draw(board)
draw.text((PAD, 20), "10 EASY-TO-ANIMATE CHARACTER STYLES  ·  KRATOS STYLE BOARD", font=FONT_H, fill=(246, 232, 202))

for i, (title, sub, pth) in enumerate(cards):
    r, c = divmod(i, COLS)
    x = PAD + c * (TW + PAD)
    y = HEADER_H + PAD + r * (TH + LABEL_H + PAD)
    im = Image.open(pth).convert("RGB").resize((TW, TH), Image.LANCZOS)
    board.paste(im, (x, y))
    draw.rectangle([x, y, x + TW, y + TH], outline=(58, 52, 68), width=2)
    draw.rectangle([x, y + TH, x + TW, y + TH + LABEL_H], fill=(22, 20, 30))
    draw.text((x + 12, y + TH + 8), title, font=FONT_T, fill=(245, 212, 138))
    draw.text((x + 12, y + TH + 34), sub, font=FONT_S, fill=(182, 174, 166))

out_board = OUT / "kratos_10_styles_board.jpg"
board.save(out_board, quality=93)
print("Saved 10-style board ->", out_board, board.size)

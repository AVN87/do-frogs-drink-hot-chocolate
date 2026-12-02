/* ============================================================
   Hand-drawn SVG art in the style of John Martz:
   flat shapes, warm paper palette, tiny dot eyes, soft smiles.
   ============================================================ */

const COL = {
  ink: "#2F2B26",
  brown: "#6B3D24",
  cream: "#FBF5E5",
  paper: "#F7F0DF",
  orange: "#EF6A2E",
  orangeDeep: "#D9531E",
  yellow: "#F3CF6C",
  yellowDeep: "#E4B84B",
  sage: "#B8C9A5",
  green: "#8FBE99",
  greenDeep: "#6C9D77",
  teal: "#4F8C8B",
  tealDeep: "#356B6B",
  grey: "#7E8E8C",
  greyDark: "#5C6B69",
  snow: "#FDFBF4",
  sky: "#CBDCD3",
  red: "#D9542B"
};

function shadow(cx = 200, cy = 352, rx = 92, ry = 13, o = 0.1) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${COL.ink}" opacity="${o}"/>`;
}

function smile(cx, cy, w = 40, stroke = COL.ink, sw = 4) {
  return `<path d="M${cx - w / 2} ${cy} Q${cx} ${cy + w * 0.42} ${cx + w / 2} ${cy}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;
}

function eye(cx, cy, r = 6, color = COL.ink) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/><circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.3}" fill="#fff" opacity=".75"/>`;
}

function closedEye(cx, cy, w = 16, stroke = COL.ink, sw = 3) {
  return `<path d="M${cx - w / 2} ${cy} Q${cx} ${cy + 6} ${cx + w / 2} ${cy}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;
}

/* ---------------- ANIMAL PORTRAITS (400 × 400) ---------------- */

const ANIMAL_ART = {
  frog(opts = {}) {
    const scarf = opts.scarf ? `
      <path d="M126 214 Q200 238 274 214 L278 246 Q200 270 122 246 Z" fill="#4F8C8B"/>
      <path d="M132 224 Q200 246 268 224" stroke="#7EB3AE" stroke-width="5" fill="none" opacity=".65"/>
      <path d="M150 236 Q150 300 132 340 L166 346 Q182 296 180 240Z" fill="#4F8C8B"/>
      <path d="M152 282 Q156 310 146 334" stroke="#7EB3AE" stroke-width="4" fill="none" opacity=".55"/>
    ` : "";
    return `
      ${shadow()}
      <path d="M200 94 C157 94 126 132 122 178 C118 226 112 282 139 318 C164 351 236 351 261 318 C288 282 282 226 278 178 C274 132 243 94 200 94Z" fill="#D8DB4F"/>
      <ellipse cx="200" cy="252" rx="60" ry="78" fill="#E9E87C" opacity=".8"/>
      <circle cx="158" cy="119" r="33" fill="#FFFDF4"/>
      <circle cx="242" cy="119" r="33" fill="#FFFDF4"/>
      ${eye(163, 124, 8)}${eye(237, 124, 8)}
      <path d="M158 186 Q200 218 242 186" fill="none" stroke="#3B3A2A" stroke-width="5" stroke-linecap="round"/>
      <path d="M134 248 Q112 284 126 318" stroke="#C9CE3F" stroke-width="23" fill="none" stroke-linecap="round"/>
      <path d="M266 248 Q288 284 274 318" stroke="#C9CE3F" stroke-width="23" fill="none" stroke-linecap="round"/>
      <ellipse cx="148" cy="336" rx="31" ry="13" fill="#C9CE3F" transform="rotate(-12 148 336)"/>
      <ellipse cx="252" cy="336" rx="31" ry="13" fill="#C9CE3F" transform="rotate(12 252 336)"/>
      <path d="M130 332 l-13 -8 M138 340 l-15 2 M270 332 l13 -8 M262 340 l15 2" stroke="#AEB42F" stroke-width="3" stroke-linecap="round"/>
      ${scarf}
    `;
  },

  penguin() {
    return `
      ${shadow(200, 352, 88)}
      <ellipse cx="200" cy="240" rx="78" ry="116" fill="#35403F"/>
      <ellipse cx="200" cy="260" rx="51" ry="87" fill="#FBF6E7"/>
      <circle cx="200" cy="143" r="53" fill="#35403F"/>
      <path d="M152 162 Q160 138 178 140 Q170 158 168 174Z" fill="#F0A23C"/>
      <path d="M248 162 Q240 138 222 140 Q230 158 232 174Z" fill="#F0A23C"/>
      <circle cx="181" cy="139" r="4.5" fill="#FBF6E7"/>
      <circle cx="219" cy="139" r="4.5" fill="#FBF6E7"/>
      <path d="M200 157 L217 170 L200 184 L183 170Z" fill="#E8812E"/>
      <path d="M126 212 Q104 270 132 310" stroke="#35403F" stroke-width="24" fill="none" stroke-linecap="round"/>
      <path d="M274 212 Q296 270 268 310" stroke="#35403F" stroke-width="24" fill="none" stroke-linecap="round"/>
      <ellipse cx="166" cy="349" rx="27" ry="11" fill="#E8812E"/>
      <ellipse cx="234" cy="349" rx="27" ry="11" fill="#E8812E"/>
      ${smile(200, 195, 22, "#35403F", 3)}
    `;
  },

  butterfly() {
    return `
      <g transform="translate(0 8)">
        ${shadow(200, 362, 104, 12, 0.09)}
        <path d="M196 212 C158 130 86 92 64 142 C44 190 100 236 190 244Z" fill="#F08A24" stroke="#2E2A26" stroke-width="8" stroke-linejoin="round"/>
        <path d="M204 212 C242 130 314 92 336 142 C356 190 300 236 210 244Z" fill="#F08A24" stroke="#2E2A26" stroke-width="8" stroke-linejoin="round"/>
        <path d="M192 244 C150 270 92 310 108 342 C124 374 178 330 202 266Z" fill="#F08A24" stroke="#2E2A26" stroke-width="8" stroke-linejoin="round"/>
        <path d="M208 244 C250 270 308 310 292 342 C276 374 222 330 198 266Z" fill="#F08A24" stroke="#2E2A26" stroke-width="8" stroke-linejoin="round"/>
        <path d="M104 154 C128 154 166 190 190 220 M296 154 C272 154 234 190 210 220 M128 318 C154 292 180 266 196 246 M272 318 C246 292 220 266 204 246" stroke="#2E2A26" stroke-width="4" fill="none" opacity=".85"/>
        <g fill="#FBF5E5">
          <circle cx="86" cy="150" r="4"/><circle cx="100" cy="132" r="3"/><circle cx="120" cy="112" r="3"/>
          <circle cx="314" cy="150" r="4"/><circle cx="300" cy="132" r="3"/><circle cx="280" cy="112" r="3"/>
          <circle cx="122" cy="344" r="3"/><circle cx="146" cy="352" r="3"/><circle cx="278" cy="344" r="3"/><circle cx="254" cy="352" r="3"/>
        </g>
        <ellipse cx="200" cy="230" rx="12" ry="62" fill="#2E2A26"/>
        <circle cx="200" cy="164" r="19" fill="#2E2A26"/>
        <path d="M190 150 Q178 124 162 120 M210 150 Q222 124 238 120" stroke="#2E2A26" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="160" cy="119" r="5" fill="#2E2A26"/><circle cx="240" cy="119" r="5" fill="#2E2A26"/>
        ${eye(194, 162, 3.5, "#FBF5E5")}${eye(206, 162, 3.5, "#FBF5E5")}
      </g>
    `;
  },

  fox() {
    return `
      ${shadow(200, 352, 92)}
      <path d="M252 330 C326 320 350 250 330 190 C318 154 294 140 278 154 C312 194 314 260 248 292Z" fill="#F4EFE3"/>
      <ellipse cx="200" cy="282" rx="74" ry="76" fill="#F6F1E4"/>
      <circle cx="200" cy="194" r="55" fill="#F6F1E4"/>
      <path d="M158 168 L148 104 L192 140Z" fill="#F6F1E4"/>
      <path d="M242 168 L252 104 L208 140Z" fill="#F6F1E4"/>
      <path d="M162 154 L157 122 L180 142Z" fill="#D9772F"/>
      <path d="M238 154 L243 122 L220 142Z" fill="#D9772F"/>
      ${eye(182, 194, 4.5)}${eye(218, 194, 4.5)}
      <ellipse cx="200" cy="216" rx="8" ry="6" fill="#3B332C"/>
      ${closedEye(200, 230, 16, "#3B332C", 3)}
      <path d="M170 242 Q200 258 230 242" fill="none" stroke="#E6DECD" stroke-width="10" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="164" cy="346" rx="20" ry="9" fill="#E6DECD"/>
      <ellipse cx="236" cy="346" rx="20" ry="9" fill="#E6DECD"/>
    `;
  },

  turtle() {
    return `
      ${shadow(210, 350, 110)}
      <path d="M92 258 C96 184 156 142 214 142 C278 142 326 190 330 258 C330 288 306 302 274 302 L146 302 C112 302 92 288 92 258Z" fill="#8B9B6B"/>
      <path d="M100 272 C150 250 280 250 324 272 C318 294 296 304 270 304 L150 304 C120 304 104 292 100 272Z" fill="#7B8B5C"/>
      <g stroke="#6B7A4C" stroke-width="3.5" fill="none" opacity=".85">
        <path d="M150 156 L126 216 L148 272 M214 146 L210 214 L222 278 M278 156 L300 216 L284 272 M132 196 L210 188 L292 198 M142 246 L210 238 L286 246"/>
      </g>
      <ellipse cx="330" cy="268" rx="34" ry="25" fill="#C9CE6B"/>
      <circle cx="342" cy="260" r="4" fill="#3B3A2A"/>
      ${smile(344, 274, 18, "#3B3A2A", 3)}
      <path d="M132 300 Q124 332 108 342 M168 304 Q166 334 156 344 M246 304 Q252 334 260 344 M286 300 Q298 326 312 338" stroke="#C9CE6B" stroke-width="17" fill="none" stroke-linecap="round"/>
    `;
  },

  polarBear(opts = {}) {
    const hat = opts.hat ? `
      <path d="M150 118 C150 88 174 70 200 70 C226 70 250 88 250 118Z" fill="#F3CF6C"/>
      <rect x="142" y="112" width="116" height="14" rx="7" fill="#E4B84B"/>
    ` : "";
    return `
      ${shadow(200, 352, 96)}
      <ellipse cx="200" cy="278" rx="78" ry="84" fill="#F8F3E6"/>
      <circle cx="200" cy="181" r="54" fill="#F8F3E6"/>
      <circle cx="158" cy="146" r="16" fill="#F8F3E6"/>
      <circle cx="242" cy="146" r="16" fill="#F8F3E6"/>
      <circle cx="158" cy="146" r="8" fill="#E8DFCB"/>
      <circle cx="242" cy="146" r="8" fill="#E8DFCB"/>
      ${hat}
      ${eye(182, 181, 5)}${eye(218, 181, 5)}
      <ellipse cx="200" cy="205" rx="10" ry="7" fill="#2E2B27"/>
      ${smile(200, 218, 24, "#2E2B27", 3)}
      <ellipse cx="158" cy="346" rx="28" ry="12" fill="#EFE7D6"/>
      <ellipse cx="242" cy="346" rx="28" ry="12" fill="#EFE7D6"/>
      <path d="M126 272 Q112 306 126 330 M274 272 Q288 306 274 330" stroke="#EFE7D6" stroke-width="22" fill="none" stroke-linecap="round"/>
    `;
  },

  whale() {
    return `
      ${shadow(210, 340, 130, 12, 0.09)}
      <path d="M78 248 C84 192 150 158 240 160 C318 162 360 198 366 234 C370 272 322 296 246 296 C168 296 88 288 78 248Z" fill="#7E8E8C"/>
      <path d="M96 264 C150 286 300 288 352 250 C356 278 316 298 246 298 C178 298 112 290 88 268Z" fill="#DDE4D8" opacity=".65"/>
      <path d="M84 244 C54 220 38 248 62 264 C76 272 86 260 88 252Z" fill="#6C7C7A"/>
      <path d="M86 236 C66 214 54 222 58 240 C62 254 74 252 82 246Z" fill="#6C7C7A"/>
      <path d="M250 206 Q276 184 300 206 Q278 224 252 218Z" fill="#6C7C7A"/>
      <circle cx="322" cy="224" r="4.5" fill="#2E2B27"/>
      ${smile(306, 244, 30, "#2E2B27", 3)}
      <path d="M336 256 Q348 262 358 254" fill="none" stroke="#2E2B27" stroke-width="3" stroke-linecap="round"/>
      <g fill="#FBF5E5" opacity=".65">
        <circle cx="120" cy="190" r="5"/><circle cx="100" cy="172" r="3"/><circle cx="140" cy="170" r="3"/>
        <circle cx="330" cy="170" r="4"/><circle cx="352" cy="186" r="3"/>
      </g>
    `;
  },

  squirrel() {
    return `
      ${shadow(200, 352, 94)}
      <path d="M246 330 C324 330 352 262 336 200 C326 164 302 144 282 158 C312 192 316 258 250 288Z" fill="#B9A17E"/>
      <path d="M258 306 C312 302 330 256 318 214 C312 194 300 184 290 192 C306 216 304 258 260 276Z" fill="#CDB794" opacity=".7"/>
      <ellipse cx="202" cy="282" rx="64" ry="74" fill="#B9A17E"/>
      <ellipse cx="202" cy="296" rx="38" ry="52" fill="#E6D6B8"/>
      <circle cx="200" cy="194" r="49" fill="#B9A17E"/>
      <path d="M164 166 L154 128 L184 150Z" fill="#B9A17E"/>
      <path d="M236 166 L246 128 L216 150Z" fill="#B9A17E"/>
      <ellipse cx="200" cy="212" rx="33" ry="30" fill="#E6D6B8"/>
      ${eye(184, 200, 4.5)}${eye(216, 200, 4.5)}
      <ellipse cx="200" cy="216" rx="7" ry="5" fill="#3B332C"/>
      ${smile(200, 224, 16, "#3B332C", 2.5)}
      <rect x="193" y="228" width="7" height="11" rx="3" fill="#FBF5E5"/>
      <rect x="202" y="228" width="7" height="11" rx="3" fill="#FBF5E5"/>
      <ellipse cx="170" cy="346" rx="22" ry="9" fill="#A78E6C"/>
      <ellipse cx="234" cy="346" rx="22" ry="9" fill="#A78E6C"/>
    `;
  },

  macaque() {
    return `
      ${shadow(200, 352, 88)}
      <ellipse cx="200" cy="282" rx="64" ry="76" fill="#8C6243"/>
      <circle cx="200" cy="184" r="52" fill="#8C6243"/>
      <circle cx="152" cy="180" r="18" fill="#8C6243"/>
      <circle cx="248" cy="180" r="18" fill="#8C6243"/>
      <circle cx="152" cy="180" r="10" fill="#D9915E"/>
      <circle cx="248" cy="180" r="10" fill="#D9915E"/>
      <ellipse cx="200" cy="194" rx="37" ry="41" fill="#D9915E"/>
      <path d="M200 153 Q206 142 216 142 Q208 152 210 160Z" fill="#8C6243"/>
      ${eye(186, 186, 4.5)}${eye(214, 186, 4.5)}
      <circle cx="192" cy="206" r="2.5" fill="#6B432C"/><circle cx="208" cy="206" r="2.5" fill="#6B432C"/>
      ${smile(200, 214, 24, "#6B432C", 3)}
      <path d="M134 266 Q116 302 132 326 M266 266 Q284 302 268 326" stroke="#8C6243" stroke-width="21" fill="none" stroke-linecap="round"/>
      <ellipse cx="164" cy="348" rx="24" ry="10" fill="#8C6243"/>
      <ellipse cx="236" cy="348" rx="24" ry="10" fill="#8C6243"/>
    `;
  },

  tuatara() {
    return `
      <g transform="translate(0 18)">
        ${shadow(200, 336, 118, 12, 0.1)}
        <path d="M74 274 C92 240 140 228 200 230 C258 232 296 238 322 226 L346 238 C342 262 312 282 266 290 C216 300 160 302 116 296 C90 292 70 290 74 274Z" fill="#9DB67A"/>
        <path d="M104 280 C150 292 250 292 316 266 C312 282 292 294 262 298 C210 306 150 302 116 296 C104 294 100 288 104 280Z" fill="#D9D48A" opacity=".7"/>
        <path d="M92 262 L104 238 L114 256 L128 230 L138 252 L154 226 L164 250 L184 224 L192 248 L212 226 L218 248 L238 230 L242 250 L262 236 L264 254 L282 244 L282 260Z" fill="#738A54"/>
        <path d="M312 238 C338 232 352 240 356 252 C360 266 344 278 320 278 C304 278 294 266 296 252Z" fill="#9DB67A"/>
        ${eye(336, 250, 4)}${smile(330, 264, 16, "#3B3A2A", 2.5)}
        <path d="M148 296 Q142 324 128 334 M202 300 Q200 326 190 338 M252 296 Q258 322 270 336" stroke="#9DB67A" stroke-width="16" fill="none" stroke-linecap="round"/>
        <path d="M286 258 Q302 254 316 260" stroke="#738A54" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
    `;
  },

  bee() {
    return `
      ${shadow(200, 348, 76)}
      <ellipse cx="146" cy="202" rx="34" ry="58" fill="#FBF5E5" opacity=".8" transform="rotate(-32 146 202)"/>
      <ellipse cx="254" cy="202" rx="34" ry="58" fill="#FBF5E5" opacity=".8" transform="rotate(32 254 202)"/>
      <ellipse cx="200" cy="262" rx="49" ry="66" fill="#F2C84B"/>
      <path d="M158 238 Q200 252 242 238 M154 264 Q200 278 246 264 M160 290 Q200 304 240 290" stroke="#3A332B" stroke-width="13" fill="none" stroke-linecap="round"/>
      <circle cx="200" cy="182" r="38" fill="#3A332B"/>
      <circle cx="186" cy="176" r="9" fill="#FBF5E5"/>
      <circle cx="214" cy="176" r="9" fill="#FBF5E5"/>
      <circle cx="188" cy="178" r="4" fill="#3A332B"/>
      <circle cx="212" cy="178" r="4" fill="#3A332B"/>
      ${smile(200, 196, 20, "#FBF5E5", 3)}
      <path d="M184 150 Q176 126 160 120 M216 150 Q224 126 240 120" stroke="#3A332B" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="158" cy="119" r="5" fill="#3A332B"/><circle cx="242" cy="119" r="5" fill="#3A332B"/>
      <path d="M168 316 Q160 338 150 344 M232 316 Q240 338 250 344" stroke="#3A332B" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M200 328 L190 348 L210 348Z" fill="#3A332B"/>
    `;
  },

  bird() {
    return `
      ${shadow(200, 350, 82)}
      <ellipse cx="200" cy="270" rx="66" ry="74" fill="#F2A23A"/>
      <circle cx="200" cy="190" r="48" fill="#F2A23A"/>
      <ellipse cx="200" cy="286" rx="36" ry="44" fill="#F7C56C" opacity=".7"/>
      <path d="M156 262 Q126 280 138 306 Q160 300 174 284Z" fill="#E08A28"/>
      <path d="M244 262 Q274 280 262 306 Q240 300 226 284Z" fill="#E08A28"/>
      <circle cx="184" cy="186" r="5" fill="#2E2B27"/>
      <circle cx="216" cy="186" r="5" fill="#2E2B27"/>
      <path d="M200 196 L214 208 L200 216 L186 208Z" fill="#E8812E"/>
      ${smile(200, 220, 18, "#2E2B27", 2.5)}
      <ellipse cx="174" cy="344" rx="20" ry="8" fill="#E8812E"/>
      <ellipse cx="226" cy="344" rx="20" ry="8" fill="#E8812E"/>
    `;
  },

  guanaco() {
    return `
      ${shadow(200, 352, 104)}
      <ellipse cx="206" cy="288" rx="82" ry="54" fill="#D89B3E"/>
      <path d="M206 288 C218 240 222 196 214 160 L238 156 C248 200 246 248 244 290Z" fill="#D89B3E"/>
      <path d="M196 278 C206 236 210 198 204 168 L218 166 C226 204 224 246 220 284Z" fill="#E9BE72" opacity=".7"/>
      <circle cx="226" cy="140" r="31" fill="#D89B3E"/>
      <path d="M210 116 L204 82 L218 104Z" fill="#D89B3E"/>
      <path d="M242 116 L248 82 L234 104Z" fill="#D89B3E"/>
      <ellipse cx="230" cy="146" rx="19" ry="20" fill="#F4E4C7"/>
      ${closedEye(222, 140, 9, "#4A3A28", 2.5)}${closedEye(240, 140, 9, "#4A3A28", 2.5)}
      <ellipse cx="231" cy="152" rx="6" ry="4" fill="#4A3A28"/>
      ${smile(231, 160, 12, "#4A3A28", 2.5)}
      <path d="M142 316 Q140 342 134 350 M170 322 Q170 344 166 352 M242 322 Q244 344 248 352 M272 314 Q278 338 286 348" stroke="#C98A2E" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M270 322 Q286 320 290 334" stroke="#EF6A2E" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M268 322 L292 322" stroke="#F7D9A0" stroke-width="3"/>
      <path d="M274 330 L288 330" stroke="#F7D9A0" stroke-width="3"/>
    `;
  },

  beaver() {
    return `
      ${shadow(200, 352, 96)}
      <path d="M250 322 C320 318 344 258 330 210 C320 178 300 162 282 174 C306 208 310 264 252 292Z" fill="#7A5536"/>
      <ellipse cx="200" cy="282" rx="70" ry="74" fill="#E8812E"/>
      <ellipse cx="200" cy="298" rx="40" ry="50" fill="#F0A85C"/>
      <circle cx="200" cy="194" r="50" fill="#E8812E"/>
      <circle cx="162" cy="160" r="15" fill="#E8812E"/>
      <circle cx="238" cy="160" r="15" fill="#E8812E"/>
      ${eye(182, 190, 4.5)}${eye(218, 190, 4.5)}
      <ellipse cx="200" cy="212" rx="12" ry="9" fill="#B05A20"/>
      <rect x="190" y="224" width="9" height="14" rx="3" fill="#FBF5E5"/>
      <rect x="201" y="224" width="9" height="14" rx="3" fill="#FBF5E5"/>
      <path d="M136 268 Q116 302 130 328 M264 268 Q284 302 270 328" stroke="#E8812E" stroke-width="21" fill="none" stroke-linecap="round"/>
      <ellipse cx="164" cy="346" rx="24" ry="10" fill="#D06E1F"/>
      <ellipse cx="236" cy="346" rx="24" ry="10" fill="#D06E1F"/>
    `;
  }
};

/* ---------------- SCENES (800 × 560) ---------------- */

function wrapAnimal(id, x, y, s = 1, rot = 0, opts = {}) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${ANIMAL_ART[id](opts)}</g>`;
}

function steam(x, y, scale = 1, color = "#FBF5E5") {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" opacity=".85">
    <path d="M0 40 C-18 22 14 12 0 -6 C-12 -22 10 -30 4 -48"/>
  </g>`;
}

function snowflake(x, y, s = 1, color = "#FBF5E5", o = 0.8) {
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${color}" stroke-width="2.6" stroke-linecap="round" opacity="${o}">
    <path d="M0 -10 V10 M-9 -5 L9 5 M-9 5 L9 -5"/>
  </g>`;
}

const SCENES = {
  frog() {
    return `
      <rect x="0" y="0" width="800" height="560" fill="#EE6A2A"/>
      <rect x="72" y="46" width="310" height="260" rx="8" fill="#C9551E"/>
      <rect x="92" y="66" width="270" height="220" rx="4" fill="#7FA292"/>
      <rect x="92" y="170" width="270" height="8" fill="#D96A2B"/>
      <path d="M232 66 V286 M92 172 H362" stroke="#D96A2B" stroke-width="6"/>
      <g opacity=".9">
        <circle cx="300" cy="110" r="26" fill="#FBF5E5"/>
        <circle cx="300" cy="85" r="17" fill="#FBF5E5"/>
        <path d="M282 92 L266 76 M318 92 L334 76" stroke="#FBF5E5" stroke-width="5" stroke-linecap="round"/>
        <circle cx="282" cy="92" r="3" fill="#3B332C"/><circle cx="318" cy="92" r="3" fill="#3B332C"/>
        <path d="M290 100 Q300 108 310 100" stroke="#3B332C" stroke-width="2.5" fill="none"/>
      </g>
      <g fill="#FBF5E5" opacity=".75">
        <circle cx="130" cy="110" r="3"/><circle cx="160" cy="140" r="2.5"/><circle cx="210" cy="100" r="3"/>
        <circle cx="260" cy="150" r="2.5"/><circle cx="320" cy="200" r="3"/><circle cx="150" cy="220" r="2.5"/>
      </g>
      ${wrapAnimal("frog", 232, 150, 1.12, -2, { scarf: true })}
      <g>
        <rect x="470" y="430" width="300" height="18" rx="9" fill="#D9531E"/>
        <rect x="490" y="448" width="16" height="86" rx="8" fill="#C9551E"/>
        <rect x="720" y="448" width="16" height="86" rx="8" fill="#C9551E"/>
        <path d="M470 430 Q620 414 770 430" fill="#F7EFD9"/>
        <path d="M500 432 Q620 420 740 432" stroke="#E4D4B0" stroke-width="3" fill="none"/>
      </g>
      <g transform="translate(596 372)">
        <path d="M-56 30 L-56 -22 Q-56 -48 -28 -48 L28 -48 Q56 -48 56 -22 L56 30Z" fill="#FFFDF4"/>
        <path d="M56 -18 Q92 -18 92 8 Q92 32 56 32" fill="none" stroke="#FFFDF4" stroke-width="13"/>
        <ellipse cx="0" cy="-40" rx="48" ry="12" fill="#6B3A22"/>
        <ellipse cx="-15" cy="-44" rx="15" ry="9" fill="#FBF5E5" transform="rotate(-8 -15 -44)"/>
        <ellipse cx="20" cy="-42" rx="15" ry="9" fill="#FBF5E5" transform="rotate(10 20 -42)"/>
        ${steam(-6, -78, 0.9, "#FBF5E5")}
      </g>
      <g transform="translate(500 400) rotate(-8)">
        <path d="M0 0 Q-18 20 -4 38 Q14 54 30 32 Q40 16 22 2Z" fill="#4F8C8B"/>
        <path d="M6 14 L6 30 M-2 22 L14 22 M2 8 L10 32 M-6 28 L18 12" stroke="#BFDCD6" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    `;
  },

  penguin() {
    return `
      <rect width="800" height="560" fill="#A6B7A0"/>
      <rect x="150" y="48" width="500" height="250" rx="4" fill="#DCE3D6"/>
      <path d="M400 48 V298 M150 172 H650" stroke="#A6B7A0" stroke-width="6"/>
      <path d="M138 44 H662 L676 70 H124Z" fill="#6B5336"/>
      <path d="M120 70 Q104 200 120 300 Q150 320 160 300 Q144 190 156 70Z" fill="#4A4133"/>
      <path d="M680 70 Q696 200 680 300 Q650 320 640 300 Q656 190 644 70Z" fill="#4A4133"/>
      <g fill="#F3CF6C" opacity=".7">
        <circle cx="140" cy="120" r="2"/><circle cx="142" cy="180" r="2"/><circle cx="138" cy="240" r="2"/>
        <circle cx="660" cy="120" r="2"/><circle cx="658" cy="180" r="2"/><circle cx="662" cy="240" r="2"/>
      </g>
      <g fill="#FBF5E5" opacity=".55">
        <circle cx="220" cy="92" r="3"/><circle cx="300" cy="120" r="2.5"/><circle cx="500" cy="100" r="3"/><circle cx="560" cy="140" r="2"/>
      </g>
      <g>
        <path d="M240 300 Q240 260 286 260 H514 Q560 260 560 300 L570 450 H230Z" fill="#A9BE93"/>
        <path d="M262 300 Q262 274 296 274 H504 Q538 274 538 300 L546 420 H254Z" fill="#B8CBA4"/>
        <path d="M232 430 Q400 410 568 430 L562 460 H238Z" fill="#8FA57D"/>
        <rect x="260" y="452" width="16" height="34" rx="6" fill="#6B5336"/>
        <rect x="524" y="452" width="16" height="34" rx="6" fill="#6B5336"/>
      </g>
      ${wrapAnimal("penguin", 270, 210, 0.72)}
      ${wrapAnimal("penguin", 400, 210, 0.72)}
      <g transform="rotate(3 400 470)">
        <path d="M280 430 Q400 404 520 430 L530 486 Q400 512 270 486Z" fill="#EF6A2E"/>
        <g stroke="#FBF5E5" stroke-width="3" opacity=".5">
          <path d="M300 432 L310 500 M350 420 L360 504 M400 414 L400 508 M450 420 L440 504 M500 432 L490 500"/>
          <path d="M286 448 L520 448 M280 470 L526 470 M274 490 L530 490"/>
        </g>
        <g fill="#F3CF6C">
          <rect x="306" y="438" width="42" height="24" rx="3"/><rect x="420" y="438" width="42" height="24" rx="3"/>
        </g>
        <g fill="#8FBE99">
          <rect x="354" y="438" width="42" height="24" rx="3"/><rect x="468" y="438" width="42" height="24" rx="3"/>
          <rect x="306" y="470" width="42" height="24" rx="3"/><rect x="420" y="470" width="42" height="24" rx="3"/>
        </g>
        <g fill="#FBF5E5">
          <rect x="354" y="470" width="42" height="24" rx="3"/><rect x="468" y="470" width="42" height="24" rx="3"/>
        </g>
      </g>
      <g transform="translate(678 300)">
        <rect x="-30" y="0" width="60" height="70" rx="4" fill="#8A6A43"/>
        <rect x="-24" y="8" width="48" height="54" rx="2" fill="#E9B24A"/>
        <path d="M-30 70 L-38 96 M30 70 L38 96" stroke="#8A6A43" stroke-width="5"/>
      </g>
      <g transform="translate(116 330)">
        <rect x="-28" y="0" width="56" height="12" rx="4" fill="#6B5336"/>
        <rect x="-24" y="12" width="48" height="52" rx="4" fill="#8A6A43"/>
        <path d="M-18 64 L-22 92 M18 64 L22 92" stroke="#6B5336" stroke-width="4"/>
        <path d="M-12 0 Q-12 -28 0 -30 Q12 -28 12 0Z" fill="#EF6A2E"/>
      </g>
    `;
  },

  butterfly() {
    return `
      <rect width="800" height="560" fill="#F6E1A4"/>
      <circle cx="650" cy="90" r="52" fill="#F3CF6C"/>
      <g stroke="#F3CF6C" stroke-width="4" opacity=".55" stroke-linecap="round">
        <path d="M650 18 V0 M650 162 V180 M578 90 H560 M722 90 H740 M600 40 L586 26 M700 40 L714 26 M600 140 L586 154 M700 140 L714 154"/>
      </g>
      <path d="M0 360 Q220 330 430 356 Q610 380 800 340 V560 H0Z" fill="#CFE0D2"/>
      <path d="M0 410 Q250 380 470 408 Q650 430 800 392" fill="none" stroke="#F3CF6C" stroke-width="12" opacity=".7"/>
      <path d="M110 300 L360 300 L330 410 L80 410Z" fill="#B8C9A5" transform="rotate(-6 220 350)"/>
      <g transform="rotate(-6 220 350)" stroke="#FBF5E5" stroke-width="8" opacity=".55">
        <path d="M120 328 L350 328 M108 352 L338 352 M96 376 L326 376"/>
      </g>
      ${wrapAnimal("butterfly", 330, 112, 1.05, 0)}
      <g transform="translate(640 400)">
        <circle r="38" fill="#EF6A2E"/>
        <path d="M-38 0 A38 38 0 0 1 38 0Z" fill="#F3CF6C"/>
        <path d="M-38 0 A38 38 0 0 0 0 38Z" fill="#4F8C8B"/>
        <path d="M38 0 A38 38 0 0 0 0 38Z" fill="#FBF5E5"/>
      </g>
      <g transform="translate(690 260)">
        <rect x="0" y="0" width="26" height="58" rx="7" fill="#EF6A2E"/>
        <rect x="6" y="-10" width="14" height="14" rx="4" fill="#D9531E"/>
        <rect x="8" y="10" width="10" height="18" rx="3" fill="#FBF5E5" opacity=".8"/>
      </g>
      <g transform="translate(112 450)" stroke="#4F8C8B" stroke-width="3" fill="none" opacity=".5">
        <path d="M0 0 Q20 -10 40 0 M8 14 Q28 4 48 14 M0 28 Q20 18 40 28"/>
      </g>
    `;
  },

  fox() {
    return `
      <rect width="800" height="560" fill="#C9D6C1"/>
      <path d="M0 420 Q200 360 400 410 Q620 460 800 390 V560 H0Z" fill="#F3EEE0"/>
      <path d="M0 470 Q260 430 520 470 Q660 490 800 460" fill="none" stroke="#DED6C2" stroke-width="3"/>
      <g fill="#8FA57D" opacity=".85">
        <path d="M110 150 L150 260 L70 260Z"/><path d="M190 110 L228 230 L152 230Z"/><path d="M660 160 L700 270 L620 270Z"/><path d="M730 120 L766 240 L694 240Z"/>
      </g>
      <g stroke="#6C8260" stroke-width="2" opacity=".5">
        <path d="M110 170 V250 M190 135 V220 M660 180 V260 M730 145 V230"/>
      </g>
      <g fill="#FBF5E5" opacity=".8">
        <circle cx="90" cy="90" r="3"/><circle cx="260" cy="60" r="2.5"/><circle cx="560" cy="100" r="3"/><circle cx="740" cy="70" r="2.5"/>
      </g>
      <g transform="translate(520 542) rotate(-7)">
        <path d="M-170 0 Q-204 0 -204 -18" fill="none" stroke="#EF6A2E" stroke-width="9" stroke-linecap="round"/>
        <path d="M-190 0 H126 Q160 0 160 -22" fill="none" stroke="#EF6A2E" stroke-width="9" stroke-linecap="round"/>
        <path d="M-176 -28 H120 Q150 -28 150 -50" fill="none" stroke="#D9531E" stroke-width="9" stroke-linecap="round"/>
        <rect x="-150" y="-52" width="250" height="18" rx="8" fill="#EF6A2E"/>
        <path d="M-118 -52 V-22 M74 -52 V-22 M-186 -4 L-206 -30" stroke="#D9531E" stroke-width="6" stroke-linecap="round"/>
        <path d="M-148 -64 Q-110 -80 -72 -64" fill="none" stroke="#FBF5E5" stroke-width="4" opacity=".8"/>
      </g>
      ${wrapAnimal("fox", 300, 120, 1.1, 0)}
      <g fill="#FBF5E5" opacity=".85">
        <circle cx="250" cy="506" r="5"/><circle cx="224" cy="520" r="3"/><circle cx="278" cy="524" r="3"/>
      </g>

    `;
  },

  turtle() {
    return `
      <rect width="800" height="560" fill="#F3DFA3"/>
      <g transform="translate(400 470)">
        <ellipse cx="0" cy="0" rx="230" ry="46" fill="#D9531E"/>
        <ellipse cx="0" cy="-8" rx="190" ry="34" fill="#3B3A2A"/>
        <path d="M-230 0 L-250 60 M230 0 L250 60 M-160 28 L-172 78 M160 28 L172 78" stroke="#D9531E" stroke-width="10" stroke-linecap="round"/>
        <path d="M-190 -14 Q0 -46 190 -14" fill="none" stroke="#F3CF6C" stroke-width="5"/>
      </g>
      ${wrapAnimal("turtle", 100, 80, 0.62, -18)}
      ${wrapAnimal("turtle", 430, 10, 0.58, 14)}
      ${wrapAnimal("turtle", 270, 240, 0.6, 0)}
      <g stroke="#E4B84B" stroke-width="3" fill="none" opacity=".7">
        <path d="M330 60 Q380 40 430 60 M360 90 Q410 70 460 90"/>
      </g>
    `;
  },

  polarBear() {
    return `
      <rect width="800" height="560" fill="#B9C9A8"/>
      <g stroke="#7E8E6E" stroke-width="12" stroke-linecap="round" fill="none">
        <path d="M220 430 L400 120 L580 430 M400 120 V60 M330 230 H480 M280 330 H530"/>
      </g>
      <g fill="#A9BA97">
        <rect x="200" y="430" width="400" height="14" rx="4"/>
        <rect x="240" y="444" width="18" height="60" rx="4"/><rect x="542" y="444" width="18" height="60" rx="4"/>
      </g>
      ${wrapAnimal("polarBear", 80, 130, 0.86, -4, { hat: true })}
      ${wrapAnimal("polarBear", 280, 170, 0.9, 0, { hat: true })}
      ${wrapAnimal("polarBear", 500, 170, 0.9, 3, { hat: true })}
      <g transform="translate(640 390)">
        <rect x="0" y="0" width="66" height="10" rx="4" fill="#8A6A43"/>
        <rect x="6" y="10" width="10" height="44" rx="3" fill="#8A6A43"/>
        <rect x="50" y="10" width="10" height="44" rx="3" fill="#8A6A43"/>
      </g>
    `;
  },

  whale() {
    return `
      <g fill="#5C6B69" opacity=".55">
        <circle cx="110" cy="120" r="8"/><circle cx="140" cy="80" r="4"/><circle cx="680" cy="140" r="6"/><circle cx="710" cy="100" r="4"/><circle cx="620" cy="70" r="3"/>
      </g>
      <g stroke="#FBF5E5" stroke-width="3" opacity=".45" fill="none">
        <path d="M80 70 Q110 50 140 70 M640 190 Q670 170 700 190 M100 470 Q140 450 180 470 M600 490 Q640 470 680 490"/>
      </g>
      <g transform="translate(610 350) scale(.62)">
        <path d="M-74 30 C-112 10 -142 40 -124 62 C-110 78 -86 62 -82 48Z" fill="#7E8E8C"/>
        <path d="M-88 20 C-80 -34 -30 -58 30 -44 C86 -32 112 8 104 46 C96 82 40 94 -14 84 C-58 76 -92 58 -88 20Z" fill="#7E8E8C"/>
        <path d="M-70 34 C-40 52 30 58 92 36" stroke="#DDE4D8" stroke-width="6" fill="none" opacity=".55"/>
        <circle cx="62" cy="6" r="5" fill="#2E2B27"/>
        <path d="M44 30 Q60 42 78 28" stroke="#2E2B27" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M-34 -8 Q30 -30 92 -8 L86 18 Q28 -2 -24 16Z" fill="#EF6A2E"/>
        <path d="M-20 -4 L-10 14 M4 -10 L14 10 M28 -14 L38 6 M52 -14 L60 4" stroke="#F3CF6C" stroke-width="5"/>
        <path d="M-34 -8 Q-20 -24 -6 -8" fill="#EF6A2E"/>
      </g>
      <g transform="translate(400 300)">
        <path d="M-64 150 C-110 190 -160 200 -178 172 C-190 150 -162 132 -142 142 C-120 152 -108 172 -88 180Z" fill="#7E8E8C"/>
        <path d="M-150 150 Q-186 130 -196 154 Q-204 176 -178 180 Q-162 182 -154 168Z" fill="#7E8E8C"/>
        <path d="M-120 128 C-144 44 -74 -6 0 -6 C74 -6 144 44 120 128 C110 186 60 210 0 210 C-60 210 -110 186 -120 128Z" fill="#F3CF6C"/>
        <g stroke="#E4B84B" stroke-width="3" opacity=".65" fill="none">
          <path d="M-115 38 Q0 58 115 38 M-120 78 Q0 100 120 78 M-115 118 Q0 142 115 118 M-96 158 Q0 180 96 158"/>
        </g>
        <circle cx="0" cy="-80" r="80" fill="#F3CF6C"/>
        <circle cx="0" cy="-80" r="52" fill="#7E8E8C"/>
        <circle cx="-18" cy="-92" r="6" fill="#FBF5E5"/>
        <circle cx="18" cy="-92" r="6" fill="#FBF5E5"/>
        <circle cx="-18" cy="-92" r="3" fill="#2E2B27"/>
        <circle cx="18" cy="-92" r="3" fill="#2E2B27"/>
        <path d="M-22 -62 Q0 -46 22 -62" stroke="#2E2B27" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M-8 -132 Q0 -148 8 -132" stroke="#FBF5E5" stroke-width="4" fill="none" opacity=".7"/>
        <path d="M0 24 V180" stroke="#EF6A2E" stroke-width="6" stroke-linecap="round"/>
        <circle cx="0" cy="110" r="7" fill="#EF6A2E"/>
        <path d="M-92 70 Q-126 70 -130 96 Q-132 120 -106 120 Q-84 120 -82 96Z" fill="#F3CF6C"/>
        <path d="M92 70 Q126 70 130 96 Q132 120 106 120 Q84 120 82 96Z" fill="#F3CF6C"/>
        <circle cx="-114" cy="96" r="26" fill="#EF6A2E"/>
        <circle cx="114" cy="96" r="26" fill="#EF6A2E"/>
        <path d="M-114 86 V106 M-124 96 H-104 M-120 90 L-108 102 M-108 90 L-120 102" stroke="#FBF5E5" stroke-width="2.5"/>
        <path d="M114 86 V106 M104 96 H124 M108 90 L120 102 M120 90 L108 102" stroke="#FBF5E5" stroke-width="2.5"/>
        <path d="M-58 194 Q-58 214 -34 214 Q-10 214 -10 194Z" fill="#EF6A2E"/>
        <path d="M10 194 Q10 214 34 214 Q58 214 58 194Z" fill="#EF6A2E"/>
      </g>
      <g fill="#FBF5E5" opacity=".6">
        <circle cx="300" cy="130" r="5"/><circle cx="268" cy="104" r="3"/><circle cx="540" cy="100" r="4"/><circle cx="570" cy="70" r="3"/><circle cx="600" cy="470" r="4"/>
      </g>
    `;
  },

  squirrel() {
    return `
      <circle cx="640" cy="100" r="52" fill="#8C3F1E"/>
      <path d="M640 48 V152 M588 100 H692" stroke="#A64A22" stroke-width="7"/>
      <g fill="#F3CF6C" opacity=".7">
        <circle cx="250" cy="80" r="3"/><circle cx="300" cy="140" r="2.5"/><circle cx="190" cy="180" r="2"/>
      </g>
      <g>
        <rect x="156" y="112" width="20" height="380" rx="8" fill="#7A3B1D"/>
        <rect x="624" y="112" width="20" height="380" rx="8" fill="#7A3B1D"/>
        <path d="M156 112 Q176 82 196 112 Q216 82 236 112 Q256 82 276 112" fill="#7A3B1D"/>
        <rect x="150" y="278" width="500" height="22" rx="8" fill="#8C4A26"/>
        <rect x="150" y="448" width="500" height="22" rx="8" fill="#8C4A26"/>
        <path d="M170 278 Q200 262 230 278 H570 Q600 262 630 278 L630 306 H170Z" fill="#F3CF6C"/>
        <path d="M170 448 Q200 432 230 448 H570 Q600 432 630 448 L630 476 H170Z" fill="#FBF5E5"/>
        <path d="M214 246 Q260 228 306 246 L306 282 H214Z" fill="#FBF5E5"/>
        <path d="M426 416 Q472 398 518 416 L518 452 H426Z" fill="#FBF5E5"/>
        <g>
          <path d="M250 300 H450 V360 Q400 372 350 364 Q300 356 250 360Z" fill="#EF6A2E"/>
          <path d="M450 300 H610 V360 Q570 370 530 362 Q490 354 450 360Z" fill="#F3CF6C"/>
          <g stroke="#FBF5E5" stroke-width="3" opacity=".6">
            <path d="M282 300 V365 M322 300 V368 M362 300 V366 M402 300 V362 M482 300 V364 M522 300 V368 M562 300 V366"/>
            <path d="M250 324 H610 M250 348 H610"/>
          </g>
          <g fill="#8FBE99">
            <rect x="306" y="306" width="34" height="18" rx="2"/><rect x="374" y="330" width="34" height="18" rx="2"/>
            <rect x="506" y="306" width="34" height="18" rx="2"/><rect x="574" y="330" width="34" height="18" rx="2"/>
          </g>
        </g>
        <path d="M660 468 L692 468 L686 500 L666 500Z" fill="#7A3B1D"/>
      </g>
      ${wrapAnimal("squirrel", 200, 42, 0.68, -4)}
      ${wrapAnimal("squirrel", 390, 212, 0.68, 3)}
      <g transform="translate(690 330)">
        <rect x="0" y="0" width="64" height="54" rx="4" fill="#8C4A26"/>
        <rect x="8" y="8" width="48" height="22" rx="2" fill="#F3CF6C"/>
        <circle cx="32" cy="46" r="3" fill="#FBF5E5"/>
      </g>
      <g transform="translate(690 286)">
        <rect x="8" y="0" width="48" height="8" rx="4" fill="#7A3B1D"/>
        <path d="M18 0 Q18 -28 32 -30 Q46 -28 46 0Z" fill="#EF6A2E"/>
      </g>
    `;
  },

  macaque() {
    return `
      <rect width="800" height="560" fill="#EE6A2A"/>
      <g transform="translate(400 400)">
        <path d="M-240 40 Q-240 -70 -150 -92 L150 -92 Q240 -70 240 40 L240 100 Q240 124 210 124 L-210 124 Q-240 124 -240 100Z" fill="#FBF5E5"/>
        <path d="M-210 -92 Q-230 -40 -210 10 M210 -92 Q230 -40 210 10" fill="none" stroke="#FBF5E5" stroke-width="12"/>
        <path d="M-240 40 Q-270 40 -270 78 Q-270 108 -238 108" fill="none" stroke="#FBF5E5" stroke-width="12"/>
        <path d="M-180 124 L-192 154 M180 124 L192 154" stroke="#3B332C" stroke-width="7"/>
        <ellipse cx="0" cy="40" rx="190" ry="60" fill="#DDE6DA"/>
        <path d="M-240 -60 Q0 -90 240 -60" fill="none" stroke="#DDE6DA" stroke-width="8"/>
      </g>
      ${wrapAnimal("macaque", 250, 150, 0.6)}
      ${wrapAnimal("macaque", 380, 100, 0.62)}
      ${wrapAnimal("macaque", 500, 175, 0.58)}
      <g transform="translate(620 120)">
        <path d="M0 0 Q-20 40 10 62 Q30 76 34 50 Q36 20 20 0Z" fill="#D9C15D"/>
        <path d="M0 0 L-14 -14 M20 0 L34 -14" stroke="#3B332C" stroke-width="3"/>
      </g>
      ${steam(320, 130, 1, "#FBF5E5")}
      ${steam(450, 100, 0.8, "#FBF5E5")}
      <g fill="#F3CF6C">
        <path d="M100 470 Q130 440 150 470 Q130 500 100 470Z"/>
        <path d="M90 456 Q96 430 112 440 Q108 460 90 456Z" fill="#E4B84B"/>
      </g>
    `;
  },

  tuatara() {
    return `
      <rect width="800" height="560" fill="#5E5038"/>
      <g fill="#FBF5E5" opacity=".9">
        <circle cx="120" cy="80" r="3"/><circle cx="260" cy="50" r="2.5"/><circle cx="660" cy="70" r="3"/><circle cx="720" cy="130" r="2"/>
        <path d="M160 50 Q170 38 180 50 Q170 62 160 50Z"/><path d="M610 110 Q618 100 626 110 Q618 120 610 110Z"/>
      </g>
      <path d="M690 40 Q710 22 730 40 Q710 58 690 40Z" fill="#F3CF6C" opacity=".8"/>
      <g transform="translate(420 445)">
        <ellipse cx="0" cy="34" rx="105" ry="18" fill="#3B332C" opacity=".45"/>
        <path d="M-64 28 L64 44 M-64 44 L64 28" stroke="#7A4B2A" stroke-width="13" stroke-linecap="round"/>
        <path d="M0 -92 Q42 -46 26 6 Q20 36 0 36 Q-20 36 -26 6 Q-42 -46 0 -92Z" fill="#EF6A2E"/>
        <path d="M0 -56 Q24 -26 14 8 Q8 30 0 30 Q-8 30 -14 8 Q-24 -26 0 -56Z" fill="#F3CF6C"/>
        <path d="M-4 -22 Q7 0 0 18" stroke="#FBF5E5" stroke-width="3" opacity=".6" fill="none"/>
      </g>
      ${wrapAnimal("tuatara", 40, 150, 0.9, -4)}
      ${wrapAnimal("tuatara", 450, 150, 0.9, 4)}
      <g transform="translate(670 505) rotate(-11) scale(.8)">
        <ellipse cx="0" cy="0" rx="34" ry="26" fill="#D9772F"/>
        <circle cx="0" cy="0" r="9" fill="#6B3D24"/>
        <rect x="-72" y="-6" width="74" height="12" rx="5" fill="#D9772F"/>
        <rect x="-82" y="-11" width="13" height="22" rx="3" fill="#6B3D24"/>
        <path d="M-62 -2 H-12 M-62 3 H-12" stroke="#FBF5E5" stroke-width="1.7" opacity=".6"/>
      </g>
      <g stroke="#F3CF6C" stroke-width="4" opacity=".6" fill="none">
        <path d="M120 500 Q160 480 200 500 M600 500 Q640 480 680 500"/>
      </g>
    `;
  },

  bee() {
    return `
      <rect width="800" height="560" fill="#AFC48F"/>
      <g transform="translate(400 330)">
        <g fill="#E4B84B" opacity=".9">
          <path d="M0 -180 L52 -150 L52 -90 L0 -60 L-52 -90 L-52 -150Z"/>
          <path d="M-105 -150 L-53 -120 L-53 -60 L-105 -30 L-157 -60 L-157 -120Z"/>
          <path d="M105 -150 L157 -120 L157 -60 L105 -30 L53 -60 L53 -120Z"/>
          <path d="M-52 -60 L0 -30 L0 30 L-52 60 L-104 30 L-104 -30Z"/>
          <path d="M52 -60 L104 -30 L104 30 L52 60 L0 30 L0 -30Z"/>
          <path d="M0 60 L52 90 L52 150 L0 180 L-52 150 L-52 90Z"/>
        </g>
        <g stroke="#D9A93E" stroke-width="3" fill="none" opacity=".7">
          <path d="M-40 -120 L40 -120 M-40 -90 L40 -90 M-145 -90 L-65 -90 M65 -90 L145 -90 M-92 0 L-12 0 M12 0 L92 0 M-40 120 L40 120"/>
        </g>
      </g>
      ${wrapAnimal("bee", 330, 120, 0.48, -8)}
      ${wrapAnimal("bee", 170, 230, 0.44, 10)}
      ${wrapAnimal("bee", 500, 210, 0.44, -4)}
      ${wrapAnimal("bee", 270, 330, 0.44, 4)}
      ${wrapAnimal("bee", 430, 340, 0.46, -6)}
      <g transform="translate(110 440)">
        <rect x="0" y="0" width="58" height="36" rx="6" fill="#3B332C"/>
        <rect x="8" y="-16" width="42" height="18" rx="4" fill="#3B332C"/>
        <path d="M8 -16 Q29 -30 50 -16" fill="none" stroke="#3B332C" stroke-width="4"/>
      </g>
      <g fill="#3B332C" opacity=".8">
        <path d="M690 430 Q700 414 710 430 Q700 446 690 430Z"/><path d="M714 442 Q722 428 730 442 Q722 456 714 442Z"/>
        <path d="M706 414 V386 M720 424 V396" stroke="#3B332C" stroke-width="3"/>
      </g>
    `;
  },

  bird() {
    return `
      <rect width="800" height="560" fill="#C6D6C4"/>
      <g>
        <path d="M120 150 Q120 110 160 110 H700 Q740 110 740 150 V430 Q740 470 700 470 H160 Q120 470 120 430Z" fill="#E7EBDD"/>
        <path d="M120 150 Q120 110 160 110 H520 V470 H160 Q120 470 120 430Z" fill="#DDE3D3"/>
        <g>
          <path d="M470 180 Q470 160 490 160 H660 Q680 160 680 180 V300 H470Z" fill="#8FA9A0"/>
          <path d="M470 230 H680" stroke="#E7EBDD" stroke-width="6"/>
          <path d="M520 160 V300 M620 160 V300" stroke="#E7EBDD" stroke-width="5"/>
        </g>
        <g>
          <path d="M190 300 Q190 250 230 250 H350 Q390 250 390 300 L390 430 H190Z" fill="#4F8C8B"/>
          <path d="M440 300 Q440 250 480 250 H600 Q640 250 640 300 L640 430 H440Z" fill="#4F8C8B"/>
          <path d="M170 430 H410 M420 430 H660" stroke="#3B332C" stroke-width="12"/>
          <path d="M210 340 Q290 310 370 340 M460 340 Q540 310 620 340" stroke="#3B332C" stroke-width="6" fill="none"/>
        </g>
      </g>
      ${wrapAnimal("bird", 140, 160, 0.62)}
      ${wrapAnimal("bird", 380, 140, 0.66)}
      ${wrapAnimal("bird", 620, 180, 0.6)}
      <g transform="translate(430 250)">
        <path d="M0 20 Q-10 -20 20 -30 Q50 -36 54 0 Q56 30 24 34Z" fill="#F3CF6C"/>
        <path d="M-10 20 Q30 6 62 20" stroke="#D9531E" stroke-width="8"/>
      </g>
      <g transform="translate(680 390)">
        <rect x="0" y="0" width="86" height="62" rx="7" fill="#3F5E4C"/>
        <path d="M18 0 Q18 -26 43 -26 Q68 -26 68 0" fill="none" stroke="#3F5E4C" stroke-width="6"/>
        <rect x="24" y="16" width="38" height="8" rx="4" fill="#F3CF6C"/>
      </g>
      <g transform="translate(250 390)">
        <path d="M0 0 Q12 -20 24 0" fill="none" stroke="#F3CF6C" stroke-width="4"/>
      </g>
    `;
  },

  guanaco() {
    return `
      <circle cx="660" cy="100" r="38" fill="#E8B96B" opacity=".55"/>
      <path d="M-20 278 L120 122 L260 278Z" fill="#E8B96B" opacity=".55"/>
      <path d="M520 284 L660 108 L800 284Z" fill="#E8B96B" opacity=".5"/>
      <path d="M0 292 Q200 258 400 286 Q620 314 800 278 V560 H0Z" fill="#F0D58B" opacity=".35"/>
      <path d="M0 420 Q200 390 400 416 Q620 444 800 408 V560 H0Z" fill="#8FA57D"/>
      <path d="M0 460 Q220 430 440 456 Q640 478 800 448" fill="none" stroke="#78906A" stroke-width="3"/>
      <path d="M96 428 L368 420 L346 500 L74 508Z" fill="#6C9D77" transform="rotate(-2 220 464)"/>
      <path d="M470 430 L742 422 L760 502 L488 510Z" fill="#4F8C8B" opacity=".7" transform="rotate(-2 615 466)"/>
      ${wrapAnimal("guanaco", 132, 50, 1.0, -4)}
      ${wrapAnimal("guanaco", 428, 92, 0.95, 5)}
      <g transform="translate(660 372)">
        <rect x="0" y="0" width="70" height="12" rx="5" fill="#3B332C"/>
        <circle cx="10" cy="0" r="16" fill="#3B332C"/><circle cx="60" cy="0" r="16" fill="#3B332C"/>
        <path d="M24 0 H46" stroke="#7E8E8C" stroke-width="6"/>
      </g>
      <g transform="translate(360 330)">
        <rect x="0" y="0" width="18" height="42" rx="6" fill="#EF6A2E"/>
        <rect x="4" y="6" width="10" height="10" rx="2" fill="#FBF5E5"/>
      </g>
    `;
  },

  beaver() {
    return `
      <rect width="800" height="560" fill="#F1D789"/>
      <rect x="92" y="56" width="260" height="232" rx="7" fill="#C98A3E"/>
      <rect x="112" y="76" width="220" height="192" rx="3" fill="#3E4A46"/>
      <path d="M112 170 H332" stroke="#C98A3E" stroke-width="7"/>
      <g fill="#FBF5E5" opacity=".8">
        <circle cx="160" cy="110" r="3"/><circle cx="200" cy="140" r="2.5"/><circle cx="260" cy="100" r="2.5"/><circle cx="300" cy="150" r="3"/><circle cx="150" cy="200" r="2"/>
      </g>
      <path d="M130 56 L100 90 L130 96 M170 56 L150 86 L178 92 M210 56 L196 86 L224 92 M250 56 L240 86 L266 92" fill="#FBF5E5"/>
      ${wrapAnimal("beaver", 250, 160, 0.9, 0)}
      <g transform="translate(520 330)">
        <rect x="0" y="0" width="190" height="130" rx="12" fill="#D9A14A"/>
        <g stroke="#B87F33" stroke-width="7" stroke-linecap="round">
          <path d="M16 18 V112 M40 18 V112 M64 18 V112 M88 18 V112 M112 18 V112 M136 18 V112 M160 18 V112 M184 18 V112"/>
        </g>
        <circle cx="170" cy="36" r="9" fill="#8A5A2A"/>
        <path d="M190 90 Q210 90 210 110 Q210 128 190 128" fill="none" stroke="#D9A14A" stroke-width="9"/>
      </g>
      <g transform="translate(60 420)">
        <path d="M0 40 Q60 10 120 40" fill="none" stroke="#B87F33" stroke-width="4"/>
        <path d="M30 22 L22 6 M60 12 L60 -6 M90 22 L98 6" stroke="#B87F33" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g fill="#FBF5E5" opacity=".55">
        <circle cx="440" cy="100" r="3"/><circle cx="480" cy="70" r="2"/><circle cx="390" cy="140" r="2.5"/>
      </g>
    `;
  }
};

/* ---------------- ANSWER VIGNETTES (400 × 300) ---------------- */

function zzz(x, y, s = 1, color = COL.ink) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" opacity=".65">
    <path d="M0 0 H14 L0 14 H14"/><path d="M22 -16 H32 L22 -6 H32"/><path d="M42 -30 H50 L42 -22 H50"/>
  </g>`;
}

function sun(x, y, r = 34) {
  return `<g transform="translate(${x} ${y})">
    <circle r="${r}" fill="${COL.yellow}"/>
    <g stroke="${COL.yellowDeep}" stroke-width="4" stroke-linecap="round" opacity=".7">
      <path d="M0 ${-r - 14} V${-r - 4} M0 ${r + 4} V${r + 14} M${-r - 14} 0 H${-r - 4} M${r + 4} 0 H${r + 14}"/>
      <path d="M${-r * .7} ${-r * .7} L${-r * .85} ${-r * .85} M${r * .7} ${-r * .7} L${r * .85} ${-r * .85}"/>
    </g>
  </g>`;
}

function heatWave(x, y, s = 1, color = COL.orange) {
  return `<path d="M${x} ${y} q -10 -12 0 -24 q 10 -12 0 -24" fill="none" stroke="${color}" stroke-width="${3 * s}" stroke-linecap="round" opacity=".7"/>`;
}

const FACT_ART = {
  frog() {
    return `
      <rect width="400" height="300" fill="none"/>
      <ellipse cx="200" cy="250" rx="130" ry="32" fill="${COL.teal}" opacity=".22"/>
      <g transform="translate(74 30) scale(.66)">
        ${ANIMAL_ART.frog({ scarf: true })}
      </g>
      <g>
        <path d="M38 252 Q22 218 62 210 Q96 204 108 230 Q96 258 62 260Z" fill="#8A6B4A"/>
        <path d="M296 246 Q286 212 322 204 Q356 198 370 224 Q360 252 326 256Z" fill="#8A6B4A"/>
        <path d="M118 258 Q112 232 144 226 Q174 222 184 246 Q172 270 144 270Z" fill="#A97843"/>
        <path d="M256 262 Q250 238 282 232 Q310 228 318 252 Q306 274 282 274Z" fill="#A97843"/>
        <g fill="${COL.orange}">
          <path d="M54 222 Q68 202 88 212 Q76 232 54 222Z"/>
          <path d="M316 216 Q332 196 350 208 Q338 228 316 216Z"/>
          <path d="M140 236 Q154 218 172 228 Q160 246 140 236Z"/>
          <path d="M266 242 Q282 224 298 234 Q286 252 266 242Z"/>
        </g>
        <g stroke="#6B4E33" stroke-width="3" fill="none" opacity=".55">
          <path d="M70 230 L82 244 M326 226 L338 240 M152 246 L166 258 M278 252 L292 262"/>
        </g>
      </g>
      <g transform="translate(84 62)">
        <path d="M0 0 L8 18 L16 0 M22 0 L30 16 L38 0" fill="none" stroke="${COL.sky}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      </g>
      ${snowflake(52, 52, 1.2)}${snowflake(340, 70, 1)}${snowflake(318, 150, .8)}${snowflake(90, 170, .7)}
      <path d="M272 78 Q292 66 312 78" fill="none" stroke="${COL.sky}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    `;
  },

  penguin() {
    return `
      <rect width="400" height="300" fill="none"/>
      <circle cx="200" cy="170" r="94" fill="${COL.yellow}" opacity=".30"/>
      <circle cx="200" cy="176" r="54" fill="${COL.yellow}" opacity=".52"/>
      ${wrapAnimal("penguin", 144, 58, 0.28, 0)}
      ${wrapAnimal("penguin", 66, 110, 0.28, -8)}
      ${wrapAnimal("penguin", 222, 110, 0.28, 8)}
      ${wrapAnimal("penguin", 86, 182, 0.28, 5)}
      ${wrapAnimal("penguin", 202, 182, 0.28, -5)}
    `;
  },

  butterfly() {
    return `
      <rect width="400" height="300" fill="none"/>
      ${sun(316, 66, 34)}
      <g transform="translate(140 30) scale(.82)">
        ${ANIMAL_ART.butterfly()}
      </g>
      <path d="M58 248 Q160 226 250 244 Q320 256 360 242" fill="none" stroke="${COL.greenDeep}" stroke-width="16" stroke-linecap="round" opacity=".45"/>
      <g stroke="${COL.yellowDeep}" stroke-width="3" fill="none" opacity=".65">
        <path d="M70 96 Q108 82 136 100 M70 120 Q108 106 136 124"/>
      </g>
    `;
  },

  fox() {
    return `
      <rect width="400" height="300" fill="none"/>
      <g transform="translate(60 110)">
        <path d="M0 0 L-18 -92 L44 -40Z" fill="#F6F1E4" stroke="${COL.grey}" stroke-width="3"/>
        <path d="M22 0 L58 -84 L82 -18Z" fill="#F6F1E4" stroke="${COL.grey}" stroke-width="3"/>
        <path d="M4 -18 L-8 -70 L28 -38Z" fill="${COL.orange}" opacity=".75"/>
        ${heatWave(56, 20, 1.6, COL.orangeDeep)}${heatWave(84, 30, 1.3, COL.orangeDeep)}
      </g>
      <g transform="translate(270 120)">
        <path d="M0 0 L-8 -42 L20 -18Z" fill="#F6F1E4" stroke="${COL.grey}" stroke-width="3"/>
        <path d="M10 0 L28 -40 L38 -8Z" fill="#F6F1E4" stroke="${COL.grey}" stroke-width="3"/>
        <path d="M2 -8 L-2 -30 L14 -16Z" fill="${COL.orange}" opacity=".75"/>
        ${heatWave(26, 6, 0.8, COL.orangeDeep)}
      </g>
      <g transform="translate(210 200)">
        <circle r="26" fill="#F6F1E4"/>
        <circle cx="-9" cy="-4" r="3" fill="${COL.ink}"/><circle cx="9" cy="-4" r="3" fill="${COL.ink}"/>
        <ellipse cx="0" cy="7" rx="6" ry="4" fill="${COL.ink}"/>
        <path d="M-12 16 Q0 24 12 16" stroke="${COL.ink}" stroke-width="2.5" fill="none"/>
      </g>
      ${snowflake(50, 50, 1)}${snowflake(350, 230, 1)}
    `;
  },

  turtle() {
    return `
      <rect width="400" height="300" fill="none"/>
      <path d="M0 150 Q100 140 200 148 Q300 156 400 146 V300 H0Z" fill="${COL.teal}" opacity=".35"/>
      <path d="M0 212 Q120 200 240 210 Q330 218 400 208 V300 H0Z" fill="#8A6B4A" opacity=".75"/>
      <g transform="translate(120 92) scale(.72)">
        ${ANIMAL_ART.turtle()}
      </g>
      <g fill="${COL.orange}" opacity=".8">
        <path d="M60 238 Q80 226 96 238 Q80 250 60 238Z"/>
        <path d="M300 250 Q318 238 334 250 Q318 262 300 250Z"/>
      </g>
      <g fill="none" stroke="${COL.snow}" stroke-width="3" opacity=".8">
        <circle cx="90" cy="196" r="6"/><circle cx="104" cy="176" r="4"/><circle cx="312" cy="186" r="5"/>
      </g>
      ${zzz(292, 116, 1)}
      ${snowflake(60, 60, 1.1)}${snowflake(330, 50, .9)}
    `;
  },

  polarBear() {
    return `
      <rect width="400" height="300" fill="none"/>
      <path d="M40 260 Q40 170 100 130 Q160 90 220 130 Q280 170 280 260Z" fill="${COL.snow}"/>
      <path d="M62 260 Q62 190 110 158 Q160 126 212 158 Q258 190 258 260Z" fill="#DDE6DA"/>
      <g transform="translate(108 152) scale(.46)">
        ${ANIMAL_ART.polarBear()}
      </g>
      <g transform="translate(206 188) scale(.3)">
        ${ANIMAL_ART.polarBear()}
      </g>
      <g fill="${COL.snow}" opacity=".9">
        <circle cx="80" cy="80" r="4"/><circle cx="130" cy="50" r="3"/><circle cx="320" cy="90" r="4"/><circle cx="350" cy="160" r="3"/><circle cx="40" cy="180" r="3"/>
      </g>
      ${zzz(300, 140, 1)}
      ${snowflake(320, 54, 1.2)}
    `;
  },

  whale() {
    return `
      <rect width="400" height="300" fill="none"/>
      <g transform="translate(60 70) scale(.7)">
        ${ANIMAL_ART.whale()}
      </g>
      <path d="M60 228 Q140 250 250 232 Q330 218 370 228" fill="none" stroke="${COL.orange}" stroke-width="5" stroke-dasharray="8 8" opacity=".8"/>
      <g transform="translate(60 244)">
        <rect width="280" height="14" rx="7" fill="${COL.yellow}"/>
        <rect y="18" width="280" height="10" rx="5" fill="${COL.cream}" opacity=".7"/>
      </g>
      <g fill="none" stroke="${COL.orangeDeep}" stroke-width="3" stroke-linecap="round" opacity=".75">
        <path d="M92 222 L92 196 M92 196 L82 206 M92 196 L102 206"/>
        <path d="M284 222 L284 196 M284 196 L274 206 M284 196 L294 206"/>
      </g>
      ${heatWave(200, 180, 1.2, COL.orangeDeep)}
    `;
  },

  squirrel() {
    return `
      <rect width="400" height="300" fill="none"/>
      <circle cx="200" cy="150" r="96" fill="${COL.yellow}" opacity=".2"/>
      <g transform="translate(96 40) scale(.78)">
        ${ANIMAL_ART.squirrel()}
      </g>
      <path d="M270 190 Q320 190 330 150 Q338 116 306 108" fill="none" stroke="${COL.brown}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
      ${zzz(306, 80, 1)}
      ${snowflake(70, 60, 1)}${snowflake(340, 230, .9)}
    `;
  },

  macaque() {
    return `
      <rect width="400" height="300" fill="none"/>
      <path d="M20 190 Q20 160 60 156 H340 Q380 160 380 190 V250 Q380 270 356 270 H44 Q20 270 20 250Z" fill="${COL.teal}" opacity=".35"/>
      <path d="M20 190 Q60 180 200 184 Q340 188 380 190" fill="none" stroke="${COL.snow}" stroke-width="4" opacity=".65"/>
      <g transform="translate(90 78) scale(.62)">
        ${ANIMAL_ART.macaque()}
      </g>
      <g transform="translate(176 96) scale(.5)">
        ${ANIMAL_ART.macaque()}
      </g>
      ${steam(120, 96, 1, COL.snow)}${steam(230, 76, .8, COL.snow)}
      <g fill="${COL.snow}" opacity=".9">
        <circle cx="60" cy="72" r="4"/><circle cx="300" cy="60" r="3"/><circle cx="340" cy="120" r="3"/>
      </g>
      ${snowflake(52, 50, 1)}${snowflake(336, 76, .9)}
    `;
  },

  tuatara() {
    return `
      <rect width="400" height="300" fill="none"/>
      <path d="M40 250 Q40 130 200 120 Q360 130 360 250Z" fill="#4A4030"/>
      <path d="M60 250 Q60 150 200 142 Q340 150 340 250Z" fill="#5E5038"/>
      <g transform="translate(76 98) scale(.52)">
        ${ANIMAL_ART.tuatara()}
      </g>
      <g transform="translate(196 106) scale(.4)">
        ${ANIMAL_ART.bird()}
      </g>
      ${zzz(280, 90, 1)}
      <g fill="#F3CF6C" opacity=".8">
        <circle cx="70" cy="70" r="3"/><circle cx="330" cy="60" r="2.5"/><circle cx="350" cy="140" r="2"/>
      </g>
    `;
  },

  bee() {
    return `
      <rect width="400" height="300" fill="none"/>
      <g fill="${COL.yellow}" opacity=".85">
        <path d="M200 42 L250 70 L250 126 L200 154 L150 126 L150 70Z"/>
        <path d="M120 108 L170 136 L170 192 L120 220 L70 192 L70 136Z"/>
        <path d="M280 108 L330 136 L330 192 L280 220 L230 192 L230 136Z"/>
        <path d="M200 170 L250 198 L250 254 L200 282 L150 254 L150 198Z"/>
      </g>
      <g transform="translate(120 96) scale(.3)">${ANIMAL_ART.bee()}</g>
      <g transform="translate(226 106) scale(.28)">${ANIMAL_ART.bee()}</g>
      <g transform="translate(166 174) scale(.3)">${ANIMAL_ART.bee()}</g>
      <g transform="translate(260 184) scale(.26)">${ANIMAL_ART.bee()}</g>
      ${heatWave(200, 150, 1.4, COL.orangeDeep)}
      ${zzz(318, 56, .8)}
    `;
  },

  bird() {
    return `
      <rect width="400" height="300" fill="none"/>
      <g transform="translate(80 46) scale(.58)">
        ${ANIMAL_ART.bird()}
      </g>
      <path d="M58 210 Q140 200 208 214 M228 210 Q300 198 354 212" fill="none" stroke="${COL.brown}" stroke-width="9" stroke-linecap="round"/>
      <g fill="none" stroke="${COL.teal}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M286 92 Q330 112 338 156 M338 156 L326 140 M338 156 L350 138"/>
      </g>
      <g fill="${COL.orange}" opacity=".75">
        <path d="M60 100 Q74 84 90 96 Q76 112 60 100Z"/>
      </g>
      ${heatWave(120, 140, 1, COL.orangeDeep)}
      <g fill="none" stroke="${COL.snow}" stroke-width="3" opacity=".7">
        <circle cx="330" cy="62" r="4"/><circle cx="350" cy="84" r="3"/>
      </g>
    `;
  },

  guanaco() {
    return `
      <rect width="400" height="300" fill="none"/>
      <g transform="translate(56 34) scale(.7)">
        ${ANIMAL_ART.guanaco()}
      </g>
      <path d="M80 244 Q200 222 330 242" fill="none" stroke="${COL.greenDeep}" stroke-width="14" stroke-linecap="round" opacity=".35"/>
      <g fill="${COL.orange}" opacity=".85">
        <path d="M226 228 Q248 218 268 228 L264 246 Q246 254 228 246Z"/>
        <path d="M286 232 Q306 222 324 232 L320 250 Q302 258 286 250Z"/>
      </g>
      ${snowflake(80, 66, 1)}${snowflake(320, 70, .9)}${snowflake(340, 220, .8)}
      ${zzz(300, 120, .9)}
    `;
  }
};

function answerArt(id) {
  const fn = FACT_ART[id] || FACT_ART.frog;
  return `<svg class="fact-svg" viewBox="0 0 400 300" role="img" aria-hidden="true">${fn()}</svg>`;
}

/* ---------------- ACTION PROP ICONS (80 × 80) ---------------- */

const PROPS = {
  "hot-chocolate": `<path d="M18 24 H56 V54 Q56 64 46 64 H28 Q18 64 18 54Z" fill="#FBF5E5" stroke="#2F2B26" stroke-width="3"/><path d="M56 32 Q70 32 70 44 Q70 56 56 56" fill="none" stroke="#2F2B26" stroke-width="3"/><ellipse cx="37" cy="26" rx="19" ry="5" fill="#6B3A22"/><circle cx="31" cy="24" r="4" fill="#FBF5E5"/><circle cx="43" cy="25" r="4" fill="#FBF5E5"/><path d="M37 14 q -6 -6 0 -12" fill="none" stroke="#2F2B26" stroke-width="2.5" stroke-linecap="round"/>`,
  earmuffs: `<path d="M16 44 Q16 18 40 18 Q64 18 64 44" fill="none" stroke="#2F2B26" stroke-width="5"/><circle cx="16" cy="48" r="11" fill="#EF6A2E"/><circle cx="64" cy="48" r="11" fill="#EF6A2E"/><circle cx="16" cy="48" r="5" fill="#FBF5E5"/><circle cx="64" cy="48" r="5" fill="#FBF5E5"/>`,
  trampoline: `<ellipse cx="40" cy="40" rx="28" ry="10" fill="#3B3A2A"/><ellipse cx="40" cy="36" rx="28" ry="10" fill="#4F8C8B"/><path d="M20 44 L14 66 M60 44 L66 66 M40 50 V68" stroke="#EF6A2E" stroke-width="5" stroke-linecap="round"/>`,
  "hot-bath": `<path d="M12 32 H64 V54 Q64 64 54 64 H22 Q12 64 12 54Z" fill="#FBF5E5" stroke="#2F2B26" stroke-width="3"/><path d="M18 32 Q18 22 30 22 H46 Q58 22 58 32" fill="none" stroke="#2F2B26" stroke-width="3"/><path d="M12 36 Q6 36 6 44 Q6 52 12 52" fill="none" stroke="#2F2B26" stroke-width="3"/><path d="M28 20 q -6 -8 0 -14 M42 20 q -6 -8 0 -14" fill="none" stroke="#4F8C8B" stroke-width="3" stroke-linecap="round"/>`,
  campfire: `<path d="M40 12 Q54 30 46 44 Q42 52 40 52 Q38 52 34 44 Q26 30 40 12Z" fill="#EF6A2E"/><path d="M40 26 Q48 38 43 46 Q40 50 38 46 Q34 38 40 26Z" fill="#F3CF6C"/><path d="M20 58 L60 58 M28 50 L48 66 M52 50 L32 66" stroke="#6B3D24" stroke-width="6" stroke-linecap="round"/>`,
  blanket: `<path d="M16 20 H64 V62 H16Z" fill="#F3CF6C"/><path d="M16 20 H64 V30 H16Z" fill="#EF6A2E"/><g stroke="#2F2B26" stroke-width="2.5" opacity=".5"><path d="M26 20 V62 M38 20 V62 M50 20 V62 M16 40 H64"/></g><path d="M16 20 Q10 20 10 26 V62" fill="none" stroke="#2F2B26" stroke-width="3"/>`,
  "build-home": `<path d="M14 40 L40 16 L66 40" fill="none" stroke="#6B3D24" stroke-width="6" stroke-linecap="round"/><path d="M22 38 V62 H58 V38" fill="#F3CF6C" stroke="#6B3D24" stroke-width="3"/><rect x="34" y="46" width="12" height="16" fill="#EF6A2E"/>`,
  "build-house": `<path d="M10 44 L38 18 L66 44" fill="none" stroke="#6B3D24" stroke-width="6" stroke-linecap="round"/><path d="M18 42 V64 H58 V42" fill="#F3CF6C" stroke="#6B3D24" stroke-width="3"/><rect x="32" y="50" width="12" height="14" fill="#EF6A2E"/><path d="M56 12 L68 24 M60 8 L72 20" stroke="#6B3D24" stroke-width="5" stroke-linecap="round"/><path d="M54 10 L62 18" stroke="#7E8E8C" stroke-width="7" stroke-linecap="round"/>`,
  "leg-warmers": `<path d="M20 12 H34 L32 42 Q32 52 44 56 L52 60 Q40 68 32 60 Q22 50 24 40Z" fill="#EF6A2E"/><path d="M46 12 H60 L58 42 Q58 52 66 56" fill="none" stroke="#EF6A2E" stroke-width="8" stroke-linecap="round"/><path d="M20 20 H34 M46 20 H60" stroke="#FBF5E5" stroke-width="3"/>`,
  "fly-south": `<path d="M10 40 Q30 18 54 26 L48 14 L72 30 L52 46 L54 34 Q34 30 18 48Z" fill="#4F8C8B"/><path d="M14 60 Q30 50 44 58" fill="none" stroke="#2F2B26" stroke-width="3" stroke-dasharray="3 5" stroke-linecap="round"/>`,
  "turn-heat": `<rect x="20" y="16" width="40" height="50" rx="6" fill="#D9A14A" stroke="#6B3D24" stroke-width="3"/><g stroke="#6B3D24" stroke-width="3"><path d="M28 22 V60 M36 22 V60 M44 22 V60 M52 22 V60"/></g><circle cx="64" cy="30" r="6" fill="#EF6A2E"/><path d="M64 36 V48" stroke="#6B3D24" stroke-width="3"/>`,
  sunbathe: `<circle cx="40" cy="40" r="16" fill="#F3CF6C"/><g stroke="#E4B84B" stroke-width="4" stroke-linecap="round"><path d="M40 12 V4 M40 76 V68 M12 40 H4 M76 40 H68 M20 20 L14 14 M60 60 L66 66 M60 20 L66 14 M20 60 L14 66"/></g>`,
  huddle: `<circle cx="26" cy="40" r="14" fill="#4F8C8B"/><circle cx="54" cy="40" r="14" fill="#8FBE99"/><circle cx="40" cy="26" r="14" fill="#F3CF6C"/><circle cx="26" cy="40" r="4" fill="#FBF5E5"/><circle cx="54" cy="40" r="4" fill="#FBF5E5"/><circle cx="40" cy="26" r="4" fill="#FBF5E5"/>`,
  snowsuit: `<path d="M28 14 H52 L58 34 L52 64 H28 L22 34Z" fill="#EF6A2E" stroke="#D9531E" stroke-width="3"/><path d="M28 14 Q40 22 52 14" fill="none" stroke="#FBF5E5" stroke-width="4"/><path d="M30 34 H50 M30 46 H50" stroke="#FBF5E5" stroke-width="3"/><circle cx="40" cy="34" r="2" fill="#FBF5E5"/><circle cx="40" cy="46" r="2" fill="#FBF5E5"/>`,
  "dig-den": `<path d="M8 62 Q30 22 72 62Z" fill="#FBF5E5" stroke="#2F2B26" stroke-width="3"/><path d="M26 62 Q26 40 40 38 Q54 40 54 62Z" fill="#4A4030"/><path d="M52 18 L66 4 M58 24 L72 12" stroke="#6B3D24" stroke-width="4" stroke-linecap="round"/>`
};

function propSVG(id, cls = "") {
  const p = PROPS[id] || PROPS["hot-chocolate"];
  return `<svg class="prop-svg ${cls}" viewBox="0 0 80 80" aria-hidden="true">${p}</svg>`;
}

function sceneSVG(id) {
  const fn = SCENES[id] || SCENES.frog;
  // The page colour lives in CSS so the illustration can bleed
  // seamlessly into the question page, like a printed picture book.
  const inner = fn().replace(/<rect width="800" height="560" fill="[^"]*"\/>/, "");
  return `<svg class="scene-svg" viewBox="0 0 800 560" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
}

const FACE_VIEWBOX = {
  frog: "120 86 160 168",
  penguin: "138 80 124 158",
  butterfly: "62 100 276 238",
  fox: "134 92 132 146",
  turtle: "80 128 280 182",
  polarBear: "142 102 116 146",
  whale: "60 120 300 180",
  squirrel: "142 102 116 146",
  macaque: "140 100 120 146",
  tuatara: "268 202 102 96",
  bee: "150 120 100 120",
  bird: "142 122 116 140",
  guanaco: "176 68 96 174",
  beaver: "142 120 116 140"
};

function portraitSVG(id, cls = "", mode = "full") {
  const fn = ANIMAL_ART[id] || ANIMAL_ART.frog;
  const vb = mode === "face" ? (FACE_VIEWBOX[id] || "60 50 280 320") : "60 50 280 320";
  return `<svg class="portrait-svg ${cls}" viewBox="${vb}" role="img" aria-hidden="true">${fn()}</svg>`;
}

/* ---------------- SMALL ICONS ---------------- */

const ICONS = {
  star: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 L25 15 L38 16 L28 25 L31 38 L20 31 L9 38 L12 25 L2 16 L15 15Z" fill="currentColor"/></svg>`,
  lock: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="18" width="22" height="17" rx="4" fill="currentColor"/><path d="M14 18 V13 Q14 6 20 6 Q26 6 26 13 V18" fill="none" stroke="currentColor" stroke-width="4"/></svg>`,
  check: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 21 L17 30 L33 11" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrow: `<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 16 Q26 4 48 14 M38 6 L50 15 L36 22" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  snow: `<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M20 4 V36 M6 12 L34 28 M34 12 L6 28"/></g></svg>`,
  speaker: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 16 H14 L24 8 V32 L14 24 H6Z" fill="currentColor"/><path d="M29 14 Q34 20 29 26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`
};

/**
 * =====================================================
 * GERADOR DE PLACEHOLDERS DE FOTOGRAFIA (SVG)
 * =====================================================
 *
 * Cria imagens estilizadas (SVG) que emulam, de forma
 * artística, as fotografias descritas no briefing:
 *
 *   - hero-main.svg        -> retrato feminino em estúdio
 *   - advogada-1.svg       -> retrato (marca 1)
 *   - advogada-2.svg       -> retrato (marca 2)
 *   - dupla-advogadas.svg  -> duas advogadas lado a lado
 *   - ../logo/logo-souza-campos.svg : logotipo estático
 *
 * IMPORTANTE:
 *  - Estes arquivos são PLACEHOLDERS. Para colocar as
 *    fotos reais, substitua os arquivos gerados e
 *    atualize os caminhos em `src/config/images.ts`.
 *
 * Execute com:  node scripts/generate-placeholders.mjs
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/* ---------------------------------------------------------------- */
/* Busto estilizado (cabeça + cabelo + pescoço + ombros)             */
/* ---------------------------------------------------------------- */

function bust(cx, headCY, hr, canvasH, fills) {
  const neckTop = headCY + hr * 0.78;
  const yTop = headCY + hr * 1.35;
  const w = hr * 2.7;

  return [
    `<path d="M0,${canvasH} L${cx - w},${canvasH} L${cx - w},${yTop + hr * 2.4} C${cx - w},${yTop - hr * 0.5} ${cx - hr * 0.95},${yTop - hr * 1.05} ${cx - hr * 0.32},${yTop - hr * 0.12} C${cx + hr * 0.32},${yTop - hr * 0.12} ${cx + hr * 0.95},${yTop - hr * 1.05} ${cx + w},${yTop - hr * 0.5} L${cx + w},${yTop + hr * 2.4} L${cx + w},${canvasH} Z" fill="${fills.torso}"/>`,
    `<path d="M${cx - hr * 0.32},${neckTop} L${cx + hr * 0.32},${neckTop} L${cx + hr * 0.3},${yTop + hr * 0.26} Q${cx},${yTop + hr * 0.44} ${cx - hr * 0.3},${yTop + hr * 0.26} Z" fill="${fills.torso}"/>`,
    `<ellipse cx="${cx}" cy="${headCY}" rx="${hr * 0.66}" ry="${hr}" fill="${fills.head}"/>`,
    // cabelo (dome sobre o topo da cabeça)
    `<path d="M${cx - hr * 0.66},${headCY - hr * 0.12} A ${hr * 0.74} ${hr * 0.96} 0 0 1 ${cx + hr * 0.66},${headCY - hr * 0.12} Z" fill="${fills.hair}" opacity="0.75"/>`,
    // luz dourada de contorno (rim light)
    `<path d="M${cx + hr * 0.3},${headCY - hr * 1.5} Q${cx + hr * 0.8},${headCY - hr * 0.25} ${cx + hr * 0.42},${headCY + hr * 0.7}" fill="none" stroke="${fills.rim}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M${cx + hr * 0.55},${yTop - hr * 0.75} C${cx + hr * 1.35},${yTop - hr * 0.15} ${cx + hr * 1.85},${yTop + hr * 0.7} ${cx + hr * 1.98},${yTop + hr * 1.7}" fill="none" stroke="${fills.rim}" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`,
  ].join('\n  ');
}

function portrait({ width, height, cx, headCY, hr, bg, glow, fig, rim }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Retrato de estúdio">
  <defs>
    <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${bg[0]}"/>
      <stop offset="55%" stop-color="${bg[1]}"/>
      <stop offset="100%" stop-color="${bg[2]}"/>
    </linearGradient>
    <radialGradient id="studio" cx="50%" cy="40%" r="62%">
      <stop offset="0%" stop-color="${glow}" stop-opacity="0.85"/>
      <stop offset="58%" stop-color="${glow}" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="figHead" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${fig[0]}"/>
      <stop offset="100%" stop-color="${fig[1]}"/>
    </linearGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1b1a1c"/>
      <stop offset="100%" stop-color="#0c0c0e"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bgG)"/>
  <rect width="100%" height="100%" fill="url(#studio)"/>
  <g>
  ${bust(cx, headCY, hr, height, {
    torso: 'url(#figHead)',
    head: 'url(#figHead)',
    hair: 'url(#hair)',
    rim,
  })}
  </g>
</svg>
`;
}

function write(file, content) {
  const full = join(ROOT, 'public', file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  console.log('Gravado: public/' + file);
}

/* ------------------------------------------------------------------ */
/* 1. HERO — retrato feminino em estúdio (fundo cinza, dourado sutil)  */
/* ------------------------------------------------------------------ */

write(
  'images/hero/hero-main.svg',
  portrait({
    width: 1200,
    height: 1600,
    cx: 600,
    headCY: 470,
    hr: 165,
    bg: ['#2b2c30', '#141416', '#0a0a0b'],
    glow: '#E0BE74',
    fig: ['#35363b', '#0f0f11'],
    rim: '#D4AE5A',
  }),
);

/* ------------------------------------------------------------------ */
/* 2. ADVOGADA 1 — tom palha/caramelo (blazer escuro, fundo neutro)    */
/* ------------------------------------------------------------------ */

write(
  'images/team/advogada-1.svg',
  portrait({
    width: 1200,
    height: 1500,
    cx: 600,
    headCY: 440,
    hr: 155,
    bg: ['#2a2622', '#16120f', '#0b0908'],
    glow: 'rgba(230,190,120,0.5)',
    fig: ['#3a322c', '#12100d'],
    rim: '#C79A3E',
  }),
);

/* ------------------------------------------------------------------ */
/* 3. ADVOGADA 2 — presença marcante (fundo mais frio)                 */
/* ------------------------------------------------------------------ */

write(
  'images/team/advogada-2.svg',
  portrait({
    width: 1200,
    height: 1500,
    cx: 600,
    headCY: 440,
    hr: 155,
    bg: ['#23262b', '#101114', '#090a0c'],
    glow: 'rgba(199,154,62,0.5)',
    fig: ['#32343a', '#0e0f11'],
    rim: '#E0BE74',
  }),
);

/* ------------------------------------------------------------------ */
/* 4. INSTITUCIONAL — as duas advogadas lado a lado (fundo claro)      */
/* ------------------------------------------------------------------ */

write('images/team/dupla-advogadas.svg', (() => {
  const fig1 = bust(430, 410, 130, 1000, {
    torso: 'url(#figD)',
    head: 'url(#figD)',
    hair: '#191817',
    rim: '#C79A3E',
  });
  const fig2 = bust(1010, 415, 128, 1000, {
    torso: 'url(#figD)',
    head: 'url(#figD)',
    hair: '#1c1a19',
    rim: '#D4AE5A',
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 1000" role="img" aria-label="As duas advogadas lado a lado">
  <defs>
    <linearGradient id="bgD" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7E2D9"/>
      <stop offset="56%" stop-color="#DED8CD"/>
      <stop offset="100%" stop-color="#C9C2B5"/>
    </linearGradient>
    <linearGradient id="figD" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#262522"/>
      <stop offset="100%" stop-color="#101010"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bgD)"/>
  <g>
    ${fig1}
  </g>
  <g>
    ${fig2}
  </g>
</svg>
`;
})());

/* ------------------------------------------------------------------ */
/* 5. LOGOTIPO ESTÁTICO (arquivo para assets / Open Graph)             */
/* ------------------------------------------------------------------ */

write('images/logo/logo-souza-campos.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 128" role="img" aria-label="Logotipo Souza & Campos">
  <defs>
    <linearGradient id="goldL" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E0BE74"/>
      <stop offset="55%" stop-color="#D4AE5A"/>
      <stop offset="100%" stop-color="#C79A3E"/>
    </linearGradient>
  </defs>
  <!-- Símbolo: três pilares + arco elíptico -->
  <g stroke-linecap="round">
    <path d="M104 56 Q130 16 156 56" fill="none" stroke="url(#goldL)" stroke-width="3"/>
    <path d="M110 56 Q130 18 150 56" fill="none" stroke="url(#goldL)" stroke-width="2" opacity="0.8"/>
    <rect x="102" y="52" width="7" height="30" rx="2" fill="none" stroke="url(#goldL)" stroke-width="2.5"/>
    <rect x="126.5" y="46" width="7" height="36" rx="2" fill="url(#goldL)"/>
    <rect x="151" y="52" width="7" height="30" rx="2" fill="none" stroke="url(#goldL)" stroke-width="2.5"/>
    <rect x="99" y="80" width="62" height="1.8" rx="0.9" fill="url(#goldL)" opacity="0.85"/>
  </g>
  <!-- Wordmark -->
  <text x="215" y="62" text-anchor="middle" font-family="&quot;Cormorant Garamond&quot;, Georgia, serif" font-size="27" font-weight="600" letter-spacing="9" fill="#F8F7F4">SOUZA <tspan fill="#C79A3E">&amp;</tspan> CAMPOS</text>
  <!-- Linha institucional -->
  <text x="215" y="94" text-anchor="middle" font-family="Georgia, serif" font-size="9" letter-spacing="6.5" fill="#A7ADB5">ADVOCACIA E CONSULTORIA JURÍDICA</text>
</svg>
`);

console.log('Todos os placeholders foram gravados em /public/images.');
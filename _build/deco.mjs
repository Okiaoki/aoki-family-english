/* 装飾システム — 手描きモチーフのスプライト ＋ 種固定RNGによる散布
   もりのこ実測（画像44/小装飾28/12セクション）に密度を合わせるための土台。
   ・セクションごとに「使うモチーフの種類」と「密度」を変える（同一図形の反復＝AI tell を回避）
   ・全て pointer-events:none / z-index 0 / transform・opacityのみ（iOS安全） */

const S = 'stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"';

/* 20種のモチーフ（手描き線＋一部塗り）。viewBoxは全て 0 0 40 40 に統一 */
export const MOTIFS = {
  star: `<path d="M20 5.5l4.2 8.9 9.6 1.3-7 6.8 1.8 9.7L20 27.6l-8.6 4.6 1.8-9.7-7-6.8 9.6-1.3Z" ${S}/>`,
  clover: `<path d="M20 21c-3.6-5-9.5-4.6-9.5.2 0 3 2.6 4.6 5.4 4.6M20 21c3.6-5 9.5-4.6 9.5.2 0 3-2.6 4.6-5.4 4.6" ${S}/><path d="M20 21c-5-3.6-4.6-9.5.2-9.5 3 0 4.6 2.6 4.6 5.4M20 21c-3 3.4-2 8.6-1 12" ${S}/>`,
  note: `<path d="M17 29V11l13-3v16" ${S}/><ellipse cx="13.5" cy="29.5" rx="4.5" ry="3.6" ${S}/><ellipse cx="26.5" cy="26.5" rx="4.5" ry="3.6" ${S}/>`,
  pencil: `<path d="M9 31l3-7L27 9l5 5-15 15Z" ${S}/><path d="M24 12l5 5" ${S}/><path d="M9 31l6-2" ${S}/>`,
  apple: `<path d="M20 14c-6-4-12 0-12 8s6 12 9 12c1.4 0 2-.6 3-.6s1.6.6 3 .6c3 0 9-4 9-12s-6-12-12-8Z" ${S}/><path d="M20 14v-4M20 10c2-2 4-2.4 6-2" ${S}/>`,
  block: `<rect x="8" y="8" width="24" height="24" rx="5" ${S}/><path d="M14.5 25V15l5 7 5-7v10" ${S}/>`,
  globe: `<circle cx="20" cy="20" r="12" ${S}/><path d="M8 20h24M20 8c4 4.4 4 19.6 0 24M20 8c-4 4.4-4 19.6 0 24" ${S}/>`,
  plane: `<path d="M33 8L7 18l9 4 4 9Z" ${S}/><path d="M16 22l17-14" ${S}/>`,
  clock: `<circle cx="20" cy="20" r="12" ${S}/><path d="M20 12v8l6 3" ${S}/>`,
  rainbow: `<path d="M6 30a14 14 0 0 1 28 0" ${S}/><path d="M11 30a9 9 0 0 1 18 0" ${S}/><path d="M16 30a4 4 0 0 1 8 0" ${S}/>`,
  heart: `<path d="M20 32S7 24 7 16.5A6.5 6.5 0 0 1 20 13a6.5 6.5 0 0 1 13 3.5C33 24 20 32 20 32Z" ${S}/>`,
  bubble: `<path d="M8 13a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9l-7 5v-5h-.5a4 4 0 0 1-3.5-4Z" ${S}/>`,
  cloud: `<path d="M13 28a6 6 0 0 1 0-12 8 8 0 0 1 15-2 6 6 0 0 1 1 14Z" ${S}/>`,
  sun: `<circle cx="20" cy="20" r="7" ${S}/><path d="M20 5v4M20 31v4M5 20h4M31 20h4M9.4 9.4l2.8 2.8M27.8 27.8l2.8 2.8M30.6 9.4l-2.8 2.8M12.2 27.8l-2.8 2.8" ${S}/>`,
  book: `<path d="M20 12c-3.4-2.6-7.6-3.4-12-2.6v18c4.4-.8 8.6 0 12 2.6 3.4-2.6 7.6-3.4 12-2.6v-18c-4.4-.8-8.6 0-12 2.6Z" ${S}/><path d="M20 12v18" ${S}/>`,
  crayon: `<path d="M15 34l-4-9 6-17 6 2-2 18Z" ${S}/><path d="M11 25l10 3" ${S}/>`,
  balloon: `<path d="M20 26c5 0 9-4.6 9-10.4S25 5 20 5s-9 4.8-9 10.6S15 26 20 26Z" ${S}/><path d="M20 26v3M20 29c-3 2.6 3 4.4 0 7" ${S}/>`,
  flower: `<circle cx="20" cy="20" r="3.4" ${S}/><path d="M20 16.6c-1-4.4 1-7 3-6.4 2 .6 2 4-3 6.4Zm3.4 3.4c4.4-1 7 1 6.4 3-.6 2-4 2-6.4-3Zm-3.4 3.4c1 4.4-1 7-3 6.4-2-.6-2-4 3-6.4Zm-3.4-3.4c-4.4 1-7-1-6.4-3 .6-2 4-2 6.4 3Z" ${S}/>`,
  butterfly: `<path d="M20 12v16" ${S}/><path d="M20 14c-3-5-12-6-12 1 0 6 8 8 12 4Zm0 0c3-5 12-6 12 1 0 6-8 8-12 4Z" ${S}/>`,
  arc: `<path d="M6 30C10 14 30 14 34 30" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 7" fill="none"/>`,
  wave: `<path d="M5 22c3.4-6 6.6-6 10 0s6.6 6 10 0 6.6-6 10 0" ${S}/>`,
  zigzag: `<path d="M5 26l7-10 6 8 6-12 5 9 6-7" ${S}/>`,
  ring: `<circle cx="20" cy="20" r="12" stroke="currentColor" stroke-width="2.4" fill="none"/><circle cx="20" cy="20" r="5" stroke="currentColor" stroke-width="2.4" fill="none"/>`,
  dots: `<circle cx="10" cy="12" r="2.6" fill="currentColor"/><circle cx="21" cy="9" r="2" fill="currentColor"/><circle cx="30" cy="15" r="2.6" fill="currentColor"/><circle cx="14" cy="24" r="2" fill="currentColor"/><circle cx="25" cy="27" r="2.6" fill="currentColor"/><circle cx="33" cy="30" r="2" fill="currentColor"/>`,
  abc: `<path d="M6 27l4.5-13 4.5 13M7.6 22.4h5.8" ${S}/><path d="M19 14h4.6a3.2 3.2 0 0 1 0 6.4H19Zm0 6.4h5.2a3.3 3.3 0 0 1 0 6.6H19Z" ${S}/><path d="M35 16.6a5.6 5.6 0 0 0-4-1.6c-3.2 0-5.4 2.6-5.4 6s2.2 6 5.4 6c1.6 0 3-.6 4-1.6" ${S}/>`,
  hand: `<path d="M17 30V13.5a2.5 2.5 0 1 1 5 0V21" ${S}/><path d="M22 21v-2.5a2.5 2.5 0 1 1 5 0V23" ${S}/><path d="M27 21.5a2.5 2.5 0 1 1 5 0V27c0 5-3.4 8-8 8h-2c-3 0-4.8-1.2-6.4-3.6L12 26c-1-1.4-.6-2.8.8-3.6 1.2-.8 2.6-.4 3.4.8L17 25" ${S}/>`,
};

export const spriteSheet = () =>
  `<svg class="c-sprite" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">
  ${Object.entries(MOTIFS)
    .map(([k, d]) => `<symbol id="d-${k}" viewBox="0 0 40 40">${d}</symbol>`)
    .join('\n  ')}
</svg>`;

/* 種固定RNG（同じ seed なら常に同じ配置＝ビルド再現性） */
const rng = (seed) => {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
};

const COLORS = ['leaf', 'sun', 'coral', 'blue', 'mint', 'ink-mute'];

/**
 * 装飾フィールドを1枚返す。
 * @param {number} seed  配置の種
 * @param {string[]} kinds 使うモチーフ（セクションごとに変える）
 * @param {number} count 個数
 * @param {object} o { min,max: サイズpx / colors: 使う色 / band: 配置帯 'edge'|'all' }
 */
export const decoField = (seed, kinds, count, o = {}) => {
  const r = rng(seed);
  const { min = 26, max = 64, colors = COLORS, band = 'edge', opacity = 0.55 } = o;
  const items = [];
  for (let i = 0; i < count; i++) {
    const kind = kinds[Math.floor(r() * kinds.length)];
    const size = Math.round(min + r() * (max - min));
    const color = colors[Math.floor(r() * colors.length)];
    // band=edge のときは中央40%を避けて左右の余白に寄せる（本文と干渉させない）
    let x = r() * 100;
    if (band === 'edge') x = r() < 0.5 ? r() * 26 : 74 + r() * 26;
    const y = 2 + r() * 96;
    const rot = Math.round(-28 + r() * 56);
    items.push(
      `<span class="c-deco c-deco--${color}" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%;--s:${size}px;--rot:${rot}deg;--o:${opacity}" data-depth="${(0.04 + r() * 0.12).toFixed(2)}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#d-${kind}"/></svg></span>`
    );
  }
  return `<div class="c-decos" aria-hidden="true">${items.join('')}</div>`;
};

/* 小さな楕円写真を散らす（もりのこの「小装飾画像」に相当・既存素材を再利用） */
export const photoDust = (seed, files, count, o = {}) => {
  const r = rng(seed);
  const { min = 64, max = 132, band = 'edge' } = o;
  const items = [];
  for (let i = 0; i < count; i++) {
    const f = files[Math.floor(r() * files.length)];
    const w = Math.round(min + r() * (max - min));
    const h = Math.round(w * (0.72 + r() * 0.5));
    let x = r() * 100;
    if (band === 'edge') x = r() < 0.5 ? r() * 18 : 82 + r() * 18;
    const y = 4 + r() * 92;
    items.push(
      `<span class="c-dust" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%;--w:${w}px;--h:${h}px" data-depth="${(0.05 + r() * 0.12).toFixed(2)}"><img src="assets/img/${f}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></span>`
    );
  }
  return `<div class="c-dusts" aria-hidden="true">${items.join('')}</div>`;
};

export const PHOTOS = [
  'gallery-01.webp', 'gallery-02.webp', 'gallery-03.webp', 'gallery-04.webp', 'gallery-05.webp', 'gallery-06.webp',
  'method-songs.webp', 'method-roleplay.webp', 'event-halloween.webp', 'room-wide.webp', 'entrance.webp',
  'lesson-kids-detail.webp', 'lesson-mothers-detail.webp', 'lesson-fathers-detail.webp', 'family-together.webp', 'concept.webp',
];

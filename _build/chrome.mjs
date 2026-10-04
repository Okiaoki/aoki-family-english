// 共通chrome（head / header / drawer / side-cta / footer / modal / CTA帯）
// デザイン憲法: _notes/design-constitution.md
import { spriteSheet, decoField, photoDust, PHOTOS } from './deco.mjs';
export { decoField, photoDust, PHOTOS };

export const SITE = {
  name: 'Aoki Family English',
  origin: 'https://sumiyakastudio.github.io/aoki-family-english',
  tel: '03-XXXX-XXXX',
  hours: '平日 10:00〜19:00 ／ 土曜 9:00〜17:00',
  zip: '〒156-0052',
  addr: '東京都世田谷区経堂2-5-8 AOKIビル 2F',
  station: '小田急線 経堂駅 南口 徒歩4分',
};

export const NAV = [
  { href: 'about.html', label: '教室について', key: 'about' },
  { href: 'course.html', label: 'コース', key: 'course' },
  { href: 'teacher.html', label: '講師', key: 'teacher' },
  { href: 'price.html', label: '料金', key: 'price' },
  { href: 'voice.html', label: '生徒の声', key: 'voice' },
  { href: 'contact.html', label: 'お問い合わせ', key: 'contact' },
];

/* ---------- 手描き線のインラインSVG（旧デザインの絵文字を全置換） ---------- */
const S = (d, extra = '') =>
  `<svg class="c-ico" viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">${d}${extra}</svg>`;
const stroke = 'stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';

export const ICON = {
  family: S(`<circle cx="15" cy="14" r="5" ${stroke}/><circle cx="32" cy="12" r="4" ${stroke}/><circle cx="24" cy="30" r="3.4" ${stroke}/>
    <path d="M6 34c1.5-6 5-9 9-9s7.5 3 9 9" ${stroke}/><path d="M27 30c1.4-4.6 4-7 7-7s5.6 2.4 7 7" ${stroke}/>
    <path d="M17 42c2.4-3 11.6-3 14 0" ${stroke}/>`),
  note: S(`<path d="M19 34V13l17-4v21" ${stroke}/><ellipse cx="14.5" cy="34.5" rx="5.5" ry="4.5" ${stroke}/><ellipse cx="31.5" cy="30.5" rx="5.5" ry="4.5" ${stroke}/>
    <path d="M40 12c2 1.6 2.4 4 1 6" ${stroke}/>`),
  leaf: S(`<path d="M10 38C8 24 17 12 38 10c2 20-9 29-23 28Z" ${stroke}/><path d="M31 17c-8 4-13 10-16 21" ${stroke}/>`),
  smile: S(`<circle cx="24" cy="24" r="16" ${stroke}/><path d="M17 21.5c.6-1.2 1.4-1.8 2.4-1.8s1.8.6 2.4 1.8" ${stroke}/>
    <path d="M26.2 21.5c.6-1.2 1.4-1.8 2.4-1.8s1.8.6 2.4 1.8" ${stroke}/><path d="M17 29c2 2.6 4.4 3.9 7 3.9s5-1.3 7-3.9" ${stroke}/>`),
  hands: S(`<path d="M8 27l7-7 6 5 6-6 7 6" ${stroke}/><path d="M8 27c0 6 5 11 11 11h10c6 0 11-5 11-11" ${stroke}/>
    <path d="M15 20l-2-6M33 19l3-6" ${stroke}/>`),
  eye: S(`<path d="M6 24c5-7 11-10.5 18-10.5S37 17 42 24c-5 7-11 10.5-18 10.5S11 31 6 24Z" ${stroke}/><circle cx="24" cy="24" r="5" ${stroke}/>`),
  hand: S(`<path d="M20 34V12.5a3 3 0 1 1 6 0V22" ${stroke}/><path d="M26 22v-3a3 3 0 1 1 6 0v5" ${stroke}/>
    <path d="M32 24.5a3 3 0 1 1 6 0V30c0 7-4.6 11-11 11h-3c-4 0-6.4-1.6-8.4-4.6L12 30c-1.2-1.8-.6-3.6 1-4.6 1.6-1 3.4-.5 4.4 1L20 30" ${stroke}/>`),
  book: S(`<path d="M24 14c-4-3-9-4-15-3v22c6-1 11 0 15 3 4-3 9-4 15-3V11c-6-1-11 0-15 3Z" ${stroke}/><path d="M24 14v22" ${stroke}/>`),
  talk: S(`<path d="M8 15a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8l-7 5v-5h-1a4 4 0 0 1-4-4Z" ${stroke}/>
    <path d="M34 19h2a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-1v5l-6-5" ${stroke}/>`),
  star: S(`<path d="M24 8.5l4.6 9.8 10.4 1.5-7.6 7.6 1.9 10.8L24 33l-9.3 5.2 1.9-10.8L9 19.8l10.4-1.5Z" ${stroke}/>`),
  mail: S(`<rect x="7" y="12" width="34" height="24" rx="4" ${stroke}/><path d="M8.5 15.5L24 26l15.5-10.5" ${stroke}/>`),
  phone: S(`<path d="M13 9c2.6 0 3.4 1.4 4.4 4l1.6 4c.6 1.6.2 2.6-1.2 3.6l-2 1.4c1.6 4.4 5.2 8 9.6 9.6l1.4-2c1-1.4 2-1.8 3.6-1.2l4 1.6c2.6 1 4 1.8 4 4.4 0 3.4-3 6.6-6.4 6.6C19.6 41 7 28.4 7 15.4 7 12 10 9 13 9Z" ${stroke}/>`),
  cup: S(`<path d="M11 14h22v11c0 6-5 10-11 10s-11-4-11-10Z" ${stroke}/><path d="M33 17h3.5a4.5 4.5 0 1 1 0 9H33" ${stroke}/>
    <path d="M14 39h18" ${stroke}/><path d="M18 8.5c-1 1.6-1 2.6 0 4M25 8c-1 1.6-1 2.6 0 4" ${stroke}/>`),
  case: S(`<rect x="7" y="16" width="34" height="21" rx="4" ${stroke}/><path d="M18 16v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" ${stroke}/><path d="M7 25h34" ${stroke}/>`),
  palette: S(`<path d="M24 8c9.4 0 17 6.6 17 14.6 0 5-3.8 7.4-7.6 7.4h-3.2c-2 0-3.4 1.4-3.4 3.2 0 .9.4 1.7.9 2.4.5.7.9 1.4.9 2.2 0 1.4-1.2 2.2-3 2.2C15.4 40 7 32.8 7 23.6 7 15 14.6 8 24 8Z" ${stroke}/>
    <circle cx="16" cy="21" r="2.2" ${stroke}/><circle cx="24" cy="16" r="2.2" ${stroke}/><circle cx="32" cy="20" r="2.2" ${stroke}/>`),
  clock: S(`<circle cx="24" cy="24" r="16" ${stroke}/><path d="M24 14v10l7 4" ${stroke}/>`),
  pin: S(`<path d="M24 41c8-9 12-15 12-20a12 12 0 1 0-24 0c0 5 4 11 12 20Z" ${stroke}/><circle cx="24" cy="20.5" r="4.5" ${stroke}/>`),
  wave: S(`<path d="M5 28c4-7 8-7 12 0s8 7 12 0 8-7 12 0" ${stroke}/>`),
};

/* 手描き風の下線（見出し用・パスは意図的に不均一） */
export const underline = (color = 'var(--leaf)') =>
  `<svg class="c-underline" viewBox="0 0 220 14" fill="none" aria-hidden="true" preserveAspectRatio="none">
    <path d="M3 9.5C36 4.5 84 3 128 5.5c30 1.7 60 4 89 1.5" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
  </svg>`;

/* パステルのブロブ（アンカーの -yellow / -green / -pink を踏襲） */
export const blobs = (list) =>
  `<div class="c-blobs" aria-hidden="true">${list
    .map((b) => `<span class="c-blob c-blob--${b.c}" style="--x:${b.x};--y:${b.y};--s:${b.s}" data-depth="${b.d ?? 0.06}"></span>`)
    .join('')}</div>`;

/* 楕円クロップ写真（アンカーの核。比率はあえてバラす） */
export const ellipse = (src, alt, { w, h, cls = '', depth = null, dir = 'up', eager = false } = {}) =>
  `<div class="c-ellipse ${cls}"${depth !== null ? ` data-depth="${depth}"` : ''} data-r data-dir="${dir}" style="--w:${w}px;--h:${h}px">
    <img src="assets/img/${src}" alt="${alt}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
  </div>`;

export const marquee = (text, { cls = '', repeat = 4 } = {}) =>
  `<div class="c-marquee ${cls}" aria-hidden="true"><div class="c-marquee__track">${Array.from(
    { length: repeat },
    () => `<span class="c-marquee__item">${text}</span>`
  ).join('')}</div></div>`;

const head = (p) => `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${SITE.origin}/${p.file === 'index.html' ? '' : p.file}">
<meta property="og:type" content="${p.file === 'index.html' ? 'website' : 'article'}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${SITE.origin}/${p.file === 'index.html' ? '' : p.file}">
<meta property="og:image" content="${SITE.origin}/assets/img/ogp.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FBF7F0">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/yakuhanjp@4.1.1/dist/css/yakuhanjp-noto.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Archivo:wght@400;500;600&display=swap">
<link rel="stylesheet" href="assets/css/style.css?v=2">
${p.jsonld ? `<script type="application/ld+json">${JSON.stringify(p.jsonld)}</script>` : ''}`;

/* ロゴ＝手描きマーク＋和欧混植のワードマーク（インラインSVGで本文フォントを継承） */
export const logo = (tag = 'span') => `<${tag} class="c-logo">
  <svg class="c-logo__mark" viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <path d="M8 33C5.6 20 13 8.5 36 6.5c2.4 19-8.4 28.5-23 28" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M29 13.5c-7.5 4-12 10-14.6 20" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="19" cy="17.5" r="1.7" fill="currentColor"/>
    <circle cx="26.5" cy="15" r="1.7" fill="currentColor"/>
    <path d="M19.5 23c1.8 1.6 4.2 1.2 6-.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </svg>
  <span class="c-logo__txt"><b>Aoki Family</b><i>English</i></span>
</${tag}>`;

const header = (nav) => `<a class="p-skip" href="#main">メインコンテンツへスキップ</a>
<header class="l-header" role="banner">
  <div class="l-header__inner">
    <a href="index.html" class="l-header__logo" aria-label="${SITE.name} トップ">${logo()}</a>
    <nav class="l-header__nav" aria-label="メインナビゲーション">
      <ul class="l-header__links">
        ${NAV.map(
          (n) =>
            `<li><a href="${n.href}" class="l-header__link"${nav === n.key ? ' aria-current="page"' : ''}>${n.label}</a></li>`
        ).join('\n        ')}
      </ul>
      <button class="c-btn c-btn--sm l-header__cta" type="button" data-open-booking>無料体験</button>
    </nav>
    <button class="l-header__burger" type="button" aria-label="メニューを開く" aria-expanded="false" aria-controls="drawer">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
<div class="l-drawer" id="drawer" hidden>
  <nav class="l-drawer__inner" aria-label="モバイルメニュー">
    <ul class="l-drawer__links">
      <li><a href="index.html">ホーム</a></li>
      ${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('\n      ')}
    </ul>
    <button class="c-btn c-btn--lg" type="button" data-open-booking>無料体験レッスン</button>
    <p class="l-drawer__tel"><a href="tel:${SITE.tel.replace(/-/g, '')}">${SITE.tel}</a><span>${SITE.hours}</span></p>
  </nav>
</div>
<div class="l-sidecta" aria-hidden="false">
  <button class="l-sidecta__btn" type="button" data-open-booking><span>無料体験レッスン</span></button>
  <a class="l-sidecta__btn l-sidecta__btn--ghost" href="contact.html"><span>お問い合わせ</span></a>
</div>`;

export const ctaBand = ({ en, ja, lead }) => `<section class="p-cta" data-r data-dir="up">
  <div class="p-cta__inner">
    ${blobs([
      { c: 'sun', x: '4%', y: '14%', s: '190', d: 0.1 },
      { c: 'coral', x: '86%', y: '8%', s: '120', d: 0.14 },
      { c: 'sky', x: '78%', y: '66%', s: '230', d: 0.08 },
    ])}
    <p class="p-cta__en">${en}</p>
    <h2 class="p-cta__ja">${ja}</h2>
    <p class="p-cta__lead">${lead}</p>
    <div class="p-cta__actions">
      <button class="c-btn c-btn--lg" type="button" data-open-booking>無料体験レッスンに申し込む</button>
      <a class="c-btn c-btn--lg c-btn--ghost" href="tel:${SITE.tel.replace(/-/g, '')}">${ICON.phone}${SITE.tel}</a>
    </div>
    <p class="p-cta__note">${SITE.hours}</p>
  </div>
</section>`;

const footer = () => `<footer class="l-footer" role="contentinfo">
  <div class="l-footer__inner">
    <div class="l-footer__brand">
      ${logo()}
      <p class="l-footer__addr">${SITE.zip} ${SITE.addr}<br>${SITE.station}</p>
      <p class="l-footer__tel"><a href="tel:${SITE.tel.replace(/-/g, '')}">${SITE.tel}</a><span>${SITE.hours}</span></p>
    </div>
    <nav class="l-footer__nav" aria-label="フッターナビゲーション">
      <ul>
        <li><a href="index.html">ホーム</a></li>
        ${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('\n        ')}
      </ul>
    </nav>
  </div>
  <p class="l-footer__copy"><small>&copy; 2026 ${SITE.name}. Site by AKASHIKI.</small></p>
</footer>`;

const modal = () => `<div class="p-modal" id="booking" hidden>
  <div class="p-modal__overlay" data-close-booking></div>
  <div class="p-modal__panel" role="dialog" aria-modal="true" aria-labelledby="booking-title">
    <button class="p-modal__close" type="button" data-close-booking aria-label="閉じる">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
    </button>
    <h2 class="p-modal__title" id="booking-title">無料体験レッスン お申し込み</h2>
    <form class="p-form" novalidate>
      <p class="p-form__hp"><label>Leave blank<input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
      <div class="p-form__row">
        <label for="f-name">お名前<span class="p-form__req">必須</span></label>
        <input id="f-name" name="name" type="text" required autocomplete="name">
        <p class="p-form__err">お名前を入力してください</p>
      </div>
      <div class="p-form__row">
        <label for="f-mail">メールアドレス<span class="p-form__req">必須</span></label>
        <input id="f-mail" name="email" type="email" required autocomplete="email">
        <p class="p-form__err">正しいメールアドレスを入力してください</p>
      </div>
      <div class="p-form__row">
        <label for="f-tel">電話番号<span class="p-form__opt">任意</span></label>
        <input id="f-tel" name="tel" type="tel" autocomplete="tel">
      </div>
      <div class="p-form__row">
        <label for="f-course">希望コース</label>
        <select id="f-course" name="course">
          <option value="">選択してください</option>
          <option>キッズプラン</option><option>マザーズプラン</option><option>ファザーズプラン</option><option>まだ決まっていない</option>
        </select>
      </div>
      <div class="p-form__row">
        <label for="f-date">希望日時</label>
        <input id="f-date" name="date" type="text" placeholder="例）土曜の午前中">
      </div>
      <div class="p-form__row">
        <label for="f-msg">メッセージ<span class="p-form__opt">任意</span></label>
        <textarea id="f-msg" name="message" rows="4"></textarea>
      </div>
      <button class="c-btn c-btn--lg c-btn--full" type="submit">確認画面へ</button>
    </form>
    <div class="p-confirm" hidden>
      <p class="p-confirm__lead">以下の内容でお申し込みします。よろしいですか？</p>
      <dl class="p-confirm__list"></dl>
      <div class="p-confirm__actions">
        <button class="c-btn c-btn--ghost" type="button" data-back>修正する</button>
        <button class="c-btn" type="button" data-send>送信する</button>
      </div>
    </div>
    <div class="p-done" hidden>
      <span class="p-done__mark">${ICON.smile}</span>
      <p class="p-done__title">お申し込みありがとうございます！</p>
      <p class="p-done__lead">2営業日以内にご連絡いたします。<br>しばらくお待ちくださいませ。</p>
      <button class="c-btn c-btn--ghost" type="button" data-close-booking>閉じる</button>
    </div>
  </div>
</div>`;

export const renderPage = (p) => `<!DOCTYPE html>
<html lang="ja" class="no-js">
<head>
${head(p)}
</head>
<body${p.bodyClass ? ` class="${p.bodyClass}"` : ''}>
${spriteSheet()}
${header(p.nav)}
<main id="main">
${p.body}
</main>
${footer()}
${modal()}
<script src="assets/js/main.js?v=2" defer></script>
</body>
</html>
`;

/* 下層ページ共通のページヘッダー（トップとは別の型＝反復を避ける） */
export const pageHead = ({ en, ja, lead, crumb, blobSet }) => `<section class="p-phead">
  ${blobs(blobSet)}
  <div class="p-phead__inner">
    <p class="p-phead__en">${en}</p>
    <h1 class="p-phead__ja">${ja}</h1>
    <p class="p-phead__lead">${lead}</p>
  </div>
  <nav class="p-crumb" aria-label="パンくずリスト">
    <ol>
      <li><a href="index.html">ホーム</a></li>
      <li aria-current="page">${crumb}</li>
    </ol>
  </nav>
</section>`;

export const crumbLd = (name, file) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'ホーム', item: `${SITE.origin}/` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE.origin}/${file}` },
  ],
});

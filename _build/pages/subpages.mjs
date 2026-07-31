import { SITE, ICON, blobs, ellipse, marquee, ctaBand, pageHead, crumbLd } from '../chrome.mjs';
import { flowSection, priceSection, TEACHERS, VOICES, voiceCard } from './index.mjs';

const BLOB_A = [
  { c: 'sun', x: '72%', y: '18%', s: '170', d: 0.12 },
  { c: 'sky', x: '88%', y: '62%', s: '210', d: 0.08 },
  { c: 'coral', x: '62%', y: '4%', s: '120', d: 0.15 },
];
const BLOB_B = [
  { c: 'leaf', x: '78%', y: '10%', s: '220', d: 0.1 },
  { c: 'coral', x: '90%', y: '70%', s: '130', d: 0.14 },
  { c: 'sun', x: '58%', y: '2%', s: '160', d: 0.09 },
];

const faqBlock = (heading, items) => `<section class="p-faq">
  <div class="l-container">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">FAQ</p>
      <h2 class="c-shead__ja">${heading}</h2>
    </div>
    <div class="p-faq__list">
      ${items
        .map(
          (f) => `<div class="p-faq__item" data-r>
        <button class="p-faq__q" type="button">${f.q}</button>
        <div class="p-faq__a"><div><p>${f.a}</p></div></div>
      </div>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;

const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

/* ============================== about ============================== */
const METHODS = [
  {
    step: 'Step 01 ／ Listen & Sing',
    t: '歌・チャンツで「音」に親しむ',
    d: 'まずは英語の「音」をまるごと浴びることから。リズムに乗って歌い、体を動かしながら、英語特有の音やイントネーションを自然に身につけます。子どもは耳から、大人は楽しみながら緊張をほぐして。',
    img: 'method-songs.webp',
    alt: '歌とチャンツで英語の音に親しむレッスン',
  },
  {
    step: 'Step 02 ／ Play & Use',
    t: 'ゲーム・アクティビティで「使う」',
    d: '覚えた表現は、ゲームやカードアクティビティですぐに使ってみる。「正解する楽しさ」より「伝わる嬉しさ」を大切に。間違いを気にせず、たくさん口にできる仕掛けをレッスンに散りばめています。',
    img: 'lesson-kids-detail.webp',
    alt: 'カードアクティビティで英語を使うレッスン',
  },
  {
    step: 'Step 03 ／ Talk in Real Life',
    t: 'ロールプレイで「実生活」へ',
    d: 'お買い物・レストラン・旅行先——実生活の場面をロールプレイで再現。教室で練習したフレーズが、そのまま日常で使える&ldquo;自分のことば&rdquo;になります。家族で同じ表現を学ぶから、お家でも会話が続きます。',
    img: 'method-roleplay.webp',
    alt: 'ロールプレイで実生活の場面を練習するレッスン',
  },
];

const STATS = [
  { num: '300', unit: '+', label: '累計受講家族数' },
  { num: '3', unit: '歳〜', label: '対象年齢（上限なし）' },
  { num: '4', unit: '〜6名', label: '少人数クラス' },
  { num: '98', unit: '%', label: '体験後の入会満足度' },
];

const about = {
  file: 'about.html',
  nav: 'about',
  title: '教室について｜Aoki Family English（経堂の家族向け英会話教室）',
  desc: 'Aoki Family English のコンセプトと学習メソッド。「英語は勉強じゃない、家族のあそびにする。」歌・ゲーム・ロールプレイで楽しく学べる経堂の英会話教室。',
  jsonld: crumbLd('教室について', 'about.html'),
  body: [
    pageHead({
      en: 'About Us',
      ja: '英語は&ldquo;勉強&rdquo;じゃない。<br>家族の&ldquo;あそび&rdquo;にする。',
      lead: 'わたしたちが大切にしていること、そして教室での学びかたをご紹介します。',
      crumb: '教室について',
      blobSet: BLOB_A,
    }),
    `<section class="p-about" style="padding-top:var(--sp-m)">
      <div class="l-container p-about__inner">
        <div class="p-about__pics">
          ${ellipse('concept.webp', '家族でカードゲームをしながら英語を学ぶ様子', { w: 380, h: 262, cls: 'p-about__pic1', depth: 0.06, dir: 'left' })}
          ${ellipse('family-together.webp', '家族みんなで英語のゲームを楽しむ様子', { w: 224, h: 224, cls: 'p-about__pic2', depth: 0.12, dir: 'dr' })}
          ${ellipse('room-wide.webp', '自然光の入る教室の全景', { w: 262, h: 190, cls: 'p-about__pic3', depth: 0.09, dir: 'up' })}
        </div>
        <div class="p-about__text">
          <p class="c-shead__en" data-r data-dir="down">Concept</p>
          <h2 class="p-about__title" data-r>家族の毎日に、<br><em>英語が居場所を持つ</em>ように。</h2>
          <div class="p-about__body" data-r>
            <p>Aoki Family English は、お子さまから大人まで家族みんなで通える英会話教室です。歌やゲーム、ロールプレイを取り入れたレッスンで、楽しみながら自然にコミュニケーション力を育てます。家族が同じ時間に同じ場所で学ぶからこそ、英語が&ldquo;特別なこと&rdquo;ではなく&ldquo;日常の一部&rdquo;になります。</p>
            <p>「テストのための英語」ではなく、「家族で笑い合うための英語」を。教室を出たあとも、お家の食卓やお出かけ先で英語が自然にこぼれる——そんな毎日を、わたしたちは一緒につくっていきます。</p>
            <p>小田急線・経堂駅すぐ。木のぬくもりと自然光あふれる、家族みんなでくつろげる教室です。</p>
          </div>
        </div>
      </div>
    </section>`,
    `<div class="p-band">${marquee('Listen &amp; Sing ✳ Play &amp; Use ✳ Talk in Real Life ✳ ', { repeat: 4 })}</div>`,
    `<section class="p-method">
      <div class="l-container">
        <div class="c-shead c-shead--stack" data-r data-dir="left">
          <p class="c-shead__en">Method</p>
          <h2 class="c-shead__ja">学びかたの3ステップ</h2>
        </div>
        <div style="margin-top:var(--sp-m)">
        ${METHODS.map(
          (m, i) => `<div class="p-method__item">
          <div class="p-method__pic" data-r data-dir="${i % 2 ? 'right' : 'left'}">${ellipse(m.img, m.alt, { w: 520, h: 416 })}</div>
          <div data-r data-dir="up">
            <p class="p-method__step">${m.step}</p>
            <h3 class="p-method__t">${m.t}</h3>
            <p class="p-method__d">${m.d}</p>
          </div>
        </div>`
        ).join('\n        ')}
        </div>
      </div>
    </section>`,
    `<section class="p-stats">
      <div class="l-container">
        <div class="p-stats__list" data-stagger>
          ${STATS.map(
            (s) => `<div class="p-stats__item" data-r>
            <p class="p-stats__num">${s.num}<small>${s.unit}</small></p>
            <p class="p-stats__label">${s.label}</p>
          </div>`
          ).join('\n          ')}
        </div>
      </div>
    </section>`,
    `<section class="p-reason" style="background:var(--paper)">
      <div class="l-container">
        <div class="p-reason__head c-shead c-shead--stack" data-r data-dir="left">
          <p class="c-shead__en">Why Us</p>
          <h2 class="c-shead__ja">選ばれる3つの理由</h2>
        </div>
        <div class="p-reason__list" data-stagger>
          <article class="p-reason__item" data-r data-dir="dl" style="background:var(--warm)">
            <p class="p-reason__no">Reason 01</p><div class="p-reason__row"><span class="p-reason__ico">${ICON.family}</span><h3 class="p-reason__t">家族で通える</h3></div>
            <p class="p-reason__d">キッズ・ママ・パパ、それぞれに合ったプランをご用意。同じ教室で家族みんなが英語を楽しめます。</p>
          </article>
          <article class="p-reason__item" data-r data-dir="up" style="background:var(--warm)">
            <p class="p-reason__no">Reason 02</p><div class="p-reason__row"><span class="p-reason__ico">${ICON.note}</span><h3 class="p-reason__t">&ldquo;楽しい&rdquo;が続く</h3></div>
            <p class="p-reason__d">歌・ゲーム・ロールプレイ中心のレッスンだから、子どもも大人も夢中に。「また行きたい」が自然に生まれます。</p>
          </article>
          <article class="p-reason__item" data-r data-dir="dr" style="background:var(--warm)">
            <p class="p-reason__no">Reason 03</p><div class="p-reason__row"><span class="p-reason__ico">${ICON.leaf}</span><h3 class="p-reason__t">少人数で安心</h3></div>
            <p class="p-reason__d">最大4〜6名の少人数制。一人ひとりのペースに寄り添い、初心者でも安心して話せる環境です。</p>
          </article>
        </div>
      </div>
    </section>`,
    ctaBand({ en: 'Join Our Family!', ja: 'まずは無料体験レッスンから。', lead: '教室の雰囲気を、ぜひ体験しに来てください。' }),
  ].join('\n'),
};

/* ============================== course ============================== */
const COURSE_DETAIL = [
  {
    key: 'kids', tag: 'Kids', t: 'キッズプラン', meta: '対象: 3歳〜12歳 ／ 週1回・50分', fee: '¥8,800',
    d: '歌・ゲーム・絵本を通じて、自然に英語を習得するプログラムです。年齢に応じたクラス分けで、お子さま一人ひとりのペースに合わせたレッスンを行います。楽しみながらフォニックスの基礎を身につけ、英語の「音」に親しみます。',
    feats: ['グループレッスン（最大6名の少人数制）', '教材費込み', '年齢別クラス分け（3〜6歳 / 7〜12歳）', 'ハロウィン・クリスマス等イベント参加費込み', '歌・ゲーム・フォニックスを使った楽しいレッスン'],
    img: 'lesson-kids-detail.webp', alt: '講師と一緒に絵本とカードで学ぶキッズクラス',
  },
  {
    key: 'mothers', tag: 'Mothers', t: 'マザーズプラン', meta: '対象: お母さん・女性 ／ 週1回・60分', fee: '¥9,900',
    d: '日常英会話・旅行英語・ママ友同士で楽しめるグループレッスンです。お子さま連れでの参加もOK。リラックスした雰囲気の中で、自分のペースで英語力を伸ばせます。レッスン後にはティータイムも。',
    feats: ['グループレッスン（最大4名の少人数制）', '教材費込み', 'お子さま同伴OK（キッズスペース有）', 'ティータイム付き', '日常会話・旅行英語・趣味の英語に対応'],
    img: 'lesson-mothers-detail.webp', alt: 'ティータイムを囲むマザーズクラスの様子',
  },
  {
    key: 'fathers', tag: 'Fathers', t: 'ファザーズプラン', meta: '対象: お父さん・男性 ／ 週1回・60分', fee: '¥9,900',
    d: 'ビジネス英語から日常会話まで、幅広いニーズに対応するプランです。家庭でもお子さまと英語でコミュニケーションが取れるよう、実践的なフレーズを中心に学びます。',
    feats: ['グループレッスン（最大4名の少人数制）', '教材費込み', 'ビジネス英語対応（プレゼン・メール等）', '日常会話・親子英語もカバー', '土曜クラスあり'],
    img: 'lesson-fathers-detail.webp', alt: '講師と実践的な会話練習をするファザーズクラス',
  },
];

const LESSON_FLOW = [
  { ico: ICON.hand, t: 'ウォームアップ', d: '英語の歌や挨拶で気持ちを英語モードに' },
  { ico: ICON.book, t: '今日のテーマ', d: 'フレーズや単語をゲームで楽しくインプット' },
  { ico: ICON.talk, t: 'アクティビティ', d: 'ロールプレイやペアワークで実際に使う' },
  { ico: ICON.star, t: 'ふりかえり', d: '今日のがんばりをほめて、お家での宿題も' },
];

const course = {
  file: 'course.html',
  nav: 'course',
  title: 'コース紹介｜Aoki Family English（キッズ・マザーズ・ファザーズ）',
  desc: 'キッズ・マザーズ・ファザーズの3つのコース詳細とカリキュラム。歌・ゲーム・ロールプレイで楽しく学べる経堂の家族向け英会話教室。少人数制・教材費込み。',
  jsonld: crumbLd('コース紹介', 'course.html'),
  body: [
    pageHead({
      en: 'Course',
      ja: 'ライフスタイルに合わせて<br>選べる3つのプラン',
      lead: '家族それぞれのペースで、英語を楽しめます。どのコースが合うか迷ったら、体験レッスンでご相談ください。',
      crumb: 'コース紹介',
      blobSet: BLOB_B,
    }),
    `<section class="p-method" style="padding-top:var(--sp-m)">
      <div class="l-container">
        ${COURSE_DETAIL.map(
          (c, i) => `<div class="p-method__item" id="${c.key}">
          <div class="p-method__pic" data-r data-dir="${i % 2 ? 'right' : 'left'}">${ellipse(c.img, c.alt, { w: 520, h: 416 })}</div>
          <div data-r data-dir="up">
            <span class="c-tag c-tag--${c.key}">${c.tag}</span>
            <h2 class="p-method__t">${c.t}</h2>
            <p class="p-course__meta" style="margin-top:.8rem">${c.meta}</p>
            <p class="p-method__d">${c.d}</p>
            <ul class="p-price__feats" style="margin-top:2.4rem">${c.feats.map((f) => `<li>${f}</li>`).join('')}</ul>
            <p class="p-price__fee" style="margin-top:2.4rem">${c.fee}<small> / 月（税込）</small></p>
            <p style="margin-top:2rem"><button class="c-btn" type="button" data-open-booking data-book-course="${c.t}">このコースで体験する</button></p>
          </div>
        </div>`
        ).join('\n        ')}
      </div>
    </section>`,
    `<section class="p-flow" style="background:var(--warm);margin-top:var(--sp-l)">
      <div class="l-container">
        <div class="c-shead c-shead--stack" data-r data-dir="left">
          <p class="c-shead__en">Lesson</p>
          <h2 class="c-shead__ja">レッスンの1日の流れ（例）</h2>
        </div>
        <div class="p-flow__list" data-stagger>
          ${LESSON_FLOW.map(
            (s, i) => `<div class="p-flow__item" data-r>
            <p class="p-flow__no">0${i + 1}</p>
            <h3 class="p-flow__t">${s.t}</h3>
            <p class="p-flow__d">${s.d}</p>
          </div>`
          ).join('\n          ')}
        </div>
      </div>
    </section>`,
    ctaBand({ en: 'Try a Free Lesson!', ja: '気になるコースを、無料で体験。', lead: 'どのコースが合うか迷ったら、まずは体験で相談してください。' }),
  ].join('\n'),
};

/* ============================== teacher ============================== */
const PROMISES = [
  { ico: ICON.smile, t: 'まず「楽しい」を', d: 'できた・通じた、その小さな喜びを一つずつ。英語を好きになる気持ちを何より大切にします。' },
  { ico: ICON.hands, t: '間違いを歓迎', d: '間違いは上達の証。たくさん話せるよう、安心して口にできる雰囲気をつくります。' },
  { ico: ICON.eye, t: '一人ひとりを見る', d: '少人数制だから、性格やペースに合わせて声かけ。ご家庭とも成長を共有します。' },
];

const teacher = {
  file: 'teacher.html',
  nav: 'teacher',
  title: '講師紹介｜Aoki Family English（経堂の家族向け英会話教室）',
  desc: 'Aoki Family English の講師紹介。TESOL認定のネイティブ講師と、バイリンガルの日本人講師が、家族みんなの英語学習に寄り添います。',
  jsonld: crumbLd('講師紹介', 'teacher.html'),
  body: [
    pageHead({
      en: 'Teacher',
      ja: '英語が好きになる秘密は、<br>先生にあります。',
      lead: '家族みんなに寄り添う講師たちをご紹介します。',
      crumb: '講師紹介',
      blobSet: BLOB_A,
    }),
    `<section class="p-method" style="padding-top:var(--sp-m)">
      <div class="l-container">
        ${TEACHERS.map(
          (t, i) => `<div class="p-method__item">
          <div class="p-method__pic" data-r data-dir="${i % 2 ? 'right' : 'left'}">${ellipse(t.img, `講師 ${t.name}`, { w: 460, h: 460 })}</div>
          <div data-r data-dir="up">
            <p class="p-method__step">${t.en}</p>
            <h2 class="p-method__t">${t.name}</h2>
            <p class="p-teacher__meta">${t.meta}</p>
            <p class="p-method__d">${t.quote}</p>
            <div class="p-teacher__tags">${t.tags.map((x) => `<span>${x}</span>`).join('')}</div>
          </div>
        </div>`
        ).join('\n        ')}
      </div>
    </section>`,
    `<section class="p-reason" style="margin-top:var(--sp-l)">
      <div class="l-container">
        <div class="p-reason__head c-shead c-shead--stack" data-r data-dir="left">
          <p class="c-shead__en">Our Promise</p>
          <h2 class="c-shead__ja">講師がいつも大切にしていること</h2>
        </div>
        <div class="p-reason__list" data-stagger>
          ${PROMISES.map(
            (p, i) => `<article class="p-reason__item" data-r data-dir="${i === 1 ? 'up' : i === 0 ? 'dl' : 'dr'}">
            <div class="p-reason__row"><span class="p-reason__ico">${p.ico}</span><h3 class="p-reason__t">${p.t}</h3></div>
            <p class="p-reason__d">${p.d}</p>
          </article>`
          ).join('\n          ')}
        </div>
      </div>
    </section>`,
    ctaBand({ en: 'Meet Us!', ja: '先生に会いに来てください。', lead: '無料体験レッスンで、講師の雰囲気を感じてみてください。' }),
  ].join('\n'),
};

/* ============================== price ============================== */
const PRICE_FAQ = [
  { q: '家族で別々のプランを受けることはできますか？', a: 'はい。お子さまはキッズプラン、お母さまはマザーズプランというように、それぞれのプランをお選びいただけます。ファミリーパック割引も適用されます。' },
  { q: '途中でプランを変更できますか？', a: 'はい、月単位でプラン変更が可能です。お気軽にご相談ください。' },
  { q: '振替レッスンはありますか？', a: '前日までにご連絡いただければ、同月内で振替が可能です。' },
  { q: '支払い方法を教えてください。', a: '月謝は毎月の口座振替、またはクレジットカードでのお支払いに対応しています。入会時に詳しくご案内します。' },
];

const price = {
  file: 'price.html',
  nav: 'price',
  title: '料金プラン｜Aoki Family English（経堂の家族向け英会話教室）',
  desc: 'Aoki Family English の料金プラン。キッズ ¥8,800/月、マザーズ・ファザーズ ¥9,900/月。家族2名以上の同時入会で10%OFFのファミリーパックも。体験レッスンは無料。',
  jsonld: faqLd(PRICE_FAQ),
  body: [
    pageHead({
      en: 'Price',
      ja: 'わかりやすい月謝制。<br>教材費もコミコミで安心。',
      lead: '体験レッスンは無料です。入会金・月謝以外の追加費用はいただきません。',
      crumb: '料金プラン',
      blobSet: BLOB_B,
    }),
    priceSection({ withHead: false }),
    flowSection('ご入会までの流れ'),
    faqBlock('料金・プランのよくある質問', PRICE_FAQ),
    ctaBand({ en: 'Start Today!', ja: 'まずは無料体験から、気軽に。', lead: '料金の相談だけでも大歓迎です。' }),
  ].join('\n'),
};

/* ============================== voice ============================== */
const GALLERY = [
  ['gallery-01.webp', 'レッスン風景'],
  ['gallery-02.webp', 'グループワークの様子'],
  ['gallery-03.webp', '教室の様子'],
  ['gallery-04.webp', '教材・ライブラリー'],
  ['gallery-05.webp', '季節のイベント'],
  ['gallery-06.webp', '親子レッスン'],
  ['event-halloween.webp', 'ハロウィンイベント'],
  ['room-wide.webp', '教室の全景'],
];

const voice = {
  file: 'voice.html',
  nav: 'voice',
  title: '生徒の声・教室の様子｜Aoki Family English',
  desc: 'Aoki Family English に通うご家族の声と、教室・レッスンの様子のギャラリー。経堂の家族向け英会話教室のリアルな雰囲気をご覧ください。',
  jsonld: crumbLd('生徒の声・教室の様子', 'voice.html'),
  body: [
    pageHead({
      en: 'Voice & Gallery',
      ja: '通ってくださるご家族の、<br>リアルな声。',
      lead: 'レッスンの楽しい雰囲気を、写真と声からのぞいてみてください。',
      crumb: '生徒の声・教室の様子',
      blobSet: BLOB_A,
    }),
    `<section class="p-voice" style="background:var(--paper);padding-top:var(--sp-m)">
      <div class="l-container">
        <div class="p-voice__list">
          ${VOICES.map(voiceCard).join('\n          ')}
        </div>
      </div>
    </section>`,
    `<div class="p-band">${marquee('Voices from our families ✳ ', { repeat: 4 })}</div>`,
    `<section class="p-gallery">
      <div class="l-container">
        <div class="c-shead c-shead--stack" data-r data-dir="left">
          <p class="c-shead__en">Gallery</p>
          <h2 class="c-shead__ja">教室のようす</h2>
        </div>
        <div class="p-gallery__grid">
          ${GALLERY.map(([img, alt], i) => ellipse(img, alt, { w: 320, h: 240, depth: i % 2 ? 0.07 : 0.11, dir: i % 2 ? 'dr' : 'up' })).join('\n          ')}
        </div>
      </div>
    </section>`,
    ctaBand({ en: 'Come and See!', ja: 'この雰囲気を、体験で。', lead: '写真で気になったら、ぜひ実際に遊びに来てください。' }),
  ].join('\n'),
};

/* ============================== contact ============================== */
const CONTACT_FAQ = [
  { q: '何歳から通えますか？', a: '3歳から受け付けています。まだ集中力が続かないお子さまも、ゲームや歌を通じて楽しく参加できるレッスン内容です。' },
  { q: '英語が全くの初心者でも大丈夫ですか？', a: 'もちろんです！ 生徒さんの約80%が初心者からスタートしています。レベルに合わせたクラス分けを行いますのでご安心ください。' },
  { q: '家族で別々のプランを受けることはできますか？', a: 'はい。お子さまはキッズプラン、お母さまはマザーズプランというように、それぞれのプランをお選びいただけます。ファミリーパック割引も適用されます。' },
  { q: '振替レッスンはありますか？', a: '前日までにご連絡いただければ、同月内で振替が可能です。' },
  { q: '駐車場はありますか？', a: '専用駐車場はございませんが、近隣にコインパーキングがあります。駐輪スペースはご用意しております。' },
  { q: '途中でプランを変更できますか？', a: 'はい、月単位でプラン変更が可能です。お気軽にご相談ください。' },
];

const ACCESS = [
  ['教室名', SITE.name],
  ['住所', `${SITE.zip}<br>${SITE.addr}`],
  ['最寄駅', SITE.station],
  ['電話', SITE.tel],
  ['営業時間', SITE.hours],
  ['定休日', '日曜・祝日'],
  ['駐輪場', '駐輪スペースあり'],
];

const contactForm = `<section class="p-inlineform">
  <div class="l-container">
    <div class="p-inlineform__panel" data-r data-dir="up">
      <div class="c-shead c-shead--center">
        <p class="c-shead__en">Form</p>
        <h2 class="c-shead__ja">無料体験レッスン お申し込み</h2>
      </div>
      <form class="p-form" novalidate>
        <p class="p-form__hp"><label>Leave blank<input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
        <div class="p-form__row">
          <label for="c-name">お名前<span class="p-form__req">必須</span></label>
          <input id="c-name" name="name" type="text" required autocomplete="name">
          <p class="p-form__err">お名前を入力してください</p>
        </div>
        <div class="p-form__row">
          <label for="c-mail">メールアドレス<span class="p-form__req">必須</span></label>
          <input id="c-mail" name="email" type="email" required autocomplete="email">
          <p class="p-form__err">正しいメールアドレスを入力してください</p>
        </div>
        <div class="p-form__row">
          <label for="c-tel">電話番号<span class="p-form__opt">任意</span></label>
          <input id="c-tel" name="tel" type="tel" autocomplete="tel">
        </div>
        <div class="p-form__row">
          <label for="c-course">希望コース</label>
          <select id="c-course" name="course">
            <option value="">選択してください</option>
            <option>キッズプラン</option><option>マザーズプラン</option><option>ファザーズプラン</option><option>まだ決まっていない</option>
          </select>
        </div>
        <div class="p-form__row">
          <label for="c-date">希望日時</label>
          <input id="c-date" name="date" type="text" placeholder="例）土曜の午前中">
        </div>
        <div class="p-form__row">
          <label for="c-msg">メッセージ<span class="p-form__opt">任意</span></label>
          <textarea id="c-msg" name="message" rows="5"></textarea>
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
      </div>
    </div>
  </div>
</section>`;

const contact = {
  file: 'contact.html',
  nav: 'contact',
  title: 'お問い合わせ・アクセス｜Aoki Family English（経堂の英会話教室）',
  desc: 'Aoki Family English へのお問い合わせ・無料体験のお申し込み・アクセス。小田急線経堂駅南口より徒歩4分。よくある質問もこちら。',
  jsonld: faqLd(CONTACT_FAQ),
  body: [
    pageHead({
      en: 'Contact',
      ja: '無料体験のお申し込み、<br>ご質問はお気軽に。',
      lead: '家族みんなでのご来校、お待ちしています。',
      crumb: 'お問い合わせ・アクセス',
      blobSet: BLOB_B,
    }),
    `<section class="p-ways">
      <div class="l-container p-ways__list">
        <article class="p-ways__item" data-r data-dir="left">
          <span class="c-ico-wrap">${ICON.mail}</span>
          <h2 class="p-ways__t">Webで申し込む</h2>
          <p class="p-ways__d">フォームから24時間受付。<br>2営業日以内にご連絡します。</p>
          <button class="c-btn" type="button" data-open-booking>無料体験を申し込む</button>
        </article>
        <article class="p-ways__item" data-r data-dir="right">
          <span class="c-ico-wrap">${ICON.phone}</span>
          <h2 class="p-ways__t">電話で相談する</h2>
          <p class="p-ways__d">${SITE.hours}<br>お気軽にお電話ください。</p>
          <a class="p-ways__tel" href="tel:${SITE.tel.replace(/-/g, '')}">${SITE.tel}</a>
        </article>
      </div>
    </section>`,
    contactForm,
    faqBlock('よくある質問', CONTACT_FAQ),
    `<section class="p-access">
      <div class="l-container p-access__inner">
        <div>
          <div class="c-shead c-shead--stack" data-r data-dir="left">
            <p class="c-shead__en">Access</p>
            <h2 class="c-shead__ja">アクセス</h2>
          </div>
          <table class="p-access__table" data-r>
            <tbody>
              ${ACCESS.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('\n              ')}
            </tbody>
          </table>
        </div>
        <div class="p-access__pic" data-r data-dir="right">
          ${ellipse('entrance.webp', '教室のエントランス', { w: 520, h: 452, depth: 0.08 })}
        </div>
      </div>
    </section>`,
    ctaBand({ en: 'Join Our Family!', ja: 'まずは無料体験レッスンから。', lead: 'お子さまも、お母さんも、お父さんも。<br>家族みんなでお気軽にどうぞ。' }),
  ].join('\n'),
};

/* ============================== 404 ============================== */
const notfound = {
  file: '404.html',
  nav: '',
  title: 'ページが見つかりません｜Aoki Family English',
  desc: 'お探しのページは見つかりませんでした。Aoki Family English のトップページからお探しください。',
  body: `<section class="p-notfound">
  ${blobs(BLOB_A)}
  <div class="l-container">
    <p class="p-notfound__code">404</p>
    <h1 class="p-notfound__t">ページが見つかりませんでした</h1>
    <p class="p-notfound__d">URLが変更されたか、削除された可能性があります。<br>お手数ですが、トップページからお探しください。</p>
    <a class="c-btn c-btn--lg" href="index.html">トップページへ戻る</a>
  </div>
</section>`,
};

export default [about, course, teacher, price, voice, contact, notfound];

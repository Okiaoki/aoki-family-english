import { SITE, ICON, blobs, ellipse, marquee, underline, ctaBand } from '../chrome.mjs';

const hero = `<section class="p-hero">
  ${blobs([
    { c: 'sun', x: '12%', y: '6%', s: '150', d: 0.12 },
    { c: 'coral', x: '78%', y: '2%', s: '110', d: 0.16 },
    { c: 'leaf', x: '4%', y: '70%', s: '260', d: 0.07 },
    { c: 'sky', x: '84%', y: '74%', s: '200', d: 0.1 },
    { c: 'mint', x: '58%', y: '96%', s: '130', d: 0.14 },
  ])}
  <div class="p-hero__pics">
    ${ellipse('family-together.webp', '家族みんなで英語のゲームを楽しむ様子', { w: 235, h: 165, cls: 'p-hero__pic1', depth: 0.06, dir: 'left', eager: true })}
    ${ellipse('method-songs.webp', '歌とチャンツで英語の音に親しむキッズクラス', { w: 200, h: 156, cls: 'p-hero__pic2', depth: 0.1, dir: 'dl' })}
    ${ellipse('lesson-kids-detail.webp', '講師と一緒に絵本を読むお子さま', { w: 292, h: 228, cls: 'p-hero__pic3', depth: 0.05, dir: 'right', eager: true })}
    ${ellipse('lesson-mothers-detail.webp', 'ティータイムを挟んだマザーズクラスの様子', { w: 257, h: 207, cls: 'p-hero__pic4', depth: 0.11, dir: 'dr' })}
    ${ellipse('room-wide.webp', '自然光が入る教室の全景', { w: 180, h: 140, cls: 'p-hero__pic5', depth: 0.13, dir: 'up' })}
  </div>
  <div class="p-hero__inner">
    <p class="p-hero__kicker" data-r data-dir="down">Learn, Laugh, Grow Together.</p>
    <h1 class="p-hero__title" data-r>
      家族みんなで、<br>
      <span class="p-hero__title-wrap"><span class="is-leaf">英語を楽しもう。</span>${underline()}</span>
    </h1>
    <p class="p-hero__lead" data-r>お子さまから大人まで。<br>笑顔あふれるレッスンをお届けします。</p>
    <div class="p-hero__actions" data-r>
      <button class="c-btn c-btn--lg" type="button" data-open-booking>無料体験レッスンに申し込む</button>
      <a class="c-btn c-btn--lg c-btn--ghost" href="course.html">コースを見る</a>
    </div>
  </div>
  <div class="p-hero__stat" data-r data-dir="up">
    <b>300+</b><span>家族が受講／今月の体験枠 残り5席</span>
  </div>
  <p class="p-hero__scroll">SCROLL</p>
</section>`;

const band = `<div class="p-band">${marquee('Learn, Laugh, Grow Together. ✳ Aoki Family English ✳ ', { repeat: 4 })}</div>`;

const about = `<section class="p-about">
  <div class="l-container p-about__inner">
    <div class="p-about__pics">
      ${ellipse('concept.webp', '家族でカードゲームをしながら英語を学ぶ様子', { w: 380, h: 262, cls: 'p-about__pic1', depth: 0.06, dir: 'left' })}
      ${ellipse('method-roleplay.webp', 'ロールプレイで買い物の場面を練習する様子', { w: 224, h: 224, cls: 'p-about__pic2', depth: 0.12, dir: 'dr' })}
      ${ellipse('entrance.webp', '木のぬくもりある教室のエントランス', { w: 262, h: 190, cls: 'p-about__pic3', depth: 0.09, dir: 'up' })}
    </div>
    <div class="p-about__text">
      <p class="c-shead__en" data-r data-dir="down">About Us</p>
      <h2 class="p-about__title" data-r>英語は<em>&ldquo;勉強&rdquo;</em>じゃない。<br>家族の<em>&ldquo;あそび&rdquo;</em>にする。</h2>
      <div class="p-about__body" data-r>
        <p>Aoki Family English は、お子さまから大人まで家族みんなで通える英会話教室です。歌やゲーム、ロールプレイを取り入れたレッスンで、楽しみながら自然にコミュニケーション力を育てます。家族が同じ時間に同じ場所で学ぶからこそ、英語が&ldquo;特別なこと&rdquo;ではなく&ldquo;日常の一部&rdquo;になります。</p>
        <p>「テストのための英語」ではなく、「家族で笑い合うための英語」を。教室を出たあとも、お家の食卓やお出かけ先で英語が自然にこぼれる——そんな毎日を、わたしたちは一緒につくっていきます。</p>
      </div>
      <p class="p-about__more" data-r><a class="c-textlink" href="about.html">教室についてもっと見る</a></p>
    </div>
  </div>
</section>`;

const reasons = [
  { no: 'Reason 01', ico: ICON.family, t: '家族で通える', d: 'キッズ・ママ・パパ、それぞれに合ったプランをご用意。同じ教室で家族みんなが英語を楽しめます。' },
  { no: 'Reason 02', ico: ICON.note, t: '&ldquo;楽しい&rdquo;が続く', d: '歌・ゲーム・ロールプレイ中心のレッスンだから、子どもも大人も夢中に。「また行きたい」が自然に生まれます。' },
  { no: 'Reason 03', ico: ICON.leaf, t: '少人数で安心', d: '最大4〜6名の少人数制。一人ひとりのペースに寄り添い、初心者でも安心して話せる環境です。' },
];

const reason = `<section class="p-reason">
  <div class="l-container">
    <div class="p-reason__head c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Why Us</p>
      <h2 class="c-shead__ja">通いはじめた家族が、<br>そのまま続けてくれる理由。</h2>
    </div>
    <div class="p-reason__list" data-stagger>
      ${reasons
        .map(
          (r, i) => `<article class="p-reason__item" data-r data-dir="${i === 1 ? 'up' : i === 0 ? 'dl' : 'dr'}">
        <p class="p-reason__no">${r.no}</p>
        <div class="p-reason__row"><span class="p-reason__ico">${r.ico}</span><h3 class="p-reason__t">${r.t}</h3></div>
        <p class="p-reason__d">${r.d}</p>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;

const courses = [
  { key: 'kids', tag: 'Kids', t: 'キッズプラン', meta: '対象: 3歳〜12歳 ／ 週1回・50分', d: '歌・ゲーム・絵本を通じて自然に英語を習得。年齢に応じたクラス分け。', img: 'course-kids.webp', alt: 'カードゲームで英単語を覚えるキッズクラス' },
  { key: 'mothers', tag: 'Mothers', t: 'マザーズプラン', meta: '対象: お母さん・女性 ／ 週1回・60分', d: '日常英会話・旅行英語・ママ友同士のグループレッスン。お子さま連れOK。', img: 'course-mothers.webp', alt: 'テーブルを囲んで会話するマザーズクラス' },
  { key: 'fathers', tag: 'Fathers', t: 'ファザーズプラン', meta: '対象: お父さん・男性 ／ 週1回・60分', d: 'ビジネス英語・日常英会話。家庭でも英語で会話できるお父さんに。', img: 'course-fathers.webp', alt: '講師と1対1で話すファザーズクラス' },
];

const course = `<section class="p-course c-diagonal">
  <div class="l-container">
    <div class="p-course__head">
      <div class="c-shead c-shead--stack" data-r data-dir="left">
        <p class="c-shead__en">Course</p>
        <h2 class="c-shead__ja">ライフスタイルに合わせて<br>選べる3つのプラン</h2>
      </div>
      <p data-r data-dir="right"><a class="c-textlink" href="course.html">コースの詳細・カリキュラムを見る</a></p>
    </div>
    <div class="p-course__list">
      ${courses
        .map(
          (c, i) => `<article class="p-course__item" data-r data-dir="${i % 2 ? 'dr' : 'up'}">
        ${ellipse(c.img, c.alt, { w: 420, h: 323 })}
        <span class="c-tag c-tag--${c.key}">${c.tag}</span>
        <h3 class="p-course__t">${c.t}</h3>
        <p class="p-course__meta">${c.meta}</p>
        <p class="p-course__d">${c.d}</p>
        <p><a class="c-textlink" href="course.html#${c.key}">くわしく見る</a></p>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;

const flowSteps = [
  { t: 'お問い合わせ', d: 'Webフォーム・お電話でお気軽に' },
  { t: '無料体験レッスン', d: '実際のレッスンを体験。お子さまもご一緒に' },
  { t: 'プラン選択・入会', d: 'ご家族に合ったプランをご提案' },
  { t: 'レッスンスタート！', d: '家族みんなで英語の冒険がはじまります' },
];

export const flowSection = (heading = 'レッスンがはじまるまで') => `<section class="p-flow">
  <div class="l-container">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Flow</p>
      <h2 class="c-shead__ja">${heading}</h2>
    </div>
    <div class="p-flow__list" data-stagger>
      ${flowSteps
        .map(
          (s, i) => `<div class="p-flow__item" data-r>
        <p class="p-flow__no">0${i + 1}</p>
        <h3 class="p-flow__t">${s.t}</h3>
        <p class="p-flow__d">${s.d}</p>
      </div>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;

export const TEACHERS = [
  {
    img: 'teacher-emily.webp',
    name: 'エミリー・ジョンソン',
    en: 'Emily Johnson',
    meta: 'アメリカ・オレゴン州出身 ／ TESOL認定・来日10年',
    quote: '「英語はコミュニケーションの道具。間違いを恐れず、たくさん話して、たくさん笑いましょう！ Let&rsquo;s have fun together!」',
    tags: ['担当: キッズ・マザーズ', 'フォニックス指導', '歌・ゲームレッスン'],
  },
  {
    img: 'teacher-mari.webp',
    name: '青木 真理',
    en: 'Mari Aoki',
    meta: '東京都出身 ／ 英検1級・TOEIC 950点',
    quote: '「私自身、子どもと一緒に英語を学び直した一人です。お母さんの気持ちがわかるからこそ、寄り添ったレッスンを心がけています。」',
    tags: ['担当: マザーズ・ファザーズ', '初心者サポート', '日常・ビジネス英会話'],
  },
  {
    img: 'teacher-david.webp',
    name: 'デイビッド・ミラー',
    en: 'David Miller',
    meta: 'イギリス・マンチェスター出身 ／ CELTA認定・来日7年',
    quote: '「英語は世界とつながる窓。『話したい！』という気持ちを一番大切にしています。お父さんもお子さんも、一緒に楽しみましょう！」',
    tags: ['担当: ファザーズ・キッズ', '発音・フォニックス', 'ビジネス英会話'],
  },
];

const teacher = `<section class="p-teacher">
  <div class="l-container">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Teacher</p>
      <h2 class="c-shead__ja">英語が好きになる秘密は、<br>先生にあります。</h2>
    </div>
    <div class="p-teacher__list">
      ${TEACHERS.map(
        (t, i) => `<article class="p-teacher__item" data-r data-dir="${i === 1 ? 'up' : i === 0 ? 'left' : 'right'}">
        ${ellipse(t.img, `講師 ${t.name}`, { w: 260, h: 291 })}
        <h3 class="p-teacher__name">${t.name}</h3>
        <p class="p-teacher__en">${t.en}</p>
        <p class="p-teacher__meta">${t.meta}</p>
      </article>`
      ).join('\n      ')}
    </div>
    <p style="margin-top:4.8rem;text-align:center" data-r><a class="c-textlink" href="teacher.html">講師をくわしく見る</a></p>
  </div>
</section>`;

export const PLANS = [
  {
    key: 'kids', ico: ICON.palette, t: 'キッズプラン', target: '3歳〜12歳', fee: '¥8,800',
    feats: ['週1回・50分', 'グループレッスン（最大6名）', '教材費込み', '年齢別クラス', 'イベント参加費込み'],
  },
  {
    key: 'mothers', ico: ICON.cup, t: 'マザーズプラン', target: 'お母さん・女性', fee: '¥9,900',
    feats: ['週1回・60分', 'グループレッスン（最大4名）', '教材費込み', 'お子さま同伴OK', 'ティータイム付き'],
  },
  {
    key: 'fathers', ico: ICON.case, t: 'ファザーズプラン', target: 'お父さん・男性', fee: '¥9,900',
    feats: ['週1回・60分', 'グループレッスン（最大4名）', '教材費込み', 'ビジネス英語対応', '土曜クラスあり'],
  },
];

export const priceSection = ({ withHead = true } = {}) => `<section class="p-price">
  <div class="l-container">
    ${
      withHead
        ? `<div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Price</p>
      <h2 class="c-shead__ja">わかりやすい月謝制。<br>教材費もコミコミで安心。</h2>
    </div>`
        : ''
    }
    <div class="p-price__list" data-stagger>
      ${PLANS.map(
        (p) => `<article class="p-price__item p-price__item--${p.key}" data-r>
        <span class="p-price__ico">${p.ico}</span>
        <h3 class="p-price__t">${p.t}</h3>
        <p class="p-price__target">${p.target}</p>
        <p class="p-price__fee">${p.fee}<small> / 月（税込）</small></p>
        <ul class="p-price__feats">${p.feats.map((f) => `<li>${f}</li>`).join('')}</ul>
      </article>`
      ).join('\n      ')}
    </div>
    <div class="p-pack" data-r data-dir="up">
      <span class="c-tag" style="background:var(--sun)">Family Pack</span>
      <h3 class="p-pack__t">ファミリーパック</h3>
      <p>家族2名以上の同時入会で</p>
      <p class="p-pack__off">10% OFF</p>
      <p class="p-pack__ex">例: キッズ + マザーズ = ¥16,830 / 月</p>
    </div>
    <p class="p-price__note">入会金 ¥5,500（税込）／ 体験レッスンは無料 ／ 退会はいつでも可能</p>
  </div>
</section>`;

export const VOICES = [
  { txt: '「息子が毎週『今日はエミリー先生の日？』と楽しみにしています。ゲーム感覚で覚えるので、家でも自然に英語が出てくるようになりました。」', who: 'K.S さん（30代・お子さま5歳）' },
  { txt: '「子どもの習い事の送迎がてら通い始めましたが、今では私の方がハマっています（笑）。リラックスした雰囲気で、久しぶりに&ldquo;自分の時間&rdquo;を楽しめています。」', who: 'M.T さん（40代・母親クラス参加）' },
  { txt: '「家族3人で通っています。夕食の会話に英語が混ざるようになって、子どもも大喜び。&ldquo;家族の共通の話題&rdquo;が増えたのが一番の収穫です。」', who: 'Y.A さん（30代・ファミリーパック利用）' },
  { txt: '「人見知りの娘が、半年で先生に英語であいさつできるように。少人数で一人ひとり見てくださるので、親としても安心して任せられます。」', who: 'H.N さん（30代・お子さま4歳）' },
  { txt: '「仕事で英語を使う機会が増え、ファザーズプランに参加。実践的なフレーズが多く、翌日の会議でそのまま使えたのが嬉しかったです。」', who: 'T.K さん（40代・ファザーズクラス参加）' },
  { txt: '「季節のイベントが楽しくて、子どもが英語＝楽しいものだと思ってくれています。ハロウィンの仮装レッスンは家族みんなのいい思い出です。」', who: 'S.M さん（30代・お子さま7歳）' },
];

export const voiceCard = (v) => `<article class="p-voice__item" data-r>
  <p class="p-voice__stars" aria-label="5段階中5">${ICON.star.repeat(5)}</p>
  <p class="p-voice__txt">${v.txt}</p>
  <p class="p-voice__who">${v.who}</p>
</article>`;

const voice = `<section class="p-voice">
  <div class="l-container">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Voice</p>
      <h2 class="c-shead__ja">通っているご家族の声</h2>
    </div>
    <div class="p-voice__list">
      ${VOICES.slice(0, 3).map(voiceCard).join('\n      ')}
    </div>
    <p style="margin-top:4.8rem;text-align:center" data-r><a class="c-textlink" href="voice.html">もっと声・教室の様子を見る</a></p>
  </div>
</section>`;

export default {
  file: 'index.html',
  nav: '',
  title: 'Aoki Family English｜家族みんなで、英語を楽しもう。経堂の英会話教室',
  desc: '東京都世田谷区経堂の家族向け英会話教室。キッズ・ママ・パパ、家族みんなで通える3つのプラン。無料体験レッスン受付中。',
  jsonld: {
    '@context': 'https://schema.org',
    '@type': 'LanguageSchool',
    name: SITE.name,
    url: `${SITE.origin}/`,
    description: '経堂の家族向け英会話教室。キッズ・マザーズ・ファザーズの3プランで家族みんなが通えます。',
    telephone: SITE.tel,
    address: { '@type': 'PostalAddress', postalCode: '156-0052', addressRegion: '東京都', addressLocality: '世田谷区', streetAddress: '経堂2-5-8 AOKIビル 2F', addressCountry: 'JP' },
    openingHours: ['Mo-Fr 10:00-19:00', 'Sa 09:00-17:00'],
    priceRange: '¥8,800〜¥9,900 / 月',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'コース',
      itemListElement: PLANS.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Course', name: p.t, description: `${p.target}向けの英会話クラス`, provider: { '@type': 'Organization', name: SITE.name } },
        price: p.fee.replace(/[¥,]/g, ''),
        priceCurrency: 'JPY',
      })),
    },
  },
  body: [
    hero,
    band,
    about,
    reason,
    course,
    flowSection('レッスンがはじまるまで'),
    teacher,
    priceSection(),
    voice,
    ctaBand({
      en: 'Join Our Family!',
      ja: 'まずは無料体験レッスンから。',
      lead: 'お子さまも、お母さんも、お父さんも。<br>家族みんなでお気軽にどうぞ。',
    }),
  ].join('\n'),
};

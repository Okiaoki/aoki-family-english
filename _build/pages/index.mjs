import { SITE, ICON, blobs, ellipse, marquee, underline, ctaBand, decoField, photoDust } from '../chrome.mjs';

/* ============================== 1. HERO ============================== */
const hero = `<section class="p-hero">
  ${blobs([
    { c: 'sun', x: '12%', y: '6%', s: '150', d: 0.12 },
    { c: 'coral', x: '78%', y: '2%', s: '110', d: 0.16 },
    { c: 'leaf', x: '4%', y: '70%', s: '260', d: 0.07 },
    { c: 'sky', x: '84%', y: '74%', s: '200', d: 0.1 },
    { c: 'mint', x: '58%', y: '96%', s: '130', d: 0.14 },
  ])}
  ${decoField(1101, ['star', 'dots', 'arc', 'bubble', 'abc', 'note', 'plane', 'rainbow'], 16, { min: 28, max: 72, opacity: 0.6 })}
  <div class="p-hero__pics">
    ${ellipse('family-together.webp', '家族みんなで英語のゲームを楽しむ様子', { w: 235, h: 165, cls: 'p-hero__pic1', depth: 0.06, dir: 'left', eager: true })}
    ${ellipse('method-songs.webp', '歌とチャンツで英語の音に親しむキッズクラス', { w: 200, h: 156, cls: 'p-hero__pic2', depth: 0.1, dir: 'dl' })}
    ${ellipse('lesson-kids-detail.webp', '講師と一緒に絵本を読むお子さま', { w: 292, h: 228, cls: 'p-hero__pic3', depth: 0.05, dir: 'right', eager: true })}
    ${ellipse('lesson-mothers-detail.webp', 'ティータイムを挟んだマザーズクラスの様子', { w: 257, h: 207, cls: 'p-hero__pic4', depth: 0.11, dir: 'dr' })}
    ${ellipse('room-wide.webp', '自然光が入る教室の全景', { w: 180, h: 140, cls: 'p-hero__pic5', depth: 0.13, dir: 'up' })}
    ${ellipse('gallery-02.webp', 'グループワークで盛り上がるレッスン', { w: 150, h: 118, cls: 'p-hero__pic6', depth: 0.15, dir: 'left' })}
    ${ellipse('event-halloween.webp', 'ハロウィンの仮装レッスン', { w: 136, h: 136, cls: 'p-hero__pic7', depth: 0.09, dir: 'dr' })}
    ${ellipse('entrance.webp', '木のぬくもりある教室のエントランス', { w: 164, h: 120, cls: 'p-hero__pic8', depth: 0.12, dir: 'down' })}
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

/* ============================== 2. NEWS ============================== */
const NEWS = [
  { d: '2026.07.24', c: 'イベント', k: 'event', t: '夏のスペシャルレッスン「English Summer Day」参加受付を開始しました' },
  { d: '2026.07.10', c: 'クラス', k: 'class', t: '土曜午前のキッズクラス（3〜6歳）を1枠増設しました' },
  { d: '2026.06.28', c: 'お知らせ', k: '', t: 'マザーズプランのティータイム、7月から月2回に増えます' },
  { d: '2026.06.15', c: 'イベント', k: 'event', t: '親子で参加できる「English Picnic」の写真を公開しました' },
];

const news = `<section class="p-news">
  ${decoField(2201, ['sun', 'cloud', 'wave', 'dots', 'balloon'], 12, { min: 26, max: 58, opacity: 0.45 })}
  <div class="l-container p-news__inner">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">News</p>
      <h2 class="c-shead__ja">お知らせ</h2>
      <p style="font-size:1.4rem;color:var(--ink-soft);margin-top:.8rem">教室からの最新情報を<br>お届けします。</p>
    </div>
    <div class="p-news__list" data-stagger>
      ${NEWS.map(
        (n) => `<article class="p-news__item" data-r data-dir="right">
        <time class="p-news__date" datetime="${n.d.replace(/\./g, '-')}">${n.d}</time>
        <span class="p-news__cat${n.k ? ` p-news__cat--${n.k}` : ''}">${n.c}</span>
        <p class="p-news__t">${n.t}</p>
      </article>`
      ).join('\n      ')}
    </div>
  </div>
</section>`;

/* ============================== 3. ABOUT ============================== */
const about = `<section class="p-about">
  ${decoField(3301, ['clover', 'heart', 'flower', 'butterfly', 'dots', 'arc'], 18, { min: 26, max: 64, opacity: 0.5 })}
  ${photoDust(3302, ['gallery-01.webp', 'gallery-04.webp', 'method-roleplay.webp', 'gallery-06.webp', 'gallery-03.webp'], 6, { min: 66, max: 116 })}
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

/* ============================== 4. REASON ============================== */
const reasons = [
  { no: 'Reason 01', ico: ICON.family, t: '家族で通える', d: 'キッズ・ママ・パパ、それぞれに合ったプランをご用意。同じ教室で家族みんなが英語を楽しめます。' },
  { no: 'Reason 02', ico: ICON.note, t: '&ldquo;楽しい&rdquo;が続く', d: '歌・ゲーム・ロールプレイ中心のレッスンだから、子どもも大人も夢中に。「また行きたい」が自然に生まれます。' },
  { no: 'Reason 03', ico: ICON.leaf, t: '少人数で安心', d: '最大4〜6名の少人数制。一人ひとりのペースに寄り添い、初心者でも安心して話せる環境です。' },
];

const reason = `<section class="p-reason">
  ${decoField(4401, ['star', 'ring', 'zigzag', 'apple', 'crayon', 'dots'], 15, { min: 26, max: 66, opacity: 0.5 })}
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

/* ============================== 5. STATS ============================== */
export const STATS = [
  { num: '300', unit: '+', label: '累計受講家族数' },
  { num: '3', unit: '歳〜', label: '対象年齢（上限なし）' },
  { num: '4', unit: '〜6名', label: '少人数クラス' },
  { num: '98', unit: '%', label: '体験後の入会満足度' },
];

export const statsSection = (seed = 5501) => `<section class="p-stats">
  ${decoField(seed, ['dots', 'arc', 'ring', 'star'], 14, { min: 24, max: 54, opacity: 0.4 })}
  <div class="l-container">
    <div class="p-stats__list" data-stagger>
      ${STATS.map(
        (s) => `<div class="p-stats__item" data-r>
        <p class="p-stats__num">${s.num}<small>${s.unit}</small></p>
        <p class="p-stats__label">${s.label}</p>
      </div>`
      ).join('\n      ')}
    </div>
  </div>
</section>`;

/* ============================== 6. COURSE ============================== */
const courses = [
  { key: 'kids', tag: 'Kids', t: 'キッズプラン', meta: '対象: 3歳〜12歳 ／ 週1回・50分', d: '歌・ゲーム・絵本を通じて自然に英語を習得。年齢に応じたクラス分け。', img: 'course-kids.webp', alt: 'カードゲームで英単語を覚えるキッズクラス' },
  { key: 'mothers', tag: 'Mothers', t: 'マザーズプラン', meta: '対象: お母さん・女性 ／ 週1回・60分', d: '日常英会話・旅行英語・ママ友同士のグループレッスン。お子さま連れOK。', img: 'course-mothers.webp', alt: 'テーブルを囲んで会話するマザーズクラス' },
  { key: 'fathers', tag: 'Fathers', t: 'ファザーズプラン', meta: '対象: お父さん・男性 ／ 週1回・60分', d: 'ビジネス英語・日常英会話。家庭でも英語で会話できるお父さんに。', img: 'course-fathers.webp', alt: '講師と1対1で話すファザーズクラス' },
];

const course = `<section class="p-course c-diagonal">
  ${decoField(6601, ['block', 'abc', 'pencil', 'book', 'globe', 'dots'], 14, { min: 28, max: 68, opacity: 0.45 })}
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

/* ============================== 7. SCHEDULE ============================== */
const SCHEDULE = {
  days: ['月', '火', '水', '木', '金', '土'],
  rows: [
    { time: '10:00', cells: [['', ''], ['mothers', 'マザーズ'], ['', ''], ['mothers', 'マザーズ'], ['', ''], ['kids', 'キッズ 3〜6歳']] },
    { time: '11:10', cells: [['mothers', 'マザーズ'], ['', ''], ['mothers', 'マザーズ'], ['', ''], ['mothers', 'マザーズ'], ['kids', 'キッズ 7〜12歳']] },
    { time: '15:30', cells: [['kids', 'キッズ 3〜6歳'], ['kids', 'キッズ 3〜6歳'], ['', ''], ['kids', 'キッズ 3〜6歳'], ['kids', 'キッズ 3〜6歳'], ['', '']] },
    { time: '16:40', cells: [['kids', 'キッズ 7〜12歳'], ['', ''], ['kids', 'キッズ 7〜12歳'], ['kids', 'キッズ 7〜12歳'], ['', ''], ['fathers', 'ファザーズ']] },
    { time: '19:00', cells: [['', ''], ['fathers', 'ファザーズ'], ['', ''], ['', ''], ['fathers', 'ファザーズ'], ['', '']] },
  ],
};

const schedule = `<section class="p-schedule">
  ${decoField(7701, ['clock', 'note', 'star', 'dots', 'wave'], 12, { min: 26, max: 60, opacity: 0.42 })}
  <div class="l-container">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Schedule</p>
      <h2 class="c-shead__ja">週間クラススケジュール</h2>
    </div>
    <div class="p-schedule__wrap" data-r>
      <table class="p-schedule__table">
        <thead>
          <tr><th scope="col">時間</th>${SCHEDULE.days.map((d) => `<th scope="col">${d}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${SCHEDULE.rows
            .map(
              (r) => `<tr><th scope="row">${r.time}</th>${r.cells
                .map(([k, label]) => `<td${k ? ` class="is-${k}"` : ''}>${label || '—'}</td>`)
                .join('')}</tr>`
            )
            .join('\n          ')}
        </tbody>
      </table>
    </div>
    <div class="p-schedule__legend" data-r>
      <span><i style="background:var(--kids)"></i>キッズプラン</span>
      <span><i style="background:var(--mothers)"></i>マザーズプラン</span>
      <span><i style="background:var(--fathers)"></i>ファザーズプラン</span>
    </div>
    <p class="p-schedule__note">※ 日曜・祝日は定休。上記は (仮) の想定クラス枠です。振替は前日までのご連絡で同月内に承ります。</p>
  </div>
</section>`;

/* ============================== 8. FLOW ============================== */
const flowSteps = [
  { t: 'お問い合わせ', d: 'Webフォーム・お電話でお気軽に' },
  { t: '無料体験レッスン', d: '実際のレッスンを体験。お子さまもご一緒に' },
  { t: 'プラン選択・入会', d: 'ご家族に合ったプランをご提案' },
  { t: 'レッスンスタート！', d: '家族みんなで英語の冒険がはじまります' },
];

export const flowSection = (heading = 'レッスンがはじまるまで', seed = 8801) => `<section class="p-flow">
  ${decoField(seed, ['arc', 'plane', 'clock', 'dots', 'rainbow'], 12, { min: 26, max: 62, opacity: 0.45 })}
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

/* ============================== 9. TEACHER ============================== */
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
  ${decoField(9901, ['bubble', 'star', 'heart', 'clover', 'dots'], 13, { min: 26, max: 62, opacity: 0.5 })}
  ${photoDust(9902, ['gallery-03.webp', 'gallery-05.webp', 'method-songs.webp', 'gallery-02.webp'], 5, { min: 64, max: 108 })}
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
    <p style="margin-top:4rem;text-align:center" data-r><a class="c-textlink" href="teacher.html">講師をくわしく見る</a></p>
  </div>
</section>`;

/* ============================== 10. EVENTS ============================== */
export const EVENTS = [
  { season: 'Spring', t: 'イースター・エッグハント', d: '教室じゅうに隠れた卵を、英語のヒントをたよりに探します。新学期のはじまりに。', img: 'gallery-05.webp', alt: '春のイースターイベントの様子' },
  { season: 'Summer', t: 'English Summer Day', d: '水あそび・かき氷・英語のうた。夏だけの特別レッスンです。', img: 'gallery-02.webp', alt: '夏のスペシャルレッスンの様子' },
  { season: 'Autumn', t: 'ハロウィン仮装レッスン', d: '仮装して &ldquo;Trick or Treat!&rdquo;。家族みんなで参加できる人気イベント。', img: 'event-halloween.webp', alt: 'ハロウィンの仮装レッスン' },
  { season: 'Winter', t: 'クリスマス・パーティ', d: '英語の絵本の読み聞かせとプレゼント交換で、1年をしめくくります。', img: 'gallery-06.webp', alt: '冬のクリスマスパーティの様子' },
];

export const eventsSection = (seed = 11001) => `<section class="p-events">
  ${decoField(seed, ['star', 'balloon', 'flower', 'cloud', 'sun', 'dots'], 16, { min: 26, max: 66, opacity: 0.5 })}
  <div class="l-container">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Events</p>
      <h2 class="c-shead__ja">1年をたのしむ、季節のイベント</h2>
    </div>
    <div class="p-events__list">
      ${EVENTS.map(
        (e, i) => `<article class="p-events__item" data-r data-dir="${i % 2 ? 'dr' : 'up'}">
        ${ellipse(e.img, e.alt, { w: 300, h: 315 })}
        <p class="p-events__season">${e.season}</p>
        <h3 class="p-events__t">${e.t}</h3>
        <p class="p-events__d">${e.d}</p>
      </article>`
      ).join('\n      ')}
    </div>
  </div>
</section>`;

/* ============================== 11. PRICE ============================== */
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

export const priceSection = ({ withHead = true, seed = 12001 } = {}) => `<section class="p-price">
  ${decoField(seed, ['apple', 'crayon', 'ring', 'dots', 'clover', 'star'], 18, { min: 26, max: 60, opacity: 0.42 })}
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

/* ============================== 12. VOICE ============================== */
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
  ${decoField(13001, ['heart', 'bubble', 'star', 'flower', 'dots'], 18, { min: 26, max: 62, opacity: 0.5 })}
  <div class="l-container">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Voice</p>
      <h2 class="c-shead__ja">通っているご家族の声</h2>
    </div>
    <div class="p-voice__list">
      ${VOICES.slice(0, 3).map(voiceCard).join('\n      ')}
    </div>
    <p style="margin-top:4rem;text-align:center" data-r><a class="c-textlink" href="voice.html">もっと声・教室の様子を見る</a></p>
  </div>
</section>`;

/* ============================== 13. PHOTO BAND ============================== */
const BAND_A = ['gallery-01.webp', 'gallery-02.webp', 'gallery-03.webp', 'method-songs.webp', 'lesson-kids-detail.webp', 'family-together.webp'];
const BAND_B = ['gallery-04.webp', 'gallery-05.webp', 'gallery-06.webp', 'event-halloween.webp', 'room-wide.webp', 'method-roleplay.webp'];
const bandRow = (files, cls) =>
  `<div class="p-photoband__row p-photoband__row--${cls}">${[...files, ...files]
    .map((f) => `<div class="c-ellipse"><img src="assets/img/${f}" alt="" width="220" height="167" loading="lazy" decoding="async"></div>`)
    .join('')}</div>`;

export const photoBand = () => `<section class="p-photoband" aria-hidden="true">
  ${bandRow(BAND_A, 'a')}
  ${bandRow(BAND_B, 'b')}
</section>`;

/* ============================== 14. SNS ============================== */
const SNS_CELLS = ['gallery-01.webp', 'event-halloween.webp', 'gallery-03.webp', 'method-songs.webp', 'gallery-05.webp', 'lesson-mothers-detail.webp', 'gallery-02.webp', 'room-wide.webp'];

export const snsSection = (seed = 14001) => `<section class="p-sns">
  ${decoField(seed, ['heart', 'star', 'dots', 'butterfly', 'ring'], 14, { min: 24, max: 54, opacity: 0.4 })}
  <div class="l-container p-sns__inner">
    <div class="c-shead c-shead--stack" data-r data-dir="left">
      <p class="c-shead__en">Instagram</p>
      <h2 class="c-shead__ja">教室のふだんを、<br>のぞいてみてください。</h2>
      <p class="p-sns__handle">@aoki_family_english</p>
      <p style="margin-top:1.6rem"><a class="c-textlink" href="voice.html">ギャラリーを見る</a></p>
    </div>
    <div class="p-sns__grid" data-stagger>
      ${SNS_CELLS.map(
        (f, i) => `<figure class="p-sns__cell" data-r><img src="assets/img/${f}" alt="教室のようす ${i + 1}" width="260" height="260" loading="lazy" decoding="async"></figure>`
      ).join('\n      ')}
    </div>
  </div>
</section>`;

/* ============================== 15. FAQ ============================== */
export const faqBlock = (heading, items, seed = 15001) => `<section class="p-faq">
  ${decoField(seed, ['bubble', 'dots', 'ring', 'arc', 'clover'], 14, { min: 24, max: 56, opacity: 0.4 })}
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

const TOP_FAQ = [
  { q: '何歳から通えますか？', a: '3歳から受け付けています。まだ集中力が続かないお子さまも、ゲームや歌を通じて楽しく参加できるレッスン内容です。' },
  { q: '英語が全くの初心者でも大丈夫ですか？', a: 'もちろんです！ 生徒さんの約80%が初心者からスタートしています。レベルに合わせたクラス分けを行いますのでご安心ください。' },
  { q: '家族で別々のプランを受けることはできますか？', a: 'はい。お子さまはキッズプラン、お母さまはマザーズプランというように、それぞれのプランをお選びいただけます。ファミリーパック割引も適用されます。' },
  { q: '振替レッスンはありますか？', a: '前日までにご連絡いただければ、同月内で振替が可能です。' },
];

/* ============================== 16. ACCESS ============================== */
const accessBrief = `<section class="p-access">
  ${decoField(16001, ['arc', 'dots', 'cloud', 'wave', 'plane'], 14, { min: 24, max: 56, opacity: 0.4 })}
  <div class="l-container p-access__inner">
    <div>
      <div class="c-shead c-shead--stack" data-r data-dir="left">
        <p class="c-shead__en">Access</p>
        <h2 class="c-shead__ja">小田急線・経堂駅から<br>歩いて4分。</h2>
      </div>
      <table class="p-access__table" data-r>
        <tbody>
          <tr><th scope="row">住所</th><td>${SITE.zip}<br>${SITE.addr}</td></tr>
          <tr><th scope="row">最寄駅</th><td>${SITE.station}</td></tr>
          <tr><th scope="row">営業時間</th><td>${SITE.hours}</td></tr>
          <tr><th scope="row">定休日</th><td>日曜・祝日</td></tr>
        </tbody>
      </table>
      <p style="margin-top:2.4rem" data-r><a class="c-textlink" href="contact.html">アクセス・お問い合わせの詳細</a></p>
    </div>
    <div class="p-access__pic" data-r data-dir="right">
      ${ellipse('entrance.webp', '教室のエントランス', { w: 520, h: 452, depth: 0.08 })}
    </div>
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
    news,
    about,
    reason,
    statsSection(5501),
    course,
    schedule,
    flowSection('レッスンがはじまるまで', 8801),
    teacher,
    eventsSection(11001),
    priceSection({ seed: 12001 }),
    voice,
    photoBand(),
    snsSection(14001),
    faqBlock('よくあるご質問', TOP_FAQ, 15001),
    accessBrief,
    ctaBand({
      en: 'Join Our Family!',
      ja: 'まずは無料体験レッスンから。',
      lead: 'お子さまも、お母さんも、お父さんも。<br>家族みんなでお気軽にどうぞ。',
    }),
  ].join('\n'),
};

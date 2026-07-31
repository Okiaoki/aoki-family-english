/* ===================================================================
   Aoki Family English — main.js
   方向つきreveal / 控えめパララックス / ドロワー / FAQ / 予約フォーム（疑似送信）
   ※ prefers-reduced-motion は無視して常時アニメ（フロー書§1③の裁定）
   =================================================================== */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.remove('no-js');

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

  /* ---------- ヘッダー（下スクロールで隠す・上端以外は地を敷く） ---------- */
  const header = $('.l-header');
  let lastY = window.scrollY;
  const onHeader = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-solid', y > 40);
      header.classList.toggle('is-hidden', y > 320 && y > lastY && !document.body.classList.contains('is-locked'));
    }
    lastY = y;
  };

  /* ---------- reveal（方向つき・stagger） ---------- */
  const revealTargets = $$('[data-r]');
  $$('[data-stagger]').forEach((wrap) => {
    [...wrap.children].forEach((child, i) => child.style.setProperty('--i', i));
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          setTimeout(() => e.target.classList.add('is-settled'), 1000);
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in', 'is-settled'));
  }

  /* ---------- パララックス（transform未使用の装飾のみ・控えめ） ---------- */
  const isShot = location.search.indexOf('shot=') !== -1;
  const parallaxEls = isShot ? [] : $$('[data-depth]');
  let ticking = false;
  const applyParallax = () => {
    const vh = window.innerHeight;
    parallaxEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      const depth = parseFloat(el.dataset.depth) || 0.08;
      const offset = (r.top + r.height / 2 - vh / 2) * depth * -1;
      el.style.setProperty('--par', `${Math.max(-90, Math.min(90, offset)).toFixed(1)}px`);
    });
  };
  const onScroll = () => {
    onHeader();
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      applyParallax();
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', applyParallax);
  applyParallax();
  onHeader();

  /* ---------- ドロワー ---------- */
  const burger = $('.l-header__burger');
  const drawer = $('.l-drawer');
  const setDrawer = (open) => {
    if (!burger || !drawer) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    drawer.hidden = !open;
    document.body.classList.toggle('is-locked', open);
  };
  burger?.addEventListener('click', () => setDrawer(drawer.hidden));
  $$('.l-drawer__links a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  /* ---------- FAQ ---------- */
  $$('.p-faq__item').forEach((item) => {
    const q = $('.p-faq__q', item);
    const a = $('.p-faq__a', item);
    if (!q || !a) return;
    const id = a.id || `faq-${Math.random().toString(36).slice(2, 8)}`;
    a.id = id;
    q.setAttribute('aria-expanded', 'false');
    q.setAttribute('aria-controls', id);
    q.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- 予約フォーム（モーダル / ページ内 共通ロジック・実送信なし） ---------- */
  const LABELS = { name: 'お名前', email: 'メールアドレス', tel: '電話番号', course: '希望コース', date: '希望日時', message: 'メッセージ' };

  const setupForm = (scope) => {
    const form = $('.p-form', scope);
    const confirm = $('.p-confirm', scope);
    const done = $('.p-done', scope);
    if (!form || !confirm || !done) return null;
    const list = $('.p-confirm__list', confirm);

    const showStep = (step) => {
      form.hidden = step !== 'form';
      confirm.hidden = step !== 'confirm';
      done.hidden = step !== 'done';
    };

    const validate = () => {
      let ok = true;
      $$('.p-form__row', form).forEach((row) => {
        const field = $('input, select, textarea', row);
        if (!field || !field.required) return;
        const valid = field.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()) : field.value.trim() !== '';
        row.classList.toggle('is-error', !valid);
        if (!valid && ok) {
          field.focus();
          ok = false;
        }
      });
      return ok;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) return;
      if ($('[name="website"]', form)?.value) return; // ハニーポット
      list.innerHTML = '';
      new FormData(form).forEach((value, key) => {
        if (key === 'website' || !String(value).trim()) return;
        const row = document.createElement('div');
        row.innerHTML = `<dt>${LABELS[key] || key}</dt><dd></dd>`;
        $('dd', row).textContent = value;
        list.appendChild(row);
      });
      showStep('confirm');
      confirm.scrollIntoView({ block: 'nearest' });
    });

    $('[data-back]', confirm)?.addEventListener('click', () => showStep('form'));
    $('[data-send]', confirm)?.addEventListener('click', () => {
      // デモサイトのため実送信は行わない（受注後にフォーム送信先を接続）
      showStep('done');
      form.reset();
    });

    return { showStep, form };
  };

  /* モーダル */
  const modal = $('.p-modal');
  const modalCtl = modal ? setupForm(modal) : null;
  let lastFocused = null;

  const openModal = () => {
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    modalCtl?.showStep('form');
    setDrawer(false);
    $('input, button', modal)?.focus();
  };
  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    lastFocused?.focus();
  };
  $$('[data-open-booking]').forEach((b) => b.addEventListener('click', openModal));
  $$('[data-close-booking]').forEach((b) => b.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal && !modal.hidden) closeModal();
    else if (drawer && !drawer.hidden) setDrawer(false);
  });
  modal?.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled]), input, select, textarea', modal).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ページ内フォーム（contact） */
  const inline = $('.p-inlineform__panel');
  if (inline) setupForm(inline);

  /* コース選択のプリセット（例: course.html の「このコースで体験する」） */
  $$('[data-book-course]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sel = modal ? $('#f-course', modal) : null;
      if (sel) sel.value = btn.dataset.bookCourse;
    });
  });

  /* 撮影用フラグ（?shot= でreveal全出し・追従UI非表示。通常表示に影響なし） */
  if (location.search.indexOf('shot=') !== -1) {
    doc.classList.add('is-shot');
    revealTargets.forEach((el) => el.classList.add('is-in', 'is-settled'));
    $$('.l-sidecta, .l-header').forEach((el) => (el.style.display = 'none'));
  }
})();

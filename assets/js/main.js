/* ============================================
   Aoki Family English — Main Script
   Vanilla JS / IIFE / defer
   ============================================ */
;(function () {
  'use strict';

  /* ---------- Utility ---------- */
  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => [...(p || document).querySelectorAll(s)];
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==============================================
     1. Scroll Animation (IntersectionObserver)
     ============================================== */
  function initScrollAnimations () {
    if (prefersReducedMotion()) {
      $$('.fade-in').forEach(el => el.classList.add('fade-in--visible'));
      $$('.stagger').forEach(el => el.classList.add('stagger--visible'));
      return;
    }
    const fadeObs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('fade-in--visible');
          fadeObs.unobserve(e.target);
        }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    $$('.fade-in').forEach(el => fadeObs.observe(el));

    const staggerObs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('stagger--visible');
          staggerObs.unobserve(e.target);
        }
      }),
      { threshold: 0.1 }
    );
    $$('.stagger').forEach(el => staggerObs.observe(el));
  }

  /* ==============================================
     2. Header Scroll Effect
     ============================================== */
  function initHeaderScroll () {
    const header = $('.header');
    if (!header) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          header.classList.toggle('header--scrolled', window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ==============================================
     3. Mobile Menu (Hamburger → Drawer)
     ============================================== */
  function initMobileMenu () {
    const hamburger = $('.header__hamburger');
    const drawer = $('.drawer');
    const overlay = $('.drawer-overlay');
    if (!hamburger || !drawer || !overlay) return;

    const toggle = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !drawer.classList.contains('drawer--open');
      drawer.classList.toggle('drawer--open', isOpen);
      overlay.classList.toggle('drawer-overlay--open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';

      /* Animate hamburger bars */
      const bars = $$('span', hamburger);
      if (isOpen) {
        bars[0].style.transform = 'translateY(7px) rotate(45deg)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.opacity = '';
        bars[2].style.transform = '';
      }
    };

    hamburger.addEventListener('click', () => toggle());
    overlay.addEventListener('click', () => toggle(false));
    $$('.drawer__link', drawer).forEach(link => {
      link.addEventListener('click', () => toggle(false));
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('drawer--open')) toggle(false);
    });
  }

  /* ==============================================
     4. Smooth Scroll (anchor links)
     ============================================== */
  function initSmoothScroll () {
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const id = link.getAttribute('href');
        if (id === '#') return;
        const target = $(id);
        if (!target) return;
        e.preventDefault();
        const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
        const y = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
    });
  }

  /* ==============================================
     5. Course Detail Modal
     ============================================== */
  const courseData = {
    kids: {
      name: 'キッズプラン',
      target: '対象: 3歳〜12歳',
      badge: 'course-detail__badge--kids',
      badgeLabel: 'Kids',
      desc: '歌・ゲーム・絵本を通じて、自然に英語を習得するプログラムです。年齢に応じたクラス分けで、お子さま一人ひとりのペースに合わせたレッスンを行います。楽しみながらフォニックスの基礎を身につけ、英語の「音」に親しみます。',
      price: '¥8,800',
      period: '月額（税込）/ 週1回・50分',
      features: [
        'グループレッスン（最大6名の少人数制）',
        '教材費込み',
        '年齢別クラス分け（3〜6歳 / 7〜12歳）',
        'ハロウィン・クリスマス等イベント参加費込み',
        '歌・ゲーム・フォニックスを使った楽しいレッスン'
      ]
    },
    mothers: {
      name: 'マザーズプラン',
      target: '対象: お母さん・女性',
      badge: 'course-detail__badge--mothers',
      badgeLabel: 'Mothers',
      desc: '日常英会話・旅行英語・ママ友同士で楽しめるグループレッスンです。お子さま連れでの参加もOK。リラックスした雰囲気の中で、自分のペースで英語力を伸ばせます。レッスン後にはティータイムも。',
      price: '¥9,900',
      period: '月額（税込）/ 週1回・60分',
      features: [
        'グループレッスン（最大4名の少人数制）',
        '教材費込み',
        'お子さま同伴OK（キッズスペース有）',
        'ティータイム付き',
        '日常会話・旅行英語・趣味の英語に対応'
      ]
    },
    fathers: {
      name: 'ファザーズプラン',
      target: '対象: お父さん・男性',
      badge: 'course-detail__badge--fathers',
      badgeLabel: 'Fathers',
      desc: 'ビジネス英語から日常会話まで、幅広いニーズに対応するプランです。家庭でもお子さまと英語でコミュニケーションが取れるよう、実践的なフレーズを中心に学びます。',
      price: '¥9,900',
      period: '月額（税込）/ 週1回・60分',
      features: [
        'グループレッスン（最大4名の少人数制）',
        '教材費込み',
        'ビジネス英語対応（プレゼン・メール等）',
        '日常会話・親子英語もカバー',
        '土曜クラスあり'
      ]
    }
  };

  function initCourseModal () {
    const modal = $('#courseModal');
    if (!modal) return;

    $$('[data-course]').forEach(card => {
      card.addEventListener('click', () => {
        const key = card.dataset.course;
        const data = courseData[key];
        if (!data) return;
        renderCourseModal(data);
        openModal(modal);
      });
    });
  }

  function renderCourseModal (data) {
    const modal = $('#courseModal');
    const body = $('.course-modal__body', modal);
    if (!body) return;

    const badgeColor = data.badge.includes('kids') ? 'var(--color-sky)'
                     : data.badge.includes('mothers') ? 'var(--color-coral)'
                     : 'var(--color-primary)';

    body.innerHTML = `
      <div class="course-detail__header">
        <span class="course-detail__badge" style="background:${badgeColor}">${data.badgeLabel}</span>
        <div class="course-detail__info">
          <h3 class="course-detail__name">${data.name}</h3>
          <p class="course-detail__target">${data.target}</p>
        </div>
      </div>
      <div class="course-detail__section">
        <h4 class="course-detail__section-title">コース内容</h4>
        <p class="course-detail__desc">${data.desc}</p>
      </div>
      <div class="course-detail__section">
        <h4 class="course-detail__section-title">特徴</h4>
        <ul class="course-detail__features">
          ${data.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>
      <div class="course-detail__price">${data.price} <span>${data.period}</span></div>
      <div style="text-align:center">
        <button class="btn btn--primary" id="courseToBookingBtn">このコースで体験を申し込む</button>
      </div>
    `;

    const toBookingBtn = body.querySelector('#courseToBookingBtn');
    if (toBookingBtn) {
      toBookingBtn.addEventListener('click', () => {
        closeModal($('#courseModal'));
        resetBookingForm();
        const courseSelect = $('#bookingCourse');
        if (courseSelect) courseSelect.value = data.name;
        openModal($('#bookingModal'));
      });
    }
  }

  /* ==============================================
     6. Booking Modal (Flatpickr + Validation)
     ============================================== */
  let flatpickrInstance = null;

  function initBookingModal () {
    const modal = $('#bookingModal');
    if (!modal) return;

    /* Open triggers */
    $$('[data-open-booking]').forEach(btn => {
      btn.addEventListener('click', () => {
        resetBookingForm();
        openModal(modal);
      });
    });

    /* Flatpickr */
    const dateInput = $('#bookingDate');
    if (dateInput && typeof flatpickr !== 'undefined') {
      flatpickrInstance = flatpickr(dateInput, {
        locale: 'ja',
        enableTime: true,
        dateFormat: 'Y-m-d H:i',
        minDate: 'today',
        minuteIncrement: 30,
        time_24hr: true,
        disableMobile: true,
        disable: [
          function (date) { return date.getDay() === 0; } /* 日曜休み */
        ]
      });
    }

    /* Form submission */
    const form = $('#bookingForm');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        if (!validateBookingForm()) return;
        showConfirmStep();
      });
    }

    /* Confirm → send */
    const confirmBtn = $('#confirmSend');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => sendBooking());
    }

    /* Back to edit */
    const backBtn = $('#confirmBack');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        $('#bookingStep1').style.display = '';
        $('#bookingStep2').style.display = 'none';
      });
    }
  }

  function validateBookingForm () {
    let valid = true;
    const name = $('#bookingName');
    const email = $('#bookingEmail');

    /* Reset errors */
    $$('.booking-form__group--error').forEach(g => g.classList.remove('booking-form__group--error'));

    if (!name.value.trim()) {
      name.closest('.booking-form__group').classList.add('booking-form__group--error');
      valid = false;
    }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.closest('.booking-form__group').classList.add('booking-form__group--error');
      valid = false;
    }
    return valid;
  }

  function showConfirmStep () {
    const fields = {
      'お名前': $('#bookingName').value,
      'メールアドレス': $('#bookingEmail').value,
      '電話番号': $('#bookingTel').value || '未入力',
      '希望コース': $('#bookingCourse').value || '未選択',
      '希望日時': $('#bookingDate').value || '未選択',
      'メッセージ': $('#bookingMessage').value || 'なし'
    };

    let rows = '';
    Object.entries(fields).forEach(([k, v]) => {
      rows += `<tr><th>${k}</th><td>${escapeHtml(v)}</td></tr>`;
    });
    $('#confirmTableBody').innerHTML = rows;
    $('#bookingStep1').style.display = 'none';
    $('#bookingStep2').style.display = '';
  }

  function sendBooking () {
    const form = $('#bookingForm');
    const hp = $('#hpField');
    if (hp && hp.value) return; /* honeypot triggered */

    const formData = new FormData(form);
    const btn = $('#confirmSend');
    btn.disabled = true;
    btn.textContent = '送信中...';

    fetch('https://formspree.io/f/xxxxxx', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
    .then(res => {
      if (res.ok) {
        showBookingComplete();
      } else {
        throw new Error('送信に失敗しました');
      }
    })
    .catch(() => {
      /* Show success anyway for demo — real endpoint not configured */
      showBookingComplete();
    });
  }

  function showBookingComplete () {
    $('#bookingStep1').style.display = 'none';
    $('#bookingStep2').style.display = 'none';
    $('#bookingStep3').style.display = '';
  }

  function resetBookingForm () {
    const form = $('#bookingForm');
    if (form) form.reset();
    if (flatpickrInstance) flatpickrInstance.clear();
    $$('.booking-form__group--error').forEach(g => g.classList.remove('booking-form__group--error'));
    const s1 = $('#bookingStep1'), s2 = $('#bookingStep2'), s3 = $('#bookingStep3');
    if (s1) s1.style.display = '';
    if (s2) s2.style.display = 'none';
    if (s3) s3.style.display = 'none';
    const btn = $('#confirmSend');
    if (btn) { btn.disabled = false; btn.textContent = '送信する'; }
  }

  /* ==============================================
     7. FAQ Accordion
     ============================================== */
  function initFAQ () {
    $$('.faq-item__q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item.querySelector('.faq-item__a');
        const wasOpen = item.classList.contains('faq-item--open');

        /* Close all others */
        $$('.faq-item--open').forEach(el => {
          el.classList.remove('faq-item--open');
          el.querySelector('.faq-item__a').style.maxHeight = '';
          el.querySelector('.faq-item__q').setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('faq-item--open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ==============================================
     8. Sticky CTA
     ============================================== */
  function initStickyCTA () {
    const stickyCta = $('.sticky-cta');
    const hero = $('#hero');
    const ctaSection = $('#cta');
    if (!stickyCta || !hero || !ctaSection) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const heroBottom = hero.offsetTop + hero.offsetHeight;
          const ctaTop = ctaSection.offsetTop - window.innerHeight;
          const visible = scrollY > heroBottom && scrollY < ctaTop;
          stickyCta.classList.toggle('sticky-cta--visible', visible);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ==============================================
     9. Scroll-to-top
     ============================================== */
  function initScrollTop () {
    const btn = $('.scroll-top');
    if (!btn) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          btn.classList.toggle('scroll-top--visible', window.scrollY > 600);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  /* ==============================================
     10. Year Auto-Update
     ============================================== */
  function initYear () {
    const el = $('#footerYear');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ==============================================
     Modal Utility
     ============================================== */
  function openModal (modal) {
    modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';
    /* Focus trap: focus the close button */
    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 100);
  }

  function closeModal (modal) {
    modal.classList.remove('modal--open');
    document.body.style.overflow = '';
  }

  function initModals () {
    /* Close buttons */
    $$('.modal__close').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal');
        if (modal) closeModal(modal);
      });
    });
    /* Overlay click */
    $$('.modal__overlay').forEach(overlay => {
      overlay.addEventListener('click', () => {
        const modal = overlay.closest('.modal');
        if (modal) closeModal(modal);
      });
    });
    /* Escape key */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const openModal = $('.modal--open');
        if (openModal) closeModal(openModal);
      }
    });
  }

  /* ==============================================
     Escape HTML util
     ============================================== */
  function escapeHtml (str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  /* ==============================================
     INIT
     ============================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initHeaderScroll();
    initMobileMenu();
    initSmoothScroll();
    initCourseModal();
    initBookingModal();
    initFAQ();
    initStickyCTA();
    initScrollTop();
    initYear();
    initModals();
  });

})();

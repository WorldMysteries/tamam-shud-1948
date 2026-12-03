import { TIMELINE_EVENTS } from './events-data.js';

const SVG_DIAGRAMS = {
  ticket: `
    <svg viewBox="0 0 360 220" width="100%" height="100%" role="img" aria-label="Схема билетов и маршрута 30 ноября 1948">
      <rect x="14" y="14" width="332" height="192" rx="4" fill="#F8F7F4" stroke="rgba(20,20,19,0.22)" />
      <line x1="36" y1="62" x2="324" y2="62" stroke="rgba(20,20,19,0.16)" stroke-dasharray="4 4" />
      <text x="36" y="46" font-family="IBM Plex Mono, monospace" font-size="11" fill="#6C6962">S.A. RAILWAYS · 30.11.1948</text>
      <text x="36" y="96" font-family="Cormorant Garamond, serif" font-size="22" font-weight="700" fill="#141413">Adelaide → Henley Beach</text>
      <text x="36" y="118" font-family="IBM Plex Mono, monospace" font-size="11" fill="#7A4E2D">БИЛЕТ 2 КЛАССА · НЕ ИСПОЛЬЗОВАН</text>
      <line x1="36" y1="142" x2="324" y2="142" stroke="rgba(20,20,19,0.12)" />
      <circle cx="52" cy="172" r="5" fill="#1B3A63" />
      <line x1="57" y1="172" x2="178" y2="172" stroke="#1B3A63" stroke-width="1.5" />
      <circle cx="183" cy="172" r="5" fill="#1B3A63" />
      <line x1="188" y1="172" x2="300" y2="172" stroke="#7A4E2D" stroke-width="1.5" stroke-dasharray="3 3" />
      <circle cx="305" cy="172" r="5" fill="#7A4E2D" />
      <text x="36" y="192" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">Вокзал 11:00</text>
      <text x="155" y="192" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">Гленелг (автобус)</text>
      <text x="275" y="192" font-family="IBM Plex Mono, monospace" font-size="10" fill="#7A4E2D">Сомертон 19:30</text>
    </svg>
  `,
  autopsy: `
    <svg viewBox="0 0 360 220" width="100%" height="100%" role="img" aria-label="Схема судебно-медицинских находок 2 декабря 1948">
      <rect x="14" y="14" width="332" height="192" rx="4" fill="#F8F7F4" stroke="rgba(20,20,19,0.22)" />
      <text x="30" y="42" font-family="IBM Plex Mono, monospace" font-size="11" fill="#6C6962">ПРОТОКОЛ ВСКРЫТИЯ · Д-Р ДЖ. ДВАЙЕР</text>
      <line x1="30" y1="54" x2="330" y2="54" stroke="rgba(20,20,19,0.14)" />
      <circle cx="95" cy="128" r="44" fill="none" stroke="#1B3A63" stroke-width="1.5" />
      <circle cx="95" cy="128" r="10" fill="#1B3A63" />
      <text x="58" y="190" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">Суженные зрачки</text>
      <rect x="172" y="76" width="154" height="28" fill="#EFECE6" stroke="rgba(20,20,19,0.15)" />
      <text x="182" y="94" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#141413">Селезёнка: ×3 объём</text>
      <rect x="172" y="114" width="154" height="28" fill="#EFECE6" stroke="rgba(20,20,19,0.15)" />
      <text x="182" y="132" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#141413">Застой в печени и почках</text>
      <rect x="172" y="152" width="154" height="28" fill="#EFECE6" stroke="rgba(20,20,19,0.15)" />
      <text x="182" y="170" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#7A4E2D">Яды: не обнаружены</text>
    </svg>
  `,
  anatomy: `
    <svg viewBox="0 0 360 220" width="100%" height="100%" role="img" aria-label="Сравнительная морфология ушной раковины и зубов">
      <rect x="14" y="14" width="332" height="192" rx="4" fill="#F8F7F4" stroke="rgba(20,20,19,0.22)" />
      <text x="30" y="42" font-family="IBM Plex Mono, monospace" font-size="11" fill="#6C6962">АНАТОМИЧЕСКИЕ ОСОБЕННОСТИ · Д. ЭББОТТ</text>
      <path d="M90 78 C60 78, 56 142, 84 166 C98 178, 118 164, 114 140 C110 116, 128 112, 120 92 C115 80, 102 78, 90 78 Z" fill="none" stroke="#1B3A63" stroke-width="1.8" />
      <path d="M84 96 C96 92, 108 100, 104 114 C96 118, 86 116, 84 106 Z" fill="rgba(27,58,99,0.14)" stroke="#1B3A63" stroke-width="1.2" />
      <text x="48" y="192" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">Форма Cymba Conchae</text>
      <line x1="175" y1="68" x2="175" y2="188" stroke="rgba(20,20,19,0.14)" />
      <text x="195" y="90" font-family="IBM Plex Mono, monospace" font-size="11" fill="#141413">Верхняя челюсть:</text>
      <rect x="195" y="106" width="18" height="26" rx="2" fill="#EFECE6" stroke="#141413" />
      <rect x="218" y="106" width="16" height="26" rx="2" fill="none" stroke="#7A4E2D" stroke-dasharray="3 2" />
      <rect x="239" y="106" width="22" height="30" rx="2" fill="#EFECE6" stroke="#141413" />
      <rect x="266" y="106" width="22" height="30" rx="2" fill="#EFECE6" stroke="#141413" />
      <rect x="293" y="106" width="16" height="26" rx="2" fill="none" stroke="#7A4E2D" stroke-dasharray="3 2" />
      <rect x="314" y="106" width="18" height="26" rx="2" fill="#EFECE6" stroke="#141413" />
      <text x="195" y="164" font-family="IBM Plex Mono, monospace" font-size="10" fill="#7A4E2D">Врождённое отсутствие</text>
      <text x="195" y="178" font-family="IBM Plex Mono, monospace" font-size="10" fill="#7A4E2D">боковых резцов (~2%)</text>
    </svg>
  `,
  exhumation: `
    <svg viewBox="0 0 360 220" width="100%" height="100%" role="img" aria-label="Операция Persevere и анализ ДНК из гипсового слепка">
      <rect x="14" y="14" width="332" height="192" rx="4" fill="#F8F7F4" stroke="rgba(20,20,19,0.22)" />
      <text x="30" y="42" font-family="IBM Plex Mono, monospace" font-size="11" fill="#6C6962">OPERATION PERSEVERE · 19.05.2021</text>
      <rect x="32" y="68" width="136" height="108" fill="#EFECE6" stroke="rgba(20,20,19,0.2)" />
      <text x="44" y="96" font-family="Cormorant Garamond, serif" font-size="17" font-weight="700" fill="#141413">West Terrace</text>
      <text x="44" y="116" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">Участок: Неизвестный</text>
      <text x="44" y="134" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">Захоронен: 14.06.1949</text>
      <text x="44" y="152" font-family="IBM Plex Mono, monospace" font-size="10" fill="#7A4E2D">Эксгумация: 19.05.2021</text>
      <path d="M188 122 L222 122" stroke="#1B3A63" stroke-width="1.5" />
      <rect x="226" y="68" width="104" height="108" fill="#FFFFFF" stroke="#1B3A63" />
      <text x="236" y="96" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#1B3A63">ГИПС-1949</text>
      <text x="236" y="118" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">Волосы корня</text>
      <text x="236" y="138" font-family="IBM Plex Mono, monospace" font-size="10" fill="#141413">2 000 000+ SNP</text>
      <text x="236" y="158" font-family="IBM Plex Mono, monospace" font-size="10" fill="#7A4E2D">Генеалогия ДНК</text>
    </svg>
  `
};

document.addEventListener('DOMContentLoaded', () => {
  const trackEl = document.getElementById('timeline-track');
  const viewportEl = document.getElementById('timeline-viewport');
  const filterTabs = document.querySelectorAll('[data-era-filter]');
  const prevBtn = document.getElementById('timeline-prev');
  const nextBtn = document.getElementById('timeline-next');
  const progressFill = document.getElementById('timeline-progress-fill');
  const progressTrack = document.getElementById('timeline-progress-track');
  const counterEl = document.getElementById('timeline-counter');
  const openFirstBtn = document.getElementById('open-first-event-btn');

  // Modal elements
  const modalBackdrop = document.getElementById('event-modal-backdrop');
  const modalDialog = document.getElementById('event-modal-dialog');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalMediaWrap = document.getElementById('modal-media-wrap');
  const modalParagraphs = document.getElementById('modal-paragraphs');
  const modalQuote = document.getElementById('modal-quote');
  const modalFacts = document.getElementById('modal-facts');
  const modalPrevEvent = document.getElementById('modal-prev-event');
  const modalNextEvent = document.getElementById('modal-next-event');

  if (!trackEl || !viewportEl || !modalBackdrop) return;

  let currentEra = 'all';
  let filteredEvents = [...TIMELINE_EVENTS];
  let activeEventId = null;
  let lastFocusedTrigger = null;

  function renderCards() {
    filteredEvents =
      currentEra === 'all'
        ? [...TIMELINE_EVENTS]
        : TIMELINE_EVENTS.filter((ev) => ev.era === currentEra);

    if (counterEl) {
      counterEl.textContent = `Событий: ${filteredEvents.length} из ${TIMELINE_EVENTS.length}`;
    }

    if (filteredEvents.length === 0) {
      trackEl.innerHTML = `
        <div class="empty-state">
          <p>Для выбранного периода событий не найдено.</p>
        </div>
      `;
      updateScrollProgress();
      return;
    }

    trackEl.innerHTML = filteredEvents
      .map((ev) => {
        const mediaHtml = ev.image
          ? `
            <div class="media-frame card-thumb">
              <img src="${ev.image}" alt="${ev.title}" loading="lazy" referrerpolicy="no-referrer"
                   onerror="this.parentElement.classList.add('is-broken')" />
              <div class="media-fallback">Архивное изображение · ${ev.dateLabel}</div>
            </div>
          `
          : `
            <div class="evidence-svg-box card-thumb">
              ${SVG_DIAGRAMS[ev.svgKey] || ''}
            </div>
          `;

        const selectedClass = ev.id === activeEventId ? ' is-selected' : '';

        return `
          <article class="timeline-card${selectedClass}" data-event-id="${ev.id}" tabindex="0" role="button" aria-label="Открыть событие ${ev.dateLabel}: ${ev.title}">
            <div class="card-meta-row tabular">
              <span>${ev.dateLabel}</span>
              <span class="card-index">Дело ${ev.index}</span>
            </div>
            ${mediaHtml}
            <h3 class="card-title">${ev.title}</h3>
            <p class="card-summary">${ev.summary}</p>
            <div class="card-footer-meta">
              <span>${ev.category}</span>
              <span aria-hidden="true">·</span>
              <span>${ev.location}</span>
            </div>
            <button type="button" class="btn btn-secondary card-action" data-open-event="${ev.id}">
              <span>Открыть материалы дела</span>
              <span aria-hidden="true">→</span>
            </button>
          </article>
        `;
      })
      .join('');

    updateScrollProgress();
  }

  function updateScrollProgress() {
    if (!progressFill) return;
    const maxScroll = viewportEl.scrollWidth - viewportEl.clientWidth;
    if (maxScroll <= 0) {
      progressFill.style.width = '100%';
      return;
    }
    const pct = Math.min(100, Math.max(0, (viewportEl.scrollLeft / maxScroll) * 100));
    progressFill.style.width = `${pct.toFixed(1)}%`;
  }

  function openModal(eventId, triggerEl) {
    const idx = TIMELINE_EVENTS.findIndex((item) => item.id === eventId);
    if (idx === -1) return;
    const ev = TIMELINE_EVENTS[idx];
    activeEventId = ev.id;
    if (triggerEl) lastFocusedTrigger = triggerEl;

    modalKicker.textContent = `Эпизод ${ev.index} · ${ev.dateLabel} · ${ev.location}`;
    modalTitle.textContent = ev.title;

    if (ev.image) {
      modalMediaWrap.innerHTML = `
        <figure style="margin:0;">
          <div class="media-frame modal-media">
            <img src="${ev.image}" alt="${ev.title}" referrerpolicy="no-referrer"
                 onerror="this.parentElement.classList.add('is-broken')" />
            <div class="media-fallback">Архивное изображение · ${ev.dateLabel}</div>
          </div>
          <figcaption class="figure-caption">${ev.imageCaption}</figcaption>
        </figure>
      `;
    } else {
      modalMediaWrap.innerHTML = `
        <figure style="margin:0;">
          <div class="evidence-svg-box modal-media" style="aspect-ratio:16/9;">
            ${SVG_DIAGRAMS[ev.svgKey] || ''}
          </div>
          <figcaption class="figure-caption">${ev.imageCaption}</figcaption>
        </figure>
      `;
    }

    modalParagraphs.innerHTML = ev.paragraphs.map((p) => `<p>${p}</p>`).join('');
    modalQuote.innerHTML = `${ev.quote}<cite>— ${ev.quoteSource}</cite>`;
    modalFacts.innerHTML = ev.facts
      .map(
        (fact) => `
          <div>
            <div class="modal-fact-label">${fact.label}</div>
            <div class="modal-fact-val tabular">${fact.value}</div>
          </div>
        `
      )
      .join('');

    modalPrevEvent.disabled = idx === 0;
    modalNextEvent.disabled = idx === TIMELINE_EVENTS.length - 1;
    modalPrevEvent.dataset.targetId = idx > 0 ? TIMELINE_EVENTS[idx - 1].id : '';
    modalNextEvent.dataset.targetId =
      idx < TIMELINE_EVENTS.length - 1 ? TIMELINE_EVENTS[idx + 1].id : '';

    // Highlight active card in rail
    document.querySelectorAll('.timeline-card').forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.eventId === ev.id);
    });

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalDialog.scrollTop = 0;
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  // Filter tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentEra = tab.dataset.eraFilter || 'all';
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      viewportEl.scrollTo({ left: 0, behavior: 'smooth' });
      renderCards();
    });
  });

  // Card clicks & keyboard activation
  trackEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-event]');
    const card = e.target.closest('.timeline-card');
    if (btn) {
      e.stopPropagation();
      openModal(btn.dataset.openEvent, btn);
    } else if (card && card.dataset.eventId) {
      openModal(card.dataset.eventId, card);
    }
  });

  trackEl.addEventListener('keydown', (e) => {
    const card = e.target.closest('.timeline-card');
    if (!card) return;
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target.closest('button')) return;
      e.preventDefault();
      openModal(card.dataset.eventId, card);
    }
  });

  // Scroll controls
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      viewportEl.scrollBy({ left: -370, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      viewportEl.scrollBy({ left: 370, behavior: 'smooth' });
    });
  }

  // Click on progress track to scrub
  if (progressTrack) {
    progressTrack.addEventListener('click', (e) => {
      const rect = progressTrack.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const maxScroll = viewportEl.scrollWidth - viewportEl.clientWidth;
      viewportEl.scrollTo({ left: ratio * maxScroll, behavior: 'smooth' });
    });
  }

  viewportEl.addEventListener('scroll', updateScrollProgress, { passive: true });

  // Vertical mouse wheel gently maps to horizontal scroll when hovering the rail on desktop
  viewportEl.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && viewportEl.scrollWidth > viewportEl.clientWidth) {
        const atStart = viewportEl.scrollLeft <= 0 && e.deltaY < 0;
        const atEnd =
          viewportEl.scrollLeft + viewportEl.clientWidth >= viewportEl.scrollWidth - 2 && e.deltaY > 0;
        if (!atStart && !atEnd) {
          e.preventDefault();
          viewportEl.scrollLeft += e.deltaY * 1.1;
        }
      }
    },
    { passive: false }
  );

  // Drag-to-scroll on desktop
  let isPointerDown = false;
  let startX = 0;
  let scrollStart = 0;
  let hasMoved = false;

  viewportEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || e.pointerType === 'touch') return;
    isPointerDown = true;
    hasMoved = false;
    startX = e.clientX;
    scrollStart = viewportEl.scrollLeft;
    viewportEl.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) hasMoved = true;
    viewportEl.scrollLeft = scrollStart - dx;
  });

  window.addEventListener('pointerup', () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    viewportEl.classList.remove('is-dragging');
    if (hasMoved) {
      // Prevent accidental click immediately after dragging
      const preventClick = (ev) => {
        ev.stopPropagation();
      };
      viewportEl.addEventListener('click', preventClick, { capture: true, once: true });
      setTimeout(() => {
        viewportEl.removeEventListener('click', preventClick, { capture: true });
      }, 60);
    }
  });

  // Modal controls
  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  modalPrevEvent.addEventListener('click', () => {
    const id = modalPrevEvent.dataset.targetId;
    if (id) openModal(id);
  });

  modalNextEvent.addEventListener('click', () => {
    const id = modalNextEvent.dataset.targetId;
    if (id) openModal(id);
  });

  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft' && !modalPrevEvent.disabled) {
      openModal(modalPrevEvent.dataset.targetId);
    } else if (e.key === 'ArrowRight' && !modalNextEvent.disabled) {
      openModal(modalNextEvent.dataset.targetId);
    }
  });

  if (openFirstBtn) {
    openFirstBtn.addEventListener('click', () => {
      openModal(TIMELINE_EVENTS[0].id, openFirstBtn);
    });
  }

  renderCards();
});

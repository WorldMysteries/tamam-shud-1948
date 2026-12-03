const EVIDENCE_ITEMS = [
  {
    id: 'ev-scrap',
    code: 'ОПИСЬ № 01',
    category: 'papers',
    categoryLabel: 'Бумаги и книги',
    title: 'Обрывок страницы «Tamám Shud»',
    discovered: '14 апреля 1949',
    summary:
      'Крошечный фрагмент последней страницы «Рубайята» Омара Хайяма, свёрнутый в плотный комок в потайном часовом кармане брюк.',
    image: '/tamam-shud-1948/src/assets/images/tamam_shud_scrap_1796286201500.jpg',
    details: [
      'Бумага находилась глубоко в потайном кармашке для часов на поясе брюк, который пропустили при первом обыске тела в декабре 1948 года.',
      'Слова «Tamám Shud» («Завершено» или «Конец») в переводе Эдварда Фицджеральда завершают 75-е четверостишие издания. Именно форма зубчатого края бумаги позволила летом 1949 года однозначно связать обрывок с книгой из незапертого автомобиля в Гленелге.'
    ],
    specs: [
      { label: 'Размер фрагмента', value: 'ок. 3,5 × 2 см' },
      { label: 'Шрифт', value: 'типографская антиква 1941 г.' },
      { label: 'Совпадение разрыва', value: '100% с книгой из Гленелга' }
    ]
  },
  {
    id: 'ev-book',
    code: 'ОПИСЬ № 02',
    category: 'papers',
    categoryLabel: 'Бумаги и книги',
    title: '«Рубайят» издания 1941 года и шифр',
    discovered: '22 июля 1949',
    summary:
      'Томик стихов, найденный на заднем сиденье автомобиля Morris у Джетти-роуд. На заднем форзаце — пять строк букв и телефон X 3239.',
    image: '/tamam-shud-1948/src/assets/images/rubaiyat_cipher_book_1796286202111.jpg',
    details: [
      'Австралийское/новозеландское переиздание Whitcombe & Tombs 1941 года (перевод Фицджеральда). Владелец автомобиля не заметил книгу сразу и сдал её полиции лишь после газетных публикаций о клочке бумаги.',
      'Под ультрафиолетовой лампой на внутренней стороне заднего переплёта проступили продавленные карандашные буквы пяти строк, а также написанный от руки незарегистрированный телефонный номер X 3239, принадлежавший Джессике Томсон.'
    ],
    specs: [
      { label: 'Издательство', value: 'Whitcombe & Tombs (1941)' },
      { label: 'Место находки', value: 'Джетти-роуд, Гленелг' },
      { label: 'Утрата', value: 'сама книга позже пропала из архива' }
    ]
  },
  {
    id: 'ev-suitcase',
    code: 'ОПИСЬ № 03',
    category: 'clothes',
    categoryLabel: 'Одежда и вещи',
    title: 'Коричневый чемодан из камеры хранения',
    discovered: '14 января 1949',
    summary:
      'Фибровый чемодан, сданный на вокзале Аделаиды 30 ноября 1948 года в 11:00. Внутри — вещи без ярлыков, метки «T. Keane» и редкая нить Barbour.',
    image: '/tamam-shud-1948/src/assets/images/adelaide_suitcase_evidence_1796286202045.jpg',
    details: [
      'В чемодане находились красный клетчатый халат, тапочки, пижама, четыре пары белья, три носовых платка, бритвенный прибор, отвертка, кисточка для трафаретов, заточённый столовый нож и светло-коричневые брюки с песком в отворотах.',
      'Критическая связь с телом: внутри чемодана лежала катушка оранжевой вощёной нити Barbour (в Австралии в розницу не поступала). Точно такой же нитью была зашита подкладка кармана брюк на теле погибшего.'
    ],
    specs: [
      { label: 'Дата сдачи', value: '30.11.1948, 11:00' },
      { label: 'Ярлыки прачечной', value: '«T. Keane» (3 предмета)' },
      { label: 'Связующая улика', value: 'вощёная нить Barbour' }
    ]
  },
  {
    id: 'ev-labels',
    code: 'ОПИСЬ № 04',
    category: 'clothes',
    categoryLabel: 'Одежда и вещи',
    title: 'Одежда со срезанными этикетками',
    discovered: '1 декабря 1948',
    summary:
      'Двубортный костюм, белая рубашка, сине-красный галстук и пальто — все фабричные и портновские бирки аккуратно вырезаны.',
    image: null,
    svgKey: 'labels',
    details: [
      'Мужчина был одет качественно, хотя на ногах уже не было шляпы, обычно обязательной для 1948 года. Пошив некоторых деталей указывал на американский или международный стиль (так называемый «перьевой» стежок в плечах, редкий для Австралии тех лет).',
      'Позднее стало известно, что Карл Уэбб иногда пользовался вещами американского или импортного производства через родных, однако мотив полного удаления всех бирок с костюма, пальто и галстука остаётся неясным.'
    ],
    specs: [
      { label: 'Костюм', value: 'двубортный коричневый' },
      { label: 'Обувь', value: 'тщательно начищенные туфли' },
      { label: 'Аномалия', value: 'все ярлыки вырезаны' }
    ]
  },
  {
    id: 'ev-pockets',
    code: 'ОПИСЬ № 05',
    category: 'papers',
    categoryLabel: 'Бумаги и книги',
    title: 'Билеты, сигареты Kensitas и жевательная резинка',
    discovered: '1 декабря 1948',
    summary:
      'Содержимое карманов: билет на поезд до Хенли-Бич, билет на автобус до Сент-Леонардс, пачка Army Club с дорогими сигаретами Kensitas внутри.',
    image: null,
    svgKey: 'pockets',
    details: [
      'В пачке недорогих сигарет Army Club лежали семь сигарет более дорогой марки Kensitas — распространённая практика 1940-х для сокрытия достатка или экономии, либо случайная подмена.',
      'Отсутствие бумажника, монет и каких-либо удостоверений личности контрастировало с наличием неиспользованного железнодорожного билета второго класса (10:50 до Хенли-Бич) и автобусного билета из центра Аделаиды до прибрежного Гленелга.'
    ],
    specs: [
      { label: 'Сигареты', value: '7 шт. Kensitas в пачке Army Club' },
      { label: 'Расчёска', value: 'алюминиевая, США' },
      { label: 'Деньги / документы', value: 'полностью отсутствуют' }
    ]
  },
  {
    id: 'ev-forensics',
    code: 'ОПИСЬ № 06',
    category: 'forensics',
    categoryLabel: 'Тело и экспертиза',
    title: 'Гипсовый слепок и токсикология 1948 года',
    discovered: '2 декабря 1948 — 1949',
    summary:
      'Увеличенная втрое селезёнка, чистый желудок, отрицательные тесты на известные яды и снятый перед погребением гипсовый бюст.',
    image: null,
    svgKey: 'forensics',
    details: [
      'Перед тем как похоронить тело, полиция забальзамировала его и сняла детальный гипсовый слепок головы и плеч. Именно этот слепок в июле 1949 года вызвал резкую реакцию Джессики Томсон, а в 2021 году сохранил волоски для анализа ДНК.',
      'Повторные токсикологические допущения (гликозиды уабаин, дигиталис, тиопентал или редкие алкалоиды) так и не получили лабораторного подтверждения: в 1948 году таких реактивов не существовало, а формалин 1949 года сделал невозможным поиск органических ядов при эксгумации 2021 года.'
    ],
    specs: [
      { label: 'Бальзамирование', value: 'формалин, весна 1949 г.' },
      { label: 'Мышечный профиль', value: 'икры как у бегуна/танцовщика' },
      { label: 'Ключ к 2022 году', value: 'корни волос в гипсе бюста' }
    ]
  }
];

const EVIDENCE_SVGS = {
  labels: `
    <svg viewBox="0 0 320 200" width="100%" height="100%" role="img" aria-label="Схема срезанных ярлыков с пиджака и галстука">
      <rect x="10" y="10" width="300" height="180" rx="4" fill="#F8F7F4" stroke="rgba(20,20,19,0.18)" />
      <path d="M95 52 L160 40 L225 52 L245 150 L75 150 Z" fill="none" stroke="#141413" stroke-width="1.5" />
      <rect x="132" y="68" width="56" height="24" fill="none" stroke="#7A4E2D" stroke-dasharray="4 3" stroke-width="1.4" />
      <line x1="126" y1="64" x2="194" y2="96" stroke="#7A4E2D" stroke-width="1.2" />
      <text x="160" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#4A4843">ВСЕ ЯРЛЫКИ ПРОИЗВОДИТЕЛЯ СРЕЗАНЫ</text>
    </svg>
  `,
  pockets: `
    <svg viewBox="0 0 320 200" width="100%" height="100%" role="img" aria-label="Схема содержимого карманов 1 декабря 1948">
      <rect x="10" y="10" width="300" height="180" rx="4" fill="#F8F7F4" stroke="rgba(20,20,19,0.18)" />
      <rect x="34" y="38" width="110" height="58" fill="#EFECE6" stroke="#1B3A63" />
      <text x="44" y="62" font-family="IBM Plex Mono, monospace" font-size="10" fill="#1B3A63">ARMY CLUB</text>
      <text x="44" y="79" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#4A4843">внутри: Kensitas</text>
      <rect x="168" y="38" width="118" height="58" fill="#EFECE6" stroke="rgba(20,20,19,0.22)" />
      <text x="178" y="62" font-family="IBM Plex Mono, monospace" font-size="10" fill="#141413">JUICY FRUIT</text>
      <text x="178" y="79" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#4A4843">неполная пачка</text>
      <rect x="34" y="114" width="252" height="52" fill="#FFFFFF" stroke="rgba(20,20,19,0.22)" stroke-dasharray="3 3" />
      <text x="46" y="138" font-family="IBM Plex Mono, monospace" font-size="10" fill="#7A4E2D">БИЛЕТЫ: Хенли-Бич (не исп.) · Гленелг (автобус)</text>
      <text x="46" y="155" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#6C6962">Бумажник и документы: не обнаружены</text>
    </svg>
  `,
  forensics: `
    <svg viewBox="0 0 320 200" width="100%" height="100%" role="img" aria-label="Схема гипсового бюста и токсикологии">
      <rect x="10" y="10" width="300" height="180" rx="4" fill="#F8F7F4" stroke="rgba(20,20,19,0.18)" />
      <circle cx="96" cy="88" r="34" fill="#EFECE6" stroke="#1B3A63" stroke-width="1.5" />
      <path d="M56 154 C64 128, 128 128, 136 154" fill="none" stroke="#1B3A63" stroke-width="1.5" />
      <text x="156" y="66" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#141413">Гипсовый бюст 1949 г.</text>
      <text x="156" y="88" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">• Сохранил волоски ДНК</text>
      <text x="156" y="108" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4A4843">• Показан Джестин в июле</text>
      <text x="156" y="136" font-family="IBM Plex Mono, monospace" font-size="10" fill="#7A4E2D">Яд: отрицательно (1948)</text>
    </svg>
  `
};

document.addEventListener('DOMContentLoaded', () => {
  const gridEl = document.getElementById('evidence-grid');
  const filterTabs = document.querySelectorAll('[data-ev-filter]');
  const countEl = document.getElementById('evidence-count');

  const modalBackdrop = document.getElementById('ev-modal-backdrop');
  const modalClose = document.getElementById('ev-modal-close');
  const modalKicker = document.getElementById('ev-modal-kicker');
  const modalTitle = document.getElementById('ev-modal-title');
  const modalMedia = document.getElementById('ev-modal-media');
  const modalBody = document.getElementById('ev-modal-body');
  const modalSpecs = document.getElementById('ev-modal-specs');

  if (!gridEl) return;

  let currentCat = 'all';
  let lastTrigger = null;

  function renderEvidence() {
    const items =
      currentCat === 'all'
        ? EVIDENCE_ITEMS
        : EVIDENCE_ITEMS.filter((it) => it.category === currentCat);

    if (countEl) {
      countEl.textContent = `Показано предметов: ${items.length} из ${EVIDENCE_ITEMS.length}`;
    }

    gridEl.innerHTML = items
      .map((item) => {
        const mediaHtml = item.image
          ? `
            <div class="media-frame evidence-media">
              <img src="${item.image}" alt="${item.title}" loading="lazy" referrerpolicy="no-referrer"
                   onerror="this.parentElement.classList.add('is-broken')" />
              <div class="media-fallback">Архивная опись · ${item.code}</div>
            </div>
          `
          : `
            <div class="evidence-svg-box evidence-media">
              ${EVIDENCE_SVGS[item.svgKey] || ''}
            </div>
          `;

        return `
          <article class="evidence-card">
            <div class="card-meta-row tabular">
              <span>${item.code}</span>
              <span class="card-index">${item.discovered}</span>
            </div>
            ${mediaHtml}
            <h2 class="card-title">${item.title}</h2>
            <p class="card-summary">${item.summary}</p>
            <div class="card-footer-meta">
              <span>${item.categoryLabel}</span>
            </div>
            <button type="button" class="btn btn-secondary card-action" data-ev-open="${item.id}">
              <span>Изучить карточку улики</span>
              <span aria-hidden="true">→</span>
            </button>
          </article>
        `;
      })
      .join('');
  }

  function openEvidenceModal(id, triggerEl) {
    const item = EVIDENCE_ITEMS.find((it) => it.id === id);
    if (!item || !modalBackdrop) return;
    lastTrigger = triggerEl || null;

    modalKicker.textContent = `${item.code} · ${item.categoryLabel} · ${item.discovered}`;
    modalTitle.textContent = item.title;

    if (item.image) {
      modalMedia.innerHTML = `
        <div class="media-frame modal-media">
          <img src="${item.image}" alt="${item.title}" referrerpolicy="no-referrer"
               onerror="this.parentElement.classList.add('is-broken')" />
          <div class="media-fallback">${item.code}</div>
        </div>
      `;
    } else {
      modalMedia.innerHTML = `
        <div class="evidence-svg-box modal-media" style="aspect-ratio:16/9;">
          ${EVIDENCE_SVGS[item.svgKey] || ''}
        </div>
      `;
    }

    modalBody.innerHTML = item.details.map((p) => `<p>${p}</p>`).join('');
    modalSpecs.innerHTML = item.specs
      .map(
        (s) => `
          <div>
            <div class="modal-fact-label">${s.label}</div>
            <div class="modal-fact-val tabular">${s.value}</div>
          </div>
        `
      )
      .join('');

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeEvidenceModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentCat = tab.dataset.evFilter || 'all';
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      renderEvidence();
    });
  });

  gridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ev-open]');
    if (btn) {
      openEvidenceModal(btn.dataset.evOpen, btn);
    }
  });

  if (modalClose && modalBackdrop) {
    modalClose.addEventListener('click', closeEvidenceModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeEvidenceModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
        closeEvidenceModal();
      }
    });
  }

  renderEvidence();
});

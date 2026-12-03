const CIPHER_LINES = [
  {
    id: 'line-1',
    num: 'Строка 01',
    text: 'WRGOABABD',
    crossed: false,
    note:
      'Первая строка из 9 букв. Многие криптоаналитики обращают внимание на сходство начала с линией 3 (WRG... / WTB...). В некоторых интерпретациях рассматривается как акроним английских слов или сокращённая запись названия скачек / маршрута.',
    hypotheses: [
      'Сходство структуры с 3-й строкой (возможно, исправленная черновая запись)',
      'Акроним первых букв фразы на английском языке (статистически близок к поэтическим акростихам)',
      'Аббревиатура кличек скаковых лошадей (гипотеза Дерека Эбботта после 2022 г.)'
    ]
  },
  {
    id: 'line-2',
    num: 'Строка 02 (зачёркнута)',
    text: 'MLIAOI',
    crossed: true,
    note:
      'Единственная строка, перечёркнутая карандашом двумя линиями. Поразительно, что точно такая же комбинация MLIAOI повторяется в начале четвёртой строки (MLIABOAIAQC), что говорит об ошибке автора при записи или переписывании.',
    hypotheses: [
      'Черновая помарка: автор начал 4-ю строку, но ошибся на букву и зачеркнул ранний вариант',
      'Косвенное доказательство, что текст писался человеком вручную по памяти, а не копировался с шифровальной таблицы',
      'Повторение префикса MLIA указывает на устойчивый буквенный паттерн (инициалы или повторяющееся слово)'
    ]
  },
  {
    id: 'line-3',
    num: 'Строка 03',
    text: 'WTBIMPANETP',
    crossed: false,
    note:
      'Самая длинная последовательность наряду с пятой — 11 или 12 символов (прочтение нескольких букв до сих пор оспаривается из-за слабого оттиска в бумаге: буква W иногда читается как M, а I — как L).',
    hypotheses: [
      'Сочетание согласных и гласных соответствует распределению начальных букв английских слов',
      'В ряде прочтений встречается вариант MTBIMPANETP',
      'Невозможность точного разбора без оригинального экземпляра книги, утраченного в 1950-х'
    ]
  },
  {
    id: 'line-4',
    num: 'Строка 04',
    text: 'MLIABOAIAQC',
    crossed: false,
    note:
      'Продолжает и расширяет зачёркнутую вторую строку. Символ Q в конце крайне редок для случайных перестановок и в английских инициационных шифрах часто соответствует слову «Queen», «Quarter» или «Question».',
    hypotheses: [
      'Первые пять букв повторяют мотив строки 02 (MLIA...)',
      'Высокая доля гласных A, O, I — почти половина строки',
      'Если это перечень ставок, Q может обозначать ипподром или кличку фаворита'
    ]
  },
  {
    id: 'line-5',
    num: 'Строка 05',
    text: 'ITTMTSAMSTGAB',
    crossed: false,
    note:
      'Заключительная строка из 13 букв. Над ней автор провёл горизонтальную черту, словно отделяя итог от предыдущих записей — визуально напоминает подпись, сумму или отдельное завершающее сообщение.',
    hypotheses: [
      'Подчёркнута сверху — вероятно, завершающая запись списка или ключевая фраза',
      'Частота букв (48 символов во всём блоке без зачёркнутой строки) слишком мала для взлома одноразового блокнота',
      'В 1978 году Министерство обороны Австралии заключило, что объём текста недостаточен для достоверной дешифровки'
    ]
  }
];

const QUATRAINS = {
  blakiston: {
    label: 'Стихотворение LXXIV (или LI в ранних изданиях)',
    en: `The Moving Finger writes; and, having writ,\nMoves on: nor all your Piety nor Wit\nShall lure it back to cancel half a Line,\nNor all your Tears wash out a Word of it.`,
    ru: `Перст движущийся пишет — и, свершив,\nСпешит вперёд: ни благочестьем чувств,\nНи остротой ума не возвратить ни строчки,\nНи слёзы не сотрут ни одного из слов.`
  },
  final: {
    label: 'Финал сборника перед строкой «Tamám Shud»',
    en: `And when Thyself with shining Foot shall pass\nAmong the Guests Star-scatter'd on the Grass,\nAnd in thy joyous Errand reach the Spot\nWhere I made One—turn down an empty Glass!\n\nTamám Shud.`,
    ru: `Когда же ты средь звездной пелены\nПройдёшь, как свет, вдоль этой тишины,\nДойдёшь туда, где пировал и я —\nПереверни пустой стакан у дна.\n\nTamám Shud (Конец).`
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const listEl = document.getElementById('cipher-lines-list');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorNote = document.getElementById('inspector-note');
  const inspectorList = document.getElementById('inspector-hypotheses');
  const freqGrid = document.getElementById('cipher-freq-grid');
  const freqScopeLabel = document.getElementById('freq-scope-label');

  const verseBtns = document.querySelectorAll('[data-verse-key]');
  const verseLabel = document.getElementById('verse-label');
  const verseEn = document.getElementById('verse-en');
  const verseRu = document.getElementById('verse-ru');

  if (!listEl) return;

  let selectedId = CIPHER_LINES[0].id;

  function computeFrequency(text) {
    const map = {};
    for (const ch of text.replace(/[^A-Z]/g, '')) {
      map[ch] = (map[ch] || 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }

  function renderLines() {
    listEl.innerHTML = CIPHER_LINES.map((line) => {
      const active = line.id === selectedId ? ' is-active' : '';
      const crossed = line.crossed ? ' is-crossed' : '';
      return `
        <button type="button" class="cipher-line-btn${active}" data-line-id="${line.id}" aria-pressed="${line.id === selectedId}">
          <span class="cipher-code${crossed}">${line.text}</span>
          <span class="cipher-line-num tabular">${line.num}</span>
        </button>
      `;
    }).join('');
  }

  function renderInspector() {
    const line = CIPHER_LINES.find((l) => l.id === selectedId) || CIPHER_LINES[0];
    inspectorTitle.textContent = `${line.num}: ${line.text}`;
    inspectorNote.textContent = line.note;
    inspectorList.innerHTML = line.hypotheses.map((h) => `<li>${h}</li>`).join('');

    const freq = computeFrequency(line.text);
    freqScopeLabel.textContent = `Частотность символов выбранной строки (${line.text.length} букв)`;
    freqGrid.innerHTML = freq
      .map(
        ([letter, count]) => `
          <div class="freq-cell tabular">
            <span class="freq-letter">${letter}</span>
            <span class="freq-count">${count}×</span>
          </div>
        `
      )
      .join('');
  }

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-line-id]');
    if (!btn) return;
    selectedId = btn.dataset.lineId;
    renderLines();
    renderInspector();
  });

  verseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.verseKey;
      const data = QUATRAINS[key];
      if (!data) return;
      verseBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      verseLabel.textContent = data.label;
      verseEn.innerText = data.en;
      verseRu.innerText = data.ru;
    });
  });

  renderLines();
  renderInspector();
});

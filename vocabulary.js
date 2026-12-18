const vocabData = {
  A1: [
    ['Book', 'Buku'], ['Water', 'Air'], ['School', 'Sekolah'], ['Friend', 'Teman'], ['Happy', 'Senang'],
    ['House', 'Rumah'], ['Morning', 'Pagi'], ['Eat', 'Makan'], ['Write', 'Menulis'], ['Walk', 'Berjalan']
  ],
  A2: [
    ['Journey', 'Perjalanan'], ['Weather', 'Cuaca'], ['Borrow', 'Meminjam'], ['Healthy', 'Sehat'], ['Kitchen', 'Dapur'],
    ['Remember', 'Mengingat'], ['Market', 'Pasar'], ['Cheap', 'Murah'], ['Careful', 'Hati-hati'], ['Finish', 'Menyelesaikan']
  ],
  B1: [
    ['Improve', 'Meningkatkan'], ['Advice', 'Nasihat'], ['Discover', 'Menemukan'], ['Confident', 'Percaya diri'], ['Crowded', 'Ramai / padat'],
    ['Environment', 'Lingkungan'], ['Decision', 'Keputusan'], ['Patient', 'Sabar'], ['Schedule', 'Jadwal'], ['Success', 'Keberhasilan']
  ],
  B2: [
    ['Accurate', 'Akurat / tepat'], ['Challenge', 'Tantangan'], ['Essential', 'Sangat penting'], ['Maintain', 'Mempertahankan'], ['Evaluate', 'Mengevaluasi'],
    ['Significant', 'Signifikan / berarti'], ['Negotiate', 'Bernegosiasi'], ['Perspective', 'Sudut pandang'], ['Adapt', 'Beradaptasi'], ['Reliable', 'Dapat diandalkan']
  ],
  C1: [
    ['Ambiguous', 'Bermakna ganda'], ['Comprehensive', 'Menyeluruh'], ['Mitigate', 'Mengurangi dampak'], ['Inevitable', 'Tidak terelakkan'], ['Resilient', 'Tangguh'],
    ['Substantial', 'Sangat besar'], ['Scrutinize', 'Meneliti dengan cermat'], ['Pragmatic', 'Pragmatis'], ['Advocate', 'Mendukung / membela'], ['Autonomous', 'Mandiri / otonom']
  ]
};

let currentVocabLevel = 'A1';
let selectedEn = null;
let selectedId = null;
let matchedCount = 0;
let mistakes = 0;

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function initVocabulary() {
  const tabs = document.getElementById('vocabLevelTabs');
  if (!tabs) return;
  tabs.innerHTML = Object.keys(vocabData).map(level => `
    <button class="level-tab ${level === currentVocabLevel ? 'active' : ''}" data-level="${level}">
      ${level}
    </button>
  `).join('');

  tabs.querySelectorAll('.level-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentVocabLevel = btn.dataset.level;
      tabs.querySelectorAll('.level-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderVocabGame(currentVocabLevel);
    });
  });

  renderVocabGame(currentVocabLevel);
}

function renderVocabGame(level) {
  const pairs = vocabData[level];
  const container = document.getElementById('vocabContent');
  if (!container) return;

  selectedEn = null;
  selectedId = null;
  matchedCount = 0;
  mistakes = 0;

  const enList = shuffleArray(pairs.map((p, i) => ({ id: i, text: p[0] })));
  const idList = shuffleArray(pairs.map((p, i) => ({ id: i, text: p[1] })));

  container.innerHTML = `
    <div class="content-card">
      <div class="match-stats">
        <div>
          <strong>Level ${level}</strong> • Matched: <span id="matchedCounter">0</span> / ${pairs.length} • Mistakes: <span id="mistakeCounter">0</span>
        </div>
        <button class="btn btn-outline" id="vocabPlayAgainBtn">Play Again</button>
      </div>

      <div class="match-board">
        <div class="match-col">
          <h4>English Words</h4>
          ${enList.map(item => `<button class="match-item" data-side="en" data-id="${item.id}">${item.text}</button>`).join('')}
        </div>
        <div class="match-col">
          <h4>Indonesian Meanings</h4>
          ${idList.map(item => `<button class="match-item" data-side="id" data-id="${item.id}">${item.text}</button>`).join('')}
        </div>
      </div>

      <div id="vocabResultBanner"></div>
    </div>
  `;

  document.getElementById('vocabPlayAgainBtn').addEventListener('click', () => renderVocabGame(level));

  container.querySelectorAll('.match-item').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('matched')) return;

      const side = btn.dataset.side;
      if (side === 'en') {
        container.querySelectorAll('.match-item[data-side="en"]').forEach(b => b.classList.remove('selected'));
        selectedEn = btn;
        btn.classList.add('selected');
      } else {
        container.querySelectorAll('.match-item[data-side="id"]').forEach(b => b.classList.remove('selected'));
        selectedId = btn;
        btn.classList.add('selected');
      }

      if (selectedEn && selectedId) {
        const a = selectedEn;
        const b = selectedId;
        selectedEn = null;
        selectedId = null;

        if (a.dataset.id === b.dataset.id) {
          a.classList.remove('selected');
          b.classList.remove('selected');
          a.classList.add('matched');
          b.classList.add('matched');
          a.disabled = true;
          b.disabled = true;
          matchedCount++;
          document.getElementById('matchedCounter').textContent = matchedCount;

          if (matchedCount === pairs.length) {
            const score = Math.max(0, 100 - mistakes * 10);
            document.getElementById('vocabResultBanner').innerHTML = `
              <div class="score-banner">
                <div><strong>Great job!</strong> You matched all ${pairs.length} pairs with ${mistakes} mistake(s).</div>
                <div class="score-num">${score} pts</div>
              </div>
            `;
            saveActivity('Vocabulary', level, `Match Vocabulary ${level}`, score);
          }
        } else {
          mistakes++;
          document.getElementById('mistakeCounter').textContent = mistakes;
          a.classList.remove('selected');
          b.classList.remove('selected');
          a.classList.add('wrong-flash');
          b.classList.add('wrong-flash');
          setTimeout(() => {
            a.classList.remove('wrong-flash');
            b.classList.remove('wrong-flash');
          }, 450);
        }
      }
    });
  });
}

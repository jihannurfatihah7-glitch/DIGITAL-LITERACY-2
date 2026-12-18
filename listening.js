const listeningData = {
  A1: {
    label: 'A1 (Beginner)',
    title: 'Ordering Food at a Café',
    transcript: 'Good afternoon! Welcome to Sunny Café. May I take your order? Yes, please. I would like one cheese sandwich and a glass of iced tea. Would you like anything else? No, thank you. How much is it? It is five dollars. Here you go. Thank you very much. Please wait five minutes.',
    vocab: [
      { word: 'Order', meaning: 'Pesanan / memesan' },
      { word: 'Sandwich', meaning: 'Roti lapis' },
      { word: 'Anything else', meaning: 'Ada lagi yang lain' },
      { word: 'Wait', meaning: 'Menunggu' },
      { word: 'Minutes', meaning: 'Menit' }
    ],
    questions: [
      { q: 'What is the name of the café?', options: ['Happy Café', 'Sunny Café', 'Morning Café', 'Blue Café'], answer: 1 },
      { q: 'What food does the customer order?', options: ['Pizza', 'Burger', 'Cheese sandwich', 'Fried rice'], answer: 2 },
      { q: 'What drink does the customer choose?', options: ['Coffee', 'Iced tea', 'Milk', 'Orange juice'], answer: 1 },
      { q: 'How much does the order cost?', options: ['Three dollars', 'Four dollars', 'Five dollars', 'Six dollars'], answer: 2 },
      { q: 'How long should the customer wait?', options: ['Two minutes', 'Five minutes', 'Ten minutes', 'Fifteen minutes'], answer: 1 }
    ]
  },
  A2: {
    label: 'A2 (Elementary)',
    title: 'Making Plans for the Library',
    transcript: 'Hi Tom, are you free this Thursday afternoon? Yes, I finish my last class at two o’clock. Great! Would you like to go to the city library with me? We need to finish our history project. Sure, that sounds like a good idea. Should we meet at the main gate at half past two? Yes, and I will bring my laptop so we can type our notes together.',
    vocab: [
      { word: 'Free', meaning: 'Luang / tidak sibuk' },
      { word: 'Library', meaning: 'Perpustakaan' },
      { word: 'Project', meaning: 'Tugas proyek' },
      { word: 'Main gate', meaning: 'Gerbang utama' },
      { word: 'Notes', meaning: 'Catatan' }
    ],
    questions: [
      { q: 'Which day are they planning to meet?', options: ['Monday', 'Wednesday', 'Thursday', 'Friday'], answer: 2 },
      { q: 'What time does Tom finish his last class?', options: ['1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'], answer: 1 },
      { q: 'Where are they going?', options: ['To the mall', 'To the park', 'To the city library', 'To the cinema'], answer: 2 },
      { q: 'Which subject is the project for?', options: ['Math', 'History', 'Biology', 'Art'], answer: 1 },
      { q: 'What will the speaker bring?', options: ['A camera', 'A laptop', 'A bicycle', 'A dictionary'], answer: 1 }
    ]
  },
  B1: {
    label: 'B1 (Intermediate)',
    title: 'Healthy Study Habits',
    transcript: 'Many students stay up very late before an exam, thinking that extra hours will improve their grades. However, scientists explain that sleep plays a critical role in memory. When you sleep, your brain organizes what you learned during the day. Instead of cramming all night, it is much more effective to study for forty minutes, take a ten-minute break, and get at least seven hours of rest.',
    vocab: [
      { word: 'Stay up late', meaning: 'Begadang' },
      { word: 'Critical role', meaning: 'Peran penting' },
      { word: 'Organizes', meaning: 'Mengatur / merapikan' },
      { word: 'Cramming', meaning: 'Belajar sistem kebut semalam' },
      { word: 'Effective', meaning: 'Efektif / berhasil guna' }
    ],
    questions: [
      { q: 'What do many students mistakenly do before an exam?', options: ['Wake up early', 'Stay up very late', 'Skip school', 'Exercise too much'], answer: 1 },
      { q: 'What happens to your brain when you sleep?', options: ['It turns off completely', 'It organizes what you learned', 'It forgets everything', 'It stops working'], answer: 1 },
      { q: 'How long should each study session be?', options: ['10 minutes', '20 minutes', '40 minutes', '90 minutes'], answer: 2 },
      { q: 'How long should the break be?', options: ['5 minutes', '10 minutes', '30 minutes', '1 hour'], answer: 1 },
      { q: 'At least how many hours of sleep are recommended?', options: ['Four hours', 'Five hours', 'Seven hours', 'Ten hours'], answer: 2 }
    ]
  },
  B2: {
    label: 'B2 (Upper Intermediate)',
    title: 'Sustainable Fashion Choices',
    transcript: 'Fast fashion allows consumers to purchase trendy clothes at remarkably low prices. Nevertheless, this convenience carries a hidden environmental cost. Millions of tons of textile waste end up in landfills every year, and garment production consumes enormous quantities of water. To reduce this impact, eco-conscious shoppers are increasingly choosing durable fabrics, repairing worn items, and supporting second-hand markets.',
    vocab: [
      { word: 'Remarkably', meaning: 'Sangat / luar biasa' },
      { word: 'Convenience', meaning: 'Kemudahan / kepraktisan' },
      { word: 'Landfills', meaning: 'Tempat pembuangan akhir' },
      { word: 'Enormous', meaning: 'Sangat besar' },
      { word: 'Durable', meaning: 'Tahan lama / awet' }
    ],
    questions: [
      { q: 'What is the main attraction of fast fashion?', options: ['Handmade quality', 'Low prices and trendy styles', 'Long durability', 'Eco-friendly materials'], answer: 1 },
      { q: 'What environmental problem is caused by textile waste?', options: ['It fills landfills', 'It cleans rivers', 'It cools the air', 'It saves water'], answer: 0 },
      { q: 'What resource is consumed heavily during garment production?', options: ['Snow', 'Water', 'Gold', 'Sand'], answer: 1 },
      { q: 'What do eco-conscious shoppers choose to buy?', options: ['Disposable clothes', 'Durable fabrics', 'Single-use bags', 'Plastic shoes'], answer: 1 },
      { q: 'Which habit helps reduce fashion waste?', options: ['Buying more clothes weekly', 'Throwing away small tears', 'Repairing worn items', 'Ignoring labels'], answer: 2 }
    ]
  },
  C1: {
    label: 'C1 (Advanced)',
    title: 'Artificial Intelligence in Creative Fields',
    transcript: 'As generative artificial intelligence becomes increasingly sophisticated, creative industries face profound ethical and practical questions. While algorithms can synthesize music, illustrations, and prose within seconds, critics contend that true artistry stems from lived human experience and emotional intentionality. Rather than replacing human creators, many experts advocate for a collaborative paradigm in which AI functions as an instrument that augments human imagination.',
    vocab: [
      { word: 'Sophisticated', meaning: 'Canggih / rumit' },
      { word: 'Profound', meaning: 'Mendalam' },
      { word: 'Synthesize', meaning: 'Memadukan / menghasilkan' },
      { word: 'Intentionality', meaning: 'Kesengajaan / maksud sadar' },
      { word: 'Augments', meaning: 'Memperkuat / meningkatkan' }
    ],
    questions: [
      { q: 'What challenges do creative industries face due to generative AI?', options: ['Lack of computers', 'Ethical and practical questions', 'Fewer internet users', 'Lower electricity costs'], answer: 1 },
      { q: 'What can AI algorithms synthesize quickly?', options: ['Food and drinks', 'Music, illustrations, and prose', 'Cars and buildings', 'Weather patterns'], answer: 1 },
      { q: 'According to critics, where does true artistry come from?', options: ['Fast processors', 'Lived human experience', 'Random numbers', 'Big databases'], answer: 1 },
      { q: 'What kind of relationship do many experts advocate for?', options: ['Total replacement of artists', 'A collaborative paradigm', 'Banning all technology', 'Ignoring copyright'], answer: 1 },
      { q: 'What does "augments" mean in this passage?', options: ['Destroys', 'Enhances / expands', 'Hides', 'Delays'], answer: 1 }
    ]
  }
};

let currentListeningLevel = 'A1';
let speechTimer = null;
let speechElapsed = 0;
let speechDuration = 20;

function stopListeningAudio() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (speechTimer) {
    clearInterval(speechTimer);
    speechTimer = null;
  }
}

function formatSeconds(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

function initListening() {
  const tabs = document.getElementById('listeningLevelTabs');
  if (!tabs) return;
  tabs.innerHTML = Object.keys(listeningData).map(level => `
    <button class="level-tab ${level === currentListeningLevel ? 'active' : ''}" data-level="${level}">
      ${listeningData[level].label}
    </button>
  `).join('');

  tabs.querySelectorAll('.level-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      stopListeningAudio();
      currentListeningLevel = btn.dataset.level;
      tabs.querySelectorAll('.level-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderListeningContent(currentListeningLevel);
    });
  });

  renderListeningContent(currentListeningLevel);
}

function renderListeningContent(level) {
  const data = listeningData[level];
  const container = document.getElementById('listeningContent');
  if (!container) return;

  const wordCount = data.transcript.split(/\s+/).length;
  speechDuration = Math.max(12, Math.round(wordCount / 2.2));
  speechElapsed = 0;

  const vocabHtml = data.vocab.map(v => `
    <div class="vocab-chip">
      <strong>${v.word}</strong>
      <span>${v.meaning}</span>
    </div>
  `).join('');

  const questionsHtml = data.questions.map((item, idx) => `
    <div class="question-block" data-qindex="${idx}">
      <p class="question-title">${idx + 1}. ${item.q}</p>
      <div class="options-list">
        ${item.options.map((opt, optIdx) => `
          <label class="option-label" data-opt="${optIdx}">
            <input type="radio" name="listening_q_${idx}" value="${optIdx}" />
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
      <div class="feedback-text" id="listening_fb_${idx}"></div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="content-card">
      <span class="eyebrow">${data.label}</span>
      <h3>${data.title}</h3>
      <div class="audio-player">
        <div class="audio-controls">
          <button type="button" class="btn btn-primary" id="playAudioBtn">▶ Play Audio</button>
          <button type="button" class="btn btn-outline" id="pauseAudioBtn">⏸ Pause</button>
          <button type="button" class="btn btn-outline" id="stopAudioBtn">⏹ Stop</button>
          <span id="audioStatus" style="font-size:0.88rem;color:var(--muted);font-weight:600;">Ready</span>
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-bar-fill" id="audioProgressBar"></div>
        </div>
        <div class="audio-meta">
          <span id="audioCurrentTime">0:00</span>
          <span id="audioTotalTime">~${formatSeconds(speechDuration)}</span>
        </div>
      </div>

      <div id="transcriptWrapper" class="hidden">
        <h4 style="margin-top:1.1rem;font-size:0.95rem;">Audio Transcript (Unlocked)</h4>
        <div class="transcript-box">${data.transcript}</div>
      </div>
    </div>

    <div class="content-card">
      <h3>Key Vocabulary</h3>
      <div class="vocab-grid">${vocabHtml}</div>
    </div>

    <div class="content-card">
      <h3>Listening Comprehension Quiz</h3>
      <form id="listeningQuizForm">
        ${questionsHtml}
        <div class="quiz-actions">
          <button type="submit" class="btn btn-primary">Submit Answers</button>
          <button type="button" class="btn btn-outline" id="listeningRetryBtn">Try Again</button>
        </div>
      </form>
      <div id="listeningScoreBanner"></div>
    </div>
  `;

  const statusEl = document.getElementById('audioStatus');
  const progressBar = document.getElementById('audioProgressBar');
  const timeEl = document.getElementById('audioCurrentTime');

  document.getElementById('playAudioBtn').addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      statusEl.textContent = 'Browser does not support Speech Audio.';
      return;
    }

    if (window.speechSynthesis.paused && window.speechSynthesis.speaking) {
      window.speechSynthesis.resume();
      statusEl.textContent = 'Playing...';
      if (!speechTimer) {
        speechTimer = setInterval(() => {
          speechElapsed = Math.min(speechDuration, speechElapsed + 0.5);
          progressBar.style.width = `${(speechElapsed / speechDuration) * 100}%`;
          timeEl.textContent = formatSeconds(speechElapsed);
        }, 500);
      }
      return;
    }

    stopListeningAudio();
    speechElapsed = 0;
    const utterance = new SpeechSynthesisUtterance(data.transcript);
    utterance.lang = 'en-US';
    utterance.rate = level === 'A1' ? 0.85 : level === 'A2' ? 0.9 : 0.98;

    utterance.onstart = () => {
      statusEl.textContent = 'Playing...';
      speechTimer = setInterval(() => {
        speechElapsed = Math.min(speechDuration, speechElapsed + 0.5);
        progressBar.style.width = `${(speechElapsed / speechDuration) * 100}%`;
        timeEl.textContent = formatSeconds(speechElapsed);
      }, 500);
    };

    utterance.onend = () => {
      stopListeningAudio();
      progressBar.style.width = '100%';
      timeEl.textContent = formatSeconds(speechDuration);
      statusEl.textContent = 'Finished';
    };

    window.speechSynthesis.speak(utterance);
  });

  document.getElementById('pauseAudioBtn').addEventListener('click', () => {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      if (speechTimer) {
        clearInterval(speechTimer);
        speechTimer = null;
      }
      statusEl.textContent = 'Paused';
    }
  });

  document.getElementById('stopAudioBtn').addEventListener('click', () => {
    stopListeningAudio();
    speechElapsed = 0;
    progressBar.style.width = '0%';
    timeEl.textContent = '0:00';
    statusEl.textContent = 'Stopped';
  });

  document.getElementById('listeningQuizForm').addEventListener('submit', e => {
    e.preventDefault();
    let correct = 0;
    data.questions.forEach((item, idx) => {
      const selected = container.querySelector(`input[name="listening_q_${idx}"]:checked`);
      const block = container.querySelector(`.question-block[data-qindex="${idx}"]`);
      const labels = block.querySelectorAll('.option-label');
      const fb = document.getElementById(`listening_fb_${idx}`);

      labels.forEach(l => l.classList.remove('correct', 'wrong'));
      labels[item.answer].classList.add('correct');

      if (selected && Number(selected.value) === item.answer) {
        correct++;
        fb.textContent = 'Correct!';
        fb.className = 'feedback-text correct';
      } else {
        if (selected) labels[Number(selected.value)].classList.add('wrong');
        fb.textContent = `Incorrect. Correct answer: ${item.options[item.answer]}`;
        fb.className = 'feedback-text wrong';
      }
    });

    document.getElementById('transcriptWrapper').classList.remove('hidden');

    const score = Math.round((correct / data.questions.length) * 100);
    document.getElementById('listeningScoreBanner').innerHTML = `
      <div class="score-banner">
        <div>
          <strong>Your Result:</strong> ${correct} / ${data.questions.length} correct answers (Transcript unlocked!)
        </div>
        <div class="score-num">${score} pts</div>
      </div>
    `;
    saveActivity('Listening', level, data.title, score);
  });

  document.getElementById('listeningRetryBtn').addEventListener('click', () => {
    stopListeningAudio();
    renderListeningContent(level);
  });
}

const readingData = {
  A1: {
    label: 'A1 (Beginner)',
    title: 'My Morning Routine',
    text: `Hello! My name is Dini. Every weekday, I wake up at 5:30 in the morning. First, I wash my face and brush my teeth. After that, I pray and help my mother prepare breakfast. I usually eat fried rice and drink a glass of warm milk.\n\nAt 6:30, I wear my school uniform and go to school by bicycle. My school is not far from my house, so it only takes ten minutes. I arrive at school before 7:00 AM and meet my best friend, Rina. We study English, Math, and Science together.`,
    vocab: [
      { word: 'Wake up', meaning: 'Bangun tidur' },
      { word: 'Prepare', meaning: 'Menyiapkan' },
      { word: 'Uniform', meaning: 'Seragam' },
      { word: 'Arrive', meaning: 'Tiba / sampai' },
      { word: 'Together', meaning: 'Bersama-sama' }
    ],
    questions: [
      { q: 'What time does Dini wake up on weekdays?', options: ['5:00 AM', '5:30 AM', '6:30 AM', '7:00 AM'], answer: 1 },
      { q: 'What does Dini usually drink for breakfast?', options: ['Coffee', 'Orange juice', 'Warm milk', 'Tea'], answer: 2 },
      { q: 'How does Dini go to school?', options: ['By bus', 'On foot', 'By motorcycle', 'By bicycle'], answer: 3 },
      { q: 'How long does it take to reach school?', options: ['Five minutes', 'Ten minutes', 'Twenty minutes', 'Thirty minutes'], answer: 1 },
      { q: 'Who is Dini’s best friend?', options: ['Siti', 'Rina', 'Lina', 'Maya'], answer: 1 }
    ]
  },
  A2: {
    label: 'A2 (Elementary)',
    title: 'A Weekend Trip to the Beach',
    text: `Last Saturday, my family and I visited Pangandaran Beach. We left home early in the morning to avoid traffic. The weather was sunny and the sky was bright blue.\n\nWhen we arrived, my brother and I immediately played in the sand and swam near the shore. My parents sat under a big umbrella and drank fresh coconut water. In the afternoon, we took a small boat to see the clear water and colorful fish. Before going home, we bought some souvenirs and grilled fish for dinner. It was a wonderful weekend.`,
    vocab: [
      { word: 'Avoid', meaning: 'Menghindari' },
      { word: 'Immediately', meaning: 'Segera' },
      { word: 'Shore', meaning: 'Tepian pantai' },
      { word: 'Souvenirs', meaning: 'Oleh-oleh / cendera mata' },
      { word: 'Wonderful', meaning: 'Menakjubkan' }
    ],
    questions: [
      { q: 'Why did the family leave early in the morning?', options: ['To watch the sunset', 'To avoid traffic', 'To buy tickets', 'To meet friends'], answer: 1 },
      { q: 'What was the weather like?', options: ['Rainy', 'Cloudy', 'Sunny', 'Stormy'], answer: 2 },
      { q: 'What did the parents drink?', options: ['Ice tea', 'Fresh coconut water', 'Milk', 'Lemonade'], answer: 1 },
      { q: 'What did they see from the small boat?', options: ['Dolphins', 'Clear water and colorful fish', 'Big waves', 'A lighthouse'], answer: 1 },
      { q: 'What did they have for dinner?', options: ['Fried chicken', 'Noodles', 'Grilled fish', 'Soup'], answer: 2 }
    ]
  },
  B1: {
    label: 'B1 (Intermediate)',
    title: 'Benefits of Learning a Foreign Language',
    text: `In today’s globalized world, learning a foreign language offers many advantages beyond simple communication. English, in particular, is widely used in education, technology, and international business. Students who can read and understand English have access to a vast amount of online courses, scientific articles, and global communities.\n\nMoreover, research suggests that bilingual people often develop better problem-solving skills and stronger memory. Switching between two languages trains the brain to stay flexible and focused. Although mastering a new language requires consistent practice and patience, the long-term rewards make the effort completely worthwhile.`,
    vocab: [
      { word: 'Advantages', meaning: 'Keuntungan / manfaat' },
      { word: 'Vast', meaning: 'Sangat luas / banyak' },
      { word: 'Flexible', meaning: 'Lentur / mudah beradaptasi' },
      { word: 'Consistent', meaning: 'Konsisten / terus-menerus' },
      { word: 'Worthwhile', meaning: 'Layak / sepadan' }
    ],
    questions: [
      { q: 'According to the text, where is English widely used?', options: ['Only in tourism', 'Education, technology, and business', 'Only in schools', 'Only in literature'], answer: 1 },
      { q: 'What can students access if they understand English?', options: ['Free laptops', 'Online courses and scientific articles', 'Cheaper flights', 'Local TV shows'], answer: 1 },
      { q: 'What cognitive benefit do bilingual people often have?', options: ['Faster typing speed', 'Better problem-solving skills', 'Taller height', 'Better singing voice'], answer: 1 },
      { q: 'What does mastering a new language require?', options: ['Luck', 'Expensive books', 'Consistent practice and patience', 'Moving abroad'], answer: 2 },
      { q: 'What is the meaning of "worthwhile"?', options: ['Useless', 'Difficult', 'Seemingly easy', 'Worth the effort'], answer: 3 }
    ]
  },
  B2: {
    label: 'B2 (Upper Intermediate)',
    title: 'Digital Literacy in Modern Education',
    text: `As technology rapidly transforms classrooms, digital literacy has become just as essential as traditional reading and writing. It involves not only knowing how to operate devices, but also evaluating online information critically, protecting personal privacy, and communicating responsibly in digital spaces.\n\nUnfortunately, the abundance of misinformation on social media poses a serious challenge for students. Without critical thinking skills, learners may accidentally share inaccurate claims or rely on unreliable sources for academic projects. Therefore, educators play a vital role in guiding students to verify facts, cross-check references, and maintain ethical standards when using digital tools.`,
    vocab: [
      { word: 'Essential', meaning: 'Sangat penting' },
      { word: 'Evaluate', meaning: 'Mengevaluasi / menilai' },
      { word: 'Abundance', meaning: 'Kelimpahan / banyaknya' },
      { word: 'Unreliable', meaning: 'Tidak dapat diandalkan' },
      { word: 'Verify', meaning: 'Memverifikasi / memastikan' }
    ],
    questions: [
      { q: 'What does digital literacy involve besides operating devices?', options: ['Buying new gadgets', 'Critically evaluating online information', 'Playing video games', 'Avoiding the internet'], answer: 1 },
      { q: 'What serious challenge is mentioned in the second paragraph?', options: ['Slow internet speed', 'Expensive software', 'Abundance of misinformation', 'Lack of smartphones'], answer: 2 },
      { q: 'What might happen without critical thinking skills?', options: ['Students get faster grades', 'Learners rely on unreliable sources', 'Computers break down', 'Schools close early'], answer: 1 },
      { q: 'Who plays a vital role in guiding students?', options: ['Educators', 'Merchants', 'Athletes', 'Tourists'], answer: 0 },
      { q: 'Which of the following is closest in meaning to "verify"?', options: ['Ignore', 'Delete', 'Confirm the truth', 'Post quickly'], answer: 2 }
    ]
  },
  C1: {
    label: 'C1 (Advanced)',
    title: 'The Paradox of Choice in the Digital Era',
    text: `Modern consumers are routinely confronted with an unprecedented spectrum of choices, ranging from streaming entertainment to academic pathways. Intuitively, greater autonomy should elevate satisfaction; however, psychological research increasingly highlights the "paradox of choice." When presented with too many options, individuals frequently experience decision paralysis, heightened anxiety, and post-decision regret.\n\nIn the context of digital learning, this phenomenon manifests when learners hoard dozens of courses and tutorials without thoroughly engaging with any single resource. Cultivating deliberate constraints—such as committing to a structured curriculum and setting clear priorities—can mitigate cognitive overload and foster deeper mastery.`,
    vocab: [
      { word: 'Unprecedented', meaning: 'Belum pernah terjadi sebelumnya' },
      { word: 'Autonomy', meaning: 'Otonomi / kebebasan memilih' },
      { word: 'Paralysis', meaning: 'Kelumpuhan (sulit mengambil keputusan)' },
      { word: 'Hoard', meaning: 'Menimbun / mengumpulkan berlebihan' },
      { word: 'Mitigate', meaning: 'Mengurangi dampak' }
    ],
    questions: [
      { q: 'What is the core idea of the "paradox of choice"?', options: ['Fewer choices always cause anger', 'Too many options can lead to anxiety and regret', 'People prefer having no options', 'Digital tools eliminate decision-making'], answer: 1 },
      { q: 'How does this paradox manifest in digital learning?', options: ['Learners buy no books', 'Learners collect many courses without deeply studying them', 'Teachers stop assigning homework', 'Exams become easier'], answer: 1 },
      { q: 'What does "decision paralysis" refer to?', options: ['Choosing instantly', 'Inability to make a decision due to overload', 'Forgetting passwords', 'Studying too fast'], answer: 1 },
      { q: 'How can learners mitigate cognitive overload?', options: ['By opening more browser tabs', 'By cultivating deliberate constraints and priorities', 'By avoiding all online resources', 'By switching topics every hour'], answer: 1 },
      { q: 'What is the closest synonym for "mitigate"?', options: ['Worsen', 'Alleviate / reduce', 'Ignore', 'Complicate'], answer: 1 }
    ]
  }
};

let currentReadingLevel = 'A1';

function initReading() {
  const tabs = document.getElementById('readingLevelTabs');
  if (!tabs) return;
  tabs.innerHTML = Object.keys(readingData).map(level => `
    <button class="level-tab ${level === currentReadingLevel ? 'active' : ''}" data-level="${level}">
      ${readingData[level].label}
    </button>
  `).join('');

  tabs.querySelectorAll('.level-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentReadingLevel = btn.dataset.level;
      tabs.querySelectorAll('.level-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderReadingContent(currentReadingLevel);
    });
  });

  renderReadingContent(currentReadingLevel);
}

function renderReadingContent(level) {
  const data = readingData[level];
  const container = document.getElementById('readingContent');
  if (!container) return;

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
            <input type="radio" name="reading_q_${idx}" value="${optIdx}" />
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
      <div class="feedback-text" id="reading_fb_${idx}"></div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="content-card">
      <span class="eyebrow">${data.label}</span>
      <h3>${data.title}</h3>
      <p class="reading-text">${data.text}</p>
    </div>

    <div class="content-card">
      <h3>Key Vocabulary</h3>
      <div class="vocab-grid">${vocabHtml}</div>
    </div>

    <div class="content-card">
      <h3>Reading Comprehension Quiz</h3>
      <form id="readingQuizForm">
        ${questionsHtml}
        <div class="quiz-actions">
          <button type="submit" class="btn btn-primary">Submit Answers</button>
          <button type="button" class="btn btn-outline" id="readingRetryBtn">Try Again</button>
        </div>
      </form>
      <div id="readingScoreBanner"></div>
    </div>
  `;

  document.getElementById('readingQuizForm').addEventListener('submit', e => {
    e.preventDefault();
    let correct = 0;
    data.questions.forEach((item, idx) => {
      const selected = container.querySelector(`input[name="reading_q_${idx}"]:checked`);
      const block = container.querySelector(`.question-block[data-qindex="${idx}"]`);
      const labels = block.querySelectorAll('.option-label');
      const fb = document.getElementById(`reading_fb_${idx}`);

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

    const score = Math.round((correct / data.questions.length) * 100);
    document.getElementById('readingScoreBanner').innerHTML = `
      <div class="score-banner">
        <div>
          <strong>Your Result:</strong> ${correct} / ${data.questions.length} correct answers
        </div>
        <div class="score-num">${score} pts</div>
      </div>
    `;
    saveActivity('Reading', level, data.title, score);
  });

  document.getElementById('readingRetryBtn').addEventListener('click', () => {
    renderReadingContent(level);
  });
}


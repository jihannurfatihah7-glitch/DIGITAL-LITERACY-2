const STORAGE_KEY_PROFILE = 'del_student_profile';
const STORAGE_KEY_HISTORY = 'del_activity_history';

function getStudentProfile() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_PROFILE)) || { name: '', className: '' };
  } catch {
    return { name: '', className: '' };
  }
}

function saveStudentProfile(name, className) {
  const profile = { name: name.trim(), className: className.trim() };
  localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
  return profile;
}

function getActivityHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY)) || [];
  } catch {
    return [];
  }
}

function saveActivity(type, level, title, score) {
  const history = getActivityHistory();
  history.unshift({
    id: Date.now(),
    type, // 'Reading' | 'Listening' | 'Vocabulary'
    level,
    title,
    score: Math.round(score),
    date: new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  });
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  renderProgressPage();
}

function clearProgressHistory() {
  if (confirm('Clear all saved learning history?')) {
    localStorage.removeItem(STORAGE_KEY_HISTORY);
    renderProgressPage();
  }
}

function renderProgressPage() {
  const container = document.getElementById('progressContent');
  if (!container) return;

  const profile = getStudentProfile();
  const history = getActivityHistory();

  const readingCount = history.filter(h => h.type === 'Reading').length;
  const listeningCount = history.filter(h => h.type === 'Listening').length;
  const vocabCount = history.filter(h => h.type === 'Vocabulary').length;

  const scores = history.map(h => h.score);
  const highestScore = scores.length ? Math.max(...scores) : 0;
  const lowestScore = scores.length ? Math.min(...scores) : 0;

  const rowsHtml = history.length
    ? history.map(item => {
        const badgeClass =
          item.type === 'Reading' ? 'badge-reading' :
          item.type === 'Listening' ? 'badge-listening' : 'badge-vocabulary';
        return `
          <tr>
            <td>${item.date}</td>
            <td><span class="badge ${badgeClass}">${item.type}</span></td>
            <td><strong>${item.level}</strong></td>
            <td>${item.title}</td>
            <td><strong>${item.score}</strong></td>
          </tr>
        `;
      }).join('')
    : `<tr><td colspan="5" style="text-align:center;color:#64748b;padding:1.5rem;">No activities recorded yet. Start learning in Reading Corner, Listening Lab, or Match Vocabulary!</td></tr>`;

  container.innerHTML = `
    <div class="content-card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
        <div>
          <h3>${profile.name || 'Guest Student'}</h3>
          <p style="color:var(--muted);">Class: <strong>${profile.className || 'Not set'}</strong></p>
        </div>
        <button class="btn btn-danger" onclick="clearProgressHistory()">Reset History</button>
      </div>
    </div>

    <div class="dashboard-stats">
      <div class="dash-card">
        <div class="label">Reading Attempts</div>
        <div class="value">${readingCount}</div>
      </div>
      <div class="dash-card">
        <div class="label">Listening Attempts</div>
        <div class="value">${listeningCount}</div>
      </div>
      <div class="dash-card">
        <div class="label">Vocabulary Games</div>
        <div class="value">${vocabCount}</div>
      </div>
      <div class="dash-card">
        <div class="label">Highest Score</div>
        <div class="value" style="color:var(--success);">${highestScore}</div>
      </div>
      <div class="dash-card">
        <div class="label">Lowest Score</div>
        <div class="value" style="color:var(--warning);">${lowestScore}</div>
      </div>
    </div>

    <div class="content-card">
      <h3>Learning Activity History</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Module</th>
              <th>Level</th>
              <th>Activity</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

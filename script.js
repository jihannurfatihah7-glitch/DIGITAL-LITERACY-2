document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');
  const menuToggle = document.getElementById('menuToggle');
  const navContainer = document.getElementById('navLinks');

  function showPage(pageName) {
    if (pageName !== 'listening') {
      stopListeningAudio();
    }
    pages.forEach(p => p.classList.toggle('active', p.id === `page-${pageName}`));
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.page === pageName));
    navContainer.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (pageName === 'progress') renderProgressPage();
  }

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  document.querySelector('.logo').addEventListener('click', e => {
    e.preventDefault();
    showPage('home');
  });

  document.querySelectorAll('.feature-card[data-go]').forEach(card => {
    card.addEventListener('click', () => showPage(card.dataset.go));
  });

  menuToggle.addEventListener('click', () => {
    navContainer.classList.toggle('open');
  });

  // Student Profile Form
  const profile = getStudentProfile();
  const nameInput = document.getElementById('studentName');
  const classInput = document.getElementById('studentClass');
  const welcomeBadge = document.getElementById('welcomeBadge');

  if (profile.name) {
    nameInput.value = profile.name;
    classInput.value = profile.className;
    welcomeBadge.textContent = `Welcome back, ${profile.name} (${profile.className})!`;
    welcomeBadge.classList.remove('hidden');
  }

  document.getElementById('studentForm').addEventListener('submit', e => {
    e.preventDefault();
    const saved = saveStudentProfile(nameInput.value, classInput.value);
    welcomeBadge.textContent = `Profile saved! Happy learning, ${saved.name} (${saved.className}).`;
    welcomeBadge.classList.remove('hidden');
    showPage('reading');
  });

  // Initialize Modules
  initReading();
  initListening();
  initVocabulary();
  renderProgressPage();
});

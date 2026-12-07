const overlay = document.getElementById('settings-overlay');
const applyBtn = document.getElementById('apply-btn');
const langButtons = document.querySelectorAll('.lang-btn');
const themeButtons = document.querySelectorAll('.theme-btn');

let selectedLang = 'en';
let selectedTheme = 'light';

document.body.classList.add('locked');

function setActiveButton(buttons, activeBtn) {
  buttons.forEach(btn => {
    const isActive = btn === activeBtn;
    btn.classList.toggle('selected', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedLang = btn.dataset.lang;
    setActiveButton(langButtons, btn);
  });
});

themeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedTheme = btn.dataset.theme;
    setActiveButton(themeButtons, btn);
  });
});

function applySettings(lang, theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });
}

applyBtn.addEventListener('click', () => {
  applySettings(selectedLang, selectedTheme);

  setTimeout(() => {
    overlay.classList.add('hidden');
    document.body.classList.remove('locked');
    setTimeout(() => overlay.remove(), 600);
  }, 250);
});

const overlay = document.getElementById('settings-overlay');
const applyBtn = document.getElementById('apply-btn');
const langButtons = document.querySelectorAll('.lang-btn');
const themeButtons = document.querySelectorAll('.theme-btn');

let selectedLang = 'en';
let selectedTheme = 'light';

const TRANSLATIONS = {
  en: {
    text: {
      Heading: `Welcome! <p style="margin: 0% -0.15%;"></p> (＾Ｕ＾)ノ~ <p style="margin: 0% -0.15%;"></p> This is my personal webpage.`,
      Tagline: "I'll talk about myself a bit, and share some interesting facts.",
    
      WhoAmIQuestion: 'Who am i?',
      AchievementsQuestion: 'So, what have i made?<br>Click the titles to acess their contents!',

      Easykinter: "1) Easykinter",
      FaceHider: "2) FaceHider",
      ScreenRefresher: "3) Screen Refresher"

    },

    LongText: {
      WhoAmI: `
      Going by the pseudonym 'Starly', i am a solo developer that
      aims to learn new coding techniques by simply practicing them,
      and getting to try them out myself so i can feel a grip on
      how programming works in the real world, where nothing usually
      follows exactly like the things you learn in your classes.`,

      EasykinterDesc:
      `Easykinter is my biggest project yet, a python
      library which is a wrapper for python's Tkinter,
      that seamlessly reduces boilerplate and increases
      readabilidy of code for ease of use and learning.`,
      
      FaceHiderDesc:
      `FaceHider is a quick project made with no serious
      intent except to act as a quick ease-of-use tool to
      hide your face in case you need privacy when using
      your webcam, or to prevent revealing your face to others.`,
      
      ScreenRefresherDesc:
      `ScreenRefresher is a python desktop tool that is
      made to fix monitor burn-in, coming with multiple
      configurations for all necessities. This tool was
      originally made to prove how easy it is to use Easkinter.`
    }
  },
  
  ptbr: {
    text: {
      Heading: 'Bem vindo(a)! <p style="margin: 0% -0.15%;"></p> (＾Ｕ＾)ノ~ <p style="margin: 0% -0.15%;"></p> Essa é a minha página pessoal.',
      Tagline: 'Eu vou falar um pouco sorbre mim mesmo, e vou compartilhar alguns fatos interessantes.',

      WhoAmIQuestion: 'Quem sou eu?',
      AchievementsQuestion: "Então, o que eu criei?<br>Clique nos títulos para acessar os conteúdos!",

      Easykinter: "1) Easykinter",
      FaceHider: "2) FaceHider",
      ScreenRefresher: "3) Screen Refresher"
    },

    LongText: {
      WhoAmI: `
      Usando o pseudônimo 'Starly', eu sou um desenvolvedor solo que<br>
      procura aprender novas técnicas de programar ao praticá-las<br>
      diretamente, e experienciando-as de uma forma que eu possa entender<br>
      como que a programação funciona de verdade, porque nada que você vê<br>
      segue as coisas que você aprende na sala de aula.<br>
      `,

      EasykinterDesc:
      `Easykinter é meu maior projeto até agora, uma<br>
      biblioteca e python que é um wrapper de Tkinter<br>
      que reduz o boilerplate perfeitamente e aumenta<br>
      a legibilidade do código para aprender e facilitar.`,
      
      FaceHiderDesc:
      `FaceHider é um projeto rápidamente feito sem intenção<br>
      de levar a sério, mas para ser uma ferramenta de uso fácil<br>
      para esconder seu rosto caso você precise de privacidade<br>
      ao usar sua câmera, ou para não revelar seu rosto para os outros.`,
      
      ScreenRefresherDesc:
      `ScreenRefresher é uma ferramenta feita com python que é<br>
      feita para consertar o problema de burn-in, tendo várias<br>
      configurações para todas necessidades. Essa ferramenta foi<br>
      originalmente feita para provar o quão fácil é usar o Easykinter.`
    }
  }
};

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

function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = dict.text?.[el.dataset.i18n];
    if (value != null) el.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-long]').forEach(el => {
    const value = dict.LongText?.[el.dataset.i18nLong];
    if (value != null) el.innerHTML = value;
  });
}

function applySettings(lang, theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.lang = lang;
  applyTranslations(lang);
}

applyBtn.addEventListener('click', () => {
  applySettings(selectedLang, selectedTheme);

  setTimeout(() => {
    overlay.classList.add('hidden');
    document.body.classList.remove('locked');
    setTimeout(() => overlay.remove(), 600);
  }, 250);
});

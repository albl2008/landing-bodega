const menu = document.querySelector('#menu');
document.querySelector('.open-menu').addEventListener('click', () => menu.showModal());
document.querySelector('.quick-lang').addEventListener('click', event => {
  const language = event.target.closest('[data-lang]');
  if (language) switchLanguage(language.dataset.lang);
});
menu.addEventListener('click', event => {
  const language = event.target.closest('[data-lang]');
  if (language) switchLanguage(language.dataset.lang);
  if (language || event.target.closest('a')) menu.close();
});

function gallery(items, controls, ...groups) {
  let current = 0;
  const output = controls.querySelector('output');
  const number = value => String(value).padStart(2, '0');
  function show(index) {
    current = (index + items.length) % items.length;
    items.forEach((item, i) => item.hidden = i !== current);
    groups.forEach(group => group.forEach((el, i) => el.hidden = i !== current));
    output.textContent = number(current + 1) + ' / ' + number(items.length);
  }
  controls.querySelectorAll('button:not(.pause)').forEach((button, i) => {
    button.dataset.label = i ? 'next' : 'prev';
    button.addEventListener('click', () => show(current + (i ? 1 : -1)));
  });
  show(0);
  return () => show(current + 1);
}

const hero = document.querySelector('.hero');
if (hero) {
  const advance = gallery(hero.querySelectorAll('.landscape img'),
    hero.querySelector('.gallery-controls'), hero.querySelectorAll('.discover'),
    hero.querySelectorAll('h1 > span'));
  const pause = hero.querySelector('.pause');
  const output = hero.querySelector('output');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pause.hidden = false;
    output.setAttribute('aria-live', 'off');
    const timer = setInterval(advance, 3000);
    function stop() {
      clearInterval(timer);
      output.setAttribute('aria-live', 'polite');
      pause.hidden = true;
    }
    // Freeze the destination on press, but keep the controls in place until click.
    hero.addEventListener('pointerdown', () => clearInterval(timer), { once: true });
    hero.addEventListener('click', stop, { once: true });
    hero.addEventListener('focusin', event => {
      if (event.target.matches('.discover')) stop();
    });
  }
}

const estates = document.querySelector('.fincas-grid');
if (estates) {
  const controls = document.createElement('div');
  controls.className = 'gallery-controls';
  controls.innerHTML = '<button type="button">←</button><output></output><button type="button">→</button>';
  estates.after(controls);
  gallery(estates.querySelectorAll('.finca-card'), controls);
}

const experiences = document.querySelector('.tourism-experiences .experience-grid');
if (experiences && experiences.children.length > 1) {
  const cards = Array.from(experiences.children);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  // Rotate the first spot even if the shuffle picked the previous lead again.
  const firstKey = () => cards[0].querySelector('h3').dataset.i18n;
  try {
    if (localStorage.getItem('tourism.firstExperience') === firstKey()) {
      const other = 1 + Math.floor(Math.random() * (cards.length - 1));
      [cards[0], cards[other]] = [cards[other], cards[0]];
    }
    localStorage.setItem('tourism.firstExperience', firstKey());
  } catch {
    // Shuffling still works when browser storage is blocked.
  }
  experiences.append(...cards);
}

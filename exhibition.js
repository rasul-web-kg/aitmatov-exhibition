const root = document.documentElement;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const sceneNames = ['dawn', 'twilight', 'steppe'];
const paletteDuration = 2450;
const paletteEase = 'cubic-bezier(.42,0,.32,1)';
const sceneButtons = [...document.querySelectorAll('[data-scene-index]')];
const dialog = document.querySelector('#catalog-dialog');
const dialogContent = document.querySelector('#dialog-content');
const palettes = [
  'radial-gradient(circle at 74% 22%,#ba5959,#54243f 50%,#27151f)',
  'linear-gradient(148deg,#355d85,#342b54 56%,#18182d)',
  'radial-gradient(ellipse at 30% 15%,#a25e36,#713c38 45%,#23141f)',
  'linear-gradient(29deg,#1b1325,#593f70 67%,#8c6687)',
  'radial-gradient(ellipse at 65% 24%,#aa6c49,#59353f 55%,#221823)',
  'linear-gradient(160deg,#654364,#802e4c 50%,#251827)'
];

let scene = 0;
let paletteTransition;
try {
  const savedScene = Number(localStorage.getItem('aitmatov-scene'));
  if (Number.isInteger(savedScene) && sceneNames[savedScene]) scene = savedScene;
} catch {}
let selectedScene = scene;

function setScene(index, transition = true) {
  scene = index;
  root.dataset.scene = index;
  const label = document.querySelector('#scene-name');
  label.textContent = locale.get(sceneNames[index]);
  sceneButtons.forEach((button, position) => {
    button.setAttribute('aria-pressed', String(position === index));
  });
  if (transition) feedback.animate(label, {opacity:.25,y:5}, {opacity:1,y:0,duration:.42,ease:'sine.out',clearProps:'opacity,transform'});
}

function chooseScene(index, button) {
  if (index === selectedScene) {
    feedback.cue();
    return;
  }
  selectedScene = index;
  const bounds = button.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const feather = Math.min(360, Math.max(140, Math.round(radius * .24)));
  const start = 'circle(0px at ' + x + 'px ' + y + 'px)';
  const end = 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)';

  if (!motion.matches && document.startViewTransition) {
    paletteTransition?.skipTransition();
    root.classList.add('palette-rippling');
    root.style.setProperty('--palette-x', x + 'px');
    root.style.setProperty('--palette-y', y + 'px');
    root.style.setProperty('--palette-feather', feather + 'px');
    const transition = document.startViewTransition(() => setScene(index, false));
    paletteTransition = transition;
    transition.ready.then(() => {
      root.animate({'--palette-radius':[-feather + 'px',radius + 'px'], opacity:[.2,1], visibility:['visible','visible']}, {
        duration:paletteDuration, easing:paletteEase, fill:'both', pseudoElement:'::view-transition-new(root)'
      });
    }).catch(() => {});
    const cleanup = () => {
      if (paletteTransition !== transition) return;
      paletteTransition = null;
      root.classList.remove('palette-rippling');
      root.style.removeProperty('--palette-x');
      root.style.removeProperty('--palette-y');
      root.style.removeProperty('--palette-feather');
    };
    transition.finished.then(cleanup, cleanup);
  } else {
    setScene(index);
    if (!motion.matches) {
      const ripple = makeElement('span', 'palette-wash');
      ripple.setAttribute('aria-hidden','true');
      document.body.append(ripple);
      ripple.animate([{clipPath:start,opacity:0},{clipPath:end,opacity:.17,offset:.62},{clipPath:end,opacity:0}], {
        duration:paletteDuration,easing:paletteEase
      }).finished.then(() => ripple.remove());
    }
  }
  feedback.cue('scene');
  try { localStorage.setItem('aitmatov-scene', String(index)); } catch {}
}

setScene(scene, false);
document.addEventListener('languagechange', () => setScene(scene, false));
motion.addEventListener('change', () => {
  if (motion.matches) paletteTransition?.skipTransition();
});
sceneButtons.forEach((button, index) => button.addEventListener('click', () => chooseScene(index, button)));
document.querySelector('.scene-toggle').addEventListener('click', (event) => chooseScene((selectedScene + 1) % sceneNames.length, event.currentTarget));

const hero = document.querySelector('.hero');
const portrait = document.querySelector('.portrait');
function resetPortrait() {
  portrait.style.removeProperty('--rx');
  portrait.style.removeProperty('--ry');
}
hero.addEventListener('pointermove', (event) => {
  if (motion.matches || event.pointerType !== 'mouse') return;
  const bounds = hero.getBoundingClientRect();
  portrait.style.setProperty('--rx', (0.5 - (event.clientY - bounds.top) / bounds.height) * 13 + 'deg');
  portrait.style.setProperty('--ry', ((event.clientX - bounds.left) / bounds.width - 0.5) * 16 + 'deg');
});
hero.addEventListener('pointerleave', resetPortrait);
motion.addEventListener('change', resetPortrait);

if ('IntersectionObserver' in window) {
  root.classList.add('motion-ready');
  const reveal = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, {threshold:0.14});
  document.querySelectorAll('.reveal').forEach((element) => reveal.observe(element));
}

function makeElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function makeImage(path, alt) {
  const image = makeElement('img');
  image.src = 'images/' + path + (path.startsWith('catalog/') ? '.jpg' : '.png');
  image.alt = alt;
  image.draggable = false;
  image.loading = 'lazy';
  return image;
}

function makeSourceLink(category, title, type, className) {
  const [url,phrase] = catalogDestination(category, title, type);
  const link = makeElement('a', className);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  updateSourceLink(link,title,phrase);
  return link;
}

function updateSourceLink(link,title,phrase) {
  const label = locale.get(phrase);
  link.textContent = label + ' ↗';
  link.setAttribute('aria-label', locale.catalog(title) + ' — ' + label + ', ' + locale.get('newTab'));
}

function showDialog(title, contents) {
  const heading = makeElement('h2', '', title);
  heading.id = 'dialog-title';
  dialogContent.replaceChildren(heading, ...contents);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  feedback.animate(dialogContent, {opacity:0,y:14}, {opacity:1,y:0,duration:.32,ease:'power2.out',clearProps:'opacity,transform'});
  feedback.cue('open');
}

dialog.addEventListener('close', () => feedback.cue('close'));
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const category = gallery.dataset.gallery;
  const entries = exhibitionCatalog[category];
  const track = gallery.querySelector('.track');
  const counter = gallery.querySelector('.counter');
  const note = gallery.querySelector('.gallery-note');
  let active = 2;
  let pointer = null;
  let skipClick = false;
  let dragged = false;

  const cards = entries.map(([title, type], index) => {
    const card = makeElement('div', 'card');
    card.style.setProperty('--cover', palettes[index % palettes.length]);
    const face = makeElement('button', 'card-face');
    face.type = 'button';
    face.append(makeElement('span', 'card-type', type), makeElement('span', 'card-title', title));
    card.append(face, makeSourceLink(category, title, type, 'card-open'));
    card.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      if (skipClick) return;
      if (index !== active) {
        const focusWasOnCard = document.activeElement === face;
        select(index, true);
        if (focusWasOnCard) cards[active].firstElementChild.focus({preventScroll:true});
      } else openDetails(index);
    });
    return card;
  });

  function openDetails(index) {
    const entry = entries[index];
    const [title,type,image] = entry;
    const details = makeElement('div','work-detail');
    const copy = makeElement('div','work-detail-copy');
    copy.append(
      makeElement('p','eyebrow',locale.catalog(type)),
      makeElement('p','work-description',locale.note(category,entry)),
      makeSourceLink(category,title,type,'dialog-source')
    );
    details.append(makeImage(image, locale.get('illustration')),copy);
    showDialog(locale.catalog(title),[details]);
  }

  function select(index, animate = false) {
    const previous = active;
    active = (index % entries.length + entries.length) % entries.length;
    cards.forEach((card, position) => {
      const half = Math.floor(cards.length / 2);
      const offset = (position - active + half + cards.length) % cards.length - half;
      const distance = Math.abs(offset);
      card.dataset.position = offset;
      card.style.setProperty('--offset', offset);
      card.style.setProperty('--distance', distance);
      card.style.setProperty('--turn', -Math.sign(offset) * Math.min(distance * 23, 43) + 'deg');
      card.style.setProperty('--visibility', distance > 2 ? 0 : 1 - distance * .18);
      card.style.zIndex = 5 - distance;
      card.classList.toggle('is-far', distance > 2);
      const [face, source] = card.children;
      if (distance <= 3 && !face.querySelector('img')) face.prepend(makeImage(entries[position][2],''));
      face.tabIndex = distance === 0 ? 0 : -1;
      source.tabIndex = distance === 0 ? 0 : -1;
      card.setAttribute('aria-hidden', String(distance > 2));
      face.setAttribute('aria-label', locale.catalog(entries[position][0]) + ' — ' + locale.get(distance === 0 ? 'details' : 'select'));
    });
    counter.textContent = String(active + 1).padStart(2,'0') + ' / ' + entries.length;
    note.textContent = locale.note(category, entries[active]);
    if (animate && previous !== active) {
      feedback.animate(counter, {opacity:.4,y:5}, {opacity:1,y:0,duration:.3,ease:'power2.out',clearProps:'opacity,transform'});
      feedback.animate(note, {opacity:.35,y:5}, {opacity:1,y:0,duration:.36,ease:'power2.out',clearProps:'opacity,transform'});
      feedback.cue(category === 'books' ? 'book' : 'film');
    }
  }

  function localizeCards() {
    cards.forEach((card,index) => {
      const [title,type] = entries[index];
      card.querySelector('.card-title').textContent = locale.catalog(title);
      card.querySelector('.card-type').textContent = locale.catalog(type);
      updateSourceLink(card.lastElementChild,title,catalogDestination(category,title,type)[1]);
    });
    select(active);
  }

  track.append(...cards);
  localizeCards();
  document.addEventListener('languagechange',localizeCards);
  gallery.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => select(active + Number(button.dataset.step), true));
  });
  gallery.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const focusWasOnCard = track.contains(document.activeElement);
    select(active + (event.key === 'ArrowLeft' ? -1 : 1), true);
    if (focusWasOnCard) cards[active].firstElementChild.focus({preventScroll:true});
  });

  track.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    skipClick = false;
    dragged = false;
    pointer = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  track.addEventListener('pointermove', (event) => {
    if (pointer?.id !== event.pointerId) return;
    const delta = event.clientX - pointer.x;
    if (!dragged && (Math.abs(delta) < 9 || Math.abs(delta) < Math.abs(event.clientY - pointer.y))) return;
    if (!dragged) {
      dragged = true;
      track.setPointerCapture(event.pointerId);
      track.classList.add('dragging');
    }
    track.style.setProperty('--drag', delta * .8 + 'px');
  });
  function endPointer(event) {
    if (pointer?.id !== event.pointerId) return;
    const delta = event.clientX - pointer.x;
    if (dragged) {
      skipClick = true;
      setTimeout(() => { skipClick = false; }, 0);
      track.classList.remove('dragging');
      track.style.removeProperty('--drag');
      if (event.type === 'pointerup' && Math.abs(delta) > 38) select(active + (delta > 0 ? -1 : 1), true);
    }
    pointer = null;
  }
  track.addEventListener('pointerup', endPointer);
  track.addEventListener('pointercancel', endPointer);
  track.addEventListener('pointerleave', (event) => {
    if (!dragged) endPointer(event);
  });

  const indexButton = gallery.querySelector('.index-button');
  indexButton.addEventListener('click', () => {
    const list = makeElement('ul', 'catalog-list');
    entries.forEach(([title,type], index) => {
      const listItem = makeElement('li');
      const link = makeElement('button');
      link.type = 'button';
      link.append(makeElement('span', '', locale.catalog(title)), makeElement('small', '', locale.catalog(type)));
      link.addEventListener('click', () => {
        select(index);
        dialog.close();
        cards[index].firstElementChild.focus({preventScroll:true});
      });
      listItem.append(link);
      list.append(listItem);
    });
    showDialog(locale.get(category === 'books' ? 'allBooks' : 'allFilms'), [list]);
  });
});

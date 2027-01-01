/**
 * 개인공간(추모 페이지). 담당: Claude. 계약은 docs/MEMORIAL_FLOW.md 참고.
 * 제공된 root 안에만 화면을 만들고, 정원의 DOM과 상태는 건드리지 않는다.
 */
import { formatCopy } from './content.mjs';
import { readNotes, writeNotes } from './memory.mjs';
import { MEMORIAL_COPY as T, SAMPLE_PET } from './memorial-content.mjs';

const MAX_LETTERS = 100, MAX_LENGTH = 300, SHOW_REMAINING = 60;

const ISLAND = `<svg viewBox="0 0 72 40" aria-hidden="true" focusable="false">
<path d="M4 21C8 33 24 38 37 38C52 38 65 32 68 21Z" fill="#3b4a58"/>
<ellipse cx="36" cy="20" rx="32" ry="10" fill="#6f8a6a"/>
<circle cx="51" cy="8" r="9" fill="#f6cf8a" opacity=".22"/>
<path d="M51 21V9" stroke="#5e5443" stroke-width="1.6"/><path d="M48 5h6l-1 6h-4Z" fill="#ffdc95"/>
<ellipse cx="29" cy="22" rx="12" ry="4" fill="#d9c7a4"/>
<path d="M19 20c0-6 6-8 11-7c6 0 9 4 9 7c-1 3-19 3-20 0Z" fill="#e2a55f"/>
<path d="M17 16l1-6l3 3h3l3-3l1 6c0 6-11 6-11 0Z" fill="#edb974"/></svg>`;

/** 펼친 사진첩. 사진 두 장은 아이의 실제 사진 목록에서 온다. */
const ALBUM = `<svg viewBox="0 0 200 112" aria-hidden="true" focusable="false">
<ellipse cx="100" cy="98" rx="96" ry="12" fill="#0a1410" opacity=".38"/>
<path d="M8 96L30 24Q66 14 100 30Q134 14 170 24L192 96Q146 84 100 104Q54 84 8 96Z" fill="#6f4630"/>
<path d="M14 89L34 20Q68 11 100 26L100 98Q56 79 14 89Z" fill="#f3e3c4"/>
<path d="M186 89L166 20Q132 11 100 26L100 98Q144 79 186 89Z" fill="#e9d5b1"/>
<path d="M100 26V98" stroke="#a98a64" stroke-width="2"/></svg>`;

const MAILBOX = `<svg viewBox="0 0 120 190" aria-hidden="true" focusable="false">
<defs><linearGradient id="memorial-wood" x2="1"><stop stop-color="#a8703f"/><stop offset=".55" stop-color="#86552f"/><stop offset="1" stop-color="#533420"/></linearGradient>
<linearGradient id="memorial-roof" x2="1" y2="1"><stop stop-color="#7d5a48"/><stop offset="1" stop-color="#3d2a26"/></linearGradient></defs>
<ellipse cx="60" cy="178" rx="44" ry="9" fill="#0a1410" opacity=".5"/>
<path d="M52 92h17v84q-8 5-17 0Z" fill="url(#memorial-wood)"/>
<path d="M18 46h84v52q-42 8-84 0Z" fill="url(#memorial-wood)"/>
<path d="M18 62h84M18 79h84" stroke="#4b2e1b" stroke-width="1.6" opacity=".5"/>
<path d="M60 10L112 48Q106 54 100 51L60 24L20 51Q14 54 8 48Z" fill="url(#memorial-roof)"/>
<path d="M60 24L20 51H100Z" fill="#8d5c34"/>
<g class="memorial-envelope"><path d="M38 44h44v26H38Z" fill="#fbf0da"/><path d="M38 44l22 15l22-15" fill="none" stroke="#c9ae83" stroke-width="2"/></g>
<path d="M32 66h56v8H32Z" fill="#2c1a10"/><path d="M28 74h64v22q-32 6-64 0Z" fill="url(#memorial-wood)"/>
<path d="M60 90c-9-6-9-13-4.5-13c2.5 0 4.5 2.5 4.5 4c0-1.5 2-4 4.5-4c4.5 0 4.5 7-4.5 13Z" fill="#f3d39b"/>
<path d="M36 176q-4-14-12-18M42 177q0-12-3-20M78 177q0-13 5-20M86 176q5-12 11-15" stroke="#5f7a45" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

const ENTER_MS = 650;

/** 별 위치는 고정값. 매번 같은 하늘을 보여 준다. */
const STARS = [[4,18,2],[9,52,1],[13,31,1],[18,74,2],[23,12,1],[29,44,1],[34,8,2],[41,26,1],[47,61,1],[52,14,2],[58,38,1],[63,9,1],[68,54,2],[73,22,1],[79,40,1],[84,11,2],[88,66,1],[93,29,1],[97,48,2]];

export function initMemorial({
  root, storage, onClose, pet: initialPet = SAMPLE_PET, document = root.ownerDocument,
  createId = () => crypto.randomUUID(), now = () => new Date().toISOString(),
}) {
  let pet = initialPet, notes = [], readable = true, opened = false, removed = null, photoIndex = 0, view = 'yard', entering = 0, lastSpot = 'story';

  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === undefined || value === false) continue;
      if (key === 'text') node.textContent = value;
      else if (key === 'hidden') node.hidden = value;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? '' : String(value));
    }
    node.append(...children.filter(Boolean));
    return node;
  };
  const say = key => formatCopy(T[key], { name: pet.name });
  const formatDate = iso => new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });

  const ui = {};

  function setStatus(message, undo = false) {
    ui.status.textContent = message;
    ui.undo.hidden = !undo;
  }

  function updateRemaining() {
    const left = MAX_LENGTH - ui.input.value.length;
    ui.remaining.textContent = left <= SHOW_REMAINING ? formatCopy(T.letterRemaining, { count: left }) : '';
  }

  function renderLetters() {
    ui.letterSpot.classList.toggle('memorial-has-letter', notes.length > 0);
    ui.empty.hidden = notes.length > 0;
    ui.list.replaceChildren(...notes.map(note => el('li', { class: 'memorial-letter' },
      el('time', { datetime: note.date, text: formatDate(note.date) }),
      el('p', { text: note.text }),
      el('button', {
        type: 'button', class: 'memorial-text-button', text: T.remove,
        'aria-label': formatCopy(T.removeLabel, { date: formatDate(note.date) }),
        onclick: () => removeLetter(note),
      }),
    )));
  }

  /** 다른 탭이나 정원 패널에서 바뀐 기록을 덮어쓰지 않도록 쓰기 직전에 다시 읽는다. */
  function commit(change) {
    const current = readNotes(storage);
    if (!current.ok) return false;
    const next = change(current.notes);
    if (!writeNotes(storage, next)) return false;
    notes = next;
    renderLetters();
    return true;
  }

  function saveLetter(event) {
    event.preventDefault();
    const text = ui.input.value.trim().slice(0, MAX_LENGTH);
    if (!text) return setStatus(T.emptyInput);
    const current = readNotes(storage);
    if (current.ok && current.notes.length >= MAX_LETTERS) return setStatus(T.limitReached);
    if (!commit(list => [{ id: createId(), text, date: now() }, ...list])) return setStatus(T.saveFailed);
    removed = null;
    ui.input.value = '';
    updateRemaining();
    setStatus(T.saved);
  }

  function removeLetter(note) {
    let index = -1;
    const done = commit(list => {
      index = list.findIndex(item => item.id === note.id);
      return list.filter(item => item.id !== note.id);
    });
    if (!done) return setStatus(T.removeFailed);
    removed = { note, index: Math.max(index, 0) };
    setStatus(T.removed, true);
    ui.undo.focus();
  }

  function restoreLetter() {
    if (!removed) return;
    const { note, index } = removed;
    const done = commit(list => list.some(item => item.id === note.id) || list.length >= MAX_LETTERS
      ? list : [...list.slice(0, index), note, ...list.slice(index)]);
    if (!done) return setStatus(T.restoreFailed, true);
    removed = null;
    setStatus(T.restored);
    ui.input.focus();
  }

  function showPhoto(index) {
    const photos = pet.photos ?? [];
    photoIndex = (index + photos.length) % photos.length;
    const photo = photos[photoIndex];
    ui.viewerImage.setAttribute('src', photo.src);
    ui.viewerImage.setAttribute('alt', photo.alt ?? '');
    ui.viewerCaption.textContent = photo.caption ?? '';
    ui.viewerCount.textContent = formatCopy(T.photoCount, { total: photos.length, index: photoIndex + 1 });
  }

  function openPhoto(index) {
    showPhoto(index);
    ui.viewer.showModal();
  }

  const photoButton = (photo, index, className) => el('button', {
    type: 'button', class: className, onclick: () => openPhoto(index),
    'aria-label': formatCopy(T.photoOpen, { caption: photo.caption || photo.alt || '' }),
  }, el('img', { src: photo.src, alt: '', width: photo.width, height: photo.height, loading: index ? 'lazy' : undefined }));

  /** href="#..." 대신 버튼을 써서 정원 페이지의 주소를 바꾸지 않는다. */
  const jump = (label, target) => el('button', {
    type: 'button', text: label,
    onclick: () => {
      ui[target].scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' });
      ui[target].focus({ preventScroll: true });
    },
  });
  const isCalm = () => document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true;

  function heading(key, target) {
    ui[target] = el('h2', { tabindex: '-1', text: say(key) });
    return ui[target];
  }

  /** 첫 화면: 아이가 쉬는 작은 정원. 링크 목록 대신 정원 안의 물건이 이야기로 들어가는 문이다. */
  function buildYard() {
    const photos = pet.photos ?? [];
    const art = (node, markup) => { node.insertAdjacentHTML('beforeend', markup); return node; };
    const spot = (key, label, target, ...children) => {
      const button = el('button', { type: 'button', class: `memorial-spot memorial-spot-${key}`, onclick: () => enter(key, target) },
        ...children, el('span', { class: 'memorial-spot-name', text: say(label) }));
      ui[`${key}Spot`] = button;
      return button;
    };
    const album = art(el('span', { class: 'memorial-album' }), ALBUM);
    album.append(...photos.slice(0, 2).map(photo => el('img', { src: photo.src, alt: '' })));
    ui.yardTitle = el('h1', { id: 'memorial-yard-title', tabindex: '-1', text: say('yardTitle') });
    ui.scene = el('div', { class: 'memorial-scene' },
      el('img', { class: 'memorial-ground', src: 'memorial/garden.webp', alt: '', width: 1536, height: 1024 }),
      el('i', { class: 'memorial-glow memorial-glow-window', 'aria-hidden': 'true' }),
      el('i', { class: 'memorial-glow memorial-glow-lamp', 'aria-hidden': 'true' }),
      el('i', { class: 'memorial-glow memorial-glow-star', 'aria-hidden': 'true' }),
      spot('story', 'spotStory', null, pet.figure && el('img', { class: 'memorial-figure', src: pet.figure.src, alt: '' })),
      spot('photo', 'spotPhotos', 'photos', album),
      spot('letter', 'spotLetters', 'letters', art(el('span', { class: 'memorial-mailbox' }), MAILBOX)));
    ui.yard = el('section', { class: 'memorial-yard', 'aria-labelledby': 'memorial-yard-title' },
      el('header', { class: 'memorial-yard-bar' },
        onClose && el('button', { type: 'button', class: 'memorial-exit', text: T.yardExit, onclick: close }),
        el('div', {}, ui.yardTitle, el('p', { text: T.yardHint }))),
      ui.scene);
    return ui.yard;
  }

  function show(next) {
    view = next;
    ui.yard.hidden = next !== 'yard';
    ui.story.hidden = next !== 'story';
    root.setAttribute('aria-labelledby', next === 'yard' ? 'memorial-yard-title' : 'memorial-title');
    root.scrollTop = 0;
  }

  function enter(key, target) {
    if (entering || view !== 'yard') return;
    lastSpot = key;
    const arrive = () => {
      entering = 0;
      ui.yard.classList.remove('memorial-entering');
      if (!opened) return;
      show('story');
      if (target) ui[target].scrollIntoView({ block: 'start' });
      (target ? ui[target] : ui.title).focus({ preventScroll: true });
    };
    if (isCalm()) return arrive();
    ui.scene.style.transformOrigin = { story: '23% 58%', photo: '41% 71%', letter: '50% 58%' }[key];
    ui.yard.classList.add('memorial-entering');
    entering = setTimeout(arrive, ENTER_MS);
  }

  function backToYard() {
    if (ui.viewer.open) ui.viewer.close();
    show('yard');
    ui[`${lastSpot}Spot`].focus({ preventScroll: true });
  }

  function build() {
    const photos = pet.photos ?? [], about = pet.about ?? [];
    const sky = el('div', { class: 'memorial-sky', 'aria-hidden': 'true' },
      ...STARS.map(([x, y, size]) => el('i', { style: `left:${x}%;top:${y}%;width:${size}px;height:${size}px` })));

    const island = el('span', { class: 'memorial-island' });
    island.insertAdjacentHTML('beforeend', ISLAND); // 고정된 장식 그림. 사용자 입력은 들어가지 않는다.
    ui.back = el('button', { type: 'button', class: 'memorial-back', onclick: backToYard }, island, el('span', { text: T.back }));

    ui.title = el('h1', { id: 'memorial-title', tabindex: '-1', text: say('title') });
    const cover = photos[0] && el('figure', { class: 'memorial-cover' },
      photoButton(photos[0], 0, 'memorial-photo'), el('figcaption', { text: photos[0].caption ?? '' }));

    const aboutSection = about.length > 0 && el('section', { class: 'memorial-about' },
      heading('aboutHeading', 'about'),
      el('dl', {}, ...about.map(item => el('div', {}, el('dt', { text: item.label }), el('dd', { text: item.text })))));

    const more = photos.slice(1);
    const photoSection = el('section', { class: 'memorial-photos' },
      heading('photosHeading', 'photos'),
      photos.length === 0 && el('p', { class: 'memorial-quiet', text: T.noPhotos }),
      more.length > 0 && el('ul', {}, ...more.map((photo, index) => el('li', {},
        photoButton(photo, index + 1, 'memorial-photo'), el('p', { text: photo.caption ?? '' })))));

    ui.input = el('textarea', { id: 'memorial-letter-input', rows: 5, maxlength: MAX_LENGTH, placeholder: T.letterPlaceholder, oninput: updateRemaining, 'aria-describedby': 'memorial-storage-hint' });
    ui.remaining = el('p', { class: 'memorial-remaining' });
    ui.status = el('p', { role: 'status' });
    ui.undo = el('button', { type: 'button', class: 'memorial-text-button', text: T.undo, hidden: true, onclick: restoreLetter });
    ui.form = el('form', { class: 'memorial-paper', onsubmit: saveLetter },
      el('label', { for: 'memorial-letter-input', text: T.letterLabel }), ui.input,
      el('div', { class: 'memorial-paper-foot' },
        el('p', { id: 'memorial-storage-hint', text: T.storageHint }),
        el('button', { type: 'submit', class: 'memorial-save', text: T.letterSave })),
      ui.remaining);
    ui.empty = el('p', { class: 'memorial-quiet', text: T.noLetters });
    ui.list = el('ul', { class: 'memorial-letters' });
    const letterSection = el('section', { class: 'memorial-writing' },
      heading('lettersHeading', 'letters'),
      el('div', { class: 'memorial-writing-grid' },
        el('div', {}, ui.form, el('div', { class: 'memorial-status' }, ui.status, ui.undo)),
        el('div', { class: 'memorial-kept' }, ui.empty, ui.list)));

    ui.viewerImage = el('img', { alt: '' });
    ui.viewerCaption = el('p', {});
    ui.viewerCount = el('p', { class: 'memorial-viewer-count', 'aria-live': 'polite' });
    ui.viewer = el('dialog', {
      class: 'memorial-viewer', 'aria-label': T.photosHeading,
      onclick: event => { if (event.target === ui.viewer) ui.viewer.close(); },
      onkeydown: event => {
        if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
        if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
      },
    }, el('figure', {}, ui.viewerImage, el('figcaption', {}, ui.viewerCaption, ui.viewerCount)),
    el('div', { class: 'memorial-viewer-controls' },
      photos.length > 1 && el('button', { type: 'button', text: T.photoPrev, onclick: () => showPhoto(photoIndex - 1) }),
      photos.length > 1 && el('button', { type: 'button', text: T.photoNext, onclick: () => showPhoto(photoIndex + 1) }),
      el('button', { type: 'button', text: T.photoClose, onclick: () => ui.viewer.close() })));

    ui.story = el('div', { class: 'memorial-story' },
      el('header', { class: 'memorial-bar' }, ui.back,
        el('nav', { 'aria-label': T.jumpLabel },
          aboutSection && jump(T.jumpAbout, 'about'), jump(T.jumpPhotos, 'photos'), jump(T.jumpLetters, 'letters'))),
      el('div', { class: 'memorial-page' },
        el('div', { class: cover ? 'memorial-hero' : 'memorial-hero memorial-hero-plain' }, cover,
          el('div', { class: 'memorial-intro' }, ui.title,
            pet.line && el('p', { class: 'memorial-line', text: pet.line }), aboutSection)),
        photoSection, letterSection,
        el('footer', { class: 'memorial-foot' },
          el('button', { type: 'button', class: 'memorial-back-plain', text: T.back, onclick: backToYard }),
          pet.sample && el('p', { text: say('sample') }))));
    root.replaceChildren(sky, buildYard(), ui.story, ui.viewer);
    show('yard');
    updateRemaining();
  }

  function refresh() {
    const loaded = readNotes(storage);
    readable = loaded.ok;
    if (loaded.ok) notes = loaded.notes;
    renderLetters();
    setStatus(readable ? '' : T.readFailed);
    removed = null;
  }

  function open(nextPet) {
    if (opened) return;
    if (nextPet && nextPet.id !== pet.id) { pet = nextPet; const draft = ui.input.value; build(); ui.input.value = draft; updateRemaining(); }
    opened = true;
    refresh();
    root.hidden = false;
    show('yard');
    ui.yardTitle.focus({ preventScroll: true });
  }

  function close() {
    if (!opened) return;
    opened = false;
    clearTimeout(entering);
    entering = 0;
    ui.yard.classList.remove('memorial-entering');
    if (ui.viewer.open) ui.viewer.close();
    root.hidden = true;
    onClose?.();
  }

  root.classList.add('memorial-root');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-labelledby', 'memorial-title');
  root.hidden = true;
  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.isComposing || ui.viewer.open) return;
    event.preventDefault();
    if (view === 'story') backToYard();
    else if (onClose) close();
  });
  build();
  return { open, close, isOpen: () => opened };
}

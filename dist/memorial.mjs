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

/** 별 위치는 고정값. 매번 같은 하늘을 보여 준다. */
const STARS = [[4,18,2],[9,52,1],[13,31,1],[18,74,2],[23,12,1],[29,44,1],[34,8,2],[41,26,1],[47,61,1],[52,14,2],[58,38,1],[63,9,1],[68,54,2],[73,22,1],[79,40,1],[84,11,2],[88,66,1],[93,29,1],[97,48,2]];

export function initMemorial({
  root, storage, onClose = () => {}, pet: initialPet = SAMPLE_PET, document = root.ownerDocument,
  createId = () => crypto.randomUUID(), now = () => new Date().toISOString(),
}) {
  let pet = initialPet, notes = [], readable = true, opened = false, removed = null, photoIndex = 0;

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
      const node = ui[target];
      const calm = document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      node.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
      node.focus({ preventScroll: true });
    },
  });

  function heading(key, target) {
    ui[target] = el('h2', { tabindex: '-1', text: say(key) });
    return ui[target];
  }

  function build() {
    const photos = pet.photos ?? [], about = pet.about ?? [];
    const sky = el('div', { class: 'memorial-sky', 'aria-hidden': 'true' },
      ...STARS.map(([x, y, size]) => el('i', { style: `left:${x}%;top:${y}%;width:${size}px;height:${size}px` })));

    const island = el('span', { class: 'memorial-island' });
    island.insertAdjacentHTML('beforeend', ISLAND); // 고정된 장식 그림. 사용자 입력은 들어가지 않는다.
    ui.back = el('button', { type: 'button', class: 'memorial-back', onclick: close }, island, el('span', { text: T.back }));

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

    root.replaceChildren(sky,
      el('header', { class: 'memorial-bar' }, ui.back,
        el('nav', { 'aria-label': T.jumpLabel },
          aboutSection && jump(T.jumpAbout, 'about'), jump(T.jumpPhotos, 'photos'), jump(T.jumpLetters, 'letters'))),
      el('div', { class: 'memorial-page' },
        el('div', { class: cover ? 'memorial-hero' : 'memorial-hero memorial-hero-plain' }, cover,
          el('div', { class: 'memorial-intro' }, ui.title,
            pet.line && el('p', { class: 'memorial-line', text: pet.line }), aboutSection)),
        photoSection, letterSection,
        el('footer', { class: 'memorial-foot' },
          el('button', { type: 'button', class: 'memorial-back-plain', text: T.back, onclick: close }),
          pet.sample && el('p', { text: say('sample') }))),
      ui.viewer);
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
    root.scrollTop = 0;
    ui.title.focus({ preventScroll: true });
  }

  function close() {
    if (!opened) return;
    opened = false;
    if (ui.viewer.open) ui.viewer.close();
    root.hidden = true;
    onClose();
  }

  root.classList.add('memorial-root');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-labelledby', 'memorial-title');
  root.hidden = true;
  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.isComposing || ui.viewer.open) return;
    event.preventDefault();
    close();
  });
  build();
  return { open, close, isOpen: () => opened };
}

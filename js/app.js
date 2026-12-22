import * as store from './store.js';
import { allCategories, getCategory, topics, groups, getTopic, allVocab, allGrammar, allItems, levelCategories, themeCategories, curatedWords, acceptedAnswers, POS_LABEL, LEVELS, course, setCourse } from './content.js';
import { COURSES, COURSE_IDS } from './courses.js';
import { Session, buildQueue, mcOptions, shuffle } from './session.js';
import { checkVocab, checkGrammar, wordDiff, vocabAnswers, matches } from './check.js';
import { speak, ttsSupported, recognitionSupported, listen, courseVoices, setSpeechLanguage } from './speech.js';
import * as sync from './sync.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const view = $('#view');

let session = null;
let installPrompt = null;
// Formular „Neues Passwort“ zeigen (nach Reset-Link/-Code) – überlebt ein Neuladen der App
const PW_KEY = 'englisch-pw-recovery';
let passwordRecovery = (() => { try { return localStorage.getItem(PW_KEY) === '1'; } catch { return false; } })();
function setPasswordRecovery(on) {
  passwordRecovery = on;
  try { on ? localStorage.setItem(PW_KEY, '1') : localStorage.removeItem(PW_KEY); } catch { /* egal */ }
}
let authNotice = null; // Meldung nach Rückkehr über einen Mail-Link, bleibt in der Sync-Karte stehen

// ───────────────────────── Router ─────────────────────────
const routes = [
  [/^#\/?$/, renderHome],
  [/^#\/vocab$/, renderVocab],
  [/^#\/vocab\/([\w-]+)$/, renderCategory],
  [/^#\/grammar$/, renderGrammar],
  [/^#\/grammar\/([\w-]+)$/, renderTopic],
  [/^#\/stats$/, renderStats],
  [/^#\/settings$/, renderSettings],
  [/^#\/session$/, renderSession],
];

let ready = false; // erst rendern, wenn die Kursdaten geladen sind
function route() {
  if (!ready) return;
  const h = location.hash || '#/';
  if (sync.isAuthRedirect(h)) {
    history.replaceState(null, '', location.pathname + '#/settings');
    authNotice = { ok: true, text: 'Link wird verarbeitet …' };
    sync.handleAuthRedirect(h)
      .then(type => {
        if (type === 'recovery') { setPasswordRecovery(true); authNotice = { ok: true, text: 'Bitte lege jetzt ein neues Passwort fest.' }; }
        else if (type) authNotice = { ok: true, text: 'E-Mail bestätigt und angemeldet ✓' };
        else authNotice = null;
        route();
      })
      .catch(err => { authNotice = { ok: false, text: err.message }; route(); });
    route();
    return;
  }
  if (h !== '#/session' && session) { session = null; sync.scheduleSync(1000); }
  document.body.classList.toggle('in-session', h === '#/session');
  for (const [re, fn] of routes) {
    const m = h.match(re);
    if (m) {
      const tab = h.split('/')[1] || '';
      $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
      fn(...m.slice(1));
      window.scrollTo(0, 0);
      return;
    }
  }
  location.hash = '#/';
}
window.addEventListener('hashchange', route);

function go(hash) {
  if (location.hash === hash) route(); else location.hash = hash;
}

function toast(msg, ms = 3000) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, ms);
}

// ───────────────────────── Fortschritt ─────────────────────────
function progressOf(items) {
  let learned = 0, mastered = 0, due = 0;
  const now = Date.now();
  for (const it of items) {
    const lv = store.level(it.id);
    if (lv === 'learning' || lv === 'mastered') learned++;
    if (lv === 'mastered') mastered++;
    if (store.isDue(it.id, now)) due++;
  }
  return { learned, mastered, due, total: items.length };
}

function bar(p, total) {
  const pct = total ? Math.round((p / total) * 100) : 0;
  return `<div class="bar"><i style="width:${pct}%"></i></div>`;
}

function ring(value, max) {
  const pct = Math.min(1, max ? value / max : 0);
  const r = 26, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="${r}" class="ring-bg"/>
    <circle cx="32" cy="32" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}"/>
  </svg>`;
}

// ───────────────────────── Start ─────────────────────────
function renderHome() {
  const s = store.settings();
  const t = store.today();
  const streak = store.streak();
  const due = allItems().filter(it => store.isDue(it.id)).length;
  const fresh = newWordPool().filter(it => store.isNew(it.id)).length;
  const tenses = topics.filter(tp => tp.group === 'tenses');
  const tips = allVocab().filter(w => w.note);
  const tip = tips[Math.floor(Date.now() / 86400000) % tips.length];
  const hour = new Date().getHours();
  const hello = hour < 11 ? 'Guten Morgen' : hour < 18 ? 'Hallo' : 'Guten Abend';

  view.innerHTML = `
  <header class="page-head">
    <h1>${hello}! 👋</h1>
    <p class="muted">${new Date().toLocaleDateString('de-AT', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    ${courseSwitch()}
  </header>

  <div class="stats-row">
    <div class="stat"><div class="stat-ring">${ring(t.n, s.goal)}<span>${Math.min(100, Math.round((t.n / s.goal) * 100))}%</span></div><div><b>${t.n} / ${s.goal}</b><small>Tagesziel</small></div></div>
    <div class="stat"><div class="stat-icon">🔥</div><div><b>${streak} ${streak === 1 ? 'Tag' : 'Tage'}</b><small>Serie</small></div></div>
    <div class="stat"><div class="stat-icon">⏰</div><div><b>${due}</b><small>fällig</small></div></div>
  </div>

  ${installPrompt ? `<button class="banner" id="install">📲 Als App installieren</button>` : ''}

  <div class="actions-grid">
    ${due ? `<button class="action primary" id="review">
      <span class="a-icon">🔁</span><span><b>Wiederholen</b><small>${Math.min(due, s.sessionLen)} von ${due} fälligen Übungen</small></span>
    </button>` : ''}
    <button class="action ${due ? '' : 'primary'}" id="new" ${fresh ? '' : 'disabled'}>
      <span class="a-icon">✨</span><span><b>Neue Wörter</b><small>${due ? '' : 'Nichts fällig – Zeit für Neues! · '}${s.newPerSession} neue Vokabeln · ${esc(newWordSourceLabel())}</small></span>
    </button>
    <button class="action" id="tenses">
      <span class="a-icon">⏳</span><span><b>${esc(course.tensesLabel)}</b><small>${esc(course.tensesSub)}</small></span>
    </button>
    <button class="action" id="grammar-mix">
      <span class="a-icon">🧠</span><span><b>Grammatik-Mix</b><small>Quer durch alle Themen</small></span>
    </button>
  </div>

  <section class="card">
    <h2>${esc(course.tensesHead)}</h2>
    <div class="topic-list">
      ${tenses.map(tp => topicRow(tp)).join('')}
    </div>
  </section>

  ${tip ? `<section class="card tip">
    <h2>💡 Wusstest du?</h2>
    <p><b>${esc(tip.de)}</b> → <b>${esc(vocabAnswers(tip.en)[0])}</b> <button class="icon-btn" data-say="${esc(vocabAnswers(tip.en)[0])}" aria-label="Vorlesen">🔊</button></p>
    <p class="muted">${esc(tip.note)}</p>
  </section>` : ''}
  `;

  $('#review')?.addEventListener('click', () => {
    const items = buildQueue(allItems(), { len: s.sessionLen });
    startSession('Wiederholung', items, '#/');
  });
  $('#new')?.addEventListener('click', () => {
    const items = buildQueue(newWordPool(), { len: s.newPerSession, newMax: s.newPerSession, shuffleNew: true });
    if (!items.length) { toast('Keine neuen Wörter mehr in den gewählten Niveaus – ändere die Auswahl unter „Mehr“.'); return; }
    startSession('Neue Wörter', items, '#/');
  });
  $('#tenses').addEventListener('click', () => {
    const pool = tenses.flatMap(tp => tp.items);
    startSession(course.tensesLabel, buildQueue(pool, { len: s.sessionLen, newMax: s.sessionLen, fill: true, shuffleNew: true }), '#/');
  });
  $('#grammar-mix').addEventListener('click', () => {
    startSession('Grammatik-Mix', buildQueue(allGrammar(), { len: s.sessionLen, newMax: s.sessionLen, fill: true, shuffleNew: true }), '#/');
  });
  $('#install')?.addEventListener('click', doInstall);
  bindSay(view);
}

// Woher kommen „Neue Wörter“? (Einstellung: Themen und/oder Niveaustufen)
function newWordSources() {
  const src = store.settings()[store.courseKey('newLevels', course.id)];
  const valid = Array.isArray(src) ? src.filter(x => x === 'themes' || LEVELS.includes(x)) : [];
  return valid.length ? valid : course.defaultNewLevels;
}
function newWordPool() {
  const src = newWordSources();
  const pool = [];
  if (src.includes('themes')) pool.push(...curatedWords());
  for (const c of levelCategories) if (src.includes(c.level)) pool.push(...c.words);
  return pool;
}
function newWordSourceLabel() {
  return newWordSources().map(x => x === 'themes' ? 'Themen' : x).join(', ');
}

function topicRow(tp) {
  const p = progressOf(tp.items);
  return `<a class="topic-row" href="#/grammar/${tp.id}">
    <div class="tr-main"><b>${esc(tp.title)}</b>${bar(p.learned, p.total)}</div>
    <div class="tr-side"><span class="badge">${tp.level}</span>${p.due ? `<span class="due-dot" title="${p.due} fällig">${p.due}</span>` : ''}</div>
  </a>`;
}

function bindSay(root) {
  $$('[data-say]', root).forEach(b => b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say); }));
}

// ───────────────────────── Vokabeln ─────────────────────────
function catCard(c) {
  const cp = progressOf(c.words);
  return `<a class="cat-card" href="#/vocab/${c.id}">
    <div class="cat-icon">${c.icon}</div>
    <div class="cat-name">${esc(c.name)}</div>
    <div class="cat-meta">${c.id === 'custom' && !c.words.length ? 'Eigene Wörter hinzufügen' : `${cp.learned} / ${cp.total.toLocaleString('de-AT')}`}${cp.due ? ` · <span class="due-txt">${cp.due} fällig</span>` : ''}</div>
    ${bar(cp.learned, cp.total)}
  </a>`;
}

function renderVocab() {
  const p = progressOf(allVocab());
  view.innerHTML = `
  <header class="page-head">
    <h1>Vokabeln ${course.flag}</h1>
    <p class="muted">${p.learned} von ${p.total.toLocaleString('de-AT')} Wörtern gelernt · ${p.mastered} gefestigt</p>
  </header>
  <h2 class="section-title">Nach Thema</h2>
  <div class="cat-grid">${themeCategories().map(catCard).join('')}</div>
  ${levelCategories.length ? `<h2 class="section-title">Nach Niveau <small class="muted">Grundwortschatz ${LEVELS[0]}–${LEVELS[LEVELS.length - 1]}</small></h2>
  <div class="cat-grid">${levelCategories.map(catCard).join('')}</div>` : ''}
  <p class="muted small source">${esc(course.sources)}</p>`;
}

function renderCategory(id) {
  const c = getCategory(id);
  if (!c) return go('#/vocab');
  const s = store.settings();
  const p = progressOf(c.words);
  const isCustom = id === 'custom';
  const labels = { new: 'neu', learning: 'lerne ich', mastered: 'gefestigt', struggling: 'schwierig' };

  view.innerHTML = `
  <header class="page-head">
    <a class="back" href="#/vocab">← Vokabeln</a>
    <h1>${c.icon} ${esc(c.name)}</h1>
    <p class="muted">${p.learned} / ${p.total} gelernt · ${p.mastered} gefestigt${p.due ? ` · ${p.due} fällig` : ''}</p>
  </header>
  <div class="btn-row">
    <button class="btn primary" id="learn" ${c.words.length ? '' : 'disabled'}>Lernen</button>
    <button class="btn" id="practice" ${c.words.length ? '' : 'disabled'}>Alles üben</button>
  </div>
  ${isCustom ? `
  <form class="card add-form" id="add">
    <h2>Neues Wort</h2>
    <label>${course.baseName}<input name="de" required autocomplete="off"></label>
    <label>${course.targetName} <small class="muted">(Varianten mit „ / “ trennen)</small><input name="en" required autocomplete="off" autocapitalize="off" spellcheck="false" lang="${course.lang}"></label>
    <label>Beispielsatz <small class="muted">(optional)</small><input name="ex" autocomplete="off" lang="${course.lang}"></label>
    <button class="btn primary">Hinzufügen</button>
  </form>` : ''}
  <section class="card">
    ${c.words.length > 40 ? `<input type="search" id="filter" class="filter" placeholder="Suchen (${course.baseName} oder ${course.targetName}) …" autocomplete="off" autocapitalize="off" spellcheck="false">` : ''}
    <ul class="word-list" id="words"></ul>
    <p class="muted small" id="more"></p>
  </section>
  <p class="legend"><span class="lv lv-new"></span>neu <span class="lv lv-struggling"></span>schwierig <span class="lv lv-learning"></span>lerne ich <span class="lv lv-mastered"></span>gefestigt</p>
  `;

  const LIMIT = 150;
  const renderWords = (q = '') => {
    const needle = q.trim().toLowerCase();
    const list = needle ? c.words.filter(w => w.de.toLowerCase().includes(needle) || w.en.toLowerCase().includes(needle)) : c.words;
    $('#words').innerHTML = list.slice(0, LIMIT).map(w => {
      const lv = store.level(w.id);
      return `<li>
        <span class="lv lv-${lv}" title="${labels[lv]}"></span>
        <div class="wl-main"><b>${esc(w.de)}</b><span>${esc(w.en)}${w.pos ? ` <em class="pos">${POS_LABEL[w.pos] || ''}</em>` : ''}${w.level && !c.level ? ` <em class="pos">${w.level}</em>` : ''}</span>${w.ex ? `<button class="wl-ex" data-say="${esc(w.ex)}" title="Vorlesen">„${esc(w.ex)}“</button>${w.exTr ? `<small class="ex-tr">${esc(w.exTr)}</small>` : ''}` : ''}${w.note ? `<small class="note">${esc(w.note)}</small>` : ''}</div>
        <button class="icon-btn" data-say="${esc(vocabAnswers(w.en)[0])}" aria-label="Vorlesen">🔊</button>
        ${isCustom ? `<button class="icon-btn" data-del="${w.id}" aria-label="Löschen">🗑️</button>` : ''}
      </li>`;
    }).join('') || `<li class="muted">${needle ? 'Nichts gefunden.' : 'Noch keine Wörter.'}</li>`;
    $('#more').textContent = list.length > LIMIT ? `${LIMIT} von ${list.length.toLocaleString('de-AT')} angezeigt – nutze die Suche.` : '';
    bindSay($('#words'));
    $$('[data-del]', $('#words')).forEach(b => b.addEventListener('click', () => {
      if (!confirm('Dieses Wort löschen?')) return;
      store.deleteCustom(b.dataset.del);
      sync.scheduleSync();
      renderCategory(id);
    }));
  };
  renderWords();
  $('#filter')?.addEventListener('input', e => renderWords(e.target.value));

  $('#learn').addEventListener('click', () => {
    const items = buildQueue(c.words, { len: s.sessionLen, newMax: s.newPerSession, shuffleNew: !!(c.level || c.mixed) });
    if (!items.length) { toast('Nichts fällig und keine neuen Wörter – probier „Alles üben“.'); return; }
    startSession(c.name, items, `#/vocab/${id}`);
  });
  $('#practice').addEventListener('click', () => {
    startSession(c.name, buildQueue(c.words, { len: s.sessionLen, newMax: s.sessionLen, fill: true, shuffleNew: true }), `#/vocab/${id}`, true);
  });
  $('#add')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    store.addCustom(f.get('de').trim(), f.get('en').trim(), f.get('ex').trim(), course.id, course.prefix);
    sync.scheduleSync();
    toast('Wort hinzugefügt');
    renderCategory(id);
    $('#add input[name=de]')?.focus();
  });
}

// ───────────────────────── Grammatik ─────────────────────────
function renderGrammar() {
  const p = progressOf(allGrammar());
  view.innerHTML = `
  <header class="page-head">
    <h1>Grammatik</h1>
    <p class="muted">${p.learned} von ${p.total} Übungen geschafft</p>
  </header>
  ${groups.map(g => `
    <section class="card">
      <h2>${esc(g.name)}</h2>
      <div class="topic-list">${topics.filter(t => t.group === g.id).map(topicRow).join('')}</div>
    </section>`).join('')}
  `;
}

function renderTopic(id) {
  const tp = getTopic(id);
  if (!tp) return go('#/grammar');
  const p = progressOf(tp.items);
  view.innerHTML = `
  <header class="page-head">
    <a class="back" href="#/grammar">← Grammatik</a>
    <h1>${esc(tp.title)}</h1>
    <p class="muted"><span class="badge">${tp.level}</span> ${p.learned} / ${p.total} Übungen geschafft${p.due ? ` · ${p.due} fällig` : ''}</p>
  </header>
  <div class="btn-row">
    <button class="btn primary" id="start">Übungen starten (${tp.items.length})</button>
    ${p.due ? `<button class="btn" id="due">Nur fällige (${p.due})</button>` : ''}
  </div>
  <article class="card lesson">${tp.explain}</article>
  <div class="btn-row bottom"><button class="btn primary" id="start2">Jetzt üben →</button></div>
  `;
  const start = () => startSession(tp.title, shuffle([...tp.items]), `#/grammar/${id}`);
  $('#start').addEventListener('click', start);
  $('#start2').addEventListener('click', start);
  $('#due')?.addEventListener('click', () => startSession(tp.title, buildQueue(tp.items, { len: 50 }), `#/grammar/${id}`));
}

// ───────────────────────── Lernrunde ─────────────────────────
function startSession(title, items, back, practice = false) {
  if (!items.length) { toast('Keine Übungen verfügbar.'); return; }
  session = new Session(title, items, { back, practice });
  go('#/session');
}

function renderSession() {
  if (!session) return go('#/');
  if (session.done) return renderSummary();
  const q = session.current;
  const it = q.item;
  const answered = session.pos;
  const total = session.queue.length;

  view.innerHTML = `
  <div class="session">
    <div class="s-top">
      <button class="icon-btn" id="quit" aria-label="Beenden">✕</button>
      <div class="bar s-bar"><i style="width:${Math.round((answered / total) * 100)}%"></i></div>
      <span class="s-count">${answered + 1}/${total}</span>
    </div>
    <div class="q-card" id="qcard"></div>
    <div class="feedback" id="fb" hidden></div>
    <div class="s-actions" id="actions"></div>
  </div>`;
  $('#quit').addEventListener('click', () => {
    if (session.pos > 0) { session.queue.length = session.pos; renderSummary(); }
    else { const b = session.back; session = null; go(b); }
  });

  if (it.kind === 'vocab') renderVocabQ(q);
  else renderGrammarQ(q);
}

function setActions(html) { $('#actions').innerHTML = html; }

// Eigene Bildschirmtastatur: am Handy öffnet sich die Systemtastatur nicht immer von selbst.
// Auf Touch-Geräten standardmäßig an; die Wahl gilt nur für dieses Gerät (nicht synchronisiert).
const KB_KEY = 'sprachen-tastatur';
const KB_ROWS = ['qwertzuiop', 'asdfghjkl', 'yxcvbnm'];
function ownKeyboard() {
  const v = localStorage.getItem(KB_KEY);
  return v ? v === 'app' : matchMedia('(pointer: coarse)').matches;
}
const kbToggleLabel = on => on ? '⌨️ Handy-Tastatur verwenden' : '🔤 Tastatur in der App einblenden';

function textInput(placeholder = 'Deine Antwort …', value = '', multiline = false) {
  const own = !!course.accents && ownKeyboard();
  const attrs = `${own ? 'inputmode="none" ' : ''}id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="${course.lang}" placeholder="${esc(placeholder)}"`;
  const field = multiline
    ? `<textarea ${attrs} rows="3">${esc(value)}</textarea>`
    : `<input ${attrs} value="${esc(value)}" enterkeyhint="done">`;
  // Sonderzeichen zum Antippen (z. B. á é ñ ¿ für Spanisch)
  // ⇧ schaltet auf Großbuchstaben (Á É Ñ …) um – nach einem Zeichen wieder klein, wie am Handy.
  const key = ch => `<button type="button" class="acc" data-ins="${ch}" tabindex="-1">${ch}</button>`;
  const back = '<button type="button" class="acc kb-wide" data-back tabindex="-1" aria-label="Löschen">⌫</button>';
  const keys = course.accents ? `<div class="keys${own ? ' full' : ''}">
    <div class="accent-bar" aria-label="Sonderzeichen"><button type="button" class="acc acc-shift" data-shift tabindex="-1" aria-label="Großbuchstaben" aria-pressed="false">⇧</button>${course.accents.map(key).join('')}</div>
    <div class="kb" aria-label="Tastatur">
      ${KB_ROWS.map((r, i) => `<div class="kb-row">${[...r].map(key).join('')}${i === 2 ? back : ''}</div>`).join('')}
      <div class="kb-row">${key(',')}<button type="button" class="acc kb-space" data-ins=" " tabindex="-1">Leerzeichen</button>${key('.')}${key('?')}${key('!')}</div>
    </div>
    <button type="button" class="kb-toggle" data-kb tabindex="-1">${kbToggleLabel(own)}</button>
  </div>` : '';
  return field + keys;
}

// Sonderzeichen an der Cursorposition einfügen (Fokus bleibt im Feld, Tastatur bleibt offen).
// Android-Tastaturen (Gboard …) halten das gerade getippte Wort als „Komposition“. Würde man
// value direkt überschreiben, verwirft/ersetzt die Tastatur danach Buchstaben. Darum: Komposition
// zuerst abschließen (kurz blur/focus) und dann wie echtes Tippen per insertText einfügen.
let composing = false;
document.addEventListener('compositionstart', () => { composing = true; });
document.addEventListener('compositionend', () => { composing = false; });
function deleteBack(inp) {
  const z = inp.selectionEnd;
  const a = inp.selectionStart === z ? Math.max(0, z - 1) : inp.selectionStart;
  if (a === z) return;
  inp.setRangeText('', a, z, 'end');
  inp.dispatchEvent(new Event('input', { bubbles: true }));
}
// ⌫ gedrückt halten löscht weiter
let repeatTimer = 0;
function startRepeat(inp) {
  clearTimeout(repeatTimer);
  const step = () => {
    if (!inp.isConnected || inp.readOnly) return;
    deleteBack(inp);
    repeatTimer = setTimeout(step, 70);
  };
  repeatTimer = setTimeout(step, 450);
}
for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, () => clearTimeout(repeatTimer));

// Zwischen App-Tastatur und Systemtastatur wechseln. Bewusst bei „click“: nur nach einem
// echten Tippen darf focus() am Handy die Systemtastatur öffnen.
document.addEventListener('click', e => {
  const t = e.target.closest('[data-kb]');
  const inp = $('#ans');
  if (!t || !inp) return;
  const own = !t.closest('.keys').classList.contains('full');
  localStorage.setItem(KB_KEY, own ? 'app' : 'system');
  t.closest('.keys').classList.toggle('full', own);
  t.textContent = kbToggleLabel(own);
  inp.blur();
  if (own) inp.setAttribute('inputmode', 'none'); else inp.removeAttribute('inputmode');
  inp.focus();
});

function setShift(bar, on) {
  bar.classList.toggle('upper', on);
  bar.querySelector('[data-shift]')?.setAttribute('aria-pressed', on);
  bar.querySelectorAll('[data-ins]').forEach(k => {
    const ch = on ? k.dataset.ins.toUpperCase() : k.dataset.ins.toLowerCase();
    if (ch === k.dataset.ins) return; // Satzzeichen, Leerzeichen
    k.dataset.ins = ch; k.textContent = ch;
  });
}
document.addEventListener('pointerdown', e => {
  const sh = e.target.closest('[data-shift]');
  if (sh) { e.preventDefault(); const bar = sh.closest('.keys'); setShift(bar, !bar.classList.contains('upper')); return; }
  const b = e.target.closest('[data-ins], [data-back]');
  if (!b) return;
  e.preventDefault();
  const inp = $('#ans');
  if (!inp || inp.readOnly) return;
  if (document.activeElement !== inp || composing) {
    const pos = document.activeElement === inp ? inp.selectionEnd : inp.value.length;
    inp.blur();          // beendet die Komposition, das Wort bleibt stehen
    composing = false;
    inp.focus();
    inp.setSelectionRange(pos, pos);
  }
  if (b.hasAttribute('data-back')) { deleteBack(inp); startRepeat(inp); return; }
  const ch = b.dataset.ins;
  let ok = false;
  try { ok = document.execCommand('insertText', false, ch); } catch { ok = false; }
  if (!ok) {
    const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a;
    inp.setRangeText(ch, a, z, 'end');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  }
  const bar = b.closest('.keys');
  if (bar?.classList.contains('upper')) setShift(bar, false);
});

// Hinweise der Antwortprüfung (Spanisch: Akzente, Artikel)
const HINTS = {
  accent: '✍️ Achte auf die Akzente (á, é, í, ó, ú, ñ).',
  article: '📌 Lerne Nomen immer mit Artikel (el / la).',
  gender: '⚠️ Falscher Artikel – achte auf das Geschlecht des Nomens.',
};
const hintHtml = r => r?.hint ? `<div class="hint">${HINTS[r.hint]}</div>` : '';

// Eingabe absenden mit Enter (auch in Textarea)
function bindSubmit(fn) {
  const inp = $('#ans');
  inp?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      e.stopPropagation(); // sonst würde das globale Enter sofort „Weiter“ auslösen
      if ($('#fb').hidden) fn(); else next();
    }
  });
  $('#check')?.addEventListener('click', fn);
  setTimeout(() => { if (inp) { inp.focus(); const l = inp.value.length; inp.setSelectionRange?.(l, l); } }, 50);
}

function showFeedback(ok, html, { canOverride = false, typo = false, hint = null } = {}) {
  const fb = $('#fb');
  fb.hidden = false;
  fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
  const typoHead = hint === 'accent' ? '✓ Richtig – nur die Akzente stimmen nicht' : hint === 'article' ? '✓ Richtig – aber mit Artikel' : '✓ Richtig – kleiner Tippfehler';
  const head = ok ? (typo || hint ? typoHead : pick(['✓ Richtig!', '✓ Genau!', '✓ Super!', '✓ Perfekt!'])) : '✗ Nicht ganz';
  fb.innerHTML = `<div class="fb-head">${head}</div>${html}`;
  $('#ans')?.setAttribute('readonly', '');
  $$('.opt').forEach(b => b.disabled = true);
  setActions(`${canOverride && !ok ? '<button class="btn ghost" id="override">Meine Antwort war richtig</button>' : ''}<button class="btn primary" id="next">Weiter →</button>`);
  $('#override')?.addEventListener('click', () => { session.override(); next(); });
  $('#next').addEventListener('click', next);
  $('#next').focus({ preventScroll: true });
  fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function pick(a) { return a[(Math.random() * a.length) | 0]; }

function next() {
  session.commit();
  renderSession();
}

// globales Enter für „Weiter“ (wenn Feedback sichtbar)
document.addEventListener('keydown', e => {
  if (location.hash !== '#/session' || !session) return;
  const fbVisible = $('#fb') && !$('#fb').hidden;
  if (e.key === 'Enter' && fbVisible && document.activeElement?.id !== 'override') { e.preventDefault(); next(); return; }
  if (!fbVisible && /^[1-4]$/.test(e.key) && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
    $$('.opt')[+e.key - 1]?.click();
  }
});

function vocabReveal(it) {
  const main = vocabAnswers(it.en)[0];
  return `<div class="reveal">
    <div class="rv-word"><b>${esc(it.en)}</b> <button class="icon-btn" data-say="${esc(main)}" aria-label="Vorlesen">🔊</button></div>
    <div class="rv-de">${esc(it.de)}</div>
    ${it.ex ? `<div class="rv-ex">„${esc(it.ex)}“ <button class="icon-btn sm" data-say="${esc(it.ex)}" aria-label="Beispiel vorlesen">🔊</button>${it.exTr ? `<small class="ex-tr">${esc(it.exTr)}</small>` : ''}</div>` : ''}
    ${it.note ? `<div class="rv-note">💡 ${esc(it.note)}</div>` : ''}
  </div>`;
}

// Deutsche Vorgabe mit Wortart/Niveau als Hilfe
function dePrompt(it) {
  const tags = [it.pos && POS_LABEL[it.pos], it.level].filter(Boolean).join(' · ');
  return esc(it.de) + (tags ? ` <span class="q-pos">${tags}</span>` : '');
}

function autoSay(it) {
  if (store.settings().autoSpeak !== false) speak(vocabAnswers(it.en)[0]);
}

function renderVocabQ(q) {
  const it = q.item;
  const card = $('#qcard');
  const finish = (ok, extra = '', opts = {}) => {
    session.answer(ok);
    showFeedback(ok, extra + vocabReveal(it), opts);
    bindSay($('#fb'));
    autoSay(it);
  };

  if (q.mode === 'mc' || q.mode === 'mcrev') {
    const rev = q.mode === 'mcrev';
    const { opts, correct } = mcOptions(it, rev);
    card.innerHTML = `
      <div class="q-label">${rev ? 'Was bedeutet das?' : `Wie heißt das ${course.auf}?`}</div>
      <div class="q-prompt">${rev ? `${esc(vocabAnswers(it.en)[0])} <button class="icon-btn" data-say="${esc(vocabAnswers(it.en)[0])}">🔊</button>` : dePrompt(it)}</div>
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
    bindSay(card);
    if (rev) speak(vocabAnswers(it.en)[0]);
    $$('.opt', card).forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i;
      $$('.opt', card)[correct].classList.add('correct');
      if (i !== correct) b.classList.add('wrong');
      finish(i === correct);
    }));
    setActions(`<button class="btn ghost" id="dunno">Weiß ich nicht</button>`);
    $('#dunno').addEventListener('click', () => { $$('.opt', card)[correct].classList.add('correct'); finish(false); });
    return;
  }

  if (q.mode === 'listen') {
    card.innerHTML = `
      <div class="q-label">Hör zu und schreib ${course.wordAdj}</div>
      <div class="q-prompt"><button class="big-play" id="play" aria-label="Abspielen">🔊</button><button class="btn ghost sm" id="slow">🐢 langsam</button></div>
      ${textInput('Was hörst du?')}`;
    const word = vocabAnswers(it.en)[0];
    $('#play').addEventListener('click', () => speak(word));
    $('#slow').addEventListener('click', () => speak(word, 0.6));
    setTimeout(() => speak(word), 250);
    setActions(`<button class="btn ghost" id="dunno">Weiß ich nicht</button><button class="btn primary" id="check">Prüfen</button>`);
    const submit = () => {
      if ($('#fb').hidden === false) return;
      const r = checkVocab($('#ans').value, word, course.lang);
      finish(r.result !== 'wrong', hintHtml(r), { canOverride: true, typo: r.result === 'typo', hint: r.hint });
    };
    bindSubmit(submit);
    $('#dunno').addEventListener('click', () => finish(false));
    return;
  }

  if (q.mode === 'speak') {
    card.innerHTML = `
      <div class="q-label">Sag es ${course.auf} 🎤</div>
      <div class="q-prompt">${dePrompt(it)}</div>
      <div class="speak-box"><button class="mic" id="mic" aria-label="Sprechen">🎤</button><div class="heard muted" id="heard">Tippe aufs Mikrofon und sprich.</div></div>`;
    setActions(`<button class="btn ghost" id="totype">Lieber tippen</button><button class="btn ghost" id="dunno">Weiß ich nicht</button>`);
    $('#mic').addEventListener('click', async () => {
      const mic = $('#mic');
      mic.classList.add('rec');
      $('#heard').textContent = 'Ich höre zu …';
      try {
        const alts = await listen();
        mic.classList.remove('rec');
        // gesprochene Sprache kennt keine Akzentfehler – nur ein falsches Wort zählt
        const hit = alts.find(a => checkVocab(a, acceptedAnswers(it), course.lang).result !== 'wrong');
        $('#heard').innerHTML = `Verstanden: „${esc(hit || alts[0])}“`;
        if (hit) finish(true);
        else {
          // zweiter Versuch erlaubt
          $('#heard').innerHTML += '<br><span class="warn">Das passt nicht ganz – nochmal versuchen?</span>';
          setActions(`<button class="btn ghost" id="dunno">Auflösen</button>`);
          $('#dunno').addEventListener('click', () => finish(false, '', { canOverride: true }));
        }
      } catch (e) {
        mic.classList.remove('rec');
        $('#heard').innerHTML = `<span class="warn">${esc(e.message)}</span>`;
      }
    });
    $('#totype')?.addEventListener('click', () => { q.mode = 'type'; renderVocabQ(q); });
    $('#dunno').addEventListener('click', () => finish(false));
    return;
  }

  // Standard: tippen (Ausgangssprache → Zielsprache)
  card.innerHTML = `
    <div class="q-label">Übersetze ${course.ins}</div>
    <div class="q-prompt">${dePrompt(it)}</div>
    ${textInput(`${course.auf} …`)}`;
  setActions(`<button class="btn ghost" id="dunno">Weiß ich nicht</button><button class="btn primary" id="check">Prüfen</button>`);
  const submit = () => {
    if ($('#fb').hidden === false) return;
    const val = $('#ans').value;
    if (!val.trim()) { $('#ans').focus(); return; }
    const r = checkVocab(val, acceptedAnswers(it), course.lang);
    finish(r.result !== 'wrong', (r.result === 'wrong' ? `<div class="yours">Deine Antwort: <s>${esc(val)}</s></div>` : '') + hintHtml(r), { canOverride: true, typo: r.result === 'typo', hint: r.hint });
  };
  bindSubmit(submit);
  $('#dunno').addEventListener('click', () => finish(false));
}

function renderGrammarQ(q) {
  const it = q.item;
  const tp = getTopic(it.topic);
  const card = $('#qcard');
  const labels = { gap: 'Setze die richtige Form ein', mc: 'Wähle die richtige Antwort', fix: 'Korrigiere den Fehler', tr: `Übersetze ${course.ins}` };
  const sentence = s => esc(s).replace(/___/g, '<span class="gap">_____</span>');
  const ex = it.ex ? `<div class="explain">💡 ${esc(it.ex)}</div>` : '';
  const topicLink = `<a class="topic-link" href="#/grammar/${tp.id}" data-leave>Regel ansehen: ${esc(tp.title)}</a>`;

  card.innerHTML = `
    <div class="q-label">${labels[it.t]} <span class="q-topic">${esc(tp.title)}</span></div>
    <div class="q-prompt sentence ${it.t === 'fix' ? 'wrong-sentence' : ''}">${sentence(it.q)}</div>
    ${it.t === 'mc'
      ? `<div class="opts">${it.o.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`
      : it.t === 'gap' ? textInput('Lücke …')
      : textInput(it.t === 'fix' ? 'Korrigierter Satz …' : `${course.auf} …`, it.t === 'fix' ? it.q : '', true)}`;

  if (it.t === 'mc') {
    $$('.opt', card).forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i;
      $$('.opt', card)[it.c].classList.add('correct');
      if (i !== it.c) b.classList.add('wrong');
      session.answer(i === it.c);
      showFeedback(i === it.c, ex + topicLink);
    }));
    setActions('');
    return;
  }

  setActions(`<button class="btn ghost" id="dunno">Lösung zeigen</button><button class="btn primary" id="check">Prüfen</button>`);
  const solution = (closest, val) => {
    const shown = it.a.slice(0, 3).map(a => `<li>${esc(it.t === 'gap' ? it.q.replace('___', '[' + a + ']') : a)}</li>`).join('');
    let diff = '';
    if (val && (it.t === 'fix' || it.t === 'tr')) {
      diff = `<div class="diff">${wordDiff(val, closest, course.lang).map(d => `<span class="d-${d.k}">${esc(d.w)}</span>`).join(' ')}</div>
              <small class="muted diff-legend"><span class="d-missing">fehlt</span> <span class="d-extra">zu viel / falsch</span></small>`;
    }
    return `${diff}<div class="solution"><small>${it.a.length > 1 ? 'Mögliche Lösungen' : 'Lösung'}:</small><ul>${shown}</ul></div>`;
  };
  const submit = () => {
    if ($('#fb').hidden === false) return;
    const val = $('#ans').value;
    if (!val.trim()) { $('#ans').focus(); return; }
    const r = checkGrammar(val, it.a, course.lang);
    const ok = r.result === 'correct';
    session.answer(ok);
    const accentFix = ok && r.hint === 'accent' ? `<div class="solution"><small>Richtig geschrieben:</small><ul><li>${esc(it.t === 'gap' ? it.q.replace('___', '[' + r.closest + ']') : r.closest)}</li></ul></div>${hintHtml(r)}` : '';
    const okExtra = ok && !accentFix && it.a.length > 1 && it.t !== 'gap' ? `<div class="solution"><small>Auch möglich:</small><ul>${it.a.filter(a => !matches(val, [a], course.lang)).slice(0, 2).map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>` : '';
    showFeedback(ok, (ok ? accentFix + okExtra : solution(r.closest, val)) + ex + topicLink, { canOverride: true, hint: r.hint });
  };
  bindSubmit(submit);
  $('#dunno').addEventListener('click', () => {
    session.answer(false);
    showFeedback(false, solution(it.a[0], '') + ex + topicLink);
  });
}

function renderSummary() {
  const s = session;
  const total = s.graded.size;
  const pct = total ? Math.round((s.correct / total) * 100) : 0;
  const wrong = [...s.wrong.values()];
  const msg = pct >= 90 ? 'Ausgezeichnet! 🏆' : pct >= 70 ? 'Gut gemacht! 💪' : pct >= 50 ? 'Weiter so! 📈' : 'Übung macht den Meister! 🌱';
  sync.scheduleSync(500);

  view.innerHTML = `
  <div class="session summary">
    <div class="sum-head">
      <div class="stat-ring big">${ring(s.correct, total)}<span>${pct}%</span></div>
      <h1>${msg}</h1>
      <p class="muted">${s.correct} von ${total} beim ersten Versuch richtig · Heute: ${store.today().n} / ${store.settings().goal}</p>
    </div>
    ${wrong.length ? `<section class="card">
      <h2>Das üben wir nochmal</h2>
      <ul class="wrong-list">${wrong.map(it => it.kind === 'vocab'
        ? `<li><b>${esc(it.de)}</b> → ${esc(it.en)}</li>`
        : `<li>${esc(it.t === 'tr' ? it.q : it.q.replace('___', '…'))}<br><span class="ok-txt">${esc(it.t === 'mc' ? it.o[it.c] : it.a[0])}</span></li>`).join('')}</ul>
    </section>` : ''}
    <div class="btn-row center">
      ${wrong.length ? '<button class="btn" id="again">Fehler nochmal üben</button>' : ''}
      <button class="btn primary" id="done">Fertig</button>
    </div>
  </div>`;
  $('#done').addEventListener('click', () => { const b = s.back; session = null; go(b); });
  $('#again')?.addEventListener('click', () => {
    session = new Session(s.title, shuffle(wrong), { back: s.back, practice: true });
    renderSession();
  });
}

// ───────────────────────── Statistik ─────────────────────────
function renderStats() {
  const days = store.dailyTotals();
  const last = [];
  for (let i = 13; i >= 0; i--) {
    const t = Date.now() - i * 86400000;
    const k = store.dayKey(t);
    last.push({ k, d: new Date(t), ...(days[k] || { n: 0, c: 0 }) });
  }
  const max = Math.max(10, ...last.map(d => d.n));
  const all = Object.values(days).reduce((a, d) => ({ n: a.n + d.n, c: a.c + d.c }), { n: 0, c: 0 });
  const vp = progressOf(allVocab());
  const gp = progressOf(allGrammar());
  const goal = store.settings().goal;

  view.innerHTML = `
  <header class="page-head"><h1>Statistik ${course.flag}</h1><p class="muted">Serie, Tagesziel und Antworten zählen für alle Sprachen gemeinsam.</p></header>
  <div class="stats-row">
    <div class="stat"><div class="stat-icon">🔥</div><div><b>${store.streak()}</b><small>Tage Serie</small></div></div>
    <div class="stat"><div class="stat-icon">✍️</div><div><b>${all.n}</b><small>Antworten gesamt</small></div></div>
    <div class="stat"><div class="stat-icon">🎯</div><div><b>${all.n ? Math.round((all.c / all.n) * 100) : 0}%</b><small>Trefferquote</small></div></div>
  </div>
  <section class="card">
    <h2>Letzte 14 Tage</h2>
    <div class="chart" role="img" aria-label="Antworten pro Tag">
      ${last.map(d => `<div class="col" title="${d.d.toLocaleDateString('de-AT')}: ${d.n} Antworten, ${d.c} richtig">
        <div class="col-bar ${d.n >= goal ? 'goal' : ''}" style="height:${(d.n / max) * 100}%"></div>
        <span>${d.d.toLocaleDateString('de-AT', { weekday: 'narrow' })}</span>
      </div>`).join('')}
    </div>
    <p class="muted small">Grün = Tagesziel (${goal}) erreicht</p>
  </section>
  <section class="card">
    <h2>Vokabeln</h2>
    <p>${vp.learned} / ${vp.total} gelernt · ${vp.mastered} gefestigt</p>
    ${bar(vp.learned, vp.total)}
    <div class="mini-list">${allCategories().filter(c => c.words.length).map(c => { const p = progressOf(c.words); return `<div><span>${c.icon} ${esc(c.name)}</span><span class="muted">${p.learned}/${p.total}</span></div>${bar(p.learned, p.total)}`; }).join('')}</div>
  </section>
  <section class="card">
    <h2>Grammatik</h2>
    <p>${gp.learned} / ${gp.total} Übungen geschafft</p>
    ${bar(gp.learned, gp.total)}
    <div class="mini-list">${topics.map(t => { const p = progressOf(t.items); return `<div><span>${esc(t.title)}</span><span class="muted">${p.learned}/${p.total}</span></div>${bar(p.learned, p.total)}`; }).join('')}</div>
  </section>`;
}

// ───────────────────────── Einstellungen ─────────────────────────
async function renderSettings() {
  const s = store.settings();
  const voices = courseVoices();
  const voiceKey = store.courseKey('voice', course.id);
  view.innerHTML = `
  <header class="page-head"><h1>Einstellungen</h1></header>

  <section class="card">
    <h2>🌍 Sprache</h2>
    <p class="muted small">Jede Sprache hat ihre eigenen Inhalte und ihren eigenen Lernfortschritt.</p>
    ${courseSwitch()}
  </section>

  ${installPrompt ? `<button class="banner" id="install">📲 Als App installieren</button>` : ''}

  <section class="card" id="sync-card"><h2>☁️ Synchronisation</h2><div id="sync-body" class="muted">Lade …</div></section>

  <section class="card form">
    <h2>Lernen</h2>
    <label>Tagesziel (Antworten)<select id="goal">${[10, 20, 30, 50, 80, 120].map(n => `<option ${n === s.goal ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label>Fragen pro Runde<select id="sessionLen">${[10, 15, 20, 30, 40].map(n => `<option ${n === s.sessionLen ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label>Neue Wörter pro Runde<select id="newPerSession">${[3, 5, 8, 10, 15, 20].map(n => `<option ${n === s.newPerSession ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <fieldset><legend>Übungsarten für Vokabeln</legend>
      <label class="check"><input type="checkbox" data-mode="type" ${s.modes.type ? 'checked' : ''}> ⌨️ Tippen (${course.baseName} → ${course.targetName})</label>
      <label class="check"><input type="checkbox" data-mode="mc" ${s.modes.mc ? 'checked' : ''}> ☑️ Multiple Choice</label>
      <label class="check"><input type="checkbox" data-mode="listen" ${s.modes.listen ? 'checked' : ''} ${ttsSupported() ? '' : 'disabled'}> 👂 Hören & schreiben</label>
      <label class="check"><input type="checkbox" data-mode="speak" ${s.modes.speak ? 'checked' : ''} ${recognitionSupported() ? '' : 'disabled'}> 🎤 Sprechen ${recognitionSupported() ? '' : '<small class="muted">(in diesem Browser nicht verfügbar)</small>'}</label>
    </fieldset>
    <fieldset><legend>„Neue Wörter“ kommen aus (${course.flag} ${course.name})</legend>
      <label class="check"><input type="checkbox" data-src="themes" ${newWordSources().includes('themes') ? 'checked' : ''}> ${esc(course.themesLabel)}</label>
      <div class="level-checks">${LEVELS.map(lv => `<label class="check"><input type="checkbox" data-src="${lv}" ${newWordSources().includes(lv) ? 'checked' : ''}> ${lv}</label>`).join('')}</div>
    </fieldset>
  </section>

  <section class="card form">
    <h2>Aussprache ${course.flag}</h2>
    <label>Stimme<select id="voice"><option value="">${esc(course.voiceHint)}</option>${voices.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === s[voiceKey] ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>
    <div>Sprechtempo<br><div class="course-switch" role="group" aria-label="Sprechtempo">${[[0.75, '🐢 Langsam'], [1, 'Normal'], [1.2, '🐇 Schnell']].map(([v, l]) => `<button type="button" class="cs-btn ${v === s.tempo ? 'active' : ''}" data-tempo="${v}" aria-pressed="${v === s.tempo}">${l}</button>`).join('')}</div></div>
    <label class="check"><input type="checkbox" id="autoSpeak" ${s.autoSpeak !== false ? 'checked' : ''}> Lösung automatisch vorlesen</label>
    <button class="btn" id="test-voice">🔊 Stimme testen</button>
  </section>

  <section class="card form">
    <h2>Darstellung</h2>
    <label>Design<select id="theme">
      <option value="auto" ${s.theme === 'auto' ? 'selected' : ''}>Wie System</option>
      <option value="light" ${s.theme === 'light' ? 'selected' : ''}>Hell</option>
      <option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>Dunkel</option>
    </select></label>
  </section>

  <section class="card form">
    <h2>Daten</h2>
    <div class="btn-row">
      <button class="btn" id="export">⬇️ Exportieren</button>
      <label class="btn file-btn">⬆️ Importieren<input type="file" id="import" accept="application/json,.json" hidden></label>
    </div>
    <button class="btn danger" id="reset">Fortschritt zurücksetzen</button>
  </section>
  <p class="muted small center">Sprachen lernen · Version ${window.APP_VERSION || ''}<br>
    ${COURSE_IDS.map(id => `${COURSES[id].flag} ${esc(COURSES[id].sources)}`).join('<br>')}</p>
  `;

  const num = id => $('#' + id).addEventListener('change', e => store.setSetting(id, +e.target.value));
  ['goal', 'sessionLen', 'newPerSession'].forEach(num);
  $$('[data-mode]').forEach(c => c.addEventListener('change', () => {
    store.setSetting('modes', { ...store.settings().modes, [c.dataset.mode]: c.checked });
  }));
  $$('[data-src]').forEach(c => c.addEventListener('change', () => {
    const chosen = $$('[data-src]').filter(x => x.checked).map(x => x.dataset.src);
    if (!chosen.length) { c.checked = true; toast('Mindestens eine Quelle muss ausgewählt sein.'); return; }
    store.setSetting(store.courseKey('newLevels', course.id), chosen);
  }));
  $('#voice').addEventListener('change', e => { store.setSetting(voiceKey, e.target.value); speak(course.voiceTest); });
  $$('[data-tempo]').forEach(b => b.addEventListener('click', () => {
    store.setSetting('tempo', +b.dataset.tempo);
    $$('[data-tempo]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    speak(course.voiceTest);
  }));
  $('#autoSpeak').addEventListener('change', e => store.setSetting('autoSpeak', e.target.checked));
  $('#test-voice').addEventListener('click', () => speak(course.testSentence));
  $('#theme').addEventListener('change', e => { store.setSetting('theme', e.target.value); applyTheme(); });
  $('#install')?.addEventListener('click', doInstall);

  $('#export').addEventListener('click', () => {
    const blob = new Blob([store.exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sprachen-fortschritt-${store.dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('#import').addEventListener('change', async e => {
    const f = e.target.files[0];
    if (!f) return;
    try { store.importData(await f.text()); toast('Fortschritt importiert und zusammengeführt ✓'); sync.scheduleSync(); renderSettings(); }
    catch (err) { toast('Import fehlgeschlagen: ' + err.message); }
  });
  $('#reset').addEventListener('click', async () => {
    if (!confirm('Wirklich den gesamten Lernfortschritt löschen? Das kann nicht rückgängig gemacht werden.')) return;
    store.resetProgress();
    await sync.overwriteRemote().catch(() => {});
    toast('Fortschritt zurückgesetzt');
    renderSettings();
  });

  renderSyncCard();
}

let syncCardRender = 0;
async function renderSyncCard() {
  const token = ++syncCardRender;
  if (!$('#sync-body')) return;
  if (!sync.syncConfigured()) {
    $('#sync-body').innerHTML = `<p>Noch nicht eingerichtet. Trage deine Supabase-URL und den Key in <code>config.js</code> ein, dann kannst du dich hier anmelden und deinen Fortschritt zwischen PC und Handy abgleichen.</p>`;
    return;
  }
  let user = null;
  try { user = await sync.currentUser(); } catch { /* offline */ }
  const body = $('#sync-body');
  if (!body || token !== syncCardRender) return; // inzwischen neu gezeichnet
  const notice = authNotice ? `<p class="notice ${authNotice.ok ? 'ok' : 'bad'}">${esc(authNotice.text)}</p>` : '';
  if (user && passwordRecovery) {
    body.innerHTML = `${notice}
      <p>Neues Passwort für <b>${esc(user.email)}</b> festlegen:</p>
      <form id="newpw" class="form">
        <label>Neues Passwort<input type="password" name="password" required minlength="6" autocomplete="new-password"></label>
        <label>Wiederholen<input type="password" name="password2" required minlength="6" autocomplete="new-password"></label>
        <div class="btn-row"><button class="btn primary">Passwort speichern</button><button type="button" class="btn ghost" id="pw-cancel">Abbrechen</button></div>
        <p class="warn small" id="pw-err"></p>
      </form>`;
    $('#pw-cancel').addEventListener('click', () => { setPasswordRecovery(false); authNotice = null; renderSyncCard(); });
    $('#newpw').addEventListener('submit', async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      if (f.get('password') !== f.get('password2')) { $('#pw-err').textContent = 'Die beiden Passwörter stimmen nicht überein.'; return; }
      const btn = $('#newpw button');
      btn.disabled = true;
      try {
        await sync.updatePassword(f.get('password'));
        setPasswordRecovery(false);
        authNotice = null;
        toast('Neues Passwort gespeichert ✓ Du bist angemeldet.');
        renderSyncCard();
      } catch (err) { $('#pw-err').textContent = err.message; btn.disabled = false; }
    });
    return;
  }
  if (user) {
    const last = store.meta('lastSync');
    body.innerHTML = `${notice}
      <p>Angemeldet als <b>${esc(user.email)}</b></p>
      <p class="muted small" id="last-sync">${last ? 'Zuletzt synchronisiert: ' + new Date(last).toLocaleString('de-AT') : 'Noch nicht synchronisiert'}</p>
      <div class="btn-row"><button class="btn primary" id="sync-now">🔄 Jetzt synchronisieren</button><button class="btn ghost" id="logout">Abmelden</button></div>
      <button class="btn ghost sm" id="change-pw">Passwort ändern</button>`;
    $('#change-pw').addEventListener('click', () => { setPasswordRecovery(true); authNotice = null; renderSyncCard(); });
    $('#sync-now').addEventListener('click', async e => {
      e.target.disabled = true;
      try { await sync.syncNow(); toast('Synchronisiert ✓'); renderSyncCard(); }
      catch (err) { toast('Sync fehlgeschlagen: ' + err.message, 5000); e.target.disabled = false; }
    });
    $('#logout').addEventListener('click', async () => { await sync.signOut(); renderSyncCard(); });
  } else {
    body.innerHTML = `${notice}
      <p class="muted">Melde dich an, um deinen Fortschritt auf allen Geräten zu haben.</p>
      <form id="login" class="form">
        <label>E-Mail<input type="email" name="email" required autocomplete="email" autocapitalize="off" spellcheck="false"></label>
        <label>Passwort<input type="password" name="password" required minlength="6" autocomplete="current-password"></label>
        <div class="btn-row"><button class="btn primary" value="in">Anmelden</button><button class="btn" value="up">Registrieren</button></div>
        <p class="warn small" id="login-err"></p>
        <button type="button" class="btn ghost sm" id="forgot">Passwort vergessen?</button>
      </form>
      <form id="code-form" class="form" hidden>
        <label>Code aus der Mail <small class="muted">(falls die Mail einen Code statt/neben dem Link enthält)</small>
          <input name="code" inputmode="numeric" autocomplete="one-time-code" required minlength="6" maxlength="10"></label>
        <button class="btn">Code bestätigen</button>
        <p class="warn small" id="code-err"></p>
      </form>`;
    $('#code-form').addEventListener('submit', async e => {
      e.preventDefault();
      const btn = $('#code-form button');
      btn.disabled = true;
      $('#code-err').textContent = '';
      try {
        await sync.verifyRecoveryCode($('#login').email.value, new FormData(e.target).get('code'));
        setPasswordRecovery(true);
        authNotice = { ok: true, text: 'Code bestätigt – lege jetzt ein neues Passwort fest.' };
        renderSyncCard();
      } catch (err) { $('#code-err').textContent = err.message; btn.disabled = false; }
    });
    $('#forgot').addEventListener('click', async e => {
      const email = $('#login').email.value.trim();
      if (!email || !$('#login').email.checkValidity()) { $('#login-err').textContent = 'Gib oben deine E-Mail-Adresse ein und tippe dann nochmal auf „Passwort vergessen?“.'; $('#login').email.focus(); return; }
      e.target.disabled = true;
      try {
        await sync.requestPasswordReset(email);
        $('#login-err').textContent = `Mail an ${email} ist unterwegs (auch im Spam nachsehen). Öffne den Link darin auf diesem Gerät – oder gib unten den Code aus der Mail ein.`;
        $('#code-form').hidden = false;
      } catch (err) { $('#login-err').textContent = err.message; }
      e.target.disabled = false;
    });
    $('#login').addEventListener('submit', async e => {
      e.preventDefault();
      const mode = e.submitter?.value || 'in';
      const f = new FormData(e.target);
      const btns = $$('#login button');
      btns.forEach(b => b.disabled = true);
      $('#login-err').textContent = '';
      try {
        if (mode === 'up') {
          const r = await sync.signUp(f.get('email'), f.get('password'));
          if (r === 'confirm') { $('#login-err').textContent = 'Fast geschafft! Bitte bestätige deine E-Mail-Adresse über den Link in der Mail und melde dich dann hier an.'; btns.forEach(b => b.disabled = false); return; }
        } else {
          await sync.signIn(f.get('email'), f.get('password'));
        }
        toast('Angemeldet und synchronisiert ✓');
        renderSyncCard();
      } catch (err) {
        $('#login-err').textContent = err.message;
        btns.forEach(b => b.disabled = false);
      }
    });
  }
}

// ───────────────────────── Sprache (Kurs) ─────────────────────────
function courseSwitch() {
  return `<div class="course-switch" role="group" aria-label="Sprache wählen">${COURSE_IDS.map(id => {
    const c = COURSES[id];
    return `<button type="button" class="cs-btn ${id === course.id ? 'active' : ''}" data-course="${id}" aria-pressed="${id === course.id}">${c.flag} ${c.name}</button>`;
  }).join('')}</div>`;
}

async function applyCourse(id) {
  const c = await setCourse(id);
  setSpeechLanguage(c.speech, c.id);
  document.title = c.title;
  const brand = $('#brand-name');
  if (brand) brand.textContent = `${c.flag} ${c.name}`;
  return c;
}

async function switchCourse(id) {
  if (id === course.id || !COURSES[id]) return;
  if (session) session = null;
  try {
    await applyCourse(id);
  } catch (e) {
    toast('Sprache konnte nicht geladen werden (offline?).', 4000);
    return;
  }
  store.setSetting('course', id);
  toast(`${COURSES[id].flag} ${COURSES[id].name}`);
  route();
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-course]');
  if (b) switchCourse(b.dataset.course);
});

// ───────────────────────── Theme, Installation, Service Worker ─────────────────────────
function applyTheme() {
  const t = store.settings().theme;
  if (t === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = t;
}

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installPrompt = e;
  if (['#/', '', '#/settings'].includes(location.hash)) route();
});
window.addEventListener('appinstalled', () => { installPrompt = null; toast('App installiert 🎉'); });

async function doInstall() {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  route();
}

// Lokal (Entwicklung) ohne Service Worker, damit Änderungen sofort sichtbar sind – außer mit ?sw
const devHost = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !location.search.includes('sw');
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !devHost) {
  navigator.serviceWorker.register('./sw.js').then(reg => {
    const offer = w => {
      const t = document.createElement('div');
      t.className = 'toast show update';
      t.innerHTML = 'Neue Version verfügbar <button class="btn sm primary">Aktualisieren</button>';
      t.querySelector('button').addEventListener('click', () => w.postMessage('skipWaiting'));
      document.body.appendChild(t);
    };
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w);
      });
    });
  });
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
}

// Sync beim Start und beim Verlassen der App
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') sync.syncNow().catch(() => {});
  else sync.scheduleSync(500);
});

store.onChange(() => {
  const t = store.today();
  const badge = $('#today-badge');
  if (badge) badge.textContent = t.n ? t.n : '';
});

applyTheme();
try {
  await applyCourse(store.settings().course || 'en');
} catch (e) {
  console.warn('Kurs konnte nicht geladen werden', e);
  await applyCourse('en');
}
ready = true;
route();
// nach erfolgreichem Start-Sync aktuelle Ansicht auffrischen (außer mitten in einer Runde)
setTimeout(async () => {
  if (!sync.syncConfigured()) return;
  try {
    if (await sync.syncNow() === 'ok' && location.hash !== '#/session') {
      // die Sprache kann sich durch den Sync (anderes Gerät) geändert haben
      const want = store.settings().course || 'en';
      if (want !== course.id) await applyCourse(want);
      route();
    }
  } catch { /* offline */ }
}, 1200);

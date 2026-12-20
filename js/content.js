// Baut aus den Daten des aktiven Kurses einen Index aller lernbaren Elemente.
// Die exportierten `let`-Variablen sind Live-Bindings: nach setCourse() sehen alle Module die neuen Werte.
import { COURSES } from './courses.js';
import { customWords } from './store.js';

// fold: Akzente entfernen (nur Spanisch – englische IDs bleiben unverändert, sonst ginge Fortschritt verloren)
function slug(s, fold = false) {
  let t = s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  if (fold) t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return t.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const POS_LABEL = { n: 'Nomen', v: 'Verb', adj: 'Adjektiv', adv: 'Adverb', phr: 'Ausdruck', num: 'Zahl' };

const LEVEL_INFO = {
  A1: ['Anfänger', '🌱'], A2: ['Grundlagen', '🌿'], B1: ['Mittelstufe', '🌳'],
  B2: ['Gute Mittelstufe', '⛰️'], C1: ['Fortgeschritten', '🚀'], C2: ['Nahezu muttersprachlich', '👑'],
};

// Themen, unter die die Niveau-Wörter einsortiert werden (Buchstabe = Code in level-topics)
const TOPIC_OF_CODE = {
  W: 'work', A: 'everyday', G: 'feelings', D: 'discussion', R: 'travel', H: 'health', T: 'tech', M: 'money',
  E: 'food', N: 'nature', P: 'people', K: 'clothes', B: 'education', F: 'leisure', C: 'culture', S: 'society', X: 'general',
};
const STANDARD_TOPICS = [
  { id: 'work', name: 'Arbeit & Business', icon: '💼' },
  { id: 'everyday', name: 'Alltag & Wohnen', icon: '🏠' },
  { id: 'feelings', name: 'Gefühle & Charakter', icon: '💬' },
  { id: 'discussion', name: 'Sprache & Diskussion', icon: '🗣️' },
  { id: 'travel', name: 'Reisen & Verkehr', icon: '✈️' },
  { id: 'health', name: 'Gesundheit & Körper', icon: '🩺' },
  { id: 'tech', name: 'Technik & Internet', icon: '💻' },
  { id: 'money', name: 'Geld & Einkaufen', icon: '💶' },
  { id: 'food', name: 'Essen & Trinken', icon: '🍽️' },
  { id: 'nature', name: 'Natur, Tiere & Umwelt', icon: '🌍' },
  { id: 'people', name: 'Menschen & Beziehungen', icon: '👨‍👩‍👧' },
  { id: 'clothes', name: 'Kleidung & Aussehen', icon: '👕' },
  { id: 'education', name: 'Schule & Wissenschaft', icon: '🎓' },
  { id: 'leisure', name: 'Freizeit & Sport', icon: '⚽' },
  { id: 'culture', name: 'Kunst, Kultur & Medien', icon: '🎨' },
  { id: 'society', name: 'Politik, Gesellschaft & Recht', icon: '🏛️' },
  { id: 'general', name: 'Allgemeiner Wortschatz', icon: '📖' },
];
const STANDARD_NAME = Object.fromEntries(STANDARD_TOPICS.map(t => [t.id, t.name]));

// ── Live-Bindings des aktiven Kurses ──
export let course = COURSES.en;
export let LEVELS = [];
export let categories = [];        // handverlesene Themen
export let levelCategories = [];   // Wortschatz nach Niveau
export let groups = [];
export let topics = [];
let mergedThemes = [];
let byId = new Map();
let synonymIndex = null;

const loaded = new Map();

export async function setCourse(id) {
  const c = COURSES[id] || COURSES.en;
  if (!loaded.has(c.id)) loaded.set(c.id, build(c, await c.load()));
  const b = loaded.get(c.id);
  course = c;
  ({ LEVELS, categories, levelCategories, groups, topics, mergedThemes, byId } = b);
  synonymIndex = null;
  return c;
}

function build(c, data) {
  const P = c.prefix;
  const fold = !!P;
  // Übersetzung der Beispielsätze (nur Kurse mit Ausgangssprache ≠ Deutsch)
  const exTrMap = new Map((data.exampleTranslations || '').split('\n').filter(Boolean).map(l => l.split('\t')));
  const exTr = ex => (ex && exTrMap.get(ex)) || '';
  const categories = (data.vocabCategories || []).map(cat => ({
    id: cat.id,
    name: cat.name,
    icon: cat.icon,
    words: cat.words.map(([de, en, ex, note]) => ({ id: `${P}v:${cat.id}:${slug(de, fold)}`, kind: 'vocab', cat: cat.id, de, en, ex, exTr: exTr(ex), note })),
  }));

  const LEVELS = data.LEVELS || [];
  const levelCategories = LEVELS.map(lv => {
    const id = 'lv-' + lv.toLowerCase();
    const examples = (data.levelExamples?.[lv] || '').split('\n');
    return {
      id, level: lv, name: `${lv} · ${LEVEL_INFO[lv][0]}`, icon: LEVEL_INFO[lv][1],
      words: (data.levelLists?.[lv] || '').split('\n').filter(Boolean).map((line, i) => {
        const [en, pos, de] = line.split('\t');
        return { id: `${P}l:${lv}:${slug(en, fold)}:${pos}`, kind: 'vocab', cat: id, level: lv, de, en, pos, ex: examples[i] || '', exTr: exTr(examples[i]) };
      }),
    };
  });

  const topics = (data.grammarTopics || []).map(t => ({
    ...t,
    items: t.ex.map((e, i) => ({ ...e, id: `${P}g:${t.id}:${i}`, kind: 'grammar', topic: t.id })),
  }));

  // Themen = handverlesene Kategorien + Standardthemen, in die die Niveau-Wörter einsortiert werden
  const themes = categories.map(cat => ({ ...cat, name: STANDARD_NAME[cat.id] || cat.name, words: [...cat.words] }));
  for (const t of STANDARD_TOPICS) if (!themes.some(x => x.id === t.id)) themes.push({ ...t, words: [] });
  const byTopic = new Map(themes.map(t => [t.id, t]));
  for (const lc of levelCategories) {
    const codes = data.levelTopics?.[lc.level] || '';
    lc.words.forEach((w, i) => {
      const t = byTopic.get(TOPIC_OF_CODE[codes[i]] || 'general');
      w.topic = t.id;
      t.words.push(w);
    });
  }
  const mergedThemes = themes.filter(t => t.words.length);
  for (const t of mergedThemes) t.mixed = t.words.some(w => w.level);

  const byId = new Map();
  for (const cat of [...categories, ...levelCategories]) for (const w of cat.words) byId.set(w.id, w);
  for (const t of topics) for (const it of t.items) byId.set(it.id, it);

  return { LEVELS, categories, levelCategories, groups: data.grammarGroups || [], topics, mergedThemes, byId };
}

export function customCategory() {
  return {
    id: 'custom', name: 'Meine Wörter', icon: '⭐',
    words: customWords(course.id).map(w => ({ id: w.id, kind: 'vocab', cat: 'custom', de: w.de, en: w.en, ex: w.ex })),
  };
}

// Nur die handverlesenen Themen-Wörter (ohne Niveau-Listen), z. B. für die Quelle „Themen“ bei „Neue Wörter“
export function curatedWords() { return [...categories, customCategory()].flatMap(c => c.words); }

export function themeCategories() { return [...mergedThemes, customCategory()]; }

// Für Nachschlagen per ID (Themen und Niveaus überlappen – nicht zum Zählen verwenden!)
export function allCategories() {
  return [...themeCategories(), ...levelCategories];
}

export function getItem(id) {
  if (byId.has(id)) return byId.get(id);
  return customCategory().words.find(w => w.id === id) || null;
}

export function getCategory(id) { return allCategories().find(c => c.id === id); }
export function getTopic(id) { return topics.find(t => t.id === id); }

// Jedes Wort genau einmal
export function allVocab() { return [...curatedWords(), ...levelCategories.flatMap(c => c.words)]; }
export function allGrammar() { return topics.flatMap(t => t.items); }
export function allItems() { return [...allVocab(), ...allGrammar()]; }

// Alle Lösungen mit gleicher Bedeutung in der Ausgangssprache gelten als richtig
// (z. B. „Fahrrad“ → bicycle und bike). Verglichen werden die einzelnen Bedeutungen
// („Fahrrad, Rad“ → „Fahrrad“, „Rad“), aber nur innerhalb derselben Wortart.
const deParts = s => s.toLowerCase().split(/\s*[,;]\s*/).map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
export function acceptedAnswers(item) {
  if (!synonymIndex) {
    synonymIndex = new Map();
    for (const c of [...categories, ...levelCategories]) for (const w of c.words) {
      for (const p of deParts(w.de)) {
        const k = (w.pos || '') + '|' + p;
        if (!synonymIndex.has(k)) synonymIndex.set(k, new Set());
        synonymIndex.get(k).add(w.en);
      }
    }
  }
  const set = new Set([item.en]);
  for (const p of deParts(item.de)) for (const en of synonymIndex.get((item.pos || '') + '|' + p) || []) set.add(en);
  return [...set].join(' / ');
}

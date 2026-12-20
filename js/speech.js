// Sprachausgabe (Text-to-Speech) und Spracherkennung über die Web Speech API – für die Sprache des aktiven Kurses.
import { settings, courseKey } from './store.js';

const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;

// Aktive Sprache: bevorzugte Varianten, z. B. ['en-GB', 'en-US'] oder ['es-ES']
let langs = ['en-GB', 'en-US'];
let courseId = 'en';
export function setSpeechLanguage(preferred, course) {
  langs = preferred;
  courseId = course;
}

const base = () => langs[0].split('-')[0];

export function ttsSupported() { return !!synth; }

// Alle Stimmen der aktiven Sprache (z. B. alle en-* oder es-*)
export function courseVoices() {
  if (!synth) return [];
  const prefix = new RegExp('^' + base() + '[-_]', 'i');
  return synth.getVoices().filter(v => prefix.test(v.lang));
}
if (synth) synth.addEventListener?.('voiceschanged', () => {});

function pickVoice() {
  const wanted = settings()[courseKey('voice', courseId)];
  const list = courseVoices();
  const norm = l => l.replace('_', '-').toLowerCase();
  const found = list.find(v => v.voiceURI === wanted);
  if (found) return found;
  for (const l of langs) {
    const v = list.find(x => norm(x.lang) === l.toLowerCase() && /natural|online|google/i.test(x.name))
      || list.find(x => norm(x.lang) === l.toLowerCase());
    if (v) return v;
  }
  return list[0];
}

export function speak(text, rate) {
  if (!synth || !text) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = langs[0];
  u.rate = rate ?? settings().rate ?? 0.95;
  synth.speak(u);
}

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export function recognitionSupported() { return !!Recognition; }

// Startet die Spracherkennung, liefert ein Promise mit den erkannten Varianten.
export function listen() {
  return new Promise((resolve, reject) => {
    if (!Recognition) return reject(new Error('Spracherkennung wird von diesem Browser nicht unterstützt.'));
    const rec = new Recognition();
    const v = pickVoice();
    const vl = v?.lang?.replace('_', '-');
    rec.lang = vl && langs.some(l => l.toLowerCase() === vl.toLowerCase()) ? vl : langs[0];
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    let done = false;
    rec.onresult = e => {
      done = true;
      const alts = [];
      for (const r of e.results) for (const a of r) alts.push(a.transcript);
      resolve(alts);
    };
    rec.onerror = e => {
      if (done) return;
      done = true;
      const msg = {
        'not-allowed': 'Mikrofon-Zugriff wurde verweigert.',
        'no-speech': 'Ich habe nichts gehört – versuch es nochmal.',
        'network': 'Spracherkennung braucht eine Internetverbindung.',
        'audio-capture': 'Kein Mikrofon gefunden.',
      }[e.error] || 'Spracherkennung fehlgeschlagen (' + e.error + ').';
      reject(new Error(msg));
    };
    rec.onend = () => { if (!done) { done = true; reject(new Error('Ich habe nichts gehört – versuch es nochmal.')); } };
    rec.start();
  });
}

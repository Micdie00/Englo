// Kurse (Zielsprachen). Jeder Kurs bringt eigene Inhalte, Texte, Stimme und ID-Präfix mit.
// Interne Feldnamen der Vokabeln: `de` = Ausgangssprache (wird gefragt), `en` = Zielsprache (Antwort).

export const COURSES = {
  en: {
    id: 'en',
    flag: '🇬🇧',
    name: 'Englisch',
    title: 'Englisch lernen',
    lang: 'en',                    // Antwortprüfung
    speech: ['en-GB', 'en-US'],    // bevorzugte Stimmen / Spracherkennung
    voiceHint: 'Automatisch (britisch bevorzugt)',
    prefix: '',                    // ID-Präfix für Fortschritt (Englisch ohne – bestehende Daten bleiben gültig)
    baseName: 'Deutsch',
    targetName: 'Englisch',
    ins: 'ins Englische',
    auf: 'auf Englisch',
    wordAdj: 'das englische Wort',
    tensesLabel: 'Tenses-Training',
    tensesSub: 'Gemischte Übungen zu allen Zeitformen',
    tensesHead: 'Zeitformen',
    defaultNewLevels: ['themes', 'B1', 'B2', 'C1'],
    themesLabel: 'Handverlesene Themen-Wörter (Phrasal Verbs, False Friends, Redewendungen …)',
    sources: 'Wortlisten: CEFR-J Wordlist 1.5 (Yukio Tono, Tokyo University of Foreign Studies) · Octanove Vocabulary Profile C1/C2 (Octanove Labs, CC BY-SA 4.0) · deutsche Übersetzungen eigens erstellt',
    testSentence: "I've been learning English for years, and I'm getting better every day.",
    voiceTest: 'Hello! How are you today?',
    accents: null,
    load: () => import('./data/course-en.js'),
  },
  es: {
    id: 'es',
    flag: '🇪🇸',
    name: 'Spanisch',
    title: 'Spanisch lernen',
    lang: 'es',
    speech: ['es-ES'],
    voiceHint: 'Automatisch (Spanien bevorzugt)',
    prefix: 'es:',
    baseName: 'Englisch',
    targetName: 'Spanisch',
    ins: 'ins Spanische',
    auf: 'auf Spanisch',
    wordAdj: 'das spanische Wort',
    tensesLabel: 'Zeiten-Training',
    tensesSub: 'Präsens, Perfekt, Indefinido & Co. gemischt',
    tensesHead: 'Zeiten (tiempos verbales)',
    defaultNewLevels: ['themes', 'A1', 'A2'],
    themesLabel: 'Handverlesene Wörter (Nützliche Sätze, False Friends)',
    sources: 'Spanisch-Wortschatz A1–B1, Übersetzungen und Beispielsätze für diese App erstellt (Niveau-Einteilung angelehnt an übliche A1–B1-Lehrpläne)',
    testSentence: '¡Hola! Estoy aprendiendo español y cada día lo hablo un poco mejor.',
    voiceTest: '¡Hola! ¿Qué tal estás?',
    accents: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
    load: () => import('./data/course-es.js'),
  },
};

export const COURSE_IDS = Object.keys(COURSES);

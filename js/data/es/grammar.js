// Spanish grammar for beginners (Spain). Explanations in English, exercises English → Spanish.
// Exercise types as in the English course: gap, mc, fix, tr.
// Accepted answers are written with accents – missing accents are tolerated by the checker (with a hint).
// Only append exercises at the end of a topic: the ID is the position.

export const grammarGroups = [
  { id: 'basics', name: 'Grundlagen' },
  { id: 'tenses', name: 'Zeiten (tiempos verbales)' },
  { id: 'pitfalls', name: 'Typische Stolpersteine' },
];

export const grammarTopics = [
  // ───────────────────────── BASICS ─────────────────────────
  {
    id: 'alphabet-sounds', group: 'basics', title: 'Alphabet & pronunciation', level: 'A1',
    explain: `
<p>Spanish is written almost exactly as it is spoken – once you know a few rules you can read any word aloud.</p>
<table>
<tr><th>Letter</th><th>Name</th><th>Sound</th><th>Example</th></tr>
<tr><td>a e i o u</td><td>a, e, i, o, u</td><td>short, clear vowels (never »ei« or »ou«)</td><td><i>casa, mesa, libro</i></td></tr>
<tr><td>b / v</td><td>be / uve</td><td>both sound the same, like a soft b</td><td><i>vino, bien</i></td></tr>
<tr><td>c</td><td>ce</td><td>k before a/o/u; <b>th</b> (as in »think«) before e/i in Spain</td><td><i>casa, cena, cine</i></td></tr>
<tr><td>z</td><td>zeta</td><td><b>th</b> as in »think« (Spain)</td><td><i>zapato, Zaragoza</i></td></tr>
<tr><td>g</td><td>ge</td><td>g before a/o/u; like German <b>ch</b> (»Bach«) before e/i</td><td><i>gato, gente</i></td></tr>
<tr><td>gue / gui</td><td></td><td>hard g, u is silent</td><td><i>guitarra, guerra</i></td></tr>
<tr><td>j</td><td>jota</td><td>like German <b>ch</b> (»Bach«)</td><td><i>jamón, Juan</i></td></tr>
<tr><td>h</td><td>hache</td><td><b>always silent</b></td><td><i>hola, hotel</i></td></tr>
<tr><td>ch</td><td></td><td>as in English »church«</td><td><i>chocolate, noche</i></td></tr>
<tr><td>ll</td><td></td><td>like English y in »yes«</td><td><i>llamar, calle</i></td></tr>
<tr><td>ñ</td><td>eñe</td><td>like »ny« in »canyon«</td><td><i>España, mañana</i></td></tr>
<tr><td>qu</td><td>cu</td><td>k, u is silent (only que, qui)</td><td><i>queso, quiero</i></td></tr>
<tr><td>r / rr</td><td>ere / erre</td><td>tapped r; <b>rr</b> and r at the start of a word: strongly rolled</td><td><i>pero</i> vs. <i>perro</i>, <i>Roma</i></td></tr>
<tr><td>s</td><td>ese</td><td>always voiceless (like ss)</td><td><i>casa, rosa</i></td></tr>
<tr><td>y</td><td>i griega / ye</td><td>like English y in »yes«; alone (»and«) like i</td><td><i>yo, playa</i></td></tr>
</table>
<h4>Word stress</h4>
<ul>
<li>Words ending in a vowel, <b>-n</b> or <b>-s</b>: stress on the second-to-last syllable: <i>ca<b>sa</b>, ha<b>blan</b></i></li>
<li>Words ending in another consonant: stress on the last syllable: <i>ha<b>blar</b>, ciu<b>dad</b></i></li>
<li>A written accent (<i>tilde</i>) marks every exception: <i>ca<b>fé</b>, <b>mú</b>sica, ca<b>ción</b></i></li>
</ul>
<p>Questions and exclamations start with an upside-down mark: <b>¿</b>…? and <b>¡</b>…!</p>`,
    ex: [
      { t: 'mc', q: "How is the h in »hola« pronounced?", o: ["silent", "like English h", "like ch in Bach"], c: 0, ex: "h is always silent." },
      { t: 'mc', q: "Which letter sounds like ch in German »Bach«?", o: ["j", "h", "ch"], c: 0, ex: "j (jota): jamón." },
      { t: 'mc', q: "»vino« and »bino« sound …", o: ["the same", "different"], c: 0, ex: "b and v are pronounced the same." },
      { t: 'mc', q: "How is »ll« in »calle« pronounced (Spain)?", o: ["like y in yes", "like double l", "like j in jam"], c: 0, ex: "ll ≈ y." },
      { t: 'mc', q: "In »cine« (Spain), the c sounds like …", o: ["th in think", "k", "s in sun"], c: 0, ex: "c before e/i = th in Spain." },
      { t: 'mc', q: "In »casa«, the c sounds like …", o: ["k", "th in think", "s"], c: 0, ex: "c before a/o/u = k." },
      { t: 'mc', q: "In »gente«, the g sounds like …", o: ["ch in Bach", "g in go"], c: 0, ex: "g before e/i = like j." },
      { t: 'mc', q: "In »guitarra«, the u is …", o: ["silent", "pronounced like w"], c: 0, ex: "gui / gue: u is silent." },
      { t: 'mc', q: "»pero« (but) vs. »perro« (dog): the difference is …", o: ["a single tap vs. a rolled r", "no difference"], c: 0, ex: "rr is strongly rolled." },
      { t: 'mc', q: "What is the Spanish name of the letter H?", o: ["hache", "ha", "jota"], c: 0, ex: "H = hache." },
      { t: 'mc', q: "What is the Spanish name of the letter J?", o: ["jota", "ji", "ye"], c: 0, ex: "J = jota." },
      { t: 'mc', q: "What is the Spanish name of the letter V?", o: ["uve", "ve", "fau"], c: 0, ex: "V = uve (in Spain)." },
      { t: 'mc', q: "What is the Spanish name of the letter Y?", o: ["i griega / ye", "ípsilon", "yota"], c: 0, ex: "Y = i griega or ye." },
      { t: 'mc', q: "Where is the stress in »hablan«?", o: ["HA-blan", "ha-BLAN"], c: 0, ex: "Ends in -n → second-to-last syllable." },
      { t: 'mc', q: "Where is the stress in »ciudad«?", o: ["ciu-DAD", "CIU-dad"], c: 0, ex: "Ends in a consonant (not n/s) → last syllable." },
      { t: 'mc', q: "Which word needs a written accent?", o: ["cafe → café", "casa → cása", "mesa → mésa"], c: 0, ex: "café is stressed on the last syllable although it ends in a vowel." },
      { t: 'gap', q: "Spell the letter: Z = ___", a: ["zeta"], ex: "Z = zeta." },
      { t: 'gap', q: "Spell the letter: Ñ = ___", a: ["eñe"], ex: "Ñ = eñe." },
      { t: 'gap', q: "Spell the letter: Q = ___", a: ["cu"], ex: "Q = cu." },
      { t: 'gap', q: "Spell the letter: G = ___", a: ["ge"], ex: "G = ge." },
      { t: 'fix', q: "Como te llamas?", a: ["¿Cómo te llamas?"], ex: "Questions start with ¿ and the question word cómo has an accent." },
      { t: 'tr', q: "How do you spell it?", a: ["¿Cómo se escribe?"], ex: "escribir = to write / to spell." },
    ]
  },
  {
    id: 'numbers', group: 'basics', title: 'Numbers, years, prices & time', level: 'A1',
    explain: `
<table>
<tr><th></th><th></th><th></th></tr>
<tr><td>0 cero</td><td>10 diez</td><td>20 veinte</td></tr>
<tr><td>1 uno</td><td>11 once</td><td>21 veintiuno</td></tr>
<tr><td>2 dos</td><td>12 doce</td><td>22 veintidós</td></tr>
<tr><td>3 tres</td><td>13 trece</td><td>23 veintitrés</td></tr>
<tr><td>4 cuatro</td><td>14 catorce</td><td>30 treinta</td></tr>
<tr><td>5 cinco</td><td>15 quince</td><td>40 cuarenta</td></tr>
<tr><td>6 seis</td><td>16 dieciséis</td><td>50 cincuenta</td></tr>
<tr><td>7 siete</td><td>17 diecisiete</td><td>60 sesenta</td></tr>
<tr><td>8 ocho</td><td>18 dieciocho</td><td>70 setenta</td></tr>
<tr><td>9 nueve</td><td>19 diecinueve</td><td>80 ochenta · 90 noventa</td></tr>
</table>
<h4>Rules</h4>
<ul>
<li>16–29 are <b>one word</b>: <i>dieciséis, veinticinco</i>. From 31 on with <b>y</b>: <i>treinta <b>y</b> uno, noventa <b>y</b> nueve</i> (only between tens and units!).</li>
<li><b>uno</b> becomes <b>un</b> before a masculine noun and <b>una</b> before a feminine one: <i>veintiún años, treinta y una personas</i>.</li>
<li><b>100 = cien</b>, but 101–199 = <b>ciento</b> …: <i>ciento uno, ciento cincuenta</i> (never »ciento y«).</li>
<li>200–900 agree with the noun: <i>doscient<b>os</b> euros, doscient<b>as</b> personas</i>. Irregular: <b>quinientos</b> (500), <b>setecientos</b> (700), <b>novecientos</b> (900).</li>
<li><b>mil</b> = 1,000 (never »un mil«), <i>dos mil</i>. <b>un millón de</b> + noun: <i>un millón de personas</i>.</li>
<li>Years are read as normal numbers: 1995 = <i>mil novecientos noventa y cinco</i>, 2025 = <i>dos mil veinticinco</i>.</li>
<li>Spain writes decimals with a comma and thousands with a point: <i>1.500,50 €</i>.</li>
</ul>
<h4>Time</h4>
<p><i>¿Qué hora es?</i> – <b>Es la una</b> (1:00) · <b>Son las dos</b> (2:00) · <i>Son las tres <b>y cuarto</b></i> (3:15) · <i>Son las cuatro <b>y media</b></i> (4:30) · <i>Son las seis <b>menos cuarto</b></i> (5:45) · <i>a las ocho</i> (at eight).</p>
<h4>Ordinals</h4>
<p><i>primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo</i> – before a masculine noun: <b>primer</b> piso, <b>tercer</b> día. Dates use cardinal numbers: <i>el cinco de mayo</i> (but often <i>el primero de mayo</i>).</p>`,
    ex: [
      { t: 'gap', q: "15 = ___", a: ["quince"], ex: "15 = quince." },
      { t: 'gap', q: "17 = ___", a: ["diecisiete"], ex: "16–19: one word with dieci-." },
      { t: 'gap', q: "22 = ___", a: ["veintidós"], ex: "21–29: one word; 22 has an accent." },
      { t: 'gap', q: "26 = ___", a: ["veintiséis"], ex: "veintiséis (with accent)." },
      { t: 'gap', q: "34 = ___", a: ["treinta y cuatro"], ex: "From 31 on: tens + y + units." },
      { t: 'gap', q: "57 = ___", a: ["cincuenta y siete"], ex: "cincuenta y siete." },
      { t: 'gap', q: "68 = ___", a: ["sesenta y ocho"], ex: "sesenta y ocho." },
      { t: 'gap', q: "73 = ___", a: ["setenta y tres"], ex: "setenta y tres." },
      { t: 'gap', q: "99 = ___", a: ["noventa y nueve"], ex: "noventa y nueve." },
      { t: 'gap', q: "100 = ___", a: ["cien"], ex: "Exactly 100 = cien." },
      { t: 'gap', q: "105 = ___", a: ["ciento cinco"], ex: "101–199 = ciento …" },
      { t: 'gap', q: "500 = ___", a: ["quinientos"], ex: "Irregular: quinientos." },
      { t: 'gap', q: "700 = ___", a: ["setecientos"], ex: "Irregular: setecientos." },
      { t: 'gap', q: "1000 = ___", a: ["mil"], ex: "mil (never un mil)." },
      { t: 'gap', q: "Tengo ___ años. (21)", a: ["veintiún"], ex: "Before a masculine noun: veintiún años." },
      { t: 'gap', q: "Hay ___ personas. (200)", a: ["doscientas"], ex: "persona is feminine → doscientas." },
      { t: 'gap', q: "Vivo en el ___ piso. (1st)", a: ["primer"], ex: "primero → primer before a masculine noun." },
      { t: 'gap', q: "Es la ___ calle a la derecha. (3rd)", a: ["tercera"], ex: "calle is feminine → tercera." },
      { t: 'mc', q: "1:00 → ___", o: ["Es la una.", "Son las una.", "Es uno."], c: 0, ex: "Only for one o'clock: es la una." },
      { t: 'mc', q: "3:30 → Son las tres y ___.", o: ["media", "medio", "treinta y"], c: 0, ex: "y media = half past." },
      { t: 'mc', q: "5:45 → Son las seis ___ cuarto.", o: ["menos", "y", "para"], c: 0, ex: "menos cuarto = quarter to." },
      { t: 'mc', q: "150 € → ___ euros", o: ["ciento cincuenta", "cien cincuenta", "ciento y cincuenta"], c: 0, ex: "ciento + cincuenta, no y." },
      { t: 'mc', q: "1995 → ___", o: ["mil novecientos noventa y cinco", "diecinueve noventa y cinco", "un mil nuevecientos noventa y cinco"], c: 0, ex: "Years are read as one number; 900 = novecientos." },
      { t: 'mc', q: "There are a million people. → Hay ___ personas.", o: ["un millón de", "un millón", "mil millones"], c: 0, ex: "un millón de + noun." },
      { t: 'fix', q: "Tengo veinte y cinco años.", a: ["Tengo veinticinco años."], ex: "21–29 are written as one word." },
      { t: 'fix', q: "Cuesta un mil euros.", a: ["Cuesta mil euros."], ex: "mil, never un mil." },
      { t: 'fix', q: "Hay cien y diez personas.", a: ["Hay ciento diez personas."], ex: "110 = ciento diez." },
      { t: 'tr', q: "It's half past two.", a: ["Son las dos y media."], ex: "Son las dos y media." },
      { t: 'tr', q: "I'm thirty-two years old.", a: ["Tengo treinta y dos años.", "Yo tengo treinta y dos años."], ex: "Age with tener." },
      { t: 'tr', q: "It costs twenty euros.", a: ["Cuesta veinte euros.", "Son veinte euros."], ex: "costar: cuesta." },
    ]
  },
  {
    id: 'gender-articles', group: 'basics', title: 'Gender & articles (el, la, un, una)', level: 'A1',
    explain: `
<p>Every Spanish noun is <b>masculine</b> or <b>feminine</b> – learn each noun together with its article.</p>
<table>
<tr><th></th><th>masculine</th><th>feminine</th></tr>
<tr><td>the (singular)</td><td><b>el</b> libro</td><td><b>la</b> casa</td></tr>
<tr><td>the (plural)</td><td><b>los</b> libros</td><td><b>las</b> casas</td></tr>
<tr><td>a / some</td><td><b>un</b> libro / <b>unos</b> libros</td><td><b>una</b> casa / <b>unas</b> casas</td></tr>
</table>
<h4>Rules of thumb</h4>
<ul>
<li>-o → usually masculine: <i>el perro, el vino</i></li>
<li>-a → usually feminine: <i>la mesa, la playa</i></li>
<li>-ción, -sión, -dad, -tad → feminine: <i>la canción, la ciudad, la libertad</i></li>
<li>Exceptions: <i>el día, el mapa, el problema, el idioma, la mano, la radio, la foto</i></li>
</ul>
<p><b>Contractions:</b> a + el = <b>al</b> (Voy <b>al</b> cine), de + el = <b>del</b> (la casa <b>del</b> profesor).</p>`,
    ex: [
      { t: 'mc', q: "___ libro es interesante.", o: ["El", "La"], c: 0, ex: "libro ends in -o → masculine." },
      { t: 'mc', q: "___ casa es grande.", o: ["El", "La"], c: 1, ex: "casa ends in -a → feminine." },
      { t: 'mc', q: "___ problema es difícil.", o: ["El", "La"], c: 0, ex: "Exception: el problema (words in -ma from Greek are masculine)." },
      { t: 'mc', q: "Tengo ___ pregunta.", o: ["un", "una"], c: 1, ex: "la pregunta → una pregunta." },
      { t: 'mc', q: "___ ciudad es bonita.", o: ["El", "La"], c: 1, ex: "-dad → feminine." },
      { t: 'gap', q: "Voy ___ cine. (a + el)", a: ["al"], ex: "a + el = al." },
      { t: 'gap', q: "Es la casa ___ profesor. (de + el)", a: ["del"], ex: "de + el = del." },
      { t: 'mc', q: "Buenos días. ¿Qué tal ___ día?", o: ["el", "la"], c: 0, ex: "Exception: el día." },
      { t: 'tr', q: "a dog and a cat", a: ["un perro y un gato"], ex: "un + masculine noun." },
      { t: 'tr', q: "the table and the chair", a: ["la mesa y la silla"], ex: "mesa and silla are feminine." },
      { t: 'mc', q: "___ canción es muy famosa.", o: ["El", "La"], c: 1, ex: "-ción → feminine." },
    ]
  },
  {
    id: 'plural-agreement', group: 'basics', title: 'Plurals & adjective agreement', level: 'A1',
    explain: `
<h4>Plural</h4>
<ul>
<li>Vowel at the end → add <b>-s</b>: <i>libro → libros, casa → casas</i></li>
<li>Consonant at the end → add <b>-es</b>: <i>ciudad → ciudades, flor → flores</i></li>
<li>-z → -ces: <i>lápiz → lápices</i></li>
</ul>
<h4>Adjectives agree with the noun</h4>
<p>They usually come <b>after</b> the noun and change for gender and number:</p>
<table>
<tr><th></th><th>singular</th><th>plural</th></tr>
<tr><td>masculine</td><td>el coche roj<b>o</b></td><td>los coches roj<b>os</b></td></tr>
<tr><td>feminine</td><td>la casa roj<b>a</b></td><td>las casas roj<b>as</b></td></tr>
</table>
<p>Adjectives ending in <b>-e</b> or a consonant only change for number: <i>un chico inteligente → unas chicas inteligentes; un examen fácil → unos exámenes fáciles</i>.</p>`,
    ex: [
      { t: 'gap', q: "un libro → dos ___", a: ["libros"], ex: "Vowel → -s." },
      { t: 'gap', q: "una ciudad → dos ___", a: ["ciudades"], ex: "Consonant → -es." },
      { t: 'gap', q: "un lápiz → tres ___", a: ["lápices"], ex: "-z → -ces." },
      { t: 'mc', q: "Las casas son muy ___.", o: ["bonito", "bonitas", "bonitos"], c: 1, ex: "casas: feminine plural → bonitas." },
      { t: 'mc', q: "Mi hermano es muy ___.", o: ["alta", "alto", "altos"], c: 1, ex: "hermano: masculine singular." },
      { t: 'gap', q: "Tengo dos gatos ___ (negro).", a: ["negros"], ex: "masculine plural." },
      { t: 'gap', q: "Las chicas son muy ___ (inteligente).", a: ["inteligentes"], ex: "-e adjectives: only add -s." },
      { t: 'fix', q: "La casa es blanco.", a: ["La casa es blanca."], ex: "casa is feminine → blanca." },
      { t: 'tr', q: "the red cars", a: ["los coches rojos"], ex: "Adjective after the noun, masculine plural." },
      { t: 'tr', q: "a big house", a: ["una casa grande"], ex: "grande doesn't change for gender." },
    ]
  },
  {
    id: 'pronouns-ser', group: 'basics', title: 'Subject pronouns & ser (to be)', level: 'A1',
    explain: `
<table>
<tr><th>Person</th><th>Pronoun</th><th>ser</th></tr>
<tr><td>I</td><td>yo</td><td><b>soy</b></td></tr>
<tr><td>you (informal)</td><td>tú</td><td><b>eres</b></td></tr>
<tr><td>he / she / you (formal)</td><td>él / ella / usted</td><td><b>es</b></td></tr>
<tr><td>we</td><td>nosotros / nosotras</td><td><b>somos</b></td></tr>
<tr><td>you all (informal, Spain)</td><td>vosotros / vosotras</td><td><b>sois</b></td></tr>
<tr><td>they / you all (formal)</td><td>ellos / ellas / ustedes</td><td><b>son</b></td></tr>
</table>
<p><b>Pronouns are usually left out</b> because the verb ending already shows the person: <i>Soy de Austria.</i> (= I'm from Austria.)</p>
<p><b>usted</b> (formal "you") uses the 3rd person: <i>¿Usted es el señor García?</i></p>
<p>Use <b>ser</b> for identity, origin, profession, nationality and characteristics: <i>Soy profesor. Es alemana. Son simpáticos.</i></p>
<p>No article with professions: <i>Soy médico</i> (not <s>un médico</s>).</p>`,
    ex: [
      { t: 'gap', q: "Yo ___ de Austria. (ser)", a: ["soy"], ex: "yo → soy." },
      { t: 'gap', q: "¿Tú ___ estudiante? (ser)", a: ["eres"], ex: "tú → eres." },
      { t: 'gap', q: "Nosotros ___ amigos. (ser)", a: ["somos"], ex: "nosotros → somos." },
      { t: 'gap', q: "Ellas ___ españolas. (ser)", a: ["son"], ex: "ellas → son." },
      { t: 'gap', q: "Vosotros ___ muy simpáticos. (ser)", a: ["sois"], ex: "vosotros (Spain) → sois." },
      { t: 'mc', q: "¿Usted ___ el señor López?", o: ["eres", "es", "son"], c: 1, ex: "usted uses the 3rd person singular." },
      { t: 'fix', q: "Soy un profesor.", a: ["Soy profesor."], ex: "No article with professions." },
      { t: 'tr', q: "I am a doctor.", a: ["Soy médico.", "Yo soy médico.", "Soy médica.", "Yo soy médica."], ex: "No article; pronoun optional." },
      { t: 'tr', q: "We are from Vienna.", a: ["Somos de Viena.", "Nosotros somos de Viena.", "Nosotras somos de Viena."], ex: "ser de = to be from." },
      { t: 'tr', q: "She is very nice.", a: ["Es muy simpática.", "Ella es muy simpática.", "Es muy maja.", "Ella es muy maja."], ex: "Characteristic → ser." },
    ]
  },
  {
    id: 'ser-estar', group: 'basics', title: 'ser vs. estar', level: 'A1',
    explain: `
<p>Spanish has two verbs for "to be".</p>
<table>
<tr><th>estar</th><th></th></tr>
<tr><td>estoy, estás, está, estamos, estáis, están</td><td></td></tr>
</table>
<table>
<tr><th>ser – what something IS</th><th>estar – how / where something IS</th></tr>
<tr><td>identity, profession: <i>Es mi hermano. Soy profesora.</i></td><td>location: <i>Madrid <b>está</b> en España. ¿Dónde <b>estás</b>?</i></td></tr>
<tr><td>origin, nationality: <i>Somos de Austria.</i></td><td>temporary states, feelings: <i><b>Estoy</b> cansado. <b>Está</b> enfermo.</i></td></tr>
<tr><td>characteristics: <i>Es alto y simpático.</i></td><td>result of a change: <i>La puerta <b>está</b> abierta.</i></td></tr>
<tr><td>time, date: <i><b>Son</b> las tres. Hoy <b>es</b> lunes.</i></td><td>"How are you?": <i>¿Qué tal <b>estás</b>? <b>Estoy</b> bien.</i></td></tr>
<tr><td>events take place: <i>La fiesta <b>es</b> en mi casa.</i></td><td>estar + gerund: <i><b>Estoy</b> comiendo.</i></td></tr>
</table>
<p>Some adjectives change meaning: <i>ser aburrido</i> (to be boring) – <i>estar aburrido</i> (to be bored); <i>ser listo</i> (clever) – <i>estar listo</i> (ready).</p>`,
    ex: [
      { t: 'mc', q: "Madrid ___ en España.", o: ["es", "está"], c: 1, ex: "Location → estar." },
      { t: 'mc', q: "Mi madre ___ médica.", o: ["es", "está"], c: 0, ex: "Profession → ser." },
      { t: 'mc', q: "Hoy ___ muy cansado.", o: ["soy", "estoy"], c: 1, ex: "Temporary state → estar." },
      { t: 'mc', q: "___ las cinco de la tarde.", o: ["Son", "Están"], c: 0, ex: "Time → ser." },
      { t: 'mc', q: "La película ___ muy aburrida. Me duermo.", o: ["es", "está"], c: 0, ex: "ser aburrido = to be boring (characteristic)." },
      { t: 'gap', q: "¿Dónde ___ (tú)? (estar)", a: ["estás"], ex: "tú → estás." },
      { t: 'gap', q: "Nosotros ___ en casa. (estar)", a: ["estamos"], ex: "Location → estar." },
      { t: 'gap', q: "Las ventanas ___ abiertas. (estar)", a: ["están"], ex: "Result/state → estar." },
      { t: 'fix', q: "Soy en el trabajo.", a: ["Estoy en el trabajo."], ex: "Location → estar." },
      { t: 'tr', q: "How are you? – I'm fine, thanks.", a: ["¿Qué tal estás? – Estoy bien, gracias.", "¿Cómo estás? – Estoy bien, gracias.", "¿Qué tal? – Bien, gracias.", "¿Cómo estás? – Bien, gracias."], ex: "Feelings → estar." },
      { t: 'tr', q: "The party is at my house.", a: ["La fiesta es en mi casa."], ex: "Events take place → ser!" },
      { t: 'mc', q: "¿Estás ___? Nos vamos.", o: ["listo", "lista", "listos"], c: 0, ex: "estar listo = to be ready." },
    ]
  },
  {
    id: 'hay-estar', group: 'basics', title: 'hay vs. está / están', level: 'A1',
    explain: `
<p><b>hay</b> = there is / there are. It never changes: <i><b>Hay</b> un banco. <b>Hay</b> tres bancos.</i></p>
<p>Use <b>hay</b> for things that are new / not specific: with <b>un, una, unos, unas</b>, numbers, <b>mucho/poco</b> or no article.</p>
<p>Use <b>está / están</b> for specific things (with <b>el, la, los, las</b>, names, my…) to say <b>where</b> they are:</p>
<ul>
<li><i>En mi calle <b>hay</b> una farmacia.</i> – There is a pharmacy in my street.</li>
<li><i>La farmacia <b>está</b> al lado del banco.</i> – The pharmacy is next to the bank.</li>
</ul>
<p>Questions: <i>¿<b>Hay</b> un supermercado cerca? – ¿Dónde <b>está</b> el supermercado?</i></p>`,
    ex: [
      { t: 'mc', q: "En el centro ___ muchos restaurantes.", o: ["hay", "están"], c: 0, ex: "Not specific (muchos) → hay." },
      { t: 'mc', q: "El museo ___ en la plaza.", o: ["hay", "está"], c: 1, ex: "Specific (el museo) → está." },
      { t: 'mc', q: "¿___ una farmacia por aquí?", o: ["Hay", "Está"], c: 0, ex: "una → hay." },
      { t: 'mc', q: "¿Dónde ___ los servicios?", o: ["hay", "están"], c: 1, ex: "los servicios → están." },
      { t: 'gap', q: "En mi clase ___ veinte alumnos.", a: ["hay"], ex: "Number → hay (never changes)." },
      { t: 'gap', q: "Mis llaves ___ en la mesa. (estar)", a: ["están"], ex: "Specific → están." },
      { t: 'fix', q: "Hay el banco en la calle Mayor.", a: ["El banco está en la calle Mayor.", "Hay un banco en la calle Mayor."], ex: "hay never goes with el/la." },
      { t: 'tr', q: "Is there a supermarket near here?", a: ["¿Hay un supermercado cerca?", "¿Hay un supermercado por aquí?", "¿Hay un supermercado cerca de aquí?"], ex: "un → hay." },
      { t: 'tr', q: "Where is the station?", a: ["¿Dónde está la estación?"], ex: "la → está." },
      { t: 'tr', q: "There are two beds in the room.", a: ["Hay dos camas en la habitación.", "En la habitación hay dos camas."], ex: "hay + number." },
    ]
  },
  {
    id: 'present-regular', group: 'basics', title: 'Present tense: regular verbs', level: 'A1',
    explain: `
<p>Remove <b>-ar, -er, -ir</b> and add the endings:</p>
<table>
<tr><th></th><th>hablar (speak)</th><th>comer (eat)</th><th>vivir (live)</th></tr>
<tr><td>yo</td><td>habl<b>o</b></td><td>com<b>o</b></td><td>viv<b>o</b></td></tr>
<tr><td>tú</td><td>habl<b>as</b></td><td>com<b>es</b></td><td>viv<b>es</b></td></tr>
<tr><td>él/ella/usted</td><td>habl<b>a</b></td><td>com<b>e</b></td><td>viv<b>e</b></td></tr>
<tr><td>nosotros</td><td>habl<b>amos</b></td><td>com<b>emos</b></td><td>viv<b>imos</b></td></tr>
<tr><td>vosotros</td><td>habl<b>áis</b></td><td>com<b>éis</b></td><td>viv<b>ís</b></td></tr>
<tr><td>ellos/ustedes</td><td>habl<b>an</b></td><td>com<b>en</b></td><td>viv<b>en</b></td></tr>
</table>
<p>The Spanish present covers English "I work" <b>and</b> often "I'm working": <i>¿Qué haces? – Trabajo.</i></p>
<p>Negation: put <b>no</b> before the verb: <i><b>No</b> hablo francés.</i></p>`,
    ex: [
      { t: 'gap', q: "Yo ___ español. (hablar)", a: ["hablo"], ex: "-ar, yo → -o." },
      { t: 'gap', q: "¿Tú ___ carne? (comer)", a: ["comes"], ex: "-er, tú → -es." },
      { t: 'gap', q: "Mi hermana ___ en Madrid. (vivir)", a: ["vive"], ex: "-ir, ella → -e." },
      { t: 'gap', q: "Nosotros ___ en una oficina. (trabajar)", a: ["trabajamos"], ex: "nosotros → -amos." },
      { t: 'gap', q: "¿Vosotros ___ mucho? (leer)", a: ["leéis"], ex: "vosotros (-er) → -éis." },
      { t: 'gap', q: "Ellos ___ cartas. (escribir)", a: ["escriben"], ex: "ellos (-ir) → -en." },
      { t: 'gap', q: "Nosotros ___ en Viena. (vivir)", a: ["vivimos"], ex: "-ir, nosotros → -imos." },
      { t: 'fix', q: "Yo no hablas inglés.", a: ["Yo no hablo inglés.", "No hablo inglés."], ex: "yo → hablo." },
      { t: 'tr', q: "I don't eat meat.", a: ["No como carne.", "Yo no como carne."], ex: "no before the verb." },
      { t: 'tr', q: "Do you live here? (tú)", a: ["¿Vives aquí?", "¿Tú vives aquí?"], ex: "Questions: same word order, only ¿ ? and intonation." },
      { t: 'tr', q: "We work on Saturdays.", a: ["Trabajamos los sábados.", "Nosotros trabajamos los sábados."], ex: "los sábados = on Saturdays." },
    ]
  },
  {
    id: 'present-irregular', group: 'basics', title: 'Present tense: irregular & stem-changing verbs', level: 'A1',
    explain: `
<h4>Very common irregular verbs</h4>
<table>
<tr><th></th><th>tener (have)</th><th>ir (go)</th><th>hacer (do/make)</th></tr>
<tr><td>yo</td><td>tengo</td><td>voy</td><td>hago</td></tr>
<tr><td>tú</td><td>tienes</td><td>vas</td><td>haces</td></tr>
<tr><td>él/ella</td><td>tiene</td><td>va</td><td>hace</td></tr>
<tr><td>nosotros</td><td>tenemos</td><td>vamos</td><td>hacemos</td></tr>
<tr><td>vosotros</td><td>tenéis</td><td>vais</td><td>hacéis</td></tr>
<tr><td>ellos</td><td>tienen</td><td>van</td><td>hacen</td></tr>
</table>
<p>Also irregular in the yo-form: <i>salir → salgo, poner → pongo, saber → sé, conocer → conozco, ver → veo, dar → doy, venir → vengo, decir → digo</i>.</p>
<h4>Stem-changing verbs ("boot verbs")</h4>
<p>The stem vowel changes in all forms <b>except nosotros and vosotros</b>:</p>
<ul>
<li><b>e → ie</b>: querer → qu<b>ie</b>ro, pensar → p<b>ie</b>nso, empezar → emp<b>ie</b>zo, preferir → pref<b>ie</b>ro</li>
<li><b>o → ue</b>: poder → p<b>ue</b>do, dormir → d<b>ue</b>rmo, volver → v<b>ue</b>lvo, costar → c<b>ue</b>sta</li>
<li><b>e → i</b>: pedir → p<b>i</b>do, repetir → rep<b>i</b>to, servir → s<b>i</b>rvo</li>
<li><b>u → ue</b>: jugar → j<b>ue</b>go</li>
</ul>
<p>But: <i>queremos, podemos, dormimos, pedimos</i>.</p>`,
    ex: [
      { t: 'gap', q: "Yo ___ dos hermanos. (tener)", a: ["tengo"], ex: "tener: tengo." },
      { t: 'gap', q: "¿Adónde ___ (tú)? (ir)", a: ["vas"], ex: "ir: vas." },
      { t: 'gap', q: "¿Qué ___ (vosotros) el fin de semana? (hacer)", a: ["hacéis"], ex: "hacer: hacéis." },
      { t: 'gap', q: "Yo no ___ ir hoy. (poder)", a: ["puedo"], ex: "o → ue." },
      { t: 'gap', q: "Nosotros ___ ir al cine. (querer)", a: ["queremos"], ex: "No stem change in nosotros." },
      { t: 'gap', q: "Mi hijo ___ ocho horas. (dormir)", a: ["duerme"], ex: "o → ue." },
      { t: 'gap', q: "¿Cuánto ___ el billete? (costar)", a: ["cuesta"], ex: "o → ue." },
      { t: 'gap', q: "Yo siempre ___ paella. (pedir)", a: ["pido"], ex: "e → i." },
      { t: 'gap', q: "Yo ___ de casa a las ocho. (salir)", a: ["salgo"], ex: "salir: yo salgo." },
      { t: 'gap', q: "Los niños ___ al fútbol. (jugar)", a: ["juegan"], ex: "u → ue." },
      { t: 'fix', q: "Yo no sabo la respuesta.", a: ["Yo no sé la respuesta.", "No sé la respuesta."], ex: "saber: yo sé." },
      { t: 'tr', q: "I want a coffee, please.", a: ["Quiero un café, por favor.", "Yo quiero un café, por favor."], ex: "querer: quiero." },
      { t: 'tr', q: "We are going to the beach.", a: ["Vamos a la playa.", "Nosotros vamos a la playa.", "Nos vamos a la playa."], ex: "ir: vamos; a + la." },
    ]
  },
  {
    id: 'top-verbs', group: 'basics', title: 'The 20 most important verbs (present tense)', level: 'A1',
    explain: `
<p>These verbs make up a huge part of everyday Spanish. Learn all six forms by heart – most of them are irregular.</p>
<table>
<tr><th></th><th>ser</th><th>estar</th><th>tener</th><th>ir</th><th>hacer</th></tr>
<tr><td>yo</td><td>soy</td><td>estoy</td><td>tengo</td><td>voy</td><td>hago</td></tr>
<tr><td>tú</td><td>eres</td><td>estás</td><td>tienes</td><td>vas</td><td>haces</td></tr>
<tr><td>él/ella/usted</td><td>es</td><td>está</td><td>tiene</td><td>va</td><td>hace</td></tr>
<tr><td>nosotros</td><td>somos</td><td>estamos</td><td>tenemos</td><td>vamos</td><td>hacemos</td></tr>
<tr><td>vosotros</td><td>sois</td><td>estáis</td><td>tenéis</td><td>vais</td><td>hacéis</td></tr>
<tr><td>ellos/ustedes</td><td>son</td><td>están</td><td>tienen</td><td>van</td><td>hacen</td></tr>
</table>
<table>
<tr><th></th><th>poder</th><th>querer</th><th>decir</th><th>venir</th><th>saber</th></tr>
<tr><td>yo</td><td>puedo</td><td>quiero</td><td>digo</td><td>vengo</td><td>sé</td></tr>
<tr><td>tú</td><td>puedes</td><td>quieres</td><td>dices</td><td>vienes</td><td>sabes</td></tr>
<tr><td>él/ella/usted</td><td>puede</td><td>quiere</td><td>dice</td><td>viene</td><td>sabe</td></tr>
<tr><td>nosotros</td><td>podemos</td><td>queremos</td><td>decimos</td><td>venimos</td><td>sabemos</td></tr>
<tr><td>vosotros</td><td>podéis</td><td>queréis</td><td>decís</td><td>venís</td><td>sabéis</td></tr>
<tr><td>ellos/ustedes</td><td>pueden</td><td>quieren</td><td>dicen</td><td>vienen</td><td>saben</td></tr>
</table>
<h4>Only the yo-form is irregular</h4>
<p><i>ver → veo, dar → doy, poner → pongo, salir → salgo, traer → traigo, conocer → conozco, conducir → conduzco</i></p>
<h4>Regular models</h4>
<p><b>hablar</b>: hablo, hablas, habla, hablamos, habláis, hablan · <b>comer</b>: como, comes, come, comemos, coméis, comen · <b>vivir</b>: vivo, vives, vive, vivimos, vivís, viven</p>
<p>Tip: the subject pronoun is usually left out – the verb ending already tells you who: <i>Tengo hambre</i> (I'm hungry).</p>`,
    ex: [
      { t: 'gap', q: "Yo ___ de Austria. (ser)", a: ["soy"], ex: "ser: soy." },
      { t: 'gap', q: "¿Tú ___ estudiante? (ser)", a: ["eres"], ex: "ser: eres." },
      { t: 'gap', q: "Nosotros ___ amigos. (ser)", a: ["somos"], ex: "ser: somos." },
      { t: 'gap', q: "¿Vosotros ___ españoles? (ser)", a: ["sois"], ex: "ser: sois." },
      { t: 'gap', q: "Yo ___ en casa. (estar)", a: ["estoy"], ex: "estar: estoy." },
      { t: 'gap', q: "¿Cómo ___ (tú)? (estar)", a: ["estás"], ex: "estar: estás." },
      { t: 'gap', q: "Mis padres ___ de vacaciones. (estar)", a: ["están"], ex: "estar: están." },
      { t: 'gap', q: "¿___ (tú) hermanos? (tener)", a: ["tienes"], ex: "tener: tienes (e → ie)." },
      { t: 'gap', q: "Nosotros ___ un perro. (tener)", a: ["tenemos"], ex: "tener: tenemos." },
      { t: 'gap', q: "Yo ___ al trabajo en metro. (ir)", a: ["voy"], ex: "ir: voy." },
      { t: 'gap', q: "¿Adónde ___ vosotros? (ir)", a: ["vais"], ex: "ir: vais." },
      { t: 'gap', q: "Ellos ___ a la playa. (ir)", a: ["van"], ex: "ir: van." },
      { t: 'gap', q: "Yo ___ los deberes. (hacer)", a: ["hago"], ex: "hacer: hago." },
      { t: 'gap', q: "¿Qué ___ tu hermana? (hacer)", a: ["hace"], ex: "hacer: hace." },
      { t: 'gap', q: "¿___ (yo) abrir la ventana? (poder)", a: ["puedo"], ex: "poder: puedo (o → ue)." },
      { t: 'gap', q: "Nosotros no ___ venir. (poder)", a: ["podemos"], ex: "No stem change in nosotros." },
      { t: 'gap', q: "¿Qué ___ (tú) beber? (querer)", a: ["quieres"], ex: "querer: quieres (e → ie)." },
      { t: 'gap', q: "Yo siempre ___ la verdad. (decir)", a: ["digo"], ex: "decir: digo." },
      { t: 'gap', q: "¿Qué ___ el profesor? (decir)", a: ["dice"], ex: "decir: dice." },
      { t: 'gap', q: "Yo ___ mañana. (venir)", a: ["vengo"], ex: "venir: vengo." },
      { t: 'gap', q: "¿___ (tú) a la fiesta? (venir)", a: ["vienes"], ex: "venir: vienes." },
      { t: 'gap', q: "Yo no ___ nadar. (saber)", a: ["sé"], ex: "saber: sé (with accent)." },
      { t: 'gap', q: "Yo ___ la tele por la noche. (ver)", a: ["veo"], ex: "ver: veo." },
      { t: 'gap', q: "Yo te ___ mi número. (dar)", a: ["doy"], ex: "dar: doy." },
      { t: 'gap', q: "Yo ___ la mesa. (poner)", a: ["pongo"], ex: "poner: pongo." },
      { t: 'gap', q: "Yo ___ de casa a las ocho. (salir)", a: ["salgo"], ex: "salir: salgo." },
      { t: 'gap', q: "Yo ___ a tu hermano. (conocer)", a: ["conozco"], ex: "conocer: conozco." },
      { t: 'gap', q: "Vosotros ___ muy bien español. (hablar)", a: ["habláis"], ex: "-ar: habláis." },
      { t: 'gap', q: "Nosotros ___ a las dos. (comer)", a: ["comemos"], ex: "-er: comemos." },
      { t: 'gap', q: "Mis abuelos ___ en un pueblo. (vivir)", a: ["viven"], ex: "-ir: viven." },
      { t: 'mc', q: "Ellos ___ muy simpáticos.", o: ["son", "están", "sois"], c: 0, ex: "Character → ser: son." },
      { t: 'mc', q: "Yo ___ hambre.", o: ["soy", "estoy", "tengo"], c: 2, ex: "tener hambre = to be hungry." },
      { t: 'mc', q: "¿Dónde ___ el baño?", o: ["es", "está", "hay"], c: 1, ex: "Location of a specific thing → estar." },
      { t: 'fix', q: "Yo hace la cena.", a: ["Yo hago la cena.", "Hago la cena."], ex: "hacer: yo hago." },
      { t: 'fix', q: "Yo no sabo.", a: ["Yo no sé.", "No sé."], ex: "saber: yo sé." },
      { t: 'fix', q: "Nosotros vamos a la playa y tú vamos también.", a: ["Nosotros vamos a la playa y tú vas también.", "Vamos a la playa y tú vas también."], ex: "tú → vas." },
      { t: 'tr', q: "I have two children.", a: ["Tengo dos hijos.", "Yo tengo dos hijos."], ex: "tener: tengo." },
      { t: 'tr', q: "Where are you going? (tú)", a: ["¿Adónde vas?", "¿Dónde vas?", "¿Adónde vas tú?", "¿A dónde vas?"], ex: "ir: vas; ¿adónde? = where to?" },
      { t: 'tr', q: "I don't know.", a: ["No sé.", "No lo sé.", "Yo no sé.", "Yo no lo sé."], ex: "saber: sé." },
      { t: 'tr', q: "Can you help me? (tú)", a: ["¿Puedes ayudarme?", "¿Me puedes ayudar?"], ex: "poder: puedes + infinitive." },
      { t: 'tr', q: "We want to eat.", a: ["Queremos comer.", "Nosotros queremos comer."], ex: "querer: queremos." },
      { t: 'tr', q: "She says that it is late.", a: ["Dice que es tarde.", "Ella dice que es tarde."], ex: "decir: dice; time → ser." },
    ]
  },
  {
    id: 'questions', group: 'basics', title: 'Questions & question words', level: 'A1',
    explain: `
<p>Questions start with <b>¿</b> and end with <b>?</b>. Question words always have an <b>accent</b>:</p>
<table>
<tr><th>Spanish</th><th>English</th><th>Example</th></tr>
<tr><td>¿qué?</td><td>what?</td><td>¿Qué haces?</td></tr>
<tr><td>¿quién? / ¿quiénes?</td><td>who?</td><td>¿Quién es?</td></tr>
<tr><td>¿dónde? / ¿adónde? / ¿de dónde?</td><td>where? / where to? / where from?</td><td>¿De dónde eres?</td></tr>
<tr><td>¿cuándo?</td><td>when?</td><td>¿Cuándo empieza?</td></tr>
<tr><td>¿cómo?</td><td>how?</td><td>¿Cómo te llamas?</td></tr>
<tr><td>¿por qué?</td><td>why?</td><td>¿Por qué no vienes? – <b>Porque</b> estoy enfermo.</td></tr>
<tr><td>¿cuánto/a/os/as?</td><td>how much / how many?</td><td>¿Cuántos años tienes?</td></tr>
<tr><td>¿cuál? / ¿cuáles?</td><td>which (one)?</td><td>¿Cuál es tu número?</td></tr>
</table>
<p>Yes/no questions: just raise your voice – no extra verb like English "do": <i>¿Hablas inglés?</i></p>
<p><b>¿Qué es…?</b> asks for a definition; for "What is your name/number/address?" Spanish uses <b>¿Cuál es…?</b> or <i>¿Cómo te llamas?</i></p>`,
    ex: [
      { t: 'mc', q: "¿___ te llamas?", o: ["Qué", "Cómo", "Cuál"], c: 1, ex: "¿Cómo te llamas? = What's your name?" },
      { t: 'mc', q: "¿De ___ eres?", o: ["dónde", "qué", "cuándo"], c: 0, ex: "¿De dónde? = where from?" },
      { t: 'mc', q: "¿___ años tienes?", o: ["Cuánto", "Cuántos", "Cuántas"], c: 1, ex: "años is masculine plural." },
      { t: 'mc', q: "¿___ es tu número de teléfono?", o: ["Qué", "Cuál"], c: 1, ex: "What is your number? → ¿Cuál es…?" },
      { t: 'mc', q: "¿___ no vienes? – Porque estoy cansado.", o: ["Por qué", "Porque", "Qué"], c: 0, ex: "¿Por qué? = why, porque = because." },
      { t: 'gap', q: "¿___ cuesta? (how much)", a: ["cuánto"], ex: "¿Cuánto cuesta?" },
      { t: 'gap', q: "¿___ es ese chico? (who)", a: ["quién"], ex: "¿Quién?" },
      { t: 'tr', q: "Where do you live? (tú)", a: ["¿Dónde vives?", "¿Dónde vives tú?"], ex: "No 'do' in Spanish questions." },
      { t: 'tr', q: "When does the film start?", a: ["¿Cuándo empieza la película?", "¿A qué hora empieza la película?"], ex: "empezar: e → ie." },
      { t: 'tr', q: "Do you speak English? (tú)", a: ["¿Hablas inglés?", "¿Tú hablas inglés?"], ex: "Just ¿ ? – no extra verb." },
    ]
  },
  {
    id: 'gustar', group: 'basics', title: 'gustar (to like) & similar verbs', level: 'A1',
    explain: `
<p><b>gustar</b> works "backwards": the thing you like is the subject. Literally: <i>Me gusta el chocolate</i> = "Chocolate pleases me".</p>
<table>
<tr><th>to me</th><td><b>me</b> gusta(n)</td></tr>
<tr><th>to you</th><td><b>te</b> gusta(n)</td></tr>
<tr><th>to him/her/you (formal)</th><td><b>le</b> gusta(n)</td></tr>
<tr><th>to us</th><td><b>nos</b> gusta(n)</td></tr>
<tr><th>to you all</th><td><b>os</b> gusta(n)</td></tr>
<tr><th>to them</th><td><b>les</b> gusta(n)</td></tr>
</table>
<ul>
<li><b>gusta</b> + singular noun or verb: <i>Me gusta el café. Me gusta bailar.</i></li>
<li><b>gustan</b> + plural noun: <i>Me gustan los perros.</i></li>
<li>Use the article: <i>Me gusta <b>el</b> café</i> (not <s>Me gusta café</s>).</li>
<li>Emphasis: <i><b>A mí</b> me gusta, <b>a ti</b> no.</i> – <i>A María le gusta…</i></li>
</ul>
<p>Same pattern: <b>encantar</b> (to love), <b>interesar</b>, <b>doler</b> (to hurt): <i>Me duele la cabeza.</i></p>`,
    ex: [
      { t: 'mc', q: "Me ___ el chocolate.", o: ["gusta", "gustan", "gusto"], c: 0, ex: "Singular thing → gusta." },
      { t: 'mc', q: "Me ___ los gatos.", o: ["gusta", "gustan"], c: 1, ex: "Plural → gustan." },
      { t: 'mc', q: "¿___ gusta bailar? (tú)", o: ["Te", "Tu", "Me"], c: 0, ex: "to you → te." },
      { t: 'mc', q: "A mis padres ___ gusta viajar.", o: ["le", "les", "los"], c: 1, ex: "to them → les." },
      { t: 'gap', q: "Nos ___ las películas de terror. (encantar)", a: ["encantan"], ex: "Plural thing → encantan." },
      { t: 'gap', q: "Me ___ la cabeza. (doler)", a: ["duele"], ex: "doler (o → ue), singular thing." },
      { t: 'fix', q: "Yo gusto el fútbol.", a: ["Me gusta el fútbol.", "A mí me gusta el fútbol."], ex: "The thing is the subject: me gusta." },
      { t: 'fix', q: "Me gusta café.", a: ["Me gusta el café."], ex: "Use the article." },
      { t: 'tr', q: "I like reading.", a: ["Me gusta leer.", "A mí me gusta leer."], ex: "gustar + infinitive." },
      { t: 'tr', q: "Do you like dogs? (tú)", a: ["¿Te gustan los perros?", "¿A ti te gustan los perros?"], ex: "Plural → gustan." },
      { t: 'tr', q: "She loves music.", a: ["Le encanta la música.", "A ella le encanta la música."], ex: "encantar = to love (things)." },
    ]
  },
  {
    id: 'possessives', group: 'basics', title: 'Possessives & demonstratives', level: 'A1',
    explain: `
<h4>Possessives (before the noun)</h4>
<table>
<tr><th></th><th>singular</th><th>plural</th></tr>
<tr><td>my</td><td>mi</td><td>mis</td></tr>
<tr><td>your (tú)</td><td>tu</td><td>tus</td></tr>
<tr><td>his / her / your (usted) / their</td><td>su</td><td>sus</td></tr>
<tr><td>our</td><td>nuestro / nuestra</td><td>nuestros / nuestras</td></tr>
<tr><td>your (vosotros)</td><td>vuestro / vuestra</td><td>vuestros / vuestras</td></tr>
</table>
<p>They agree with the <b>thing owned</b>, not the owner: <i><b>mis</b> libros, <b>nuestra</b> casa</i>. <b>tu</b> (your) has no accent – <b>tú</b> (you) has one.</p>
<h4>Demonstratives</h4>
<table>
<tr><th></th><th>this (here)</th><th>that (there)</th><th>that (over there)</th></tr>
<tr><td>masc.</td><td>este / estos</td><td>ese / esos</td><td>aquel / aquellos</td></tr>
<tr><td>fem.</td><td>esta / estas</td><td>esa / esas</td><td>aquella / aquellas</td></tr>
</table>
<p>Neutral for unknown things/ideas: <b>esto, eso, aquello</b>: <i>¿Qué es <b>esto</b>?</i></p>`,
    ex: [
      { t: 'mc', q: "___ hermanos viven en Madrid. (my)", o: ["Mi", "Mis"], c: 1, ex: "Plural noun → mis." },
      { t: 'mc', q: "Esta es ___ casa. (our)", o: ["nuestro", "nuestra", "nuestras"], c: 1, ex: "casa is feminine singular." },
      { t: 'mc', q: "María y ___ novio. (her)", o: ["su", "sus", "tu"], c: 0, ex: "her → su." },
      { t: 'mc', q: "¿Es ___ coche? (your, tú)", o: ["tu", "tú"], c: 0, ex: "tu = your, tú = you." },
      { t: 'mc', q: "¿Qué es ___? No lo conozco.", o: ["este", "esto", "esta"], c: 1, ex: "Unknown thing → esto." },
      { t: 'gap', q: "___ chaqueta es muy bonita. (this)", a: ["esta"], ex: "chaqueta is feminine → esta." },
      { t: 'gap', q: "___ zapatos son caros. (these)", a: ["estos"], ex: "masculine plural → estos." },
      { t: 'tr', q: "my parents and my sister", a: ["mis padres y mi hermana"], ex: "mis + plural, mi + singular." },
      { t: 'tr', q: "Is this your bag? (tú)", a: ["¿Es este tu bolso?", "¿Este es tu bolso?", "¿Es esta tu bolsa?", "¿Esta es tu bolsa?"], ex: "este bolso / esta bolsa." },
      { t: 'tr', q: "their children", a: ["sus hijos"], ex: "their → su(s)." },
    ]
  },
  {
    id: 'reflexive', group: 'basics', title: 'Reflexive verbs (llamarse, levantarse …)', level: 'A2',
    explain: `
<p>Reflexive verbs have <b>-se</b> in the infinitive. The pronoun goes <b>before</b> the conjugated verb:</p>
<table>
<tr><th></th><th>levantarse (to get up)</th></tr>
<tr><td>yo</td><td><b>me</b> levanto</td></tr>
<tr><td>tú</td><td><b>te</b> levantas</td></tr>
<tr><td>él/ella/usted</td><td><b>se</b> levanta</td></tr>
<tr><td>nosotros</td><td><b>nos</b> levantamos</td></tr>
<tr><td>vosotros</td><td><b>os</b> levantáis</td></tr>
<tr><td>ellos/ustedes</td><td><b>se</b> levantan</td></tr>
</table>
<p>Typical daily-routine verbs: <i>llamarse, levantarse, ducharse, vestirse (e→i), lavarse, acostarse (o→ue), despertarse (e→ie)</i>.</p>
<p>With an infinitive, the pronoun can also be attached: <i><b>Me</b> voy a duchar</i> = <i>Voy a duchar<b>me</b></i>.</p>
<p>Body parts take the article, not a possessive: <i>Me lavo <b>las</b> manos</i> (not <s>mis manos</s>).</p>`,
    ex: [
      { t: 'gap', q: "Yo ___ llamo Michael.", a: ["me"], ex: "yo → me." },
      { t: 'gap', q: "¿Cómo ___ llamas?", a: ["te"], ex: "tú → te." },
      { t: 'gap', q: "Nosotros ___ levantamos a las siete.", a: ["nos"], ex: "nosotros → nos." },
      { t: 'gap', q: "Mi padre ___ (ducharse) por la mañana.", a: ["se ducha"], ex: "él → se + ducha." },
      { t: 'gap', q: "Yo ___ (acostarse) a las once.", a: ["me acuesto"], ex: "o → ue: me acuesto." },
      { t: 'mc', q: "Los niños ___ visten solos.", o: ["se", "les", "los"], c: 0, ex: "ellos → se." },
      { t: 'fix', q: "Me lavo mis manos.", a: ["Me lavo las manos."], ex: "Body parts take the article." },
      { t: 'fix', q: "Levanto a las seis.", a: ["Me levanto a las seis."], ex: "levantarse needs the pronoun." },
      { t: 'tr', q: "My name is Ana.", a: ["Me llamo Ana.", "Yo me llamo Ana."], ex: "llamarse." },
      { t: 'tr', q: "I'm going to take a shower.", a: ["Me voy a duchar.", "Voy a ducharme."], ex: "Pronoun before or attached." },
    ]
  },

  // ───────────────────────── TENSES ─────────────────────────
  {
    id: 'ir-a', group: 'tenses', title: 'Near future: ir a + infinitive', level: 'A1',
    explain: `
<p>The easiest way to talk about the future – just like English "going to":</p>
<p><b>ir</b> (voy, vas, va, vamos, vais, van) + <b>a</b> + infinitive</p>
<ul>
<li><i><b>Voy a</b> estudiar.</i> – I'm going to study.</li>
<li><i>¿Qué <b>vas a</b> hacer mañana?</i> – What are you going to do tomorrow?</li>
<li><i><b>Va a</b> llover.</i> – It's going to rain.</li>
</ul>
<p>Don't forget the <b>a</b>! Time expressions: <i>mañana, esta tarde, este fin de semana, la semana que viene, el año que viene</i>.</p>
<p>The simple present is also common for fixed plans: <i>Mañana <b>trabajo</b>.</i></p>`,
    ex: [
      { t: 'gap', q: "Mañana yo ___ a trabajar. (ir)", a: ["voy"], ex: "yo → voy a…" },
      { t: 'gap', q: "¿Qué ___ a hacer (tú) el sábado? (ir)", a: ["vas"], ex: "tú → vas a…" },
      { t: 'gap', q: "Nosotros ___ a comer en casa. (ir)", a: ["vamos"], ex: "nosotros → vamos a…" },
      { t: 'gap', q: "Mira las nubes: va ___ llover.", a: ["a"], ex: "ir a + infinitive." },
      { t: 'mc', q: "Mis amigos ___ a venir a la fiesta.", o: ["va", "van", "vamos"], c: 1, ex: "ellos → van." },
      { t: 'fix', q: "Voy comprar pan.", a: ["Voy a comprar pan."], ex: "Don't forget the a." },
      { t: 'fix', q: "Ella va a estudia medicina.", a: ["Ella va a estudiar medicina.", "Va a estudiar medicina."], ex: "After ir a → infinitive." },
      { t: 'tr', q: "I'm going to visit my grandmother.", a: ["Voy a visitar a mi abuela.", "Yo voy a visitar a mi abuela."], ex: "visitar a + person (personal a)." },
      { t: 'tr', q: "We're going to travel to Spain next year.", a: ["Vamos a viajar a España el año que viene.", "El año que viene vamos a viajar a España.", "Vamos a viajar a España el próximo año.", "El próximo año vamos a viajar a España."], ex: "el año que viene / el próximo año." },
      { t: 'tr', q: "What are you going to do tonight? (tú)", a: ["¿Qué vas a hacer esta noche?"], ex: "esta noche = tonight." },
    ]
  },
  {
    id: 'estar-gerund', group: 'tenses', title: 'estar + gerund (right now)', level: 'A1',
    explain: `
<p>To stress that something is happening <b>right now</b>: <b>estar</b> + gerund.</p>
<table>
<tr><th>-ar → -ando</th><th>-er / -ir → -iendo</th></tr>
<tr><td>hablar → habl<b>ando</b></td><td>comer → com<b>iendo</b>, vivir → viv<b>iendo</b></td></tr>
</table>
<p>Irregular: <i>leer → le<b>yendo</b>, dormir → d<b>u</b>rmiendo, pedir → p<b>i</b>diendo, decir → d<b>i</b>ciendo</i>.</p>
<ul>
<li><i>¿Qué <b>estás haciendo</b>? – <b>Estoy cocinando</b>.</i></li>
<li><i>Los niños <b>están durmiendo</b>.</i></li>
</ul>
<p>Spanish uses it less than English – for routines and general facts use the simple present: <i>Trabajo en un banco</i> (I work / I'm working in a bank).</p>`,
    ex: [
      { t: 'gap', q: "Ahora estoy ___ (hablar) por teléfono.", a: ["hablando"], ex: "-ar → -ando." },
      { t: 'gap', q: "Los niños están ___ (comer).", a: ["comiendo"], ex: "-er → -iendo." },
      { t: 'gap', q: "¿Qué ___ haciendo (tú)? (estar)", a: ["estás"], ex: "tú → estás." },
      { t: 'gap', q: "Mi padre está ___ (leer) el periódico.", a: ["leyendo"], ex: "leer → leyendo." },
      { t: 'gap', q: "No hagas ruido, el bebé está ___ (dormir).", a: ["durmiendo"], ex: "dormir → durmiendo." },
      { t: 'mc', q: "Nosotros ___ viendo una película.", o: ["estamos", "somos", "vamos"], c: 0, ex: "estar + gerund." },
      { t: 'fix', q: "Estoy escribo un correo.", a: ["Estoy escribiendo un correo."], ex: "estar + gerund (escribiendo)." },
      { t: 'tr', q: "I'm cooking.", a: ["Estoy cocinando.", "Yo estoy cocinando."], ex: "estar + -ando." },
      { t: 'tr', q: "It's raining.", a: ["Está lloviendo.", "Llueve."], ex: "llover → lloviendo." },
      { t: 'tr', q: "What are you doing? (tú)", a: ["¿Qué estás haciendo?", "¿Qué haces?"], ex: "hacer → haciendo." },
    ]
  },
  {
    id: 'perfecto', group: 'tenses', title: 'Pretérito perfecto (he hablado)', level: 'A2',
    explain: `
<p><b>haber</b> (he, has, ha, hemos, habéis, han) + participle (-ado / -ido)</p>
<table>
<tr><th>hablar → habl<b>ado</b></th><th>comer → com<b>ido</b></th><th>vivir → viv<b>ido</b></th></tr>
</table>
<p>Irregular participles: <i>hacer → <b>hecho</b>, decir → <b>dicho</b>, ver → <b>visto</b>, escribir → <b>escrito</b>, poner → <b>puesto</b>, volver → <b>vuelto</b>, abrir → <b>abierto</b>, romper → <b>roto</b></i>.</p>
<p>In <b>Spain</b> it's used for actions in a time period that isn't over yet – like the English present perfect, but also for <b>today</b>:</p>
<ul>
<li>with <i>hoy, esta mañana, esta semana, este año, ya, todavía no, nunca, alguna vez</i></li>
<li><i>Hoy <b>he comido</b> paella.</i> – I ate paella today.</li>
<li><i>¿<b>Has estado</b> alguna vez en México?</i> – Have you ever been to Mexico?</li>
</ul>
<p>The two parts are never separated: <i><b>No lo he</b> visto</i> (not <s>he no visto</s>).</p>`,
    ex: [
      { t: 'gap', q: "Hoy ___ trabajado mucho. (yo, haber)", a: ["he"], ex: "yo → he." },
      { t: 'gap', q: "¿___ comido ya? (tú, haber)", a: ["has"], ex: "tú → has." },
      { t: 'gap', q: "Esta semana nosotros ___ (ir) al cine dos veces.", a: ["hemos ido"], ex: "ir → ido." },
      { t: 'gap', q: "¿Qué ___ (hacer, tú) hoy?", a: ["has hecho"], ex: "hacer → hecho." },
      { t: 'gap', q: "Todavía no he ___ (ver) esa película.", a: ["visto"], ex: "ver → visto." },
      { t: 'gap', q: "Mi hermano ha ___ (romper) la ventana.", a: ["roto"], ex: "romper → roto." },
      { t: 'mc', q: "¿Alguna vez ___ en Argentina?", o: ["has estado", "estuviste", "estás"], c: 0, ex: "Experience (alguna vez) → perfecto." },
      { t: 'fix', q: "He no comido nada.", a: ["No he comido nada."], ex: "no comes before haber." },
      { t: 'fix', q: "Ella ha escribido una carta.", a: ["Ella ha escrito una carta.", "Ha escrito una carta."], ex: "escribir → escrito." },
      { t: 'tr', q: "I have never been to Spain.", a: ["Nunca he estado en España.", "No he estado nunca en España.", "Yo nunca he estado en España."], ex: "nunca + perfecto." },
      { t: 'tr', q: "Have you finished yet? (tú)", a: ["¿Ya has terminado?", "¿Has terminado ya?"], ex: "ya = already/yet." },
    ]
  },
  {
    id: 'indefinido', group: 'tenses', title: 'Pretérito indefinido: regular verbs', level: 'A2',
    explain: `
<p>The simple past for <b>finished actions at a specific time</b> in the past (yesterday, last year, in 2015…):</p>
<table>
<tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td>habl<b>é</b></td><td>com<b>í</b></td><td>viv<b>í</b></td></tr>
<tr><td>tú</td><td>habl<b>aste</b></td><td>com<b>iste</b></td><td>viv<b>iste</b></td></tr>
<tr><td>él/ella</td><td>habl<b>ó</b></td><td>com<b>ió</b></td><td>viv<b>ió</b></td></tr>
<tr><td>nosotros</td><td>habl<b>amos</b></td><td>com<b>imos</b></td><td>viv<b>imos</b></td></tr>
<tr><td>vosotros</td><td>habl<b>asteis</b></td><td>com<b>isteis</b></td><td>viv<b>isteis</b></td></tr>
<tr><td>ellos</td><td>habl<b>aron</b></td><td>com<b>ieron</b></td><td>viv<b>ieron</b></td></tr>
</table>
<p>The accent matters: <i>hablo</i> (I speak) – <i>habló</i> (he spoke).</p>
<p>Signal words: <i>ayer, anoche, la semana pasada, el año pasado, en 2010, hace dos años</i>.</p>
<p>Spelling: <i>llegar → lle<b>gu</b>é, buscar → bus<b>qu</b>é, empezar → empe<b>c</b>é</i> (only yo).</p>`,
    ex: [
      { t: 'gap', q: "Ayer yo ___ con mi madre. (hablar)", a: ["hablé"], ex: "yo -ar → -é." },
      { t: 'gap', q: "¿Qué ___ (tú) anoche? (comer)", a: ["comiste"], ex: "tú -er → -iste." },
      { t: 'gap', q: "Mi abuelo ___ en Francia muchos años. (vivir)", a: ["vivió"], ex: "él -ir → -ió." },
      { t: 'gap', q: "El año pasado nosotros ___ a Italia. (viajar)", a: ["viajamos"], ex: "nosotros -ar → -amos." },
      { t: 'gap', q: "Ellos ___ la casa en 2015. (comprar)", a: ["compraron"], ex: "ellos -ar → -aron." },
      { t: 'gap', q: "Yo ___ tarde al trabajo. (llegar)", a: ["llegué"], ex: "llegar → llegué (gu)." },
      { t: 'mc', q: "Ayer ella ___ un libro.", o: ["compro", "compró", "compra"], c: 1, ex: "ella, past → compró (with accent)." },
      { t: 'mc', q: "La semana pasada ___ al médico.", o: ["he ido", "fui"], c: 1, ex: "Finished time (la semana pasada) → indefinido." },
      { t: 'fix', q: "Ayer he trabajado mucho.", a: ["Ayer trabajé mucho."], ex: "ayer → indefinido." },
      { t: 'tr', q: "I bought a car last year.", a: ["El año pasado compré un coche.", "Compré un coche el año pasado."], ex: "el año pasado → indefinido." },
      { t: 'tr', q: "They arrived yesterday.", a: ["Llegaron ayer.", "Ayer llegaron.", "Ellos llegaron ayer."], ex: "ellos → llegaron." },
    ]
  },
  {
    id: 'indefinido-irr', group: 'tenses', title: 'Pretérito indefinido: irregular verbs', level: 'A2',
    explain: `
<h4>ser and ir are identical!</h4>
<p><b>fui, fuiste, fue, fuimos, fuisteis, fueron</b> – <i>Fui a Madrid</i> (I went) / <i>Fue increíble</i> (It was).</p>
<h4>Irregular stems (no accents!)</h4>
<table>
<tr><th>verb</th><th>stem</th><th>yo / él</th></tr>
<tr><td>tener</td><td>tuv-</td><td>tuve / tuvo</td></tr>
<tr><td>estar</td><td>estuv-</td><td>estuve / estuvo</td></tr>
<tr><td>hacer</td><td>hic-</td><td>hice / hizo</td></tr>
<tr><td>poder</td><td>pud-</td><td>pude / pudo</td></tr>
<tr><td>poner</td><td>pus-</td><td>puse / puso</td></tr>
<tr><td>querer</td><td>quis-</td><td>quise / quiso</td></tr>
<tr><td>venir</td><td>vin-</td><td>vine / vino</td></tr>
<tr><td>decir</td><td>dij-</td><td>dije / dijo (ellos: dijeron)</td></tr>
</table>
<p>Endings: <b>-e, -iste, -o, -imos, -isteis, -ieron</b>.</p>
<p>Also: <i>dar → di, diste, dio…; ver → vi, viste, vio…</i>; stem-changing -ir verbs change in él/ellos: <i>dormir → durmió, pedir → pidió</i>.</p>`,
    ex: [
      { t: 'gap', q: "El verano pasado yo ___ a la playa. (ir)", a: ["fui"], ex: "ir: fui." },
      { t: 'gap', q: "La fiesta ___ muy divertida. (ser)", a: ["fue"], ex: "ser: fue." },
      { t: 'gap', q: "Ayer ___ (yo) mucho trabajo. (tener)", a: ["tuve"], ex: "tener: tuve." },
      { t: 'gap', q: "¿Dónde ___ (tú) ayer? (estar)", a: ["estuviste"], ex: "estar: estuviste." },
      { t: 'gap', q: "¿Qué ___ (vosotros) el fin de semana? (hacer)", a: ["hicisteis"], ex: "hacer: hicisteis." },
      { t: 'gap', q: "Mi hermana ___ la cena. (hacer)", a: ["hizo"], ex: "hacer: hizo (z!)." },
      { t: 'gap', q: "Ellos me ___ la verdad. (decir)", a: ["dijeron"], ex: "decir: dijeron (no -i-)." },
      { t: 'gap', q: "No ___ (yo) venir porque estaba enfermo. (poder)", a: ["pude"], ex: "poder: pude." },
      { t: 'mc', q: "Anoche ___ una película muy buena.", o: ["vi", "ví", "veí"], c: 0, ex: "ver: vi (no accent)." },
      { t: 'fix', q: "Ayer yo hací los deberes.", a: ["Ayer yo hice los deberes.", "Ayer hice los deberes."], ex: "hacer: hice." },
      { t: 'tr', q: "We went to the cinema on Saturday.", a: ["El sábado fuimos al cine.", "Fuimos al cine el sábado."], ex: "ir: fuimos." },
      { t: 'tr', q: "It was a great day.", a: ["Fue un día genial.", "Fue un gran día.", "Fue un día estupendo.", "Fue un día fantástico."], ex: "ser: fue." },
    ]
  },
  {
    id: 'imperfecto', group: 'tenses', title: 'Imperfecto vs. indefinido', level: 'A2',
    explain: `
<h4>Imperfecto – forms</h4>
<table>
<tr><th></th><th>-ar (hablar)</th><th>-er/-ir (comer, vivir)</th></tr>
<tr><td>yo</td><td>habl<b>aba</b></td><td>com<b>ía</b></td></tr>
<tr><td>tú</td><td>habl<b>abas</b></td><td>com<b>ías</b></td></tr>
<tr><td>él/ella</td><td>habl<b>aba</b></td><td>com<b>ía</b></td></tr>
<tr><td>nosotros</td><td>habl<b>ábamos</b></td><td>com<b>íamos</b></td></tr>
<tr><td>vosotros</td><td>habl<b>abais</b></td><td>com<b>íais</b></td></tr>
<tr><td>ellos</td><td>habl<b>aban</b></td><td>com<b>ían</b></td></tr>
</table>
<p>Only 3 irregular verbs: <b>ser</b> (era…), <b>ir</b> (iba…), <b>ver</b> (veía…).</p>
<h4>When to use which?</h4>
<table>
<tr><th>Imperfecto</th><th>Indefinido</th></tr>
<tr><td>habits in the past ("used to"): <i>De niño <b>jugaba</b> al fútbol.</i></td><td>single finished actions: <i>Ayer <b>jugué</b> al fútbol.</i></td></tr>
<tr><td>descriptions, background: <i><b>Hacía</b> sol y <b>había</b> mucha gente.</i></td><td>events that move the story on: <i>De repente <b>empezó</b> a llover.</i></td></tr>
<tr><td>ongoing action that gets interrupted: <i><b>Dormía</b> cuando…</i></td><td>the interruption: <i>…<b>sonó</b> el teléfono.</i></td></tr>
</table>`,
    ex: [
      { t: 'gap', q: "De pequeño yo ___ en un pueblo. (vivir, habit)", a: ["vivía"], ex: "Background / habit → imperfecto." },
      { t: 'gap', q: "Cuando era niña, ___ (jugar) en la calle todos los días.", a: ["jugaba"], ex: "todos los días → habit." },
      { t: 'gap', q: "Antes nosotros ___ (ir) a la playa cada verano.", a: ["íbamos"], ex: "ir: íbamos." },
      { t: 'gap', q: "Mi abuela ___ (ser) muy simpática.", a: ["era"], ex: "Description → era." },
      { t: 'mc', q: "Yo ___ la tele cuando llamaste.", o: ["veía", "vi"], c: 0, ex: "Ongoing action interrupted → imperfecto." },
      { t: 'mc', q: "Ayer ___ a mi amigo en el centro.", o: ["veía", "vi"], c: 1, ex: "Single event → indefinido." },
      { t: 'mc', q: "___ sol y hacía calor.", o: ["Hacía", "Hizo"], c: 0, ex: "Description of the scene → imperfecto." },
      { t: 'mc', q: "Estaba durmiendo cuando ___ el teléfono.", o: ["sonaba", "sonó"], c: 1, ex: "The interruption → indefinido." },
      { t: 'fix', q: "De niño fui al colegio en bicicleta todos los días.", a: ["De niño iba al colegio en bicicleta todos los días."], ex: "Habit → imperfecto." },
      { t: 'tr', q: "When I was young, I played the piano.", a: ["Cuando era joven, tocaba el piano.", "Cuando era pequeño, tocaba el piano.", "Cuando era pequeña, tocaba el piano.", "De joven tocaba el piano."], ex: "Habit → imperfecto." },
      { t: 'tr', q: "I was reading when she arrived.", a: ["Leía cuando ella llegó.", "Estaba leyendo cuando ella llegó.", "Yo leía cuando ella llegó.", "Leía cuando llegó.", "Estaba leyendo cuando llegó."], ex: "Background (imperfecto) + event (indefinido)." },
    ]
  },
  {
    id: 'tense-mix', group: 'tenses', title: 'Zeiten gemischt', level: 'A2',
    explain: `
<p>Choose the right tense – ask yourself:</p>
<ol>
<li><b>Now / always?</b> → present: <i>Trabajo en un banco.</i></li>
<li><b>Right at this moment?</b> → estar + gerund: <i>Estoy trabajando.</i></li>
<li><b>Plan for the future?</b> → ir a + infinitive: <i>Voy a trabajar.</i></li>
<li><b>Past, period not finished (today, this week, ever)?</b> → perfecto: <i>Hoy he trabajado.</i></li>
<li><b>Past, finished time (yesterday, last year)?</b> → indefinido: <i>Ayer trabajé.</i></li>
<li><b>Past habit or description?</b> → imperfecto: <i>Antes trabajaba en Madrid.</i></li>
</ol>`,
    ex: [
      { t: 'gap', q: "Normalmente yo ___ a las ocho. (levantarse)", a: ["me levanto"], ex: "Routine → present." },
      { t: 'gap', q: "Ahora mismo ___ lloviendo. (estar)", a: ["está"], ex: "Right now → estar + gerund." },
      { t: 'gap', q: "Mañana ___ a llamar a mi madre. (ir, yo)", a: ["voy"], ex: "Plan → ir a." },
      { t: 'gap', q: "Esta mañana ___ (desayunar, yo) en un bar.", a: ["he desayunado"], ex: "esta mañana → perfecto." },
      { t: 'gap', q: "En 2019 ___ (yo, viajar) a Perú.", a: ["viajé"], ex: "Specific past time → indefinido." },
      { t: 'gap', q: "De niños nosotros ___ (ver) muchos dibujos animados.", a: ["veíamos"], ex: "Past habit → imperfecto." },
      { t: 'gap', q: "¿Alguna vez ___ (comer, tú) pulpo?", a: ["has comido"], ex: "Experience → perfecto." },
      { t: 'gap', q: "Ayer ___ (ir, nosotros) a un concierto.", a: ["fuimos"], ex: "ayer → indefinido." },
      { t: 'mc', q: "Cuando llegué, mis padres ya ___.", o: ["cenaban", "cenaron", "están cenando"], c: 0, ex: "Background at that moment → imperfecto." },
      { t: 'tr', q: "Today I have worked a lot.", a: ["Hoy he trabajado mucho."], ex: "hoy → perfecto (Spain)." },
      { t: 'tr', q: "Last night I went to bed late.", a: ["Anoche me acosté tarde."], ex: "anoche → indefinido." },
    ]
  },

  // ───────────────────────── PITFALLS ─────────────────────────
  {
    id: 'por-para', group: 'pitfalls', title: 'por vs. para', level: 'A2',
    explain: `
<table>
<tr><th>para – goal, destination, purpose</th><th>por – cause, route, exchange</th></tr>
<tr><td>purpose (in order to): <i>Estudio <b>para</b> aprobar.</i></td><td>reason (because of): <i>Gracias <b>por</b> tu ayuda.</i></td></tr>
<tr><td>recipient: <i>Este regalo es <b>para</b> ti.</i></td><td>through / along: <i>Paseamos <b>por</b> el parque.</i></td></tr>
<tr><td>destination: <i>Salgo <b>para</b> Madrid.</i></td><td>exchange / price: <i>Lo compré <b>por</b> diez euros.</i></td></tr>
<tr><td>deadline: <i>Es <b>para</b> el lunes.</i></td><td>parts of the day: <i><b>por</b> la mañana, <b>por</b> la tarde</i></td></tr>
<tr><td>opinion: <i><b>Para</b> mí, es fácil.</i></td><td>means: <i><b>por</b> teléfono, <b>por</b> correo</i></td></tr>
</table>
<p>Fixed expressions: <i>por favor, por fin, por ejemplo, por eso, por supuesto</i>.</p>`,
    ex: [
      { t: 'mc', q: "Gracias ___ el regalo.", o: ["por", "para"], c: 0, ex: "Reason → por." },
      { t: 'mc', q: "Este regalo es ___ ti.", o: ["por", "para"], c: 1, ex: "Recipient → para." },
      { t: 'mc', q: "Estudio español ___ viajar a México.", o: ["por", "para"], c: 1, ex: "Purpose → para." },
      { t: 'mc', q: "Trabajo ___ la mañana.", o: ["por", "para"], c: 0, ex: "Part of the day → por." },
      { t: 'mc', q: "Los deberes son ___ el lunes.", o: ["por", "para"], c: 1, ex: "Deadline → para." },
      { t: 'mc', q: "Compré el libro ___ diez euros.", o: ["por", "para"], c: 0, ex: "Price/exchange → por." },
      { t: 'mc', q: "Hablamos ___ teléfono.", o: ["por", "para"], c: 0, ex: "Means → por." },
      { t: 'gap', q: "___ mí, el español es fácil. (in my opinion)", a: ["para"], ex: "Opinion → para." },
      { t: 'gap', q: "Paseamos ___ la playa.", a: ["por"], ex: "Along/through → por." },
      { t: 'tr', q: "Thank you for your help.", a: ["Gracias por tu ayuda.", "Gracias por su ayuda.", "Muchas gracias por tu ayuda."], ex: "por = because of." },
      { t: 'tr', q: "This is for you. (tú)", a: ["Esto es para ti.", "Es para ti."], ex: "para ti (no accent on ti)." },
    ]
  },
  {
    id: 'object-pronouns', group: 'pitfalls', title: 'Object pronouns (lo, la, le)', level: 'A2',
    explain: `
<table>
<tr><th></th><th>direct (whom/what?)</th><th>indirect (to whom?)</th></tr>
<tr><td>me</td><td>me</td><td>me</td></tr>
<tr><td>you</td><td>te</td><td>te</td></tr>
<tr><td>him / it (m.)</td><td><b>lo</b></td><td rowspan="2"><b>le</b></td></tr>
<tr><td>her / it (f.)</td><td><b>la</b></td></tr>
<tr><td>us</td><td>nos</td><td>nos</td></tr>
<tr><td>you all</td><td>os</td><td>os</td></tr>
<tr><td>them</td><td><b>los / las</b></td><td><b>les</b></td></tr>
</table>
<ul>
<li>Position: <b>before</b> the conjugated verb: <i>¿El libro? <b>Lo</b> tengo.</i></li>
<li>Attached to infinitive / gerund: <i>Voy a comprar<b>lo</b> = <b>Lo</b> voy a comprar.</i></li>
<li>Both together: indirect first, and <b>le/les → se</b>: <i>Se lo doy</i> (I give it to him).</li>
<li>In Spain, <b>le</b> is also often used for male persons: <i>Le vi ayer</i> (= Lo vi).</li>
</ul>`,
    ex: [
      { t: 'mc', q: "¿Tienes el libro? – Sí, ___ tengo.", o: ["lo", "la", "le"], c: 0, ex: "el libro → lo." },
      { t: 'mc', q: "¿Ves a María? – Sí, ___ veo.", o: ["lo", "la", "le"], c: 1, ex: "María → la." },
      { t: 'mc', q: "¿Compras las entradas? – Sí, ___ compro.", o: ["los", "las", "les"], c: 1, ex: "las entradas → las." },
      { t: 'mc', q: "___ escribo una carta a mi madre.", o: ["La", "Le", "Lo"], c: 1, ex: "to my mother (indirect) → le." },
      { t: 'mc', q: "¿Le das el regalo a Juan? – Sí, ___ doy.", o: ["le lo", "se lo", "lo le"], c: 1, ex: "le + lo → se lo." },
      { t: 'gap', q: "¿La película? Voy a ver___ mañana.", a: ["la"], ex: "Attached to the infinitive: verla." },
      { t: 'gap', q: "A mis padres ___ llamo los domingos.", a: ["los", "les"], ex: "Direct object (persons) → los; in Spain also les." },
      { t: 'fix', q: "Yo tengo lo.", a: ["Yo lo tengo.", "Lo tengo."], ex: "Pronoun before the conjugated verb." },
      { t: 'tr', q: "I love you. (tú)", a: ["Te quiero.", "Te amo.", "Yo te quiero."], ex: "te before the verb." },
      { t: 'tr', q: "Can you help me? (tú)", a: ["¿Puedes ayudarme?", "¿Me puedes ayudar?"], ex: "Attached or before." },
    ]
  },
  {
    id: 'common-mistakes', group: 'pitfalls', title: 'Typische Fehler (tener, hacer, muy/mucho, a personal)', level: 'A1',
    explain: `
<h4>tener instead of "to be"</h4>
<p><i><b>Tengo</b> hambre / sed / frío / calor / sueño / miedo / prisa / razón.</i> – I'm hungry / thirsty / cold / hot / sleepy / afraid / in a hurry / right.<br>
Age: <i><b>Tengo</b> 30 años</i> (not <s>soy 30</s>).</p>
<h4>Weather with hacer</h4>
<p><i><b>Hace</b> calor / frío / sol / viento / buen tiempo.</i> But: <i>Llueve. Nieva. Está nublado.</i></p>
<h4>muy vs. mucho</h4>
<ul>
<li><b>muy</b> + adjective/adverb: <i>muy bonito, muy bien</i></li>
<li><b>mucho/a/os/as</b> + noun (agrees!): <i>mucha gente, muchos libros</i>; after a verb: <i>Trabajo <b>mucho</b>.</i></li>
</ul>
<h4>a personal</h4>
<p>Before a person as direct object, add <b>a</b>: <i>Veo <b>a</b> María. Visito <b>a</b> mis abuelos.</i> (But: <i>Veo la casa.</i>)</p>
<h4>False friends</h4>
<p><i>embarazada</i> = pregnant (not embarrassed), <i>constipado</i> = having a cold, <i>éxito</i> = success (exit = salida), <i>librería</i> = bookshop.</p>`,
    ex: [
      { t: 'mc', q: "___ mucha hambre.", o: ["Estoy", "Soy", "Tengo"], c: 2, ex: "tener hambre." },
      { t: 'mc', q: "¿Cuántos años ___?", o: ["eres", "tienes", "estás"], c: 1, ex: "Age → tener." },
      { t: 'mc', q: "Hoy ___ mucho calor.", o: ["hace", "es", "está"], c: 0, ex: "Weather → hace." },
      { t: 'mc', q: "El examen fue ___ difícil.", o: ["mucho", "muy"], c: 1, ex: "muy + adjective." },
      { t: 'mc', q: "Hay ___ gente en la playa.", o: ["mucho", "mucha", "muy"], c: 1, ex: "gente is feminine → mucha." },
      { t: 'mc', q: "Visito ___ mis abuelos los domingos.", o: ["–", "a", "de"], c: 1, ex: "Person as object → a personal." },
      { t: 'fix', q: "Soy 25 años.", a: ["Tengo 25 años.", "Tengo veinticinco años."], ex: "Age → tener." },
      { t: 'fix', q: "Estoy frío.", a: ["Tengo frío."], ex: "tener frío." },
      { t: 'fix', q: "Trabajo muy.", a: ["Trabajo mucho."], ex: "After a verb → mucho." },
      { t: 'tr', q: "I'm thirsty.", a: ["Tengo sed.", "Yo tengo sed."], ex: "tener sed." },
      { t: 'tr', q: "It's cold today.", a: ["Hoy hace frío.", "Hace frío hoy."], ex: "Weather → hace." },
      { t: 'tr', q: "You're right. (tú)", a: ["Tienes razón.", "Tú tienes razón."], ex: "tener razón." },
    ]
  },
];

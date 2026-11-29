// ===== worlds/w1.js: World 1 · Nos conocemos — all Spanish lives here =====
// Rules: A1 Spain Spanish, every line has an English translation (en).
'use strict';

const CHARS = {
  n: { n: '', e: '', v: 'elvira' },
  z: { n: 'Zeta', e: '🐈', v: 'zeta' },
  lucia: { n: 'Lucía', e: '👮🏻‍♀️', v: 'elvira_hi', c: '#2c4a8a' },
  pablo: { n: 'Pablo', e: '🤵🏻', v: 'alvaro_lo', c: '#333' },
  maria: { n: 'María', e: '👩🏽‍🍳', v: 'ximena_hi', c: '#eee' },
  ion: { n: 'Ion', e: '💇🏻‍♂️', v: 'alvaro_hi', c: '#8e44ad' },
  javier: { n: 'Javier', e: '👮🏻‍♂️', v: 'alvaro_lo', c: '#2c4a8a' },
  fatou: { n: 'Fatou', e: '👩🏿‍⚕️', v: 'elvira_lo', c: '#7ecbd1' },
  kenji: { n: 'Kenji', e: '👨🏻‍🏫', v: 'alvaro_hi', c: '#27ae60' },
  paco: { n: 'Paco', e: '👨🏼‍🦳', v: 'alvaro_lo', c: '#f1c40f' },
  rosa: { n: 'Rosa', e: '👩🏽‍🦱', v: 'ximena_lo', c: '#f39c12' },
  lin: { n: 'Lin', e: '👩🏻', v: 'ximena_hi', c: '#e84393' },
  omar: { n: 'Omar', e: '👨🏽', v: 'alvaro_lo', c: '#d35400' },
  dani: { n: 'Dani', e: '👨🏼', v: 'alvaro_hi', c: '#16a085' },
  ana: { n: 'Ana', e: '👩🏼', v: 'elvira_hi', c: '#c0392b' },
  marco: { n: 'Marco', e: '👨🏻‍💼', v: 'alvaro_lo', c: '#34495e' },
  olena: { n: 'Olena', e: '👩🏼‍💼', v: 'ximena_lo', c: '#2980b9' },
  karim: { n: 'Karim', e: '👨🏽‍💻', v: 'alvaro_lo' },
  pareja: { n: 'Tom y Kate', e: '👫🏻', v: 'alvaro_hi' },
  carmen: { n: 'Carmen', e: '👩🏻‍💼', v: 'elvira_hi' },
  elena: { n: 'Elena', e: '👩🏼‍🏫', v: 'elvira_lo' },
  wei: { n: 'Wei', e: '👩🏻‍🦱', v: 'ximena_hi' },
  amadou: { n: 'Amadou', e: '👨🏿‍🦲', v: 'alvaro_lo' },
  bilal: { n: 'Bilal', e: '👨🏽', v: 'alvaro_hi' },
  larissa: { n: 'Larissa', e: '👩🏽', v: 'ximena_hi' },
  chinedu: { n: 'Chinedu', e: '👨🏿', v: 'alvaro_lo' },
  joy: { n: 'Joy', e: '👩🏻', v: 'ximena_hi' },
  lola: { n: 'Lola', e: '🧑🏻‍🚒', v: 'elvira_lo', c: '#c0392b' },
  hiro: { n: 'Hiro', e: '👨🏻‍🍳', v: 'alvaro_hi', c: '#fff' },
  toni: { n: 'Toni', e: '🧔🏻', v: 'alvaro_lo', c: '#b03a2e' },
  pepe: { n: 'Pepe', e: '👴🏼', v: 'alvaro_lo', c: '#2471a3' },
  jorge: { n: 'Jorge', e: '📺', v: 'alvaro_lo', c: '#555' },
  nadia: { n: 'Nadia', e: '👩🏼‍🎤', v: 'ximena_hi', c: '#8e44ad' },
  chiara: { n: 'Chiara', e: '👩🏻‍✈️', v: 'elvira_hi', c: '#1f618d' },
  mercedes: { n: 'Mercedes', e: '👩🏽‍⚖️', v: 'elvira_lo', c: '#222' },
  iker: { n: 'Iker', e: '🏊🏻‍♂️', v: 'alvaro_hi', c: '#e74c3c' },
  emma: { n: 'Emma', e: '👩🏼‍💻', v: 'ximena_lo', c: '#5d6d7e' },
  ines: { n: 'Inés', e: '👩🏻‍⚕️', v: 'elvira_hi', c: '#76d7c4' },
};

const SCRIPTS = {};

// ---------------- Episode 1 · El aeropuerto ----------------
SCRIPTS.e1 = [
  { stage: ['airport', ['h', 'z']] },
  { w: 'n', es: 'Madrid. El aeropuerto. Son las ocho de la mañana.', en: 'Madrid. The airport. It\'s eight in the morning.' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'h', es: '¡Hola, Madrid!', en: 'Hello, Madrid!' },
  { stage: ['airport', ['lucia', 'h', 'z']] },
  { w: 'lucia', es: '¡Buenos días! ¿Qué tal?', en: 'Good morning! How are you?', ch: [
    { es: 'Bien, gracias. ¿Y usted?', en: 'Fine, thanks. And you?', r: [{ w: 'lucia', es: 'Muy bien, gracias.', en: 'Very well, thank you.' }] },
    { es: 'Regular...', en: 'So-so...', r: [{ w: 'lucia', es: '¿Regular? ¡Ánimo! Está en Madrid.', en: 'So-so? Cheer up! You\'re in Madrid.' }] },
    { es: 'Muy mal. ¡Tengo sueño!', en: 'Very bad. I\'m sleepy!', r: [{ w: 'lucia', es: '¡Ja, ja! Normal. Son las ocho de la mañana.', en: 'Ha ha! That\'s normal. It\'s eight in the morning.' }] },
  ] },
  { w: 'lucia', es: 'Me llamo Lucía. Soy española, soy policía y trabajo aquí, en el aeropuerto.', en: 'My name is Lucía. I\'m Spanish, I\'m a police officer and I work here, at the airport.' },
  { w: 'lucia', es: 'Estamos en el aeropuerto de Madrid-Barajas.', en: 'We\'re at Madrid-Barajas airport.', pic: '✈️' },
  { w: 'lucia', es: '¿Cómo se llama usted?', en: 'What\'s your name? (formal)', input: 'name' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.', tu: 1 },
  { w: 'lucia', es: '¿{name}? ¿Cómo se escribe?', en: '{name}? How do you spell it?' },
  { w: 'h', es: '{spellName}.', en: '(you spell your name, letter by letter)' },
  { w: 'lucia', es: '¡Perfecto! ¿Y de dónde es usted?', en: 'Perfect! And where are you from? (formal)', pick: 'nat' },
  { w: 'lucia', es: '¡Ah, muy bien! ¿Y qué lenguas habla?', en: 'Ah, very good! And what languages do you speak?', ch: [
    { es: 'Hablo árabe e inglés. ¡Y un poco de español!', en: 'I speak Arabic and English. And a bit of Spanish!' },
    { es: 'Hablo inglés y francés. ¡Y un poco de español!', en: 'I speak English and French. And a bit of Spanish!' },
    { es: 'Hablo español, pero no muy bien.', en: 'I speak Spanish, but not very well.' },
  ] },
  { w: 'lucia', es: '¡Qué bien! Yo hablo español, inglés y un poco de francés.', en: 'How nice! I speak Spanish, English and a bit of French.' },
  { w: 'lucia', es: '¿Y dónde vive usted? ¿Aquí, en Madrid?', en: 'And where do you live? Here, in Madrid? (formal)', ch: [
    { es: 'Sí, pero hoy es mi primer día.', en: 'Yes, but today is my first day.', r: [{ w: 'lucia', es: '¡Encantada, {name}! Bienvenid{o|a} a Madrid.', en: 'Nice to meet you, {name}! Welcome to Madrid.' }] },
  ] },
  { w: 'lucia', es: 'Una cosa más: el número de emergencias en España es el uno, uno, dos.', en: 'One more thing: the emergency number in Spain is 112.', pic: '🚨' },
  { w: 'h', es: 'El uno, uno, dos. ¡Gracias!', en: 'One, one, two. Thank you!' },
  { w: 'lucia', es: 'De nada.', en: 'You\'re welcome.' },
  { w: 'lucia', es: '¿Y la gata? ¿Cómo se llama?', en: 'And the cat? What\'s her name?' },
  { w: 'h', es: 'Se llama Zeta. Zeta, como la letra Z.', en: 'Her name is Zeta. Zeta, like the letter Z.' },
  { w: 'lucia', es: '¡Hola, Zeta! ¡Bienvenida a Madrid!', en: 'Hello, Zeta! Welcome to Madrid!' },
  { w: 'z', es: '¡Miau! ¡Miau!', en: 'Meow! Meow!' },
  { stage: ['airport', ['lucia', 'h']] },
  { w: 'n', es: '¡Oh, no! Zeta corre a la calle.', en: 'Oh no! Zeta runs out into the street.' },
  { w: 'lucia', es: '¡Corra, {name}! ¡Corra! ¡Hasta luego!', en: 'Run, {name}! Run! See you later!' },
  { w: 'h', es: '¡Gracias, Lucía! ¡Adiós!', en: 'Thank you, Lucía! Goodbye!' },
];

// ---------------- Episode 2 · La calle (people in the street) ----------------
SCRIPTS.pablo = [
  { w: 'pablo', es: '¡Hola! ¡Buenos días! ¿Qué tal?', en: 'Hi! Good morning! How are you?', ch: [
    { es: 'Bien, ¿y tú?', en: 'Good, and you?', r: [{ w: 'pablo', es: '¡Muy bien!', en: 'Very well!' }] },
    { es: 'Regular.', en: 'So-so.', r: [{ w: 'pablo', es: '¿Regular? ¡Un café, rápido!', en: 'So-so? A coffee, quick!' }] },
    { es: 'Mal. ¡No encuentro a mi gata!', en: 'Bad. I can\'t find my cat!', r: [{ w: 'pablo', es: '¿Tu gata? ¡Oh, no! ¿Cómo se llama?', en: 'Your cat? Oh no! What\'s her name?' }, { w: 'h', es: 'Se llama Zeta. Es gris.', en: 'Her name is Zeta. She\'s grey.' }] },
  ] },
  { w: 'pablo', es: 'Me llamo Pablo. Soy camarero y trabajo aquí, en el bar.', en: 'My name is Pablo. I\'m a waiter and I work here, in the bar.' },
  { w: 'pablo', es: '¿Qué bebes? ¿Un café con leche? ¿Agua? ¿Una cerveza?', en: 'What will you drink? A white coffee? Water? A beer?', ch: [
    { es: 'Un café con leche, por favor.', en: 'A white coffee, please.', r: [{ w: 'pablo', es: '¡Aquí tienes! Una taza de café con leche.', en: 'Here you are! A cup of white coffee.', pic: '☕' }] },
    { es: 'Agua, por favor.', en: 'Water, please.', r: [{ w: 'pablo', es: '¡Aquí tienes! Una botella de agua.', en: 'Here you are! A bottle of water.', pic: '💧' }] },
    { es: 'Una cerveza, por favor.', en: 'A beer, please.', r: [{ w: 'pablo', es: '¿Una cerveza? ¡Son las nueve de la mañana! Mejor un café.', en: 'A beer? It\'s nine in the morning! Better a coffee.', pic: '☕' }] },
  ] },
  { w: 'pablo', es: '¿Una gata gris? Mmm... No sé. ¡Mira en la calle!', en: 'A grey cat? Hmm... I don\'t know. Look in the street!' },
];
SCRIPTS.maria = [
  { w: 'maria', es: '¡Buenos días! Me llamo María. Soy colombiana, de Bogotá.', en: 'Good morning! My name is María. I\'m Colombian, from Bogotá.' },
  { w: 'maria', es: 'Soy cocinera. Cocino en este restaurante. ¿Tú cocinas?', en: 'I\'m a cook. I cook in this restaurant. Do you cook?', ch: [
    { es: 'Sí, cocino mucho.', en: 'Yes, I cook a lot.', r: [{ w: 'maria', es: '¡Qué bien!', en: 'Great!' }] },
    { es: 'No, no cocino. ¡Como en el bar!', en: 'No, I don\'t cook. I eat at the bar!', r: [{ w: 'maria', es: '¡Ja, ja! Pablo, el camarero, es mi amigo.', en: 'Ha ha! Pablo, the waiter, is my friend.' }] },
  ] },
  { w: 'maria', es: '¿Una gata gris? ¡Sí! Corre por la calle. ¡Mira, allí!', en: 'A grey cat? Yes! She\'s running down the street. Look, over there!' },
];
SCRIPTS.ion = [
  { w: 'ion', es: 'Hola, ¿qué tal? Soy Ion. Soy rumano, de Bucarest.', en: 'Hi, how are you? I\'m Ion. I\'m Romanian, from Bucharest.' },
  { w: 'ion', es: 'Soy peluquero y trabajo en esta peluquería.', en: 'I\'m a hairdresser and I work in this hairdresser\'s.' },
  { w: 'ion', es: '¿Tú también eres peluquer{o|a}?', en: 'Are you a hairdresser too?', ch: [
    { es: 'No, no soy peluquer{o|a}.', en: 'No, I\'m not a hairdresser.', r: [{ w: 'ion', es: 'Vale. ¡Hasta luego!', en: 'OK. See you later!' }] },
    { es: 'No... ¡Es mi primer día en Madrid!', en: 'No... It\'s my first day in Madrid!', r: [{ w: 'ion', es: '¡Ah! ¡Bienvenid{o|a}!', en: 'Ah! Welcome!' }] },
  ] },
];
SCRIPTS.javier = [
  { w: 'javier', es: 'Buenos días. Soy Javier. Soy policía y trabajo en la comisaría.', en: 'Good morning. I\'m Javier. I\'m a police officer and I work at the police station.' },
  { w: 'javier', es: 'Una pregunta: ¿cuál es el número de emergencias en España?', en: 'A question: what\'s the emergency number in Spain?', ch: [
    { es: 'El uno, uno, dos: el 112.', en: 'One, one, two: 112.', r: [{ w: 'javier', es: '¡Muy bien! El número de emergencias es el 112: uno, uno, dos.', en: 'Very good! The emergency number is 112: one, one, two.', pic: '🚨' }] },
    { es: 'No sé.', en: 'I don\'t know.', r: [{ w: 'javier', es: 'Es el 112: uno, uno, dos. ¡Es muy importante!', en: 'It\'s 112: one, one, two. It\'s very important!', pic: '🚨' }] },
  ] },
  { w: 'javier', es: '¿Una gata? Mmm... No, no. No creo. ¡En la comisaría no hay gatas!', en: 'A cat? Hmm... I don\'t think so. There are no cats in the police station!' },
];
SCRIPTS.fatou = [
  { w: 'fatou', es: '¡Hola! ¿Cómo estás?', en: 'Hi! How are you?', ch: [
    { es: 'Muy bien, gracias. ¿Y tú?', en: 'Very well, thanks. And you?', r: [{ w: 'fatou', es: 'Bien, bien. Un poco cansada.', en: 'Fine, fine. A bit tired.' }] },
    { es: 'Mal. ¡No encuentro a mi gata!', en: 'Bad. I can\'t find my cat!', r: [{ w: 'fatou', es: '¡Oh, no! ¿Cómo se llama?', en: 'Oh no! What\'s her name?' }, { w: 'h', es: 'Se llama Zeta.', en: 'Her name is Zeta.' }] },
  ] },
  { w: 'fatou', es: 'Me llamo Fatou. Soy senegalesa, de Dakar. Soy enfermera.', en: 'My name is Fatou. I\'m Senegalese, from Dakar. I\'m a nurse.' },
  { w: 'fatou', es: 'Trabajo en el hospital, de noche. Ahora voy a mi casa.', en: 'I work at the hospital, at night. Now I\'m going home.' },
];
SCRIPTS.kenji = [
  { w: 'kenji', es: '¡Hola! ¿Cómo estás? Soy Kenji. Soy japonés, de Osaka.', en: 'Hi! How are you? I\'m Kenji. I\'m Japanese, from Osaka.' },
  { w: 'kenji', es: 'Soy maestro. Trabajo en este colegio. Tengo dieciséis estudiantes y tienen siete años.', en: 'I\'m a primary-school teacher. I work at this school. I have sixteen students and they\'re seven.' },
  { w: 'kenji', es: 'En el colegio, nosotros escuchamos, leemos, escribimos... ¡y cantamos! Mis estudiantes aprenden mucho.', en: 'At school we listen, read, write... and sing! My students learn a lot.' },
  { w: 'kenji', es: '¿Una gata gris? ¡Sí! Mis estudiantes miran por la ventana: ¡una gata en la calle!', en: 'A grey cat? Yes! My students are looking out of the window: a cat in the street!' },
];
SCRIPTS.paco = [
  { w: 'paco', es: '¡Buenos días! Soy Paco, el taxista. Trabajo en la calle, ¡en mi taxi!', en: 'Good morning! I\'m Paco, the taxi driver. I work in the street, in my taxi!', pic: '🚕' },
  { w: 'paco', es: 'Soy español, de Madrid. Madrid es una ciudad muy grande.', en: 'I\'m Spanish, from Madrid. Madrid is a very big city.' },
  { w: 'paco', es: '¿Y tú? ¿De dónde eres? ¿De qué país?', en: 'And you? Where are you from? Which country?' },
  { w: 'h', es: 'Soy {nat}.', en: 'I\'m {nat}.' },
  { w: 'paco', es: '¡Bienvenid{o|a}! ¿Y cuántos años tienes?', en: 'Welcome! And how old are you?', input: 'age' },
  { w: 'h', es: 'Tengo {ageW} años.', en: 'I\'m {age}.' },
  { w: 'paco', es: '¡Ah, muy bien! Yo tengo sesenta y dos años y mi madre tiene noventa. ¡Uf!', en: 'Ah, very good! I\'m sixty-two and my mother is ninety. Phew!' },
];
SCRIPTS.rosa = [
  { w: 'rosa', es: '¡Hola! Soy Rosa. Soy cartera: camino por la calle todo el día.', en: 'Hi! I\'m Rosa. I\'m a postal worker: I walk along the street all day.', pic: '📬' },
  { w: 'rosa', es: 'Camino mucho, ¡veinte kilómetros al día! Y hoy tengo catorce cartas.', en: 'I walk a lot, twenty kilometres a day! And today I have fourteen letters.' },
  { w: 'rosa', es: '¿Tienes correo electrónico?', en: 'Do you have an email address?', ch: [
    { es: 'Sí, tengo correo electrónico.', en: 'Yes, I have an email address.', r: [{ w: 'rosa', es: '¡Bien! Yo no. ¡Yo soy cartera! Ja, ja.', en: 'Good! I don\'t. I\'m a postwoman! Ha ha.' }] },
    { es: 'No, no tengo.', en: 'No, I don\'t.', r: [{ w: 'rosa', es: '¡Como yo! Ja, ja.', en: 'Like me! Ha ha.' }] },
  ] },
];
SCRIPTS.lin = [
  { w: 'lin', es: '¡Buenos días! Me llamo Lin. Soy china, de Shanghái.', en: 'Good morning! My name is Lin. I\'m Chinese, from Shanghai.' },
  { w: 'lin', es: 'Soy florista. ¿Te gustan las flores?', en: 'I\'m a florist. Do you like flowers?', pic: '💐', ch: [
    { es: '¡Sí, mucho!', en: 'Yes, a lot!', r: [{ w: 'lin', es: '¡Una flor para ti!', en: 'A flower for you!', pic: '🌹' }] },
    { es: 'No mucho.', en: 'Not much.', r: [{ w: 'lin', es: '¿No? ¡Qué pena!', en: 'No? What a shame!' }] },
  ] },
  { w: 'lin', es: 'Hablo chino, español e inglés. ¿Y tú? ¿Qué lenguas hablas?', en: 'I speak Chinese, Spanish and English. And you? What languages do you speak?', ch: [
    { es: 'Hablo árabe, inglés y un poco de español.', en: 'I speak Arabic, English and a bit of Spanish.', tu: 1 },
    { es: 'Hablo inglés y un poco de español.', en: 'I speak English and a bit of Spanish.', tu: 1 },
  ] },
  { w: 'lin', es: '¡Muy bien! Tu español es bueno. Yo aprendo español en una escuela.', en: 'Very good! Your Spanish is good. I\'m learning Spanish at a school.' },
  { w: 'lin', es: 'Una pregunta: ¿cómo se dice «flor» en tu lengua?', en: 'A question: how do you say "flower" in your language?', ch: [
    { es: 'No sé... ¡No entiendo!', en: 'I don\'t know... I don\'t understand!', r: [{ w: 'lin', es: '¡No pasa nada! Mira: esto es una flor.', en: 'No problem! Look: this is a flower.', pic: '🌹' }] },
    { es: 'En árabe, «warda».', en: 'In Arabic, "warda".', r: [{ w: 'lin', es: '¡Warda! ¡Qué bonito!', en: 'Warda! How pretty!' }] },
    { es: 'En inglés, «flower».', en: 'In English, "flower".', r: [{ w: 'lin', es: '¡Flower! Sí, sí.', en: 'Flower! Yes, yes.' }] },
  ] },
];
SCRIPTS.omar = [
  { w: 'omar', es: '¡Hola! Soy Omar. Soy marroquí, de Tánger. Soy panadero.', en: 'Hi! I\'m Omar. I\'m Moroccan, from Tangier. I\'m a baker.', pic: '🥖' },
  { w: 'omar', es: 'Trabajo de noche y desayuno a las seis de la mañana. ¡Quince panes por hora!', en: 'I work at night and I have breakfast at six in the morning. Fifteen loaves an hour!' },
  { w: 'omar', es: '¿Y tú? ¿Qué desayunas?', en: 'And you? What do you have for breakfast?', ch: [
    { es: 'Desayuno café con leche y pan.', en: 'I have white coffee and bread.', r: [{ w: 'omar', es: '¡Pan! ¡Muy bien!', en: 'Bread! Very good!' }] },
    { es: 'Desayuno té y pan con aceite.', en: 'I have tea and bread with oil.', r: [{ w: 'omar', es: '¡Como en Marruecos! ¡Qué rico!', en: 'Like in Morocco! Delicious!' }] },
  ] },
];
SCRIPTS.dani = [
  { w: 'dani', es: '¡Buenos días! Soy Dani. Soy argentino, de Buenos Aires.', en: 'Good morning! I\'m Dani. I\'m Argentinian, from Buenos Aires.' },
  { w: 'dani', es: 'Soy frutero. Mira: uvas, cerezas, sandía...', en: 'I\'m a greengrocer. Look: grapes, cherries, watermelon...', pic: '🍇🍒🍉' },
  { w: 'dani', es: '¿Qué comes? ¿Uvas o cerezas?', en: 'What will you eat? Grapes or cherries?', ch: [
    { es: 'Uvas, por favor.', en: 'Grapes, please.', r: [{ w: 'dani', es: '¡Aquí tienes! Las uvas, para ti. ¿Dinero? No, no. ¡Gratis!', en: 'Here you are! The grapes, for you. Money? No, no. Free!', pic: '🍇' }] },
    { es: 'Cerezas, por favor.', en: 'Cherries, please.', r: [{ w: 'dani', es: '¡Aquí tienes! Las cerezas, para ti. ¿Dinero? No, no. ¡Gratis!', en: 'Here you are! The cherries, for you. Money? No, no. Free!', pic: '🍒' }] },
    { es: '¡Sandía!', en: 'Watermelon!', r: [{ w: 'dani', es: '¿Una sandía? ¡Es muy grande! Ja, ja.', en: 'A watermelon? It\'s very big! Ha ha.', pic: '🍉' }] },
  ] },
];
SCRIPTS.ana = [
  { w: 'ana', es: '¡Hola! Me llamo Ana. ¿Y tú? ¿Cómo te llamas?', en: 'Hi! My name is Ana. And you? What\'s your name?' },
  { w: 'h', es: 'Me llamo {name}. ¿Eres de Madrid?', en: 'My name is {name}. Are you from Madrid?' },
  { w: 'ana', es: 'No, soy portuguesa, de Lisboa. Mis padres viven en Lisboa, pero yo vivo aquí, en Madrid. ¿Y tú? ¿De dónde eres?', en: 'No, I\'m Portuguese, from Lisbon. My parents live in Lisbon, but I live here, in Madrid. And you? Where are you from?' },
  { w: 'h', es: 'Soy {nat}. ¿Hablas inglés?', en: 'I\'m {nat}. Do you speak English?' },
  { w: 'ana', es: 'Sí, hablo portugués, inglés y español. ¿Y tú? ¿Hablas portugués?', en: 'Yes, I speak Portuguese, English and Spanish. And you? Do you speak Portuguese?', ch: [
    { es: 'No, no hablo portugués. Lo siento.', en: 'No, I don\'t speak Portuguese. Sorry.', r: [{ w: 'ana', es: '¡No pasa nada!', en: 'No problem!' }] },
  ] },
  { w: 'ana', es: 'Soy fotógrafa. Mira mis fotos de Madrid.', en: 'I\'m a photographer. Look at my photos of Madrid.', pic: '📷' },
  { w: 'ana', es: 'Tengo diecisiete fotos de una gata gris. Mmm... ¿Es tu gata?', en: 'Hmm... Is this your cat?', pic: '🖼️🐈', ch: [
    { es: '¡Sí! ¡Es Zeta! ¿Dónde está?', en: 'Yes! It\'s Zeta! Where is she?' },
  ] },
  { w: 'ana', es: 'Está en el Ayuntamiento. ¡Mira la foto! Son las once.', en: 'She\'s at the town hall. Look at the photo! It\'s eleven o\'clock.', pic: '🏛️🐈' },
  { w: 'ana', es: 'Y mira esta foto: Zeta... ¡y una cola negra! ¿Es otro gato?', en: 'And look at this photo: Zeta... and a black tail! Is it another cat?', pic: '🖼️🐈‍⬛', clue: 'w1c1' },
  { w: 'ana', es: '¿Tienes correo electrónico?', en: 'Have you got an email address?', ch: [
    { es: 'Sí, claro.', en: 'Yes, of course.', r: [{ w: 'ana', es: 'Vale. Te escribo un correo con las fotos de Zeta.', en: 'OK. I\'ll send you an email with the photos of Zeta.' }] },
  ] },
  { w: 'ana', es: 'Y mi número de teléfono móvil es el seis, cuatro, uno, dos, tres, cinco, ocho, siete, nueve.', en: 'And my mobile number is 641 235 879.', rate: 1.6, ch: [
    { es: '¿Puedes hablar más despacio, por favor?', en: 'Can you speak more slowly, please?', tu: 1, r: [{ w: 'ana', es: '¡Perdona! Seis, cuatro, uno... dos, tres, cinco... ocho, siete, nueve.', en: 'Sorry! 641... 235... 879.', rate: 0.75 }] },
  ] },
  { w: 'h', es: '¡Gracias, Ana!', en: 'Thanks, Ana!' },
  { w: 'ana', es: '¡De nada! ¡Hasta luego!', en: 'You\'re welcome! See you later!' },
];

// ---------------- Episode 3 · El Ayuntamiento ----------------
SCRIPTS.e3 = [
  { stage: ['office', ['h'], '38'] },
  { w: 'n', es: 'El Ayuntamiento de Madrid. Son las doce menos cuarto.', en: 'Madrid town hall. It\'s quarter to twelve.' },
  { w: 'n', es: 'La oficina de empadronamiento abre de nueve a tres.', en: 'The registration office is open from nine to three.' },
  { w: 'n', es: 'Hay mucha gente. El número de {name} es el cuarenta y tres.', en: 'There are lots of people. {name}\'s number is forty-three.', pic: '🎫' },
  { stage: ['office', ['marco', 'h'], '38'] },
  { w: 'marco', es: 'Buenos días. Soy Marco. Soy italiano, de Roma.', en: 'Good morning. I\'m Marco. I\'m Italian, from Rome.' },
  { w: 'marco', es: 'Soy abogado. Trabajo en una oficina en la calle Mayor.', en: 'I\'m a lawyer. I work in an office on Calle Mayor.' },
  { w: 'marco', es: '¿Y tú? ¿A qué te dedicas?', en: 'And you? What do you do?', pick: 'job' },
  { w: 'marco', es: '¡Ah, muy bien! ¿Y vives en Madrid?', en: 'Ah, very good! And do you live in Madrid?', ch: [
    { es: 'Sí... ¡Es mi primer día!', en: 'Yes... It\'s my first day!', r: [{ w: 'marco', es: '¡Bienvenid{o|a}! Yo vivo aquí, en el distrito Centro.', en: 'Welcome! I live here, in the Centro district.' }] },
  ] },
  { stage: ['office', ['karim', 'h'], '39'] },
  { w: 'karim', es: 'Hola, ¿qué tal? Perdona, ¿qué número tienes?', en: 'Hi, how are you? Excuse me, what number have you got?' },
  { w: 'h', es: 'El cuarenta y tres. ¿Y tú?', en: 'Forty-three. And you?' },
  { w: 'karim', es: 'El cuarenta y uno. Estoy regular: estoy cansado. ¡Estoy aquí desde las nueve!', en: 'Forty-one. I\'m so-so: I\'m tired. I\'ve been here since nine!' },
  { w: 'karim', es: 'Me llamo Karim. ¿Y tú? ¿Cómo te llamas?', en: 'My name is Karim. And you? What\'s your name?' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.', tu: 1 },
  { w: 'karim', es: '¡Encantado, {name}! Yo soy palestino. Soy de Gaza, una ciudad muy grande. ¿Y tú? ¿De dónde eres?', en: 'Nice to meet you, {name}! I\'m Palestinian. I\'m from Gaza, a very big city. And you? Where are you from?', ch: [{ es: 'Soy {nat}.', en: 'I\'m {nat}.' }] },
  { w: 'karim', es: '¿Y a qué te dedicas?', en: 'And what do you do?', ch: [{ es: 'Soy {job}.', en: 'I\'m a/an {job}.' }] },
  { w: 'karim', es: 'Soy ingeniero informático: soy programador. Trabajo desde casa, en remoto.', en: 'I\'m a software engineer: I\'m a programmer. I work from home, remotely.', pic: '👨🏽‍💻' },
  { w: 'karim', es: 'Normalmente trabajo desde las ocho de la mañana hasta las cuatro de la tarde.', en: 'I usually work from eight in the morning until four in the afternoon.' },
  { w: 'karim', es: 'Tengo pareja y dos hijos. Mis hijos tienen ocho y diez años. ¿Y tú? ¿Tienes pareja?', en: 'I have a partner and two sons. My sons are eight and ten. And you? Have you got a partner?', ch: [
    { es: 'Sí, tengo pareja.', en: 'Yes, I have a partner.' },
    { es: 'No, no tengo pareja.', en: 'No, I haven\'t got a partner.' },
  ] },
  { w: 'karim', es: 'Mis padres viven en Gaza. Mis hijos comen en el colegio y yo como en casa, con mi ordenador.', en: 'My parents live in Gaza. My sons eat at school and I eat at home, with my computer.' },
  { w: 'karim', es: 'En casa hablamos árabe. Mis hijos hablan árabe, inglés y español.', en: 'At home we speak Arabic. My sons speak Arabic, English and Spanish.' },
  { w: 'karim', es: '¿Y tú? ¿Qué lenguas hablas?', en: 'And you? What languages do you speak?', ch: [
    { es: 'Hablo un poco de español.', en: 'I speak a bit of Spanish.', r: [{ w: 'karim', es: '¡Muy bien! Mis hijos aprenden español en el colegio.', en: 'Very good! My sons learn Spanish at school.' }] },
  ] },
  { w: 'karim', es: '¿Y dónde vives?', en: 'And where do you live?', ch: [
    { es: 'No sé... ¡No tengo piso!', en: 'I don\'t know... I haven\'t got a flat!', r: [{ w: 'karim', es: 'Nosotros vivimos en Tetuán. Es un distrito muy bonito.', en: 'We live in Tetuán. It\'s a very nice district.' }] },
  ] },
  { w: 'karim', es: 'Hoy hace sol. Mis hijos están en el colegio... ¡y yo, aquí!', en: 'It\'s sunny today. My sons are at school... and me, here!', pic: '☀️🏫' },
  { stage: ['office', ['olena', 'h'], '40'] },
  { w: 'n', es: '¡Número cuarenta!', en: 'Number forty!' },
  { w: 'olena', es: 'Buenos días. Me llamo Olena y me apellido Kovalenko. Soy ucraniana, de Kiev.', en: 'Good morning. My name is Olena and my surname is Kovalenko. I\'m Ukrainian, from Kyiv.' },
  { w: 'olena', es: 'Soy arquitecta. ¿Cómo se escribe mi apellido? Ka, o, uve, a, ele, e, ene, ka, o.', en: 'I\'m an architect. How is my surname spelt? K, O, V, A, L, E, N, K, O.' },
  { w: 'h', es: '¿Kovalenko? ¿Con be o con uve?', en: 'Kovalenko? With a B or with a V?' },
  { w: 'olena', es: 'Con uve. Uve de Valencia.', en: 'With a V. V for Valencia.' },
  { w: 'olena', es: '¿Y él? ¿Es Marco? Él es abogado, ¿no?', en: 'And him? Is that Marco? He\'s a lawyer, isn\'t he?' },
  { w: 'olena', es: '¡Hay muchas personas este mes! Muchas personas nuevas en Madrid.', en: 'There are so many people this month! Lots of new people in Madrid.' },
  { stage: ['office', ['pareja', 'h'], '41'] },
  { w: 'n', es: '¡Número cuarenta y uno! Karim va a la mesa.', en: 'Number forty-one! Karim goes to the desk.' },
  { w: 'h', es: 'Hola. ¿Vosotros sois de aquí?', en: 'Hi. Are you (two) from here?' },
  { w: 'pareja', es: 'No, somos de Canadá, de Toronto. ¿Y tú? ¿De dónde eres?', en: 'No, we\'re from Canada, from Toronto. And you? Where are you from?' },
  { w: 'h', es: 'Soy {nat}. ¿Y dónde vivís?', en: 'I\'m {nat}. And where do you (two) live?' },
  { w: 'pareja', es: 'Vivimos en un piso pequeño, en el centro.', en: 'We live in a small flat, in the centre.' },
  { w: 'h', es: '¿Y qué lenguas habláis?', en: 'And what languages do you (two) speak?' },
  { w: 'pareja', es: 'Hablamos inglés, francés y un poco de español. ¿Estás bien? ¿Estás cansad{o|a}?', en: 'We speak English, French and a bit of Spanish. Are you OK? Are you tired?', ch: [
    { es: 'Sí, estoy muy cansad{o|a}. ¿Y vosotros? ¿Estáis cansados?', en: 'Yes, I\'m very tired. And you (two)? Are you tired?', r: [{ w: 'pareja', es: 'Sí, estamos muy cansados. ¡Pero estamos en Madrid!', en: 'Yes, we\'re very tired. But we\'re in Madrid!' }] },
  ] },
  { w: 'h', es: '¿Y dónde coméis hoy?', en: 'And where are you (two) eating today?' },
  { w: 'pareja', es: 'Comemos en un restaurante de la calle Mayor. ¿Y tú? ¿Dónde comes?', en: 'We\'re eating in a restaurant on Calle Mayor. And you? Where are you eating?', ch: [
    { es: 'No sé... ¡Busco a mi gata!', en: 'I don\'t know... I\'m looking for my cat!' },
  ] },
  { w: 'pareja', es: '¿Tienes correo electrónico? Te escribimos.', en: 'Have you got an email address? We\'ll write to you.' },
  { w: 'h', es: 'Sí, claro. ¿Y vosotros tenéis móvil?', en: 'Yes, of course. And have you (two) got a mobile?' },
  { w: 'pareja', es: 'Sí, tenemos dos móviles. ¡Y muchas fotos de Madrid!', en: 'Yes, we\'ve got two mobiles. And lots of photos of Madrid!' },
  { stage: ['office', ['carmen', 'pareja'], '42'] },
  { w: 'n', es: '¡Número cuarenta y dos!', en: 'Number forty-two!' },
  { w: 'carmen', es: 'Buenos días. ¿Ustedes son de Canadá?', en: 'Good morning. Are you (both) from Canada? (formal)' },
  { w: 'pareja', es: 'Sí, nosotros somos canadienses, de Toronto. Nos llamamos Tom y Kate.', en: 'Yes, we\'re Canadian, from Toronto. Our names are Tom and Kate.' },
  { w: 'carmen', es: '¿Y ustedes hablan español?', en: 'And do you (both) speak Spanish? (formal)' },
  { w: 'pareja', es: 'Un poco. Estudiamos español tres días a la semana.', en: 'A little. We study Spanish three days a week.' },
  { w: 'carmen', es: '¿Ustedes tienen cita previa para el empadronamiento? Normalmente, la cita es en quince días o en un mes.', en: 'Do you have an appointment for the registration? Usually the appointment is in two weeks or a month.', rate: 1.5 },
  { w: 'pareja', es: 'Perdón... no entiendo. ¿Puede repetir, por favor?', en: 'Sorry... I don\'t understand. Can you repeat, please? (formal)' },
  { w: 'carmen', es: '¿Tienen cita previa?', en: 'Do you have an appointment?' },
  { w: 'pareja', es: '¡Ah! Sí, sí. Aquí está.', en: 'Ah! Yes, yes. Here it is.', pic: '📄' },
  { w: 'carmen', es: '¿Y a qué se dedican ustedes?', en: 'And what do you (both) do? (formal)' },
  { w: 'pareja', es: 'Yo soy enfermero y ella es periodista.', en: 'I\'m a nurse and she\'s a journalist.' },
  { w: 'carmen', es: '¡Muy bien! Un momento, por favor. ¡Hasta ahora!', en: 'Very good! One moment, please. Back in a moment!' },
  { stage: ['office', ['carmen', 'h'], '43'] },
  { w: 'n', es: '¡Número cuarenta y tres!', en: 'Number forty-three!' },
  { w: 'h', es: '¡Es mi número!', en: 'That\'s my number!' },
  { w: 'carmen', es: 'Buenos días. Me llamo Carmen y trabajo en la oficina de empadronamiento. ¿Qué tal?', en: 'Good morning. My name is Carmen and I work in the registration office. How are you?', ch: [
    { es: 'Bien, gracias. ¿Y usted?', en: 'Fine, thanks. And you?', r: [{ w: 'carmen', es: 'Muy bien, gracias.', en: 'Very well, thank you.' }] },
    { es: 'Regular. ¡Hay mucha gente!', en: 'So-so. There are lots of people!', r: [{ w: 'carmen', es: 'Sí... ¡Es lunes!', en: 'Yes... It\'s Monday!' }] },
  ] },
  { w: 'carmen', es: 'Yo trabajo aquí desde las nueve hasta las tres. ¡Uf!', en: 'I work here from nine until three. Phew!' },
  { w: 'carmen', es: 'Vamos a ver: la hoja de empadronamiento.', en: 'Let\'s see: the registration form.', do: () => Form.show() },
  { w: 'carmen', es: '¿Nombre?', en: 'First name?' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.', tu: 1 },
  { w: 'carmen', es: '¿Y cómo se apellida?', en: 'And what\'s your surname?', input: 'surname' },
  { w: 'h', es: 'Me apellido {surname}.', en: 'My surname is {surname}.' },
  { w: 'carmen', es: '¿Cómo se escribe?', en: 'How do you spell it?' },
  { w: 'h', es: '{spellSurname}.', en: '(you spell your surname)' },
  { w: 'carmen', es: 'Perfecto. ¿Nacionalidad? ¿De dónde es usted?', en: 'Perfect. Nationality? Where are you from? (formal)' },
  { w: 'h', es: 'Soy {nat}.', en: 'I\'m {nat}.' },
  { w: 'carmen', es: '¿Y cuántos años tiene? ¿Su edad?', en: 'And how old are you? Your age?', input: 'age' },
  { w: 'h', es: 'Tengo {ageW} años.', en: 'I\'m {age}.' },
  { w: 'carmen', es: '¿Profesión? ¿A qué se dedica?', en: 'Profession? What do you do? (formal)', pick: 'job' },
  { w: 'carmen', es: 'Muy bien. ¿Y su número de teléfono?', en: 'Very good. And your phone number?', input: 'phone' },
  { w: 'h', es: 'Es el {phoneW}.', en: 'It\'s {phone}.' },
  { w: 'carmen', es: '{phoneW}. ¿Correcto?', en: '{phone}. Correct?', ch: [{ es: 'Sí, correcto.', en: 'Yes, correct.' }] },
  { w: 'carmen', es: '¿Y su correo electrónico?', en: 'And your email address?', input: 'email' },
  { w: 'carmen', es: 'Muy bien. Y ahora, su domicilio. ¿Dónde vive?', en: 'Very good. And now, your home address. Where do you live?', ch: [
    { es: 'En el aeropuerto.', en: 'At the airport.', r: [{ w: 'carmen', es: '¿En el aeropuerto? ¡Ja, ja! No, no.', en: 'At the airport? Ha ha! No, no.' }] },
    { es: 'No sé... ¡No tengo casa!', en: 'I don\'t know... I don\'t have a home!' },
  ] },
  { w: 'carmen', es: 'Para el empadronamiento, necesita un domicilio en Madrid.', en: 'For the registration, you need a home address in Madrid.' },
  { w: 'carmen', es: 'Primero, un piso. Después, hay que pedir cita previa: por internet o en el 010.', en: 'First, a flat. Then you have to book an appointment: online or on 010.', pic: '📆' },
  { w: 'carmen', es: 'Madrid tiene veintiún distritos. ¿En qué distrito quiere vivir?', en: 'Madrid has twenty-one districts. Which district do you want to live in?', ch: [
    { es: 'No sé.', en: 'I don\'t know.', r: [{ w: 'carmen', es: 'Vale, no pasa nada.', en: 'OK, no problem.' }] },
  ] },
  { stage: ['office', ['carmen', 'h', 'z'], '43'] },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'carmen', es: '¿Una gata? ¿Aquí, en el Ayuntamiento? ¿Es su gata?', en: 'A cat? Here, in the town hall? Is it your cat?' },
  { w: 'h', es: '¡Sí! ¡Es Zeta!', en: 'Yes! It\'s Zeta!' },
  { w: 'carmen', es: 'Un momento. Escribo el nombre de la gata. Escuche las letras.', en: 'One moment. I\'ll write the cat\'s name. Listen to the letters.', do: () => Form.hide() },
  { run: 'deletrea' },
  { stage: ['office', ['carmen', 'h'], '44'] },
  { w: 'carmen', es: '¡Muy bien! Usted escucha muy bien.', en: 'Very good! You listen very well.' },
  { w: 'n', es: '¡Oh, no! Zeta sube a la torre del reloj.', en: 'Oh no! Zeta climbs up the clock tower.' },
  { w: 'carmen', es: '¡Rápido! ¡Hasta luego!', en: 'Quick! See you later!' },
  { w: 'h', es: '¡Gracias, Carmen! ¡Adiós!', en: 'Thank you, Carmen! Goodbye!' },
];

// ---------------- Episode 4 · La torre del reloj ----------------
SCRIPTS.e4a = [
  { stage: ['tower', ['h']] },
  { w: 'n', es: 'La torre del reloj. Son las cinco de la tarde. ¡Zeta está arriba!', en: 'The clock tower. It\'s five in the afternoon. Zeta is at the top!' },
  { w: 'h', es: '¡Zeta! ¿Qué hora es? ¡Uf! Hay muchos relojes.', en: 'Zeta! What time is it? Phew! There are lots of clocks.' },
  { w: 'n', es: 'Escucha la hora y salta al reloj correcto.', en: 'Listen to the time and jump onto the right clock.' },
];
SCRIPTS.e4b = [
  { stage: ['tower', ['h', 'z']] },
  { w: 'n', es: '¡Arriba! Son las siete de la tarde. ¡Buenas tardes, Madrid!', en: 'At the top! It\'s seven in the evening. Good evening, Madrid!' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'n', es: 'Zeta salta a una ventana: es una escuela de español.', en: 'Zeta jumps to a window: it\'s a Spanish school.' },
  { w: 'h', es: '¿Una escuela de español? ¡Vale! Yo también estudio español.', en: 'A Spanish school? OK! I study Spanish too.' },
];
const TOWER_TIMES = [[1, 0], [2, 0], [3, 5], [4, 10], [5, 15], [6, 20], [7, 25], [8, 30], [9, 40], [10, 45], [11, 50], [12, 55], [2, 35], [4, 40], [6, 55], [9, 35], [10, 55]];

// ---------------- Episode 5 · La clase de español ----------------
const CLASS_A = [
  { name: 'Bilal', face: '👨🏽', flag: '🇵🇰', job: '🧑‍💻', v: 'alvaro_hi', desc: 'Es de Pakistán. Es pakistaní. Es informático.', en: 'He\'s from Pakistan. He\'s Pakistani. He\'s an IT worker.',
    intro: 'Hola, me llamo Bilal. Soy informático: trabajo con ordenadores. Hablo urdu, inglés y español. Tengo treinta y un años.', introEn: 'Hi, my name is Bilal. I\'m an IT worker: I work with computers. I speak Urdu, English and Spanish. I\'m 31.' },
  { name: 'Joy', face: '👩🏻', flag: '🇵🇭', job: '🧽', v: 'ximena_hi', desc: 'Es filipina. Es limpiadora: limpia oficinas.', en: 'She\'s Filipino. She\'s a cleaner: she cleans offices.',
    intro: 'Hola, soy Joy. Soy de Manila. Limpio oficinas por la mañana y estudio español por la tarde. Tengo veintidós años.', introEn: 'Hi, I\'m Joy. I\'m from Manila. I clean offices in the morning and I study Spanish in the afternoon. I\'m 22.' },
  { name: 'Chinedu', face: '👨🏿', flag: '🇳🇬', job: '🔧', v: 'alvaro_lo', desc: 'Es nigeriano. Es mecánico.', en: 'He\'s Nigerian. He\'s a mechanic.',
    intro: '¡Hola! Soy Chinedu. Soy mecánico y trabajo en un taller. Hablo inglés y un poco de español. Tengo veintinueve años.', introEn: 'Hi! I\'m Chinedu. I\'m a mechanic and I work in a garage. I speak English and a bit of Spanish. I\'m 29.' },
  { name: 'Larissa', face: '👩🏽', flag: '🇧🇷', job: '🛍️', v: 'ximena_hi', desc: 'Es brasileña. Es dependienta: trabaja en una tienda.', en: 'She\'s Brazilian. She\'s a shop assistant: she works in a shop.',
    intro: '¡Hola! Soy Larissa. Soy dependienta. Hablo portugués y español. Tengo veintitrés años.', introEn: 'Hi! I\'m Larissa. I\'m a shop assistant. I speak Portuguese and Spanish. I\'m 23.' },
  { name: 'Wei', face: '👩🏻‍🦱', flag: '🇨🇳', job: '🧾', v: 'ximena_hi', desc: 'Es china. Es cajera en un supermercado.', en: 'She\'s Chinese. She\'s a cashier in a supermarket.',
    intro: 'Hola, me llamo Wei. Soy cajera. Trabajo con dinero todo el día. Tengo veintisiete años.', introEn: 'Hi, my name is Wei. I\'m a cashier. I work with money all day. I\'m 27.' },
  { name: 'Amadou', face: '👨🏿‍🦲', flag: '🇲🇱', job: '💡', v: 'alvaro_lo', desc: 'Es de Mali. Es maliense. Es electricista.', en: 'He\'s from Mali. He\'s Malian. He\'s an electrician.',
    intro: 'Hola, soy Amadou. Soy electricista. Hablo francés, bambara y español. Tengo veinticuatro años.', introEn: 'Hi, I\'m Amadou. I\'m an electrician. I speak French, Bambara and Spanish. I\'m 24.' },
];
const CLASS_B = [
  { name: 'Valeria', face: '👩🏽‍🦰', flag: '🇦🇷', job: '🧑‍⚕️', v: 'elvira_hi', desc: 'Es argentina. Es médica y trabaja en un hospital.', en: 'She\'s Argentinian. She\'s a doctor and she works in a hospital.',
    intro: 'Hola, soy Valeria. Soy médica. Trabajo en el hospital, como Fatou. Tengo veintiséis años.', introEn: 'Hi, I\'m Valeria. I\'m a doctor. I work at the hospital, like Fatou. I\'m 26.' },
  { name: 'Reza', face: '👨🏻‍🦱', flag: '🇮🇷', job: '🦷', v: 'alvaro_lo', desc: 'Es iraní. Es dentista y trabaja en una clínica.', en: 'He\'s Iranian. He\'s a dentist and he works in a clinic.',
    intro: 'Hola, me llamo Reza. Soy dentista. Trabajo en una clínica en la calle de Alcalá. Tengo cincuenta años.', introEn: 'Hi, my name is Reza. I\'m a dentist. I work in a clinic on Calle de Alcalá. I\'m 50.' },
  { name: 'Lucas', face: '👱🏻‍♂️', flag: '🇧🇪', job: '🧪', v: 'alvaro_hi', desc: 'Es belga. Es químico.', en: 'He\'s Belgian. He\'s a chemist.',
    intro: 'Hola, soy Lucas. Soy de Bruselas. Soy químico. Hablo francés, inglés y español. Tengo veintiocho años.', introEn: 'Hi, I\'m Lucas. I\'m from Brussels. I\'m a chemist. I speak French, English and Spanish. I\'m 28.' },
  { name: 'Rahim', face: '👨🏾', flag: '🇧🇩', job: '🧑‍🌾', v: 'alvaro_lo', desc: 'Es bangladesí. Es jardinero.', en: 'He\'s Bangladeshi. He\'s a gardener.',
    intro: 'Hola, me llamo Rahim. Soy jardinero: trabajo en el parque del Retiro. Tengo veinticinco años.', introEn: 'Hi, my name is Rahim. I\'m a gardener: I work in Retiro Park. I\'m 25.' },
  { name: 'Pierre', face: '👨🏻', flag: '🇫🇷', job: '🧑‍✈️', v: 'alvaro_lo', desc: 'Es francés. Es piloto y trabaja en el aeropuerto.', en: 'He\'s French. He\'s a pilot and he works at the airport.',
    intro: 'Hola, soy Pierre. Soy piloto. Vivo en Madrid y en París. Tengo sesenta años.', introEn: 'Hi, I\'m Pierre. I\'m a pilot. I live in Madrid and in Paris. I\'m 60.' },
  { name: 'Youssef', face: '👨🏽‍🦱', flag: '🇲🇦', job: '🗂️', v: 'alvaro_hi', desc: 'Es marroquí. Es secretario en una oficina.', en: 'He\'s Moroccan. He\'s a secretary in an office.',
    intro: 'Hola, soy Youssef. Soy secretario. Escribo correos electrónicos todo el día. Tengo veintiún años.', introEn: 'Hi, I\'m Youssef. I\'m a secretary. I write emails all day. I\'m 21.' },
];
SCRIPTS.e5 = [
  { stage: ['class', ['elena', 'h'], 'Español A1\nBuenas tardes'] },
  { w: 'n', es: 'Una escuela de español. Son las siete y cinco de la tarde.', en: 'A Spanish school. It\'s five past seven in the evening.' },
  { w: 'elena', es: '¡Buenas tardes! ¿Eres estudiante nuev{o|a}?', en: 'Good evening! Are you a new student?', ch: [
    { es: 'Sí, soy estudiante.', en: 'Yes, I\'m a student.', r: [{ w: 'elena', es: '¡Bienvenid{o|a} a clase!', en: 'Welcome to class!' }] },
    { es: 'No... ¡Busco a mi gata!', en: 'No... I\'m looking for my cat!', r: [{ w: 'elena', es: '¿Una gata? Mmm... Primero, la clase. ¡Siéntate!', en: 'A cat? Hmm... First, the class. Sit down!' }] },
  ] },
  { w: 'elena', es: 'Me llamo Elena y soy la profesora. Soy española, de Madrid. ¿Y tú? ¿Cómo te llamas?', en: 'My name is Elena and I\'m the teacher. I\'m Spanish, from Madrid. And you? What\'s your name?' },
  { w: 'h', es: 'Me llamo {name}. Soy {nat}.', en: 'My name is {name}. I\'m {nat}.', tu: 1 },
  { w: 'elena', es: 'Encantada, {name}. Mira: estos son tus compañeros. Son de muchos países.', en: 'Nice to meet you, {name}. Look: these are your classmates. They\'re from many countries.' },
  { w: 'elena', es: '¡Buenas tardes a todos! ¿Cómo estáis?', en: 'Good evening, everyone! How are you (all)?' },
  { w: 'bilal', es: '¡Muy bien, profesora!', en: 'Very well, teacher!' },
  { w: 'elena', es: '¿Y tú, {name}? ¿Cómo estás?', en: 'And you, {name}? How are you?', ch: [
    { es: 'Estoy un poco cansad{o|a}, pero bien.', en: 'I\'m a bit tired, but fine.', r: [{ w: 'elena', es: '¡Normal! Es tu primer día.', en: 'That\'s normal! It\'s your first day.' }] },
  ] },
  { w: 'elena', es: 'Bueno, ahora estamos todos. ¡Empezamos!', en: 'Right, now we\'re all here. Let\'s start!' },
  { w: 'elena', es: 'La clase empieza a las siete en punto y termina a las nueve menos diez.', en: 'The class starts at seven o\'clock sharp and finishes at ten to nine.' },
  { w: 'elena', es: 'Tenemos clase de siete a nueve menos diez, tres días a la semana. Y este mes estudiamos los números, la hora y el alfabeto.', en: 'We have class from seven to ten to nine, three days a week. And this month we\'re studying numbers, the time and the alphabet.' },
  { w: 'elena', es: 'Aquí, en clase, hablamos, escuchamos, leemos y escribimos. ¡Y aprendemos mucho!', en: 'Here, in class, we speak, listen, read and write. And we learn a lot!' },
  { w: 'elena', es: '¿Tenéis bolígrafo, lápiz y cuaderno? ¿Y una botella de agua? ¡Vale!', en: 'Have you (all) got a pen, a pencil and a notebook? And a bottle of water? OK!', pic: '🖊️✏️📓' },
  { w: 'elena', es: 'Y yo tengo mi taza de café. ¡Ja, ja!', en: 'And I\'ve got my cup of coffee. Ha ha!', pic: '☕' },
  { stage: ['class', ['wei', 'h'], 'Español A1'] },
  { w: 'wei', es: 'Hola, soy Wei. ¿Cuántos años tienes, {name}? Yo tengo veintisiete.', en: 'Hi, I\'m Wei. How old are you, {name}? I\'m twenty-seven.', ch: [{ es: 'Tengo {ageW} años.', en: 'I\'m {age}.' }] },
  { stage: ['class', ['larissa', 'h'], 'Español A1'] },
  { w: 'larissa', es: 'Y yo soy Larissa. ¿A qué te dedicas?', en: 'And I\'m Larissa. What do you do?', ch: [{ es: 'Soy {job}.', en: 'I\'m a/an {job}.' }] },
  { stage: ['class', ['elena', 'h'], 'Español A1'] },
  { w: 'elena', es: '¿Tienes correo electrónico, {name}? Es para los ejercicios.', en: 'Have you got an email address, {name}? It\'s for the exercises.', ch: [{ es: 'Sí, es {email}.', en: 'Yes, it\'s {email}.' }] },
  { w: 'elena', es: 'Primero, un juego. Yo digo: «Es de...», «Es...». Tú miras. ¿Quién es?', en: 'First, a game. I say: "He/she is from...", "He/she is...". You look. Who is it?', board: '¿Quién es?' },
  { run: 'quienA' },
  { stage: ['class', ['elena', 'h'], 'yo · tú · él · ella\nnosotros · vosotros · ellos'] },
  { w: 'elena', es: '¡Muy bien! Vosotros sois mis estudiantes. Yo soy la profesora.', en: 'Very good! You (all) are my students. I\'m the teacher.' },
  { w: 'elena', es: 'Sois de muchos países. ¡Somos una clase internacional!', en: 'You (all) are from lots of countries. We\'re an international class!' },
  { w: 'elena', es: 'Él es Bilal: es pakistaní. Ella es Joy: es filipina.', en: 'He is Bilal: he\'s Pakistani. She is Joy: she\'s Filipino.' },
  { w: 'elena', es: 'Ellos son Chinedu y Amadou: son de Nigeria y de Mali. Ellas son Larissa y Wei: Larissa es dependienta y Wei es cajera.', en: 'They are Chinedu and Amadou: they\'re from Nigeria and Mali. They (women) are Larissa and Wei: Larissa is a shop assistant and Wei is a cashier.' },
  { w: 'elena', es: '¿Vosotros habláis muchas lenguas? ¡Sí! Árabe, chino, francés, inglés, portugués...', en: 'Do you (all) speak lots of languages? Yes! Arabic, Chinese, French, English, Portuguese...' },
  { w: 'elena', es: 'Y nosotros... ¡nosotros estudiamos español tres días a la semana!', en: 'And we... we study Spanish three days a week!' },
  { stage: ['class', ['elena', 'bilal'], '¿Dónde vivís?'] },
  { w: 'elena', es: 'Una pregunta para todos: ¿dónde vivís?', en: 'A question for everyone: where do you (all) live?' },
  { w: 'bilal', es: 'Yo vivo en Lavapiés. Vivimos cuatro amigos en un piso pequeño.', en: 'I live in Lavapiés. Four of us friends live in a small flat.' },
  { stage: ['class', ['elena', 'larissa'], '¿Dónde vivís?'] },
  { w: 'larissa', es: 'Joy y yo vivimos en Usera. Chinedu y Amadou también viven en Usera.', en: 'Joy and I live in Usera. Chinedu and Amadou live in Usera too.' },
  { w: 'elena', es: 'Ah, ellos viven en Usera y ellas también. ¡Qué bien!', en: 'Ah, they (the men) live in Usera and so do they (the women). How nice!' },
  { stage: ['class', ['elena', 'h'], '¿Dónde vivís?'] },
  { w: 'elena', es: '¿Y tú, {name}? ¿Dónde vives?', en: 'And you, {name}? Where do you live?', ch: [
    { es: 'No sé... ¡No tengo casa!', en: 'I don\'t know... I haven\'t got a home!', r: [{ w: 'elena', es: '¿No? ¡Ay! Pues primero, un piso.', en: 'No? Oh dear! Well, first, a flat.' }] },
  ] },
  { w: 'elena', es: 'Y a mediodía, ¿coméis en casa o en el trabajo?', en: 'And at lunchtime, do you (all) eat at home or at work?', board: '¿Coméis en casa?' },
  { stage: ['class', ['elena', 'chinedu'], '¿Coméis en casa?'] },
  { w: 'chinedu', es: 'Yo como en el trabajo. Mis compañeros y yo comemos a las dos.', en: 'I eat at work. My workmates and I eat at two.' },
  { stage: ['class', ['elena', 'wei'], '¿Coméis en casa?'] },
  { w: 'wei', es: 'Yo como en el supermercado. ¡Los clientes compran mucho chocolate! Ja, ja.', en: 'I eat at the supermarket. The customers buy lots of chocolate! Ha ha.' },
  { stage: ['class', ['elena', 'h'], '¿Coméis en casa?'] },
  { w: 'elena', es: '¿Y tú? ¿Comes en casa?', en: 'And you? Do you eat at home?', ch: [
    { es: 'No, como en un bar.', en: 'No, I eat in a bar.', r: [{ w: 'elena', es: '¡Muy bien! En Madrid hay muchos bares.', en: 'Very good! There are lots of bars in Madrid.' }] },
  ] },
  { w: 'elena', es: 'Yo como en casa, con mi familia. ¡En España comemos tarde: a las tres!', en: 'I eat at home, with my family. In Spain we eat late: at three!' },
  { w: 'elena', es: 'Y por la tarde, después del trabajo, ¿qué hacéis?', en: 'And in the evening, after work, what do you (all) do?', board: '¿Qué hacéis?' },
  { stage: ['class', ['elena', 'joy'], '¿Qué hacéis?'] },
  { w: 'joy', es: 'Yo bailo salsa con mis amigas.', en: 'I dance salsa with my friends.', pic: '💃' },
  { stage: ['class', ['elena', 'amadou'], '¿Qué hacéis?'] },
  { w: 'amadou', es: 'Yo cocino. Cocino arroz con pescado: ¡muy rico!', en: 'I cook. I cook rice with fish: really tasty!', pic: '🍚🐟' },
  { w: 'elena', es: '¡Qué rico! ¿Y vosotros? ¿Coméis arroz en casa? ¿Quién cocina?', en: 'Yum! And you (all)? Do you eat rice at home? Who cooks?' },
  { stage: ['class', ['elena', 'bilal'], '¿Qué hacéis?'] },
  { w: 'bilal', es: 'En mi piso cocinamos todos. ¡Y comemos mucho arroz!', en: 'In my flat we all cook. And we eat lots of rice!' },
  { w: 'elena', es: 'Los españoles también comen mucho arroz: ¡la paella!', en: 'Spanish people eat lots of rice too: paella!', pic: '🥘' },
  { stage: ['class', ['elena', 'larissa'], '¿Qué hacéis?'] },
  { w: 'larissa', es: 'Yo leo libros en español. Leo un poco cada día.', en: 'I read books in Spanish. I read a little every day.', pic: '📚' },
  { stage: ['class', ['elena', 'bilal'], '¿Qué hacéis?'] },
  { w: 'bilal', es: 'Yo canto en casa... ¡muy mal! Ja, ja.', en: 'I sing at home... very badly! Ha ha.', pic: '🎤' },
  { stage: ['class', ['elena', 'h'], '¿Qué hacéis?'] },
  { w: 'elena', es: '¿Y tú, {name}?', en: 'And you, {name}?', ch: [
    { es: 'Yo también bailo.', en: 'I dance too.', r: [{ w: 'elena', es: '¡Qué bien!', en: 'How nice!' }] },
    { es: 'Yo cocino.', en: 'I cook.', r: [{ w: 'elena', es: '¡Qué bien!', en: 'How nice!' }] },
    { es: 'Yo leo.', en: 'I read.', r: [{ w: 'elena', es: '¡Qué bien!', en: 'How nice!' }] },
  ] },
  { stage: ['class', ['elena', 'h'], 'Frases de clase'] },
  { w: 'elena', es: 'Ahora, las frases de clase. Escucha: bueno, vamos a ver la página veinte y después el ejercicio tres y el cuatro...', en: 'Now, classroom phrases. Listen: right, let\'s look at page twenty and then exercise three and four...', rate: 1.7, ch: [
    { es: 'No entiendo. ¿Puedes repetir, por favor?', en: 'I don\'t understand. Can you repeat, please?', tu: 1, r: [{ w: 'elena', es: '¡Claro! Vamos a ver la página veinte. ¿Entiendes ahora?', en: 'Of course! Let\'s look at page twenty. Do you understand now?' }] },
    { es: '¡Buenas noches!', en: 'Good night!', again: true, r: [{ w: 'elena', es: '¿Buenas noches? ¡No, no! Son las siete: «buenas tardes». Ja, ja.', en: 'Good night? No, no! It\'s seven: "good evening". Ha ha.' }] },
    { es: 'Tengo treinta años.', en: 'I\'m thirty.', again: true, r: [{ w: 'elena', es: '¡Ja, ja! Muy bien, pero... ¿entiendes?', en: 'Ha ha! Very good, but... do you understand?' }] },
  ] },
  { w: 'elena', es: 'Bueno, la página veinte: el ejercicio tres y el cuatro. ¿Vale?', en: 'Right, page twenty: exercises three and four. OK?', rate: 1.7, ch: [
    { es: '¿Puedes hablar más despacio, por favor?', en: 'Can you speak more slowly, please?', r: [{ w: 'elena', es: '¡Perdona! Lo siento, hablo muy rápido. La página veinte. El ejercicio tres.', en: 'Sorry! I\'m sorry, I speak very fast. Page twenty. Exercise three.', rate: 0.75 }] },
  ] },
  { stage: ['class', ['wei', 'h'], 'Frases de clase'] },
  { w: 'wei', es: '{name}, ¿cómo se dice esto en español?', en: '{name}, how do you say this in Spanish?', pic: '✂️', ch: [
    { es: 'Tijeras.', en: 'Scissors.', r: [{ w: 'wei', es: '¡Las tijeras! Gracias.', en: 'Scissors! Thanks.' }] },
    { es: 'Lápiz.', en: 'Pencil.', again: true, r: [{ w: 'wei', es: 'Mmm... no. El lápiz es para escribir.', en: 'Hmm... no. A pencil is for writing.', pic: '✏️' }] },
    { es: 'Botella.', en: 'Bottle.', again: true, r: [{ w: 'wei', es: 'No, la botella es para el agua.', en: 'No, a bottle is for water.', pic: '🍾' }] },
  ] },
  { stage: ['class', ['elena', 'larissa'], 'vale = OK'] },
  { w: 'larissa', es: 'Profesora, ¿qué significa «vale»?', en: 'Teacher, what does "vale" mean?' },
  { w: 'elena', es: '«Vale» significa «OK». En España, todos dicen «vale».', en: '"Vale" means "OK". In Spain, everybody says "vale".' },
  { w: 'larissa', es: '¿Y «vale» se escribe con be o con uve?', en: 'And is "vale" spelt with a B or with a V?' },
  { w: 'elena', es: 'Con uve: uve, a, ele, e.', en: 'With a V: V, A, L, E.' },
  { w: 'chinedu', es: 'Y... ¿cómo se dice «garage» en español?', en: 'And... how do you say "garage" in Spanish?' },
  { w: 'elena', es: 'Se dice «taller». ¡Muy bien, Chinedu!', en: 'You say "taller". Very good, Chinedu!' },
  { w: 'joy', es: 'Y ¿cómo se dice «cat» en español?', en: 'And how do you say "cat" in Spanish?' },
  { w: 'elena', es: '«Gato» o «gata». Mmm... ¿Por qué?', en: '"Gato" or "gata". Hmm... Why?' },
  { stage: ['class', ['elena', 'h'], 'domicilio'] },
  { w: 'elena', es: 'Una palabra nueva: «domicilio».', en: 'A new word: "domicilio".', ch: [
    { es: '¿Qué significa «domicilio»?', en: 'What does "domicilio" mean?', r: [{ w: 'elena', es: 'Tu domicilio es tu casa: la calle y el número. Donde vives.', en: 'Your "domicilio" is your home: the street and the number. Where you live.', pic: '🏠' }] },
    { es: '¿Cómo se escribe «domicilio»?', en: 'How do you spell "domicilio"?', again: true, r: [{ w: 'elena', es: 'De, o, eme, i, ce, i, ele, i, o. ¿Y qué significa? ¡Pregunta!', en: 'D, O, M, I, C, I, L, I, O. And what does it mean? Ask!' }] },
  ] },
  { stage: ['class', ['elena', 'amadou'], 'Mali 🇲🇱'] },
  { w: 'elena', es: '¿Y cuál es la capital de Mali?', en: 'And what is the capital of Mali?', ch: [
    { es: 'No sé.', en: 'I don\'t know.', r: [{ w: 'amadou', es: '¡Bamako! Yo soy maliense, de Bamako.', en: 'Bamako! I\'m Malian, from Bamako.' }] },
    { es: 'Madrid.', en: 'Madrid.', r: [{ w: 'amadou', es: '¡No! ¡Ja, ja! Es Bamako. Yo soy de Bamako.', en: 'No! Ha ha! It\'s Bamako. I\'m from Bamako.' }] },
  ] },
  { stage: ['class', ['elena', 'bilal'], '🖊️ ✏️'] },
  { w: 'elena', es: '¿Y el bolígrafo? ¿Dónde está mi boli?', en: 'And the pen? Where\'s my pen?', pic: '🖊️' },
  { w: 'bilal', es: '¡Aquí está, profesora! Su bolígrafo. Y un lápiz.', en: 'Here it is, teacher! Your pen. And a pencil.' },
  { w: 'elena', es: 'Gracias, Bilal.', en: 'Thanks, Bilal.' },
  { w: 'bilal', es: 'De nada, profesora.', en: 'You\'re welcome, teacher.' },
  { w: 'elena', es: 'Bilal, ¿cómo se escribe tu nombre? ¿Con be o con uve?', en: 'Bilal, how do you spell your name? With a B or with a V?' },
  { w: 'bilal', es: 'Con be: be, i, ele, a, ele.', en: 'With a B: B, I, L, A, L.' },
  { w: 'elena', es: '¡Muy bien! Ahora, los números. Escuchad: diez, once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte.', en: 'Very good! Now, numbers. Listen (all of you): 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.', board: '10 · 11 · 12 · 13 · 14 · 15\n16 · 17 · 18 · 19 · 20' },
  { w: 'h', es: 'Diez, once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte.', en: '10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.' },
  { w: 'elena', es: 'Veintiuno, veintidós, veintitrés, veinticuatro, veinticinco, veintiséis, veintisiete, veintiocho, veintinueve, treinta.', en: '21, 22, 23, 24, 25, 26, 27, 28, 29, 30.', board: '21 · 22 · 23 · 24 · 25\n26 · 27 · 28 · 29 · 30' },
  { w: 'h', es: 'Veintiuno, veintidós, veintitrés, veinticuatro, veinticinco, veintiséis, veintisiete, veintiocho, veintinueve, treinta.', en: '21, 22, 23, 24, 25, 26, 27, 28, 29, 30.' },
  { w: 'elena', es: 'Treinta y uno, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa... ¡y cien!', en: '31, 40, 50, 60, 70, 80, 90... and 100!', board: '31 · 40 · 50 · 60\n70 · 80 · 90 · 100' },
  { w: 'h', es: 'Treinta y uno, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa... ¡y cien!', en: '31, 40, 50, 60, 70, 80, 90... and 100!' },
  { w: 'elena', es: '¡Muy bien! Y ahora, ¡vamos a jugar al bingo!', en: 'Very good! And now, let\'s play bingo!', board: '¡BINGO!' },
  { run: 'bingo' },
  { stage: ['class', ['elena', 'h'], '¿Quién es?'] },
  { w: 'elena', es: '¡Fenomenal! Habláis muy bien. Más compañeros: mira las fotos de la clase del martes. ¿Quién es?', en: 'Great! You (all) speak very well. More classmates: look at the photos of the Tuesday class. Who is it?' },
  { run: 'quienB' },
  { w: 'elena', es: '¡Genial! Él es Pierre, el piloto, y ella es Valeria, la médica.', en: 'Great! He is Pierre, the pilot, and she is Valeria, the doctor.' },
  { stage: ['class', ['elena', 'h', 'z'], '¡Hasta mañana!'] },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'elena', es: '¿Una gata? ¿Aquí, debajo de mi mesa?', en: 'A cat? Here, under my table?' },
  { w: 'h', es: '¡Zeta! ¡Es mi gata!', en: 'Zeta! It\'s my cat!' },
  { stage: ['class', ['elena', 'h'], '¡Hasta mañana!'] },
  { w: 'n', es: 'Zeta corre a la calle. Son las nueve de la noche.', en: 'Zeta runs into the street. It\'s nine at night.' },
  { w: 'elena', es: '¡Corre, {name}! ¡Hasta mañana!', en: 'Run, {name}! See you tomorrow!' },
  { w: 'h', es: '¡Adiós, Elena! ¡Hasta mañana!', en: 'Bye, Elena! See you tomorrow!' },
];

// ---------------- Episode 6 · La noche ----------------
SCRIPTS.lola = [
  { w: 'lola', es: '¡Buenas noches! Soy Lola. Soy bombera y trabajo de noche. Somos trece bomberos.', en: 'Good evening! I\'m Lola. I\'m a firefighter and I work at night. There are thirteen of us firefighters.' },
  { w: 'lola', es: '¿Cómo estás? ¿Qué tal la noche?', en: 'How are you? How\'s the night going?', ch: [
    { es: 'Bien, pero... ¡no encuentro a mi gata!', en: 'Good, but... I can\'t find my cat!', r: [{ w: 'lola', es: '¿Una gata gris? ¡Sí! Está en la calle. ¡Corre!', en: 'A grey cat? Yes! She\'s in the street. Run!' }] },
    { es: 'Muy bien, gracias.', en: 'Very well, thanks.', r: [{ w: 'lola', es: '¡Genial! Buenas noches.', en: 'Great! Good night.' }] },
  ] },
];
SCRIPTS.hiro = [
  { w: 'hiro', es: '¡Hola! Soy Hiro. Soy japonés, de Tokio. Soy pastelero.', en: 'Hi! I\'m Hiro. I\'m Japanese, from Tokyo. I\'m a pastry chef.', pic: '🧁' },
  { w: 'hiro', es: '¿Vosotros sois turistas? ¿Tú y la gata? Ja, ja.', en: 'Are you (two) tourists? You and the cat? Ha ha.' },
  { w: 'hiro', es: 'Trabajo de noche: ¡cien pasteles para mañana! ¿Te gustan los pasteles?', en: 'I work at night: the cakes for tomorrow! Do you like cakes?', ch: [
    { es: '¡Sí, me encantan!', en: 'Yes, I love them!', r: [{ w: 'hiro', es: '¡Uno para ti!', en: 'One for you!', pic: '🧁' }] },
    { es: 'No mucho.', en: 'Not much.', r: [{ w: 'hiro', es: '¿No? ¡Qué raro!', en: 'No? How strange!' }] },
  ] },
];
SCRIPTS.toni = [
  { w: 'toni', es: 'Buenas noches. Soy Toni, el carnicero. Mira: carne, carne y... ¡más carne!', en: 'Good evening. I\'m Toni, the butcher. Look: meat, meat and... more meat!', pic: '🥩' },
  { w: 'toni', es: '¿Tú comes carne?', en: 'Do you eat meat?', ch: [
    { es: 'Sí, como carne.', en: 'Yes, I eat meat.', r: [{ w: 'toni', es: '¡Muy bien! ¡Ochenta kilos de carne para ti! Ja, ja.', en: 'Very good! Eighty kilos of meat for you! Ha ha.' }] },
    { es: 'No, no como carne.', en: 'No, I don\'t eat meat.', r: [{ w: 'toni', es: '¿No? ¡Uf! Vale, vale.', en: 'No? Phew! OK, OK.' }] },
  ] },
  { w: 'toni', es: '¿Una gata? ¡Aquí no! Mi carne no es para gatas.', en: 'A cat? Not here! My meat isn\'t for cats.' },
];
SCRIPTS.pepe = [
  { w: 'pepe', es: '¡Hola! Soy Pepe. Soy pescadero y trabajo en el mercado.', en: 'Hi! I\'m Pepe. I\'m a fishmonger and I work at the market.', pic: '🐟' },
  { w: 'pepe', es: '¿Una gata gris? ¡Sí! Come mi pescado... ¡y corre a la calle! Ahora tengo dieciocho pescados, no diecinueve.', en: 'A grey cat? Yes! She eats my fish... and runs into the street! Now I have eighteen fish, not nineteen.' },
];
SCRIPTS.jorge = [
  { w: 'jorge', es: 'Buenas noches. Son las diez de la noche. Soy Jorge, el presentador. Y ahora, las noticias de Madrid.', en: 'Good evening. It\'s ten at night. I\'m Jorge, the presenter. And now, the Madrid news.' },
  { w: 'jorge', es: 'Una gata gris visita la ciudad: el aeropuerto, el Ayuntamiento, la torre del reloj...', en: 'A grey cat is visiting the city: the airport, the town hall, the clock tower...', pic: '🐈' },
  { w: 'jorge', es: '¿Cómo se llama la gata? ¡Nadie sabe!', en: 'What\'s the cat\'s name? Nobody knows!' },
  { w: 'h', es: '¡Yo sé! ¡Se llama Zeta!', en: 'I know! Her name is Zeta!' },
];
SCRIPTS.nadia = [
  { w: 'nadia', es: 'La, la, la... ¡Hola! Me llamo Nadia. Soy ucraniana. Soy cantante: me dedico a la música y canto en este bar.', en: 'La, la, la... Hi! My name is Nadia. I\'m Ukrainian. I\'m a singer: I work in music and I sing in this bar.', pic: '🎤' },
  { w: 'nadia', es: '¿Y tú? ¿Cantas?', en: 'And you? Do you sing?', ch: [
    { es: 'No, no canto. ¡Bailo!', en: 'No, I don\'t sing. I dance!', r: [{ w: 'nadia', es: '¡Genial! Yo canto y tú bailas.', en: 'Great! I sing and you dance.', pic: '💃' }] },
    { es: 'Sí, canto un poco.', en: 'Yes, I sing a little.', r: [{ w: 'nadia', es: '¡Muy bien! Nosotros cantamos y bailamos.', en: 'Very good! We sing and we dance.', pic: '🎶' }] },
  ] },
];
SCRIPTS.chiara = [
  { w: 'chiara', es: 'Buenas noches. Soy Chiara, de Italia. Soy italiana. Soy auxiliar de vuelo.', en: 'Good evening. I\'m Chiara, from Italy. I\'m Italian. I\'m a flight attendant.', pic: '🛫' },
  { w: 'chiara', es: 'Mira: ellos son pilotos y ellas son auxiliares de vuelo. Italia es mi país, pero vivo en el avión. ¡Ja, ja!', en: 'Look: they (men) are pilots and they (women) are flight attendants. Italy is my country, but I live on the plane. Ha ha!' },
  { w: 'chiara', es: 'Trabajo en el avión, con el piloto. Hoy, Roma y Madrid. ¡Mañana, Lisboa!', en: 'I work on the plane, with the pilot. Today, Rome and Madrid. Tomorrow, Lisbon!' },
  { w: 'chiara', es: '¿Tú visitas Madrid?', en: 'Are you visiting Madrid?', ch: [
    { es: 'No, ¡ahora vivo en Madrid!', en: 'No, I live in Madrid now!', r: [{ w: 'chiara', es: '¡Qué bien!', en: 'How nice!' }] },
    { es: 'Sí, visito la ciudad.', en: 'Yes, I\'m visiting the city.', r: [{ w: 'chiara', es: '¡Madrid es muy bonita!', en: 'Madrid is very pretty!' }] },
  ] },
];
SCRIPTS.mercedes = [
  { w: 'mercedes', es: 'Buenas noches. Me llamo Mercedes. Soy jueza. Tengo setenta años.', en: 'Good evening. My name is Mercedes. I\'m a judge. I\'m seventy.', pic: '⚖️' },
  { w: 'mercedes', es: 'Camino por la calle todas las noches. ¡Caminar es muy bueno! ¿Tú caminas mucho?', en: 'I walk along the street every night. Walking is very good! Do you walk a lot?', ch: [
    { es: 'Sí, ¡hoy camino mucho! Busco a mi gata.', en: 'Yes, today I\'m walking a lot! I\'m looking for my cat.', r: [{ w: 'mercedes', es: '¡Ánimo!', en: 'Keep going!' }] },
    { es: 'No, no camino mucho.', en: 'No, I don\'t walk much.', r: [{ w: 'mercedes', es: '¡Hay que caminar!', en: 'You have to walk!' }] },
  ] },
  { w: 'mercedes', es: 'Esta noche, en esta calle, hay dos gatos: uno gris y otro negro.', en: 'Tonight, on this street, there are two cats: a grey one and a black one.', pic: '🐈🐈‍⬛', clue: 'w1c2' },
];
SCRIPTS.iker = [
  { w: 'iker', es: '¡Hola! Soy Iker. Soy socorrista... pero en Madrid no hay mar. ¡Ja, ja! Tengo diecinueve años.', en: 'Hi! I\'m Iker. I\'m a lifeguard... but there\'s no sea in Madrid. Ha ha! I\'m nineteen.', pic: '🛟' },
  { w: 'iker', es: 'Trabajo en una piscina. ¿Sabes nadar?', en: 'I work at a swimming pool. Can you swim?', ch: [
    { es: 'Sí.', en: 'Yes.', r: [{ w: 'iker', es: '¡Muy bien!', en: 'Very good!' }] },
    { es: 'No, no sé.', en: 'No, I can\'t.', r: [{ w: 'iker', es: '¡No pasa nada! Yo soy socorrista.', en: 'No problem! I\'m a lifeguard.' }] },
  ] },
];
SCRIPTS.emma = [
  { w: 'emma', es: 'Hola, soy Emma. Soy canadiense, de Montreal. Soy periodista.', en: 'Hi, I\'m Emma. I\'m Canadian, from Montreal. I\'m a journalist.', pic: '📰' },
  { w: 'emma', es: '¿Y tú? ¿A qué te dedicas?', en: 'And you? What do you do?' },
  { w: 'h', es: 'Soy {job}.', en: 'I\'m a/an {job}.' },
  { w: 'emma', es: '¿Lees el periódico? ¿En qué idiomas lees?', en: 'Do you read the newspaper? In which languages do you read?', ch: [
    { es: 'Leo en inglés y un poco en español.', en: 'I read in English and a bit in Spanish.', r: [{ w: 'emma', es: '¡Muy bien!', en: 'Very good!' }] },
    { es: 'No leo el periódico. ¡Miro el móvil!', en: 'I don\'t read the newspaper. I look at my phone!', r: [{ w: 'emma', es: '¡Ja, ja! Como todos.', en: 'Ha ha! Like everybody.' }] },
  ] },
  { w: 'emma', es: 'Escribo para un periódico. Una pregunta: ¿qué haces en Madrid?', en: 'I write for a newspaper. A question: what are you doing in Madrid?', ch: [
    { es: 'Busco a mi gata, Zeta.', en: 'I\'m looking for my cat, Zeta.', r: [{ w: 'emma', es: '¿Una gata? ¡Qué interesante!', en: 'A cat? How interesting!' }] },
    { es: 'Estudio español.', en: 'I study Spanish.', r: [{ w: 'emma', es: '¡Muy bien! Yo también estudio y aprendo español.', en: 'Very good! I study and learn Spanish too.' }] },
  ] },
];
SCRIPTS.ines = [
  { w: 'ines', es: '¡Buenas noches! Soy Inés. Soy veterinaria.', en: 'Good evening! I\'m Inés. I\'m a vet.', pic: '🐶' },
  { w: 'h', es: 'Hola. Busco a mi gata. Es gris.', en: 'Hello. I\'m looking for my cat. She\'s grey.' },
  { w: 'ines', es: '¿Una gata gris? No, aquí no está. Aquí están los perros y los gatos de mis clientes. Lo siento.', en: 'A grey cat? No, she isn\'t here. My clients\' dogs and cats are here. I\'m sorry.' },
  { w: 'h', es: '¡Ay! Y mi móvil no tiene batería. ¿Puedo cargar el móvil aquí?', en: 'Oh no! And my phone has no battery. Can I charge my phone here?', pic: '📱' },
  { w: 'ines', es: 'Sí, claro. Y toma una botella de agua: para ti y para Zeta.', en: 'Yes, of course. And here\'s a bottle of water: for you and for Zeta.', pic: '🔌💧' },
  { w: 'n', es: '¡Un mensaje de Ana!', en: 'A message from Ana!', pic: '📱' },
  { w: 'ana', es: 'Hola, {name}. Soy Ana, la fotógrafa. ¡Zeta está en el bar de Pablo! Llama al bar.', en: 'Hi, {name}. It\'s Ana, the photographer. Zeta is at Pablo\'s bar! Call the bar.' },
  { run: 'telefono' },
  { w: 'pablo', es: '¿Sí? Bar Pablo, dígame.', en: 'Hello? Pablo\'s bar, how can I help?' },
  { w: 'h', es: 'Hola, Pablo. Soy {name}. ¿Cómo estás?', en: 'Hi, Pablo. It\'s {name}. How are you?' },
  { w: 'pablo', es: '¡{name}! Muy bien. ¿Y tú?', en: '{name}! Very well. And you?' },
  { w: 'h', es: 'Mal... ¿Está Zeta en el bar?', en: 'Bad... Is Zeta in the bar?' },
  { w: 'pablo', es: '¡Sí! Zeta está aquí. Bebe agua. ¡Ven rápido!', en: 'Yes! Zeta is here. She\'s drinking water. Come quickly!' },
  { w: 'ines', es: '¡Corre! ¡Buenas noches!', en: 'Run! Good night!' },
];
SCRIPTS.e6end = [
  { stage: ['night', ['h']] },
  { w: 'n', es: 'Son las diez y media. El móvil de {name} suena: es Pablo otra vez.', en: 'It\'s half past ten. {name}\'s phone rings: it\'s Pablo again.', pic: '📱' },
  { run: 'boss1' },
  { stage: ['bar', ['pablo', 'h', 'z']] },
  { w: 'pablo', es: '¡Buenas noches, {name}! Mira: Zeta está aquí.', en: 'Good evening, {name}! Look: Zeta is here.' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'h', es: '¡Zeta! ¡Por fin! ¡Gracias, Pablo!', en: 'Zeta! At last! Thank you, Pablo!' },
  { w: 'pablo', es: '¿Sabes? Un gato negro viene al bar todas las noches. ¡Y Zeta mira la puerta!', en: 'You know what? A black cat comes to the bar every night. And Zeta is watching the door!', pic: '🐈‍⬛🚪', clue: 'w1c3' },
  { w: 'pablo', es: '¿Qué bebes? ¿Agua? ¿Un café con leche?', en: 'What will you drink? Water? A white coffee?', ch: [
    { es: 'Agua, por favor. ¡Tengo sed!', en: 'Water, please. I\'m thirsty!', r: [{ w: 'pablo', es: '¡Aquí tienes!', en: 'Here you are!', pic: '💧' }] },
    { es: 'Un café con leche, por favor.', en: 'A white coffee, please.', r: [{ w: 'pablo', es: '¿Una taza de café? ¿A las diez y media de la noche? ¡Vale!', en: 'A cup of coffee? At half past ten at night? OK!', pic: '☕' }] },
    { es: 'Una cerveza, por favor.', en: 'A beer, please.', r: [{ w: 'pablo', es: '¡Aquí tienes! Una cerveza muy fría.', en: 'Here you are! A very cold beer.', pic: '🍺' }] },
  ] },
  { w: 'pablo', es: 'Aquí, en el bar, mis clientes comen y beben mucho... ¡y hablan mucho!', en: 'Here, in the bar, my customers eat and drink a lot... and they talk a lot!' },
  { w: 'pablo', es: '¿Tenéis hambre, tú y Zeta? Mira: uvas, cerezas y sandía. ¿Qué comes?', en: 'Are you two hungry, you and Zeta? Look: grapes, cherries and watermelon. What will you have?', pic: '🍇🍒🍉' },
  { w: 'h', es: 'Yo como uvas, gracias. ¡Zeta no come fruta!', en: 'I\'ll have some grapes, thanks. Zeta doesn\'t eat fruit!' },
  { w: 'pablo', es: 'Mis clientes están muy contentos: ¡hay una gata en el bar! Para Zeta, agua en una taza. ¡Ja, ja! ¿Y cómo estás, {name}?', en: 'My customers are very happy: there\'s a cat in the bar! For Zeta, water in a cup. Ha ha! And how are you, {name}?', pic: '☕💧' },
  { w: 'h', es: 'Estoy muy content{o|a}. ¡Zeta está aquí! Pero... no tengo dinero.', en: 'I\'m very happy. Zeta is here! But... I haven\'t got any money.' },
  { w: 'pablo', es: '¡No pasa nada! Hoy no necesitas dinero: ¡es gratis!', en: 'No problem! Today you don\'t need money: it\'s free!' },
  { w: 'pablo', es: 'Oye, ¿cuántos años tienes, {name}?', en: 'Hey, how old are you, {name}?', ch: [
    { es: 'Tengo {ageW} años. ¿Y tú?', en: 'I\'m {age}. And you?', r: [{ w: 'pablo', es: 'Yo tengo cuarenta y dos.', en: 'I\'m forty-two.' }] },
  ] },
  { w: 'pablo', es: '¡Mira! Las noticias de la tele. ¡Es Jorge, el presentador!', en: 'Look! The TV news. It\'s Jorge, the presenter!', pic: '📺' },
  { w: 'jorge', es: 'Buenas noches. Son las diez y media de la noche. Hoy, una gata gris visita la ciudad.', en: 'Good evening. It\'s half past ten at night. Today a grey cat is visiting the city.', pic: '📺🐈' },
  { w: 'jorge', es: '¿Cómo se llama? ¿De dónde es? ¿Dónde vive? ¿A qué se dedica? ¡Nadie lo sabe!', en: 'What\'s her name? Where is she from? Where does she live? What does she do? Nobody knows!' },
  { w: 'jorge', es: 'Javier, el policía de la comisaría: «¡Es una gata muy simpática!»', en: 'Javier, the police officer from the police station: "She\'s a very nice cat!"', pic: '👮🏻‍♂️' },
  { w: 'jorge', es: 'Paco, el taxista, y Ion, el peluquero rumano: «¡La gata corre a ochenta kilómetros por hora!»', en: 'Paco, the taxi driver, and Ion, the Romanian hairdresser: "The cat runs at eighty kilometres an hour!"', pic: '🚕💇🏻‍♂️' },
  { w: 'jorge', es: 'Rosa, la cartera: «Yo camino veinte kilómetros al día. ¡Y la gata también!»', en: 'Rosa, the postwoman: "I walk twenty kilometres a day. And so does the cat!"', pic: '📬' },
  { w: 'jorge', es: 'Omar, el panadero marroquí, y Dani, el frutero: «¡La gata desayuna pan y come uvas!»', en: 'Omar, the Moroccan baker, and Dani, the greengrocer: "The cat has bread for breakfast and eats grapes!"', pic: '🥖🍇' },
  { w: 'jorge', es: 'Lin, la florista: «La gata está en mis flores». Kenji, el maestro japonés: «¡Y en el colegio, con mis dieciséis alumnos y una pelota!»', en: 'Lin, the florist: "The cat is in my flowers." Kenji, the Japanese teacher: "And at school, with my sixteen pupils and a ball!"', pic: '💐🏫' },
  { w: 'jorge', es: 'Hoy, dieciocho personas llaman a la tele y catorce tienen fotos de la gata.', en: 'Today, eighteen people are calling the TV station and fourteen have photos of the cat.', pic: '📞📸' },
  { w: 'jorge', es: 'Lola, la bombera: «Somos trece bomberos... ¡y una gata!»', en: 'Lola, the firefighter: "There are thirteen of us firefighters... and a cat!"', pic: '🚒' },
  { w: 'jorge', es: 'Hiro, el pastelero: «Preparo cien pasteles cada noche... ¡y la gata come uno!»', en: 'Hiro, the pastry chef: "I make a hundred cakes every night... and the cat eats one!"', pic: '🍰' },
  { w: 'jorge', es: 'Toni, el carnicero, y Pepe, el pescadero: «¡La gata come mucho!»', en: 'Toni, the butcher, and Pepe, the fishmonger: "The cat eats a lot!"', pic: '🥩🐟' },
  { w: 'jorge', es: 'Mercedes, la jueza, tiene setenta años. Iker, el socorrista, tiene diecinueve. Los dos dicen: «¡Es una gata muy rápida!»', en: 'Mercedes, the judge, is seventy. Iker, the lifeguard, is nineteen. They both say: "She\'s a very fast cat!"', pic: '⚖️🏊🏻‍♂️' },
  { w: 'jorge', es: 'Nadia, la cantante: «Yo canto y bailo en el bar La Luna. ¡Y la gata baila conmigo!»', en: 'Nadia, the singer: "I sing and dance in Bar La Luna. And the cat dances with me!"', pic: '🎤' },
  { w: 'jorge', es: 'Chiara, la auxiliar de vuelo, y Emma, la periodista: «¡Todos hablan de la gata!»', en: 'Chiara, the flight attendant, and Emma, the journalist: "Everybody\'s talking about the cat!"', pic: '✈️📰' },
  { w: 'jorge', es: 'Paco, el taxista, dice: «Mi madre tiene noventa años... ¡y quiere una gata!» Una cosa más: el número de emergencias es el uno, uno, dos. ¡Buenas noches!', en: 'Paco, the taxi driver, says: "My mother is ninety... and she wants a cat!" One more thing: the emergency number is 112. Good night!' },
  { w: 'pablo', es: '¡Es Zeta! ¡Zeta es famosa! ¡Zeta está en las noticias! ¿Y dónde vivís, tú y Zeta?', en: 'It\'s Zeta! Zeta is famous! Zeta is on the news! And where do you two live, you and Zeta?' },
  { w: 'h', es: '¡No tenemos casa!', en: 'We haven\'t got a home!' },
  { w: 'n', es: 'Pero... Zeta mira un papel en la mesa: «Se alquila piso».', en: 'But... Zeta is looking at a piece of paper on the table: "Flat for rent".', pic: '📄' },
  { w: 'pablo', es: '¿Un piso? ¡Necesitas un piso para el empadronamiento!', en: 'A flat? You need a flat for the registration!' },
  { w: 'pablo', es: 'Creo que Zeta quiere un piso. ¡Ja, ja!', en: 'I think Zeta wants a flat. Ha ha!' },
  { w: 'h', es: '¡Es verdad! Mañana busco un piso. ¿Vale, Zeta?', en: 'That\'s true! Tomorrow I\'ll look for a flat. OK, Zeta?' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'pablo', es: 'Mañana desayunáis aquí, tú y Zeta, ¿vale?', en: 'Tomorrow you two have breakfast here, OK?' },
  { w: 'pablo', es: 'Para desayunar, un café con leche y una tostada. El bar está abierto desde las siete de la mañana hasta las doce de la noche.', en: 'For breakfast, a white coffee and toast. The bar is open from seven in the morning until twelve at night.' },
  { w: 'pablo', es: '¡Buenas noches, {name}! ¡Hasta mañana!', en: 'Good night, {name}! See you tomorrow!' },
  { stage: ['night', ['h', 'z']] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Hoy es mi primer día en Madrid. Madrid es una ciudad muy grande.', en: 'Today is my first day in Madrid. Madrid is a very big city.' },
  { w: 'h', es: 'Por la mañana, en el aeropuerto, hablo con Lucía, la policía. ¡Y Zeta corre a la calle!', en: 'In the morning, at the airport, I talk to Lucía, the police officer. And Zeta runs into the street!' },
  { w: 'h', es: 'En la calle de Alcalá, Pablo es camarero, María es cocinera, Fatou es enfermera y Kenji es maestro.', en: 'On Calle de Alcalá, Pablo is a waiter, María is a cook, Fatou is a nurse and Kenji is a teacher.' },
  { w: 'h', es: 'En el Ayuntamiento, Carmen escribe mi nombre, mi apellido, mi nacionalidad, mi edad y mi profesión.', en: 'At the town hall, Carmen writes down my first name, my surname, my nationality, my age and my job.' },
  { w: 'h', es: 'Para el empadronamiento, necesito un domicilio y una cita previa.', en: 'For the registration, I need a home address and an appointment.' },
  { w: 'h', es: 'Por la tarde, en la torre del reloj: es la una, son las dos, son las tres y cuarto... ¡Muchos relojes!', en: 'In the afternoon, in the clock tower: it\'s one o\'clock, two o\'clock, quarter past three... So many clocks!' },
  { w: 'h', es: 'En la clase de español, mis compañeros son de muchos países: Pakistán, Filipinas, Nigeria, Brasil, China, Mali...', en: 'In the Spanish class, my classmates are from many countries: Pakistan, the Philippines, Nigeria, Brazil, China, Mali...' },
  { w: 'h', es: 'En Madrid, todos preguntan: «¿De dónde eres? ¿Cuántos años tienes?».', en: 'In Madrid, everybody asks: "Where are you from? How old are you?".' },
  { w: 'h', es: 'Joy limpia oficinas, Bilal es informático y Larissa aprende español conmigo.', en: 'Joy cleans offices, Bilal is an IT worker and Larissa is learning Spanish with me.' },
  { w: 'h', es: 'Elena, la profesora, habla muy rápido. Yo digo: «No entiendo. ¿Puedes repetir, por favor? ¿Puedes hablar más despacio?»', en: 'Elena, the teacher, speaks very fast. I say: "I don\'t understand. Can you repeat, please? Can you speak more slowly?"' },
  { w: 'h', es: 'Pablo y Kenji: ellos son mis amigos. Ana y Fatou: ellas son mis amigas.', en: 'Pablo and Kenji: they are my friends. Ana and Fatou: they (women) are my friends.' },
  { w: 'h', es: 'Por la noche, mi móvil no tiene batería... ¡y Zeta está en el bar de Pablo! Pablo pone agua en una taza para Zeta. ¡Qué día!', en: 'At night, my phone has no battery... and Zeta is at Pablo\'s bar! Pablo puts water in a cup for Zeta. What a day!' },
  { w: 'h', es: 'Mañana desayuno en el bar de Pablo, a las ocho y media de la mañana. Y después, un piso. ¡Buenas noches, Madrid!', en: 'Tomorrow I\'ll have breakfast at Pablo\'s bar, at half past eight in the morning. And then, a flat. Good night, Madrid!' },
  { w: 'n', es: 'Y ahora, tú. ¿Quién eres? Escribe tu diario.', en: 'And now, you. Who are you? Write your diary.', pic: '📔' },
  { run: 'diario1' },
  { w: 'n', es: 'Fin del Mundo 1. ¡Muy bien, {name}! Mañana: Mundo 2, «Mi casa y mi barrio».', en: 'End of World 1. Well done, {name}! Next: World 2, "My home and my neighbourhood".', pic: '🏆' },
];

// ---------------- platform levels ----------------
const LEVELS = {
  calle: {
    title: 'La calle', time: 'day', width: 186, exit: 178, exitLabel: '🏛️ Ayuntamiento', exitNeeds: 'ana',
    exitMsg: '¿Y Zeta? Habla con Ana, la fotógrafa.',
    intro: [{ w: 'n', es: 'La calle de Alcalá. ¿Dónde está Zeta? Habla con la gente.', en: 'Calle de Alcalá. Where is Zeta? Talk to people.' },
      { w: 'n', es: '← → para caminar. ESPACIO para saltar. E para hablar.', en: '← → to walk. SPACE to jump. E to talk. (On a phone: use the buttons.)' }],
    signs: [[5, 'Calle de Alcalá'], [20, '🕘 Son las nueve.'], [40, '🕘 Son las nueve y diez.'], [52, '🕤 Son las nueve y veinte.'], [62, '🕙 Son las diez.'], [80, '🕙 Son las diez y cinco.'],
      [95, '🕥 Son las diez y veinticinco.'], [106, '🕥 Son las once menos veinte.'], [118, '🕚 Son las once.'], [128, '🥖 Panadería: abierta de siete a tres.'], [140, '🕚 Son las once y diez.'],
      [153, '🕦 Son las once y media.'], [172, '🏛️ Ayuntamiento ➜']],
    buildings: [[11, 7, 6, 'BAR', '#f0d9b5'], [31, 6, 7, 'PELUQUERÍA', '#e8c3c3'], [45, 7, 6, 'RESTAURANTE', '#f3e2a9'], [71, 8, 8, 'COMISARÍA', '#c9d6e8'],
      [85, 9, 9, 'HOSPITAL', '#e8f1f2'], [97, 8, 7, 'COLEGIO', '#f5cba7'], [123, 6, 6, 'FLORES', '#d5f5e3'], [131, 6, 6, 'PANADERÍA', '#fae5d3'], [139, 7, 6, 'FRUTERÍA', '#e9f7ef'], [156, 8, 9, 'OFICINAS', '#d6dbdf']],
    npcs: [[15, 'pablo', 'pablo'], [35, 'ion', 'ion'], [49, 'maria', 'maria'], [76, 'javier', 'javier'], [90, 'fatou', 'fatou'], [101, 'kenji', 'kenji'],
      [114, 'paco', 'paco'], [120, 'rosa', 'rosa'], [127, 'lin', 'lin'], [135, 'omar', 'omar'], [143, 'dani', 'dani'], [168, 'ana', 'ana']],
    q: [[22, 10, 'la taza (de café)'], [23, 10, 'coin'], [24, 10, 'la botella'], [55, 10, 'el teléfono móvil (el móvil)'], [56, 10, 'coin'], [57, 10, 'el dinero'],
      [104, 10, 'el lápiz (los lápices)'], [105, 10, 'el bolígrafo (el boli)'], [150, 9, 'coin'], [151, 9, 'el reloj']],
    plats: [[82, 11, 4, 'p'], [147, 11, 5, 'p'], [64, 10, 3, 'b']],
    steps: [[160, 3]],
    stickers: [[9, 12, '¡Hola!'], [41, 11, 'la calle'], [83, 9, 'las tijeras'], [80, 12, 'la pelota'], [148, 9, 'las uvas'], [150, 9, 'las cerezas'], [152, 12, 'la sandía'], [112, 12, 'el aeropuerto'], [162, 9, 'la oficina']],
    coins: [[39, 10, 5], [94, 11, 3], [108, 12, 4], [130, 11, 3]],
    gaps: [[28, 2], [66, 3], [109, 2]],
    enemies: [44, 70, 113, 157],
    zeta: [26, 95, 174],
  },
  noche: {
    title: 'La noche', time: 'night', width: 172, exit: 165, exitLabel: '🍻 Bar Pablo', exitNeeds: 'ines',
    exitMsg: '¿Dónde está Zeta? Habla con Inés.',
    intro: [{ w: 'n', es: 'Es de noche. Son las nueve y cuarto. ¿Dónde está Zeta?', en: 'It\'s night-time. It\'s quarter past nine. Where is Zeta?' }],
    signs: [[5, '🌙 ¡Buenas noches!'], [12, '🚨 Número de emergencias: uno, uno, dos.'], [20, '🕤 Son las nueve y veinte.'], [27, '🕤 Son las diez menos veinticinco.'], [34, '🕘 Son las diez menos cuarto.'],
      [45, '🕘 Son las diez menos diez.'], [56, '🕙 Son las diez.'], [80, '🕙 Son las diez y diez.'], [100, '🕙 Son las diez y veinte.'], [128, '🕥 Son las diez y veinticinco.'], [158, '🕥 Son las diez y media.']],
    buildings: [[9, 8, 7, 'BOMBEROS', '#b03a2e'], [23, 6, 6, 'PASTELERÍA', '#f5b7b1'], [35, 6, 6, 'CARNICERÍA', '#e6b0aa'], [47, 6, 6, 'PESCADERÍA', '#aed6f1'],
      [59, 7, 6, 'TELE 📺', '#566573'], [67, 7, 6, 'BAR LA LUNA', '#5b2c6f'], [87, 7, 8, 'JUZGADO', '#808b96'], [95, 7, 5, 'PISCINA', '#85c1e9'], [103, 7, 7, 'PERIÓDICO', '#abb2b9'],
      [111, 8, 6, 'CLÍNICA VETERINARIA', '#a3e4d7']],
    npcs: [[14, 'lola', 'lola'], [27, 'hiro', 'hiro'], [39, 'toni', 'toni'], [51, 'pepe', 'pepe'], [63, 'jorge', 'jorge'], [71, 'nadia', 'nadia'],
      [80, 'chiara', 'chiara'], [91, 'mercedes', 'mercedes'], [99, 'iker', 'iker'], [107, 'emma', 'emma'], [116, 'ines', 'ines']],
    q: [[30, 10, 'coin'], [31, 10, 'el número de emergencias'], [32, 10, 'coin'], [76, 10, 'el agua'], [77, 10, 'el café con leche'], [140, 9, 'coin'], [141, 9, 'la cerveza']],
    plats: [[44, 11, 3, 'p'], [84, 10, 3, 'b'], [132, 11, 5, 'p'], [145, 9, 4, 'p']],
    steps: [[150, 4]],
    stickers: [[19, 12, '¡Buenas noches!'], [45, 9, 'el día'], [85, 8, 'la semana'], [134, 9, 'el mes'], [146, 7, 'el año'], [121, 12, 'el distrito']],
    coins: [[42, 12, 3], [124, 11, 4], [154, 10, 4]],
    gaps: [[20, 2], [55, 2], [125, 3], [138, 2]],
    enemies: [33, 60, 98, 130, 147],
    zeta: [22, 78, 160],
  },
};

// ---------------- episodes (map) ----------------
const WORLD1 = {
  n: 1, unit: 1, es: 'Mundo 1 · Nos conocemos', en: 'World 1 · Getting to know each other',
  episodes: [
    { id: 'w1e1', es: 'El aeropuerto', en: 'The airport', icon: '✈️', x: 10, y: 60,
      play(done) { Stage.set('airport', ['h', 'z']); Dialogue.run(SCRIPTS.e1, done); } },
    { id: 'w1e2', es: 'La calle', en: 'The street', icon: '🛣️', x: 25, y: 30,
      play(done) { Game.setScene(PlatformScene(LEVELS.calle, done)); } },
    { id: 'w1e3', es: 'El Ayuntamiento', en: 'The town hall', icon: '🏛️', x: 40, y: 62,
      play(done) { Stage.set('office', ['h'], '38'); Dialogue.run(SCRIPTS.e3, done); } },
    { id: 'w1e4', es: 'La torre del reloj', en: 'The clock tower', icon: '🕰️', x: 55, y: 28,
      play(done) { Stage.set('tower', ['h']); Dialogue.run(SCRIPTS.e4a, () => Torre(TOWER_TIMES, () => Dialogue.run(SCRIPTS.e4b, done))); } },
    { id: 'w1e5', es: 'La clase de español', en: 'The Spanish class', icon: '🧑‍🏫', x: 71, y: 62,
      play(done) { Stage.set('class', ['elena', 'h']); Dialogue.run(SCRIPTS.e5, done); } },
    { id: 'w1e6', es: 'La noche', en: 'The night', icon: '🌙', x: 87, y: 30,
      play(done) { Game.setScene(PlatformScene(LEVELS.noche, () => Dialogue.run(SCRIPTS.e6end, () => { SAVE.gems[1] = true; persist(); done(); Screens.gem(1); }))); } },
  ],
};

WORLDS.push(WORLD1);

// mini-games launched from inside dialogue ({ run: '...' })
const INLINE = {
  deletrea: d => {
    const words = ['ZETA', 'HOLA', 'CITA', 'RELOJ', 'MADRID', 'GRACIAS'];
    const nm = (SAVE.hero.name || '').toUpperCase();
    if (/^[A-ZÑ]{3,9}$/.test(nm)) words.push(nm);
    Deletrea(words, d);
  },
  quienA: d => QuienEs(CLASS_A, d),
  quienB: d => QuienEs(CLASS_B, d),
  bingo: d => Bingo([[1, 30], [31, 100], [1, 100]], d),
  telefono: d => Telefono({ say: 'El teléfono del bar es el', en: 'The bar\'s phone number is', digits: '915247803', face: '👩🏼', v: 'elvira_hi' }, d),
};

// ---------------- grammar gem (English explanations, Spanish examples) ----------------
const GEMS = {
  1: `
<p class="lead">Everything you used today, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · ser · tener · llamarse</h3>
<p><i>Me llamo Lucía.</i> → My name is Lucía. · <i>Soy policía.</i> → I'm a police officer. · <i>Soy portuguesa.</i> → I'm Portuguese.</p>
<p>Age uses <b>tener</b>, not ser: <i>Tengo treinta y un años.</i> → I'm 31. <i>¿Cuántos años tienes?</i> → How old are you?</p>
<table><tr><th></th><th>ser</th><th>tener</th><th>llamarse</th></tr>
<tr><td>yo</td><td>soy</td><td>tengo</td><td>me llamo</td></tr><tr><td>tú</td><td>eres</td><td>tienes</td><td>te llamas</td></tr>
<tr><td>él / ella / usted</td><td>es</td><td>tiene</td><td>se llama</td></tr><tr><td>nosotros/as</td><td>somos</td><td>tenemos</td><td>nos llamamos</td></tr>
<tr><td>vosotros/as</td><td>sois</td><td>tenéis</td><td>os llamáis</td></tr><tr><td>ellos / ellas / ustedes</td><td>son</td><td>tienen</td><td>se llaman</td></tr></table>
<h3>2 · tú or usted?</h3>
<p><b>tú</b> with friends, classmates, in a bar: <i>¿Cómo te llamas?</i> (Pablo, Elena). <b>usted</b> with officials, police, older people: <i>¿Cómo se llama usted?</i> (Lucía, Carmen). Usted uses the <b>él/ella</b> verb form. <b>ustedes</b> = "you all" (formal), with the <b>ellos</b> form: <i>¿Ustedes son de Canadá?</i></p>
<h3>3 · Regular present: -ar · -er · -ir</h3>
<table><tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr><tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr>
<tr><td>él / ella / usted</td><td>habla</td><td>come</td><td>vive</td></tr><tr><td>nosotros/as</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr>
<tr><td>vosotros/as</td><td>habláis</td><td>coméis</td><td>vivís</td></tr><tr><td>ellos / ellas / ustedes</td><td>hablan</td><td>comen</td><td>viven</td></tr></table>
<p>Spanish usually drops yo/tú: <i>Vivo en Madrid.</i> → I live in Madrid.</p>
<h3>4 · Nationalities and jobs: masculine / feminine</h3>
<p><i>colombiano → colombiana</i> · <i>portugués → portuguesa</i> · <i>español → española</i> · <i>profesor → profesora</i>. Same for both: <i>marroquí, iraní, belga, canadiense, estudiante, policía, taxista</i>. Plural: <i>Somos canadienses.</i> → We're Canadian.</p>
<p><i>y</i> becomes <b>e</b> before an "i" sound: <i>Hablo árabe e inglés.</i> → I speak Arabic and English.</p>
<h3>5 · The time</h3>
<p><i>¿Qué hora es?</i> → <i>Es la una.</i> (1 o'clock is singular) · <i>Son las dos, son las tres...</i></p>
<p>Past the hour: <i>y cinco, y diez, y cuarto, y veinte, y veinticinco, y media</i>. To the hour: <i>menos veinticinco, menos veinte, menos cuarto, menos diez, menos cinco</i>. Exactly: <i>en punto</i>.</p>
<p><i>Son las diez menos cuarto.</i> → It's quarter to ten. · <i>a las siete de la tarde</i> → at seven in the evening.</p>
<h3>6 · Numbers</h3>
<p>1–30 are single words: <i>dieciséis, veintidós, veintitrés</i>. From 31: tens + <b>y</b> + unit: <i>cuarenta y tres</i> (43). 100 = <i>cien</i>.</p>
<p>Before a masculine noun, <b>uno → un</b>: <i>veintiún distritos, treinta y un años</i>.</p>
<h3>7 · The alphabet</h3>
<p><i>be</i> (b) and <i>uve</i> (v) sound the same. <i>ce, zeta</i>: "th" sound in Spain (<i>cita, Zeta</i>). <i>ge, jota</i>: throaty "h" (<i>reloj, gente</i>). <i>hache</i> is silent: <i>hola</i>.</p>
<h3>8 · Survival phrases in class</h3>
<p><i>No entiendo.</i> · <i>¿Puedes repetir, por favor?</i> · <i>¿Cómo se dice «window» en español?</i> · <i>¿Qué significa «domicilio»?</i> · <i>¿Cómo se escribe?</i> · <i>No sé.</i></p>
<h3>9 · Life in Spain: el empadronamiento</h3>
<p>You register your address at the <b>Ayuntamiento</b> (town hall). You need a <b>domicilio</b> (an address) and a <b>cita previa</b> (appointment), online or on <b>010</b> in Madrid. Emergency number: <b>112</b>.</p>`,
};




// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W1_EXTRAS = {
  // 🔎 the big mystery: ¿Por qué se escapa Zeta? ¿Quién es el gato negro? (answer in La Gran Gymkhana)
  clues: [
    { id: 'w1c1', ep: 'w1e2', pic: '🖼️🐈‍⬛', notes: [['Foto de Ana: Zeta… ¡y una cola negra!', 'Ana\'s photo: Zeta… and a black tail!'], ['¿Es otro gato?', 'Is it another cat?']] },
    { id: 'w1c2', ep: 'w1e6', pic: '🐈🐈‍⬛', notes: [['Mercedes: esta noche, en la calle, hay dos gatos.', 'Mercedes: tonight, in the street, there are two cats.'], ['Uno es gris y el otro es negro.', 'One is grey and the other is black.']] },
    { id: 'w1c3', ep: 'w1e6', pic: '🍻🐈‍⬛', notes: [['Bar Pablo: un gato negro viene todas las noches.', 'Bar Pablo: a black cat comes every night.'], ['¿Zeta y el gato negro son amigos?', 'Are Zeta and the black cat friends?']] },
  ],
  // ⭐ the language "boss": Pablo on the phone, at the end of La noche
  boss: {
    who: 'pablo', bg: 'night', face: '📱', blur: true, track: { world: 1 },
    intro: '¡Hola otra vez, {name}! Soy Pablo. Zeta está aquí, en el bar. Escucha bien.', introEn: 'Hi again, {name}! It\'s Pablo. Zeta is here, in the bar. Listen carefully.',
    wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.',
    rounds: [
      { scene: 'street', say: 'Mi bar está en la calle de Alcalá, en el número cuarenta y siete.', en: 'My bar is on Calle de Alcalá, at number forty-seven.',
        yes: '¡Sí! Es el número cuarenta y siete.', yesEn: 'Yes! It\'s number forty-seven.', things: doors(47, [57, 67, 74, 77, 37]) },
      { scene: 'night', say: 'Ahora son las diez y media. El bar cierra a las doce.', en: 'It\'s half past ten now. The bar closes at twelve.',
        yes: '¡Eso es! Son las diez y media: hay tiempo.', yesEn: 'That\'s right! It\'s half past ten: there\'s time.',
        things: [{ id: 'a', clock: [10, 30], x: 20, y: 50, ok: true }, { id: 'b', clock: [12, 0], x: 40, y: 50 }, { id: 'c', clock: [11, 30], x: 60, y: 50 }, { id: 'd', clock: [10, 15], x: 80, y: 50 }] },
      { scene: 'night', say: 'En la puerta del bar hay cuatro personas. Zeta está con la auxiliar de vuelo italiana.', en: 'At the door of the bar there are four people. Zeta is with the Italian flight attendant.',
        yes: '¡Sí! Es Chiara. ¡Y Zeta está con ella!', yesEn: 'Yes! It\'s Chiara. And Zeta is with her!',
        things: [{ id: 'nadia', pic: '👩🏼‍🎤', label: '🇺🇦 🎤', x: 20, y: 50 }, { id: 'chiara', pic: '👩🏻‍✈️', label: '🇮🇹 ✈️', x: 40, y: 50, ok: true },
          { id: 'emma', pic: '👩🏽‍💼', label: '🇨🇦 📰', x: 60, y: 50 }, { id: 'mercedes', pic: '👩🏽‍⚖️', label: '🇪🇸 ⚖️', x: 80, y: 50 }] },
    ],
    end: '¡Muy bien! Ven al bar. Zeta está aquí, tranquila.', endEn: 'Very good! Come to the bar. Zeta is here, calm.',
  },
  // 📔 Mi diario, entry 1: about you (the player's own details, never the real ones from the notes)
  diary: {
    title: ['Me presento', 'Introducing myself'],
    intro: 'Tu diario: ¿quién eres? Elige una frase en cada línea.', introEn: 'Your diary: who are you? Choose one sentence in each line.',
    slots: [
      { id: 'a', opts: [{ es: 'Me llamo {name} y soy {nat}.', en: 'My name is {name} and I\'m {natEn}.' },
        { es: 'Me llamo {name}. Soy de {from}.', en: 'My name is {name}. I\'m from {from}.' },
        { es: 'Me llamo {name} y tengo {ageW} años.', en: 'My name is {name} and I\'m {age}.' }] },
      { id: 'b', opts: [{ es: 'Soy {job} y aprendo español.', en: 'My job: {jobEn}. And I\'m learning Spanish.' },
        { es: 'Hablo inglés y un poco de español.', en: 'I speak English and a bit of Spanish.' },
        { es: 'Trabajo desde casa y estudio español.', en: 'I work from home and I\'m studying Spanish.' }] },
    ],
  },
  // 📮 favours
  favores: [
    { id: 'w1f1', after: 'w1e2', icon: '✉️', title: ['Las cartas de Rosa', 'Rosa\'s letters'], who: 'rosa', bg: 'day', pay: 3,
      intro: [
        { w: 'rosa', es: '¡Hola otra vez! Soy Rosa, la cartera. Camino veinte kilómetros al día.', en: 'Hi again! I\'m Rosa, the postwoman. I walk twenty kilometres a day.', pic: '📬' },
        { w: 'rosa', es: 'Hoy tengo muchas cartas. ¿Me ayudas con tres?', en: 'I\'ve got lots of letters today. Will you help me with three?', ch: [
          { es: '¡Sí, claro!', en: 'Yes, of course!', r: [{ w: 'rosa', es: '¡Gracias! Escucha bien el número de la casa.', en: 'Thanks! Listen carefully to the house number.' }] }] },
      ],
      kits: [{ kit: 'escena', def: { who: 'rosa', bg: 'day', scene: 'street', face: '✉️', blur: true, pick: 3,
        wrong: 'No, esa casa no. Escucha otra vez.', wrongEn: 'No, not that house. Listen again.', yes: '¡Muy bien! Una carta menos.', yesEn: 'Very good! One letter down!',
        pool: [
          { say: 'Esta carta es para Kenji, el maestro japonés. Vive en el número cuarenta y seis.', en: 'This letter is for Kenji, the Japanese teacher. He lives at number forty-six.', things: doors(46, [36, 56, 64, 66, 26]) },
          { say: 'Esta carta es para Fatou, la enfermera. Vive en el número treinta y tres.', en: 'This letter is for Fatou, the nurse. She lives at number thirty-three.', things: doors(33, [23, 43, 13, 30, 38]) },
          { say: 'Esta es para Ion, el peluquero rumano. Vive en el número setenta y ocho.', en: 'This one is for Ion, the Romanian hairdresser. He lives at number seventy-eight.', things: doors(78, [68, 87, 77, 28, 58]) },
          { say: 'Esta es para María, la cocinera colombiana. Vive en el número quince.', en: 'This one is for María, the Colombian cook. She lives at number fifteen.', things: doors(15, [5, 50, 16, 14, 25]) },
          { say: 'Esta carta es para Lin, la florista. Vive en el número sesenta.', en: 'This letter is for Lin, the florist. She lives at number sixty.', things: doors(60, [70, 16, 66, 50, 40]) },
          { say: 'Esta es para Paco, el taxista. Vive en el número noventa y dos.', en: 'This one is for Paco, the taxi driver. He lives at number ninety-two.', things: doors(92, [82, 29, 72, 62, 12]) },
        ] } }],
      thanks: [{ w: 'rosa', es: '¡Muchas gracias, {name}! Aquí tienes tres euros.', en: 'Thanks a lot, {name}! Here are three euros.', pic: '💶' }],
      again: [{ w: 'rosa', es: '¡Gracias otra vez, {name}! Eres muy amable.', en: 'Thanks again, {name}! You\'re very kind.' }] },
    { id: 'w1f2', after: 'w1e6', icon: '💌', title: ['La postal de Chiara', 'Chiara\'s postcard'], who: 'chiara', bg: 'airport', pay: 2,
      intro: [
        { w: 'chiara', es: '¡Hola! Soy Chiara, la auxiliar de vuelo italiana. Escribo una postal a mi madre, en español.', en: 'Hi! I\'m Chiara, the Italian flight attendant. I\'m writing a postcard to my mother, in Spanish.', pic: '💌' },
        { w: 'chiara', es: 'Mi madre estudia español en Roma. Pero yo escribo muy mal... ¿Me ayudas?', en: 'My mother studies Spanish in Rome. But I write very badly... Will you help me?', ch: [
          { es: '¡Vale! ¿Qué escribes?', en: 'OK! What are you writing?', r: [{ w: 'chiara', es: 'Escucha la frase y ordena las palabras.', en: 'Listen to the sentence and put the words in order.' }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'chiara', items: [
        { es: 'Hola, mamá: estoy en Madrid.', en: 'Hi, Mum: I\'m in Madrid.' },
        { es: 'Madrid es una ciudad muy bonita.', en: 'Madrid is a very pretty city.' },
        { es: 'Hablo español todos los días.', en: 'I speak Spanish every day.' },
        { es: 'Un beso muy grande, Chiara.', en: 'A big kiss, Chiara.' },
      ], end: '¡Perfecto! ¡Muchas gracias!', endEn: 'Perfect! Thanks a lot!' } }],
      thanks: [{ w: 'chiara', es: '¡Qué bien! La postal está perfecta. Aquí tienes dos euros para un café.', en: 'Great! The postcard is perfect. Here are two euros for a coffee.', pic: '☕' }],
      again: [{ w: 'chiara', es: '¡Otra postal! Mi madre está muy contenta. ¡Gracias!', en: 'Another postcard! My mother is very happy. Thanks!' }] },
  ],
  // 🗺️ postcards (pin = % on the Madrid map)
  postcards: [
    { id: 'aeropuerto', ep: 'w1e1', place: 'El aeropuerto', icon: '✈️', pin: [92, 12], bg: 'airport', cast: ['h', 'z'], es: '¡Hola desde Madrid! Es mi primer día. El aeropuerto es muy grande.', en: 'Hello from Madrid! It\'s my first day. The airport is very big.' },
    { id: 'alcala', ep: 'w1e2', place: 'La calle de Alcalá', icon: '🛣️', pin: [78, 24], bg: 'day', cast: ['pablo', 'h'], es: 'La calle de Alcalá: hay bares, tiendas y mucha gente.', en: 'Calle de Alcalá: there are bars, shops and lots of people.' },
    { id: 'ayuntamiento', ep: 'w1e3', place: 'El Ayuntamiento', icon: '🏛️', pin: [64, 24], bg: 'office', board: '38', cast: ['h'], es: 'El Ayuntamiento de Madrid. Mi número es el cuarenta y tres.', en: 'Madrid town hall. My number is forty-three.' },
    { id: 'torre', ep: 'w1e4', place: 'La torre del reloj', icon: '🕰️', pin: [36, 24], bg: 'tower', cast: ['h'], es: 'La torre del reloj. ¡Hay muchos relojes!', en: 'The clock tower. There are lots of clocks!' },
    { id: 'escuela', ep: 'w1e5', place: 'La escuela de español', icon: '🧑‍🏫', pin: [50, 12], bg: 'class', board: 'Español A1', cast: ['elena', 'h'], es: 'Mi escuela de español. La clase es a las siete de la tarde.', en: 'My Spanish school. The class is at seven in the evening.' },
    { id: 'barpablo', ep: 'w1e6', place: 'El bar de Pablo', icon: '🍻', pin: [88, 38], bg: 'bar', cast: ['pablo', 'h', 'z'], es: 'El bar de Pablo: un café con leche y... ¡Zeta!', en: 'Pablo\'s bar: a white coffee and... Zeta!' },
  ],
};
WORLD1.extras = W1_EXTRAS;
WORLD1.texts = () => extrasTexts(W1_EXTRAS);
WORLD1.speech = () => extrasSpeech(W1_EXTRAS);
INLINE.boss1 = d => Escena(W1_EXTRAS.boss, d);
INLINE.diario1 = d => Diario.build(1, d);

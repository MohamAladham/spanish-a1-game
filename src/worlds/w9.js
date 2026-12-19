// ===== worlds/w9.js: World 9 · La Gran Gymkhana de Lavapiés (Evaluación final A1) — all Spanish lives here =====
// Saturday 21 March (day 20), 8:30 → 21:00, sunny: the first weekend of spring. Elena's school runs the Gymkhana: four teams
// (Los Gatos de Lavapiés = the hero, Irene, Martina, Nico · Los Marchosos = Manolo, Amparo, Conchi, Félix · La clase de Elena ·
// Los Canadienses = Kate, Tom, Sophie), the jury (Elena + Mercedes, the judge), 15 pruebas = the 15 task types of the book's
// Evaluación final, each on a kit the player already knows. Zeta escapes at midday; the last room solves the mystery: the nest
// in Amparo's storeroom (Zeta took the soft things, and the key for its woolly pompom), Equis = Mercedes's cat, three kittens
// Jota, Ele and Eñe. Hook: an old box under the nest (Season 2).
// This world has no unit of its own (WORLD9.review): the gate is every A1 point ≥1 + each Evaluación task ≥3 in its prueba
// (tools/grammar_coverage.js) and Unit 8 core words ≥1 + ≥300 earlier words (tools/coverage.js).
// Prueba sources: dialogue pruebas live in SCRIPTS.w9p1 / w9p11 / w9p15; kit pruebas tag their texts() 'p2' … 'p14'.
// Rules: A1 Spain Spanish, every line has `en`. Tú with everyone; the hero keeps usted to Amparo (she uses tú); Jorge uses
// ustedes with Manolo and Amparo. Never say who owns the box (Season 2).
'use strict';

Object.assign(CHARS, {
  acomodador: { n: 'Acomodador', e: '🧑🏽‍💼', v: 'alvaro_hi', c: '#7b241c' },
  equis: { n: 'Equis', e: '🐈‍⬛', v: 'zeta' },
  gatitos: { n: 'Jota, Ele y Eñe', e: '🐱🐱🐱', v: 'zeta' },
});

// ---------------- the passport: 15 pruebas (Pasaporte in kits9.js) ----------------
// [Spanish name, English: the Evaluación task, unit(s) it reviews]
const W9_PRUEBAS = [
  ['La inscripción', 'personal questions', [1]],
  ['Primeros auxilios', 'gustar / doler', [3, 5]],
  ['La cocina', 'hay / está: a kitchen', [2]],
  ['El dormitorio', 'hay / está: a bedroom', [2]],
  ['¿Quién lo dice?', 'the regular present', [1]],
  ['Dos familias', 'describe and compare two families', [3, 8]],
  ['En el cine', 'se puede / no se puede', [7]],
  ['Barrio limpio', 'the imperative: the environment', [6]],
  ['El reloj', 'the time', [1, 4]],
  ['El vídeo de anoche', 'the irregular present', [4]],
  ['En directo', 'questions about you', [1, 3, 4, 5, 6, 8]],
  ['El telescopio', 'estar + gerund', [6]],
  ['¿Uno o muchos?', 'singular → plural', [2, 6]],
  ['La entrevista al revés', 'the answer → the question', [7]],
  ['Mi vida en España', 'a 60–70-word text about your life', [1, 2, 3, 4, 5, 6, 7, 8]],
];
// the scoreboard after each stamp: [Los Gatos de Lavapiés, Los Marchosos, La clase de Elena, Los Canadienses] (the story sets it)
const W9_EQUIPOS = [['🐈', 'Los Gatos de Lavapiés'], ['💃', 'Los Marchosos'], ['📚', 'La clase de Elena'], ['🍁', 'Los Canadienses']];
const w9Marcador = k => [k, Math.min(15, k + 1), k, Math.max(0, k - 1)];
const W9_SELLO = k => ({
  es: '¡Sello! Prueba ' + ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince'][k - 1] + ': ' + W9_PRUEBAS[k - 1][0].replace(/^¿(.*)\?$/, '«¿$1?»') + '.',
  en: 'Stamp! Challenge ' + k + ': ' + W9_PRUEBAS[k - 1][1] + '.',
});

// ---------------- Episode 1 · La salida (the flat 8:30 → the school courtyard 9:30) ----------------
SCRIPTS.w9e1 = [
  { stage: ['flat', ['irene', 'h', 'z'], 'Sábado, 21 de marzo'] },
  { w: 'n', es: 'Es sábado, veintiuno de marzo. Son las ocho y media de la mañana. Hace sol y no hace frío: ¡ya es primavera!', en: 'It\'s Saturday, the twenty-first of March. It\'s half past eight in the morning. It\'s sunny and it isn\'t cold: it\'s spring now!', pic: '☀️🌸' },
  { w: 'n', es: 'Hoy es un día muy especial: la Gran Gymkhana de Lavapiés.', en: 'Today is a very special day: the Great Lavapiés Gymkhana.', pic: '🏆' },
  { w: 'irene', es: '¡Buenos días! ¿Estás nervios{o|a}? Yo sí, un poco. ¡Hoy hay quince pruebas!', en: 'Good morning! Are you nervous? I am, a bit. Today there are fifteen challenges!' },
  { w: 'h', es: 'Un poco. Oye, ¿y Zeta? No come nada.', en: 'A bit. Hey, what about Zeta? She isn\'t eating anything.' },
  { w: 'irene', es: 'Es verdad. Duerme en la caja de mis jerséis y no quiere salir. ¡Está muy rara!', en: 'It\'s true. She\'s sleeping in the box with my jumpers and she doesn\'t want to come out. She\'s acting very strange!', pic: '📦🐈' },
  { w: 'n', es: 'Zeta abre un ojo, mira la puerta y la rasca con la pata: ras, ras, ras.', en: 'Zeta opens one eye, looks at the door and scratches it with her paw: scratch, scratch, scratch.', pic: '🐈🚪' },
  { w: 'h', es: '¿Qué te pasa, Zeta? ¿Te duele algo?', en: 'What\'s the matter, Zeta? Does something hurt?' },
  { w: 'n', es: 'Llega un mensaje de Inés: «Buenos días. Hoy Zeta tiene que descansar en casa, ¿vale? ¡Nada de Gymkhana!».', en: 'A message arrives from Inés: "Good morning. Today Zeta has to rest at home, OK? No Gymkhana!"', pic: '📱🩺' },
  { w: 'irene', es: 'Vale. Cierro la ventana de la cocina. Zeta, hoy te quedas en casa, ¿eh?', en: 'OK. I\'ll close the kitchen window. Zeta, today you\'re staying at home, all right?', pic: '🪟🔒' },
  { w: 'n', es: 'Irene está oyendo la radio en la cocina.', en: 'Irene is listening to the radio in the kitchen.', pic: '📻' },
  { w: 'irene', es: 'Bueno, yo me ducho, me visto y me peino en cinco minutos. ¿Tú te duchas ahora o por la noche?', en: 'Right, I\'ll have a shower, get dressed and do my hair in five minutes. Do you shower now or at night?', ch: [
    { es: 'Me ducho por la noche, antes de acostarme.', en: 'I shower at night, before going to bed.', r: [{ w: 'irene', es: '¡Qué buena idea! Así tienes más tiempo por la mañana.', en: 'What a good idea! That way you have more time in the morning.' }] },
    { es: 'Ahora. ¡Me ducho y me visto en dos minutos!', en: 'Now. I\'ll shower and get dressed in two minutes!', r: [{ w: 'irene', es: 'Ja, ja. ¡Eres más rápid{o|a} que yo!', en: 'Ha ha. You\'re quicker than me!' }] },
  ] },
  { w: 'irene', es: '¿Te vistes ya? Mientras te vistes, yo me ducho.', en: 'Are you getting dressed now? While you get dressed, I\'ll have a shower.', pic: '👕🧺' },
  { w: 'irene', es: 'Mira: hoy nos vestimos igual: la camiseta verde del equipo y la gorra. Yo me pongo la camiseta... ¿y tú te pones la gorra? ¡Somos un equipo!', en: 'Look: today we\'re dressing the same: the team\'s green T-shirt and the cap. I\'m putting on the T-shirt... and are you putting on the cap? We\'re a team!', pic: '👕🧢' },
  { w: 'h', es: 'Hoy llevo unos vaqueros y una camiseta verde. ¡Y la gorra de Los Gatos! Con esta gorra parezco un{|a} corredor{|a} de verdad.', en: 'Today I\'m wearing jeans and a green T-shirt. And the Cats\' cap! With this cap I look like a real runner.', pic: '👖👕🧢' },
  { w: 'irene', es: 'Mi hermano se baña con agua fría y se pone el chándal para correr. ¿Y sabes qué? ¡Nunca se pone enfermo!', en: 'My brother has a cold bath and puts on his tracksuit to go running. And you know what? He never gets ill!', pic: '🚿🥶' },
  { w: 'irene', es: 'Bueno, traigo agua y fruta para el equipo. ¿Tú qué traes?', en: 'Right, I\'m bringing water and fruit for the team. What are you bringing?', ch: [
    { es: 'Traigo los bocadillos. ¡Salgo de casa en un minuto!', en: 'I\'m bringing the sandwiches. I\'m leaving the house in a minute!', r: [{ w: 'irene', es: '¡Perfecto!', en: 'Perfect!' }] }] },
  { w: 'irene', es: '¡Ay! No encuentro mis llaves. ¡Siempre pierdo las llaves! ¡Qué desastre soy!', en: 'Oh! I can\'t find my keys. I always lose my keys! What a disaster I am!', pic: '🔑❓' },
  { w: 'h', es: 'No pasa nada: yo tengo las mías. ¡Vamos, son las nueve menos cuarto!', en: 'Never mind: I\'ve got mine. Come on, it\'s quarter to nine!' },
  { stage: ['patio', ['elena', 'mercedes', 'h'], 'LA GRAN GYMKHANA DE LAVAPIÉS'] },
  { w: 'n', es: 'Son las nueve y media. En el patio de la escuela de Elena hay mucha gente: niños, abuelos, vecinos... ¡y muchos perros!', en: 'It\'s half past nine. In the courtyard of Elena\'s school there are lots of people: children, grandparents, neighbours... and lots of dogs!', pic: '👨‍👩‍👧‍👦🐕' },
  { w: 'elena', es: '¡Buenos días a todos! ¡Bienvenidos a la Gran Gymkhana de Lavapiés! Hoy hay cuatro equipos y quince pruebas.', en: 'Good morning, everybody! Welcome to the Great Lavapiés Gymkhana! Today there are four teams and fifteen challenges.', pic: '🏆' },
  { w: 'h', es: 'Perdona, Elena, ¿qué significa «gymkhana»?', en: 'Excuse me, Elena, what does "gymkhana" mean?' },
  { w: 'elena', es: 'Es un juego con muchas pruebas por el barrio. Corres, escuchas, hablas... ¡y te ríes mucho!', en: 'It\'s a game with lots of challenges around the neighbourhood. You run, you listen, you talk... and you laugh a lot!', pic: '🏃👂🗣️' },
  { w: 'h', es: '¿Y cómo se dice «stamp» en español?', en: 'And how do you say "stamp" in Spanish?' },
  { w: 'elena', es: 'Se dice «sello». En cada prueba, el jurado os pone un sello.', en: 'You say "sello". At every challenge, the jury gives you a stamp.', pic: '🛂' },
  { w: 'h', es: '¿Y «bici»? ¿Se escribe con be o con uve?', en: 'And "bici"? Is it spelt with a b or a v?' },
  { w: 'elena', es: 'Con be: be, i, ce, i. ¡Muy bien, {name}! Siempre preguntas.', en: 'With a b: B, I, C, I. Very good, {name}! You always ask.' },
  { w: 'elena', es: 'Os presento a los equipos. Primero, «Los Gatos de Lavapiés»: {name}, Irene, Martina y Nico.', en: 'Let me introduce the teams. First, "The Lavapiés Cats": {name}, Irene, Martina and Nico.', pic: '🐈' },
  { w: 'martina', es: '¡Somos los mejores! Ja, ja.', en: 'We\'re the best! Ha ha.' },
  { w: 'elena', es: 'Después, «Los Marchosos»: Manolo, Amparo, Conchi y Félix.', en: 'Next, "The Party Animals": Manolo, Amparo, Conchi and Félix.', pic: '💃' },
  { w: 'manolo', es: '¡Somos los mayores, pero también somos más rápidos que vosotros! Ja, ja.', en: 'We\'re the oldest, but we\'re also faster than you lot! Ha ha.' },
  { w: 'elena', es: 'Luego, «La clase de Elena»: Bilal, Joy, Chinedu, Larissa, Wei y Amadou. ¡Mis alumnos!', en: 'Then, "Elena\'s Class": Bilal, Joy, Chinedu, Larissa, Wei and Amadou. My students!', pic: '📚' },
  { w: 'elena', es: 'Y «Los Canadienses»: Kate, Tom y Sophie.', en: 'And "The Canadians": Kate, Tom and Sophie.', pic: '🍁' },
  { w: 'elena', es: '¿Estáis listos? ¿Tenéis las camisetas? ¿Os ponéis las camisetas o no? ¡Estáis todos muy guapos! Sois los mejores vecinos del barrio.', en: 'Are you ready? Have you got your T-shirts? Are you putting your T-shirts on or not? You all look great! You\'re the best neighbours in the area.', pic: '👕' },
  { w: 'elena', es: '¿Os vestís todos de verde? Mis alumnos se visten de azul. ¡Y mirad a Martina: se viste en un segundo!', en: 'Are you all dressing in green? My students are dressing in blue. And look at Martina: she gets dressed in a second!' },
  { w: 'martina', es: 'Nosotros nos ponemos la gorra. ¡Y Los Marchosos se ponen las camisetas al revés! Ja, ja.', en: 'We\'re putting our caps on. And the Party Animals are putting their T-shirts on inside out! Ha ha.' },
  { w: 'elena', es: 'Los Marchosos, una pregunta para la ficha. Señor, ¿cómo se llama usted?', en: 'Party Animals, a question for the form. Sir, what\'s your name?', pic: '📝' },
  { w: 'manolo', es: '¡Elena, ya lo sabes! Me llamo Manolo.', en: 'Elena, you know already! My name\'s Manolo.' },
  { w: 'elena', es: 'Es la norma, Manolo. ¿De dónde es usted? ¿Y dónde vive usted?', en: 'It\'s the rule, Manolo. Where are you from? And where do you live?' },
  { w: 'manolo', es: 'Soy de Madrid, de Lavapiés de toda la vida. Vivo en el número doce, en el quinto.', en: 'I\'m from Madrid, from Lavapiés, born and bred. I live at number twelve, on the fifth floor.' },
  { w: 'elena', es: '¿Y a qué se dedica?', en: 'And what do you do?' },
  { w: 'manolo', es: 'Estoy jubilado. Ahora mi trabajo es comer churros. Ja, ja. Todas las mañanas me afeito a las siete. ¡Y hoy me pongo muy guapo para la Gymkhana!', en: 'I\'m retired. Now my job is eating churros. Ha ha. I shave every morning at seven. And today I\'m getting really smart for the Gymkhana!' },
  { w: 'elena', es: 'Y ustedes, ¿tienen todos más de setenta años?', en: 'And all of you, are you all over seventy?' },
  { w: 'conchi', es: '¡Yo tengo veinte! Ja, ja. Bueno... setenta y dos.', en: 'I\'m twenty! Ha ha. Well... seventy-two.' },
  { w: 'chinedu', es: 'Ahora nosotros. Soy mecánico, trabajo en un taller de Usera. Vivo solo.', en: 'Now us. I\'m a mechanic, I work in a garage in Usera. I live alone.' },
  { w: 'wei', es: 'Yo soy cajera, trabajo en un supermercado. Tengo marido y dos hijos.', en: 'I\'m a cashier, I work in a supermarket. I have a husband and two children.' },
  { w: 'amadou', es: 'Yo hablo bambara, francés y un poco de español. Y traduzco con el móvil. ¡Ja, ja!', en: 'I speak Bambara, French and a bit of Spanish. And I translate with my mobile. Ha ha!', pic: '📱' },
  { w: 'elena', es: '¿Vienes con tu equipo, {name}?', en: 'Are you coming with your team, {name}?' },
  { w: 'h', es: 'Sí, vengo con Irene, Martina y Nico. ¡Y los vecinos vienen a mirar!', en: 'Yes, I\'m coming with Irene, Martina and Nico. And the neighbours are coming to watch!' },
  { w: 'sophie', es: '¡Pero yo no soy canadiense, soy francesa! Bueno... el uno de abril voy a ser vecina de Lavapiés.', en: 'But I\'m not Canadian, I\'m French! Well... on the first of April I\'m going to be a Lavapiés neighbour.' },
  { w: 'elena', es: 'Y este es el jurado: yo... y Mercedes. Mercedes es jueza.', en: 'And this is the jury: me... and Mercedes. Mercedes is a judge.', pic: '⚖️' },
  { w: 'mercedes', es: 'Sí, soy jueza... ¡de verdad! Ja, ja. Tengo setenta años y vivo en la calle de al lado.', en: 'Yes, I\'m a judge... for real! Ha ha. I\'m seventy and I live in the next street.' },
  { w: 'mercedes', es: 'Todas las noches doy un paseo por el barrio. Me encantan los gatos de Lavapiés.', en: 'Every night I go for a walk around the neighbourhood. I love the cats of Lavapiés.', pic: '🌙🐈' },
  { w: 'n', es: 'Mercedes mira los tejados un momento. Parece un poco preocupada.', en: 'Mercedes looks at the rooftops for a moment. She seems a bit worried.', pic: '🏘️' },
  { w: 'elena', es: 'Las normas: id a pie o en bici, no se puede coger el metro, no corráis por la calle y la Gymkhana comienza a las diez.', en: 'The rules: go on foot or by bike, you can\'t take the metro, don\'t run in the road and the Gymkhana starts at ten.', rate: 1.7, pic: '📋💨' },
  { w: 'h', es: 'Perdona, Elena, no entiendo. ¿Puedes hablar más despacio, por favor?', en: 'Sorry, Elena, I don\'t understand. Can you speak more slowly, please?' },
  { w: 'elena', es: '¡Uy, perdona! Siempre hablo muy rápido. Repito: las normas son muy fáciles. Escuchad bien.', en: 'Oops, sorry! I always speak very fast. I\'ll say it again: the rules are very easy. Listen carefully.', pic: '📋' },
  { w: 'elena', es: 'Id a pie o en bici. No se puede coger el metro ni el autobús.', en: 'Go on foot or by bike. You can\'t take the metro or the bus.', pic: '🚶🚲' },
  { w: 'elena', es: 'No corráis entre los coches y no toquéis a los perros de los vecinos, ¿vale?', en: 'Don\'t run between the cars and don\'t touch the neighbours\' dogs, OK?', pic: '🚗🐕' },
  { w: 'elena', es: 'En cada prueba hay un sello. Mirad vuestro pasaporte de la Gymkhana.', en: 'At every challenge there\'s a stamp. Look at your Gymkhana passport.', pic: '🛂' },
  { run: 'pasaporte9' },
  { w: 'h', es: '¿Puedes repetir, por favor? ¿Cuántos sellos hay?', en: 'Can you repeat that, please? How many stamps are there?' },
  { w: 'elena', es: 'Quince: uno en cada prueba. Mercedes corrige las fichas y pone los sellos. Y durante la Gymkhana no se puede coger el metro, ¿eh?', en: 'Fifteen: one at each challenge. Mercedes checks the forms and puts the stamps on. And during the Gymkhana you can\'t take the metro, OK?' },
  { w: 'nico', es: 'Yo tengo el mapa de la Gymkhana. ¡Las pruebas van por todo el barrio!', en: 'I\'ve got the map of the Gymkhana. The challenges go all over the neighbourhood!', pic: '🗺️' },
  { stage: ['patio', ['lola', 'elena', 'h'], 'LA GRAN GYMKHANA DE LAVAPIÉS'] },
  { w: 'lola', es: 'Hola a todos. Soy Lola, bombera. Hoy estoy en la plaza con una ambulancia.', en: 'Hello, everybody. I\'m Lola, a firefighter. Today I\'m in the square with an ambulance.', pic: '🚒🚑' },
  { w: 'lola', es: 'Si alguien dice «¡Ayuda! Llamen al 112» o «Necesito una ambulancia», venid a la plaza, ¿vale?', en: 'If someone says "Help! Call 112" or "I need an ambulance", come to the square, OK?' },
  { w: 'lola', es: 'Y una cosa más: si hay fuego en un edificio, no cojáis el ascensor. ¡Bajad por la escalera!', en: 'And one more thing: if there\'s a fire in a building, don\'t take the lift. Go down the stairs!' },
  { w: 'elena', es: 'Gracias, Lola. ¡Hoy no va a haber fuego, solo mucha diversión!', en: 'Thanks, Lola. Today there won\'t be any fire, just lots of fun!' },
  { w: 'elena', es: 'Y lo más importante: ¡hablad en español y pasadlo bien!', en: 'And the most important thing: speak Spanish and have fun!', pic: '🇪🇸😄' },
];
// Prueba 1 · La inscripción: the registration card fills in while Elena asks (E1 personal questions)
const W9_INS = { k: 0 };
const W9_FICHA = {
  title: '🏆 Gymkhana · Ficha de inscripción',
  labels: ['Nombre', 'Apellido', 'Nacionalidad', 'Edad', 'Profesión', 'Idiomas', 'Domicilio', 'Equipo'],
  rows: h => { const k = W9_INS.k, g = h.g; return [['Nombre', k > 0 ? h.name : ''], ['Apellido', k > 1 ? h.surname : ''], ['Nacionalidad', k > 2 && h.nat != null ? NATS[h.nat][g] : ''],
    ['Edad', k > 3 ? h.age : ''], ['Profesión', k > 4 && h.job != null ? JOBS[h.job][g] : ''], ['Idiomas', k > 5 ? 'español, inglés…' : ''],
    ['Domicilio', k > 6 ? (h.addr || 'C/ de las Flores, 12') : ''], ['Equipo', k > 7 ? 'Los Gatos de Lavapiés 🐈' : '']]; },
};
const w9k = k => () => { W9_INS.k = k; };
SCRIPTS.w9p1 = [
  { stage: ['patio', ['elena', 'mercedes', 'h'], '📝 PRUEBA 1 · LA INSCRIPCIÓN'] },
  { w: 'elena', es: 'Prueba número uno: la inscripción. {name}, ven aquí, por favor. Te hago unas preguntas, ¿vale?', en: 'Challenge number one: registration. {name}, come here, please. I\'ll ask you a few questions, OK?', pic: '📝', do: () => { W9_INS.k = 0; Form.show(W9_FICHA); } },
  { w: 'elena', es: 'Hola. ¿Cómo te llamas?', en: 'Hello. What\'s your name?', ch: [
    { es: 'Hola, me llamo {name}. ¿Y tú?', en: 'Hello, my name\'s {name}. And you?', r: [{ w: 'elena', es: 'Ja, ja. ¡Yo soy Elena, tu profesora! Encantada otra vez.', en: 'Ha ha. I\'m Elena, your teacher! Nice to meet you again.', do: w9k(1) }] },
    { es: 'Me llamo Zeta.', en: 'My name\'s Zeta.', again: true, r: [{ w: 'elena', es: 'Ja, ja. ¡No! Zeta es tu gata. Otra vez: ¿cómo te llamas?', en: 'Ha ha. No! Zeta is your cat. Again: what\'s your name?' }] },
  ] },
  { w: 'elena', es: '¿Cómo te apellidas? ¿Cómo se escribe?', en: 'What\'s your surname? How do you spell it?', ch: [
    { es: 'Me apellido {surname}: {spellSurname}.', en: 'My surname is {surname}: {spellSurname}.', r: [{ w: 'elena', es: 'Muy bien, gracias.', en: 'Very good, thanks.', do: w9k(2) }] }] },
  { w: 'elena', es: '¿De dónde eres?', en: 'Where are you from?', ch: [
    { es: 'Soy {nat}, de {from}.', en: 'I\'m {natEn}, from {from}.', r: [{ w: 'elena', es: '¡Qué bien! En la Gymkhana hay gente de muchos países.', en: 'How nice! At the Gymkhana there are people from lots of countries.', do: w9k(3) }] }] },
  { w: 'elena', es: '¿Cuántos años tienes?', en: 'How old are you?', ch: [
    { es: 'Tengo {ageW} años.', en: 'I\'m {age}.', r: [{ w: 'elena', es: 'Perfecto.', en: 'Perfect.', do: w9k(4) }] }] },
  { w: 'elena', es: '¿A qué te dedicas?', en: 'What do you do?', ch: [
    { es: 'Soy {job}.', en: 'I\'m a {jobEn}.', r: [{ w: 'elena', es: 'Muy bien. ¡Y hoy eres corredor{|a}! Ja, ja.', en: 'Very good. And today you\'re a runner! Ha ha.', do: w9k(5) }] }] },
  { w: 'elena', es: '¿Qué lenguas hablas?', en: 'What languages do you speak?', ch: [
    { es: 'Hablo inglés y un poco de español.', en: 'I speak English and a bit of Spanish.', r: [{ w: 'elena', es: '¿Un poco? ¡Hablas muy bien!', en: 'A bit? You speak very well!', do: w9k(6) }] },
    { es: 'Hablo tres lenguas: mi lengua, inglés y español.', en: 'I speak three languages: my language, English and Spanish.', r: [{ w: 'elena', es: '¡Tres lenguas! ¡Qué bien!', en: 'Three languages! Great!', do: w9k(6) }] },
  ] },
  { w: 'elena', es: '¿Tienes correo electrónico?', en: 'Have you got an email address?', ch: [
    { es: 'Sí. Lo escribo yo en la ficha, ¿vale?', en: 'Yes. I\'ll write it on the form myself, OK?', r: [{ w: 'elena', es: 'Vale, perfecto.', en: 'OK, perfect.' }] }] },
  { w: 'elena', es: '¿Dónde vives?', en: 'Where do you live?', ch: [
    { es: 'Vivo en Lavapiés, en la calle de las Flores, con Irene.', en: 'I live in Lavapiés, on Calle de las Flores, with Irene.', r: [{ w: 'elena', es: '¡Ah, sí! Muy cerca de la escuela.', en: 'Oh, yes! Very near the school.', do: w9k(7) }] }] },
  { w: 'elena', es: 'Y la última pregunta: ¿cuál es tu equipo?', en: 'And the last question: which is your team?', ch: [
    { es: '«Los Gatos de Lavapiés». ¡Miau!', en: '"The Lavapiés Cats". Miaow!', r: [{ w: 'elena', es: '¡Ja, ja! Muy bien. Ya tienes la ficha completa.', en: 'Ha ha! Very good. Your form is complete now.', do: w9k(8) }] }] },
  { w: 'mercedes', es: 'Perfecto. ¡Aquí tienes el primer sello!', en: 'Perfect. Here\'s your first stamp!', do: () => Form.hide() },
  { run: 'sello1' },
];
// Prueba 2 · Primeros auxilios: Rocío's first-aid tent (Cuerpo) + the team's snack (¿A ti también?) (E2 gustar / doler)
const W9_CUERPO = {
  who: 'rocio', face: '⛑️', bg: 'patio',
  intro: '¿Dónde le duele a cada corredor? Escucha y toca el cuerpo.', introEn: 'Where does it hurt for each runner? Listen and tap the body.',
  wrong: 'No, eso es {x}.', wrongEn: 'No, that\'s {x}.', names: W5_CUERPO.names, namesEn: W5_CUERPO.namesEn,
  rounds: [
    { who: 'joy', view: 'face', say: 'Me duele la cabeza. ¡Hace mucho sol y no llevo gorra!', en: 'My head hurts. It\'s very sunny and I\'m not wearing a cap!', target: 'cabeza',
      yes: 'Eso es: le duele la cabeza. Bebe agua y ponte una gorra.', yesEn: 'That\'s it: her head hurts. Drink some water and put a cap on.' },
    { who: 'amadou', view: 'body', say: 'Me duelen los pies. ¡Mis zapatillas son nuevas!', en: 'My feet hurt. My trainers are new!', target: 'pie',
      yes: '¡Sí! Le duelen los pies.', yesEn: 'Yes! His feet hurt.' },
    { who: 'conchi', view: 'body', say: 'Me duele la rodilla. ¡Bailo demasiado! Ja, ja.', en: 'My knee hurts. I dance too much! Ha ha.', target: 'rodilla',
      yes: 'Muy bien: a Conchi le duele la rodilla.', yesEn: 'Very good: Conchi\'s knee hurts.' },
    { who: 'tom', view: 'body', say: '¡Ay! Me duele mucho la espalda. Llevo la mochila de Kate y la de Sophie.', en: 'Ow! My back really hurts. I\'m carrying Kate\'s rucksack and Sophie\'s.', target: 'espalda',
      yes: 'Eso es: la espalda. ¡Tom, cada uno lleva su mochila!', yesEn: 'That\'s it: his back. Tom, everyone carries their own rucksack!' },
    { who: 'larissa', view: 'body', say: 'A mi amiga y a mí nos duelen las piernas. ¡Corremos mucho!', en: 'My friend and I have sore legs. We\'re running a lot!', target: 'pierna',
      yes: '¡Sí! Les duelen las piernas.', yesEn: 'Yes! Their legs hurt.' },
    { who: 'nico', view: 'body', say: 'A mi abuelo le duele el estómago. ¡Come demasiados churros!', en: 'My grandad has a stomach ache. He eats too many churros!', target: 'estomago',
      yes: 'Ja, ja. Eso es: le duele el estómago. ¡Manolo, nada de churros!', yesEn: 'Ha ha. That\'s it: he has a stomach ache. Manolo, no churros!' },
  ],
  end: '¡Muy bien, {name}! Eres {un buen médico|una buena médica}.', endEn: 'Very good, {name}! You\'re a good doctor.',
};
const W9_GUSTOS = {
  who: 'martina', again: '¿Cómo? Escucha otra vez.', againEn: 'Sorry? Listen again.',
  end: '¡Tenemos muchas cosas en común! Somos un buen equipo.', endEn: 'We have lots in common! We\'re a good team.',
  endLow: '¡Eres muy original! Ja, ja. Pero somos un buen equipo.', endLowEn: 'You\'re very original! Ha ha. But we\'re a good team.',
  opts: W3_GUSTOS.opts,
  rounds: [
    { who: 'martina', pic: '🍫', pos: true, say: 'Me encanta el chocolate. ¡Mucho!', en: 'I love chocolate. Loads!',
      same: '¡Claro! El chocolate es lo mejor.', sameEn: 'Of course! Chocolate is the best.', diff: '¿No? ¡Más chocolate para mí! Ja, ja.', diffEn: 'No? More chocolate for me! Ha ha.' },
    { who: 'nico', pic: '🏃', pos: false, say: 'No me gusta nada correr.', en: 'I don\'t like running at all.',
      same: 'Ya. Hoy vamos a correr mucho... ¡Qué horror!', sameEn: 'I know. Today we\'re going to run a lot... How awful!', diff: '¿A ti sí? Entonces tú corres y yo hago las fotos.', diffEn: 'You do? Then you run and I take the photos.' },
    { who: 'irene', pic: '🥪', pos: true, say: 'Me gustan mucho los bocadillos de tortilla.', en: 'I really like tortilla sandwiches.',
      same: '¡Genial! {name} trae cuatro bocadillos para el equipo.', sameEn: 'Great! {name} is bringing four sandwiches for the team.', diff: '¿No? Bueno, también tengo fruta.', diffEn: 'No? Well, I\'ve got fruit too.' },
    { who: 'nico', pic: '🐕', pos: false, say: 'No me gustan los perros grandes.', en: 'I don\'t like big dogs.',
      same: 'Ya. Y hoy hay muchos perros en la Gymkhana...', sameEn: 'I know. And today there are lots of dogs at the Gymkhana...', diff: '¿A ti sí? ¡Pues hoy hay muchos! Ja, ja.', diffEn: 'You do? Well, there are lots today! Ha ha.' },
    { who: 'irene', pic: '🎶', pos: true, say: 'Me encanta la música de los años ochenta.', en: 'I love eighties music.',
      same: '¡Sí! Esta noche, música en la plaza.', sameEn: 'Yes! Tonight, music in the square.', diff: '¿No? ¡Qué pena! Ja, ja.', diffEn: 'No? What a shame! Ha ha.' },
  ],
};
SCRIPTS.w9e1b = [
  { stage: ['patio', ['rocio', 'h'], '⛑️ PRIMEROS AUXILIOS'] },
  { w: 'n', es: 'Prueba número dos: en la tienda de primeros auxilios, con Rocío.', en: 'Challenge number two: in the first-aid tent, with Rocío.', pic: '⛑️' },
  { w: 'rocio', es: '¡Hola, {name}! Hoy soy la médica de la Gymkhana. Muchos corredores tienen dolores. ¿Me ayudas?', en: 'Hi, {name}! Today I\'m the Gymkhana doctor. Lots of runners are aching. Will you help me?' },
  { w: 'h', es: '¡Claro! ¿Qué tengo que hacer?', en: 'Of course! What do I have to do?' },
  { w: 'rocio', es: 'Escucha a cada persona y toca dónde le duele. Pero primero, ¿a ti te duele algo?', en: 'Listen to each person and tap where it hurts. But first, does anything hurt for you?', ch: [
    { es: 'No, no me duele nada. ¡Estoy muy bien!', en: 'No, nothing hurts. I\'m very well!', r: [{ w: 'rocio', es: '¡Perfecto! Vamos.', en: 'Perfect! Let\'s go.' }] },
    { es: 'Me duele un poco la cabeza: tengo sueño.', en: 'My head hurts a bit: I\'m sleepy.', r: [{ w: 'rocio', es: 'Bebe agua. ¡Y esta noche, a dormir pronto!', en: 'Drink some water. And tonight, early to bed!' }] },
  ] },
  { stage: ['patio', ['rocio', 'chinedu', 'wei', 'h'], '⛑️ PRIMEROS AUXILIOS'] },
  { w: 'chinedu', es: 'Rocío, no me encuentro bien. Estoy mareado y tengo náuseas.', en: 'Rocío, I don\'t feel well. I\'m dizzy and I feel sick.', pic: '😵' },
  { w: 'rocio', es: '¿Tienes fiebre? ¿Te duele algo?', en: 'Have you got a temperature? Does anything hurt?' },
  { w: 'chinedu', es: 'Me duele la cabeza y tengo fiebre.', en: 'My head hurts and I\'ve got a temperature.', pic: '🤒' },
  { w: 'rocio', es: 'Estás mal, Chinedu. ¿Estás enfermo? ¿Tienes gripe?', en: 'You\'re not well, Chinedu. Are you ill? Have you got flu?' },
  { w: 'chinedu', es: 'No sé. Y tengo dolor de estómago desde ayer.', en: 'I don\'t know. And I\'ve had a stomach ache since yesterday.' },
  { w: 'rocio', es: 'Tienes que ir al médico, ¿vale? Y hay que beber mucha agua. ¿Cuánta agua bebes al día?', en: 'You have to go to the doctor, OK? And you need to drink lots of water. How much water do you drink a day?', pic: '💧' },
  { w: 'chinedu', es: 'Poca. Bebo poca agua y mucho café. Aquí tiene mi tarjeta sanitaria.', en: 'Not much. I drink little water and lots of coffee. Here\'s my health card.', pic: '💳' },
  { w: 'rocio', es: 'Ja, ja. No hace falta: esto no es el hospital. Pero el lunes, ¡al médico!', en: 'Ha ha. No need: this isn\'t the hospital. But on Monday, to the doctor!' },
  { w: 'wei', es: 'Rocío, yo estoy resfriada y tengo tos. ¿Tiene algo para la tos?', en: 'Rocío, I\'ve got a cold and a cough. Have you got anything for a cough?', pic: '🤧' },
  { w: 'rocio', es: 'Sí, toma este jarabe.', en: 'Yes, take this syrup.', pic: '🧴' },
  { w: 'wei', es: '¿Cuándo lo tengo que tomar?', en: 'When do I have to take it?' },
  { w: 'rocio', es: 'Cada ocho horas. Y hoy no corras mucho, ¿eh?', en: 'Every eight hours. And don\'t run too much today, OK?' },
  { stage: ['patio', ['rocio', 'h'], '⛑️ PRIMEROS AUXILIOS'] },
  { run: 'cuerpo9' },
  { w: 'rocio', es: 'Y vosotros, Martina y Nico, ¿os duelen los pies?', en: 'And you two, Martina and Nico, do your feet hurt?' },
  { w: 'martina', es: '¡No! Somos jóvenes. ¡Ja, ja!', en: 'No! We\'re young. Ha ha!' },
  { stage: ['patio', ['martina', 'nico', 'irene', 'h'], 'DESCANSO · 10:00'] },
  { w: 'martina', es: 'Segunda parte de la prueba: ¿qué nos gusta? Escucha y contesta.', en: 'Second part of the challenge: what do we like? Listen and answer.', pic: '🍫🥪' },
  { run: 'gustos9' },
  { w: 'martina', es: '¿Te gusta la Gymkhana, {name}?', en: 'Do you like the Gymkhana, {name}?' },
  { w: 'h', es: 'Sí, me encanta.', en: 'Yes, I love it.', tu: 1 },
  { w: 'nico', es: 'A mí no mucho. Me encantan los juegos, pero no me gusta nada correr. Y no me gusta mucho madrugar.', en: 'Not so much for me. I love games, but I don\'t like running at all. And I don\'t really like getting up early.' },
  { w: 'irene', es: 'Yo quiero ir al cine esta noche, pero prefiero dormir: ¡hoy voy a estar muy cansada!', en: 'I want to go to the cinema tonight, but I\'d rather sleep: today I\'m going to be very tired!' },
  { w: 'martina', es: '¿Qué dices, Nico? ¿Estás cansado ya?', en: 'What are you saying, Nico? Are you tired already?' },
  { w: 'nico', es: 'Digo que tengo sueño. ¡Es sábado! Los chicos de mi clase dicen que los sábados son para dormir.', en: 'I\'m saying I\'m sleepy. It\'s Saturday! The boys in my class say Saturdays are for sleeping.' },
  { w: 'elena', es: '¡Prueba dos, hecha! Aquí tienes el sello.', en: 'Challenge two, done! Here\'s the stamp.' },
  { run: 'sello2' },
  { w: 'n', es: 'Los Gatos de Lavapiés tienen dos sellos. ¡Ahora, a correr por el barrio!', en: 'The Lavapiés Cats have two stamps. Now, off to run around the neighbourhood!', pic: '🏃🏃‍♀️' },
];

// ---------------- Episode 2 · ¡A correr por Lavapiés! (platform) → Muebles Yolanda → the plaza ----------------
SCRIPTS.w9martina = [
  { w: 'martina', es: '¡Corre, {name}! La prueba tres es en la tienda de muebles de Yolanda. ¡Está al final de la calle!', en: 'Run, {name}! Challenge three is at Yolanda\'s furniture shop. It\'s at the end of the street!', pic: '🏃‍♀️🛋️' },
];
SCRIPTS.w9manolo = [
  { w: 'manolo', es: '¡Adiós, chicos! Raúl me deja su bici. ¡Soy más rápido que todos! Ja, ja.', en: 'Bye, kids! Raúl is lending me his bike. I\'m faster than everyone! Ha ha.', pic: '🚲💨' },
];
SCRIPTS.w9kate = [
  { w: 'kate', es: '¡Hola, {name}! Nosotros tenemos solo un sello. ¡Tom siempre se pierde!', en: 'Hi, {name}! We\'ve only got one stamp. Tom always gets lost!', pic: '🗺️' },
];
SCRIPTS.w9bilal = [
  { w: 'bilal', es: '¡Mira, {name}! Hoy vengo en bici: la Gymkhana es más divertida que la clase. ¡Pero no se lo digas a Elena!', en: 'Look, {name}! Today I\'ve come by bike: the Gymkhana is more fun than class. But don\'t tell Elena!', pic: '🚲😄' },
];
SCRIPTS.w9conchi = [
  { w: 'conchi', es: '¿Dónde está Manolo? ¡Está en la bici de Raúl! ¡Y nosotros, a pie!', en: 'Where\'s Manolo? He\'s on Raúl\'s bike! And we\'re on foot!', pic: '😠🚲' },
];
SCRIPTS.w9omar = [
  { w: 'omar', es: '¡Ánimo! Ahora me voy a dormir, pero primero: ¿queréis pan? Es gratis para los equipos.', en: 'Come on! I\'m off to sleep now, but first: do you want some bread? It\'s free for the teams.', pic: '🥖' },
];
SCRIPTS.w9yolanda = [
  { w: 'yolanda', es: '¡Hola, {name}! ¡Por aquí! La prueba tres es en mi tienda. Entra, entra.', en: 'Hi, {name}! Over here! Challenge three is in my shop. Come in, come in.', pic: '🛋️' },
];
LEVELS.w9correr = {
  title: '¡A correr por Lavapiés!', time: 'day', width: 308, exit: 300, exitLabel: '🛋️ Muebles Yolanda', exitNeeds: 'w9yolanda',
  exitMsg: 'Habla con Yolanda, en la puerta de su tienda.',
  intro: [{ w: 'n', es: 'Son las diez y cuarto. ¡Las calles de Lavapiés están llenas de corredores!', en: 'It\'s quarter past ten. The streets of Lavapiés are full of runners!' },
    { w: 'n', es: 'Corre hasta la tienda de muebles de Yolanda. Cuidado con las palomas y con los agujeros de las obras.', en: 'Run to Yolanda\'s furniture shop. Watch out for the pigeons and the holes from the road works.' },
    { w: 'n', es: 'Mira las banderas: en cada bandera hay un sello de ánimo.', en: 'Look at the flags: at each flag there\'s a stamp of encouragement.' }],
  signs: [[4, '🏁 Salida: la escuela de Elena'],
    [18, '📅 Este año en el barrio: Carnaval en febrero, San Isidro en mayo'],
    [32, '➡️ Prueba 3: Muebles Yolanda · 1 km'],
    [46, '🏀 Polideportivo: baloncesto, tenis, natación y ciclismo'],
    [60, '🚫 Gymkhana: no se puede coger el metro'],
    [74, '🎭 Teatro del barrio: esta noche, a las nueve'],
    [88, '🚲 Se alquilan bicis: 2 € la hora'],
    [102, '🏊 Piscina municipal: abierta de junio a septiembre'],
    [116, '🕥 Son las diez y media'],
    [130, '💊 Farmacia: abierta de 9 a 21 h'],
    [144, '🎉 El 15 de mayo es día de fiesta en Madrid'],
    [158, '⛲ La plaza de Lavapiés'],
    [172, '🌞 Fiestas de La Paloma: en agosto · Rebajas: en enero y en julio'],
    [186, '🚧 Obras: id por la otra acera'],
    [200, '🥖 Panadería: hay pan recién hecho'],
    [214, '📚 Curso de español: de octubre a junio · Castañas en la plaza: en noviembre'],
    [228, '🏆 ¡Ánimo, equipos! Ya queda poco'],
    [242, '🎄 Mercado de Navidad: en diciembre'],
    [256, '🌸 Hoy es el primer sábado de la primavera'],
    [270, '☀️ En verano hace mucho calor; en otoño llueve'],
    [284, '🛋️ Muebles Yolanda ➜']],
  buildings: [[6, 8, 6, 'ESCUELA', '#2e86c1'], [60, 7, 5, 'METRO', '#c0392b'], [112, 8, 6, 'FARMACIA', '#1e8449'], [156, 10, 5, 'PLAZA', '#a04000'],
    [196, 7, 6, 'PANADERÍA', '#b9770e'], [276, 12, 6, 'MUEBLES YOLANDA', '#7d3c98']],
  npcs: [[10, 'martina', 'w9martina'], [34, 'vecino', 'w9amb0'], [58, 'manolo', 'w9manolo'], [82, 'kate', 'w9kate'], [106, 'vecina', 'w9amb1'],
    [130, 'bilal', 'w9bilal'], [154, 'paseante', 'w9amb2'], [178, 'conchi', 'w9conchi'], [206, 'vecina2', 'w9amb3'], [236, 'omar', 'w9omar'], [292, 'yolanda', 'w9yolanda']],
  q: [[24, 10, 'coin'], [25, 10, 'correr'], [68, 10, 'el metro'], [69, 10, 'coin'], [118, 10, 'la farmacia'], [119, 10, 'coin'],
    [198, 9, 'la panadería'], [199, 9, 'coin'], [250, 10, 'la primavera'], [251, 10, 'coin']],
  stickers: [[40, 12, 'la bicicleta (la bici)'], [90, 12, 'rápido / rápida'], [140, 4, 'la calle'], [186, 12, 'lento / lenta'], [214, 12, 'el reloj'], [268, 12, 'los churros']],
  plats: [[138, 8, 5, 'p'], [142, 5, 4, 'p'], [226, 10, 3, 'p']],
  coins: [[50, 12, 3], [139, 7, 3], [210, 12, 3], [272, 12, 3]],
  gaps: [[44, 2], [94, 2], [166, 3], [222, 2], [262, 2]],
  enemies: [76, 120, 180, 230],
  banderas: [30, 100, 170, 240],
  runners: [[48, 'kate'], [116, 'chinedu'], [196, 'sophie']],
  zeta: [],
};

// Pruebas 3–4 · La cocina / El dormitorio: Yolanda's show rooms (Amuebla) (E3–E4 hay / está)
const W9_COCINA = [{ name: 'La cocina', view: 'wall', who: 'yolanda',
  intro: 'Esta es la cocina de mi tienda. Ahora no hay nada: solo hay una ventana y una puerta. Escucha y pon cada cosa en su sitio.', introEn: 'This is my shop\'s kitchen. Right now there\'s nothing: there\'s only a window and a door. Listen and put each thing in its place.',
  end: '¡Qué cocina tan bonita! En esta cocina hay de todo.', endEn: 'What a lovely kitchen! This kitchen has everything.',
  fixed: [{ id: 'ventana', pic: '🪟', name: 'la ventana', x: 50, y: 24, size: 3 }, { id: 'puerta', pic: '🚪', name: 'la puerta', x: 93, y: 52, size: 3.4 }],
  steps: [
    { item: { id: 'nevera', shape: 'fridge', name: 'la nevera', en: 'the fridge' }, say: 'La nevera está a la izquierda, al lado de la pared.', en: 'The fridge is on the left, next to the wall.', spots: [[9, 60], [78, 60]], ok: 0 },
    { item: { id: 'horno', shape: 'stove', name: 'el horno', en: 'the oven' }, say: 'El horno está debajo de la ventana.', en: 'The oven is under the window.', spots: [[50, 76], [26, 76], [74, 76]], ok: 0 },
    { item: { id: 'lavadora', shape: 'washer', name: 'la lavadora', en: 'the washing machine' }, say: 'La lavadora está entre el horno y la puerta.', en: 'The washing machine is between the oven and the door.', spots: [[72, 78], [28, 78], [50, 40]], ok: 0 },
    { item: { id: 'microondas', shape: 'micro', name: 'el microondas', en: 'the microwave' }, say: 'El microondas está encima de la nevera.', en: 'The microwave is on top of the fridge.', spots: [[9, 30], [72, 58], [50, 92]], ok: 0, z: 4 },
    { item: { id: 'mesa', shape: 'table', name: 'la mesa', en: 'the table' }, say: 'Hay una mesa pequeña en el centro de la cocina, delante del horno.', en: 'There\'s a small table in the middle of the kitchen, in front of the oven.', spots: [[42, 92], [86, 26], [16, 92]], ok: 0, z: 5 },
    { item: { id: 'sillas', pic: '🪑🪑', name: 'las sillas', en: 'the chairs', size: 1.6 }, say: 'Hay dos sillas a la derecha de la mesa.', en: 'There are two chairs to the right of the table.', spots: [[58, 92], [26, 92], [86, 40]], ok: 0, z: 5 },
    { item: { id: 'frutero', pic: '🍎🍌', name: 'la fruta', en: 'the fruit', size: 1.3 }, say: 'Y la fruta está encima de la mesa.', en: 'And the fruit is on the table.', spots: [[42, 88], [9, 18], [72, 66]], ok: 0, z: 6 },
  ] }];
const W9_DORMITORIO = [{ name: 'El dormitorio', view: 'wall', who: 'yolanda',
  intro: 'Y ahora, el dormitorio. ¡Mira: aquí hay una ventana grande, pero no hay cama!', introEn: 'And now, the bedroom. Look: there\'s a big window here, but there\'s no bed!',
  end: '¡Perfecto! Es un dormitorio muy luminoso. ¡Y la cama es muy cómoda!', endEn: 'Perfect! It\'s a very bright bedroom. And the bed is very comfortable!',
  fixed: [{ id: 'ventana', pic: '🪟', name: 'la ventana', x: 70, y: 24, size: 3 }, { id: 'puerta', pic: '🚪', name: 'la puerta', x: 7, y: 52, size: 3.4 }],
  steps: [
    { item: { id: 'cama', pic: '🛏️', name: 'la cama', en: 'the bed', size: 4 }, say: 'La cama está debajo de la ventana.', en: 'The bed is under the window.', spots: [[70, 74], [30, 74]], ok: 0 },
    { item: { id: 'armario', shape: 'wardrobe', name: 'el armario', en: 'the wardrobe' }, say: 'El armario está a la derecha de la puerta, lejos de la ventana.', en: 'The wardrobe is to the right of the door, far from the window.', spots: [[22, 58], [92, 58]], ok: 0 },
    { item: { id: 'mesilla', shape: 'nightstand', name: 'la mesilla', en: 'the bedside table' }, say: 'La mesilla está a la derecha de la cama.', en: 'The bedside table is to the right of the bed.', spots: [[90, 79], [50, 79], [38, 40]], ok: 0 },
    { item: { id: 'lampara', pic: '💡', name: 'la lámpara', en: 'the lamp', size: 1.6 }, say: 'La lámpara está encima de la mesilla.', en: 'The lamp is on the bedside table.', spots: [[90, 71], [50, 71], [22, 30]], ok: 0, z: 4 },
    { item: { id: 'comoda', shape: 'dresser', name: 'la cómoda', en: 'the chest of drawers' }, say: 'Hay una cómoda entre el armario y la cama.', en: 'There\'s a chest of drawers between the wardrobe and the bed.', spots: [[42, 78], [92, 40], [12, 90]], ok: 0 },
    { item: { id: 'espejo', pic: '🪞', name: 'el espejo', en: 'the mirror', size: 1.6 }, say: 'El espejo está encima de la cómoda.', en: 'The mirror is above the chest of drawers.', spots: [[42, 56], [70, 50], [12, 26]], ok: 0, z: 4 },
    { item: { id: 'alfombra', shape: 'rug', name: 'la alfombra', en: 'the rug' }, say: 'Hay una alfombra delante de la cama, en el suelo.', en: 'There\'s a rug in front of the bed, on the floor.', spots: [[70, 94], [30, 40], [92, 26]], ok: 0, z: 1 },
    { item: { id: 'cojines', pic: '🟥🟦', name: 'los cojines', en: 'the cushions', size: 1.1 }, say: 'Y hay dos cojines encima de la cama.', en: 'And there are two cushions on the bed.', spots: [[64, 68], [42, 92], [22, 72]], ok: 0, z: 5 },
  ] }];
SCRIPTS.w9e2b = [
  { stage: ['shop', ['yolanda', 'h'], '🛋️ MUEBLES YOLANDA'] },
  { w: 'yolanda', es: '¡Bienvenidos a Muebles Yolanda! Mirad: en mi tienda hay una cocina y un dormitorio de exposición.', en: 'Welcome to Yolanda\'s Furniture! Look: in my shop there\'s a show kitchen and a show bedroom.' },
  { w: 'yolanda', es: 'Pero están vacíos. Prueba tres: ¡la cocina!', en: 'But they\'re empty. Challenge three: the kitchen!', pic: '🍳' },
  { run: 'cocina9' },
  { run: 'sello3' },
  { stage: ['shop', ['yolanda', 'irene', 'h'], '🛋️ MUEBLES YOLANDA'] },
  { w: 'irene', es: '¡Qué cocina tan bonita! Es más grande que nuestra cocina.', en: 'What a lovely kitchen! It\'s bigger than our kitchen.' },
  { w: 'h', es: 'Uf, ¡me estoy muriendo de calor! Tengo calor. ¿Puedo abrir la ventana?', en: 'Phew, it\'s so hot! I\'m hot. Can I open the window?' },
  { w: 'yolanda', es: '¡Claro! Ábrela. Y después, ¿puedes ayudarme con esta mesa?', en: 'Of course! Open it. And afterwards, can you help me with this table?' },
  { stage: ['shop', ['kate', 'sophie', 'tom', 'h'], '🛋️ MUEBLES YOLANDA'] },
  { w: 'kate', es: '¡Hola! Nosotros también estamos en la prueba tres. Tom y yo buscamos un piso de dos habitaciones cerca del metro.', en: 'Hi! We\'re at challenge three too. Tom and I are looking for a two-bedroom flat near the metro.', pic: '🏠🚇' },
  { w: 'sophie', es: 'Y yo ya tengo piso. El uno de abril voy a vivir enfrente del mercado.', en: 'And I\'ve already got a flat. On the first of April I\'m going to live opposite the market.' },
  { w: 'h', es: '¿Cuánto es el alquiler?', en: 'How much is the rent?' },
  { w: 'sophie', es: 'Seiscientos euros al mes.', en: 'Six hundred euros a month.', pic: '💶' },
  { w: 'h', es: '¿Los gastos están incluidos?', en: 'Are bills included?' },
  { w: 'sophie', es: 'Sí, los gastos están incluidos.', en: 'Yes, bills are included.' },
  { w: 'h', es: '¿Hay ascensor?', en: 'Is there a lift?' },
  { w: 'sophie', es: 'Sí, hay ascensor... ¡y funciona! Ja, ja.', en: 'Yes, there\'s a lift... and it works! Ha ha.' },
  { w: 'h', es: '¿Y el piso está amueblado?', en: 'And is the flat furnished?' },
  { w: 'sophie', es: 'Sí. No es muy grande, pero es muy luminoso.', en: 'Yes. It isn\'t very big, but it\'s very bright.', pic: '☀️🏠' },
  { w: 'kate', es: 'Sophie es muy optimista: ¡para ella todo es perfecto!', en: 'Sophie is very optimistic: for her, everything is perfect!' },
  { w: 'tom', es: 'Kate, ¿podemos ir en autobús a la prueba cinco? Estoy muy cansado.', en: 'Kate, can we go by bus to challenge five? I\'m really tired.', pic: '🚌' },
  { w: 'kate', es: '¡No, Tom! No se puede. Mañana vas al centro en autobús. Hoy, a pie.', en: 'No, Tom! It\'s not allowed. Tomorrow you can go into the centre by bus. Today, on foot.' },
  { w: 'tom', es: 'Vale, vale. ¡Pero Kate es más rápida que yo! Y en abril voy a Toronto en avión. ¡Mi hermano vuela a Madrid en mayo!', en: 'OK, OK. But Kate is faster than me! And in April I\'m going to Toronto by plane. My brother flies to Madrid in May!', pic: '✈️' },
  { w: 'yolanda', es: '¿Podéis cerrar la puerta, por favor? Hace viento. Las camas para gatos están detrás de la puerta.', en: 'Can you close the door, please? It\'s windy. The cat beds are behind the door.' },
  { stage: ['shop', ['yolanda', 'irene', 'h'], '🛋️ MUEBLES YOLANDA'] },
  { w: 'yolanda', es: 'Prueba cuatro: el dormitorio. ¿Dónde está la cama? ¿Y dónde están los cojines?', en: 'Challenge four: the bedroom. Where\'s the bed? And where are the cushions?', pic: '🛏️' },
  { run: 'dormitorio9' },
  { run: 'sello4' },
  { w: 'yolanda', es: '¡Muy bien! Por cierto, {name}: ¿tienes una cama para Zeta? Aquí hay camas para gatos: doce euros.', en: 'Very good! By the way, {name}: have you got a bed for Zeta? There are cat beds here: twelve euros.', pic: '🧺🐈' },
  { w: 'h', es: 'Zeta prefiere dormir en los jerséis de Irene. ¡Ja, ja!', en: 'Zeta prefers sleeping in Irene\'s jumpers. Ha ha!' },
  { stage: ['plazalav', ['hugo', 'h'], '⛲ LA PLAZA DE LAVAPIÉS'] },
  { w: 'n', es: 'Las once y cuarto. En la plaza de Lavapiés, Hugo toca la guitarra al lado de la fuente.', en: 'Quarter past eleven. In the Plaza de Lavapiés, Hugo is playing the guitar next to the fountain.', pic: '🎸⛲' },
  { w: 'hugo', es: '¡Hola! Yo soy la prueba cinco. Ja, ja. ¿Vosotros vivís en el barrio? ¿Y habláis inglés?', en: 'Hi! I\'m challenge five. Ha ha. Do you all live in the neighbourhood? And do you speak English?' },
  { w: 'h', es: 'Sí, vivimos aquí, en la calle de las Flores.', en: 'Yes, we live here, on Calle de las Flores.' },
  { w: 'hugo', es: 'Pues escucha a los vecinos de la plaza: ¿lo dice una persona o un grupo?', en: 'Then listen to the neighbours in the square: does one person say it, or a group?', pic: '👂' },
  { run: 'quien9' },
  { run: 'sello5' },
  { w: 'hugo', es: '¡Cinco sellos! Os toco una canción. Pero rápido: ¡Los Marchosos tienen seis!', en: 'Five stamps! I\'ll play you a song. But quick: The Party Animals have six!', pic: '🎶' },
];
// Prueba 5 · ¿Quién lo dice? (Escena with groups, as in W4) (E5 regular present)
const W9_M1 = W4_MAN({ hair: '#5d4037', top: { t: 'camisa', c: '#2980b9' } }), W9_W1 = W4_WOM({ hair: '#111', len: 'short', top: { t: 'jersey', c: '#16a085' } });
const W9_GRUPO = [W4_MAN({ hair: '#e8c66a', top: { t: 'camiseta', c: '#d35400' } }), W4_WOM({ hair: '#e8c66a', top: { t: 'camiseta', c: '#d35400' } }), W4_WOM({ hair: '#8b5a2b', len: 'short', top: { t: 'camiseta', c: '#d35400' } })];
const W9_QUIEN = {
  who: 'hugo', bg: 'plazalav', scene: 'plazalav', face: '🎸',
  intro: 'Escucha a la gente de la plaza. ¿Quién lo dice: una persona o un grupo?', introEn: 'Listen to the people in the square. Who says it: one person or a group?',
  wrong: 'No, no es eso. Escucha otra vez.', wrongEn: 'No, that\'s not it. Listen again.',
  rounds: [
    { say: '«Hablamos inglés y francés... ¡y un poco de español!».', en: '"We speak English and French... and a bit of Spanish!"', yes: '¡Sí! Ellos hablan tres lenguas: son Los Canadienses.', yesEn: 'Yes! They speak three languages: they\'re The Canadians.',
      things: w4q(W9_M1, W9_GRUPO, '🗣️', '🎸', 'grupoA') },
    { say: '«Como en el bar de la plaza todos los días».', en: '"I eat in the bar on the square every day."', yes: 'Eso es: él come en el bar todos los días.', yesEn: 'That\'s it: he eats in the bar every day.',
      things: w4q(W9_M1, W9_GRUPO, '📚', '🍽️', 'unoB') },
    { say: '«Vivimos en el número diez, al lado de la fuente».', en: '"We live at number ten, next to the fountain."', yes: 'Muy bien: ellos viven en el número diez.', yesEn: 'Very good: they live at number ten.',
      things: w4q(W9_W1, W9_GRUPO, '🏠', '🚲', 'grupoA') },
    { say: '«Trabajo en la farmacia y hablo con mucha gente».', en: '"I work in the pharmacy and I talk to lots of people."', yes: '¡Sí! Ella trabaja en la farmacia y habla con todo el barrio: es Nuria.', yesEn: 'Yes! She works in the pharmacy and talks to the whole neighbourhood: it\'s Nuria.',
      things: w4q(W9_W1, W9_GRUPO, '💊', '⚽', 'unoA') },
    { say: '«Los domingos comemos paella en casa de los abuelos».', en: '"On Sundays we eat paella at our grandparents\' house."', yes: 'Eso es: ellos comen paella los domingos.', yesEn: 'That\'s it: they eat paella on Sundays.',
      things: w4q(W9_M1, W9_GRUPO, '📺', '🥘', 'grupoB') },
    { say: '«Vivo sola, en un piso pequeño. ¡Y escribo libros!».', en: '"I live on my own, in a small flat. And I write books!"', yes: '¡Muy bien! Ella vive sola y escribe libros.', yesEn: 'Very good! She lives alone and writes books.',
      things: w4q(W9_W1, W9_GRUPO, '📖', '🎶', 'unoA') },
  ],
  end: '¡Muy bien! Una persona o un grupo: ¡ya lo sabes todo!', endEn: 'Very good! One person or a group: now you know it all!',
};

// ---------------- Episode 3 · Fotos, cine y contenedores (pruebas 6, 7, 8) ----------------
// Prueba 6 · Dos familias: Amparo's family and Kate's family (Escena with people) (E6 describe and compare)
const W9_KATE = {
  kate: { g: 'f', h: 'tall', hair: '#e8c66a', len: 'long', skin: SKIN[0], top: { t: 'camiseta', c: '#d35400' } },
  mike: { g: 'm', h: 'short', b: 'fat', hair: '#c0392b', beard: '#c0392b', hat: 'cap', hatC: '#2980b9', skin: SKIN[0], top: { t: 'camiseta', c: '#2c3e50' } },
  madre: { g: 'f', age: 'old', hair: '#eeeeee', len: 'long', glasses: true, skin: SKIN[0], top: { t: 'jersey', c: '#16a085' } },
  padre: { g: 'm', age: 'old', b: 'slim', hair: '#cccccc', len: 'bald', skin: SKIN[0], top: { t: 'camisa', c: '#7f8c8d' } },
  emily: { g: 'f', h: 'short', hair: '#e8c66a', curly: true, skin: SKIN[0], top: { t: 'vestido', c: '#e84393' } },
};
const w9Foto = (fam, ids) => ids.map((id, i) => ({ id, p: fam[id], x: 12 + i * (76 / (ids.length - 1)), y: 52 }));
const W9_FAM_A = w9Foto(W3_FAMILY, ['amparo', 'manolo', 'rocio', 'andres', 'nico', 'martina']);
const W9_FAM_B = w9Foto(W9_KATE, ['madre', 'padre', 'kate', 'mike', 'emily']);
const W9_FAMILIAS = {
  who: 'ana', bg: 'plazalav', scene: 'plazalav', face: '📸',
  intro: 'Prueba seis: dos familias. Aquí tengo dos fotos. Escucha la descripción y toca a la persona.', introEn: 'Challenge six: two families. I\'ve got two photos here. Listen to the description and tap the person.',
  wrong: 'No, esa persona no. Mira bien.', wrongEn: 'No, not that person. Look carefully.',
  rounds: [
    { say: 'Primero, la familia de Amparo. Busca al padre de Martina: es alto y rubio y tiene barba.', en: 'First, Amparo\'s family. Find Martina\'s father: he\'s tall and blond and has a beard.', target: 'andres', things: W9_FAM_A,
      yes: '¡Eso es! Es Andrés, el padre de Martina.', yesEn: 'That\'s it! It\'s Andrés, Martina\'s father.' },
    { say: 'Ahora busca a la abuela de Nico. Es bajita, un poco gordita y tiene el pelo blanco y rizado.', en: 'Now find Nico\'s grandmother. She\'s short, a bit plump and has curly white hair.', target: 'amparo', things: W9_FAM_A,
      yes: '¡Sí! Amparo, la abuela.', yesEn: 'Yes! Amparo, the grandmother.' },
    { say: 'Esta es la familia de Kate, en Toronto. Su hermano Mike es pelirrojo, tiene barba y lleva una gorra azul.', en: 'This is Kate\'s family, in Toronto. Her brother Mike has red hair, a beard and a blue cap.', target: 'mike', things: W9_FAM_B,
      yes: 'Muy bien: es Mike. ¡Es muy simpático!', yesEn: 'Very good: it\'s Mike. He\'s really nice!' },
    { say: 'La madre de Kate es mayor. Tiene el pelo largo y blanco, y tiene los ojos azules. Lleva gafas.', en: 'Kate\'s mother is older. She has long white hair, and she has blue eyes. She wears glasses.', target: 'madre', things: W9_FAM_B,
      yes: '¡Eso es! La madre de Kate.', yesEn: 'That\'s it! Kate\'s mother.' },
    { say: 'Ahora, las dos familias. Mike es más bajo que Nico, pero es más gordito. ¿Quién es Mike?', en: 'Now, the two families. Mike is shorter than Nico, but he\'s chubbier. Which one is Mike?', target: 'mike',
      things: [{ id: 'nico', p: W3_FAMILY.nico, x: 30, y: 52 }, { id: 'mike', p: W9_KATE.mike, x: 70, y: 52 }],
      yes: 'Sí: Nico es más alto que Mike.', yesEn: 'Yes: Nico is taller than Mike.' },
    { say: 'El padre de Kate es tan mayor como Manolo, pero es más delgado y no lleva gafas. ¿Quién es?', en: 'Kate\'s father is as old as Manolo, but he\'s slimmer and doesn\'t wear glasses. Which one is he?', target: 'padre',
      things: [{ id: 'manolo', p: W3_FAMILY.manolo, x: 30, y: 52 }, { id: 'padre', p: W9_KATE.padre, x: 70, y: 52 }],
      yes: '¡Muy bien! Es el padre de Kate. Manolo es igual de mayor que él, pero más gordito. Ja, ja.', yesEn: 'Very good! It\'s Kate\'s father. Manolo is just as old as him, but chubbier. Ha ha.' },
  ],
  end: 'La familia de Amparo es más grande que la familia de Kate. ¡Pero las dos son muy simpáticas!', endEn: 'Amparo\'s family is bigger than Kate\'s family. But both are really nice!',
};
// Prueba 7 · En el cine: the usher's rules → ✅ / 🚫 (Escena) (E7 se puede / no se puede)
const W9_SINO = [{ id: 'si', pic: '✅', label: 'Sí, se puede.', x: 28, y: 62, size: 2.6 }, { id: 'no', pic: '🚫', label: 'No se puede.', x: 72, y: 62, size: 2.6 }];
const W9_CINE = {
  who: 'acomodador', bg: 'cine', scene: 'cine', face: '🎬',
  intro: 'Bienvenidos al cine del barrio. Escuchad las normas de la sala y tocad: ¿se puede o no se puede?', introEn: 'Welcome to the neighbourhood cinema. Listen to the rules of the screen and tap: can you or can\'t you?',
  wrong: 'No, escucha bien.', wrongEn: 'No, listen carefully.',
  rounds: [
    { say: 'En la sala no se puede hablar por el móvil.', en: 'In the screen you can\'t talk on your mobile.', item: { pic: '📱' }, target: 'no',
      yes: 'Eso es: no se puede hablar por el móvil. ¡Y hay que apagarlo!', yesEn: 'That\'s it: you can\'t talk on your mobile. And you have to switch it off!' },
    { say: 'Se pueden comer palomitas. ¡Aquí son muy buenas!', en: 'You can eat popcorn. It\'s very good here!', item: { pic: '🍿' }, target: 'si',
      yes: '¡Sí! Se pueden comer palomitas.', yesEn: 'Yes! You can eat popcorn.' },
    { say: 'Aquí no se puede fumar. ¡Nunca!', en: 'You can\'t smoke here. Ever!', item: { pic: '🚬' }, target: 'no',
      yes: 'Muy bien: no se puede fumar.', yesEn: 'Very good: no smoking.' },
    { say: 'Se puede beber agua o un refresco.', en: 'You can drink water or a soft drink.', item: { pic: '🥤' }, target: 'si',
      yes: 'Eso es: se puede beber agua.', yesEn: 'That\'s it: you can drink water.' },
    { say: 'No se puede hacer una foto de la pantalla.', en: 'You can\'t take a photo of the screen.', item: { pic: '📸' }, target: 'no',
      yes: 'Sí: no se puede. ¡Las películas no son para fotos!', yesEn: 'Yes: you can\'t. Films aren\'t for photos!' },
    { say: 'Y los sábados se puede ver la película en inglés, con subtítulos en español.', en: 'And on Saturdays you can watch the film in English, with Spanish subtitles.', item: { pic: '🎞️🇬🇧' }, target: 'si',
      yes: '¡Sí! Se puede ver en versión original. ¡Perfecto para Kate y Tom!', yesEn: 'Yes! You can watch it in the original version. Perfect for Kate and Tom!' },
  ].map(R => Object.assign(R, { things: W9_SINO })),
  end: 'Muy bien. ¡Ya sabéis las normas del cine!', endEn: 'Very good. Now you know the cinema\'s rules!',
};
// Prueba 8 · Barrio limpio: Marta's advice for the environment → do it (Escena) (E8 imperative)
const W9_BINS = [{ id: 'amarillo', pic: '🟨', label: 'el amarillo · envases', bg: '#fcf3cf' }, { id: 'azul', pic: '🟦', label: 'el azul · papel', bg: '#d6eaf8' },
  { id: 'verde', pic: '🟩', label: 'el verde · vidrio', bg: '#d5f5e3' }, { id: 'marron', pic: '🟫', label: 'el marrón · orgánico', bg: '#f0e0d0' }]
  .map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 62, size: 2.4 }));
const W9_CASA = [{ id: 'luz', pic: '💡', label: 'la luz' }, { id: 'grifo', pic: '🚰', label: 'el grifo' }, { id: 'bici', pic: '🚲', label: 'la bici' }, { id: 'coche', pic: '🚗', label: 'el coche' }]
  .map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 58, size: 2.4 }));
const W9_LIMPIO = {
  who: 'marta', bg: 'plazalav', scene: 'contenedores', face: '♻️',
  intro: 'Prueba ocho: ¡un barrio limpio! Escucha mis consejos y haz lo que digo.', introEn: 'Challenge eight: a clean neighbourhood! Listen to my advice and do what I say.',
  wrong: 'No, ahí no. Escucha otra vez.', wrongEn: 'No, not there. Listen again.',
  rounds: [
    { say: '¡Tira la botella de plástico al contenedor amarillo!', en: 'Throw the plastic bottle into the yellow bin.', item: { pic: '🧴' }, target: 'amarillo', things: W9_BINS,
      yes: '¡Muy bien! El plástico, al amarillo.', yesEn: 'Very good! Plastic goes in the yellow one.' },
    { say: 'Ahora, pon el periódico en el contenedor azul, por favor.', en: 'Put the newspaper in the blue bin.', item: { pic: '📰' }, target: 'azul', things: W9_BINS,
      yes: 'Eso es: el papel, al azul.', yesEn: 'That\'s it: paper goes in the blue one.' },
    { say: 'Esta botella es de vidrio. No la tires al amarillo: tírala al verde.', en: 'This bottle is glass. Don\'t throw it in the yellow one: throw it in the green one.', item: { pic: '🍾' }, target: 'verde', things: W9_BINS,
      yes: '¡Sí! El vidrio, al verde.', yesEn: 'Yes! Glass goes in the green one.' },
    { say: '¡Echa la piel del plátano al contenedor marrón!', en: 'Put the banana skin in the brown bin.', item: { pic: '🍌' }, target: 'marron', things: W9_BINS,
      yes: 'Muy bien: lo orgánico, al marrón.', yesEn: 'Very good: organic waste goes in the brown one.' },
    { say: 'Y en casa: ¡apaga la luz! Es de día y hace sol.', en: 'And at home: switch off the light. It\'s daytime and it\'s sunny!', target: 'luz', things: W9_CASA,
      yes: 'Eso es. Apaga la luz cuando no la necesitas.', yesEn: 'That\'s it. Switch off the light when you don\'t need it.' },
    { say: '¡Cierra el grifo cuando te lavas los dientes!', en: 'Turn off the tap when you brush your teeth.', target: 'grifo', things: W9_CASA,
      yes: '¡Sí! El agua es muy importante.', yesEn: 'Yes! Water is very important.' },
    { say: 'No cojas el coche para ir al centro. Ve en bici o a pie.', en: 'Don\'t take the car to go into the centre. Go by bike or on foot.', target: 'bici', things: W9_CASA,
      yes: '¡Perfecto! La bici es mejor que el coche.', yesEn: 'Perfect! The bike is better than the car.' },
  ],
  end: '¡Gracias, {name}! Con vecinos como tú, Lavapiés está más limpio.', endEn: 'Thanks, {name}! With neighbours like you, Lavapiés is cleaner.',
};
SCRIPTS.w9e3 = [
  { stage: ['plazalav', ['ana', 'h'], '📸 ANA · FOTOS'] },
  { w: 'n', es: 'Son las doce menos veinticinco. Al lado de la fuente, Ana tiene una mesa con fotos.', en: 'It\'s twenty-five to twelve. Next to the fountain, Ana has a table with photos.', pic: '📸⛲' },
  { w: 'ana', es: '¡Hola, {name}! ¿Qué tal la Gymkhana? ¿Estás cansad{o|a}?', en: 'Hi, {name}! How\'s the Gymkhana going? Are you tired?', ch: [
    { es: 'Un poco, pero estoy muy content{o|a}.', en: 'A bit, but I\'m very happy.', r: [{ w: 'ana', es: '¡Qué bien! Ahora, una prueba tranquila.', en: 'Great! Now, a calm challenge.' }] },
    { es: 'No, ¡estoy muy bien! Me encanta correr.', en: 'No, I\'m very well! I love running.', r: [{ w: 'ana', es: '¡Muy bien! Pero ahora no hay que correr: hay que mirar.', en: 'Very good! But now you don\'t have to run: you have to look.' }] },
  ] },
  { w: 'ana', es: 'Mira: tengo una foto de la familia de Amparo, y Kate me deja una foto de su familia.', en: 'Look: I\'ve got a photo of Amparo\'s family, and Kate is lending me a photo of her family.', pic: '🖼️🖼️' },
  { run: 'familias9' },
  { run: 'sello6' },
  { stage: ['cine', ['acomodador', 'h'], '🎬 CINE DEL BARRIO'] },
  { w: 'n', es: 'La prueba siete es en el cine del barrio. Hay una película a las doce, pero los equipos no ven la película: ¡escuchan las normas!', en: 'Challenge seven is at the neighbourhood cinema. There\'s a film at twelve, but the teams don\'t watch the film: they listen to the rules!', pic: '🎬🍿' },
  { w: 'martina', es: '¿A qué hora abre el cine?', en: 'What time does the cinema open?' },
  { w: 'acomodador', es: 'Los sábados el cine abre de diez de la mañana a doce de la noche. Hay películas desde las doce del mediodía hasta las once de la noche.', en: 'On Saturdays the cinema is open from ten in the morning until midnight. There are films from twelve noon until eleven at night.', pic: '🕙🎬' },
  { w: 'martina', es: '¿Y por qué tenemos que escuchar las normas?', en: 'And why do we have to listen to the rules?' },
  { w: 'acomodador', es: 'Porque en el cine hay normas. ¡Como en la Gymkhana!', en: 'Because in the cinema there are rules. Like in the Gymkhana!' },
  { run: 'cine9' },
  { run: 'sello7' },
  { stage: ['plazalav', ['marta', 'h'], '♻️ BARRIO LIMPIO'] },
  { w: 'n', es: 'Al salir del cine, en la plaza hay cuatro contenedores de colores. Marta, la chica de la tienda de ropa, ayuda en la Gymkhana.', en: 'Coming out of the cinema, in the square there are four coloured bins. Marta, the girl from the clothes shop, is helping at the Gymkhana.', pic: '🟨🟦🟩🟫' },
  { w: 'marta', es: '¡Hola, {name}! ¿Te acuerdas de mí? Trabajo en la tienda de ropa, al lado de la juguetería.', en: 'Hi, {name}! Do you remember me? I work in the clothes shop, next to the toy shop.' },
  { w: 'h', es: '¡Claro que me acuerdo, Marta! Te conozco de la tienda. ¿Qué tal?', en: 'Of course I remember, Marta! I know you from the shop. How are you?' },
  { w: 'marta', es: 'Bien. Pero mira: después de la carrera, la plaza está muy sucia. ¡Hay basura por todas partes!', en: 'Fine. But look: after the race, the square is very dirty. There\'s rubbish everywhere!', pic: '🗑️😟' },
  { run: 'limpio9' },
  { run: 'sello8' },
  { stage: ['plazalav', ['nico', 'martina', 'h'], '⛲ LA PLAZA DE LAVAPIÉS'] },
  { w: 'nico', es: '¡Ocho sellos! Voy a hacer una foto para Instagram. ¡Di «patata»!', en: 'Eight stamps! I\'m going to take a photo for Instagram. Say "cheese"!', pic: '📱📸' },
  { w: 'martina', es: 'Tengo hambre. ¿Qué hora es?', en: 'I\'m hungry. What time is it?' },
  { w: 'nico', es: 'Son las doce menos cinco. ¡La próxima prueba es en el reloj de la plaza, a las doce! Y la final es esta tarde.', en: 'It\'s five to twelve. The next challenge is at the clock in the square, at twelve! And the final is this afternoon.', pic: '🕛' },
];

// ---------------- Episode 4 · Las doce en punto (pruebas 9, 10, 11) ----------------
// Prueba 9 · El reloj: clocks and door signs (Escena) (E9 the time)
// four clocks, the first one is right; shown in the order 2, 1, 4, 3 (so the right one is never first)
const w9Relojes = (...hm) => { const o = hm.map(([h, m], i) => ({ id: 'r' + i, clock: [h, m], y: 52, ok: i === 0 })); return [o[1], o[0], o[3], o[2]].map((t, i) => Object.assign(t, { x: 14 + i * 24 })); };
const W9_PUERTAS = [
  { id: 'farmacia', sign: ['💊 FARMACIA', 'de 9:30 a 14:00', 'y de 17:00 a 20:30'], x: 14, y: 50 },
  { id: 'panaderia', sign: ['🥖 PANADERÍA', 'de 7:00 a 14:00', 'cerrado los domingos'], x: 38, y: 50 },
  { id: 'bar', sign: ['☕ BAR LA PLAZA', 'de 12:00 a 24:00', 'todos los días'], x: 62, y: 50 },
  { id: 'museo', sign: ['🖼️ MUSEO', 'de 10:00 a 14:00', 'cerrado los lunes'], x: 86, y: 50 },
];
const W9_RELOJ = {
  who: 'mercedes', bg: 'plazalav', scene: 'plazalav', face: '🕛',
  intro: 'Prueba nueve: la hora. Escucha y toca el reloj correcto.', introEn: 'Challenge nine: the time. Listen and tap the right clock.',
  wrong: 'No, ese reloj no. Escucha otra vez.', wrongEn: 'No, not that clock. Listen again.',
  rounds: [
    { say: '¡Ya son las doce en punto! ¿Qué reloj es?', en: 'It\'s twelve o\'clock now! Which clock is it?', things: w9Relojes([12, 0], [6, 0], [12, 30], [11, 0]), yes: 'Eso es: las doce en punto.', yesEn: 'That\'s it: twelve o\'clock.' },
    { say: 'La final es a las siete menos cuarto de la tarde.', en: 'The final is at a quarter to seven in the evening.', things: w9Relojes([6, 45], [7, 15], [6, 15], [7, 45]), yes: '¡Sí! A las siete menos cuarto.', yesEn: 'Yes! At a quarter to seven.' },
    { say: 'Y la película empieza a las cuatro y veinticinco.', en: 'And the film starts at twenty-five past four.', things: w9Relojes([4, 25], [5, 20], [4, 35], [5, 25]), yes: 'Muy bien: las cuatro y veinticinco.', yesEn: 'Very good: twenty-five past four.' },
    { say: 'Mi gato vuelve a casa a las diez menos diez de la noche... normalmente. Ja, ja.', en: 'My cat comes home at ten to ten at night... normally. Ha ha.', things: w9Relojes([9, 50], [10, 10], [9, 10], [10, 50]), yes: 'Eso es: a las diez menos diez.', yesEn: 'That\'s it: at ten to ten.' },
    { say: 'Son las nueve de la mañana. ¿Qué está abierto?', en: 'It\'s nine in the morning. What\'s open?', target: 'panaderia', things: W9_PUERTAS,
      yes: 'Eso es: a las nueve solo está abierta la panadería. ¡Huele a pan!', yesEn: 'That\'s it: at nine only the bakery is open. It smells of bread!' },
    { say: 'Son las cuatro de la tarde. ¿Qué está abierto ahora?', en: 'It\'s four in the afternoon. What\'s open now?', target: 'bar', things: W9_PUERTAS,
      yes: '¡Sí! A las cuatro solo está abierto el bar.', yesEn: 'Yes! At four only the bar is open.' },
  ],
  end: '¡Muy bien! Sabes la hora mejor que yo. Ja, ja.', endEn: 'Very good! You know the time better than me. Ha ha.',
};
// Prueba 10 · El vídeo de anoche: Ana's collar camera (Secuencia) (E10 irregular present) — clue 1
const W9_VIDEO = {
  who: 'ana', face: '📹', bg: 'plazalav',
  intro: 'Este es el vídeo de anoche, de la cámara del collar de Zeta. Escucha: ¿qué hace Zeta por la noche?', introEn: 'This is last night\'s video, from the camera on Zeta\'s collar. Listen: what does Zeta do at night?',
  hint: '👂 Escucha y toca las fotos en orden. (Listen and tap the pictures in order.)',
  again: 'No, esa no. Escucha otra vez.', againEn: 'No, not that one. Listen again.',
  cards: [
    { id: 'despierta', pic: '🐈⏰', cap: '22:00', es: 'A las diez de la noche, Zeta se despierta.', en: 'At ten at night, Zeta wakes up.' },
    { id: 'sale', pic: '🪟🐈', cap: '22:05', es: 'Sale por la ventana de la cocina.', en: 'She goes out through the kitchen window.' },
    { id: 'sube', pic: '🏠⬆️', cap: '22:10', es: 'Sube al tejado y va hasta la azotea del quinto.', en: 'She climbs onto the roof and goes as far as the fifth-floor roof terrace.' },
    { id: 'entra', pic: '🚪🔒', cap: '22:15', es: 'Entra en el trastero por una ventanita, encima de la puerta.', en: 'She gets into the storeroom through a little window, above the door.' },
    { id: 'viene', pic: '🐈‍⬛🐟', cap: '23:00', es: 'Equis viene con un pescado y se lo da.', en: 'Equis comes with a fish and gives it to her.' },
    { id: 'duerme', pic: '😴', cap: '23:30', es: 'Zeta come y después duerme, duerme y duerme.', en: 'Zeta eats and then she sleeps and sleeps and sleeps.' },
    { id: 'vuelve', pic: '🏠🐈', cap: '6:00', es: 'A las seis de la mañana, vuelve a casa por la ventana.', en: 'At six in the morning, she comes back home through the window.' },
  ],
  end: '¡Qué noche! Zeta sale todas las noches... y siempre vuelve al trastero.', endEn: 'What a night! Zeta goes out every night... and she always goes back to the storeroom.',
};
SCRIPTS.w9e4 = [
  { stage: ['plazalav', ['mercedes', 'elena', 'h'], '🕛 EL RELOJ DE LA PLAZA'] },
  { w: 'n', es: '¡Dong, dong, dong! El reloj de la plaza da las doce.', en: 'Dong, dong, dong! The clock in the square strikes twelve.', pic: '🕛🔔' },
  { w: 'mercedes', es: 'Hola, equipo. Yo tengo la prueba nueve. ¿Sabéis leer la hora?', en: 'Hello, team. I\'ve got challenge nine. Can you read the time?' },
  { w: 'h', es: '¡Claro! ¿Qué hora es? ¡Son las doce en punto!', en: 'Of course! What time is it? It\'s twelve o\'clock!' },
  { run: 'reloj9' },
  { run: 'sello9' },
  { stage: ['plazalav', ['ana', 'h'], '📹 EL COLLAR DE ZETA'] },
  { w: 'ana', es: '{name}, la prueba diez es contar la historia de un vídeo. ¡Y yo tengo un vídeo perfecto!', en: '{name}, challenge ten is telling the story of a video. And I\'ve got a perfect video!', pic: '📹' },
  { w: 'ana', es: 'Desde ayer, Zeta lleva otra vez la cámara en el collar. ¡Mira el vídeo de anoche!', en: 'Since yesterday, Zeta has been wearing the camera on her collar again. Look at last night\'s video!', pic: '🐈📷' },
  { run: 'video9' },
  { w: 'h', es: '¡El trastero de Amparo! Zeta entra por la ventanita. ¿Y por qué Equis le trae comida?', en: 'Amparo\'s storeroom! Zeta gets in through the little window. And why does Equis bring her food?', pic: '🚪🐈‍⬛', clue: 'w9c1' },
  { run: 'sello10' },
  { w: 'n', es: 'Suena el móvil de {name}. Es Irene.', en: '{name}\'s mobile rings. It\'s Irene.', pic: '📱' },
  { w: 'irene', es: '¡{name}! Estoy en casa: ¡la ventana de la cocina está abierta y Zeta no está! Y en la caja de los jerséis... ¡no hay jerséis!', en: '{name}! I\'m at home: the kitchen window is open and Zeta isn\'t here! And in the jumper box... there are no jumpers!', pic: '🪟❌🐈' },
  { w: 'h', es: '¡Otra vez! ¿Dónde está? ¿Vamos a buscarla?', en: 'Again! Where is she? Shall we go and look for her?' },
  { w: 'irene', es: 'Sí, pero... Zeta siempre vuelve. Terminamos la Gymkhana y buscamos por el camino, ¿vale?', en: 'Yes, but... Zeta always comes back. Let\'s finish the Gymkhana and look on the way, OK?' },
  { stage: ['plazalav', ['mercedes', 'h'], '⛲ LA PLAZA DE LAVAPIÉS'] },
  { w: 'mercedes', es: '¿Una gata gris? Pues... un gato negro de la plaza tampoco viene a comer hoy. ¡Qué raro!', en: 'A grey cat? Well... a black cat from the square isn\'t coming to eat today either. How strange!', pic: '🐈‍⬛❓' },
  { stage: ['barra', ['pablo', 'irene', 'martina', 'nico', 'h'], 'BAR PABLO · TERRAZA'] },
  { w: 'n', es: 'Es la una y media. Hora de comer. Hoy Bar Pablo tiene una terraza en la plaza.', en: 'It\'s half past one. Lunchtime. Today Bar Pablo has a terrace in the square.', pic: '🍽️⛲' },
  { w: 'martina', es: '¡Me muero de hambre!', en: 'I\'m starving!' },
  { w: 'h', es: 'Hola, Pablo. Una mesa para cuatro, por favor.', en: 'Hi, Pablo. A table for four, please.', tu: 1 },
  { w: 'pablo', es: '¡Claro! Esta mesa, al lado de la fuente. ¿Qué coméis hoy?', en: 'Of course! This table, next to the fountain. What are you having today?' },
  { w: 'h', es: '¿Me traes la carta, por favor?', en: 'Can you bring me the menu, please?' },
  { w: 'pablo', es: 'Aquí tienes. Hoy hay menú Gymkhana: de primero, ensalada, sopa o tortilla; de segundo, pollo o pescado; y de postre, fruta o flan. ¡Diez euros!', en: 'Here you are. Today there\'s a Gymkhana menu: for starters, salad, soup or tortilla; for the main course, chicken or fish; and for dessert, fruit or flan. Ten euros!', pic: '📋' },
  { w: 'irene', es: '¿Qué lleva la ensalada de la casa?', en: 'What\'s in the house salad?' },
  { w: 'pablo', es: 'Lleva lechuga, tomate, cebolla y queso.', en: 'It has lettuce, tomato, onion and cheese.', pic: '🥗' },
  { w: 'martina', es: '¿Qué me recomiendas, Pablo?', en: 'What do you recommend, Pablo?' },
  { w: 'pablo', es: 'Te recomiendo la tortilla de {name}. ¡Es la mejor!', en: 'I recommend {name}\'s tortilla. It\'s the best!' },
  { w: 'martina', es: 'Pues elijo la tortilla. Nico, ¿tú qué comes?', en: 'Then I\'ll choose the tortilla. Nico, what are you having?' },
  { w: 'nico', es: 'Yo pido la ensalada y el pollo.', en: 'I\'ll order the salad and the chicken.' },
  { w: 'pablo', es: 'Muy bien. Nico pide pollo, Martina pide tortilla... ¿Y vosotros dos qué pedís?', en: 'Very good. Nico\'s having chicken, Martina\'s having tortilla... And what are you two having?' },
  { w: 'h', es: 'Nosotros pedimos sopa y pescado. ¿Y tú, Irene? ¿Qué pides de postre?', en: 'We\'ll have soup and fish. And you, Irene? What are you having for dessert?' },
  { w: 'irene', es: 'Flan, ¡claro!', en: 'Flan, of course!' },
  { w: 'pablo', es: 'Los Canadienses también piden tortilla. ¡Hoy todos quieren tortilla! ¿Y para beber?', en: 'The Canadians are ordering tortilla too. Today everyone wants tortilla! And to drink?' },
  { w: 'h', es: 'Para beber, agua, por favor.', en: 'To drink, water, please.' },
  { w: 'n', es: 'Pablo sirve los platos. Luego recoge las mesas y friega los vasos en la barra. ¡Qué rápido es!', en: 'Pablo serves the dishes. Then he clears the tables and washes the glasses at the counter. He\'s so fast!', pic: '🍽️💨' },
  { w: 'pablo', es: 'Llevo los platos a la mesa de Kate y vuelvo. Entre semana, los obreros almuerzan en mi bar a las once. ¡Hoy comen aquí los equipos!', en: 'I\'ll take the plates to Kate\'s table and come back. On weekdays the builders have their mid-morning snack in my bar at eleven. Today the teams are eating here!' },
  { w: 'irene', es: '¡Buen provecho, Kate!', en: 'Enjoy your meal, Kate!' },
  { w: 'kate', es: '¡Igualmente!', en: 'You too!' },
  { w: 'martina', es: 'Mmm. Me encanta la tortilla. ¿A ti también te encanta, Nico?', en: 'Mmm. I love tortilla. Do you love it too, Nico?' },
  { w: 'nico', es: 'Sí, me encanta, pero prefiero el pollo. A Martina le encanta todo, ¡come muchísimo!', en: 'Yes, I love it, but I prefer chicken. Martina loves everything, she eats loads!' },
  { w: 'irene', es: 'Nos encantan los bares de Lavapiés. Y a Kate y a Tom les encantan las terrazas. A Tom le gusta mucho la cerveza... ¡pero hoy, agua!', en: 'We love the bars of Lavapiés. And Kate and Tom love terraces. Tom really likes beer... but today, water!' },
  { w: 'nico', es: 'A mis amigos les gusta el fútbol, pero a mí no.', en: 'My friends like football, but I don\'t.' },
  { w: 'pablo', es: '¿Os gusta la comida? ¿Os encanta? ¡Ja, ja!', en: 'Do you like the food? Do you love it? Ha ha!' },
  { w: 'h', es: 'Todo muy bueno, gracias.', en: 'Everything was very good, thanks.' },
  { w: 'pablo', es: '¿Queréis café? {name}, ¿quieres café o prefieres té?', en: 'Do you want coffee? {name}, do you want coffee or would you rather have tea?' },
  { w: 'irene', es: 'Nosotros preferimos café. ¿Y vosotros, chicos? ¿Preferís un zumo?', en: 'We prefer coffee. And you, kids? Would you rather have a juice?' },
  { w: 'nico', es: 'Sí. Los jóvenes prefieren zumo. Ja, ja. Queremos dos zumos de naranja.', en: 'Yes. Young people prefer juice. Ha ha. We want two orange juices.' },
  { w: 'h', es: 'Perdona, ¿dónde están los servicios?', en: 'Excuse me, where are the toilets?' },
  { w: 'pablo', es: 'Al fondo, a la derecha.', en: 'At the back, on the right.' },
  { w: 'h', es: '¿Me traes la cuenta, por favor? ¿Puedo pagar con tarjeta?', en: 'Can you bring me the bill, please? Can I pay by card?' },
  { w: 'pablo', es: 'Claro. Cuatro menús: son cuarenta euros. Gracias, ¡y suerte en la Gymkhana!', en: 'Of course. That\'s forty euros. Thanks, and good luck in the Gymkhana!', pic: '💳' },
  { w: 'h', es: 'Gracias, Pablo.', en: 'Thanks, Pablo.' },
  { w: 'pablo', es: '¡De nada! ¡Hasta luego!', en: 'You\'re welcome! See you later!' },
  { stage: ['plazalav', ['jorge', 'h'], '📺 EN DIRECTO'] },
  { w: 'n', es: 'A las dos menos veinte llega Jorge con su cámara de la tele. ¡Prueba once!', en: 'At twenty to two Jorge arrives with his TV camera. Challenge eleven!', pic: '🎥' },
];
SCRIPTS.w9p11 = [
  { w: 'jorge', es: '¡Hola, España! Estamos en directo desde la Gran Gymkhana de Lavapiés.', en: 'Hello, Spain! We\'re live from the Great Lavapiés Gymkhana.', pic: '📺' },
  { w: 'jorge', es: 'Prueba once: preguntas sobre ti. {name}, ¿dónde vives?', en: 'Challenge eleven: questions about you. {name}, where do you live?', ch: [
    { es: 'Vivo en Lavapiés, en un piso compartido.', en: 'I live in Lavapiés, in a shared flat.', r: [{ w: 'jorge', es: '¡Lavapiés, el mejor barrio de Madrid!', en: 'Lavapiés, the best neighbourhood in Madrid!' }] },
    { es: 'Vivo en un piso pequeño, pero muy luminoso.', en: 'I live in a small flat, but it\'s very bright.', r: [{ w: 'jorge', es: '¡Qué bien!', en: 'How nice!' }] },
  ] },
  { w: 'jorge', es: '¿Cómo eres?', en: 'What are you like?', ch: [
    { es: 'Soy bastante tranquil{o|a} y muy trabajador{|a}.', en: 'I\'m quite calm and very hard-working.', r: [{ w: 'jorge', es: 'Tranquil{o|a}... ¡en una Gymkhana! Ja, ja.', en: 'Calm... in a Gymkhana! Ha ha.' }] },
    { es: 'Soy muy simpátic{o|a} y un poco hablador{|a}.', en: 'I\'m very friendly and a bit chatty.', r: [{ w: 'jorge', es: '¡Perfecto para la tele!', en: 'Perfect for TV!' }] },
  ] },
  { w: 'jorge', es: '¿Qué desayunas normalmente?', en: 'What do you normally have for breakfast?', ch: [
    { es: 'Normalmente desayuno café y pan con aceite.', en: 'I normally have coffee and bread with olive oil.', r: [{ w: 'jorge', es: '¡Muy español!', en: 'Very Spanish!' }] },
    { es: 'Casi siempre desayuno café con leche y tostadas.', en: 'I nearly always have white coffee and toast.', r: [{ w: 'jorge', es: '¡Como yo!', en: 'Like me!' }] },
  ] },
  { w: 'jorge', es: '¿Cuántos días a la semana estudias español?', en: 'How many days a week do you study Spanish?', ch: [
    { es: 'Estudio español cinco días a la semana.', en: 'I study Spanish five days a week.', r: [{ w: 'jorge', es: '¡Qué bien! Se nota.', en: 'Great! It shows.' }] },
    { es: 'Tres días a la semana, con Elena. Y a veces con el juego del móvil.', en: 'Three days a week, with Elena. And sometimes with the game on my phone.', r: [{ w: 'jorge', es: '¡Muy bien!', en: 'Very good!' }] },
  ] },
  { w: 'jorge', es: '¿A qué hora empiezas a trabajar?', en: 'What time do you start work?', ch: [
    { es: 'Empiezo a trabajar a las nueve y termino a las cinco.', en: 'I start work at nine and finish at five.', r: [{ w: 'jorge', es: 'Un horario normal.', en: 'A normal timetable.' }] },
    { es: 'Empiezo a las ocho. Después de trabajar, voy a clase.', en: 'I start at eight. After work, I go to class.', r: [{ w: 'jorge', es: '¡Qué trabajador{|a}!', en: 'How hard-working!' }] },
  ] },
  { w: 'jorge', es: '¿A qué hora te levantas los sábados?', en: 'What time do you get up on Saturdays?', ch: [
    { es: 'Normalmente me levanto a las nueve. ¡Pero hoy, a las siete!', en: 'I normally get up at nine. But today, at seven!', r: [{ w: 'jorge', es: '¡Qué madrugador{|a}!', en: 'What an early bird!' }] },
    { es: 'Los sábados nunca me levanto antes de las diez.', en: 'On Saturdays I never get up before ten.', r: [{ w: 'jorge', es: '¡Como yo! Ja, ja.', en: 'Like me! Ha ha.' }] },
  ] },
  { w: 'jorge', es: 'Después de tantas pruebas, ¿te duele algo?', en: 'After so many challenges, does anything hurt?', ch: [
    { es: 'Me duelen un poco los pies.', en: 'My feet hurt a bit.', tu: 1, r: [{ w: 'jorge', es: 'Normal. ¡Y todavía hay cuatro pruebas!', en: 'Of course. And there are still four challenges to go!' }] },
    { es: 'No, no me duele nada. ¡Estoy muy bien!', en: 'No, nothing hurts. I\'m very well!', r: [{ w: 'jorge', es: '¡Qué suerte!', en: 'Lucky you!' }] },
  ] },
  { w: 'jorge', es: '¿Qué estás haciendo ahora mismo?', en: 'What are you doing right now?', ch: [
    { es: 'Estoy hablando contigo en la tele. ¡Ja, ja!', en: 'I\'m talking to you on TV. Ha ha!', r: [{ w: 'jorge', es: '¡Es verdad! Ja, ja.', en: 'That\'s true! Ha ha.' }] },
    { es: 'Estoy comiendo un bocadillo de tortilla.', en: 'I\'m eating a tortilla sandwich.', r: [{ w: 'jorge', es: '¡Que aproveche!', en: 'Enjoy your meal!' }] },
  ] },
  { w: 'jorge', es: '¿Qué sueles hacer los fines de semana?', en: 'What do you usually do at weekends?', ch: [
    { es: 'Los fines de semana suelo hacer la compra.', en: 'At weekends I usually do the shopping.', r: [{ w: 'jorge', es: '¡En el mercado de San Fernando, seguro!', en: 'At the San Fernando market, I bet!' }] },
    { es: 'Suelo dar un paseo y leer revistas.', en: 'I usually go for a walk and read magazines.', r: [{ w: 'jorge', es: '¡Qué tranquilo!', en: 'How relaxing!' }] },
    { es: 'A menudo voy al teatro o al cine.', en: 'I often go to the theatre or the cinema.', r: [{ w: 'jorge', es: '¡Me encanta el teatro!', en: 'I love the theatre!' }] },
  ] },
  { w: 'jorge', es: '¿Haces deporte?', en: 'Do you do any sport?', ch: [
    { es: 'Sí, juego al baloncesto y al tenis una vez a la semana.', en: 'Yes, I play basketball and tennis once a week.', r: [{ w: 'jorge', es: '¡Qué deportista!', en: 'How sporty!' }] },
    { es: 'Me gustan la natación y el ciclismo, pero casi nunca tengo tiempo.', en: 'I like swimming and cycling, but I hardly ever have time.', r: [{ w: 'jorge', es: 'Normal: ¡el trabajo!', en: 'Of course: work!' }] },
    { es: 'No mucho. Soy un poco perezos{o|a}.', en: 'Not much. I\'m a bit lazy.', r: [{ w: 'jorge', es: 'Ja, ja. ¡Eres muy sincer{o|a}!', en: 'Ha ha. You\'re very honest!' }] },
  ] },
  { w: 'jorge', es: '¿Y las redes sociales? ¿Las usas mucho?', en: 'And social media? Do you use it a lot?', ch: [
    { es: 'Sí, y sigo a Ana y a Nico en Instagram.', en: 'Yes, and I follow Ana and Nico on Instagram.', r: [{ w: 'jorge', es: '¡Y a mí, espero! Ja, ja.', en: 'And me, I hope! Ha ha.' }] },
    { es: 'No mucho. Prefiero leer libros.', en: 'Not much. I prefer reading books.', r: [{ w: 'jorge', es: '¡Muy bien!', en: 'Very good!' }] },
  ] },
  { w: 'jorge', es: '¿Tienes planes para esta noche?', en: 'Have you got plans for tonight?', ch: [
    { es: 'Sí, voy a quedar con unos amigos.', en: 'Yes, I\'m going to meet up with some friends.', r: [{ w: 'jorge', es: '¡Qué bien!', en: 'Great!' }] },
    { es: 'Esta noche pienso dormir mucho. ¡Ja, ja!', en: 'Tonight I\'m planning to sleep a lot. Ha ha!', r: [{ w: 'jorge', es: '¡Normal!', en: 'Of course!' }] },
  ] },
  { w: 'jorge', es: '¿Y el año que viene?', en: 'And next year?', ch: [
    { es: 'El año que viene pienso viajar por España.', en: 'Next year I\'m planning to travel around Spain.', r: [{ w: 'jorge', es: '¡España es preciosa!', en: 'Spain is beautiful!' }] },
    { es: 'El próximo año voy a hablar español muy bien.', en: 'Next year I\'m going to speak Spanish really well.', r: [{ w: 'jorge', es: '¡Seguro que sí!', en: 'I\'m sure you will!' }] },
  ] },
  { w: 'jorge', es: '¿Qué te gusta hacer los fines de semana?', en: 'What do you like doing at weekends?', ch: [
    { es: 'Me gusta mucho pasear por el barrio y hacer fotos.', en: 'I really like walking around the neighbourhood and taking photos.', r: [{ w: 'jorge', es: '¡Como Ana!', en: 'Like Ana!' }] },
    { es: 'Me encanta ir al cine con mis amigos.', en: 'I love going to the cinema with my friends.', r: [{ w: 'jorge', es: '¡El cine del barrio es muy bonito!', en: 'The neighbourhood cinema is really lovely!' }] },
  ] },
  { w: 'jorge', es: 'Y la última: ¿qué vas a hacer mañana?', en: 'And the last one: what are you going to do tomorrow?', ch: [
    { es: 'Mañana voy a dormir todo el día.', en: 'Tomorrow I\'m going to sleep all day.', tu: 1, r: [{ w: 'jorge', es: '¡Buena idea!', en: 'Good idea!' }] },
    { es: 'Mañana voy a estudiar español con mi diario.', en: 'Tomorrow I\'m going to study Spanish with my diary.', r: [{ w: 'jorge', es: '¡Muy bien! ¡Hablas muy bien!', en: 'Very good! You speak very well!' }] },
  ] },
  { w: 'jorge', es: '¡Gracias! Y ahora, ¡la publicidad! Volvemos en cinco minutos.', en: 'Thank you! And now, the adverts! We\'ll be back in five minutes.', pic: '📺' },
  { run: 'sello11' },
];

// ---------------- Episode 5 · La tarde (pruebas 12, 13, 14) ----------------
// Prueba 12 · El telescopio from Amparo's roof terrace (Telescopio) (E12 estar + gerund) — clue 2
const W9_GENTE = [
  { id: 'conchi', x: 14, y: 66, act: '💃', doing: 'esa señora está bailando', doingEn: 'that lady is dancing',
    p: { g: 'f', age: 'old', hair: '#cfcfcf', curly: true, skin: SKIN[0], top: { t: 'vestido', c: '#c0392b' } } },
  { id: 'nina', x: 26, y: 74, act: '😂', doing: 'esa niña se está riendo', doingEn: 'that girl is laughing',
    p: { g: 'f', age: 'kid', hair: '#2b1d14', len: 'long', skin: SKIN[1], top: { t: 'camiseta', c: '#f1c40f' } } },
  { id: 'pablo', x: 72, y: 84, act: '☕', doing: 'Pablo está sirviendo cafés', doingEn: 'Pablo is serving coffees',
    p: { g: 'm', hair: '#2b1d14', skin: SKIN[0], top: { t: 'camisa', c: '#fdfefe' }, bottom: { t: 'pantalones', c: '#1c1c1c' } } },
  { id: 'obrero', x: 6, y: 52, act: '🔨', doing: 'ese señor está construyendo una casa nueva', doingEn: 'that man is building a new house',
    p: { g: 'm', b: 'fat', hair: '#5d4037', hat: 'cap', hatC: '#f39c12', skin: SKIN[1], top: { t: 'camiseta', c: '#e67e22' } } },
  { id: 'sergio', x: 86, y: 52, act: '🍩', doing: 'Sergio está friendo churros', doingEn: 'Sergio is frying churros',
    p: { g: 'm', hair: '#111111', skin: SKIN[0], top: { t: 'camisa', c: '#f5cba7' } } },
  { id: 'hugo', x: 40, y: 58, act: '🎸', doing: 'Hugo está tocando la guitarra', doingEn: 'Hugo is playing the guitar',
    p: { g: 'm', h: 'tall', b: 'slim', hair: '#5d4037', len: 'long', curly: true, skin: SKIN[0], top: { t: 'camisa', c: '#8e44ad' } } },
  { id: 'lectora', x: 54, y: 70, act: '📰', doing: 'esa señora está leyendo el periódico', doingEn: 'that lady is reading the newspaper',
    p: { g: 'f', age: 'old', hair: '#eeeeee', glasses: true, skin: SKIN[1], top: { t: 'jersey', c: '#2471a3' } } },
  { id: 'dormilon', x: 66, y: 62, act: '💤', doing: 'ese señor está durmiendo en una silla', doingEn: 'that man is sleeping on a chair',
    p: { g: 'm', age: 'old', b: 'fat', hair: '#bbbbbb', len: 'bald', skin: SKIN[2], top: { t: 'jersey', c: '#7f8c8d' } } },
  { id: 'kate', x: 78, y: 72, act: '☕', doing: 'Kate está pidiendo un café', doingEn: 'Kate is ordering a coffee', p: W9_KATE.kate },
  { id: 'ciclista', x: 90, y: 66, act: '🚲', doing: 'ese chico está montando en bicicleta', doingEn: 'that guy is riding a bike',
    p: { g: 'm', hair: '#111111', skin: SKIN[2], top: { t: 'camiseta', c: '#27ae60' } } },
  { id: 'equis', x: 98, y: 30, pic: '🐈‍⬛', act: '🐟', doing: 'ese gato negro está subiendo la escalera con un pescado', doingEn: 'that black cat is climbing the stairs with a fish' },
];
const W9_TELE = {
  who: 'nico', face: '🔭', bg: 'azotea',
  intro: 'Prueba doce: mira por el telescopio del abuelo. Yo te digo qué está haciendo la gente. ¡Búscala!', introEn: 'Challenge twelve: look through Grandad\'s telescope. I\'ll tell you what people are doing. Find them!',
  wrong: 'No, mira bien: {x}.', wrongEn: 'No, look carefully: {x}.',
  decor: [{ pic: '⛲', x: 30, y: 44, size: 2.8 }, { pic: '🌳', x: 46, y: 34, size: 3.2 }, { pic: '☕🪑', x: 80, y: 82, size: 1.6 }, { pic: '🏠', x: 98, y: 50, size: 3.4 },
    { pic: '🎪', x: 8, y: 30, size: 2.6 }, { pic: '🟨🟦🟩🟫', x: 60, y: 88, size: 1.2 }, { pic: '🏆', x: 20, y: 22, size: 2 }],
  people: W9_GENTE,
  rounds: [
    { say: 'Busca a Conchi: está bailando con sus botas rojas, al lado de la carpa.', en: 'Find Conchi: she\'s dancing in her red boots, next to the marquee.', target: 'conchi',
      yes: '¡Eso es! La tía Conchi siempre está bailando. Ja, ja.', yesEn: 'That\'s it! Aunt Conchi is always dancing. Ha ha.' },
    { say: 'Ahora busca a una niña con una camiseta amarilla. Se está riendo mucho.', en: 'Now look for a girl in a yellow T-shirt. She\'s laughing a lot.', target: 'nina',
      yes: 'Muy bien: se está riendo con su abuelo.', yesEn: 'Very good: she\'s laughing with her grandad.' },
    { say: 'En la terraza, Pablo está sirviendo cafés.', en: 'On the terrace, Pablo is serving coffees.', target: 'pablo',
      yes: 'Eso es. ¡Pablo siempre está trabajando!', yesEn: 'That\'s it. Pablo is always working!' },
    { say: 'Un señor con gorra trabaja en las obras: están construyendo una casa nueva.', en: 'A man in a cap is working on the road works: they\'re building a new house.', target: 'obrero',
      yes: '¡Sí! Trabaja también los sábados. ¡Pobre!', yesEn: 'Yes! He works on Saturdays too. Poor man!' },
    { say: 'Y Sergio está friendo churros. ¡Mmm!', en: 'And Sergio is frying churros. Mmm!', target: 'sergio',
      yes: 'Ja, ja. Sergio fríe churros para el premio.', yesEn: 'Ha ha. Sergio is frying churros for the prize.' },
    { say: 'Hugo está tocando la guitarra debajo del árbol.', en: 'Hugo is playing the guitar under the tree.', target: 'hugo',
      yes: '¡Sí! Está tocando una canción para los equipos.', yesEn: 'Yes! He\'s playing a song for the teams.' },
    { say: 'Una señora con gafas está leyendo el periódico.', en: 'A lady with glasses is reading the newspaper.', target: 'lectora',
      yes: 'Eso es. ¡Está leyendo la noticia de la Gymkhana!', yesEn: 'That\'s it. She\'s reading the news about the Gymkhana!' },
    { say: '¿Y ese señor? Está durmiendo en una silla, con la boca abierta.', en: 'And that man? He\'s sleeping on a chair, with his mouth open.', target: 'dormilon',
      yes: 'Ja, ja. ¡Sí, está durmiendo! Y seguro que sueña con churros.', yesEn: 'Ha ha. Yes, he\'s sleeping! And I bet he\'s dreaming of churros.' },
    { say: 'Kate está pidiendo un café en la terraza del bar.', en: 'Kate is ordering a coffee on the bar terrace.', target: 'kate',
      yes: '¡Muy bien! Los Canadienses están descansando.', yesEn: 'Very good! The Canadians are having a rest.' },
    { say: '¡Espera! Mira la puerta del número doce. Un gato negro está subiendo la escalera... ¡con un pescado!', en: 'Wait! Look at the door of number twelve. A black cat is climbing the stairs... with a fish!', target: 'equis',
      yes: '¡Es Equis! ¿Adónde va con ese pescado?', yesEn: 'It\'s Equis! Where is he going with that fish?' },
  ],
  end: 'Todo el barrio está aquí... ¡y un gato negro está entrando en el número doce!', endEn: 'The whole neighbourhood is here... and a black cat is going into number twelve!',
};
// Prueba 13 · ¿Uno o muchos? at Dani's stall (Escena) (E13 singular → plural)
const w9Cajas = (a, b) => [{ id: a[0] + '1', pic: a[1], x: 14 }, { id: a[0] + '3', pic: a[1].repeat(3), x: 38 }, { id: b[0] + '1', pic: b[1], x: 62 }, { id: b[0] + '3', pic: b[1].repeat(3), x: 86 }]
  .map(t => Object.assign(t, { y: 52, size: 2.2 }));
const W9_UNO = {
  who: 'dani', bg: 'mercado', scene: 'mercado', face: '📦',
  intro: 'Prueba trece: ¿uno o muchos? «El limón» es uno; «los limones» son muchos. ¡Escucha bien!', introEn: 'Challenge thirteen: one or many? "El limón" is one; "los limones" are many. Listen carefully!',
  wrong: 'No, mira bien. Escucha otra vez.', wrongEn: 'No, look carefully. Listen again.',
  rounds: [
    { say: 'Quiero la naranja grande, para Martina.', en: 'I want the big orange, for Martina.', target: 'n1', things: w9Cajas(['n', '🍊'], ['l', '🍋']), yes: 'Eso es: la naranja grande. Una naranja.', yesEn: 'That\'s it: the big orange. One orange.' },
    { say: 'Ahora, los limones amarillos, para la limonada de Pablo.', en: 'Now, the yellow lemons, for Pablo\'s lemonade.', target: 'l3', things: w9Cajas(['n', '🍊'], ['l', '🍋']), yes: '¡Sí! Los limones amarillos. ¡Muchos!', yesEn: 'Yes! The yellow lemons. Lots!' },
    { say: 'Dame el melón verde, por favor.', en: 'Give me the green melon, please.', target: 'm1', things: w9Cajas(['m', '🍈'], ['p', '🫑']), yes: 'Muy bien: el melón verde. Uno.', yesEn: 'Very good: the green melon. One.' },
    { say: 'Y los pimientos verdes, para la ensalada de Andrés.', en: 'And the green peppers, for Andrés\'s salad.', target: 'p3', things: w9Cajas(['m', '🍈'], ['p', '🫑']), yes: 'Eso es: los pimientos verdes.', yesEn: 'That\'s it: the green peppers.' },
    { say: 'Un señor quiere unas fresas rojas y muy dulces.', en: 'A man wants some red, very sweet strawberries.', target: 'f3', things: w9Cajas(['f', '🍓'], ['u', '🍇']), yes: '¡Sí! Unas fresas: muchas fresas rojas.', yesEn: 'Yes! Some strawberries: lots of red strawberries.' },
    { say: 'Y la última: un racimo de uvas. ¡Solo uno!', en: 'And the last one: a bunch of grapes. Just one!', target: 'u1', things: w9Cajas(['f', '🍓'], ['u', '🍇']), yes: 'Perfecto: un racimo de uvas.', yesEn: 'Perfect: one bunch of grapes.' },
  ],
  end: 'Un limón, dos limones. Una naranja, tres naranjas. ¡Los plurales son fáciles!', endEn: 'One lemon, two lemons. One orange, three oranges. Plurals are easy!',
};
// Prueba 14 · La entrevista al revés at Pablo's stand: hear the answer, tap the question (Escena) (E14)
const W9_PREGUNTAS = [
  { id: 'cuantas', label: '¿Cuántas pruebas hay?', x: 16, y: 26 }, { id: 'donde', label: '¿Dónde empieza la Gymkhana?', x: 50, y: 26 }, { id: 'quien', label: '¿Quién es la jueza?', x: 84, y: 26 },
  { id: 'porque', label: '¿Por qué vais a pie?', x: 16, y: 52 }, { id: 'hora', label: '¿A qué hora es la final?', x: 50, y: 52 }, { id: 'dedonde', label: '¿De dónde son Kate y Tom?', x: 84, y: 52 },
  { id: 'cuando', label: '¿Cuándo es la Gymkhana?', x: 33, y: 78 }, { id: 'cual', label: '¿Cuál es el premio?', x: 67, y: 78 },
].map(t => Object.assign(t, { pic: '❓', size: 1 }));
const W9_ALREVES = {
  who: 'pablo', bg: 'barra', scene: 'barra', face: '🎤',
  intro: 'Prueba catorce: yo digo la respuesta... ¡y tú tocas la pregunta!', introEn: 'Challenge fourteen: I say the answer... and you tap the question!',
  wrong: 'No, esa pregunta no.', wrongEn: 'No, not that question.',
  rounds: [
    { say: 'Quince.', en: 'Fifteen.', target: 'cuantas', yes: '¿Cuántas pruebas hay? ¡Quince!', yesEn: 'How many challenges are there? Fifteen!' },
    { say: 'En el patio de la escuela de Elena.', en: 'In the courtyard of Elena\'s school.', target: 'donde', yes: '¿Dónde empieza la Gymkhana? En la escuela.', yesEn: 'Where does the Gymkhana start? At the school.' },
    { say: 'Porque no se puede coger el metro.', en: 'Because you can\'t take the metro.', target: 'porque', yes: '¿Por qué vais a pie? Porque son las normas.', yesEn: 'Why are you going on foot? Because those are the rules.' },
    { say: 'Mercedes. ¡Y es jueza de verdad!', en: 'Mercedes. And she\'s a real judge!', target: 'quien', yes: '¿Quién es la jueza? Mercedes.', yesEn: 'Who is the judge? Mercedes.' },
    { say: 'A las siete menos cuarto, en la plaza.', en: 'At a quarter to seven, in the square.', target: 'hora', yes: '¿A qué hora es la final? A las siete menos cuarto.', yesEn: 'What time is the final? At a quarter to seven.' },
    { say: 'De Toronto, en Canadá.', en: 'From Toronto, in Canada.', target: 'dedonde', yes: '¿De dónde son Kate y Tom? De Canadá.', yesEn: 'Where are Kate and Tom from? From Canada.' },
    { say: 'Hoy, sábado, veintiuno de marzo.', en: 'Today, Saturday, the twenty-first of March.', target: 'cuando', yes: '¿Cuándo es la Gymkhana? ¡Hoy!', yesEn: 'When is the Gymkhana? Today!' },
    { say: 'Churros con chocolate para todo el equipo. ¡Ja, ja!', en: 'Churros with chocolate for the whole team. Ha ha!', target: 'cual', yes: '¿Cuál es el premio? ¡Churros!', yesEn: 'What\'s the prize? Churros!' },
  ].map(R => Object.assign(R, { things: W9_PREGUNTAS })),
  end: '¡Perfecto! Sabes hacer todas las preguntas.', endEn: 'Perfect! You know how to ask all the questions.',
};
SCRIPTS.w9e5 = [
  { stage: ['azotea', ['nico', 'amparo', 'h'], '🔭 LA AZOTEA · Nº 12'] },
  { w: 'n', es: 'Son las cuatro de la tarde. La prueba doce es en la azotea de Amparo, en el número doce.', en: 'It\'s four in the afternoon. Challenge twelve is on Amparo\'s roof terrace, at number twelve.', pic: '🔭🏠' },
  { w: 'amparo', es: 'Pasad, pasad. Yo estoy en otro equipo, pero mi azotea es de todos. Ja, ja. ¿Qué estáis buscando?', en: 'Come in, come in. I\'m on another team, but my roof terrace is for everyone. Ha ha. What are you looking for?' },
  { w: 'nico', es: 'Estamos haciendo la prueba doce. ¡Y estamos buscando a Zeta!', en: 'We\'re doing challenge twelve. And we\'re looking for Zeta!' },
  { w: 'amparo', es: 'Yo riego las plantas todas las mañanas y los domingos tiendo la ropa aquí. Pero hoy no veo a Zeta. ¡Ten cuidado con el telescopio, Nico!', en: 'I water the plants every morning and on Sundays I hang the washing here. But today I don\'t see Zeta. Be careful with the telescope, Nico!', pic: '🪴💧' },
  { w: 'h', es: 'Gracias, Amparo. ¿Todavía no tiene la llave del trastero?', en: 'Thanks, Amparo. You still haven\'t got the storeroom key?', pic: '🔑' },
  { w: 'amparo', es: 'No. ¡Qué rabia! Mis cosas están allí y no puedo entrar.', en: 'No. How annoying! My things are in there and I can\'t get in.', pic: '🚪🔒' },
  { run: 'tele9' },
  { w: 'n', es: 'Al lado de la puerta del trastero, todos oyen un ruido muy pequeño: «mi... mi... mi...».', en: 'Next to the storeroom door, everyone hears a very small noise: "mi... mi... mi..."', pic: '🚪👂', clue: 'w9c2' },
  { w: 'martina', es: '¿Qué es eso? ¿Un pájaro? Hay una ventanita encima de la puerta... ¡pero está muy alta!', en: 'What\'s that? A bird? There\'s a little window above the door... but it\'s very high!', pic: '🪟❓' },
  { w: 'amparo', es: 'Uy, esa ventanita está rota desde el invierno. ¡Vamos, chicos, la Gymkhana!', en: 'Oh, that little window has been broken since the winter. Come on, kids, the Gymkhana!' },
  { run: 'sello12' },
  { stage: ['mercado', ['dani', 'h'], '🍊 FRUTERÍA DANI'] },
  { w: 'n', es: 'Son las cinco y cuarto. En el mercado de San Fernando, Dani tiene la prueba trece.', en: 'It\'s quarter past five. In the San Fernando market, Dani has challenge thirteen.', pic: '🍊🍋' },
  { w: 'dani', es: '¡Hola, chicos! ¿Qué tal la Gymkhana? Hoy vendo mucho: ¡todos los equipos meriendan fruta!', en: 'Hi, guys! How\'s the Gymkhana? I\'m selling a lot today: all the teams are having fruit for a snack!' },
  { run: 'uno9' },
  { run: 'sello13' },
  { w: 'h', es: '¿Cuánto cuestan las fresas?', en: 'How much are the strawberries?', tu: 1 },
  { w: 'dani', es: 'Tres euros el kilo.', en: 'Three euros a kilo.', pic: '🍓' },
  { w: 'h', es: '¿Y cuánto vale la lechuga?', en: 'And how much is the lettuce?' },
  { w: 'dani', es: 'Un euro. ¿Qué te pongo?', en: 'One euro. What can I get you?' },
  { w: 'h', es: 'Quiero un kilo de manzanas y medio kilo de uvas.', en: 'I\'d like a kilo of apples and half a kilo of grapes.' },
  { w: 'dani', es: '¿Algo más?', en: 'Anything else?' },
  { w: 'h', es: 'No, nada más, gracias. ¿Cuánto es todo?', en: 'No, nothing else, thanks. How much is it all?' },
  { w: 'dani', es: 'Cuatro euros. ¡Las uvas, gratis para el equipo de Zeta! Ja, ja.', en: 'Four euros. The grapes are free for Zeta\'s team! Ha ha.', pic: '🍇' },
  { stage: ['barra', ['pablo', 'h'], 'BAR PABLO · EN LA CALLE'] },
  { w: 'n', es: 'Las seis. Hoy Bar Pablo sale a la calle: Pablo tiene una barra en la plaza.', en: 'Six o\'clock. Today Bar Pablo has come out into the street: Pablo has a bar counter in the square.', pic: '🍻⛲' },
  { w: 'pablo', es: '¡{name}! ¿Qué te pongo?', en: '{name}! What can I get you?' },
  { w: 'h', es: '¿Me pones un café con leche, por favor?', en: 'Can I have a white coffee, please?', tu: 1 },
  { w: 'pablo', es: 'Aquí tienes. ¡Y ahora, la prueba catorce!', en: 'Here you are. And now, challenge fourteen!', pic: '☕' },
  { run: 'alreves9' },
  { run: 'sello14' },
  { w: 'pablo', es: '¡Catorce sellos! Solo falta una prueba: la final, en la plaza.', en: 'Fourteen stamps! Only one challenge left: the final, in the square.', pic: '🏆' },
];

// ---------------- Episode 6 · La gran final (prueba 15) → the rooftops → the storeroom ----------------
SCRIPTS.w9e6 = [
  { stage: ['plazalav', ['elena', 'mercedes', 'h'], '🏆 LA GRAN FINAL'] },
  { w: 'n', es: 'Son las siete menos cuarto. En la plaza hay un escenario, música y mucha gente. ¡Es la gran final!', en: 'It\'s a quarter to seven. In the square there\'s a stage, music and lots of people. It\'s the grand final!', pic: '🎤🎶' },
  { w: 'jorge', es: 'Enciendo la cámara... ¡Estamos otra vez en directo! Primero, el tiempo. ¿Qué tiempo hace hoy en Madrid? Hace sol y hace buen tiempo: veinte grados. Está despejado.', en: 'I\'m switching on the camera... We\'re live again! First, the weather. What\'s the weather like in Madrid today? It\'s sunny and the weather\'s nice: twenty degrees. The sky is clear.', pic: '☀️' },
  { w: 'jorge', es: 'En el norte llueve y hace viento. En los Pirineos nieva y hace frío. En el oeste hay tormenta y graniza.', en: 'In the north it\'s raining and windy. In the Pyrenees it\'s snowing and cold. In the west there\'s a storm and it\'s hailing.', pic: '🌧️❄️⛈️' },
  { w: 'jorge', es: 'En el sur está nublado y en el este, en Valencia, está soleado. ¿Y mañana? Mañana va a llover en Madrid.', en: 'In the south it\'s cloudy and in the east, in Valencia, it\'s sunny. And tomorrow? Tomorrow it\'s going to rain in Madrid.', pic: '☁️☀️🌧️' },
  { w: 'jorge', es: 'Y ahora, los equipos. Los Canadienses, ¿de dónde venís?', en: 'And now, the teams. Canadians, where have you come from?', pic: '🎤' },
  { w: 'kate', es: 'Venimos del mercado. Tom juega con todos los perros de la calle... ¡y es muy lento! Los otros equipos van muy rápido; nosotros vamos despacio.', en: 'We\'ve come from the market. Tom plays with every dog in the street... and he\'s very slow! The other teams go really fast; we go slowly.' },
  { w: 'kate', es: 'Y Martina es muy sincera: ¡dice todo lo que piensa! ¿Qué está diciendo ahora?', en: 'And Martina is very honest: she says everything she thinks! What\'s she saying now?' },
  { w: 'jorge', es: '¿Y qué decís de la Gymkhana?', en: 'And what do you say about the Gymkhana?' },
  { w: 'tom', es: 'Decimos que es genial. Pero Kate dice que estoy cansado. ¡No es verdad! Soy menos rápido que ella, pero más fuerte. Ja, ja.', en: 'We say it\'s great. But Kate says I\'m tired. It\'s not true! I\'m less fast than her, but stronger. Ha ha.' },
  { w: 'jorge', es: '¿Vosotros hacéis deporte?', en: 'Do you do any sport?' },
  { w: 'kate', es: 'Yo juego al tenis. Tom no hace deporte... ¡por eso es lento! Los domingos Tom y yo vamos a la sierra. ¿Y tú, Martina? ¿Juegas al fútbol?', en: 'I play tennis. Tom doesn\'t do any sport... that\'s why he\'s slow! On Sundays Tom and I go to the mountains. And you, Martina? Do you play football?' },
  { w: 'martina', es: 'No, juego al baloncesto. Mis amigas y yo jugamos en el colegio. ¿Vosotros jugáis al tenis los domingos? Mis amigas juegan al fútbol. Y en verano me baño en la piscina. Mi prima Alba va al campo a caballo.', en: 'No, I play basketball. My friends and I play at school. Do you play tennis on Sundays? My friends play football. And in summer I swim in the pool. My cousin Alba goes to the countryside on horseback.' },
  { w: 'jorge', es: '¿Qué pensáis hacer en Semana Santa?', en: 'What are you planning to do at Easter?' },
  { w: 'kate', es: 'Pensamos visitar Sevilla. Tom piensa viajar en coche, pero yo pienso viajar en tren. ¡Es mejor!', en: 'We\'re planning to visit Seville. Tom is planning to travel by car, but I\'m planning to travel by train. It\'s better!' },
  { w: 'jorge', es: '¿Y tú, Sophie? ¿Qué piensas hacer en Navidad?', en: 'And you, Sophie? What are you planning to do at Christmas?' },
  { w: 'sophie', es: 'En Navidad pienso volver a Lyon. Y mis padres piensan venir a Madrid el próximo mes, en abril.', en: 'At Christmas I\'m planning to go back to Lyon. And my parents are planning to come to Madrid next month, in April.' },
  { w: 'jorge', es: 'Manolo, Amparo, siéntense aquí, por favor. ¿Qué tal la Gymkhana? ¿Están ustedes cansados?', en: 'Manolo and Amparo, sit here, please. How\'s the Gymkhana going? Are you tired?' },
  { w: 'manolo', es: '¿Cansado yo? ¡Nunca! Hoy camino tanto como Andrés. Bueno... ¡en bici! Ja, ja.', en: 'Me, tired? Never! Today I\'m walking as much as Andrés. Well... by bike! Ha ha.' },
  { w: 'amparo', es: '¡Manolo, calla! Eso no se puede decir en la tele. ¡No mientas!', en: 'Manolo, be quiet! You can\'t say that on TV. Don\'t lie!' },
  { w: 'jorge', es: '¿Y qué suelen hacer ustedes los sábados?', en: 'And what do you usually do on Saturdays?' },
  { w: 'amparo', es: 'Solemos hacer la compra en el mercado por la mañana. Manolo suele dormir la siesta... ¡pero hoy no! Yo no conduzco, y él tampoco: vamos a pie a todas partes.', en: 'We usually go to the market in the morning. Manolo usually has a nap... but not today! I don\'t drive, and neither does he: we go everywhere on foot.' },
  { w: 'manolo', es: 'Yo no conduzco... ¡pero monto en bici! Ja, ja.', en: 'I don\'t drive... but I ride a bike! Ha ha.' },
  { w: 'jorge', es: '¿Y tú, Conchi? ¿Qué sueles hacer?', en: 'And you, Conchi? What do you usually do?' },
  { w: 'conchi', es: '¡Bailar! Félix suele bailar conmigo. ¿Vosotros soléis bailar?', en: 'Dance! Félix usually dances with me. Do you lot usually dance?' },
  { w: 'jorge', es: 'Ja, ja. ¿Y qué vais a hacer después de la Gymkhana? ¿Y el fin de semana?', en: 'Ha ha. And what are you going to do after the Gymkhana? And at the weekend?' },
  { w: 'felix', es: 'Primero nos duchamos: ¡qué calor! Después, Conchi y yo vamos a bailar en la plaza. Y el quince de mayo es nuestra boda. ¡Estáis todos invitados!', en: 'First we\'ll have a shower: it\'s so hot! Then Conchi and I are going to dance in the square. And on the fifteenth of May it\'s our wedding. You\'re all invited!', pic: '💃🕺💍' },
  { w: 'jorge', es: '¿Os ducháis después, en el polideportivo? Los corredores se duchan allí, ¿no?', en: 'Are you showering afterwards, at the sports centre? The runners shower there, don\'t they?' },
  { w: 'amparo', es: 'Y Manolo se ducha en casa: ¡el polideportivo está muy lejos para él! Ja, ja.', en: 'And Manolo showers at home: the sports centre is too far for him! Ha ha.' },
  { w: 'jorge', es: 'Y Manolo va a descansar, ¿verdad? Los alumnos de Elena van a cantar en la fiesta: ¡ya se están vistiendo! Y Conchi ya se está poniendo las botas rojas para bailar. Mucha gente está viniendo a la plaza.', en: 'And Manolo is going to rest, isn\'t he? Elena\'s students are going to sing at the party: they\'re already getting dressed! And Conchi is already putting on her red boots to dance. Lots of people are coming to the square.' },
  { w: 'manolo', es: '¡Ay, que me caigo de la silla! Ja, ja. ¡Siempre llego tarde, pero hoy no!', en: 'Oh, I\'m falling off my chair! Ha ha. I always arrive late, but not today!' },
  { w: 'amparo', es: 'Es verdad: Manolo no llega nunca a tiempo. ¡Y miente un poco! Ja, ja.', en: 'It\'s true: Manolo never arrives on time. And he fibs a bit! Ha ha.' },
  { w: 'jorge', es: 'Esta noche, la fiesta. Pasado mañana, lunes, otra vez a trabajar. Y dentro de tres días, ¡el programa de la Gymkhana en la tele!', en: 'Tonight, the party. The day after tomorrow, Monday, back to work. And in three days, the Gymkhana programme on TV!', pic: '📺' },
];
SCRIPTS.w9p15 = [
  { w: 'elena', es: 'Y ahora, la prueba quince, la última: «Mi vida en España».', en: 'And now, challenge fifteen, the last one: "My life in Spain".', pic: '📔' },
  { w: 'mercedes', es: '{name}, lee tu diario en voz alta, despacio. Tiene que tener entre sesenta y setenta palabras.', en: '{name}, read your diary aloud, slowly. It has to have between sixty and seventy words.' },
  { w: 'h', es: '¡Uf! Estoy un poco nervios{o|a}... Pero vale. Empiezo.', en: 'Phew! I\'m a bit nervous... But OK. I\'ll start.' },
  { run: 'leer9' },
  { w: 'mercedes', es: '¡Muy bien, {name}! ¡Qué texto tan bonito! Hablas de tu casa, de tu familia, de tu día y de tus planes.', en: 'Very good, {name}! What a lovely text! You talk about your home, your family, your day and your plans.' },
  { w: 'elena', es: 'Aquí tienes el último sello. ¡Enhorabuena!', en: 'Here\'s the last stamp. Congratulations!' },
  { run: 'sello15' },
];
SCRIPTS.w9e6b = [
  { w: 'elena', es: 'Ahora el jurado cuenta los sellos. ¡Un momento, por favor!', en: 'Now the jury is counting the stamps. Just a moment, please!', pic: '⚖️' },
  { w: 'mercedes', es: 'Perdona, Elena. Tengo que irme un momento: un amigo no vuelve a casa desde ayer. Estoy preocupada.', en: 'Sorry, Elena. I have to go for a moment: a friend hasn\'t been home since yesterday. I\'m worried.', pic: '😟' },
  { w: 'h', es: '¿Un amigo?', en: 'A friend?' },
  { w: 'mercedes', es: 'Bueno... un amigo con cuatro patas. ¡Ja, ja!', en: 'Well... a friend with four legs. Ha ha!', pic: '🐾' },
  { w: 'martina', es: '¡Piensa, {name}! ¿Dónde está Zeta?', en: 'Think, {name}! Where\'s Zeta?' },
  { w: 'h', es: 'Mi gata tampoco está en casa. ¡Y creo que sé dónde está! ¡Por los tejados, rápido!', en: 'My cat isn\'t at home either. And I think I know where she is! Over the rooftops, quick!', pic: '🏘️🌙' },
  { w: 'irene', es: 'Está cayendo la noche. ¡Ve por los tejados! Yo voy por la escalera con Amparo. Todos están yendo a la azotea.', en: 'Night is falling. Go over the rooftops! I\'ll go up the stairs with Amparo. Everyone is heading to the roof terrace.' },
];
SCRIPTS.w9nico = [
  { w: 'nico', es: '¡{name}! Desde aquí se ve el gato negro. Está corriendo por los tejados hacia el número doce.', en: '{name}! You can see the black cat from here. He\'s running over the rooftops towards number twelve!', pic: '🐈‍⬛🏘️' },
];
SCRIPTS.w9irene = [
  { w: 'irene', es: 'Yo voy por la escalera con Amparo. ¡Nos vemos en la azotea!', en: 'I\'ll go up the stairs with Amparo. See you on the roof terrace!', pic: '🪜' },
];
SCRIPTS.w9ana = [
  { w: 'ana', es: '¡Mira la cámara del collar! Zeta está en el trastero. Está tumbada y no se mueve.', en: 'Look at the collar camera! Zeta is in the storeroom. She\'s lying down and not moving.', pic: '📹🐈' },
];
SCRIPTS.w9hugo = [
  { w: 'hugo', es: '¡Ánimo! Yo toco una canción para los gatos. Ja, ja.', en: 'Come on! I\'ll play a song for the cats. Ha ha.', pic: '🎸🐈' },
];
SCRIPTS.w9mercedes = [
  { w: 'mercedes', es: '¡{name}! Estoy aquí, en la azotea. Amparo está aquí conmigo. ¡Mira: el gato negro entra por la ventanita del trastero!', en: '{name}! I\'m here, on the roof terrace. Amparo is here with me. Look: the black cat is going in through the storeroom\'s little window!', pic: '🐈‍⬛🪟' },
];
LEVELS.w9tejados = {
  title: 'Los tejados de Lavapiés', time: 'night', width: 172, exit: 165, exitLabel: '🏠 La azotea del nº 12', exitNeeds: 'w9mercedes',
  exitMsg: 'Busca a Mercedes, en la azotea del número doce.',
  intro: [{ w: 'n', es: 'Son las ocho de la tarde. Ya es de noche. Los tejados de Lavapiés otra vez.', en: 'It\'s eight in the evening. It\'s dark now. The rooftops of Lavapiés again.' },
    { w: 'n', es: 'Estás siguiendo al gato negro: corre por los tejados hacia el número doce.', en: 'You\'re following the black cat: he\'s running over the rooftops towards number twelve.' },
    { w: 'n', es: 'Cuidado con los huecos entre las casas. ¡No te caigas!', en: 'Careful with the gaps between the houses. Don\'t fall!' }],
  signs: [[4, '🌙 Los tejados'], [22, '🕗 Son las ocho'], [44, '🕗 Son las ocho y cinco'], [66, '⚠️ ¡Cuidado: hay un hueco!'], [88, '🕗 Son las ocho y diez'],
    [108, '🕗 Son las ocho y cuarto'], [130, '🕣 Son las ocho y veinte'], [150, '🏠 Nº 12: la azotea ➜']],
  buildings: [[8, 7, 4, 'Nº 8', '#424949'], [30, 6, 3, 'TERRAZA', '#4a235a'], [52, 8, 4, 'Nº 10', '#34495e'], [76, 6, 3, 'ÁTICO', '#2e4053'],
    [100, 8, 4, 'Nº 14', '#784212'], [124, 7, 3, 'TERRAZA', '#283747'], [148, 12, 5, 'Nº 12', '#5b2c6f']],
  npcs: [[12, 'nico', 'w9nico'], [24, 'vecina', 'w9amb4'], [38, 'irene', 'w9irene'], [58, 'vecino', 'w9amb5'], [72, 'ana', 'w9ana'],
    [86, 'vecina2', 'w9amb6'], [112, 'hugo', 'w9hugo'], [140, 'paseante', 'w9amb7'], [160, 'mercedes', 'w9mercedes']],
  q: [[16, 10, 'coin'], [17, 10, 'el gato / la gata'], [44, 10, 'la ventana'], [45, 10, 'coin'], [104, 10, 'coin'], [105, 10, 'el pescado'], [118, 9, 'coin']],
  stickers: [[28, 12, 'la calle'], [56, 12, 'rápido / rápida'], [84, 3, 'el reloj'], [134, 12, 'correr']],
  plats: [[78, 11, 3, 'p'], [82, 8, 3, 'p'], [86, 5, 7, 'p'], [132, 11, 3, 'p']],
  steps: [[144, 3]],
  coins: [[20, 12, 3], [83, 4, 2], [90, 4, 2], [126, 12, 3]],
  gaps: [[20, 2], [64, 2], [94, 3], [134, 2]],
  enemies: [32, 60, 118],
  equis: [26, 70, 120],
  zeta: [],
};
// the end: ⭐ the boss «La llave del trastero» → the nest → Equis is Mercedes's cat → the kittens → Inés → the results → the box (Season 2)
SCRIPTS.w9end = [
  { stage: ['azotea', ['amparo', 'mercedes', 'martina', 'h'], 'LA AZOTEA · Nº 12 · 20:25'] },
  { w: 'n', es: 'Todos están en la azotea: Amparo, Mercedes, Irene, Martina, Nico y Héctor, el de la ferretería.', en: 'Everyone is on the roof terrace: Amparo, Mercedes, Irene, Martina, Nico and Héctor, from the hardware shop.', pic: '🏠👥' },
  { w: 'amparo', es: 'La puerta del trastero está cerrada y no tengo la llave. ¿Qué hacemos?', en: 'The storeroom door is locked and I haven\'t got the key. What do we do?', pic: '🚪🔒' },
  { w: 'martina', es: 'Tengo frío. ¡Y oigo un ruido! ¿Lo oyes?', en: 'I\'m cold. And I can hear a noise! Can you hear it?' },
  { w: 'h', es: 'Sí, lo oigo: «mi... mi...». No te preocupes, Martina. La ventanita está rota. ¡Vamos a mirar por la ventanita!', en: 'Yes, I can hear it: "mi... mi...". Don\'t worry, Martina. The little window is broken. Let\'s look through the little window!' },
  { w: 'amparo', es: '¡Ten cuidado, {name}! No te caigas.', en: 'Be careful, {name}! Don\'t fall.' },
  { run: 'boss9' },
  { stage: ['trastero', ['amparo', 'mercedes', 'h', 'z', 'equis', 'gatitos'], 'EL TRASTERO'] },
  { w: 'n', es: '{name} abre la puerta del trastero. Por la ventanita entra la luz de la farola. Dentro, en el suelo, hay un nido.', en: '{name} opens the storeroom door. The light of the street lamp comes in through the little window. Inside, on the floor, there\'s a nest.', pic: '🚪✨', clue: 'w9c3' },
  { w: 'n', es: 'En el nido están todas las cosas: el anuncio, la bufanda roja, el calcetín, la servilleta, los jerséis de Irene... y el llavero de Amparo.', en: 'In the nest are all the things: the advert, the red scarf, the sock, the napkin, Irene\'s jumpers... and Amparo\'s keyring.', pic: '📰🧣🧦🧻🧶🔑' },
  { w: 'n', es: 'Y encima de los jerséis, Zeta. Al lado de Zeta, el gato negro. ¡Y entre los dos, tres gatitos muy pequeños!', en: 'And on top of the jumpers, Zeta. Next to Zeta, the black cat. And between them, three tiny kittens!', pic: '🐈🐱🐱🐱🐈‍⬛' },
  { w: 'martina', es: '¡Gatitos! ¡Zeta tiene gatitos!', en: 'Kittens! Zeta has kittens!', pic: '🐱🐱🐱' },
  { w: 'mercedes', es: '¡Equis! ¿Qué haces aquí? ¡Es mi gato! Se llama Equis, como la letra X.', en: 'Equis! What are you doing here? He\'s my cat! He\'s called Equis, like the letter X.', pic: '🐈‍⬛❤️' },
  { w: 'mercedes', es: 'Recuerdo su primer día en casa: un gatito negro, muy pequeño... ¡como estos!', en: 'I remember his first day at home: a tiny little black kitten... like these ones!' },
  { w: 'mercedes', es: '¡Sal de ahí, Equis! ¡Sé bueno! Bueno... no, quédate con tu familia.', en: 'Come out of there, Equis! Be good! Well... no, stay with your family.' },
  { w: 'nico', es: 'Haz una foto, {name}. ¡No, mejor la hago yo! ¡Mil «me gusta», seguro!', en: 'Take a photo, {name}. No, I\'d better take it! A thousand likes, for sure!', pic: '📸' },
  { w: 'h', es: '¡Ahora lo entiendo todo! Zeta se lleva las cosas blandas para hacer un nido.', en: 'Now I understand everything! Zeta takes the soft things to make a nest.' },
  { w: 'amparo', es: '¿Y mi llave? ¡Ah, claro! Tiene un pompón de lana... ¡es blandito!', en: 'And my key? Oh, of course! It\'s got a woolly pompom... it\'s soft!', pic: '🔑🧶' },
  { w: 'mercedes', es: 'Y Equis le trae comida todas las noches: el pescado de Pepe, los calamares de Pablo...', en: 'And Equis brings her food every night: Pepe\'s fish, Pablo\'s squid...', pic: '🐟🦑' },
  { w: 'martina', es: 'Entonces... ¡Equis es el papá!', en: 'So... Equis is the dad!' },
  { stage: ['trastero', ['ines', 'irene', 'h', 'z', 'gatitos'], 'EL TRASTERO'] },
  { w: 'irene', es: 'Llamo a Inés por teléfono... ¡Ya viene!', en: 'I\'ll call Inés... She\'s on her way!', pic: '📞🩺' },
  { w: 'n', es: 'Diez minutos después, Inés llega corriendo.', en: 'Ten minutes later, Inés arrives running.' },
  { w: 'ines', es: 'Esta es mi respuesta. En la radiografía del lunes hay tres gatitos. ¡Zeta es mamá!', en: 'This is my answer. In Monday\'s X-ray there are three kittens. Zeta is a mum!', pic: '🩻🐱🐱🐱' },
  { w: 'ines', es: 'Todos están bien. Pero ahora Zeta tiene que descansar mucho.', en: 'They\'re all fine. But now Zeta has to rest a lot.' },
  { w: 'h', es: 'Inés, quiero pedir una cita para los gatitos. ¿Puede ser el lunes por la mañana?', en: 'Inés, I want to make an appointment for the kittens. Can it be on Monday morning?' },
  { w: 'ines', es: 'Sí: el lunes, a las diez. La clínica abre de nueve a ocho.', en: 'Yes: on Monday, at ten. The clinic is open from nine to eight.' },
  { w: 'h', es: 'Gracias, Inés. No tengo buñuelos de Valencia... ¡pero tengo churros! Ja, ja.', en: 'Thanks, Inés. I haven\'t got buñuelos from Valencia... but I\'ve got churros! Ha ha.', pic: '🍩' },
  { w: 'irene', es: '¿Cómo se llaman los gatitos? Zeta, Equis... ¡necesitan nombres de letras!', en: 'What are the kittens called? Zeta, Equis... they need letter names!' },
  { w: 'martina', es: 'Este es Jota: jota, o, te, a. Esta es Ele: e, ele, e. ¡Y esta pequeñita es Eñe!', en: 'This one is Jota: J, O, T, A. This one is Ele: E, L, E. And this tiny one is Eñe!', pic: '🐱🐱🐱' },
  { w: 'h', es: 'Jota, Ele y Eñe. ¡Bienvenidos a Lavapiés!', en: 'Jota, Ele and Eñe. Welcome to Lavapiés!' },
  { stage: ['plazalav', ['elena', 'mercedes', 'manolo', 'h'], '🏆 LOS RESULTADOS · 21:00'] },
  { w: 'n', es: 'Son las nueve de la noche. Todos vuelven a la plaza para los resultados.', en: 'It\'s nine at night. Everyone goes back to the square for the results.', pic: '🏆⛲' },
  { w: 'elena', es: 'Atención, por favor. Los Marchosos tienen quince sellos...', en: 'Attention, please. The Party Animals have fifteen stamps...' },
  { w: 'mercedes', es: '...pero Manolo coge el metro... ¡y casi coge la moto de Jorge! Eso no se puede. Los Marchosos, fuera.', en: '...but Manolo takes the metro... and nearly takes Jorge\'s motorbike! That\'s not allowed. The Party Animals are out.', pic: '🚇🚫' },
  { w: 'manolo', es: '¡Pero tengo ochenta años... bueno, setenta y cinco! Ja, ja. Vale, vale. Lo siento.', en: 'But I\'m eighty... well, seventy-five! Ha ha. OK, OK. I\'m sorry.' },
  { w: 'martina', es: 'Abuelo, ¡estás mintiendo otra vez! Pero eres muy divertido. Esta noche me acuesto muy tarde: ¡es fiesta!', en: 'Grandad, you\'re lying again! But you\'re very funny. Tonight I\'m going to bed really late: it\'s a party!' },
  { w: 'elena', es: 'Los Gatos de Lavapiés tienen quince sellos. Y La clase de Elena... ¡tiene tantos sellos como Los Gatos!', en: 'The Lavapiés Cats have fifteen stamps. And Elena\'s Class... has as many stamps as the Cats!' },
  { w: 'elena', es: '¡Hay un empate! Los dos equipos ganan.', en: 'It\'s a tie! Both teams win.', pic: '🏆🏆' },
  { w: 'n', es: 'Sergio trae churros con chocolate para todos. Todos comen churros, hablan y se ríen. Hugo toca la guitarra y Conchi baila con Félix.', en: 'Sergio brings churros with chocolate for everyone. Everyone eats churros, chats and laughs. Hugo plays the guitar and Conchi dances with Félix.', pic: '🍫🎸💃' },
  { w: 'yolanda', es: '¡Y un regalo para los gatitos! Una cama para gatos. ¡Gratis!', en: 'And a present for the kittens! A cat bed. For free!', pic: '🧺🎁' },
  { w: 'elena', es: '{name}, ¡enhorabuena! Ya tienes el nivel A1.', en: '{name}, congratulations! You\'ve got level A1 now.', pic: '🎓' },
  { w: 'h', es: 'El año que viene voy a hablar mejor español.', en: 'Next year I\'m going to speak better Spanish.', tu: 1 },
  { stage: ['trastero', ['amparo', 'h'], 'EL TRASTERO · DOMINGO'] },
  { w: 'n', es: 'El domingo, Amparo pone el nido en una caja, en su piso. En el suelo del trastero, debajo del nido, hay algo más.', en: 'On Sunday, Amparo puts the nest in a box, in her flat. On the storeroom floor, under the nest, there\'s something else.', pic: '📦❓' },
  { w: 'amparo', es: '¿Y esta caja? Es muy vieja... No es mía.', en: 'And this box? It\'s very old... It isn\'t mine.', pic: '📦' },
  { w: 'n', es: 'Fin de la Gran Gymkhana. ¡Enhorabuena, {name}! Muy pronto: Temporada 2, nivel A2.', en: 'End of the Great Gymkhana. Congratulations, {name}! Coming soon: Season 2, level A2.', pic: '🏆🎓' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords); `at` = day or night level ----------------
const W9_AMBIENT = [
  { at: 'dia', w: 'vecino', es: '¡Ánimo! Mi nieta también corre en la Gymkhana. ¡Es más rápida que yo!', en: 'Come on! My granddaughter is running in the Gymkhana too. She\'s faster than me!' },
  { at: 'dia', w: 'vecina', es: 'Hoy hace sol y veinte grados. ¡Qué bien, ya es primavera!', en: 'Today it\'s sunny and twenty degrees. Great, it\'s spring now!' },
  { at: 'dia', w: 'paseante', es: '¿Dónde está la farmacia? Me duele un poco la cabeza.', en: 'Where\'s the pharmacy? My head hurts a bit.' },
  { at: 'dia', w: 'vecina2', es: 'Los sábados hago la compra en el mercado, pero hoy... ¡hoy es la Gymkhana!', en: 'On Saturdays I do the shopping at the market, but today... today is the Gymkhana!' },
  { at: 'dia', w: 'vecino', es: 'Normalmente me levanto tarde los sábados, pero hoy no: ¡quiero ver la carrera!', en: 'I normally get up late on Saturdays, but not today: I want to see the race!' },
  { at: 'dia', w: 'vecina', es: '¿Me pones un café? ¡Ay, no, perdona! No eres camarer{o|a}. Ja, ja.', en: 'Can I have a coffee? Oh no, sorry! You\'re not a waiter. Ha ha.' },
  { at: 'dia', w: 'paseante', es: 'Mi hijo está corriendo con La clase de Elena. ¿Lo ves? Lleva una camiseta azul.', en: 'My son is running with Elena\'s Class. Can you see him? He\'s wearing a blue T-shirt.' },
  { at: 'dia', w: 'vecina2', es: 'En este barrio se habla español, árabe, inglés, chino... ¡de todo!', en: 'In this neighbourhood people speak Spanish, Arabic, English, Chinese... everything!' },
  { at: 'noche', w: 'vecina', es: '¡Cuidado! De noche los tejados son peligrosos.', en: 'Careful! At night the rooftops are dangerous.' },
  { at: 'noche', w: 'vecino', es: 'Todas las noches veo un gato negro por aquí. ¡Siempre lleva comida!', en: 'Every night I see a black cat around here. He\'s always carrying food!' },
  { at: 'noche', w: 'vecina2', es: '¿Buscas a una gata gris? Pues yo veo un gato negro en el tejado del número diez.', en: 'Are you looking for a grey cat? Well, I can see a black cat on the roof of number ten.' },
  { at: 'noche', w: 'paseante', es: 'Mañana es domingo. ¡Voy a dormir hasta las once!', en: 'Tomorrow is Sunday. I\'m going to sleep until eleven!' },
  { at: 'noche', w: 'vecina', es: 'Hace un poco de frío por la noche. Ponte una chaqueta.', en: 'It\'s a bit cold at night. Put a jacket on.' },
  { at: 'noche', w: 'vecino', es: '¿Quién gana la Gymkhana? ¡Yo creo que Los Gatos de Lavapiés!', en: 'Who\'s winning the Gymkhana? I think The Lavapiés Cats!' },
];
const W9_AMB_SLOTS = ['w9amb0', 'w9amb1', 'w9amb2', 'w9amb3', 'w9amb4', 'w9amb5', 'w9amb6', 'w9amb7'];
// fills the ambient slots of one level: lines with your due / tapped words first, the rest at random
function w9Ambient(level) {
  const focus = getFocusWords(8), at = level === 'w9tejados' ? 'noche' : 'dia';
  const slots = LEVELS[level].npcs.filter(n => /^w9amb/.test(n[2]));
  const pool = W9_AMBIENT.filter(l => l.at === at);
  const scored = shuffle(pool).map(l => { const hit = focusHit(l.es, focus); return { l, hit, s: hit ? 1 : 0 }; }).sort((a, b) => b.s - a.s);
  slots.forEach(([, id, key], i) => {
    const mine = scored.filter(x => x.l.w === id), x = mine[i % Math.max(1, mine.length)] || scored[i % scored.length];
    SCRIPTS[key] = [{ w: id, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W9_AMB_SLOTS.forEach((k, i) => { const l = W9_AMBIENT[i % W9_AMBIENT.length]; SCRIPTS[k] = [{ w: l.w, es: l.es, en: l.en }]; });

// ---------------- episodes (map) ----------------
const WORLD9 = {
  n: 9, unit: 9, review: true, es: 'La Gran Gymkhana', en: 'The Great Gymkhana',
  episodes: [
    { id: 'w9e1', es: 'La salida', en: 'The start', icon: '🏁', x: 10, y: 56,
      play(done) { Stage.set('flat', ['irene', 'h', 'z'], 'Sábado, 21 de marzo'); Dialogue.run([...SCRIPTS.w9e1, ...SCRIPTS.w9p1, ...SCRIPTS.w9e1b], done); } },
    { id: 'w9e2', es: '¡A correr!', en: 'Run!', icon: '🏃', x: 25, y: 24,
      play(done) { w9Ambient('w9correr'); Game.setScene(PlatformScene(LEVELS.w9correr, () => (UI.clear(), Stage.set('shop', ['yolanda', 'h'], '🛋️ MUEBLES YOLANDA'), Dialogue.run(SCRIPTS.w9e2b, done)))); } },
    { id: 'w9e3', es: 'Fotos, cine y contenedores', en: 'Photos, cinema and bins', icon: '🎬', x: 40, y: 56,
      play(done) { Stage.set('plazalav', ['ana', 'h'], '📸 ANA · FOTOS'); Dialogue.run(SCRIPTS.w9e3, done); } },
    { id: 'w9e4', es: 'Las doce en punto', en: 'Twelve o\'clock', icon: '🕛', x: 55, y: 24,
      play(done) { Stage.set('plazalav', ['mercedes', 'elena', 'h'], '🕛 EL RELOJ DE LA PLAZA'); Dialogue.run([...SCRIPTS.w9e4, ...SCRIPTS.w9p11], done); } },
    { id: 'w9e5', es: 'La tarde', en: 'The afternoon', icon: '🔭', x: 71, y: 56,
      play(done) { Stage.set('azotea', ['nico', 'amparo', 'h'], '🔭 LA AZOTEA · Nº 12'); Dialogue.run(SCRIPTS.w9e5, done); } },
    { id: 'w9e6', es: 'La gran final', en: 'The grand final', icon: '🏆', x: 87, y: 24,
      play(done) {
        Stage.set('plazalav', ['elena', 'mercedes', 'h'], '🏆 LA GRAN FINAL');
        Dialogue.run([...SCRIPTS.w9e6, ...SCRIPTS.w9p15, ...SCRIPTS.w9e6b], () => { w9Ambient('w9tejados'); Game.setScene(PlatformScene(LEVELS.w9tejados, () => (UI.clear(), Dialogue.run(SCRIPTS.w9end, () => { SAVE.gems[9] = true; persist(); done(); Screens.gem(9); })))); });
      } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  // sources pK = prueba K (tools/grammar_coverage.js checks each Evaluación task in its own prueba)
  texts() {
    const out = [];
    const esc = (E, src) => {
      out.push([E.intro, E.who, src], [E.end, E.who, src]);
      for (const R of E.rounds) {
        out.push([R.say, R.who || E.who, src], [R.yes, R.who || E.who, src]);
        for (const t of R.things) { if (t.label) out.push([t.label, null, src + ':label']); for (const l of t.sign || []) out.push([l, null, src + ':sign']); }
      }
    };
    esc(W9_QUIEN, 'p5'); esc(W9_FAMILIAS, 'p6'); esc(W9_CINE, 'p7'); esc(W9_LIMPIO, 'p8'); esc(W9_RELOJ, 'p9'); esc(W9_UNO, 'p13'); esc(W9_ALREVES, 'p14');
    const Cu = W9_CUERPO; out.push([Cu.intro, Cu.who, 'p2'], [Cu.end, Cu.who, 'p2']);
    for (const R of Cu.rounds) out.push([R.say, R.who, 'p2'], [R.yes, Cu.who, 'p2']);
    const Gu = W9_GUSTOS;
    Gu.rounds.forEach((R, i) => out.push([R.say, R.who, 'p2'], [R.same, R.who, 'p2', 'alt:g9' + i], [R.diff, R.who, 'p2', 'alt:g9' + i]));
    for (const o of Gu.opts) out.push([o.es, 'h', 'p2']);
    out.push([Gu.end, Gu.who, 'p2', 'alt:g9end'], [Gu.endLow, Gu.who, 'p2', 'alt:g9end']);
    for (const [rooms, src] of [[W9_COCINA, 'p3'], [W9_DORMITORIO, 'p4']]) for (const R of rooms) {
      out.push([R.intro, R.who, src], [R.end, R.who, src]);
      for (const s of R.steps) out.push([s.say, R.who, src], ['No, eso es ' + s.item.name + '.', R.who, src + ':wrong', 'opt']);
      out.push(['No, ahí no.', R.who, src + ':wrong', 'opt']);
    }
    const V = W9_VIDEO; out.push([V.intro, V.who, 'p10'], [V.end, V.who, 'p10']);
    for (const c of V.cards) out.push([c.es, V.who, 'p10']);
    const Tl = W9_TELE; out.push([Tl.intro, Tl.who, 'p12'], [Tl.end, Tl.who, 'p12']);
    for (const R of Tl.rounds) out.push([R.say, R.who || Tl.who, 'p12'], [R.yes, R.who || Tl.who, 'p12']);
    out.push([W9_FICHA.labels.join(' · '), null, 'w9p1:form']);
    // the passport: the 15 pruebas and the stamp lines
    out.push([W9_PRUEBAS.map(p => p[0]).join(' · '), null, 'pasaporte'], [W9_EQUIPOS.map(e => e[1]).join(' · '), null, 'pasaporte']);
    for (let k = 1; k <= 15; k++) out.push([W9_SELLO(k).es, 'elena', 'pasaporte']);
    out.push([W9_PASAPORTE.intro, 'elena', 'pasaporte'], [W9_LEER.intro, W9_LEER.who, 'w9p15']);
    return out;
  },
  // sentences only a kit ever says (wrong-answer replies): recorded, not counted as content
  speech() {
    const out = [];
    for (const E of [W9_QUIEN, W9_FAMILIAS, W9_CINE, W9_LIMPIO, W9_RELOJ, W9_UNO, W9_ALREVES]) {
      const ws = new Set([E.who, ...E.rounds.map(R => R.who).filter(Boolean)]);
      for (const w of ws) out.push([E.wrong, w]);
    }
    for (const p of Object.values(W9_CUERPO.names)) out.push([W9_CUERPO.wrong.replace('{x}', p), W9_CUERPO.who]);
    for (const w of new Set(W9_GUSTOS.rounds.map(R => R.who))) out.push([W9_GUSTOS.again, w]);
    out.push([W9_VIDEO.again, W9_VIDEO.who]);
    for (const q of W9_GENTE) out.push([W9_TELE.wrong.replace('{x}', q.doing), W9_TELE.who]);
    for (let n = 55; n <= 75; n++) out.push([W9_LEER.fin(n, n >= 60 && n <= 70)[0], W9_LEER.who]);
    return out;
  },
  ambient: () => W9_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD9);

// the passport (kits9.js): intro line + the stamp of each prueba
const W9_PASAPORTE = {
  intro: 'Este es vuestro pasaporte. Hay quince pruebas y quince sellos. ¡Suerte!', introEn: 'This is your passport. There are fifteen challenges and fifteen stamps. Good luck!',
  pruebas: W9_PRUEBAS, equipos: W9_EQUIPOS, marcador: w9Marcador, sello: W9_SELLO,
};
// prueba 15 (Gymkhana.leer in kits9.js): Mercedes's lines around the reading; fin(n) = the word count (60–70 when every diary line is chosen)
const W9_LEER = {
  who: 'mercedes', intro: 'Este es tu texto. Léelo en voz alta, frase por frase.', introEn: 'This is your text. Read it aloud, sentence by sentence.',
  fin: (n, ok) => [(ok ? '¡Perfecto! ' : '') + 'Tu texto tiene ' + numWords(n).replace(/(^|\s)uno$/, '$1una') + ' palabras.', (ok ? 'Perfect! ' : '') + 'Your text has ' + n + ' words.'],
};
Object.assign(INLINE, {
  pasaporte9: d => Pasaporte.show(0, d),
  cuerpo9: d => Cuerpo(W9_CUERPO, d),
  gustos9: d => ATiTambien(W9_GUSTOS, d),
  cocina9: d => Amuebla(W9_COCINA, d),
  dormitorio9: d => Amuebla(W9_DORMITORIO, d),
  quien9: d => Escena(W9_QUIEN, d),
  familias9: d => Escena(W9_FAMILIAS, d),
  cine9: d => Escena(W9_CINE, d),
  limpio9: d => Escena(W9_LIMPIO, d),
  reloj9: d => Escena(W9_RELOJ, d),
  video9: d => Secuencia(W9_VIDEO, d),
  tele9: d => Telescopio(W9_TELE, d),
  uno9: d => Escena(W9_UNO, d),
  alreves9: d => Escena(W9_ALREVES, d),
  leer9: d => Gymkhana.leer(d),
});
for (let k = 1; k <= 15; k++) INLINE['sello' + k] = d => Pasaporte.show(k, d);

// «Repite la Gymkhana» (exam mode, kits9.js): the 15 pruebas back to back, rounds shuffled, no story
const w9Mix = E => Object.assign({}, E, { rounds: shuffle(E.rounds.slice()) });
const W9_EXAMEN = [
  { k: 1, run: d => { Stage.set('patio', ['elena', 'h'], 'LA INSCRIPCIÓN'); Dialogue.run(SCRIPTS.w9p1.filter(L => !L.run), () => { Form.hide(); d(); }); } },
  { k: 2, run: d => Cuerpo(Object.assign({}, W9_CUERPO, { rounds: shuffle(W9_CUERPO.rounds.slice()) }), () => ATiTambien(W9_GUSTOS, d)) },
  { k: 3, run: d => Amuebla(W9_COCINA, d) },
  { k: 4, run: d => Amuebla(W9_DORMITORIO, d) },
  { k: 5, run: d => Escena(w9Mix(W9_QUIEN), d) },
  { k: 6, run: d => Escena(W9_FAMILIAS, d) },
  { k: 7, run: d => Escena(w9Mix(W9_CINE), d) },
  { k: 8, run: d => Escena(w9Mix(W9_LIMPIO), d) },
  { k: 9, run: d => Escena(w9Mix(W9_RELOJ), d) },
  { k: 10, run: d => Secuencia(W9_VIDEO, d) },
  { k: 11, run: d => { Stage.set('plazalav', ['jorge', 'h'], '📺 EN DIRECTO'); Dialogue.run(SCRIPTS.w9p11.filter(L => !L.run), d); } },
  { k: 12, run: d => Telescopio(Object.assign({}, W9_TELE, { rounds: W9_TELE.rounds.slice(0, 6) }), d) },
  { k: 13, run: d => Escena(w9Mix(W9_UNO), d) },
  { k: 14, run: d => Escena(w9Mix(W9_ALREVES), d) },
  { k: 15, run: d => { Stage.set('plazalav', ['mercedes', 'h'], 'MI VIDA EN ESPAÑA'); Gymkhana.leer(d); } },
];

// ---------------- grammar gem 9: the Evaluación final in one page ----------------
GEMS[9] = `
<p class="lead">La gema final: the 15 tasks of the Evaluación final, one line each, with the gem where each one lives. Tap any <b>highlighted Spanish</b> to hear it.</p>
<table><tr><th>prueba</th><th>what it checks</th><th>examples</th><th>gem</th></tr>
<tr><td>1 · La inscripción</td><td>personal questions: <i>ser, tener, llamarse</i></td><td><i>Me llamo Ana. Soy portuguesa. Tengo treinta años.</i></td><td>💎 1</td></tr>
<tr><td>2 · Primeros auxilios</td><td><i>gustar</i> and <i>doler</i>: me / te / le / nos / os / les</td><td><i>Me encanta el chocolate.</i> · <i>Me duelen los pies.</i> · <i>A mí también / tampoco.</i></td><td>💎 3 · 5</td></tr>
<tr><td>3–4 · La cocina, El dormitorio</td><td><i>hay</i> (what exists) vs <i>está</i> (where a thing is)</td><td><i>Hay una mesa pequeña.</i> · <i>La nevera está al lado de la pared.</i></td><td>💎 2</td></tr>
<tr><td>5 · ¿Quién lo dice?</td><td>the present: <i>-ar, -er, -ir</i></td><td><i>hablo, comes, vive, hablamos, coméis, viven</i></td><td>💎 1</td></tr>
<tr><td>6 · Dos familias</td><td>describing + comparing</td><td><i>Es alto y tiene barba.</i> · <i>Mike es más bajo que Nico.</i> · <i>tan mayor como Manolo</i></td><td>💎 3 · 8</td></tr>
<tr><td>7 · En el cine</td><td><i>se puede / no se puede</i></td><td><i>Se pueden comer palomitas.</i> · <i>No se puede fumar.</i></td><td>💎 7</td></tr>
<tr><td>8 · Barrio limpio</td><td>the imperative (+ / −)</td><td><i>Apaga la luz.</i> · <i>No la tires al amarillo: tírala al verde.</i> · <i>Ve en bici.</i></td><td>💎 6</td></tr>
<tr><td>9 · El reloj</td><td>the time</td><td><i>Son las doce en punto.</i> · <i>a las siete menos cuarto</i> · <i>de 9:30 a 14:00</i></td><td>💎 1 · 4</td></tr>
<tr><td>10 · El vídeo de anoche</td><td>irregular present + reflexives</td><td><i>Zeta se despierta, sale, vuelve, duerme. Equis viene.</i></td><td>💎 4</td></tr>
<tr><td>11 · En directo</td><td>questions about you</td><td><i>¿Dónde vives? ¿Cómo eres? ¿A qué hora te levantas? ¿Qué vas a hacer mañana?</i></td><td>all</td></tr>
<tr><td>12 · El telescopio</td><td><i>estar</i> + gerund</td><td><i>Está bailando.</i> · <i>Está leyendo.</i> · <i>Está durmiendo.</i> · <i>Está pidiendo un café.</i></td><td>💎 6</td></tr>
<tr><td>13 · ¿Uno o muchos?</td><td>singular → plural</td><td><i>la naranja grande → las naranjas grandes</i> · <i>el limón → los limones</i></td><td>💎 2 · 6</td></tr>
<tr><td>14 · La entrevista al revés</td><td>the answer → the question</td><td><i>Quince. → ¿Cuántas pruebas hay?</i> · <i>Porque… → ¿Por qué…?</i></td><td>💎 7</td></tr>
<tr><td>15 · Mi vida en España</td><td>a 60–70-word text about you</td><td>📔 Mi diario: your own sentences from Worlds 1–8.</td><td>📔</td></tr></table>
<p>Want to try it again, without the story and with English off, like the real exam? 🎒 Mis cosas → 🏆 <b>Repite la Gymkhana</b>. At the end it tells you which units to review.</p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, postcards ----------------
const W9_ESCALERAS = [{ id: 'grande', pic: '🪜🚪', size: 2.4 }, { id: 'pequena', pic: '🪜🪴', size: 1.5 }, { id: 'ropa', pic: '🪜👕', size: 2.4 }].map((t, i) => Object.assign(t, { x: 20 + i * 30, y: 54 }));
const W9_NIDO = [{ id: 'ok', pic: '🧣🔑🧦' }, { id: 'a', pic: '📰🔑🧦' }, { id: 'b', pic: '🧣🔑🧻' }, { id: 'c', pic: '🧦🔑📰' }].map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 52, size: 1.8 }));
const W9_POMPONES = [{ id: 'rojo', pic: '🔴', label: 'rojo' }, { id: 'azul', pic: '🔵', label: 'azul' }, { id: 'verde', pic: '🟢', label: 'verde' }, { id: 'amarillo', pic: '🟡', label: 'amarillo' }]
  .map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 52, size: 2.2 }));
const W9_COJINES = [{ id: 'azul', pic: '🛋️🟦', label: 'el cojín azul' }, { id: 'rojo', pic: '🛋️🟥', label: 'el cojín rojo' }, { id: 'verde', pic: '🛋️🟩', label: 'el cojín verde' }]
  .map((t, i) => Object.assign(t, { x: 20 + i * 30, y: 56, size: 2 }));
const W9_COCINA_IRENE = [{ id: 'nevera', pic: '🧊📱', label: 'encima de la nevera' }, { id: 'mesa', pic: '🍽️', label: 'en la mesa' }, { id: 'horno', pic: '🔥', label: 'al lado del horno' }]
  .map((t, i) => Object.assign(t, { x: 20 + i * 30, y: 56, size: 2 }));
const W9_EXTRAS = {
  clues: [
    { id: 'w9c1', ep: 'w9e4', pic: '📹🚪', notes: [['En el vídeo del collar, Zeta entra en el trastero de Amparo por una ventanita.', 'In the collar video, Zeta gets into Amparo\'s storeroom through a little window.'], ['Y Equis le lleva un pescado. ¿Por qué el trastero?', 'And Equis takes her a fish. Why the storeroom?']] },
    { id: 'w9c2', ep: 'w9e5', pic: '🐈‍⬛🐟', notes: [['Por el telescopio: Equis sube la escalera del número doce con un pescado.', 'Through the telescope: Equis climbs the stairs of number twelve with a fish.'], ['Desde el trastero se oye un ruido muy pequeño: «mi... mi...».', 'From the storeroom comes a very small noise: "mi... mi..."']] },
    { id: 'w9c3', ep: 'w9e6', pic: '🐈🐱🐱🐱', notes: [['Zeta hace un nido en el trastero con las cosas blandas. Equis es el gato de Mercedes.', 'Zeta makes a nest in the storeroom with the soft things. Equis is Mercedes\'s cat.'], ['En el nido hay tres gatitos: Jota, Ele y Eñe. ¡Caso cerrado!', 'In the nest there are three kittens: Jota, Ele and Eñe. Case closed!']] },
  ],
  // the answer page of 🔎 Pistas (hub.js), once w9c3 is given
  answer: {
    es: 'Zeta se escapa para hacer un nido en el trastero de Amparo: se lleva el anuncio, la bufanda, el calcetín, la servilleta, los jerséis de Irene y la llave del pompón. El gato negro es Equis, el gato de Mercedes: le lleva comida todas las noches. ¡Y en el nido hay tres gatitos: Jota, Ele y Eñe!',
    en: 'Zeta escapes to make a nest in Amparo\'s storeroom: she takes the advert, the scarf, the sock, the napkin, Irene\'s jumpers and the key with the pompom. The black cat is Equis, Mercedes\'s cat: he brings her food every night. And in the nest there are three kittens: Jota, Ele and Eñe!',
    list: [['el anuncio', '✓'], ['la bufanda', '✓'], ['el calcetín', '✓'], ['la servilleta', '✓'], ['la llave', '✓'], ['el pañuelo', '→ en Valencia, con Alba']],
  },
  // ⭐ the boss: three instructions to reach the key through the little window
  boss: {
    who: 'n', bg: 'azotea', face: '🔑', track: { world: 9 },
    intro: 'La llave del trastero. Escucha a tus amigos y toca la respuesta.', introEn: 'The storeroom key. Listen to your friends and tap the answer.',
    wrong: 'No, no. Escucha otra vez.', wrongEn: 'No, no. Listen again.',
    rounds: [
      { who: 'amparo', scene: 'roofs', say: 'Coge la escalera pequeña: la escalera que está al lado de las plantas.', en: 'Take the small ladder: the ladder that\'s next to the plants.', target: 'pequena', things: W9_ESCALERAS,
        yes: 'Eso es. Ponla debajo de la ventanita. ¡Cuidado!', yesEn: 'That\'s it. Put it under the little window. Careful!' },
      { who: 'martina', scene: 'trastero', say: 'Veo la llave por la ventanita. Está entre la bufanda roja y el calcetín.', en: 'I can see the key through the little window. It\'s between the red scarf and the sock.', target: 'ok', things: W9_NIDO,
        yes: '¡Sí! Ahí está la llave. ¡Y hay algo más en el nido!', yesEn: 'Yes! There\'s the key. And there\'s something else in the nest!' },
      { who: 'hector', scene: 'trastero', say: 'Mete la mano despacio, sin hacer ruido. Coge la llave por el pompón azul.', en: 'Put your hand in slowly, without making a noise. Take the key by the blue pompom.', target: 'azul', things: W9_POMPONES,
        yes: '¡Muy bien! ¡Ya tienes la llave!', yesEn: 'Very good! You\'ve got the key!' },
    ],
    end: '¡La llave! ¡Abre la puerta, {name}!', endEn: 'The key! Open the door, {name}!',
  },
  favores: [
    { id: 'w9f1', after: 'w9e1', icon: '🔑', title: ['Las llaves de Irene', 'Irene\'s keys'], who: 'irene', bg: 'flat', pay: 3,
      intro: [
        { w: 'irene', es: '{name}, ¿me ayudas? ¡No encuentro mis llaves! Y tampoco encuentro mi móvil.', en: '{name}, will you help me? I can\'t find my keys! And I can\'t find my mobile either.', pic: '🔑📱', ch: [
          { es: '¡Claro! ¿Dónde están normalmente?', en: 'Of course! Where are they normally?', r: [{ w: 'irene', es: 'Normalmente, en el salón o en la cocina. Escucha y toca.', en: 'Normally, in the living room or in the kitchen. Listen and tap.' }] }] },
      ],
      kits: [{ kit: 'escena', def: { who: 'irene', bg: 'flat', scene: 'room', face: '🔑', wrong: 'No, ahí no. Escucha otra vez.', wrongEn: 'No, not there. Listen again.',
        rounds: [
          { say: 'Las llaves están debajo de un cojín del sofá. ¿Cuál? El cojín rojo.', en: 'The keys are under a cushion on the sofa. Which one? The red cushion.', target: 'rojo', things: W9_COJINES,
            yes: '¡Mis llaves! Debajo del cojín rojo. ¡Qué desastre soy!', yesEn: 'My keys! Under the red cushion. What a disaster I am!' },
          { say: 'Y mi móvil... ¡Ah, sí! Está encima de la nevera.', en: 'And my mobile... Oh, yes! It\'s on top of the fridge.', target: 'nevera', things: W9_COCINA_IRENE,
            yes: '¡Eso es! Encima de la nevera. ¡Gracias!', yesEn: 'That\'s it! On top of the fridge. Thanks!' },
        ] } }],
      thanks: [{ w: 'irene', es: '¡Muchas gracias, {name}! Toma, tres euros para un café después de la Gymkhana.', en: 'Thanks a lot, {name}! Here, three euros for a coffee after the Gymkhana.', pic: '💶' }],
      again: [{ w: 'irene', es: '¿Otra vez mis llaves? ¡Ja, ja! Gracias, {name}.', en: 'My keys again? Ha ha! Thanks, {name}.' }] },
    { id: 'w9f2', after: 'w9e3', icon: '📱', title: ['El post del equipo', 'The team\'s post'], who: 'nico', bg: 'plazalav', pay: 2,
      intro: [
        { w: 'nico', es: '{name}, voy a subir fotos de la Gymkhana a Instagram. ¿Me ayudas con el texto?', en: '{name}, I\'m going to upload photos of the Gymkhana to Instagram. Will you help me with the text?', pic: '📱📸', ch: [
          { es: '¡Claro! ¿Qué escribimos?', en: 'Of course! What shall we write?', r: [{ w: 'nico', es: 'Escucha y ordena las palabras.', en: 'Listen and put the words in order.' }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'nico', items: [
        { es: '¡Ya tenemos ocho sellos!', en: 'We\'ve already got eight stamps!' },
        { es: 'Martina corre más rápido que yo.', en: 'Martina runs faster than me.' },
        { es: 'Mañana voy a dormir todo el día.', en: 'Tomorrow I\'m going to sleep all day.' },
      ] } }],
      thanks: [{ w: 'nico', es: '¡Perfecto! Ya tengo cien «me gusta». Toma, dos euros. ¡Gracias, {name}!', en: 'Perfect! I\'ve already got a hundred likes. Here, two euros. Thanks, {name}!', pic: '💶' }],
      again: [{ w: 'nico', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
  ],
  postcards: [
    { id: 'cine', ep: 'w9e3', place: 'El cine del barrio', icon: '🎬', pin: [48, 70], bg: 'cine', cast: ['acomodador', 'h'], es: 'El cine del barrio: se pueden comer palomitas, pero no se puede hablar por el móvil.', en: 'The neighbourhood cinema: you can eat popcorn, but you can\'t talk on your mobile.' },
    { id: 'trastero', ep: 'w9e6', place: 'El trastero', icon: '🐱', pin: [44, 76], bg: 'trastero', cast: ['h', 'z', 'equis', 'gatitos'], board: 'EL TRASTERO', es: '¡Por fin! El nido de Zeta, en el trastero de Amparo. Jota, Ele y Eñe son muy pequeños.', en: 'At last! Zeta\'s nest, in Amparo\'s storeroom. Jota, Ele and Eñe are very small.' },
    { id: 'gymkhana', ep: 'w9e6', place: 'La Gran Gymkhana', icon: '🏆', pin: [56, 66], bg: 'plazalav', cast: ['elena', 'mercedes', 'martina', 'h'], board: '🏆 LA GRAN GYMKHANA', es: 'Quince pruebas, quince sellos y un empate. ¡Ya tengo el nivel A1!', en: 'Fifteen challenges, fifteen stamps and a tie. I\'ve got level A1 now!' },
  ],
};
WORLD9.extras = W9_EXTRAS;
{ const t = WORLD9.texts, s = WORLD9.speech; WORLD9.texts = () => [...t.call(WORLD9), ...extrasTexts(W9_EXTRAS)]; WORLD9.speech = () => [...s.call(WORLD9), ...extrasSpeech(W9_EXTRAS)]; }
INLINE.boss9 = d => Escena(W9_EXTRAS.boss, d);

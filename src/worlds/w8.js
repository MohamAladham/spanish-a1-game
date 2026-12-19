// ===== worlds/w8.js: World 8 · ¿Qué vas a hacer mañana? (Unidad 8) — all Spanish lives here =====
// Monday 16 → Thursday 19 March (days 15–18): «Los planes de la semana». Rain and hail in Madrid (Jorge does the weather,
// Luis's plan: Las Fallas; Inés: «nada de viajes, nada de ruido»), Elena's class (sports, free time, plans, the festivals of
// Spain, the Gymkhana is announced), the storeroom key is missing, the suitcases, Conchi and Félix's wedding, the AVE (Zeta is
// in the suitcase), Valencia (Luis, Sara, Alba, Remedios the cotilla, the Turia gardens, the Ofrenda), San José (la despertà,
// Jorge's TV special, the ninots, the mascletà, paella) → Zeta escapes → the night of the cremà.
// Grammar: ir a + infinitive (all persons), pensar + infinitive, future time words, comparisons (más / menos … que, tan … como,
// igual de … que, tanto … como, verb + tanto como, mejor / peor), the weather (hace / está / hay, llueve, nieva, graniza),
// compass points, months and seasons, describing people 2, festivals in Spain (Muy útil).
// Rules: A1 Spain Spanish, every line has `en`. Tú with everyone except: usted between Marisa (physio) and Manolo, and from the
// hero to Amparo and to Remedios (an older stranger; she uses tú). Valencian festival words (mascletà, cremà, despertà, ninot, falla, fallero) are glossed in gloss.js.
// Mystery: never reveal the nest or the kittens; Equis only in Irene's phone call; the storeroom key stays missing.
'use strict';

Object.assign(CHARS, {
  remedios: { n: 'Remedios', e: '👵🏻', v: 'elvira_lo', c: '#7d3c98' },
  marisa: { n: 'Marisa', e: '👩🏽‍⚕️', v: 'ximena_lo', c: '#2471a3' },
  fallero: { n: 'Vicent', e: '🧑🏻‍🎤', v: 'alvaro_hi', c: '#f1c40f' },
  bunolera: { n: 'Pepa', e: '👩🏻‍🍳', v: 'elvira_hi', c: '#e67e22' },
  camarero: { n: 'Camarero', e: '🧑🏻‍💼', v: 'alvaro_lo', c: '#5d6d7e' },
});

// ---------------- Episode 1 · ¿Qué tiempo hace? (the flat, Monday 8:00 → Inés's clinic 10:00) ----------------
// El hombre del tiempo (Tiempo kit): Jorge reads the forecast → put the weather sticker on that part of Spain
const W8_STICKERS = [
  { id: 'lluvia', pic: '🌧️', label: 'llueve' }, { id: 'sol', pic: '☀️', label: 'hace sol' }, { id: 'claros', pic: '⛅', label: 'nubes y claros' },
  { id: 'nieve', pic: '❄️', label: 'nieva' }, { id: 'granizo', pic: '🌨️', label: 'graniza' }, { id: 'tormenta', pic: '⛈️', label: 'hay tormenta' },
  { id: 'viento', pic: '💨', label: 'hace viento' }, { id: 'nublado', pic: '☁️', label: 'está nublado' },
];
const W8_TIEMPO = {
  who: 'jorge', face: '🌦️', bg: 'tele', board: '📺 EL TIEMPO · con Jorge', stickers: W8_STICKERS,
  intro: '¡Hola, España! Escucha el tiempo y pon cada dibujo en su sitio del mapa.', introEn: 'Hello, Spain! Listen to the weather and put each picture in its place on the map.',
  wrong: 'No, no. Escucha otra vez.', wrongEn: 'No, no. Listen again.',
  rounds: [
    { say: 'En el norte llueve mucho. ¡Llevad paraguas!', en: 'In the north it\'s raining a lot. Take umbrellas!', region: 'norte', sticker: 'lluvia',
      yes: 'Eso es: en el norte, lluvia.', yesEn: 'That\'s it: in the north, rain.' },
    { say: 'En el sur hace sol y mucho calor: está soleado y hace veinticinco grados.', en: 'In the south it\'s sunny and very hot: it\'s sunny and twenty-five degrees.', region: 'sur', sticker: 'sol',
      yes: '¡Qué suerte! En el sur, sol.', yesEn: 'Lucky them! In the south, sun.' },
    { say: 'En el este, en Valencia, hay nubes y claros.', en: 'In the east, in Valencia, there are sunny spells.', region: 'este', sticker: 'claros',
      yes: 'Muy bien: nubes y claros en el este.', yesEn: 'Very good: sunny spells in the east.' },
    { say: 'En el noreste, en los Pirineos, nieva. ¡Hace mucho frío!', en: 'In the north-east, in the Pyrenees, it\'s snowing. It\'s very cold!', region: 'noreste', sticker: 'nieve',
      yes: 'Sí: en los Pirineos, nieve. ¡A esquiar!', yesEn: 'Yes: in the Pyrenees, snow. Time to ski!' },
    { say: 'En el centro, en Madrid, graniza. ¡Cuidado!', en: 'In the centre, in Madrid, it\'s hailing. Careful!', region: 'centro', sticker: 'granizo',
      yes: 'Eso es: en Madrid, granizo. ¡Qué frío!', yesEn: 'That\'s it: in Madrid, hail. How cold!' },
    { say: 'En el oeste hay tormenta esta tarde.', en: 'In the west there\'s a storm this afternoon.', region: 'oeste', sticker: 'tormenta',
      yes: '¡Sí! Tormenta en el oeste.', yesEn: 'Yes! A storm in the west.' },
    { say: 'En el sureste hace mucho viento.', en: 'In the south-east it\'s very windy.', region: 'sureste', sticker: 'viento',
      yes: 'Muy bien: viento en el sureste.', yesEn: 'Very good: wind in the south-east.' },
    { say: 'Y en el suroeste está nublado, pero no llueve.', en: 'And in the south-west it\'s cloudy, but it isn\'t raining.', region: 'suroeste', sticker: 'nublado',
      yes: 'Eso es: nublado, pero sin lluvia.', yesEn: 'That\'s it: cloudy, but no rain.' },
    { say: 'Y el jueves, en Valencia, va a hacer sol. ¡Va a estar despejado!', en: 'And on Thursday, in Valencia, it\'s going to be sunny. It\'s going to be clear!', region: 'este', sticker: 'sol', fixed: true,
      yes: '¡Perfecto! El jueves, sol en Valencia.', yesEn: 'Perfect! On Thursday, sun in Valencia.' },
  ],
  end: '¡Muy bien! Eres {un hombre|una mujer} del tiempo estupend{o|a}.', endEn: 'Very good! You\'re a great weather presenter.',
};
// La agenda de la semana (Horario): Irene's plans → tap the day
const W8_DIAS = [['lunes 16', 'L'], ['martes 17', 'M'], ['miércoles 18', 'X'], ['jueves 19', 'J'], ['viernes 20', 'V'], ['sábado 21', 'S'], ['domingo 22', 'D']];
const W8_AGENDA = {
  who: 'irene', face: '🗓️', bg: 'lluvia', days: W8_DIAS, never: ['nunca', 'never'],
  intro: 'Esta es mi agenda. Hoy es lunes. Escucha mis planes y toca el día.', introEn: 'This is my diary. Today is Monday. Listen to my plans and tap the day.',
  wrong: 'No, ese día no.', wrongEn: 'No, not that day.',
  rounds: [
    { pic: '👯', say: 'Hoy es lunes. Esta noche voy a quedar con unas amigas.', en: 'Today is Monday. Tonight I\'m going to meet up with some friends.', days: [0],
      yes: 'Eso es: hoy, lunes.', yesEn: 'That\'s it: today, Monday.' },
    { pic: '🦴', say: 'Mañana, martes, Manolo va a ir al fisio. ¡Por fin!', en: 'Tomorrow, Tuesday, Manolo is going to go to the physio. At last!', days: [1],
      yes: 'Sí, mañana, el martes.', yesEn: 'Yes, tomorrow, Tuesday.' },
    { pic: '💇‍♀️', say: 'Pasado mañana voy a ir a la peluquería.', en: 'The day after tomorrow I\'m going to go to the hairdresser\'s.', days: [2],
      yes: 'Muy bien: pasado mañana es miércoles.', yesEn: 'Very good: the day after tomorrow is Wednesday.' },
    { pic: '📝', say: 'Dentro de tres días mis alumnos van a hacer un examen.', en: 'In three days my pupils are going to do an exam.', days: [3],
      yes: 'Eso es: dentro de tres días, el jueves.', yesEn: 'That\'s it: in three days, Thursday.' },
    { pic: '🎬', say: 'El viernes voy a ir al cine con mi hermano.', en: 'On Friday I\'m going to go to the cinema with my brother.', days: [4],
      yes: '¡Sí! El viernes, cine.', yesEn: 'Yes! On Friday, the cinema.' },
    { pic: '🎭', say: 'Y el sábado pienso ir al teatro. ¡Ya tengo las entradas!', en: 'And on Saturday I\'m planning to go to the theatre. I\'ve already got the tickets!', days: [5],
      yes: 'Eso es: el sábado, el teatro.', yesEn: 'That\'s it: on Saturday, the theatre.' },
    { pic: '😴', say: 'El domingo no voy a hacer nada. ¡Voy a descansar!', en: 'On Sunday I\'m not going to do anything. I\'m going to rest!', days: [6],
      yes: 'Muy bien: el domingo, a descansar.', yesEn: 'Very good: on Sunday, rest.' },
    { pic: '🏋️', say: '¿Y el gimnasio? ¡No voy a ir nunca! Ja, ja.', en: 'And the gym? I\'m never going to go! Ha ha.', days: [],
      yes: 'Ja, ja. ¡Nunca! Soy un poco perezosa.', yesEn: 'Ha ha. Never! I\'m a bit lazy.' },
  ],
  end: '¡Qué semana! Y tú, ¿qué vas a hacer?', endEn: 'What a week! And you, what are you going to do?',
};

SCRIPTS.w8e1 = [
  { stage: ['lluvia', ['h', 'z'], 'Lunes, 16 de marzo'] },
  { w: 'n', es: 'Es lunes, dieciséis de marzo. Son las ocho de la mañana. ¡Llueve mucho en Madrid!', en: 'It\'s Monday, the sixteenth of March. It\'s eight in the morning. It\'s raining hard in Madrid!', pic: '🌧️' },
  { w: 'n', es: 'Hace frío y el cielo está muy gris. Zeta mira la lluvia por la ventana.', en: 'It\'s cold and the sky is very grey. Zeta watches the rain through the window.', pic: '🐈🪟' },
  { stage: ['lluvia', ['irene', 'h', 'z'], 'Lunes, 16 de marzo'] },
  { w: 'irene', es: '¡Buenos días! ¡Qué tiempo tan feo! ¿Oyes la lluvia?', en: 'Good morning! What horrible weather! Can you hear the rain?' },
  { w: 'h', es: 'Sí. Llueve mucho y hace mucho frío. ¿Qué tiempo va a hacer mañana?', en: 'Yes. It\'s raining a lot and it\'s very cold. What\'s the weather going to be like tomorrow?' },
  { w: 'irene', es: 'No sé. Pongo la radio: todas las mañanas oigo la radio con el café.', en: 'I don\'t know. I\'ll put the radio on: every morning I listen to the radio with my coffee.', pic: '📻☕' },
  { w: 'n', es: 'La radio dice: «Hoy, lunes, está nublado y llueve en el centro de España. Esta tarde, en el oeste, hay tormenta. Solo en el sur está soleado».', en: 'The radio says: "Today, Monday, it\'s cloudy all over central Spain. At five in the afternoon, rain in Madrid. This afternoon, in the west, there\'s a storm. Only in the south is it sunny."', pic: '📻⛈️' },
  { w: 'irene', es: '¡Uf! Y hoy voy al colegio en bici... ¡Voy a llegar muy mojada! Ja, ja.', en: 'Ugh! And today I\'m going to school by bike... I\'m going to arrive soaking wet! Ha ha.', pic: '🚲💦' },
  { w: 'h', es: '¿Qué hora es?', en: 'What time is it?' },
  { w: 'irene', es: 'Son las ocho y cuarto. ¡Uy! Normalmente desayuno café y tostadas, pero hoy no tengo tiempo.', en: 'It\'s quarter past eight. Oops! I normally have coffee and toast for breakfast, but today I haven\'t got time.', pic: '🕗☕' },
  { w: 'irene', es: 'Me ducho, me visto y me peino en diez minutos. ¡Soy muy rápida! Y tú, ¿te duchas por la mañana o por la noche?', en: 'I have a shower, get dressed and comb my hair in ten minutes. I\'m very quick! And you, do you shower in the morning or at night?', ch: [
    { es: 'Me ducho por la mañana, antes de desayunar.', en: 'I have a shower in the morning, before breakfast.', r: [{ w: 'irene', es: '¡Como yo! Pero tú no llegas tarde. Ja, ja.', en: 'Like me! But you don\'t arrive late. Ha ha.' }] },
    { es: 'Me ducho por la noche, antes de acostarme.', en: 'I have a shower at night, before going to bed.', r: [{ w: 'irene', es: '¡Qué buena idea! Por la mañana tienes más tiempo.', en: 'What a good idea! In the morning you have more time.' }] },
  ] },
  { w: 'irene', es: '¡Y qué frío! Tengo mucho frío. Me pongo dos jerséis y el abrigo.', en: 'And it\'s so cold! I\'m really cold. I\'m putting on two jumpers and my coat.', pic: '🥶🧥' },
  { w: 'irene', es: '¡Mira, la tele! ¿Ese no es Jorge? ¿Qué hace en el programa del tiempo?', en: 'Look, the TV! Isn\'t that Jorge? What\'s he doing on the weather programme?', pic: '📺' },
  { stage: ['tele', ['jorge'], '📺 EL TIEMPO · con Jorge'] },
  { w: 'jorge', es: '¡Buenos días! Hoy el hombre del tiempo no está: tiene gripe y tiene fiebre. ¡Pobre! Y hoy el tiempo lo hago yo.', en: 'Good morning! The weatherman isn\'t here today: he\'s got flu and a temperature. Poor thing! So today I\'m doing the weather.', pic: '🤒' },
  { w: 'jorge', es: '¿Qué tiempo hace hoy en España? Vamos a ver el mapa. ¡Ayudadme, por favor!', en: 'What\'s the weather like in Spain today? Let\'s look at the map. Help me, please!', pic: '🗺️' },
  { run: 'tiempo8' },
  { stage: ['tele', ['jorge'], '📺 EL TIEMPO · con Jorge'] },
  { w: 'jorge', es: 'Y mañana, en Madrid... ¡mañana va a hacer sol! Seguro. Ja, ja.', en: 'And tomorrow, in Madrid... tomorrow it\'s going to be sunny! Definitely. Ha ha.', pic: '☀️' },
  { stage: ['granizo', ['irene', 'h', 'z'], 'Lunes, 16 de marzo'] },
  { w: 'n', es: 'En ese momento, en la ventana: ¡pim, pam, pum! ¡Graniza!', en: 'At that moment, on the window: ping, pang, pong! It\'s hailing!', pic: '🌨️' },
  { w: 'irene', es: '¿Sol? ¡Mira la ventana! Jorge no sabe nada del tiempo. Ja, ja.', en: 'Sun? Look at the window! Jorge knows nothing about the weather. Ha ha.' },
  { w: 'h', es: '¡Mira, Zeta! ¡Graniza! Las bolitas son de hielo.', en: 'Look, Zeta! It\'s hailing! The little balls are made of ice.', pic: '🧊' },
  { w: 'n', es: 'Zeta mira el granizo... ¡y quiere jugar con él!', en: 'Zeta looks at the hail... and wants to play with it!', pic: '🐈🧊' },
  { w: 'irene', es: 'Bueno, ¿y tú? ¿Qué vas a hacer hoy?', en: 'Well, and you? What are you going to do today?' },
  { w: 'h', es: 'A las diez voy a llevar a Zeta a la clínica de Inés. Y esta tarde voy a ir a la clase de Elena.', en: 'At ten I\'m going to take Zeta to Inés\'s clinic. And this afternoon I\'m going to go to Elena\'s class.', pic: '🩺📚' },
  { w: 'irene', es: '¿Y esta noche? ¿Tienes planes?', en: 'And tonight? Have you got any plans?', ch: [
    { es: 'Esta noche voy a quedar con unos amigos.', en: 'Tonight I\'m going to meet up with some friends.', r: [{ w: 'irene', es: '¡Como yo! Yo voy a quedar con unas amigas. Ja, ja.', en: 'Like me! I\'m going to meet up with some friends. Ha ha.' }] },
    { es: 'Esta noche voy a leer un libro en casa, con Zeta.', en: 'Tonight I\'m going to read a book at home, with Zeta.', r: [{ w: 'irene', es: '¡Qué tranquil{o|a}! Yo voy a quedar con unas amigas.', en: 'How relaxed! I\'m going to meet up with some friends.' }] },
  ] },
  { w: 'h', es: '¿Qué vas a hacer este fin de semana?', en: 'What are you going to do this weekend?', tu: 1 },
  { w: 'irene', es: 'El sábado pienso ir al teatro con mi hermano. ¡Me encanta el teatro!', en: 'On Saturday I\'m planning to go to the theatre with my brother. I love the theatre!', pic: '🎭' },
  { w: 'irene', es: 'Y el domingo voy a dar un paseo por el Retiro... si no llueve. Y tú, ¿qué piensas hacer el domingo?', en: 'And on Sunday I\'m going to go for a walk in the Retiro... if it doesn\'t rain. And you, what are you planning to do on Sunday?', ch: [
    { es: 'Pienso salir al campo. ¡Me encanta la sierra!', en: 'I\'m planning to go to the countryside. I love the mountains!', r: [{ w: 'irene', es: '¡Qué bien! Si hace sol, claro.', en: 'Great! If it\'s sunny, of course.' }] },
    { es: 'Pienso descansar en casa. ¡Voy a dormir mucho!', en: 'I\'m planning to rest at home. I\'m going to sleep a lot!', r: [{ w: 'irene', es: '¡Como Zeta! Ja, ja.', en: 'Like Zeta! Ha ha.' }] },
  ] },
  { w: 'irene', es: 'Vamos a escribir los planes de la semana en mi agenda. ¿Me ayudas?', en: 'Let\'s write the week\'s plans in my diary. Will you help me?', pic: '🗓️' },
  { run: 'agenda8' },
  { stage: ['lluvia', ['amparo', 'toby', 'irene', 'h'], 'Lunes, 16 de marzo'] },
  { w: 'n', es: 'Llaman a la puerta. Son Amparo y Toby. ¡Toby está muy mojado!', en: 'There\'s a knock at the door. It\'s Amparo and Toby. Toby is very wet!', pic: '🚪🐕💦' },
  { w: 'amparo', es: '¡Buenos días, chicos! ¡Qué frío! ¿Sabéis qué plan tiene mi hijo Luis?', en: 'Good morning, you two! How cold it is! Do you know what plan my son Luis has?' },
  { w: 'h', es: '¿Quiere un café? Hay café caliente.', en: 'Would you like a coffee? There\'s hot coffee. (formal)' },
  { w: 'amparo', es: 'No, gracias. Estoy un poco resfriada... ¡Tengo calor y frío a la vez!', en: 'No, thanks. I\'ve got a bit of a cold... I\'m hot and cold at the same time!' },
  { w: 'irene', es: '¿Qué plan? ¡Cuéntanos!', en: 'What plan? Tell us!' },
  { w: 'amparo', es: '¡Las Fallas! Luis y Sara nos invitan a todos a Valencia. Pasado mañana, el miércoles, vamos a ir en tren.', en: 'Las Fallas! Luis and Sara are inviting us all to Valencia. The day after tomorrow, Wednesday, we\'re going to go by train.', pic: '🚄🔥' },
  { w: 'amparo', es: 'El jueves es diecinueve de marzo, San José: es el último día de las Fallas. ¡Y es día de fiesta en Valencia!', en: 'Thursday is the nineteenth of March, San José: it\'s the last day of Las Fallas. And it\'s a public holiday in Valencia!', pic: '📅🎉' },
  { w: 'h', es: 'Perdone, ¿qué son las Fallas?', en: 'Excuse me, what are Las Fallas? (formal)' },
  { w: 'amparo', es: 'Es una fiesta muy famosa. En las calles hay monumentos enormes, con muñecos. Se llaman fallas.', en: 'It\'s a very famous festival. In the streets there are enormous monuments, with figures. They\'re called fallas.', pic: '🎭' },
  { w: 'amparo', es: 'Y la última noche, ¡se queman todos! Hay música, petardos, flores... y mucho ruido. ¿Vienes con nosotros, {name}?', en: 'And on the last night, they all get burned! There\'s music, firecrackers, flowers... and lots of noise. Are you coming with us, {name}?', pic: '🔥🎆', ch: [
    { es: '¡Claro! Voy a pedir dos días libres en el trabajo.', en: 'Of course! I\'m going to ask for two days off work.', r: [{ w: 'amparo', es: '¡Qué bien! Vamos a ser siete: Manolo y yo, Rocío, Andrés, los niños... ¡y tú!', en: 'Great! There are going to be seven of us: Manolo and me, Rocío, Andrés, the kids... and you!' }] },
    { es: '¡Sí! Me encantan las fiestas. Voy a pedir dos días libres.', en: 'Yes! I love festivals. I\'m going to ask for two days off.', r: [{ w: 'amparo', es: '¡Qué bien! Vamos a ser siete: Manolo y yo, Rocío, Andrés, los niños... ¡y tú!', en: 'Great! There are going to be seven of us: Manolo and me, Rocío, Andrés, the kids... and you!' }] },
  ] },
  { w: 'irene', es: 'Yo no puedo: el jueves mis alumnos tienen el examen. Pero no pasa nada: ¡yo me quedo con Zeta!', en: 'I can\'t: on Thursday my pupils have their exam. But it doesn\'t matter: I\'ll stay with Zeta!', pic: '🐈' },
  { w: 'amparo', es: 'Luis dice que en Valencia hace sol y veinte grados. ¡Y aquí graniza! Ja, ja.', en: 'Luis says that in Valencia it\'s sunny and twenty degrees. And here it\'s hailing! Ha ha.', pic: '☀️🌨️' },
  { w: 'amparo', es: 'Las maletas están en mi trastero, arriba, al lado de la azotea. Mañana las bajamos, ¿vale?', en: 'The suitcases are in my storeroom, upstairs, next to the roof terrace. We\'ll bring them down tomorrow, OK?', pic: '🧳' },
  { w: 'h', es: 'Vale. Mañana la ayudo con las maletas.', en: 'OK. Tomorrow I\'ll help you with the suitcases. (formal)' },
  { w: 'amparo', es: 'Bueno, me voy. ¡Toby tiene que salir con este tiempo! ¡Vamos, Toby!', en: 'Right, I\'m off. Toby has to go out in this weather! Come on, Toby!' },
  { w: 'toby', es: '¡Guau!', en: 'Woof!', pic: '🐕' },
  { stage: ['clinica', ['ines', 'h', 'z'], '🐾 CLÍNICA VETERINARIA INÉS'] },
  { w: 'n', es: 'Son las diez en punto. La clínica de Inés está al final de la calle de las Flores.', en: 'It\'s ten o\'clock sharp. Inés\'s clinic is at the end of the Calle de las Flores.', pic: '🕙' },
  { w: 'ines', es: '¡Hola, {name}! ¡Qué puntual! Hola, Zeta, guapa. Ven aquí, encima de la mesa.', en: 'Hi, {name}! How punctual! Hello, Zeta, beautiful. Come here, on the table.', pic: '🩺' },
  { w: 'ines', es: 'A ver... los ojos, las orejas, la boca, la tripa... Mmm.', en: 'Let\'s see... the eyes, the ears, the mouth, the tummy... Hmm.', pic: '👀👂' },
  { w: 'ines', es: 'Zeta está bien. Pero ¡cuánto pesa! Come mucho, ¿no?', en: 'Zeta is fine. But how heavy she is! She eats a lot, doesn\'t she?' },
  { w: 'h', es: 'Sí, ¡come tanto como Toby! Y duerme casi todo el día.', en: 'Yes, she eats as much as Toby! And she sleeps almost all day.', pic: '🐈😴' },
  { w: 'ines', es: 'Esta semana tiene que descansar mucho. Nada de viajes y nada de ruido, ¿vale?', en: 'This week she has to rest a lot. No trips and no noise, OK?' },
  { w: 'h', es: '¡Uy! Pasado mañana voy a ir a Valencia, a las Fallas... ¡con mucho ruido!', en: 'Oops! The day after tomorrow I\'m going to go to Valencia, to Las Fallas... with lots of noise!', pic: '🎆' },
  { w: 'ines', es: 'Tú, sí. Zeta, no. Zeta se queda en casa, tranquila, con Irene.', en: 'You, yes. Zeta, no. Zeta stays at home, nice and quiet, with Irene.' },
  { w: 'h', es: '¿Pero qué tiene? ¿Está enferma?', en: 'But what\'s wrong with her? Is she ill?' },
  { w: 'ines', es: 'No está enferma, tranquil{o|a}. Voy a hacer unas pruebas. Vuelve el lunes que viene, a las diez: voy a tener una respuesta.', en: 'She isn\'t ill, don\'t worry. I\'m going to do some tests. Come back next Monday, at ten: I\'m going to have an answer.', pic: '🔬' },
  { w: 'h', es: '¿El lunes que viene? ¿No me lo puedes decir hoy?', en: 'Next Monday? Can\'t you tell me today?' },
  { w: 'ines', es: 'No, hoy no. El lunes, ¿vale? ¡Pásalo muy bien en las Fallas! ¿Me traes unos buñuelos?', en: 'No, not today. On Monday, OK? Have a great time at Las Fallas! Will you bring me some buñuelos?' },
  { w: 'h', es: '¡Claro! Te traigo una caja de buñuelos.', en: 'Of course! I\'ll bring you a box of buñuelos.', pic: '🍩' },
  { w: 'n', es: 'Zeta mira a Inés... y después mira la puerta. Quiere volver a casa.', en: 'Zeta looks at Inés... and then looks at the door. She wants to go home.', pic: '🐈🚪' },
];

// ---------------- Episode 2 · Tiempo libre (platform «Nubes y claros», Monday 17:00 → Elena's class 19:00) ----------------
SCRIPTS.w8ana = [
  { w: 'ana', es: '¡Hola, {name}! ¿Tú también vas a Valencia? ¡Yo voy el jueves! Voy a hacer fotos de las Fallas para una revista.', en: 'Hi, {name}! Are you going to Valencia too? I\'m going on Thursday! I\'m going to take photos of Las Fallas for a magazine.', pic: '📷🔥' },
  { w: 'ana', es: 'Mira: ¡el AVE es más rápido que el coche! Casi dos horas y estás en Valencia.', en: 'Look: the AVE is faster than the car! Almost two hours and you\'re in Valencia.', pic: '🚄' },
];
SCRIPTS.w8bea = [
  { w: 'bea', es: '¡Hola, {name}! Con este tiempo no puedo correr en el Retiro. Hoy voy a hacer escalada en el polideportivo.', en: 'Hi, {name}! With this weather I can\'t run in the Retiro. Today I\'m going to go climbing at the sports centre.', pic: '🧗' },
  { w: 'bea', es: 'Y el domingo pienso hacer senderismo en la sierra... si no nieva. ¿Vienes?', en: 'And on Sunday I\'m planning to go hiking in the mountains... if it doesn\'t snow. Are you coming?', ch: [
    { es: '¡Sí! Me encanta el senderismo.', en: 'Yes! I love hiking.', r: [{ w: 'bea', es: '¡Genial! Salimos a las siete de la mañana. Ja, ja.', en: 'Great! We leave at seven in the morning. Ha ha.' }] },
    { es: 'No, gracias. ¡Soy muy perezos{o|a}!', en: 'No, thanks. I\'m very lazy!', r: [{ w: 'bea', es: 'Ja, ja. ¡Eres tan perezos{o|a} como Manolo!', en: 'Ha ha. You\'re as lazy as Manolo!' }] },
  ] },
];
SCRIPTS.w8ruben = [
  { w: 'ruben', es: '¡Hola, {name}! Leo tiene entrenamiento de fútbol y Carla tiene natación. ¡Y yo, un poco de yoga!', en: 'Hi, {name}! Leo has football training and Carla has swimming. And me, a bit of yoga!', pic: '⚽🏊🧘' },
  { w: 'leo', es: '¡De mayor voy a ser futbolista! Juego más que todos mis amigos.', en: 'When I grow up I\'m going to be a footballer! I play more than all my friends.', pic: '⚽' },
];
SCRIPTS.w8carla = [
  { w: 'carla', es: '¡Y yo voy a ser nadadora! Nado tan rápido como mi padre.', en: 'And I\'m going to be a swimmer! I swim as fast as my dad.', pic: '🏊‍♀️' },
  { w: 'carla', es: '¿Y tú? ¿Qué deporte haces?', en: 'And you? What sport do you do?', ch: [
    { es: 'Juego al tenis. ¡Pero juego muy mal!', en: 'I play tennis. But I play really badly!', r: [{ w: 'carla', es: 'Ja, ja. ¡Yo también!', en: 'Ha ha. Me too!' }] },
    { es: 'Hago ciclismo: voy en bici todos los días.', en: 'I cycle: I go by bike every day.', r: [{ w: 'carla', es: '¡Qué bien! Eres ciclista, como Irene.', en: 'Great! You\'re a cyclist, like Irene.' }] },
  ] },
];
SCRIPTS.w8rosa = [
  { w: 'rosa', es: '¡Hola, {name}! ¡Qué frío! Hoy llevo muchas cartas... y una invitación de boda. ¿Para quién? ¡Es un secreto! Ja, ja.', en: 'Hi, {name}! How cold! Today I\'m carrying lots of letters... and a wedding invitation. Who for? It\'s a secret! Ha ha.', pic: '✉️💌' },
];
SCRIPTS.w8hugo = [
  { w: 'hugo', es: '¡Mira, sale el sol! Esta noche voy a tocar en la plaza. ¡Si no llueve otra vez!', en: 'Look, the sun\'s coming out! Tonight I\'m going to play in the square. If it doesn\'t rain again!', pic: '🎸⛅' },
];
SCRIPTS.w8elena = [
  { w: 'elena', es: '¡{name}! ¡Qué puntual! Mira este cartel: es de mi escuela. ¡El sábado hay una gymkhana en el barrio!', en: '{name}! How punctual! Look at this poster: it\'s from my school. On Saturday there\'s a gymkhana in the neighbourhood!', pic: '🏆' },
  { w: 'elena', es: 'Vamos, la clase va a empezar. ¡Hoy vamos a hablar del tiempo libre!', en: 'Come on, the class is going to start. Today we\'re going to talk about free time!' },
];
LEVELS.w8lluvia = {
  title: 'Nubes y claros', time: 'day', width: 180, exit: 172, exitLabel: '🏫 Escuela', exitNeeds: 'w8elena',
  exitMsg: 'Busca a Elena, en la puerta de la escuela.', timeAt: [[130, 'evening']],
  weather: [[0, 'rain'], [62, 'hail'], [100, 'rain'], [128, 'sun']],
  intro: [{ w: 'n', es: 'Lunes por la tarde. Son las cinco. Llueve y hace mucho frío.', en: 'Monday afternoon. It\'s five o\'clock. It\'s raining and it\'s very cold.' },
    { w: 'n', es: 'La clase de Elena es a las siete. Vas a pie: por la calle de Atocha y por el polideportivo.', en: 'Elena\'s class is at seven. You\'re going on foot: along the Calle de Atocha and past the sports centre.' },
    { w: 'n', es: '¡Ojo! Más adelante graniza. Busca un paraguas en los bloques.', en: 'Watch out! Further on it\'s hailing. Look for an umbrella in the blocks.' }],
  signs: [[4, '🌧️ Lunes · 17:00'], [14, '🛣️ Calle de Atocha'], [24, '🚉 Estación de Atocha: AVE a Valencia'], [36, '🎭 Teatro: el sábado, a las nueve de la noche'],
    [48, '🏊 Polideportivo: natación · baloncesto · tenis · yoga · boxeo · escalada'], [58, '☂️ ¿Graniza? ¡Busca un paraguas!'], [70, '🥾 Este fin de semana: senderismo en la sierra'],
    [86, '🚴 Club de ciclismo: salimos los domingos'], [96, '🏐 Voleibol y atletismo: los martes y los jueves'], [112, '🤿 Buceo en el mar: el próximo verano'],
    [124, '⛷️ Esquí en la sierra: en invierno, si nieva'], [138, '⛅ Nubes y claros'], [150, '🏆 La Gran Gymkhana de Lavapiés: el 21 de marzo'], [162, '🎀 Gimnasia rítmica: los miércoles']],
  buildings: [[20, 14, 7, 'ESTACIÓN DE ATOCHA', '#d5dbdb'], [34, 8, 6, 'TEATRO', '#922b21'], [44, 14, 7, 'POLIDEPORTIVO', '#aed6f1'], [80, 8, 6, 'DEPORTES', '#d5f5e3'],
    [104, 8, 6, 'LIBRERÍA', '#fdebd0'], [118, 8, 6, 'REVISTAS', '#e8daef'], [158, 14, 7, 'ESCUELA', '#f9e79f']],
  npcs: [[10, 'vecino', 'w8amb0'], [28, 'ana', 'w8ana'], [40, 'vecina', 'w8amb1'], [52, 'bea', 'w8bea'], [66, 'paseante', 'w8amb2'], [78, 'ruben', 'w8ruben'],
    [92, 'carla', 'w8carla'], [108, 'rosa', 'w8rosa'], [120, 'paseante2', 'w8amb3'], [134, 'hugo', 'w8hugo'], [166, 'elena', 'w8elena']],
  q: [[18, 10, 'coin'], [19, 10, 'el baloncesto'], [42, 10, 'la natación'], [43, 10, 'coin'], [56, 10, 'paraguas'], [57, 10, 'coin'],
    [88, 10, 'el ciclismo'], [89, 10, 'coin'], [114, 9, 'el tenis'], [115, 9, 'coin'], [144, 10, 'la primavera'], [145, 10, 'coin']],
  plats: [[64, 11, 3, 'p'], [68, 8, 3, 'p'], [72, 5, 6, 'p'], [126, 11, 3, 'p']],
  steps: [[154, 3]],
  stickers: [[8, 12, 'llueve'], [30, 12, 'el tiempo'], [60, 12, 'graniza'], [70, 4, 'hace frío'], [74, 4, 'hace viento'], [102, 12, 'está nublado'], [132, 12, 'nubes y claros'], [148, 12, 'está soleado / despejado']],
  coins: [[22, 12, 3], [70, 4, 3], [110, 11, 3], [168, 12, 3]],
  gaps: [[32, 2], [84, 2], [96, 3], [140, 2]],
  enemies: [38, 62, 100, 128, 152],
  zeta: [],
};
// after the level: Elena's class «Tiempo libre y planes» (🗣️ Tu turno)
// Las fiestas de España (Escena on the map, scene 'espana'): where is it? / when is it? (all twelve months on the calendar)
const W8_MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const W8_MES_PIC = ['❄️', '🎭', '🔥', '🌷', '🌸', '🌞', '🏖️', '🍅', '🍂', '🇪🇸', '🍁', '🎄'];
const w8Meses = () => W8_MESES.map((m, i) => ({ id: m, pic: W8_MES_PIC[i], label: m, x: 14 + (i % 4) * 24, y: 18 + Math.floor(i / 4) * 30, size: 1.3 }));
const W8_CIUDADES = [
  { id: 'valencia', pic: '📍', label: 'Valencia', x: 74, y: 52 }, { id: 'pamplona', pic: '📍', label: 'Pamplona', x: 60, y: 16 },
  { id: 'sevilla', pic: '📍', label: 'Sevilla', x: 27, y: 80 }, { id: 'cadiz', pic: '📍', label: 'Cádiz', x: 22, y: 92 },
  { id: 'alicante', pic: '📍', label: 'Alicante', x: 68, y: 69 }, { id: 'madrid', pic: '📍', label: 'Madrid', x: 44, y: 45 },
].map(t => Object.assign(t, { size: 1.2 }));
const w8Mapa = R => Object.assign(R, { scene: 'espana', things: W8_CIUDADES });
const w8Mes = R => Object.assign(R, { scene: 'class', things: w8Meses() });
const W8_FIESTAS = {
  who: 'elena', bg: 'class', face: '🎉',
  intro: 'En España hay muchas fiestas. Escucha: ¿dónde es? ¿Y cuándo es?', introEn: 'There are lots of festivals in Spain. Listen: where is it? And when is it?',
  wrong: 'No, mira bien.', wrongEn: 'No, look carefully.',
  rounds: [
    w8Mapa({ say: 'Las Fallas son en el este, en Valencia. ¡Se queman monumentos enormes!', en: 'Las Fallas are in the east, in Valencia. Enormous monuments get burned!', target: 'valencia',
      yes: 'Eso es: Valencia, en el este.', yesEn: 'That\'s it: Valencia, in the east.' }),
    w8Mes({ say: '¿Y cuándo son las Fallas? En marzo: del quince al diecinueve de marzo.', en: 'And when are Las Fallas? In March: from the fifteenth to the nineteenth of March.', target: 'marzo',
      yes: '¡Sí! En marzo, al final del invierno... ¡esta semana!', yesEn: 'Yes! In March, at the end of winter... this week!' }),
    w8Mapa({ say: 'Los Sanfermines son en Pamplona, en el norte. ¡Hay toros en la calle!', en: 'The Sanfermines are in Pamplona, in the north. There are bulls in the street!', target: 'pamplona',
      yes: 'Muy bien: Pamplona, en el norte.', yesEn: 'Very good: Pamplona, in the north.' }),
    w8Mes({ say: 'Los Sanfermines son en verano, en julio. Empiezan el seis de julio.', en: 'The Sanfermines are in summer, in July. They start on the sixth of July.', target: 'julio',
      yes: 'Eso es: en julio. ¡Hace mucho calor!', yesEn: 'That\'s it: in July. It\'s very hot!' }),
    w8Mapa({ say: 'La Feria de Abril es en el sur, en Sevilla. ¡Se bailan sevillanas toda la noche!', en: 'The Feria de Abril is in the south, in Sevilla. People dance sevillanas all night!', target: 'sevilla',
      yes: '¡Sí! Sevilla, en el sur.', yesEn: 'Yes! Sevilla, in the south.' }),
    w8Mes({ say: '¿Y cuándo es la Feria de Abril? ¡Es fácil! En abril.', en: 'And when is the Feria de Abril? It\'s easy! In April.', target: 'abril',
      yes: 'Ja, ja. Claro: en abril.', yesEn: 'Ha ha. Of course: in April.' }),
    w8Mapa({ say: 'El Carnaval de Cádiz es en el suroeste, al lado del mar.', en: 'The Cádiz Carnival is in the south-west, by the sea.', target: 'cadiz',
      yes: 'Muy bien: Cádiz, en el suroeste.', yesEn: 'Very good: Cádiz, in the south-west.' }),
    w8Mes({ say: 'El Carnaval es en invierno, normalmente en febrero.', en: 'Carnival is in winter, normally in February.', target: 'febrero',
      yes: 'Eso es: en febrero. ¡Con disfraces!', yesEn: 'That\'s it: in February. With fancy dress!' }),
    w8Mapa({ say: 'Las Hogueras de San Juan son en Alicante, en el sureste. ¡Se queman monumentos, como en las Fallas!', en: 'The Hogueras de San Juan are in Alicante, in the south-east. Monuments get burned, like at Las Fallas!', target: 'alicante',
      yes: '¡Sí! Alicante, en el sureste.', yesEn: 'Yes! Alicante, in the south-east.' }),
    w8Mes({ say: 'Las Hogueras son en junio. La noche del veinticuatro de junio, ¡se quema todo!', en: 'The Hogueras are in June. On the night of the twenty-fourth of June, everything gets burned!', target: 'junio',
      yes: 'Eso es: en junio. ¡Ya es casi verano!', yesEn: 'That\'s it: in June. It\'s almost summer!' }),
    w8Mapa({ say: 'Y San Isidro es aquí, en el centro: es la fiesta de Madrid.', en: 'And San Isidro is here, in the centre: it\'s Madrid\'s festival.', target: 'madrid',
      yes: '¡Claro! Madrid, en el centro.', yesEn: 'Of course! Madrid, in the centre.' }),
    w8Mes({ say: 'San Isidro es el quince de mayo. Y la Tomatina, en Buñol, es en agosto. ¿Cuándo es San Isidro?', en: 'San Isidro is on the fifteenth of May. And the Tomatina, in Buñol, is in August. When is San Isidro?', target: 'mayo',
      yes: 'Muy bien: el quince de mayo.', yesEn: 'Very good: the fifteenth of May.' }),
  ],
  end: '¡Muy bien! Ya conocéis las fiestas de España.', endEn: 'Very good! Now you know the festivals of Spain.',
};
SCRIPTS.w8e2b = [
  { stage: ['class', ['elena', 'h'], 'TIEMPO LIBRE Y PLANES'] },
  { w: 'n', es: 'Son las siete. Ya no llueve. En la clase de Elena hay siete estudiantes.', en: 'It\'s seven o\'clock. It isn\'t raining any more. In Elena\'s class there are seven students.', pic: '🏫' },
  { w: 'elena', es: 'Buenas tardes, chicos. Hoy vamos a hablar del tiempo libre. ¿Qué hacéis en vuestro tiempo libre?', en: 'Good afternoon, everyone. Today we\'re going to talk about free time. What do you do in your free time?' },
  { stage: ['class', ['bilal', 'joy', 'wei', 'h'], 'TIEMPO LIBRE Y PLANES'] },
  { w: 'bilal', es: 'Yo leo libros y revistas. ¡Leo más que mis amigos!', en: 'I read books and magazines. I read more than my friends!', pic: '📚' },
  { w: 'joy', es: 'Yo doy un paseo por el Retiro todos los domingos.', en: 'I go for a walk in the Retiro every Sunday.', pic: '🚶‍♀️🌳' },
  { w: 'wei', es: 'Yo miro las redes sociales... ¡tres horas al día! Ja, ja.', en: 'I look at social media... three hours a day! Ha ha.', pic: '📱' },
  { stage: ['class', ['larissa', 'chinedu', 'amadou', 'h'], 'TIEMPO LIBRE Y PLANES'] },
  { w: 'larissa', es: 'Yo hago trabajos manuales: hago bolsos y bufandas.', en: 'I do handicrafts: I make bags and scarves.', pic: '🧶' },
  { w: 'chinedu', es: 'Yo juego al baloncesto con mis amigos. ¡Soy más alto que todos!', en: 'I play basketball with my friends. I\'m taller than all of them!', pic: '🏀' },
  { w: 'amadou', es: 'Yo salgo al campo con mis hijos. Y por la noche, oigo la radio.', en: 'I go out to the countryside with my children. And at night, I listen to the radio.', pic: '🌄📻' },
  { stage: ['class', ['elena', 'h'], 'TIEMPO LIBRE Y PLANES'] },
  { w: 'elena', es: '¿Y tú, {name}? ¿Qué haces en tu tiempo libre?', en: 'And you, {name}? What do you do in your free time?', ch: [
    { es: 'Me gusta dar una vuelta por el barrio.', en: 'I like going for a stroll round the neighbourhood.', r: [{ w: 'elena', es: '¡Lavapiés es perfecto para dar una vuelta!', en: 'Lavapiés is perfect for a stroll!' }] },
    { es: 'Juego al fútbol y voy al teatro.', en: 'I play football and I go to the theatre.', r: [{ w: 'elena', es: '¡Qué bien! Deporte y cultura.', en: 'Great! Sport and culture.' }] },
    { es: 'Juego con mi gata. ¡Es muy traviesa!', en: 'I play with my cat. She\'s very naughty!', r: [{ w: 'elena', es: 'Ja, ja. Zeta es la gata más famosa de Madrid.', en: 'Ha ha. Zeta is the most famous cat in Madrid.' }] },
  ] },
  { w: 'elena', es: '¿Y qué deporte os gusta? Yo hago yoga. Mi hermano es tenista y mi padre hace boxeo... ¡a los setenta años!', en: 'And what sport do you like? I do yoga. My brother is a tennis player and my father boxes... at seventy!', pic: '🧘🎾🥊' },
  { w: 'h', es: '¿Cómo se dice «horse riding» en español?', en: 'How do you say "horse riding" in Spanish?' },
  { w: 'elena', es: 'Se dice «equitación». Montar a caballo.', en: 'You say "equitación". Riding a horse.', pic: '🏇' },
  { w: 'h', es: 'No entiendo. ¿Puedes hablar más despacio, por favor?', en: 'I don\'t understand. Can you speak more slowly, please?' },
  { w: 'elena', es: 'Equitación. Y en el mar, el buceo; en el polideportivo, el voleibol, el atletismo, la gimnasia rítmica...', en: 'Equitación. And in the sea, diving; at the sports centre, volleyball, athletics, rhythmic gymnastics...', pic: '🤿🏐🎀' },
  { w: 'larissa', es: '¿Cómo se escribe «voleibol»? ¿Con be o con uve?', en: 'How do you spell "voleibol"? With a b or with a v?' },
  { w: 'elena', es: 'Con uve al principio y con be al final. ¿Lo repito? Uve, o, ele, e, i, be, o, ele.', en: 'With a v at the start and a b at the end. Shall I repeat it? V, o, l, e, i, b, o, l.' },
  { w: 'chinedu', es: 'A mí me encanta el baloncesto. Juego con mis amigos los sábados. ¿Tú juegas al baloncesto, Bilal?', en: 'I love basketball. I play with my friends on Saturdays. Do you play basketball, Bilal?', pic: '🏀' },
  { w: 'bilal', es: 'No, no me gusta mucho. Yo prefiero el tenis: juego dos veces a la semana. ¡Pero soy un tenista malísimo! Ja, ja.', en: 'No, I don\'t like it much. I prefer tennis: I play twice a week. But I\'m a terrible tennis player! Ha ha.', pic: '🎾' },
  { w: 'joy', es: 'Y a mí me encanta el boxeo. ¡Es muy emocionante!', en: 'And I love boxing. It\'s really exciting!', pic: '🥊' },
  { w: 'larissa', es: '¿El boxeo? ¡A mí no!', en: 'Boxing? Not me!' },
  { w: 'larissa', es: 'Mi hermana y yo preferimos la natación. A mi hermana y a mí nos gusta mucho nadar: ¡mi hermana es nadadora!', en: 'My sister and I prefer swimming. My sister and I really like swimming: my sister is a swimmer!', pic: '🏊‍♀️' },
  { w: 'wei', es: '¡A mí también me gusta nadar! Y a mis hijos les encanta el fútbol. Juegan todos los días: ¡los dos quieren ser futbolistas! Y mi marido es ciclista: va en bici a todas partes.', en: 'I like swimming too! And my children love football. They play every day: they both want to be footballers! And my husband is a cyclist: he goes everywhere by bike.', pic: '⚽🚴' },
  { w: 'amadou', es: 'Pues a mí no me gusta el fútbol. Quiero ir al gimnasio, pero prefiero ir el sábado... ¡o el año que viene! Ja, ja.', en: 'Well, I don\'t like football. I want to go to the gym, but I prefer to go on Saturday... or next year! Ha ha.' },
  { w: 'bilal', es: 'A mí tampoco.', en: 'Me neither.' },
  { w: 'chinedu', es: '¡A mí sí! Y a ti, Joy, ¿te gusta el tenis?', en: 'I do! And you, Joy, do you like tennis?' },
  { w: 'joy', es: 'Sí, me encanta. Pero prefiero verlo en la tele. Ja, ja.', en: 'Yes, I love it. But I prefer watching it on TV. Ha ha.', pic: '📺🎾' },
  { w: 'elena', es: 'A Chinedu le gusta el baloncesto, a Bilal le encanta el tenis... ¡y a mí me gusta mucho dormir! Ja, ja. ¿Os encanta el deporte, eh? ¿Y vosotros? ¿Jugáis al fútbol? ¿Preferís el fútbol o el baloncesto?', en: 'Chinedu likes basketball, Bilal loves tennis... and I really like sleeping! Ha ha. You love sport, don\'t you? And you lot? Do you play football? Do you prefer football or basketball?', ch: [
    { es: 'Mis amigos y yo jugamos al fútbol los domingos. ¡Nos encanta!', en: 'My friends and I play football on Sundays. We love it!', r: [{ w: 'elena', es: '¡Qué bien! A nosotros también: la escuela tiene un equipo.', en: 'Great! Us too: the school has a team.' }] },
    { es: 'Prefiero el baloncesto, pero casi nunca juego.', en: 'I prefer basketball, but I hardly ever play.', r: [{ w: 'elena', es: 'Pues juega con Chinedu el sábado.', en: 'Then play with Chinedu on Saturday.' }] },
    { es: 'Me encantan los deportes, pero no me gusta nada madrugar.', en: 'I love sport, but I don\'t like getting up early at all.', r: [{ w: 'elena', es: 'Ja, ja. ¡A mí tampoco!', en: 'Ha ha. Me neither!' }] },
  ] },

  { w: 'elena', es: 'Bueno. Ahora, los planes. Mañana es martes. ¿Qué vais a hacer mañana?', en: 'Right. Now, plans. Tomorrow is Tuesday. What are you going to do tomorrow?' },
  { w: 'bilal', es: 'Mañana voy a trabajar, como todos los días. ¡Qué aburrido!', en: 'Tomorrow I\'m going to work, like every day. How boring!' },
  { w: 'joy', es: 'Mi marido y yo vamos a ir al cine. Y el domingo pensamos ir al campo con los niños.', en: 'My husband and I are going to go to the cinema. And on Sunday we\'re planning to go to the countryside with the kids.', pic: '🎬🌄' },
  { w: 'elena', es: 'Yo pienso descansar mucho... ¡ja, ja! ¿Y qué piensa hacer Amadou? ¿Amadou? ¡Amadou se está durmiendo! Ja, ja.', en: 'I\'m planning to rest a lot... ha ha! And what is Amadou planning to do? Amadou? Amadou is falling asleep! Ha ha.', pic: '😴' },
  { w: 'amadou', es: 'Perdón, ¿puedes repetir, por favor? Es que me levanto a las cinco: conduzco mi furgoneta de seis a dos. ¡Y en otoño también trabajo por la noche!', en: 'Sorry, can you repeat, please? It\'s just that I get up at five: I drive my van from six to two. And in autumn I also work at night!' },
  { w: 'elena', es: '¿Y tú, {name}? ¿Qué vas a hacer esta noche?', en: 'And you, {name}? What are you going to do tonight?' },
  { w: 'h', es: 'Voy a quedar con unos amigos.', en: 'I\'m going to meet up with some friends.', tu: 1 },
  { w: 'elena', es: 'Muy bien. Y otra pregunta: ¿qué pensáis hacer en Semana Santa?', en: 'Very good. And another question: what are you planning to do at Easter?', pic: '📅' },
  { w: 'larissa', es: 'Mi novio y yo pensamos pasar una semana en la playa. ¡En Brasil, en abril, hace mucho calor!', en: 'My boyfriend and I are planning to spend a week at the beach. In Brazil, in April, it\'s very hot!', pic: '🏖️' },
  { w: 'wei', es: 'Mis padres piensan venir a Madrid. ¡Van a estar aquí dos semanas!', en: 'My parents are planning to come to Madrid. They\'re going to be here for two weeks!', pic: '✈️' },
  { w: 'chinedu', es: '¿Semana Santa? ¡Pienso dormir mucho! Ja, ja. En otoño y en invierno trabajo mucho: en primavera, ¡a descansar!', en: 'Easter? I\'m planning to sleep a lot! Ha ha. In autumn and winter I work a lot: in spring, time to rest!' },
  { w: 'elena', es: '¿Y en Navidad? ¿Y el año que viene? ¿Qué piensas hacer el año que viene, {name}?', en: 'And at Christmas? And next year? What are you planning to do next year, {name}?' },
  { w: 'h', es: 'El año que viene pienso viajar por España.', en: 'Next year I\'m planning to travel around Spain.', tu: 1 },
  { w: 'elena', es: '¡Muy bien! Pues vamos a ver las fiestas de España. Mirad el mapa.', en: 'Very good! Then let\'s look at the festivals of Spain. Look at the map.', pic: '🗺️' },
  { run: 'fiestas8' },
  { stage: ['class', ['elena', 'h'], 'TIEMPO LIBRE Y PLANES'] },
  { w: 'elena', es: 'Y el doce de octubre es la Fiesta Nacional de España: es día de fiesta en todo el país.', en: 'And the twelfth of October is Spain\'s National Day: it\'s a public holiday in the whole country.', pic: '🇪🇸' },
  { w: 'amadou', es: '¿Qué significa «día de fiesta»?', en: 'What does "día de fiesta" mean?' },
  { w: 'elena', es: 'Es un día sin trabajo y sin colegio. En Navidad, por ejemplo, el veinticinco de diciembre.', en: 'It\'s a day without work and without school. At Christmas, for example, the twenty-fifth of December.', pic: '🎄' },
  { w: 'elena', es: 'Y en España hay cuatro estaciones: la primavera, el verano, el otoño y el invierno. ¿Qué estación os gusta más?', en: 'And in Spain there are four seasons: spring, summer, autumn and winter. Which season do you like best?', ch: [
    { es: 'La primavera. ¡No hace frío ni calor!', en: 'Spring. It isn\'t cold or hot!', r: [{ w: 'elena', es: '¡A mí también! Pero en primavera llueve mucho en Madrid.', en: 'Me too! But in spring it rains a lot in Madrid.' }] },
    { es: 'El verano. ¡Me encanta el calor!', en: 'Summer. I love the heat!', r: [{ w: 'elena', es: '¿De verdad? En Madrid, en verano, hace muchísimo calor: ¡cuarenta grados!', en: 'Really? In Madrid, in summer, it\'s incredibly hot: forty degrees!' }] },
    { es: 'El invierno. ¡Me encanta la nieve!', en: 'Winter. I love snow!', r: [{ w: 'elena', es: '¡Pues en la sierra nieva mucho en invierno!', en: 'Well, in the mountains it snows a lot in winter!' }] },
  ] },
  { w: 'elena', es: '¡Ah! Y una noticia: el próximo sábado, veintiuno de marzo, mi escuela organiza la Gran Gymkhana de Lavapiés. ¡Quince pruebas por el barrio!', en: 'Ah! And some news: next Saturday, the twenty-first of March, my school is organising the Great Lavapiés Gymkhana. Fifteen challenges around the neighbourhood!', pic: '🏆' },
  { w: 'elena', es: 'Es para toda la familia: niños, padres, abuelos... ¿Vais a venir?', en: 'It\'s for the whole family: children, parents, grandparents... Are you going to come?' },
  { w: 'h', es: 'Pasado mañana voy a Valencia, pero el viernes vuelvo. ¡El sábado voy a estar aquí!', en: 'The day after tomorrow I\'m going to Valencia, but I\'m back on Friday. On Saturday I\'m going to be here!' },
  { w: 'elena', es: '¡Genial! Los deberes para el miércoles: escribid vuestros planes para el fin de semana. ¡Hasta el miércoles!', en: 'Great! Homework for Wednesday: write your plans for the weekend. See you on Wednesday!', pic: '📝' },
  { w: 'h', es: '¡Ay! El miércoles no vengo: voy a estar en Valencia. ¡Hasta el lunes!', en: 'Oh! I\'m not coming on Wednesday: I\'m going to be in Valencia. See you on Monday!' },
];

// ---------------- Episode 3 · La maleta (Tuesday 17 March: the physio 10:20 → the storeroom 12:00 → the shop → packing → evening) ----------------
// La maleta (Escena, scene 'tienda'): choose the suitcase by comparison; tags show size and price
const w8m = (id, c, size, label) => ({ id, pic: '🧳', bg: c, size, label });
const w8Maletas = (...a) => a.map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 52 }));
const W8_MALETA = {
  who: 'amparo', bg: 'shop', scene: 'tienda', face: '🧳',
  intro: 'Necesitamos maletas para el viaje. Escucha bien y toca la maleta.', introEn: 'We need suitcases for the trip. Listen carefully and tap the suitcase.',
  wrong: 'No, esa no.', wrongEn: 'No, not that one.',
  rounds: [
    { say: 'Para mí, una maleta más grande que la azul, pero menos cara que la roja.', en: 'For me, a suitcase bigger than the blue one, but cheaper than the red one.', target: 'verde',
      things: w8Maletas(w8m('azul', '#aed6f1', 1.6, 'pequeña · 40 €'), w8m('roja', '#f5b7b1', 3, 'grande · 90 €'), w8m('verde', '#abebc6', 2.6, 'grande · 60 €'), w8m('amarilla', '#f9e79f', 1.4, 'pequeña · 30 €')),
      yes: 'Eso es: la verde. Es grande y no es muy cara.', yesEn: 'That\'s it: the green one. It\'s big and it isn\'t very expensive.' },
    { say: 'Para Manolo, una maleta tan grande como la mía. ¡Lleva mucha ropa!', en: 'For Manolo, a suitcase as big as mine. He takes a lot of clothes!', target: 'gris',
      things: w8Maletas(w8m('negra', '#808b96', 1.5, 'pequeña · 35 €'), w8m('gris', '#d5d8dc', 2.6, 'grande · 55 €'), w8m('rosa', '#f8c8dc', 1.9, 'mediana · 45 €'), w8m('marron', '#d7b899', 1.2, 'muy pequeña · 25 €')),
      yes: '¡Sí! La gris es igual de grande que la mía.', yesEn: 'Yes! The grey one is just as big as mine.' },
    { say: 'Rocío quiere una maleta pequeña. La negra es igual de barata que la blanca, pero es mejor: tiene ruedas.', en: 'Rocío wants a small suitcase. The black one is just as cheap as the white one, but it\'s better: it has wheels.', target: 'negra',
      things: w8Maletas(w8m('blanca', '#fdfefe', 1.5, 'sin ruedas · 35 €'), w8m('negra', '#808b96', 1.5, 'con ruedas · 35 €'), w8m('roja', '#f5b7b1', 1.5, 'con ruedas · 50 €'), w8m('azul', '#aed6f1', 2.6, 'grande · 70 €')),
      yes: 'Eso es: la negra. ¡Con ruedas es mucho mejor!', yesEn: 'That\'s it: the black one. With wheels it\'s much better!' },
    { who: 'martina', say: '¡Y yo quiero una mochila! Una con tantos bolsillos como la de Nico: cuatro.', en: 'And I want a rucksack! One with as many pockets as Nico\'s: four.', target: 'm4',
      things: w8Maletas({ id: 'm2', pic: '🎒', size: 2, label: 'dos bolsillos' }, { id: 'm6', pic: '🎒', size: 2, label: 'seis bolsillos' },
        { id: 'm4', pic: '🎒', size: 2, label: 'cuatro bolsillos' }, { id: 'm1', pic: '🎒', size: 2, label: 'un bolsillo' }),
      yes: '¡Sí! Cuatro bolsillos, como Nico. ¡Y es rosa!', yesEn: 'Yes! Four pockets, like Nico. And it\'s pink!' },
  ],
  end: '¡Perfecto! Ya tenemos maletas para todos.', endEn: 'Perfect! Now we\'ve got suitcases for everyone.',
};
// ¿Qué llevas en la maleta? (Plato kit re-skinned): Jorge's forecast for Valencia → pack the right things; «sácalo» → take one out
const W8_ROPA = [
  { id: 'gafas', pic: '🕶️', label: 'las gafas de sol' }, { id: 'camisetas', pic: '👕', label: 'las camisetas' }, { id: 'crema', pic: '🧴', label: 'la crema' },
  { id: 'chaqueta', pic: '🧥', label: 'la chaqueta' }, { id: 'pantalones', pic: '👖', label: 'los pantalones' }, { id: 'abrigo', pic: '🧥', label: 'el abrigo' },
  { id: 'bufanda', pic: '🧣', label: 'la bufanda' }, { id: 'guantes', pic: '🧤', label: 'los guantes' }, { id: 'paraguas', pic: '☂️', label: 'el paraguas' },
  { id: 'banador', pic: '🩱', label: 'el bañador' }, { id: 'jersey', pic: '🧶', label: 'el jersey' }, { id: 'zapatillas', pic: '👟', label: 'las zapatillas' },
];
const W8_EQUIPAJE = {
  who: 'irene', face: '🧳', bg: 'flat', things: W8_ROPA,
  intro: 'Vamos a hacer la maleta. Escucha el tiempo de Valencia y pon las cosas en la maleta.', introEn: 'Let\'s pack the suitcase. Listen to the weather for Valencia and put the things in the suitcase.',
  wrong: 'No, no hace falta llevar {x}.', wrongEn: 'No, there\'s no need to take {x}.',
  rounds: [
    { who: 'jorge', ask: 'Mañana en Valencia va a hacer sol: veinte grados.', askEn: 'Tomorrow in Valencia it\'s going to be sunny: twenty degrees.', dish: 'tu maleta', dishEn: 'your suitcase', pic: '🧳',
      say: 'Hace sol: lleva las gafas de sol, la crema y las camisetas.', en: 'It\'s sunny: take your sunglasses, the sun cream and the T-shirts.',
      need: ['gafas', 'crema', 'camisetas'], yes: 'Muy bien. ¡En Valencia hace más calor que aquí!', yesEn: 'Very good. In Valencia it\'s hotter than here!' },
    { who: 'jorge', ask: 'Por la noche hace viento y un poco de frío.', askEn: 'At night it\'s windy and a bit cold.', dish: 'tu maleta', dishEn: 'your suitcase', pic: '🧳',
      say: 'Por la noche hace fresco: lleva la chaqueta, los pantalones y el jersey.', en: 'At night it\'s cool: take the jacket, the trousers and the jumper.',
      need: ['chaqueta', 'pantalones', 'jersey'], yes: 'Eso es. ¡Las noches de las Fallas son muy largas!', yesEn: 'That\'s it. The nights of Las Fallas are very long!' },
    { who: 'irene', ask: '¿Y para caminar todo el día?', askEn: 'And for walking all day?', dish: 'tu maleta', dishEn: 'your suitcase', pic: '🧳',
      say: 'Lleva las zapatillas. ¡Y el paraguas, por si llueve!', en: 'Take your trainers. And the umbrella, in case it rains!',
      need: ['zapatillas', 'paraguas'], sin: 'paraguas',
      sinSay: 'Mmm... ¿el paraguas? No, en Valencia no va a llover. ¡Sácalo!', sinEn: 'Hmm... the umbrella? No, it isn\'t going to rain in Valencia. Take it out!',
      yes: 'Perfecto: las zapatillas sí, el paraguas no.', yesEn: 'Perfect: trainers yes, umbrella no.' },
  ],
  end: '¡Ya está! Tu maleta está lista. ¡Qué bien hueles a crema de sol! Ja, ja.', endEn: 'Done! Your suitcase is ready. You smell lovely of sun cream! Ha ha.',
};
// the wedding invitation and the train ticket (Form: reading)
const W8_INVITACION = {
  title: '💌 ¡Nos casamos!',
  labels: ['Conchi y Félix', 'La boda', 'Fecha', 'Hora', 'Lugar'],
  rows: () => [['Conchi y Félix', 'se casan'], ['Fecha', 'el 15 de mayo (San Isidro)'], ['Hora', '12:00'], ['Lugar', 'la Pradera de San Isidro'], ['', '¡Os esperamos!']],
};
const W8_BILLETE = {
  title: '🎫 AVE · Billete',
  labels: ['Origen', 'Destino', 'Fecha', 'Salida', 'Coche', 'Viajeros'],
  rows: () => [['Origen', 'Madrid-Puerta de Atocha'], ['Destino', 'València Joaquín Sorolla'], ['Fecha', 'el 18 de marzo'], ['Salida', '9:00'], ['Coche', '5'], ['Viajeros', '7']],
};
SCRIPTS.w8e3 = [
  { stage: ['flat', ['amparo', 'manolo', 'h'], '📞'] },
  { w: 'n', es: 'Lunes por la tarde. Amparo llama a la clínica de fisioterapia.', en: 'Monday afternoon. Amparo calls the physiotherapy clinic.', pic: '📞' },
  { w: 'amparo', es: 'Hola, buenas tardes. Quiero pedir una cita para mi marido, por favor. ¿A qué hora abre la clínica?', en: 'Hello, good afternoon. I\'d like to make an appointment for my husband, please. What time does the clinic open?' },
  { w: 'n', es: 'Una voz dice: «Abre de ocho a tres. ¿Puede ser mañana a las diez y veinte?».', en: 'A voice says: "It\'s open from eight to three. Could it be tomorrow at twenty past ten?"' },
  { w: 'amparo', es: 'Sí, perfecto. Muchas gracias. ¡Manolo! ¡Mañana tienes cita y no puedes perderla! Siempre pierdes las citas.', en: 'Yes, perfect. Thank you very much. Manolo! You\'ve got an appointment tomorrow and you can\'t miss it! You always miss your appointments.' },
  { stage: ['fisio', ['marisa', 'manolo', 'h'], '💪 FISIOTERAPIA LAVAPIÉS'] },
  { w: 'n', es: 'Martes, diecisiete de marzo. Son las diez y veinte. Hoy no llueve, pero está nublado.', en: 'Tuesday, the seventeenth of March. It\'s twenty past ten. It isn\'t raining today, but it\'s cloudy.', pic: '☁️' },
  { w: 'n', es: 'Manolo no quiere ir solo al fisio. ¡Tiene miedo! Por eso {name} va con él. En la consulta hace mucho calor.', en: 'Manolo doesn\'t want to go to the physio alone. He\'s scared! That\'s why {name} is going with him. It\'s very hot in the treatment room.', pic: '😨' },
  { w: 'manolo', es: 'Buenos días. Tengo cita a las diez y veinte. Aquí tiene mi tarjeta sanitaria.', en: 'Good morning. I\'ve got an appointment at twenty past ten. Here\'s my health card. (formal)', pic: '💳' },
  { w: 'marisa', es: 'Buenos días. Usted es Manolo, ¿verdad? Soy Marisa, la fisioterapeuta.', en: 'Good morning. You\'re Manolo, aren\'t you? I\'m Marisa, the physiotherapist. (formal)' },
  { w: 'manolo', es: 'Perdone, ¿puedo abrir la ventana? ¡Qué calor!', en: 'Excuse me, can I open the window? It\'s so hot! (formal)', pic: '🪟' },
  { w: 'marisa', es: 'Sí, claro. ¿Qué le pasa? ¿Dónde le duele?', en: 'Yes, of course. What\'s the matter? Where does it hurt? (formal)' },
  { w: 'manolo', es: 'Me duele la espalda. Y el cuello. Y las rodillas... ¡Me duele todo!', en: 'My back hurts. And my neck. And my knees... Everything hurts!', pic: '🦴' },
  { w: 'marisa', es: '¿Tiene fiebre? ¿Tiene tos?', en: 'Have you got a temperature? Have you got a cough? (formal)' },
  { w: 'manolo', es: 'No, no. Pero tengo dolor de espalda... y tengo mucho sueño. ¡Me levanto a las siete y media todos los días!', en: 'No, no. But I\'ve got backache... and I\'m very sleepy. I get up at half past seven every day!', pic: '😴' },
  { w: 'marisa', es: '¿Hace usted deporte?', en: 'Do you do any sport? (formal)' },
  { w: 'manolo', es: '¿Deporte? Sí, claro... Veo el fútbol en la tele todos los domingos.', en: 'Sport? Yes, of course... I watch football on TV every Sunday.', pic: '📺⚽' },
  { w: 'marisa', es: 'Ja, ja. Eso no es deporte, Manolo. Le duele la espalda porque no hace deporte.', en: 'Ha ha. That isn\'t sport, Manolo. Your back hurts because you don\'t do any sport. (formal)' },
  { w: 'marisa', es: 'A ver. Levante los brazos. Ahora, bájelos. Gire la cabeza a la derecha... y a la izquierda.', en: 'Let\'s see. Raise your arms. Now lower them. Turn your head to the right... and to the left. (formal)', pic: '🙆' },
  { w: 'manolo', es: '¡Ay, ay, ay!', en: 'Ow, ow, ow!' },
  { w: 'marisa', es: 'Usted no es muy fuerte, ¿eh? Tiene la espalda muy débil.', en: 'You\'re not very strong, are you? Your back is very weak. (formal)', pic: '💪' },
  { w: 'manolo', es: '¡Soy muy fuerte! Pero soy un poco... perezoso. Ja, ja.', en: 'I\'m very strong! But I\'m a bit... lazy. Ha ha.' },
  { w: 'marisa', es: 'Tiene que caminar una hora al día. Y hay que nadar: la natación es mejor que el sofá. ¿Cuándo va a empezar?', en: 'You have to walk for an hour a day. And you need to swim: swimming is better than the sofa. When are you going to start? (formal)', pic: '🚶🏊' },
  { w: 'manolo', es: 'Mañana empiezo. O pasado mañana...', en: 'I\'ll start tomorrow. Or the day after tomorrow...' },
  { w: 'marisa', es: 'Ay, Manolo. Usted es muy terco y un poco perezoso, ¿eh? Repita conmigo: «Mañana voy a caminar una hora».', en: 'Oh, Manolo. You\'re very stubborn and a bit lazy, aren\'t you? Repeat after me: "Tomorrow I\'m going to walk for an hour." (formal)' },
  { w: 'manolo', es: 'Mañana voy a caminar una hora... ¡más o menos! Ja, ja.', en: 'Tomorrow I\'m going to walk for an hour... more or less! Ha ha.' },
  { w: 'h', es: '¡Mañana no puedes, Manolo! Mañana vamos a ir a Valencia.', en: 'You can\'t tomorrow, Manolo! Tomorrow we\'re going to go to Valencia.' },
  { w: 'marisa', es: '¿A las Fallas? ¡Perfecto! En las Fallas se camina mucho. ¡Va a caminar más que en todo el año!', en: 'To Las Fallas? Perfect! You walk a lot at Las Fallas. You\'re going to walk more than in the whole year! (formal)', pic: '🚶‍♂️🔥' },
  { w: 'marisa', es: 'Y tú, {name}, ¿haces deporte?', en: 'And you, {name}, do you do any sport?', ch: [
    { es: 'Sí, corro tres veces a la semana.', en: 'Yes, I run three times a week.', r: [{ w: 'marisa', es: '¡Muy bien! Corres más que Manolo, seguro. Ja, ja.', en: 'Very good! You run more than Manolo, that\'s for sure. Ha ha.' }] },
    { es: 'No mucho. Camino al trabajo.', en: 'Not much. I walk to work.', r: [{ w: 'marisa', es: 'Caminar está muy bien. ¡Es mejor que nada!', en: 'Walking is very good. It\'s better than nothing!' }] },
  ] },
  { stage: ['azotea', ['amparo', 'h', 'z'], 'Quinto piso · El trastero'] },
  { w: 'n', es: 'A las doce, en el quinto piso. La puerta del trastero está arriba, al lado de la puerta verde de la azotea.', en: 'At twelve, on the fifth floor. The green door of the storeroom is upstairs, to the right of the stairs, next to the roof terrace.', pic: '🚪' },
  { w: 'amparo', es: 'La llave del trastero está siempre aquí, en este gancho, al lado de la puerta... ¡No está!', en: 'The key to the storeroom is always here, on this hook, next to the door... It isn\'t here!', pic: '🔑❓' },
  { w: 'h', es: '¿Está en su bolso? ¿O en la cocina?', en: 'Is it in your handbag? Or in the kitchen? (formal)' },
  { w: 'amparo', es: 'No, no. Esta llave nunca sale de aquí. ¡Y no la encuentro! ¡Qué raro!', en: 'No, no. This key never leaves here. And I can\'t find it! How strange!' },
  { w: 'n', es: 'Zeta se sienta delante de la puerta del trastero. No se mueve. Mira la puerta... y mira a {name}.', en: 'Zeta sits down in front of the green storeroom door. She doesn\'t move. She looks at the door... and looks at {name}.', pic: '🐈🚪', clue: 'w8c1' },
  { w: 'amparo', es: '¿Y tú qué miras, Zeta? ¿Sabes dónde está mi llave? Ja, ja.', en: 'And what are you looking at, Zeta? Do you know where my key is? Ha ha.' },
  { stage: ['azotea', ['hector', 'amparo', 'h'], 'Quinto piso · El trastero'] },
  { w: 'n', es: 'Amparo llama a Héctor, el de la ferretería.', en: 'Amparo calls Héctor, the man from the hardware shop.', pic: '📞🔧' },
  { w: 'hector', es: 'A ver... No, no puedo abrir. Esta puerta es más fuerte que mi llave. Y no tengo copia de esta llave.', en: 'Let\'s see... No, I can\'t open it. This door is stronger than my key. And I don\'t have a copy of this key.', pic: '🔧🔒' },
  { w: 'amparo', es: 'Bueno, ¡no pasa nada! Mis maletas son muy viejas. Vamos a comprar maletas nuevas.', en: 'Well, never mind! My suitcases are very old. We\'re going to buy new suitcases.', pic: '🧳' },
  { stage: ['shop', ['amparo', 'martina', 'h'], 'MALETAS Y BOLSOS'] },
  { w: 'n', es: 'En la tienda de maletas de la calle de Atocha. Martina sale del colegio y va con ellos.', en: 'In the suitcase shop on the Calle de Atocha. Martina comes out of school and goes with them.', pic: '🧳🏪' },
  { w: 'martina', es: '¡Abuela! ¿Cuál es la maleta más bonita? ¡Yo elijo!', en: 'Grandma! Which is the prettiest suitcase? I\'ll choose!' },
  { run: 'maleta8' },
  { stage: ['shop', ['amparo', 'martina', 'h'], 'MALETAS Y BOLSOS'] },
  { w: 'amparo', es: 'Son cinco maletas y una mochila. ¿Cuánto es todo? ¡Doscientos cuarenta y cinco euros! ¡Cuánto cuesta viajar!', en: 'That\'s five suitcases and a rucksack. How much is it all? Two hundred and forty-five euros! How much it costs to travel!', pic: '💶' },
  { w: 'amparo', es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?' },
  { w: 'martina', es: 'Abuela, el abuelo dice que eres un poco tacaña.', en: 'Grandma, Grandad says you\'re a bit stingy.' },
  { w: 'amparo', es: '¿Tacaña yo? ¡Pago todas las maletas! Tu abuelo es un mentiroso. Ja, ja.', en: 'Me, stingy? I\'m paying for all the suitcases! Your grandad is a liar. Ha ha.' },
  { w: 'martina', es: 'Yo siempre digo la verdad: ¡soy muy sincera!', en: 'I always tell the truth: I\'m very honest!' },
  { stage: ['flat', ['irene', 'h', 'z'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'Por la tarde, en el piso. La maleta de {name} está abierta encima de la cama.', en: 'In the afternoon, in the flat. {name}\'s suitcase is open on the bed.', pic: '🧳🛏️' },
  { w: 'h', es: 'Hoy llevo unos vaqueros y una camiseta. Pero en Valencia hace más calor que aquí, ¿no?', en: 'Today I\'m wearing jeans and a T-shirt. But in Valencia it\'s warmer than here, isn\'t it?' },
  { w: 'irene', es: '¿Qué tiempo va a hacer en Valencia? ¡Mira, Jorge otra vez en la tele!', en: 'What\'s the weather going to be like in Valencia? Look, Jorge on TV again!', pic: '📺' },
  { run: 'equipaje8' },
  { stage: ['flat', ['irene', 'h', 'z'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'Suena el móvil de {name}. Es Sophie.', en: '{name}\'s mobile rings. It\'s Sophie.', pic: '📱' },
  { w: 'sophie', es: '¡{name}! ¡Tengo una noticia! El mes que viene voy a vivir en Lavapiés: en el piso de enfrente del mercado.', en: '{name}! I\'ve got some news! Next month I\'m going to live in Lavapiés: in the flat opposite the market.', pic: '🏠🎉' },
  { w: 'h', es: '¡Qué bien! ¿Cuánto es el alquiler?', en: 'Great! How much is the rent?' },
  { w: 'sophie', es: 'Seiscientos euros al mes. Y los gastos están incluidos: la luz, el agua...', en: 'Six hundred euros a month. And the bills are included: electricity, water...', pic: '💶' },
  { w: 'h', es: '¿Hay ascensor? ¿El piso está amueblado?', en: 'Is there a lift? Is the flat furnished?' },
  { w: 'sophie', es: 'Sí, hay ascensor, y está amueblado. Mi piso no es muy grande, pero es muy luminoso.', en: 'Yes, there\'s a lift, and it\'s furnished. My flat isn\'t very big, but it\'s very bright.', pic: '🛋️☀️' },
  { w: 'sophie', es: 'Desde enero busco un piso de dos habitaciones cerca del metro... ¡y por fin lo tengo! Está enfrente del mercado y no está lejos de tu casa.', en: 'Since January I\'ve been looking for a two-bedroom flat near the metro... and at last I\'ve got one! It\'s behind the market and it isn\'t far from your place.' },
  { w: 'h', es: '¿Y cuándo vienes?', en: 'And when are you coming?' },
  { w: 'sophie', es: 'El uno de abril. ¡Y el sábado voy a ir a la gymkhana del barrio con Kate y Tom!', en: 'On the first of April. And on Saturday I\'m going to go to the neighbourhood gymkhana with Kate and Tom!', pic: '🏆' },
  { stage: ['flat', ['conchi', 'felix', 'irene', 'h'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'A las siete llaman a la puerta. Son Conchi y Félix. Conchi lleva sus botas rojas de bailar.', en: 'At seven there\'s a knock at the door. It\'s Conchi and Félix. Conchi is wearing her red dancing boots.', pic: '👢' },
  { w: 'conchi', es: '¡Hola, chicos! ¡Tenemos una noticia! ¡Félix y yo nos casamos!', en: 'Hi, you two! We\'ve got some news! Félix and I are getting married!', pic: '💍' },
  { w: 'irene', es: '¿De verdad? ¡Enhorabuena! ¿Cuándo es la boda?', en: 'Really? Congratulations! When is the wedding?' },
  { w: 'felix', es: 'El quince de mayo, el día de San Isidro. Aquí tenéis la invitación.', en: 'On the fifteenth of May, San Isidro\'s day. Here\'s the invitation.', pic: '💌', do: () => Form.show(W8_INVITACION) },
  { w: 'conchi', es: '¡Mira! «Conchi y Félix se casan. El quince de mayo, a las doce. ¡Os esperamos!»', en: 'Look! "Conchi and Félix are getting married. The fifteenth of May, at twelve. We look forward to seeing you!"' },
  { w: 'h', es: '¡Qué bonita! Pero... ¿por qué os casáis en mayo?', en: 'How lovely! But... why are you getting married in May?' },
  { w: 'felix', es: 'Porque en mayo no hace ni frío ni calor. ¡Y en la Pradera de San Isidro se baila toda la noche!', en: 'Because in May it isn\'t cold or hot. And at the San Isidro meadow people dance all night!', pic: '💃🕺', do: () => Form.hide() },
  { w: 'conchi', es: 'Félix baila tan bien como yo. ¡Bueno, casi! Ja, ja.', en: 'Félix dances as well as I do. Well, almost! Ha ha.' },
  { w: 'irene', es: 'Conchi, ¿y tú vas a ir a Valencia?', en: 'Conchi, and are you going to go to Valencia?' },
  { w: 'conchi', es: 'No, nosotros no vamos a ir. ¡Tenemos que preparar la boda!', en: 'No, we\'re not going to go. We have to plan the wedding!' },
  { stage: ['flat', ['amparo', 'irene', 'h'], 'Calle de las Flores, 12'] },
  { w: 'amparo', es: '¡{name}! Ya tengo los billetes del tren. Los compro por internet: ¡soy una abuela moderna! Mira.', en: '{name}! I\'ve got the train tickets. I buy them online: I\'m a modern grandma! Look.', pic: '📱🎫', do: () => Form.show(W8_BILLETE) },
  { w: 'amparo', es: 'De Madrid-Puerta de Atocha a Valencia. Mañana, miércoles, a las nueve en punto. Coche cinco. Siete viajeros.', en: 'From Madrid-Puerta de Atocha to Valencia. Tomorrow, Wednesday, at nine o\'clock sharp. Carriage five. Seven passengers.' },
  { w: 'amparo', es: 'Mañana Andrés lleva las maletas a la estación en su coche. ¡Son muchas maletas!', en: 'Tomorrow Andrés is taking the suitcases to the station in his car. There are a lot of suitcases!', pic: '🚗🧳' },
  { w: 'h', es: '¿A qué hora quedamos en la estación?', en: 'What time shall we meet at the station?' },
  { w: 'amparo', es: 'A las ocho y media, delante de las taquillas. ¡Y Manolo tiene que llegar a la hora! Siempre llega tarde: es muy impuntual.', en: 'At half past eight, in front of the ticket offices. And Manolo has to be on time! He\'s always late: he\'s very unpunctual.', do: () => Form.hide() },
  { stage: ['night', ['h', 'z'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'Por la noche. {name} duerme. La maleta está abierta en el suelo, al lado de la cama.', en: 'At night. {name} is asleep. The suitcase is open on the floor, next to the bed.', pic: '🌙🧳' },
  { w: 'n', es: 'Zeta mira la maleta. Mira las camisetas, el jersey... ¡Qué blando!', en: 'Zeta looks at the suitcase. She looks at the T-shirts, the jumper... How soft!', pic: '🐈👀' },
  { w: 'n', es: 'Y... ¡hop! Zeta salta dentro de la maleta, encima del jersey. Nadie la ve.', en: 'And... hop! Zeta jumps into the suitcase, onto the jumper. Nobody sees her.', pic: '🐈🧳' },
];

// ---------------- Episode 4 · Rumbo a Valencia (Wednesday 18 March: Atocha 8:30 → the AVE → Valencia 11:00 → the Turia gardens → the Ofrenda) ----------------
// El test de la revista (Escena with people cards): Martina reads «¿Cómo eres?» → who is it?
const w8Fam = ids => ids.map((id, i) => ({ id, p: W3_FAMILY[id], label: CHARS[id].n, x: 12 + i * (76 / (ids.length - 1)), y: 52 }));
const W8_TEST = {
  who: 'martina', bg: 'tren', board: 'campo', scene: 'tren', face: '📖',
  intro: 'Un test de mi revista: «¿Cómo eres?». Escucha y toca: ¿quién es?', introEn: 'A quiz from my magazine: "What are you like?". Listen and tap: who is it?',
  wrong: '¡No! Escucha otra vez.', wrongEn: 'No! Listen again.',
  rounds: [
    { say: 'Es muy callado y le encantan las redes sociales. Es alto y tiene el pelo rizado.', en: 'He\'s very quiet and he loves social media. He\'s tall and he has curly hair.', target: 'nico',
      things: w8Fam(['manolo', 'nico', 'andres', 'amparo']), yes: '¡Nico! Ja, ja. Nico, ¡deja el móvil!', yesEn: 'Nico! Ha ha. Nico, put your phone down!' },
    { say: 'Es bajo, un poco gordito y lleva bigote y gafas. Dice mentiras, pero es muy simpático.', en: 'He\'s short, a bit chubby and he has a moustache and glasses. He tells lies, but he\'s very nice.', target: 'manolo',
      things: w8Fam(['andres', 'rocio', 'manolo', 'nico']), yes: '¡El abuelo! Abuelo, eres un mentiroso muy simpático.', yesEn: 'Grandad! Grandad, you\'re a very nice liar.' },
    { say: 'Siempre dice la verdad: es muy sincera. ¡A veces, demasiado!', en: 'She always tells the truth: she\'s very honest. Sometimes, too honest!', target: 'martina',
      things: w8Fam(['rocio', 'amparo', 'martina', 'nico']), yes: '¡Soy yo! Ja, ja. Es verdad: soy muy sincera.', yesEn: 'It\'s me! Ha ha. It\'s true: I\'m very honest.' },
    { say: 'Es rubio y tiene los ojos azules. Es muy fuerte y nunca está cansado: hace ciclismo, atletismo... ¡de todo!', en: 'He\'s blond and has blue eyes. He\'s very strong and he\'s never tired: he does cycling, athletics... everything!', target: 'andres',
      things: w8Fam(['manolo', 'nico', 'andres', 'rocio']), yes: '¡Papá! Es más fuerte que todos.', yesEn: 'Dad! He\'s stronger than everyone.' },
    { say: 'Es bastante seria y muy trabajadora. Es limpia y agradable, pero un poco pesimista: siempre piensa que va a llover.', en: 'She\'s quite serious and very hard-working. She\'s clean and pleasant, but a bit pessimistic: she always thinks it\'s going to rain.', target: 'rocio',
      things: w8Fam(['amparo', 'martina', 'rocio', 'andres']), yes: '¡Mamá! Mira, ¡lleva un paraguas en la maleta! Ja, ja.', yesEn: 'Mum! Look, she\'s got an umbrella in her suitcase! Ha ha.' },
    { say: 'Y el último: es pequeña y gris. Es muy independiente y muy traviesa. ¡Y duerme catorce horas al día!', en: 'And the last one: she\'s small and grey. She\'s very independent and very naughty. And she sleeps fourteen hours a day!', target: 'zeta',
      things: [...w8Fam(['amparo', 'martina', 'rocio']), { id: 'zeta', pic: '🐈', size: 2.6, label: 'Zeta', x: 88, y: 52 }], yes: '¡Es Zeta! Pero Zeta está en Madrid, con Irene...', yesEn: 'It\'s Zeta! But Zeta is in Madrid, with Irene...' },
  ],
  end: '¡Qué test tan divertido!', endEn: 'What a fun quiz!',
};
// La carrera (new Carrera kit): Nico says who is faster → tap the runners in the order they finish
const W8_CARRERA = {
  who: 'nico', face: '🏁', bg: 'turia',
  intro: '¡Hola, Valencia! Soy Nico y esta es la carrera de la familia. Escucha y toca: ¿quién llega primero?', introEn: 'Hello, Valencia! I\'m Nico and this is the family race. Listen and tap: who gets there first?',
  wrong: 'No, no. Escucha otra vez.', wrongEn: 'No, no. Listen again.',
  rounds: [
    { title: 'atletismo', pic: '🏃', runners: ['martina', 'alba', 'andres'], order: ['andres', 'alba', 'martina'],
      say: 'Alba corre más rápido que Martina. Pero Andrés es más rápido que Alba.', en: 'Alba runs faster than Martina. But Andrés is faster than Alba.',
      yes: '¡Eso es! Primero, Andrés; segunda, Alba; y tercera, Martina.', yesEn: 'That\'s it! First, Andrés; second, Alba; and third, Martina.' },
    { title: 'ciclismo', pic: '🚴', runners: ['manolo', 'luis', 'rocio', 'sara'], order: [['luis', 'sara'], 'rocio', 'manolo'],
      say: 'Luis va en bici tan rápido como Sara: ¡llegan juntos! Rocío es más lenta que ellos. Y el abuelo es el más lento.', en: 'Luis cycles as fast as Sara: they arrive together! Rocío is slower than them. And Grandad is the slowest.',
      yes: '¡Muy bien! El abuelo es más lento que una tortuga. Ja, ja.', yesEn: 'Very good! Grandad is slower than a tortoise. Ha ha.' },
    { title: 'la última carrera', pic: '🏃', runners: ['amparo', 'h', 'alba', 'andres'], order: [['h', 'andres'], 'alba', 'amparo'],
      say: '¡Ahora corre {name}! {name} corre tan rápido como Andrés. Alba corre menos que ellos, pero más que la abuela.', en: 'Now {name} is running! {name} runs as fast as Andrés. Alba runs less fast than them, but faster than Grandma.',
      yes: '¡Empate! {name} y Andrés llegan juntos. ¡Qué rápid{o|a}!', yesEn: 'A draw! {name} and Andrés arrive together. How fast!' },
  ],
  end: '¡Fin de la carrera! Y el premio es... ¡un helado para todos!', endEn: 'End of the race! And the prize is... an ice cream for everyone!',
};
SCRIPTS.w8e4 = [
  { stage: ['atocha', ['amparo', 'rocio', 'andres', 'h'], '09:00 AVE VALENCIA · VÍA 5'] },
  { w: 'n', es: 'Miércoles, dieciocho de marzo. Son las ocho y media. La estación de Atocha está llena de gente.', en: 'Wednesday, the eighteenth of March. It\'s half past eight. Atocha station is full of people.', pic: '🚉' },
  { w: 'n', es: 'Por los altavoces: «El tren a Sevilla sale a las nueve y cinco. El tren a Barcelona sale a las nueve y diez. El tren a Málaga sale a las nueve y veinticinco».', en: 'Over the loudspeakers: "The train to Sevilla leaves at five past nine. The train to Barcelona leaves at ten past nine. The train to Málaga leaves at twenty-five past nine."', pic: '📢' },
  { w: 'n', es: 'En el centro de la estación hay un jardín con palmeras y plantas. ¡Hace calor como en la playa!', en: 'In the middle of the station there\'s a garden with palm trees and plants. It\'s as warm as at the beach!', pic: '🌴' },
  { w: 'amparo', es: 'Ya estamos todos: Rocío, Andrés, los niños, {name}... ¿Y Manolo? ¿Dónde está Manolo?', en: 'We\'re all here: Rocío, Andrés, the kids, {name}... And Manolo? Where\'s Manolo?' },
  { w: 'amparo', es: '¿Qué hora es? ¡Son las nueve menos veinticinco!', en: 'What time is it? It\'s twenty-five to nine!' },
  { w: 'rocio', es: 'Mamá, tranquila. Papá siempre llega tarde, pero siempre llega.', en: 'Mum, relax. Dad is always late, but he always gets here.' },
  { w: 'n', es: 'Son las nueve menos veinte. Las nueve menos diez. ¡Y Manolo no llega!', en: 'It\'s twenty to nine. Ten to nine. And Manolo still isn\'t here!', pic: '⏱️' },
  { w: 'n', es: 'Son las nueve menos dos minutos. ¡Manolo llega corriendo con su maleta gris!', en: 'It\'s two minutes to nine. Manolo arrives running with his grey suitcase!', pic: '🏃‍♂️🧳' },
  { w: 'amparo', es: '¡Manolo! ¡Siempre eres impuntual! ¡El tren sale dentro de dos minutos!', en: 'Manolo! You\'re always late! The train leaves in two minutes!' },
  { w: 'manolo', es: '¡Hoy no es culpa mía! Hay obras en la calle de Atocha. Y hoy camino, como dice Marisa. ¡Ay! Me duelen las piernas.', en: 'It\'s not my fault today! There are road works on the Calle de Atocha. And today I\'m walking, like Marisa says. Ow! My legs hurt.' },
  { stage: ['tren', ['amparo', 'manolo', 'h'], 'lluvia'] },
  { w: 'n', es: 'En el AVE, en el coche cinco. Por la ventana se ve Madrid. Llueve otra vez.', en: 'On the AVE, in carriage five. You can see Madrid through the window. It\'s raining again.', pic: '🚄🌧️' },
  { w: 'manolo', es: 'Me encanta el tren. El tren es más rápido que el coche y es más cómodo que el autobús.', en: 'I love the train. The train is faster than the car and more comfortable than the bus.', pic: '🚄🚗🚌' },
  { w: 'amparo', es: 'El avión es más rápido que el tren, ¿no?', en: 'The plane is faster than the train, isn\'t it?', pic: '✈️' },
  { w: 'manolo', es: 'Sí, pero el tren es mejor. En el tren puedes caminar, leer, comer... ¡y dormir!', en: 'Yes, but the train is better. On the train you can walk, read, eat... and sleep!' },
  { w: 'amparo', es: '{name}, ¿qué te gusta más, Madrid o Valencia?', en: '{name}, what do you like more, Madrid or Valencia?' },
  { w: 'h', es: 'Madrid es más grande que Valencia, pero Valencia está más cerca del mar.', en: 'Madrid is bigger than Valencia, but Valencia is nearer the sea.', tu: 1 },
  { w: 'amparo', es: '¡Y en Valencia hace más calor que en Madrid! Mira, ya no llueve.', en: 'And in Valencia it\'s warmer than in Madrid! Look, it isn\'t raining any more.' },
  { stage: ['tren', ['amparo', 'manolo', 'h'], 'campo'] },
  { w: 'n', es: 'El tren pasa por La Mancha. Aquí no llueve: el cielo está despejado. Hay campos verdes y molinos.', en: 'The train goes through La Mancha. It isn\'t raining here: the sky is clear. There are green fields and windmills.', pic: '🌾☀️' },
  { w: 'manolo', es: 'Voy a la cafetería del tren. ¿Quién quiere algo?', en: 'I\'m going to the train\'s café. Who wants something?' },
  { w: 'amparo', es: '¡Manolo! ¿Y tu dieta?', en: 'Manolo! What about your diet?' },
  { w: 'manolo', es: 'Un café no engorda. ¡{name}, ven conmigo!', en: 'A coffee doesn\'t make you fat. {name}, come with me!' },
  { stage: ['tren', ['camarero', 'manolo', 'h'], 'campo'] },
  { w: 'camarero', es: 'Buenos días. ¿Qué os pongo?', en: 'Good morning. What can I get you?' },
  { w: 'manolo', es: '¿Me pones un café con leche y un cruasán, por favor?', en: 'Can I have a white coffee and a croissant, please?', pic: '☕🥐' },
  { w: 'h', es: 'Y para mí, un zumo de naranja. ¿Cuánto es?', en: 'And for me, an orange juice. How much is it?', pic: '🧃' },
  { w: 'camarero', es: 'Son seis euros con cincuenta. ¿En efectivo o con tarjeta?', en: 'That\'s six euros fifty. Cash or card?' },
  { w: 'manolo', es: 'Con tarjeta. ¡Y no le digas nada a Amparo del cruasán! Ja, ja.', en: 'By card. And don\'t say anything to Amparo about the croissant! Ha ha.', pic: '💳🤫' },
  { stage: ['tren', ['rocio', 'martina', 'manolo', 'h'], 'campo'] },
  { w: 'martina', es: 'Mamá, no me encuentro bien. Me duele la tripa y tengo náuseas.', en: 'Mum, I don\'t feel well. My tummy hurts and I feel sick.', pic: '🤢' },
  { w: 'rocio', es: '¿Te duele mucho? Estás mareada: es el tren. Hay que beber mucha agua. Toma: el agua está fresquita.', en: 'Does it hurt a lot? You\'re travel-sick: it\'s the train. You need to drink lots of water. Here: the water is nice and cool.', pic: '💧' },
  { w: 'n', es: 'Martina bebe agua y mira por la ventana. Fuera, los campos pasan muy rápido. ¡El tren no es nada lento!', en: 'Martina drinks some water and looks out of the window. Outside, the fields go by very fast. The train isn\'t slow at all!', pic: '🚄🌾' },
  { w: 'manolo', es: 'Yo estoy resfriado y tengo tos. Rocío, ¿tienes algo para la tos?', en: 'I\'ve got a bit of a cold and a cough. Rocío, have you got anything for a cough?' },
  { w: 'rocio', es: 'Soy médica, papá: ¡siempre tengo algo! Toma este jarabe.', en: 'I\'m a doctor, Dad: I always have something! Take this syrup.', pic: '🧴' },
  { w: 'manolo', es: '¿Y cuándo lo tengo que tomar?', en: 'And when do I have to take it?' },
  { w: 'rocio', es: 'Cada ocho horas. Y en Madrid tienes que ir al médico, ¿eh?', en: 'Every eight hours. And in Madrid you have to go to the doctor, OK?' },
  { w: 'amparo', es: 'A mi nieta le duele la tripa y mi marido tiene tos. ¡Qué viaje! Ja, ja.', en: 'My granddaughter has a tummy ache and my husband has a cough. What a journey! Ha ha.' },
  { stage: ['tren', ['martina', 'nico', 'h'], 'campo'] },
  { w: 'n', es: 'De vuelta en el asiento. Nico mira el móvil. Martina lee una revista.', en: 'Back in their seats. Nico is looking at his phone. Martina is reading a magazine.', pic: '📱📖' },
  { w: 'h', es: 'Nico, ¿tienes planes para esta noche?', en: 'Nico, have you got any plans for tonight?', tu: 1 },
  { w: 'nico', es: 'Sí, voy a hacer fotos de las fallas para mis redes sociales. ¡Tengo mil seguidores!', en: 'Yes, I\'m going to take photos of the fallas for my social media. I\'ve got a thousand followers!', pic: '📸' },
  { w: 'martina', es: '¡{name}! En mi revista hay un test: «¿Cómo eres?». ¡Vamos a jugar!', en: '{name}! In my magazine there\'s a quiz: "What are you like?". Let\'s play!', pic: '📖' },
  { run: 'test8' },
  { stage: ['tren', ['martina', 'nico', 'h'], 'mar'] },
  { w: 'n', es: 'En ese momento, arriba, en la maleta de {name}...', en: 'At that moment, up above, in {name}\'s suitcase...', pic: '🧳' },
  { w: 'z', es: '¡Miau!', en: 'Miaow!', pic: '🐈' },
  { w: 'martina', es: '¿Qué es eso? ¡La maleta de {name} hace «miau»!', en: 'What\'s that? {name}\'s suitcase is going "miaow"!', pic: '😮' },
  { w: 'n', es: '{name} abre la maleta. Encima del jersey, una gata gris mira a todos... muy tranquila.', en: '{name} opens the suitcase. On top of the jumper, a grey cat looks at everyone... very calmly.', pic: '🐈🧳' },
  { w: 'h', es: '¡Zeta! ¿Qué haces aquí? ¡Inés dice: nada de viajes, nada de ruido!', en: 'Zeta! What are you doing here? Inés says: no trips, no noise!' },
  { w: 'nico', es: 'Ja, ja. ¡Qué traviesa! Es más independiente que tú.', en: 'Ha ha. How naughty! She\'s more independent than you.' },
  { w: 'n', es: 'Suena el móvil. Es Irene.', en: 'The phone rings. It\'s Irene.', pic: '📱' },
  { w: 'irene', es: '¡{name}! ¡Zeta no está! ¡No está en casa! ¡No está en la azotea!', en: '{name}! Zeta isn\'t here! She isn\'t at home! She isn\'t on the roof terrace!', pic: '😱' },
  { w: 'h', es: 'Tranquila, Irene. Zeta está aquí, en el tren. ¡En mi maleta!', en: 'Relax, Irene. Zeta is here, on the train. In my suitcase!' },
  { w: 'irene', es: '¿En tu maleta? ¡Qué gata! Oye, y otra cosa: anoche, a las diez, el gato negro está en la azotea, delante de la puerta del trastero.', en: 'In your suitcase? What a cat! Listen, and another thing: last night, at ten, the black cat is on the roof terrace, in front of the storeroom door.', pic: '🐈‍⬛🚪' },
  { w: 'irene', es: '¡Toda la noche, con la lluvia! No se mueve. ¿Qué busca allí?', en: 'All night, in the rain! He doesn\'t move. What is he looking for there?', pic: '🐈‍⬛🌧️', clue: 'w8c2' },
  { w: 'h', es: 'No sé... ¿Busca a Zeta?', en: 'I don\'t know... Is he looking for Zeta?' },
  { w: 'n', es: 'Por la ventana se ve el mar. El cielo está despejado. ¡Ya están en Valencia!', en: 'Through the window you can see the sea. The sky is clear. They\'re in Valencia already!', pic: '🌊☀️' },
  { stage: ['valencia', ['luis', 'sara', 'alba', 'h'], 'VALÈNCIA · LES FALLES'] },
  { w: 'n', es: 'Son las once. En Valencia está soleado y hace veinte grados. En la calle hay música, flores y una falla enorme.', en: 'It\'s eleven o\'clock. In Valencia it\'s sunny and twenty degrees. In the street there\'s music, flowers and an enormous falla.', pic: '☀️🎭' },
  { w: 'luis', es: '¡Bienvenidos a Valencia! ¡Mamá, papá! ¡Hola a todos!', en: 'Welcome to Valencia! Mum, Dad! Hello everyone!' },
  { w: 'sara', es: '¡Qué bien! ¡Ya estáis aquí! ¿Qué tal el viaje?', en: 'Great! You\'re here at last! How was the journey?' },
  { w: 'alba', es: '¡Hola, {name}! ¿Te acuerdas de mí? Me llamo Alba, la prima de Martina. Ya tengo diez años. ¿Y tú?', en: 'Hi, {name}! Do you remember me? My name is Alba, Martina\'s cousin. I\'m ten now. And you?' },
  { w: 'h', es: 'Yo me llamo {name}. Encantad{o|a}, Alba.', en: 'My name is {name}. Nice to meet you, Alba.' },
  { w: 'alba', es: '¡Una gata! ¡Qué bonita! ¿Cómo se llama? ¡Yo la cuido!', en: 'A cat! How pretty! What\'s her name? I\'ll look after her!', pic: '🐈😍' },
  { w: 'h', es: 'Se llama Zeta. Es muy traviesa. ¡Viaja en mi maleta! ¿Te encantan los gatos, Alba?', en: 'Her name is Zeta. She\'s very naughty. She travels in my suitcase! Do you love cats, Alba?' },
  { w: 'alba', es: '¡Sí, me encantan! Y los caballos. Pero mis padres prefieren los perros.', en: 'Yes, I love them! And horses. But my parents prefer dogs.' },
  { w: 'luis', es: 'En casa, la gata no puede salir: en la calle hay mucho ruido y muchos petardos.', en: 'At home, the cat can\'t go out: in the street there\'s a lot of noise and lots of firecrackers.', pic: '🧨' },
  { stage: ['valencia', ['remedios', 'h'], 'VALÈNCIA · LES FALLES'] },
  { w: 'n', es: 'En el portal, una señora mayor mira a {name}. Es Remedios, la vecina de Luis. Sabe todo de todos.', en: 'At the front door, an elderly lady looks at {name}. It\'s Remedios, Luis\'s neighbour. She knows everything about everyone.', pic: '👵🏻👀' },
  { w: 'remedios', es: '¡Hola, hola! Tú eres nuev{o|a}, ¿no? Yo me llamo Remedios. ¿Cómo te llamas?', en: 'Hello, hello! You\'re new, aren\'t you? My name is Remedios. What\'s your name?' },
  { w: 'h', es: 'Me llamo {name}. Encantad{o|a}.', en: 'My name is {name}. Nice to meet you.' },
  { w: 'remedios', es: 'Encantada. Me apellido García, como media Valencia. ¿De dónde eres? ¿Cuántos años tienes? ¿A qué te dedicas? ¿Estás casad{o|a}?', en: 'Nice to meet you. My surname is García, like half of Valencia. Where are you from? How old are you? What do you do? Are you married?', rate: 1.5 },
  { w: 'h', es: 'Perdone, no entiendo. ¿Puede hablar más despacio, por favor?', en: 'Sorry, I don\'t understand. Can you speak more slowly, please? (formal)' },
  { w: 'remedios', es: 'Ay, perdona. Siempre hablo muy rápido. ¿De dónde eres?', en: 'Oh, sorry. I always speak very fast. Where are you from?' },
  { w: 'h', es: 'Soy {nat}. Vivo en Madrid.', en: 'I\'m {natEn}. I live in Madrid.' },
  { w: 'remedios', es: '¿Y dónde vives en Madrid? ¿Cuántos años tienes? ¿A qué te dedicas?', en: 'And where do you live in Madrid? How old are you? What do you do?' },
  { w: 'h', es: 'Vivo en Lavapiés. Tengo {ageW} años. Soy {job}. Trabajo en el centro.', en: 'I live in Lavapiés. I\'m {age}. I\'m a {jobEn}. I work in the centre.' },
  { w: 'remedios', es: '¿Qué lenguas hablas? ¿Tienes correo electrónico? ¿Tienes novi{a|o}?', en: 'What languages do you speak? Have you got email? Have you got a girlfriend / boyfriend?' },
  { w: 'h', es: 'Hablo inglés y un poco de español. Y... ¡eso es un secreto! ¿Y usted? ¿De dónde es? ¿A qué se dedica?', en: 'I speak English and a bit of Spanish. And... that\'s a secret! And you? Where are you from? What do you do? (formal)' },
  { w: 'remedios', es: 'Soy valenciana, de Valencia de toda la vida. Ya no trabajo: estoy jubilada. Y soy bastante tranquila y muy trabajadora. Ja, ja.', en: 'I\'m from Valencia, Valencia born and bred. I don\'t work any more: I\'m retired. And I\'m quite calm and very hard-working. Ha ha.' },
  { w: 'h', es: '¿Y dónde vive usted?', en: 'And where do you live? (formal)' },
  { w: 'remedios', es: 'Aquí, en el primero. Todos los días estoy en el portal desde las diez hasta la una. ¡Lo sé todo de todos!', en: 'Here, on the first floor. Every day I\'m at the front door from ten until one. I know everything about everyone!', pic: '👵🏻👀' },
  { w: 'remedios', es: 'Mira: en el segundo viven Paolo y Francesca. Él es italiano y ella es italiana. En casa hablan italiano, pero ella habla muy bien español.', en: 'Look: on the second floor live Paolo and Francesca. He\'s Italian and she\'s Italian. At home they speak Italian, but she speaks Spanish very well.', pic: '🇮🇹' },
  { w: 'remedios', es: 'En el tercero vive un chico francés con su novia, que es francesa. Y en el cuarto, una familia marroquí. ¡Muy simpáticos!', en: 'On the third floor there\'s a French boy with his girlfriend, who is French. And on the fourth, a Moroccan family. Very nice!', pic: '🇫🇷🇲🇦' },
  { w: 'remedios', es: 'Y tu amiga Sara es muy simpática y un poco habladora. ¡Como yo! Ja, ja.', en: 'And your friend Sara is very nice and a bit chatty. Like me! Ha ha.' },
  { w: 'remedios', es: 'Bueno, me voy: riego las plantas todos los días a la una. ¡Hasta luego!', en: 'Right, I\'m off: I water the plants every day at one. See you later!', pic: '🪴' },
  { w: 'h', es: '¡Hasta luego, Remedios! ¡Qué señora tan cotilla! Ja, ja.', en: 'See you later, Remedios! What a nosy lady! Ha ha.' },
  { stage: ['valencia', ['sara', 'h', 'amparo'], 'MERCADO CENTRAL'] },
  { w: 'n', es: 'Antes de comer, Sara lleva a {name} y a Amparo al Mercado Central. ¡Es enorme y muy bonito!', en: 'Before lunch, Sara takes {name} and Amparo to the Mercado Central. It\'s enormous and very beautiful!', pic: '🏛️🍅' },
  { w: 'sara', es: 'Mañana hago paella. Necesito tomates, judías verdes y arroz. Durante las Fallas todo el mundo hace paella.', en: 'Tomorrow I\'m making paella. I need tomatoes, green beans and rice. During Las Fallas everyone makes paella.', pic: '🥘' },
  { w: 'sara', es: 'Hola, buenos días. ¿Cuánto cuestan los tomates?', en: 'Hello, good morning. How much are the tomatoes?' },
  { w: 'n', es: 'El frutero dice: «Dos euros el kilo».', en: 'The greengrocer says: "Two euros a kilo."' },
  { w: 'sara', es: 'Quiero un kilo de tomates y medio kilo de judías verdes. ¿Y cuánto vale el azafrán?', en: 'I\'d like a kilo of tomatoes and half a kilo of green beans. And how much is the saffron?', pic: '⚖️' },
  { w: 'n', es: '«Cinco euros la cajita. ¿Algo más?».', en: '"Five euros a little box. Anything else?"' },
  { w: 'sara', es: 'No, nada más, gracias.', en: 'No, nothing else, thanks.' },
  { w: 'amparo', es: 'Aquí la fruta es más barata que en Madrid. ¡Y menos cara que en el súper!', en: 'The fruit here is cheaper than in Madrid. And less expensive than at the supermarket!' },
  { w: 'h', es: 'No conozco este mercado. ¡Es más grande que el mercado de Lavapiés!', en: 'I don\'t know this market. It\'s bigger than the Lavapiés market!' },
  { stage: ['valencia', ['camarero', 'luis', 'manolo', 'h'], 'RESTAURANTE · MENÚ DEL DÍA'] },
  { w: 'n', es: 'Es la una. ¡Hora de comer! Luis lleva a todos a un restaurante al lado de su casa.', en: 'It\'s one o\'clock. Lunchtime! Luis takes everyone to a restaurant next to his house.', pic: '🍽️' },
  { w: 'luis', es: 'Hola, buenas. Una mesa para diez, por favor.', en: 'Hello. A table for ten, please.' },
  { w: 'camarero', es: 'Lo siento, en la terraza no hay sitio. ¿Dentro está bien? Hoy tenemos muchos clientes.', en: 'Sorry, there\'s no room on the terrace. Is inside OK? We\'ve got lots of customers today.' },
  { w: 'manolo', es: 'Sí, sí. ¿Me traes la carta, por favor?', en: 'Yes, yes. Can you bring me the menu, please?' },
  { w: 'camarero', es: 'Hoy hay menú del día: catorce euros. De primero, ensalada o sopa. De segundo, merluza a la plancha, pollo al horno o filete con patatas. Y de postre, tarta de manzana o fruta.', en: 'Today there\'s a set menu: fourteen euros. For starters, salad or soup. For the main course, grilled hake, roast chicken or steak and chips. And for dessert, apple tart or fruit.', pic: '📋' },
  { w: 'manolo', es: '¿Qué me recomiendas?', en: 'What do you recommend?' },
  { w: 'camarero', es: 'Te recomiendo el plato del día: el pollo al horno. Es el plato favorito de los clientes.', en: 'I recommend the dish of the day: the roast chicken. It\'s the customers\' favourite dish.', pic: '🍗' },
  { w: 'manolo', es: 'Vale. Yo pido la sopa de primero y el pollo de segundo. ¿Y tú qué pides, {name}?', en: 'OK. I\'ll have the soup to start and the chicken for my main. And what are you having, {name}?', ch: [
    { es: 'Pido la ensalada y la merluza a la plancha.', en: 'I\'ll have the salad and the grilled hake.', r: [{ w: 'camarero', es: 'Muy bien. La merluza es muy fresca.', en: 'Very good. The hake is very fresh.' }] },
    { es: 'Pido la sopa y el filete con patatas.', en: 'I\'ll have the soup and the steak and chips.', r: [{ w: 'camarero', es: 'Muy bien. ¡Un plato fuerte!', en: 'Very good. A hearty dish!' }] },
  ] },
  { w: 'luis', es: 'Nosotros pedimos el menú también. Alba siempre pide tortilla, y Martina y Nico piden lo mismo que ella.', en: 'We\'re having the set menu too. Alba always orders tortilla, and Martina and Nico order the same as her.' },
  { w: 'camarero', es: 'Para los niños, tenemos tortilla de verduras. ¿Y qué pedís para beber?', en: 'For the kids, we\'ve got vegetable tortilla. And what are you having to drink?' },
  { w: 'amparo', es: 'Para beber, agua, por favor. Y unas aceitunas para los niños: les gustan mucho las cosas saladas.', en: 'To drink, water, please. And some olives for the kids: they really like salty things.', pic: '💧🫒' },
  { w: 'manolo', es: 'Y para mí, una cerveza... pequeña. ¿Qué dices, Amparo? ¡Es una bebida muy sana! Ja, ja.', en: 'And for me, a beer... a small one. What\'s that, Amparo? It\'s a very healthy drink! Ha ha.', pic: '🍺' },
  { w: 'amparo', es: 'Digo que tu dieta... ¡ay, Manolo! Los médicos dicen que no.', en: 'I\'m saying that your diet... oh, Manolo! The doctors say no.' },
  { w: 'h', es: 'Perdona, ¿dónde están los servicios?', en: 'Excuse me, where are the toilets?' },
  { w: 'camarero', es: 'Al fondo a la derecha, detrás de la barra.', en: 'At the back on the right, behind the bar.', pic: '🚻' },
  { w: 'n', es: 'El primer plato llega muy rápido. Todos comen y hablan a la vez.', en: 'The first course comes very quickly. Everyone eats and talks at the same time.', pic: '🥗🍲' },
  { w: 'camarero', es: '¿Coméis aquí a menudo?', en: 'Do you eat here often?' },
  { w: 'luis', es: 'Sí, comemos aquí casi siempre los domingos. ¡Es el mejor restaurante del barrio!', en: 'Yes, we almost always eat here on Sundays. It\'s the best restaurant in the neighbourhood!' },
  { w: 'manolo', es: 'En Valencia se come muy bien: tapas, pinchos, bocadillos... ¡Y mañana, paella!', en: 'In Valencia you eat really well: tapas, pinchos, sandwiches... And tomorrow, paella!', pic: '🍢🥖🥘' },
  { w: 'alba', es: '¡Y el mes que viene es mi cumpleaños! Quiero una tarta de chocolate.', en: 'And next month it\'s my birthday! I want a chocolate cake.', pic: '🎂' },
  { w: 'h', es: 'Todo muy bueno, gracias. ¿Me traes la cuenta, por favor?', en: 'Everything was very good, thanks. Can you bring me the bill, please?' },
  { w: 'camarero', es: 'Son ciento cuarenta euros. ¿Pagáis con tarjeta de crédito o de débito?', en: 'That\'s a hundred and forty euros. Are you paying by credit or debit card?', pic: '🧾' },
  { w: 'luis', es: '¡Pago yo! Bueno... este mes tengo muchas facturas. Papá, ¿me haces una transferencia? Ja, ja.', en: 'I\'ll pay! Well... I\'ve got lots of bills this month. Dad, will you send me a bank transfer? Ha ha.' },
  { w: 'manolo', es: '¿Una transferencia? ¡Yo solo pago en efectivo! Toma: veinte euros.', en: 'A bank transfer? I only pay in cash! Here: twenty euros.', pic: '💶' },
  { w: 'h', es: 'Gracias por todo.', en: 'Thanks for everything.' },
  { w: 'camarero', es: 'De nada. ¡Felices Fallas!', en: 'You\'re welcome. Happy Fallas!' },
  { stage: ['turia', ['luis', 'sara', 'nico', 'h'], 'EL JARDÍN DEL TURIA'] },
  { w: 'n', es: 'Por la tarde, el jardín del Turia. Es un río sin agua: ahora es un parque muy largo, con árboles, fuentes y campos de fútbol.', en: 'In the afternoon, the Turia gardens. It\'s a river with no water: now it\'s a very long park, with trees, fountains and football pitches.', pic: '🌳⚽' },
  { w: 'luis', es: 'Aquí la gente corre, va en bici, juega al fútbol... Yo vengo todos los sábados con mi bici.', en: 'Here people run, cycle, play football... I come every Saturday with my bike.', pic: '🚴' },
  { w: 'sara', es: 'Y al final del jardín está la Ciudad de las Artes y las Ciencias. ¡Es más moderna que todo Madrid! Ja, ja.', en: 'And at the end of the gardens is the City of Arts and Sciences. It\'s more modern than the whole of Madrid! Ha ha.', pic: '🏛️' },
  { w: 'nico', es: '¡Vamos a hacer una carrera! Yo soy el comentarista.', en: 'Let\'s have a race! I\'m the commentator.', pic: '🎙️' },
  { run: 'carrera8' },
  { stage: ['turia', ['andres', 'h'], 'EL JARDÍN DEL TURIA'] },
  { w: 'h', es: '¡Soy tan rápid{o|a} como tú!', en: 'I\'m as fast as you!', tu: 1 },
  { w: 'andres', es: 'Ja, ja. ¡Sí! Pero yo soy más fuerte. ¡Mañana vamos a correr otra vez!', en: 'Ha ha. Yes! But I\'m stronger. Tomorrow we\'re going to run again!' },
  { stage: ['valencia', ['luis', 'alba', 'h'], 'LA OFRENDA'] },
  { w: 'n', es: 'Por la noche, desde el balcón de Luis. La calle está llena de falleras con flores. Están llevando flores a la Virgen.', en: 'At night, from Luis\'s balcony. The street is full of falleras with flowers. They\'re taking flowers to the Virgin.', pic: '💐👗' },
  { w: 'alba', es: '¡Mira! Esas son las falleras de mi falla. Están cantando y llorando de emoción.', en: 'Look! Those are the falleras from my falla. They\'re singing and crying with emotion.', pic: '💐😢' },
  { w: 'alba', es: 'El año que viene yo voy a ser fallera mayor infantil. ¡Seguro! Sueño con ser fallera mayor.', en: 'Next year I\'m going to be the children\'s fallera mayor. Definitely! I dream of being the fallera mayor.', pic: '👑' },
  { w: 'n', es: 'Suena el móvil de {name}. Es Irene otra vez.', en: '{name}\'s mobile rings. It\'s Irene again.', pic: '📱' },
  { w: 'irene', es: '¡Hola! ¿Qué estás haciendo?', en: 'Hi! What are you doing?' },
  { w: 'h', es: 'Estoy mirando la Ofrenda desde el balcón. Las falleras están yendo a la plaza con flores.', en: 'I\'m watching the Ofrenda from the balcony. The falleras are going to the square with flowers.' },
  { w: 'irene', es: '¿Y los demás? ¿Qué estáis haciendo?', en: 'And the others? What are you all doing?' },
  { w: 'h', es: 'Martina está leyendo su revista y Nico está oyendo la radio. Y nosotros estamos comiendo pipas en el balcón.', en: 'Martina is reading her magazine and Nico is listening to the radio. And we\'re eating sunflower seeds on the balcony.', pic: '📖🎧' },
  { w: 'h', es: 'Remedios dice que la Ofrenda comienza a las cuatro y termina a la una de la noche. ¡Nueve horas! Las falleras siguen a la banda hasta la plaza.', en: 'Remedios says the Ofrenda starts at four and finishes at one in the morning. Nine hours! The falleras follow the band to the square.' },
  { w: 'h', es: 'En la calle, una banda está viniendo hacia aquí y los niños están siguiendo a la banda.', en: 'In the street, a band is coming this way and the kids are following the band.', pic: '🎺👧' },
  { w: 'h', es: 'En el bar de enfrente, el camarero está sirviendo horchata y una señora está friendo buñuelos. ¡Mucha gente está pidiendo buñuelos!', en: 'In the bar opposite, the waiter is serving horchata and a lady is frying buñuelos. Lots of people are ordering buñuelos!', pic: '🍩' },
  { w: 'irene', es: '¡Qué envidia! Yo estoy corrigiendo deberes... Los corrijo todas las tardes, ¡y hoy son cuarenta! Y me estoy muriendo de frío.', en: 'I\'m so jealous! I\'m marking homework... I mark it every afternoon, and today there are forty! And I\'m freezing to death.', pic: '📝🥶' },
  { w: 'h', es: 'La señora del bar fríe los buñuelos en un minuto. ¡Y aquí hace menos frío que en Madrid!', en: 'The lady in the bar fries the buñuelos in a minute. And it\'s less cold here than in Madrid!' },
  { w: 'h', es: '¿Y sabes qué? Alba está vistiendo a Zeta con su pañuelo de fallera. Ja, ja.', en: 'And you know what? Alba is dressing Zeta up in her fallera scarf. Ha ha.', pic: '🐈🧣' },
  { w: 'irene', es: 'Ja, ja. ¡Me estoy riendo mucho! Siempre me río contigo. Oye, ¿qué estás diciendo? ¡No te oigo! ¡Ahí hay mucho ruido!', en: 'Ha ha. I\'m laughing a lot! You always make me laugh. Hey, what are you saying? I can\'t hear you! There\'s a lot of noise.' },
  { w: 'manolo', es: 'Zzz...', en: 'Zzz...', pic: '😴' },
  { w: 'alba', es: '¡El abuelo está durmiendo en el sofá!', en: 'Grandad is sleeping on the sofa!' },
  { w: 'manolo', es: 'No estoy durmiendo: ¡estoy pensando!', en: 'I\'m not sleeping: I\'m thinking!' },
  { w: 'alba', es: '¡Abuelo, estás mintiendo! Siempre mientes. Ja, ja.', en: 'Grandad, you\'re lying! You always lie. Ha ha.' },
  { w: 'manolo', es: '¿Recuerdas la historia del ninot y el gato? ¿No? Pues te cuento una historia...', en: 'Do you remember the story of the ninot and the cat? No? Well, I\'ll tell you a story...', pic: '📖' },
  { w: 'alba', es: '¡No, abuelo! Tú siempre cuentas la misma historia. Ja, ja.', en: 'No, Grandad! You always tell the same story. Ha ha.' },
  { w: 'n', es: 'Por la noche, Luis enciende la tele. Sara tiende la ropa en la azotea. Alba ya se viste para mañana: ¡su vestido de fallera!', en: 'At night, Luis turns on the TV. Sara hangs out the washing on the roof terrace. Alba is already dressing for tomorrow: her fallera dress!', pic: '📺👗' },
  { w: 'luis', es: 'Bueno, ¿qué vais a hacer mañana? ¿Qué pensáis hacer? Mañana es San José: ¡el último día de las Fallas!', en: 'Right, what are you going to do tomorrow? What are you planning to do? Tomorrow is San José: the last day of Las Fallas!' },
  { w: 'h', es: 'No sé. ¿Qué vamos a hacer?', en: 'I don\'t know. What are we going to do?' },
  { w: 'luis', es: '¡Muchas cosas! Pero primero, a dormir. Mañana nos despertamos muy pronto... ¡con muchos petardos!', en: 'Lots of things! But first, bed. Tomorrow we wake up very early... with lots of firecrackers!', pic: '🧨😴' },
];

// ---------------- Episode 5 · La mascletà (Thursday 19 March, San José: la despertà 8:00 → the TV special → the ninots → 14:00 the mascletà → 15:00 paella) ----------------
// El programa de fiestas (Secuencia): Luis's plan for the day, in order
const W8_PROGRAMA = {
  who: 'luis', face: '📋', bg: 'valencia', board: 'VALÈNCIA · SAN JOSÉ',
  intro: 'Este es el programa de hoy. Escucha y toca las fotos en orden.', introEn: 'This is today\'s programme. Listen and tap the pictures in order.',
  hint: '👂 Escucha y toca las fotos en orden. (Listen and tap the pictures in order.)',
  again: 'No, esa no. Escucha otra vez.', againEn: 'No, not that one. Listen again.',
  cards: [
    { id: 'despierta', pic: '🧨', cap: '8:00', es: 'A las ocho, la despertà: petardos por la calle para despertar a todos.', en: 'At eight, the despertà: firecrackers in the street to wake everyone up.' },
    { id: 'ninots', pic: '🎭', cap: '11:00', es: 'A las once vamos a ver los ninots de la falla grande.', en: 'At eleven we\'re going to see the ninots of the big falla.' },
    { id: 'mascleta', pic: '💥', cap: '14:00', es: 'A las dos, la mascletà en la plaza del Ayuntamiento. ¡Mucho ruido!', en: 'At two, the mascletà in the town hall square. Lots of noise!' },
    { id: 'paella', pic: '🥘', cap: '15:00', es: 'A las tres vamos a comer paella en casa.', en: 'At three we\'re going to eat paella at home.' },
    { id: 'crema', pic: '🔥', cap: '22:00', es: 'Y a las diez de la noche, la cremà: se queman las fallas grandes.', en: 'And at ten at night, the cremà: the big fallas get burned.' },
  ],
  end: '¡Muy bien! Hoy va a ser un día muy largo.', endEn: 'Very good! Today is going to be a very long day.',
};
// ¿Qué vais a hacer hoy? (Escena with groups, like W4 ¿Quién lo dice?): Jorge's microphone in the crowd → one person or a group?
const W8_FALLERA = W4_WOM({ top: { t: 'vestido', c: '#f5cba7' }, hair: '#2b1d14' });
const W8_FALLERA2 = W4_WOM({ top: { t: 'vestido', c: '#aed6f1' }, hair: '#8b5a2b', len: 'long' });
const W8_VAIS = {
  who: 'jorge', bg: 'valencia', board: '📺 ESPECIAL FALLAS · EN DIRECTO', scene: 'valencia', face: '🎤',
  intro: 'Mi micrófono va por la calle. Escucha: ¿quién lo dice, una persona o un grupo?', introEn: 'My microphone goes around the street. Listen: who says it, one person or a group?',
  wrong: 'No, no es eso. Escucha otra vez.', wrongEn: 'No, that\'s not it. Listen again.',
  rounds: [
    { say: '«¿Qué vas a hacer hoy?» «Voy a ver las flores de la Virgen.»', en: '"What are you going to do today?" "I\'m going to see the Virgin\'s flowers."',
      yes: '¡Eso es! Ella va a ver las flores de la Virgen.', yesEn: 'That\'s it! She\'s going to see the Virgin\'s flowers.', things: w4q(W8_FALLERA, [W8_FALLERA, W8_FALLERA2], '💐', '🍩', 'unoA') },
    { say: '«¿Qué vais a hacer hoy?» «Vamos a ver la mascletà.»', en: '"What are you going to do today?" "We\'re going to see the mascletà."',
      yes: '¡Sí! Ellos van a ver la mascletà.', yesEn: 'Yes! They\'re going to see the mascletà.', things: w4q(W4_MAN(), [W4_MAN(), W4_M2], '🥘', '💥', 'grupoB') },
    { say: '«¿Y tú? ¿Qué vas a hacer esta tarde?» «Voy a comer buñuelos con chocolate.»', en: '"And you? What are you going to do this afternoon?" "I\'m going to eat buñuelos with chocolate."',
      yes: 'Muy bien: él va a comer buñuelos.', yesEn: 'Very good: he\'s going to eat buñuelos.', things: w4q(W4_KID(), [W4_KID(), W4_K2], '🍩', '💐', 'unoA') },
    { say: '«¿Qué vais a hacer esta noche?» «Vamos a bailar en la plaza hasta las cuatro.»', en: '"What are you going to do tonight?" "We\'re going to dance in the square until four."',
      yes: '¡Eso es! Ellas van a bailar toda la noche.', yesEn: 'That\'s it! They\'re going to dance all night.', things: w4q(W8_FALLERA, [W8_FALLERA, W8_FALLERA2], '😴', '💃', 'grupoB') },
    { say: '«¿Qué vas a hacer mañana?» «¡Mañana voy a dormir todo el día!»', en: '"What are you going to do tomorrow?" "Tomorrow I\'m going to sleep all day!"',
      yes: 'Ja, ja. Él va a dormir todo el día.', yesEn: 'Ha ha. He\'s going to sleep all day.', things: w4q(W4_MAN(), [W4_MAN(), W4_M2], '😴', '💃', 'unoA') },
    { say: '«Y vosotros, ¿qué vais a hacer el año que viene?» «¡Vamos a volver a las Fallas!»', en: '"And you lot, what are you going to do next year?" "We\'re going to come back to Las Fallas!"',
      yes: 'Sí: ellos van a volver el año que viene.', yesEn: 'Yes: they\'re going to come back next year.', things: w4q(W4_KID(), [W4_KID(), W4_K2], '🏖️', '🔥', 'grupoB') },
  ],
  end: '¡Muy bien! Todos tienen planes para hoy.', endEn: 'Very good! Everyone has plans for today.',
};
// Los ninots (Escena, scene 'falla'): Alba describes a figure of the big falla → tap it
const W8_NINOTS = {
  who: 'alba', bg: 'valencia', scene: 'falla', face: '🎭',
  intro: '¡Mira la falla! Tiene muchos ninots. Escucha y busca el ninot.', introEn: 'Look at the falla! It has lots of ninots. Listen and find the ninot.',
  wrong: 'No, ese no. Mira bien.', wrongEn: 'No, not that one. Look carefully.',
  rounds: [
    { say: 'Busca el ninot que es tan alto como la farola: cuatro metros.', en: 'Find the ninot that\'s as tall as the lamppost: four metres.', target: 'n4',
      things: [[2, 'dos'], [4, 'cuatro'], [6, 'seis'], [3, 'tres']].map(([n, w], i) => ({ id: 'n' + n, pic: '🤴', size: 1 + n * 0.35, label: w + ' metros', x: 14 + i * 24, y: 46 })),
      yes: '¡Eso es! El rey es tan alto como la farola.', yesEn: 'That\'s it! The king is as tall as the lamppost.' },
    { say: 'Ahora, el animal que es más pequeño que el perro, pero más grande que el ratón.', en: 'Now, the animal that\'s smaller than the dog, but bigger than the mouse.', target: 'gato',
      things: [{ id: 'perro', pic: '🐕', size: 3 }, { id: 'raton', pic: '🐁', size: 1.2 }, { id: 'gato', pic: '🐈', size: 2 }, { id: 'caballo', pic: '🐎', size: 3.4 }]
        .map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50 })),
      yes: '¡Sí! El gato. ¡Como Zeta!', yesEn: 'Yes! The cat. Like Zeta!' },
    { say: 'Busca el payaso que lleva más globos que el niño. El niño lleva dos.', en: 'Find the clown who\'s carrying more balloons than the boy. The boy\'s carrying two.', target: 'p3',
      things: [{ id: 'nino', pic: '👦🎈🎈' }, { id: 'p1', pic: '🤡🎈' }, { id: 'p3', pic: '🤡🎈🎈🎈' }, { id: 'p2', pic: '🤡🎈🎈' }]
        .map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50, size: 1.6 })),
      yes: 'Muy bien: tres globos. ¡Tres es más que dos!', yesEn: 'Very good: three balloons. Three is more than two!' },
    { say: 'Busca el ninot que tiene tantas flores como globos.', en: 'Find the ninot that has as many flowers as balloons.', target: 'igual',
      things: [{ id: 'a', pic: '💐💐💐🎈' }, { id: 'igual', pic: '💐💐🎈🎈' }, { id: 'b', pic: '💐🎈🎈🎈' }, { id: 'c', pic: '🎈🎈🎈🎈' }]
        .map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50, size: 1.5 })),
      yes: '¡Eso es! Dos flores y dos globos.', yesEn: 'That\'s it! Two flowers and two balloons.' },
    { say: 'Y el último: el ninot que es igual de gordito que el abuelo... ¡con bigote y gafas!', en: 'And the last one: the ninot that\'s just as chubby as Grandad... with a moustache and glasses!', target: 'abuelo',
      things: [{ id: 'flaco', p: W4_MAN({ b: 'slim', hair: '#111' }) }, { id: 'alto', p: W4_MAN({ h: 'tall', beard: '#4a3020' }) },
        { id: 'abuelo', p: Object.assign({}, W3_FAMILY.manolo, { hat: 'hat', hatC: '#c0392b' }) }, { id: 'nina', p: W4_K2 }].map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50 })),
      yes: '¡Es el abuelo! Ja, ja. ¡Abuelo, estás en la falla!', yesEn: 'It\'s Grandad! Ha ha. Grandad, you\'re in the falla!' },
  ],
  end: '¡Qué falla tan bonita! Es la más bonita de Valencia.', endEn: 'What a beautiful falla! It\'s the most beautiful one in Valencia.',
};
SCRIPTS.w8e5 = [
  { stage: ['valencia', ['h', 'z'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'n', es: 'Jueves, diecinueve de marzo: San José. Hoy es día de fiesta en Valencia. Son las ocho de la mañana.', en: 'Thursday, the nineteenth of March: San José. Today is a public holiday in Valencia. It\'s eight in the morning.', pic: '📅🎉' },
  { w: 'n', es: '¡Pum! ¡Pum! ¡Pum! En la calle, los falleros tiran petardos. Es la despertà.', en: 'Bang! Bang! Bang! In the street, the falleros are throwing firecrackers. It\'s the despertà.', pic: '🧨' },
  { w: 'n', es: '{name} se despierta y se levanta. Zeta se esconde debajo de la cama.', en: '{name} wakes up and gets up. Zeta hides under the bed.', pic: '😵🐈' },
  { stage: ['valencia', ['sara', 'luis', 'alba', 'h'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'n', es: 'En casa de Luis hay diez personas... ¡y un solo baño!', en: 'At Luis\'s house there are ten people... and only one bathroom!', pic: '🚿' },
  { w: 'sara', es: '¡Vamos a organizarnos! Luis se ducha primero: siempre se ducha muy rápido. Tú te duchas después, {name}.', en: 'Let\'s get organised! Luis has a shower first: he always showers very quickly. You have a shower after him, {name}.' },
  { w: 'alba', es: 'Yo me baño, ¡no me ducho! Y me baño con mis patos.', en: 'I have a bath, not a shower! And I have a bath with my ducks.', pic: '🛁🦆' },
  { w: 'sara', es: 'Alba, esta noche. Los niños se duchan por la noche. Nosotros nos duchamos ahora y nos vestimos en el pasillo. Ja, ja.', en: 'Alba, tonight. The kids have a shower at night. We shower now and get dressed in the hallway. Ha ha.' },
  { stage: ['valencia', ['amparo', 'manolo', 'sara', 'h'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'sara', es: 'Y vosotros, Amparo, Manolo, ¿os ducháis ahora?', en: 'And you two, Amparo, Manolo, are you having a shower now?' },
  { w: 'amparo', es: 'No, no. Nosotros siempre nos duchamos por la noche, antes de acostarnos.', en: 'No, no. We always shower at night, before going to bed.' },
  { w: 'manolo', es: 'Yo solo me afeito, me lavo la cara y me peino. ¡En cinco minutos!', en: 'I just shave, wash my face and comb my hair. In five minutes!', pic: '🪒' },
  { w: 'sara', es: '¿Y qué soléis desayunar en Madrid?', en: 'And what do you usually have for breakfast in Madrid?' },
  { w: 'amparo', es: 'Solemos desayunar café con leche y tostadas. Manolo suele comer también un cruasán... a escondidas.', en: 'We usually have white coffee and toast. Manolo usually has a croissant too... secretly.', pic: '☕🥐' },
  { w: 'sara', es: 'Aquí mucha gente almuerza a las diez y media: ¡un bocadillo enorme! Luis suele almorzar en el trabajo. Los valencianos suelen almorzar mucho.', en: 'Here lots of people have a mid-morning snack at half past ten: an enormous sandwich! Luis usually has it at work. Valencians usually have a big mid-morning snack.', pic: '🥖' },
  { w: 'sara', es: 'Yo suelo desayunar solo un café. ¿Y tú, {name}? ¿Qué sueles desayunar?', en: 'I usually have just a coffee. And you, {name}? What do you usually have for breakfast?', ch: [
    { es: 'Normalmente desayuno café y pan con aceite.', en: 'I normally have coffee and bread with olive oil for breakfast.', r: [{ w: 'sara', es: '¡Muy español! Me encanta.', en: 'Very Spanish! I love it.' }] },
    { es: 'Casi siempre desayuno té. A menudo, también fruta.', en: 'I almost always have tea for breakfast. Often fruit too.', r: [{ w: 'sara', es: '¡Muy sano! Aquí tenemos naranjas buenísimas.', en: 'Very healthy! We\'ve got wonderful oranges here.' }] },
    { es: 'No desayuno nunca. Solo un café.', en: 'I never have breakfast. Just a coffee.', r: [{ w: 'sara', es: '¿Nunca? ¡Hoy sí! Hoy es un día muy largo.', en: 'Never? Today you do! Today is a very long day.' }] },
  ] },
  { w: 'sara', es: 'Yo me levanto a las seis... y en Fallas nunca me acuesto antes de las tres. ¡Me muero de sueño!', en: 'I get up at six... and during Fallas I never go to bed before three. I\'m dying of sleepiness!', pic: '🥱' },
  { w: 'luis', es: 'Yo, normalmente, empiezo a trabajar a las nueve y termino a las cinco. Voy al trabajo en moto. Y después de comer, juego con Alba.', en: 'I normally start work at nine and finish at five. I go to work by motorbike. And after lunch, I play with Alba.', pic: '🏍️' },
  { w: 'alba', es: 'Y mientras trabaja papá, yo voy al colegio. ¡Pero hoy no! Hoy es día de fiesta.', en: 'And while Dad works, I go to school. But not today! Today is a holiday.', pic: '🎉' },
  { stage: ['valencia', ['sara', 'alba', 'amparo', 'h'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'sara', es: 'Alba, ¿te pones el vestido de fallera? ¿Te vistes sola?', en: 'Alba, are you putting on your fallera dress? Are you getting dressed on your own?', pic: '👗' },
  { w: 'alba', es: '¡Sí! Me visto sola. Y me pongo el pañuelo nuevo. Las falleras se visten muy bonitas y se ponen peinetas en el pelo.', en: 'Yes! I get dressed on my own. And I\'m putting on my new scarf. Falleras dress up beautifully and put ornamental combs in their hair.', pic: '💐' },
  { w: 'sara', es: 'Y vosotros os ponéis la gorra, ¿eh? Hoy hace mucho sol.', en: 'And you lot put your caps on, OK? It\'s very sunny today.', pic: '🧢' },
  { w: 'amparo', es: 'Sí, nos ponemos la gorra. Y Manolo se pone su sombrero de paja. ¡Parece un turista! Ja, ja.', en: 'Yes, we\'re putting our caps on. And Manolo is putting on his straw hat. He looks like a tourist! Ha ha.', pic: '👒' },
  { w: 'manolo', es: '¡Parezco un ninot! Ja, ja. ¿Y Luis? ¿Viene con nosotros?', en: 'I look like a ninot! Ha ha. And Luis? Is he coming with us?' },
  { w: 'sara', es: 'Luis viene después: ahora se viste. ¡Él siempre se viste el último!', en: 'Luis is coming later: he\'s getting dressed now. He\'s always the last to get dressed!' },
  { w: 'sara', es: '¿Os vestís ya? ¡Rápido, que nos vamos! Y tú, Alba, ¡cierra bien la ventana!', en: 'Are you getting dressed now? Quick, we\'re leaving! And you, Alba, close the window properly!' },
  { stage: ['valencia', ['luis', 'manolo', 'h'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'manolo', es: '¡Qué ruido! ¡Nadie duerme en esta ciudad!', en: 'What a noise! Nobody sleeps in this city!' },
  { w: 'luis', es: 'Ja, ja. ¡Buenos días, papá! En Fallas, en Valencia, nadie duerme. ¡Mirad el programa de hoy!', en: 'Ha ha. Good morning, Dad! At Fallas time, in Valencia, nobody sleeps. Look at today\'s programme!', pic: '📋' },
  { run: 'programa8' },
  { stage: ['valencia', ['alba', 'luis', 'h', 'z'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'alba', es: 'Papá, ¿la gata va a venir con nosotros?', en: 'Dad, is the cat going to come with us?' },
  { w: 'luis', es: 'No, Alba. Zeta se queda en casa. Hay mucho ruido y mucha gente.', en: 'No, Alba. Zeta is staying at home. There\'s too much noise and too many people.' },
  { w: 'alba', es: 'Vale. Pero yo voy a cerrar bien la ventana. ¡Adiós, Zeta!', en: 'OK. But I\'m going to close the window properly. Bye, Zeta!', pic: '🪟' },
  { stage: ['valencia', ['jorge', 'h'], '📺 ESPECIAL FALLAS · EN DIRECTO'] },
  { w: 'n', es: 'En la plaza hay una cámara de televisión. ¡Es Jorge!', en: 'In the square there\'s a TV camera. It\'s Jorge!', pic: '📺🎥' },
  { w: 'jorge', es: '¡{name}! ¡Qué sorpresa! Hoy no hago el tiempo: hago un especial de las Fallas, en directo.', en: '{name}! What a surprise! Today I\'m not doing the weather: I\'m doing a Fallas special, live.', pic: '🎤' },
  { w: 'jorge', es: 'Y hoy no me equivoco: aquí hace sol y mucho calor. ¡Ja, ja! Vamos a preguntar a la gente: ¿qué vais a hacer hoy?', en: 'And today I\'m not wrong: here it\'s sunny and very hot. Ha ha! Let\'s ask people: what are you going to do today?' },
  { run: 'vais8' },
  { stage: ['valencia', ['jorge', 'luis', 'sara'], '📺 ESPECIAL FALLAS · EN DIRECTO'] },
  { w: 'jorge', es: 'Y aquí tenemos a una pareja. ¿Cómo os llamáis? ¿Sois de aquí?', en: 'And here we have a couple. What are your names? Are you from here?' },
  { w: 'sara', es: 'Yo me llamo Sara y soy valenciana. Él es Luis: es de Madrid, pero vive aquí.', en: 'My name is Sara and I\'m from Valencia. He\'s Luis: he\'s from Madrid, but he lives here.' },
  { w: 'jorge', es: '¿Y vosotros sois falleros?', en: 'And are you falleros?' },
  { w: 'sara', es: 'Yo, sí: soy fallera desde niña. Y nuestra hija Alba también. Luis... ¡Luis prefiere la playa! Ja, ja.', en: 'Me, yes: I\'ve been a fallera since I was a girl. And our daughter Alba too. Luis... Luis prefers the beach! Ha ha.', pic: '👗🏖️' },
  { w: 'jorge', es: '¿Habláis valenciano en casa?', en: 'Do you speak Valencian at home?' },
  { w: 'sara', es: 'Yo, a veces. Luis no habla valenciano, pero lo entiende, y a veces le traduzco las palabras difíciles. En casa hablamos español, y Alba y sus amigos hablan valenciano en el colegio.', en: 'Me, yes. Luis doesn\'t speak Valencian, but he understands it. And sometimes I translate the difficult words for him. At home we speak Spanish, and Alba and her friends speak Valencian at school.' },
  { w: 'jorge', es: '¿Y dónde vivís?', en: 'And where do you live?' },
  { w: 'luis', es: 'Vivimos aquí, en esta calle. Mis padres viven en Madrid y vienen a vernos dos veces al año.', en: 'We live here, on this street. My parents live in Madrid and come to see us twice a year.' },
  { w: 'jorge', es: '¿Venís a la mascletà todos los días?', en: 'Do you come to the mascletà every day?' },
  { w: 'sara', es: 'Sí, venimos todos los días a las dos. ¡Es mejor que un concierto!', en: 'Yes, we come every day at two. It\'s better than a concert!', pic: '💥' },
  { w: 'jorge', es: '¿Y qué coméis en Fallas? ¿Qué preferís: la mascletà o la cremà?', en: 'And what do you eat at Fallas? Which do you prefer: the mascletà or the cremà?' },
  { w: 'luis', es: 'Comemos paella a mediodía y buñuelos por la tarde. Sara prefiere la cremà. Yo prefiero la mascletà. Y los niños prefieren los buñuelos. Ja, ja.', en: 'We eat paella at midday and buñuelos in the afternoon. Sara prefers the cremà. I prefer the mascletà. And the kids prefer the buñuelos. Ha ha.', pic: '🍩' },
  { w: 'jorge', es: '¿Y qué decís los valencianos en Fallas?', en: 'And what do you Valencians say at Fallas?' },
  { w: 'sara', es: 'Decimos: «¡Felices Fallas!». ¡Y queremos ver a todos en Valencia el año que viene!', en: 'We say: "Happy Fallas!". And we want to see everyone in Valencia next year!' },
  { w: 'jorge', es: '¿Queréis ver la cremà desde la calle? ¿Podéis verla desde casa?', en: 'Do you want to watch the cremà from the street? Can you see it from home?' },
  { w: 'luis', es: 'Sí, podemos verla desde el balcón. Y el año que viene pensamos verla en la plaza: pensamos ir muy pronto y estar en la primera fila.', en: 'Yes, we can see it from the balcony. But this year we\'re planning to go to the square. And next year we\'re planning to watch the cremà from the front row.', pic: '🏠' },
  { w: 'jorge', es: '¿Y qué pensáis hacer esta noche?', en: 'And what are you planning to do tonight?' },
  { w: 'luis', es: 'Pensamos ver la cremà desde nuestro balcón. ¡Toda la familia!', en: 'We\'re planning to watch the cremà from our balcony. The whole family!', pic: '🔥🏠' },
  { w: 'jorge', es: 'Luis y Sara piensan ver la cremà desde su balcón. ¿Y tus padres, Luis? ¿Qué piensan hacer?', en: 'Luis and Sara are planning to watch the cremà from their balcony. And your parents, Luis? What are they planning to do?' },
  { w: 'luis', es: 'Mis padres piensan comer paella... ¡y mi padre piensa dormir la siesta! Ja, ja.', en: 'My parents are planning to eat paella... and my dad is planning to have a siesta! Ha ha.', pic: '🥘😴' },
  { stage: ['valencia', ['jorge', 'amparo', 'manolo'], '📺 ESPECIAL FALLAS · EN DIRECTO'] },
  { w: 'jorge', es: 'Y ustedes, señores, ¿de dónde son? ¿Vienen a las Fallas todos los años?', en: 'And you, sir, madam, where are you from? Do you come to Las Fallas every year? (formal)' },
  { w: 'manolo', es: 'Somos de Madrid. ¡Es la primera vez! Y me encanta salir en la tele. ¡Hola, Madrid!', en: 'We\'re from Madrid. It\'s the first time! And I love being on TV. Hello, Madrid!', pic: '👋📺' },
  { w: 'jorge', es: 'Los valencianos dicen que su paella es la mejor. ¿Qué dicen ustedes?', en: 'Valencians say their paella is the best. What do you say? (formal)' },
  { w: 'amparo', es: 'Pues... ¡pueden tener razón! Pero mi tortilla es mejor que su paella. Ja, ja.', en: 'Well... they may be right! But my tortilla is better than their paella. Ha ha.' },
  { stage: ['valencia', ['jorge', 'fallero'], '📺 ESPECIAL FALLAS · EN DIRECTO'] },
  { w: 'jorge', es: 'Y ahora, Vicent, un fallero. Vicent, ¿cuánto tiempo trabajáis en una falla?', en: 'And now, Vicent, a fallero. Vicent, how long do you work on a falla?' },
  { w: 'fallero', es: '¡Todo el año! Los falleros trabajamos tanto como los artistas. Y esta noche, ¡todo se quema en pocos minutos!', en: 'All year! We falleros work as much as the artists. And tonight, it all burns in a few minutes!', pic: '🔥' },
  { w: 'jorge', es: '¿Y no estás triste?', en: 'And aren\'t you sad?' },
  { w: 'fallero', es: 'Un poco. Pero muchos falleros ya están construyendo la falla del año que viene. ¡Va a ser más grande y más bonita!', en: 'A bit. But lots of falleros are already building next year\'s falla. It\'s going to be bigger and prettier!' },
  { stage: ['valencia', ['alba', 'manolo', 'h'], 'LA FALLA GRANDE'] },
  { w: 'n', es: 'A las once, delante de la falla grande. Es enorme: ¡más alta que un edificio de cinco pisos!', en: 'At eleven, in front of the big falla. It\'s enormous: taller than a five-storey building!', pic: '🎭' },
  { w: 'alba', es: 'Las figuras de la falla se llaman ninots. ¡Vamos a jugar! Yo digo un ninot y tú lo buscas.', en: 'The figures on the falla are called ninots. Let\'s play! I say a ninot and you look for it.' },
  { run: 'ninots8' },
  { stage: ['valencia', ['ana', 'manolo', 'alba', 'h'], 'LA FALLA GRANDE'] },
  { w: 'manolo', es: '¡Ese ninot soy yo! Bueno... yo soy más guapo. Ja, ja.', en: 'That ninot is me! Well... I\'m more handsome. Ha ha.' },
  { w: 'alba', es: '{name}, ¿qué prefieres: los ninots o los petardos? ¿Y qué piensas hacer esta noche?', en: '{name}, which do you prefer: the ninots or the firecrackers? And what are you planning to do tonight?', ch: [
    { es: 'Prefiero los ninots. Esta noche pienso ver la cremà.', en: 'I prefer the ninots. Tonight I\'m planning to watch the cremà.', r: [{ w: 'alba', es: '¡Yo también! Los ninots son menos ruidosos que los petardos.', en: 'Me too! The ninots are less noisy than the firecrackers.' }] },
    { es: 'Prefiero los petardos. ¡Me encanta el ruido!', en: 'I prefer the firecrackers. I love the noise!', r: [{ w: 'alba', es: '¿De verdad? ¡A mí no! Los petardos son menos bonitos que los ninots.', en: 'Really? Not me! The firecrackers are less pretty than the ninots.' }] },
  ] },
  { w: 'ana', es: '¡Hola, chicos! ¡Qué casualidad! Una foto con el ninot, ¿vale? Di «patata».', en: 'Hi, everyone! What a coincidence! A photo with the ninot, OK? Say "cheese".', pic: '📷' },
  { w: 'manolo', es: '¡Patata!', en: 'Cheese!', pic: '😁📸' },
  { w: 'n', es: 'Suena el móvil de {name}. Es Irene, desde Madrid.', en: '{name}\'s mobile rings. It\'s Irene, from Madrid.', pic: '📱' },
  { w: 'irene', es: '¡Hola! ¿Qué tal? ¿Qué tiempo hace en Valencia?', en: 'Hi! How are things? What\'s the weather like in Valencia?' },
  { w: 'h', es: 'Hace sol y mucho calor. ¡Veintidós grados!', en: 'It\'s sunny and very hot. Twenty-two degrees!', tu: 1 },
  { w: 'irene', es: '¡Qué suerte! Aquí llueve. ¡Llueve, llueve y llueve! Y hace un frío...', en: 'Lucky you! Here it\'s raining. It rains and rains and rains! And it\'s so cold...', pic: '🌧️' },
  { stage: ['fallas', ['luis', 'sara', 'h'], 'MASCLETÀ · 14:00'] },
  { w: 'n', es: 'A las dos menos cuarto, en la plaza del Ayuntamiento. Hay miles de personas.', en: 'At quarter to two, in the town hall square. There are thousands of people.', pic: '👥👥👥' },
  { w: 'sara', es: '¡Chicos! ¡Tapaos los oídos! ¡Y no toquéis los petardos del suelo!', en: 'Everyone! Cover your ears! And don\'t touch the firecrackers on the ground!', pic: '🙉' },
  { w: 'sara', es: 'Alba, ten cuidado y dame la mano. ¡No vayas sola a ningún sitio!', en: 'Alba, be careful and give me your hand. Don\'t go anywhere on your own!', pic: '🤝' },
  { w: 'alba', es: 'Sí, mamá. Pero no me digas eso: ¡ya soy mayor!', en: 'Yes, Mum. But don\'t say that to me: I\'m a big girl now!' },
  { w: 'sara', es: 'Martina, ponte la gorra: hace mucho calor. Y no salgas de la plaza.', en: 'Martina, put your cap on: it\'s very hot. And don\'t leave the square.', pic: '🧢' },
  { w: 'manolo', es: 'Y tú, Nico, sé bueno y no hagas fotos todo el rato. ¡Mira la mascletà!', en: 'And you, Nico, be good and don\'t take photos all the time. Watch the mascletà!', pic: '📸' },
  { w: 'sara', es: 'Manolo piensa comer buñuelos todo el día, ¿eh?', en: 'Manolo is planning to eat buñuelos all day, isn\'t he?' },
  { w: 'amparo', es: '¡Y tú no comas más buñuelos, Manolo!', en: 'And you, don\'t eat any more buñuelos, Manolo!' },
  { w: 'n', es: 'Un policía dice: «Señores, esperen aquí, por favor. ¡Y no crucen la calle!».', en: 'A police officer says: "Ladies and gentlemen, wait here, please. And don\'t cross the street!"', pic: '👮' },
  { w: 'n', es: 'Son las dos en punto. ¡Pum! ¡PUM! ¡PUM! Todo se mueve: el suelo, las ventanas, el corazón...', en: 'It\'s two o\'clock sharp. Bang! BANG! BANG! Everything shakes: the ground, the windows, your heart...', pic: '💥💥💥' },
  { w: 'h', es: '¡Qué ruido! ¡Es más fuerte que un concierto de rock!', en: 'What a noise! It\'s louder than a rock concert!' },
  { w: 'n', es: 'Los papeles vuelan por el aire. Todo el suelo tiembla.', en: 'Bits of paper fly through the air. The whole ground shakes.', pic: '🌬️' },
  { w: 'n', es: '¡Manolo casi se cae!', en: 'Manolo nearly falls over!' },
  { w: 'manolo', es: '¡Ay, que me caigo!', en: 'Oh, I\'m falling!' },
  { w: 'sara', es: 'Chicos, ¿os duelen los oídos?', en: 'Kids, do your ears hurt?' },
  { w: 'nico', es: 'Sí, nos duelen un poco. ¡Pero es genial!', en: 'Yes, they hurt a bit. But it\'s great!' },
  { w: 'amparo', es: 'A los niños les duelen los oídos, y a mí me duele la cabeza. ¡Pero me encanta! Ja, ja.', en: 'The kids\' ears hurt, and I\'ve got a headache. But I love it! Ha ha.' },
  { w: 'n', es: 'Del cielo están cayendo papeles y humo. Al lado de {name}, un señor mayor se sienta en el suelo.', en: 'Paper and smoke are falling from the sky. Next to {name}, an elderly man sits down on the ground.', pic: '🌫️' },
  { w: 'vecina', es: '¡Ayuda! ¡Mi marido está muy mal! Le duele mucho el pecho.', en: 'Help! My husband is very ill! His chest really hurts.', pic: '😰' },
  { w: 'sara', es: '¡Llamad al uno, uno, dos!', en: 'Call one, one, two!' },
  { w: 'luis', es: '¿Hola? Necesito una ambulancia en la plaza del Ayuntamiento, por favor. Un señor está muy mal.', en: 'Hello? I need an ambulance in the town hall square, please. A man is very ill.', pic: '📞🚑' },
  { w: 'n', es: 'La ambulancia llega en dos minutos. El médico dice: «Tranquilos: está cansado y tiene mucho calor. Hay que beber agua».', en: 'The ambulance arrives in two minutes. The doctor says: "Don\'t worry: he\'s tired and very hot. He needs to drink water."', pic: '🚑💧' },
  { w: 'vecina', es: '¡Muchas gracias a todos!', en: 'Thank you very much, everyone!' },
  { w: 'alba', es: '¡Mamá, mira mi vestido! ¡Está todo negro! ¡Qué sucio!', en: 'Mum, look at my dress! It\'s all black! How dirty!', pic: '👗' },
  { w: 'sara', es: 'Es el humo de los petardos. ¡Y tu cara también está sucia, Alba!', en: 'It\'s the smoke from the firecrackers. And your face is dirty too, Alba!' },
  { w: 'luis', es: '¡Es la mascletà! Cinco minutos de ruido. ¡Y la gente aplaude al final!', en: 'It\'s the mascletà! Five minutes of noise. And people clap at the end!', pic: '👏' },
  { w: 'manolo', es: 'Mira la plaza: ¡qué sucia está! Papeles, humo... ¡y mis zapatos también están sucios! Y mi camisa está más sucia que mis zapatos.', en: 'Look at the square: how dirty it is! Paper, smoke... and my shoes are dirty too! And my shirt is dirtier than my shoes.' },
  { w: 'sara', es: 'Tranquilo. Dentro de una hora, la plaza va a estar limpia otra vez.', en: 'Don\'t worry. In an hour, the square is going to be clean again.', pic: '🧹' },
  { stage: ['valencia', ['sara', 'manolo', 'amparo', 'h'], 'LA PAELLA'] },
  { w: 'n', es: 'A las tres, en casa de Luis y Sara. En la mesa hay una paella enorme.', en: 'At three, at Luis and Sara\'s house. On the table there\'s an enormous paella.', pic: '🥘' },
  { w: 'h', es: '¿Qué lleva la paella valenciana? ¿Lleva marisco?', en: 'What\'s in a Valencian paella? Does it have seafood in it?' },
  { w: 'sara', es: '¡No! La paella valenciana no lleva marisco. Lleva arroz, pollo, conejo, judías verdes, tomate, aceite y azafrán.', en: 'No! Valencian paella doesn\'t have seafood. It\'s got rice, chicken, rabbit, green beans, tomato, oil and saffron.', pic: '🍚🍗🫛' },
  { w: 'sara', es: 'En Valencia se come paella a mediodía, nunca por la noche. Alba no come carne: para ella, paella de verduras.', en: 'In Valencia people eat paella at midday, never in the evening. Alba doesn\'t eat meat: for her, vegetable paella.', pic: '🥦' },
  { w: 'sara', es: 'Yo sirvo la paella. {name}, ¿la pruebas? ¿Quieres más?', en: 'I\'ll serve the paella. {name}, will you try it? Do you want more?', pic: '🥄' },
  { w: 'h', es: '¡Mmm! ¡Qué rica! Es mejor que la paella de los restaurantes de Madrid.', en: 'Mmm! How delicious! It\'s better than the paella in Madrid\'s restaurants.' },
  { w: 'manolo', es: '¡Huele muy bien! ¡Buen provecho!', en: 'It smells really good! Enjoy your meal!' },
  { w: 'amparo', es: '¡Igualmente! Manolo, solo un plato, ¿eh? Tu dieta.', en: 'You too! Manolo, just one plate, OK? Your diet.' },
  { w: 'manolo', es: 'Un plato... grande. Ja, ja. Esta paella es mejor que la paella de Madrid.', en: 'One plate... a big one. Ha ha. This paella is better than the paella in Madrid.' },
  { w: 'sara', es: '¿Y de postre? ¡Esta tarde los niños meriendan buñuelos con chocolate!', en: 'And for dessert? This afternoon the kids are having buñuelos with chocolate as a snack!' },
  { w: 'h', es: 'Después de comer, yo friego los platos. ¡Tú cocinas, yo friego!', en: 'After lunch, I\'ll wash the dishes. You cook, I wash up!', pic: '🧽🍽️' },
  { stage: ['valencia', ['alba', 'sara', 'h'], 'LA PAELLA'] },
  { w: 'n', es: 'Alba va a la habitación a ver a Zeta.', en: 'Alba goes to the bedroom to see Zeta.', pic: '🚪' },
  { w: 'alba', es: '¡Mamá! ¡Papá! ¡La ventana está abierta! ¡Zeta no está!', en: 'Mum! Dad! The window is open! Zeta isn\'t here!', pic: '🪟😱' },
  { w: 'sara', es: '¿Cómo? ¡Pero la ventana siempre está cerrada!', en: 'What? But the window is always closed!' },
  { w: 'alba', es: '¡Y mi pañuelo de fallera tampoco está! Está encima de la cama... y ahora no está.', en: 'And my fallera scarf isn\'t here either! It\'s on the bed... and now it isn\'t.', pic: '🧣❓' },
  { stage: ['valencia', ['remedios', 'h'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'n', es: '{name} baja a la calle corriendo. Remedios está otra vez en el portal.', en: '{name} runs down to the street. Remedios is at the front door again.', pic: '🏃' },
  { w: 'remedios', es: '¿Buscas a la gata gris? ¡Yo lo veo todo! Sale por la ventana con un pañuelo en la boca.', en: 'Are you looking for the grey cat? I see everything! She goes out of the window with a scarf in her mouth.', pic: '🐈🧣' },
  { w: 'h', es: '¿Y adónde va?', en: 'And where does she go?' },
  { w: 'remedios', es: 'Va hacia el centro, hacia las fallas. ¡Con tanta gente! Va a ser difícil encontrarla.', en: 'She goes towards the centre, towards the fallas. With so many people! It\'s going to be hard to find her.' },
];

// ---------------- Episode 6 · La cremà (Thursday 19 March: the search, the buñuelos 19:00 → the night of the Fallas → 22:00 Alba's falla → 24:00 the cremà) ----------------
// Los buñuelos (Puesto kit): order for the family, then pay the exact amount
const W8_BUNUELOS = {
  who: 'bunolera', face: '🍩', bg: 'fallas', board: '🍩 BUÑUELOS · CHOCOLATE',
  items: [{ id: 'bunuelos', pic: '🍩', label: 'los buñuelos', price: '1 €' }, { id: 'chocolate', pic: '☕', label: 'el chocolate', price: '2 €' },
    { id: 'horchata', pic: '🥛', label: 'la horchata', price: '2,50 €' }, { id: 'churros', pic: '🥨', label: 'los churros', price: '1,50 €' }],
  intro: '¡Buñuelos calentitos! ¿Qué os pongo?', introEn: 'Nice hot buñuelos! What can I get you?',
  wrong: 'No, eso no.', wrongEn: 'No, not that.', over: '¡Uy! Es demasiado.', overEn: 'Oops! That\'s too much.', charge: false,
  rounds: [
    { who: 'sara', say: '¿Me pones siete buñuelos de calabaza, por favor?', en: 'Can I have seven pumpkin buñuelos, please?', target: 'bunuelos',
      yes: '¡Gracias! Siete buñuelos para la familia.', yesEn: 'Thanks! Seven buñuelos for the family.' },
    { who: 'alba', say: '¡Y un chocolate caliente para mojar!', en: 'And a hot chocolate for dipping!', target: 'chocolate',
      yes: '¡Mmm! ¡Qué rico está el chocolate!', yesEn: 'Mmm! The chocolate is delicious!' },
    { who: 'amparo', say: 'Para mí, una horchata bien fría, por favor.', en: 'For me, a nice cold horchata, please.', target: 'horchata',
      yes: '¡Qué fresquita! La horchata de Valencia es la mejor.', yesEn: 'Lovely and cool! Valencian horchata is the best.' },
    { who: 'bunolera', say: 'Siete buñuelos, un chocolate y una horchata: son once euros con cincuenta.', en: 'Seven buñuelos, a hot chocolate and an horchata: that\'s eleven euros fifty.', pay: 1150,
      yes: '¡Gracias! ¡Felices Fallas!', yesEn: 'Thanks! Happy Fallas!' },
  ],
  end: '¡Que aproveche!', endEn: 'Enjoy!',
};
SCRIPTS.w8nico = [
  { w: 'nico', es: 'Voy a escribir en mis redes sociales: «Se busca gata gris en las Fallas». ¡Mis seguidores nos van a ayudar!', en: 'I\'m going to write on my social media: "Grey cat wanted at Las Fallas". My followers are going to help us!', pic: '📱🐈' },
];
SCRIPTS.w8ana2 = [
  { w: 'ana', es: '¡{name}! Hago fotos de la noche. ¡Esta noche hace más viento que esta mañana!', en: '{name}! I\'m taking photos of the night. Tonight it\'s windier than this morning!', pic: '📷💨' },
];
SCRIPTS.w8remedios = [
  { w: 'remedios', es: '¡Ay, qué ruido! Yo no duermo esta noche. ¡Ni mañana! Ja, ja. ¿Ya tienes a tu gata?', en: 'Oh, what a noise! I\'m not sleeping tonight. Or tomorrow! Ha ha. Have you got your cat yet?', pic: '👵🏻🧨' },
];
SCRIPTS.w8manolo = [
  { w: 'manolo', es: '¿Un buñuelo más? ¡Es fruta: lleva calabaza! Ja, ja.', en: 'One more buñuelo? It\'s fruit: it\'s got pumpkin in it! Ha ha.', pic: '🍩🎃' },
];
SCRIPTS.w8fallero = [
  { w: 'fallero', es: '¡{name}! ¡Rápido! La falla de los niños se quema a las ocho. ¡Ven conmigo!', en: '{name}! Quick! The children\'s falla burns at eight. Come with me!', pic: '🔥🧒' },
];
LEVELS.w8fallas = {
  title: 'La noche de las Fallas', time: 'night', width: 176, exit: 168, exitLabel: '🎭 La falla de Alba', exitNeeds: 'w8fallero',
  exitMsg: 'Busca a Vicent, el fallero.',
  intro: [{ w: 'n', es: 'Jueves por la noche. Son las siete y media. ¡Toda Valencia está en la calle!', en: 'Thursday night. It\'s half past seven. The whole of Valencia is out in the street!' },
    { w: 'n', es: '¿Dónde está Zeta? Busca por las calles, entre las fallas.', en: 'Where is Zeta? Search the streets, among the fallas.' },
    { w: 'n', es: '¡Ojo con los petardos del suelo! Saltan y hacen «¡pum!». Puedes subir a las fallas.', en: 'Watch out for the firecrackers on the ground! They jump and go "bang!". You can climb onto the fallas.' }],
  signs: [[4, '🌙 Jueves · 19:30'], [14, '💥 Mascletà: todos los días a las 14:00'], [26, '🍩 Se venden buñuelos y chocolate'], [40, '💨 Hace viento: ¡cuidado con el fuego!'],
    [54, '🔥 Fallas infantiles: a las ocho de la tarde'], [68, '🚫 Aquí no se puede tirar un petardo'], [82, '🏛️ Plaza del Ayuntamiento'], [96, '🔥 Cremà: el 19 de marzo, a las diez de la noche'],
    [110, '🎆 La Nit del Foc: el 18 de marzo, fuegos artificiales'], [124, '🌸 Mañana: la plaza limpia otra vez'], [140, '🧭 Al norte: el río Turia · Al sur: la estación'], [154, '🎭 Falla infantil «Gatos y perros»']],
  buildings: [[18, 8, 6, 'BUÑUELOS', '#784212'], [44, 8, 6, 'HORCHATERÍA', '#1f618d'], [76, 14, 7, 'AYUNTAMIENTO', '#7b241c'], [116, 8, 6, 'BAR', '#922b21'], [146, 8, 6, 'FARMACIA', '#1e8449']],
  fallas: [[32, 6, 7], [60, 8, 9], [100, 6, 7], [130, 8, 8], [158, 6, 5]],
  plats: [[32, 8, 6, 'p'], [60, 6, 8, 'p'], [62, 3, 4, 'p'], [100, 8, 6, 'p'], [130, 7, 8, 'p']],
  petardos: [24, 50, 72, 92, 112, 138, 150],
  npcs: [[10, 'vecino', 'w8amb0'], [22, 'nico', 'w8nico'], [38, 'vecina', 'w8amb1'], [56, 'ana', 'w8ana2'], [70, 'paseante', 'w8amb2'],
    [88, 'manolo', 'w8manolo'], [106, 'remedios', 'w8remedios'], [122, 'paseante2', 'w8amb3'], [164, 'fallero', 'w8fallero']],
  q: [[20, 10, 'coin'], [21, 10, 'el día de fiesta'], [48, 10, 'marzo'], [49, 10, 'coin'], [86, 10, 'coin'], [87, 10, 'hace viento'],
    [118, 9, 'la fiesta'], [119, 9, 'coin'], [144, 10, 'el plan / los planes'], [145, 10, 'coin']],
  steps: [[160, 3]],
  stickers: [[28, 12, 'el norte / el sur'], [46, 12, 'el este / el oeste'], [66, 4, 'esta tarde / esta noche'], [92, 12, 'hoy'], [108, 4, 'mañana'], [126, 12, 'pasado mañana'], [152, 12, 'el invierno']],
  coins: [[26, 12, 3], [64, 3, 2], [104, 5, 3], [134, 6, 3]],
  gaps: [[52, 2], [94, 2], [142, 2]],
  enemies: [],
  zeta: [],
};
SCRIPTS.w8e6 = [
  { stage: ['valencia', ['luis', 'sara', 'alba', 'h'], 'VALÈNCIA · SAN JOSÉ'] },
  { w: 'n', es: 'Toda la tarde, la familia busca a Zeta por las calles: al norte, al sur, al este y al oeste. Nada.', en: 'All afternoon, the family looks for Zeta in the streets: north, south, east and west. Nothing.', pic: '🧭' },
  { w: 'alba', es: 'Es mi culpa. Yo no cierro bien la ventana...', en: 'It\'s my fault. I don\'t close the window properly...', pic: '😢' },
  { w: 'h', es: 'No es tu culpa, Alba. Zeta es muy independiente: siempre va adonde quiere.', en: 'It\'s not your fault, Alba. Zeta is very independent: she always goes wherever she wants.' },
  { w: 'sara', es: 'Vamos a comer algo. Luego, esta noche, vamos a buscarla otra vez. ¿Unos buñuelos?', en: 'Let\'s eat something. Then, tonight, we\'re going to look for her again. Some buñuelos?', pic: '🍩' },
  { stage: ['fallas', ['bunolera', 'sara', 'h'], '🍩 BUÑUELOS · CHOCOLATE'] },
  { w: 'n', es: 'Son las seis. Delante de un puesto de buñuelos hay mucha gente.', en: 'It\'s six o\'clock. In front of a buñuelos stall there are lots of people.', pic: '🍩👥' },
  { w: 'h', es: '¿Están buenos los buñuelos?', en: 'Are buñuelos good?' },
  { w: 'sara', es: 'Son dulces de calabaza, fritos. Se comen con chocolate. ¡Están buenísimos!', en: 'They\'re fried pumpkin sweets. You eat them with hot chocolate. They\'re delicious!', pic: '🎃🍩' },
  { run: 'bunuelos8' },
  { stage: ['fallas', ['manolo', 'amparo', 'h'], '🍩 BUÑUELOS · CHOCOLATE'] },
  { w: 'manolo', es: 'Mmm... ¿uno más? ¡Es fruta: lleva calabaza!', en: 'Mmm... one more? It\'s fruit: it\'s got pumpkin in it!', pic: '🍩🎃' },
  { w: 'amparo', es: '¡Manolo! Comes tanto como Andrés. ¡Y Andrés hace deporte!', en: 'Manolo! You eat as much as Andrés. And Andrés does sport!' },
  { w: 'manolo', es: 'Yo también hago deporte: ¡hoy camino más que en todo el año! Ja, ja.', en: 'I do sport too: today I\'m walking more than in the whole year! Ha ha.' },
];
SCRIPTS.w8end = [
  { stage: ['fallas', ['nico', 'h'], 'LA NOCHE DE LA CREMÀ'] },
  { w: 'nico', es: '¡Mira! Tres seguidores me contestan. ¡Dicen que ven a la gata gris!', en: 'Look! Three followers are replying to me. They say they can see the grey cat!', pic: '📱💬' },
  { run: 'boss8' },
  { stage: ['fallas', ['alba', 'fallero', 'h'], 'FALLA INFANTIL · 20:00'] },
  { w: 'n', es: 'Son las ocho menos cinco. La falla de los niños, la falla de Alba, se va a quemar en cinco minutos.', en: 'It\'s five to eight. The children\'s falla, Alba\'s falla, is going to burn in five minutes.', pic: '🎭⏱️' },
  { w: 'alba', es: '¡No! ¡No se puede quemar! ¡Hay una gata debajo de la falla!', en: 'No! It can\'t be burned! There\'s a cat under the falla!', pic: '🐈🎭' },
  { w: 'fallero', es: '¡Bomberos, esperad un momento! ¡Hay una gata!', en: 'Firefighters, wait a moment! There\'s a cat!', pic: '🚒' },
  { w: 'n', es: 'Debajo de la falla, entre los ninots, una gata gris duerme tranquila... encima de un pañuelo de fallera.', en: 'Under the falla, among the ninots, a grey cat sleeps peacefully... on top of a fallera\'s scarf.', pic: '🐈🧣' },
  { w: 'h', es: '¡Zeta! ¡Aquí estás!', en: 'Zeta! There you are!' },
  { w: 'alba', es: '¡Y mi pañuelo! Zeta, ¿por qué te llevas siempre las cosas blandas?', en: 'And my scarf! Zeta, why do you always take soft things?', pic: '🧣' },
  { w: 'n', es: '{name} abre la libreta. El anuncio, la bufanda, el calcetín, la servilleta, el pañuelo... y la llave del trastero. ¿Dónde están todas esas cosas?', en: '{name} opens the notebook. The advert, the scarf, the sock, the napkin, the fallera scarf... and the storeroom key. Where are all those things?', pic: '📓🔎', clue: 'w8c3' },
  { w: 'fallero', es: '¡Atrás, por favor! Hay fuego y hace viento.', en: 'Stand back, please! There\'s fire and it\'s windy.', pic: '🔥💨' },
  { w: 'n', es: 'A las ocho, la falla de los niños se quema. Zeta, en los brazos de Alba, mira el fuego.', en: 'At eight, the children\'s falla burns. Zeta, in Alba\'s arms, watches the fire.', pic: '🔥🐈' },
  { stage: ['fallas', ['luis', 'amparo', 'alba', 'h', 'z'], 'LA CREMÀ'] },
  { w: 'n', es: 'A las diez de la noche, desde el balcón de Luis. El cielo está despejado y hace viento. ¡La falla grande se quema!', en: 'At ten at night, from Luis\'s balcony. The sky is clear and it\'s windy. The big falla is burning!', pic: '🔥🌌' },
  { w: 'luis', es: 'Es la cremà. Todo el año para hacer una falla... y se quema en diez minutos.', en: 'It\'s the cremà. A whole year to make a falla... and it burns in ten minutes.' },
  { w: 'amparo', es: 'Mañana volvemos a Madrid. ¡Qué pena! ¿Qué tiempo va a hacer en Madrid?', en: 'Tomorrow we go back to Madrid. What a shame! What\'s the weather going to be like in Madrid?' },
  { w: 'h', es: 'Mañana va a llover en Madrid.', en: 'Tomorrow it\'s going to rain in Madrid.', tu: 1 },
  { w: 'amparo', es: 'Ja, ja. ¡Seguro! Pero el sábado va a hacer sol. ¡Y el sábado es la Gymkhana!', en: 'Ha ha. Definitely! But on Saturday it\'s going to be sunny. And on Saturday it\'s the Gymkhana!' },
  { w: 'n', es: 'Llega un mensaje al móvil de {name}. Es de Inés: «El lunes, a las diez. Ya tengo una respuesta».', en: 'A message arrives on {name}\'s mobile. It\'s from Inés: "On Monday, at ten. I\'ve got an answer now."', pic: '📱🩺' },
  { w: 'amparo', es: 'Y yo todavía no tengo la llave del trastero... ¡Qué raro!', en: 'And I still haven\'t got the key to the storeroom... How strange!', pic: '🔑❓' },
  { stage: ['night', ['h', 'z'], 'València'] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Esta semana es muy especial. El lunes graniza en Madrid y Jorge hace el tiempo en la tele.', en: 'This week is very special. On Monday it hails in Madrid and Jorge does the weather on TV.' },
  { w: 'h', es: 'Inés dice: «Nada de viajes, nada de ruido». ¡Pero Zeta viaja en mi maleta!', en: 'Inés says: "No trips, no noise". But Zeta travels in my suitcase!' },
  { w: 'h', es: 'La llave del trastero no está. Conchi y Félix se casan el quince de mayo.', en: 'The storeroom key has gone. Conchi and Félix are getting married on the fifteenth of May.' },
  { w: 'h', es: 'En Valencia hace sol y veinte grados. Hay ninots, petardos, buñuelos y paella.', en: 'In Valencia it\'s sunny and twenty degrees. There are ninots, firecrackers, buñuelos and paella.' },
  { w: 'h', es: 'Zeta se escapa otra vez, con el pañuelo de Alba. ¡Es la gata más traviesa de España!', en: 'Zeta escapes again, with Alba\'s scarf. She\'s the naughtiest cat in Spain!' },
  { w: 'h', es: 'Mañana vamos a volver a Madrid. El sábado voy a ir a la Gymkhana. Y el lunes, a las diez, Inés va a tener una respuesta.', en: 'Tomorrow we\'re going to go back to Madrid. On Saturday I\'m going to go to the Gymkhana. And on Monday, at ten, Inés is going to have an answer.' },
  { w: 'n', es: 'Y ahora, tú. ¿Qué planes tienes? ¿Qué vas a hacer? Escribe tu diario.', en: 'And now, you. What plans have you got? What are you going to do? Write your diary.', pic: '📔' },
  { run: 'diario8' },
  { w: 'n', es: 'Fin del Mundo 8. ¡Muy bien, {name}! Próximo: La Gran Gymkhana de Lavapiés.', en: 'End of World 8. Well done, {name}! Next: The Great Lavapiés Gymkhana.', pic: '🏆' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords); `at` = Madrid or Valencia ----------------
const W8_AMBIENT = [
  { at: 'mad', w: 'vecino', es: '¡Qué frío! Y mañana va a llover otra vez. ¡Estoy harto de la lluvia!', en: 'How cold! And tomorrow it\'s going to rain again. I\'m fed up with the rain!' },
  { at: 'mad', w: 'vecina', es: 'Este fin de semana pienso salir al campo. ¡Si no llueve!', en: 'This weekend I\'m planning to go to the countryside. If it doesn\'t rain!' },
  { at: 'mad', w: 'paseante', es: 'Mi hijo va al polideportivo todos los días: natación, baloncesto, tenis... ¡Es más deportista que yo!', en: 'My son goes to the sports centre every day: swimming, basketball, tennis... He\'s sportier than me!' },
  { at: 'mad', w: 'paseante2', es: '¿Vas a ir a la Gymkhana del sábado? ¡Mis nietos van a ir!', en: 'Are you going to go to Saturday\'s Gymkhana? My grandchildren are going to go!' },
  { at: 'mad', w: 'vecino', es: 'En invierno nieva en la sierra. ¡Me encanta el esquí!', en: 'In winter it snows in the mountains. I love skiing!' },
  { at: 'mad', w: 'vecina', es: 'Esta noche voy al teatro con mi marido. ¡Por fin!', en: 'Tonight I\'m going to the theatre with my husband. At last!' },
  { at: 'mad', w: 'paseante', es: 'El verano que viene vamos a ir a la playa. ¡Al sur, donde hace calor!', en: 'Next summer we\'re going to go to the beach. To the south, where it\'s hot!' },
  { at: 'mad', w: 'paseante2', es: 'Mi hija se casa en junio. ¡La boda va a ser enorme!', en: 'My daughter is getting married in June. The wedding is going to be enormous!' },
  { at: 'mad', w: 'vecino', es: '¿Graniza? ¡En marzo! Este tiempo está loco.', en: 'Hail? In March! This weather is crazy.' },
  { at: 'mad', w: 'vecina', es: 'Yo leo una revista en el metro todas las mañanas.', en: 'I read a magazine on the metro every morning.' },
  { at: 'val', w: 'vecino', es: '¡Felices Fallas! ¿Vas a ver la cremà esta noche?', en: 'Happy Fallas! Are you going to watch the cremà tonight?' },
  { at: 'val', w: 'vecina', es: 'Mi falla es más bonita que esta. ¡Y más grande!', en: 'My falla is prettier than this one. And bigger!' },
  { at: 'val', w: 'paseante', es: 'Soy de Sevilla. La Feria de Abril es tan bonita como las Fallas... ¡pero con menos ruido!', en: 'I\'m from Sevilla. The Feria de Abril is as pretty as Las Fallas... but with less noise!' },
  { at: 'val', w: 'paseante2', es: 'Mañana es viernes: ¡a trabajar! Hoy, a bailar.', en: 'Tomorrow is Friday: back to work! Today, dancing.' },
  { at: 'val', w: 'vecino', es: 'Mi abuela hace los mejores buñuelos de Valencia. ¡Mejores que estos!', en: 'My grandmother makes the best buñuelos in Valencia. Better than these!' },
  { at: 'val', w: 'vecina', es: 'Hace viento esta noche. Las fallas se queman más rápido.', en: 'It\'s windy tonight. The fallas burn faster.' },
  { at: 'val', w: 'paseante', es: '¿Tienes planes para el verano? Yo voy a ir a la Tomatina, en agosto.', en: 'Have you got plans for the summer? I\'m going to go to the Tomatina, in August.' },
  { at: 'val', w: 'paseante2', es: 'Las Fallas son en marzo, pero hace calor como en primavera.', en: 'Las Fallas are in March, but it\'s as warm as in spring.' },
];
const W8_AMB_SLOTS = ['w8amb0', 'w8amb1', 'w8amb2', 'w8amb3'];
// fills SCRIPTS.w8amb0..3 for one level: lines with your due / tapped words first, the rest at random
function w8Ambient(level) {
  const focus = getFocusWords(8), at = level === 'w8fallas' ? 'val' : 'mad';
  const slots = LEVELS[level].npcs.filter(n => /^w8amb/.test(n[2]));
  const pool = W8_AMBIENT.filter(l => l.at === at && slots.some(n => n[1] === l.w));
  const scored = shuffle(pool).map(l => { const hit = focusHit(l.es, focus); return { l, hit, s: hit ? 1 : 0 }; }).sort((a, b) => b.s - a.s);
  slots.forEach(([, id, key], i) => {
    const mine = scored.filter(x => x.l.w === id), x = mine[i % mine.length] || scored[i % scored.length];
    SCRIPTS[key] = [{ w: id, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W8_AMB_SLOTS.forEach((k, i) => { SCRIPTS[k] = [{ w: W8_AMBIENT[i].w, es: W8_AMBIENT[i].es, en: W8_AMBIENT[i].en }]; });

// ---------------- episodes (map) ----------------
const WORLD8 = {
  n: 8, unit: 8, es: 'Mundo 8 · ¿Qué vas a hacer mañana?', en: 'World 8 · What are you going to do tomorrow?',
  episodes: [
    { id: 'w8e1', es: '¿Qué tiempo hace?', en: 'What\'s the weather like?', icon: '🌧️', x: 10, y: 56,
      play(done) { Stage.set('lluvia', ['h', 'z'], 'Lunes, 16 de marzo'); Dialogue.run(SCRIPTS.w8e1, done); } },
    { id: 'w8e2', es: 'Tiempo libre', en: 'Free time', icon: '🎾', x: 25, y: 24,
      play(done) { w8Ambient('w8lluvia'); Game.setScene(PlatformScene(LEVELS.w8lluvia, () => (UI.clear(), Stage.set('class', ['elena', 'h'], 'TIEMPO LIBRE Y PLANES'), Dialogue.run(SCRIPTS.w8e2b, done)))); } },
    { id: 'w8e3', es: 'La maleta', en: 'The suitcase', icon: '🧳', x: 40, y: 56,
      play(done) { Stage.set('flat', ['amparo', 'manolo', 'h'], '📞'); Dialogue.run(SCRIPTS.w8e3, done); } },
    { id: 'w8e4', es: 'Rumbo a Valencia', en: 'Off to Valencia', icon: '🚄', x: 55, y: 24,
      play(done) { Stage.set('atocha', ['amparo', 'rocio', 'andres', 'h'], '09:00 AVE VALENCIA · VÍA 5'); Dialogue.run(SCRIPTS.w8e4, done); } },
    { id: 'w8e5', es: 'La mascletà', en: 'The mascletà', icon: '💥', x: 71, y: 56,
      play(done) { Stage.set('valencia', ['h', 'z'], 'VALÈNCIA · SAN JOSÉ'); Dialogue.run(SCRIPTS.w8e5, done); } },
    { id: 'w8e6', es: 'La cremà', en: 'The cremà', icon: '🔥', x: 87, y: 24,
      play(done) {
        Stage.set('valencia', ['luis', 'sara', 'alba', 'h'], 'VALÈNCIA · SAN JOSÉ');
        Dialogue.run(SCRIPTS.w8e6, () => { w8Ambient('w8fallas'); Game.setScene(PlatformScene(LEVELS.w8fallas, () => (UI.clear(), Dialogue.run(SCRIPTS.w8end, () => { SAVE.gems[8] = true; persist(); done(); Screens.gem(8); })))); });
      } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  texts() {
    const out = [];
    for (const E of [W8_FIESTAS, W8_MALETA, W8_TEST, W8_VAIS, W8_NINOTS]) {
      out.push([E.intro, E.who, 'escena'], [E.end, E.who, 'escena']);
      for (const R of E.rounds) {
        out.push([R.say, R.who || E.who, 'escena'], [R.yes, R.who || E.who, 'escena']);
        for (const t of R.things) { if (t.label) out.push([t.label, null, 'escena']); for (const l of t.sign || []) out.push([l, null, 'escena']); }
      }
    }
    const Ti = W8_TIEMPO; out.push([Ti.intro, Ti.who, 'tiempo'], [Ti.end, Ti.who, 'tiempo']);
    for (const t of Ti.stickers) out.push([t.label, null, 'tiempo']);
    for (const s of Object.values(SPAIN_SPOTS)) out.push([s.label, null, 'tiempo']);
    for (const R of Ti.rounds) out.push([R.say, R.who || Ti.who, 'tiempo'], [R.yes, R.who || Ti.who, 'tiempo']);
    const H = W8_AGENDA; out.push([H.intro, H.who, 'horario'], [H.end, H.who, 'horario'], [H.days.map(d => d[0]).join(' · '), null, 'horario'], [H.never[0], null, 'horario']);
    for (const R of H.rounds) out.push([R.say, H.who, 'horario'], [R.yes, H.who, 'horario']);
    const Pl = W8_EQUIPAJE; out.push([Pl.intro, Pl.who, 'plato'], [Pl.end, Pl.who, 'plato']);
    for (const t of Pl.things) out.push([t.label, null, 'plato']);
    for (const R of Pl.rounds) {
      out.push([R.ask, R.who, 'plato'], [R.say, Pl.who, 'plato'], [R.dish, null, 'plato'], [R.yes, R.sin ? R.who : Pl.who, 'plato']);
      if (R.sin) out.push([R.sinSay, R.who, 'plato']);
    }
    const S = W8_PROGRAMA; out.push([S.intro, S.who, 'secuencia'], [S.end, S.who, 'secuencia']);
    for (const c of S.cards) out.push([c.es, S.who, 'secuencia']);
    const C = W8_CARRERA; out.push([C.intro, C.who, 'carrera'], [C.end, C.who, 'carrera']);
    for (const R of C.rounds) out.push([R.title, null, 'carrera'], [R.say, R.who || C.who, 'carrera'], [R.yes, R.who || C.who, 'carrera']);
    const B = W8_BUNUELOS; out.push([B.intro, B.who, 'puesto'], [B.end, B.who, 'puesto']);
    for (const t of B.items) out.push([t.label, null, 'puesto']);
    for (const R of B.rounds) out.push([R.say, R.who || B.who, 'puesto'], [R.yes, R.who || B.who, 'puesto']);
    for (const F of [W8_INVITACION, W8_BILLETE]) out.push([F.labels.join(' · '), null, 'form'], [F.rows().map(r => r.join(' ')).join(' · '), null, 'form']);
    return out;
  },
  // sentences only a kit ever says (wrong-answer replies): recorded, not counted as content
  speech() {
    const out = [];
    for (const E of [W8_FIESTAS, W8_MALETA, W8_TEST, W8_VAIS, W8_NINOTS, W8_TIEMPO, W8_CARRERA]) {
      const ws = new Set([E.who, ...E.rounds.map(R => R.who).filter(Boolean)]);
      for (const w of ws) out.push([E.wrong, w]);
    }
    out.push([W8_AGENDA.wrong, W8_AGENDA.who], [W8_PROGRAMA.again, W8_PROGRAMA.who]);
    for (const R of W8_EQUIPAJE.rounds) for (const t of W8_EQUIPAJE.things) if (!R.need.includes(t.id)) out.push([W8_EQUIPAJE.wrong.replace('{d}', R.dish).replace('{x}', t.label), W8_EQUIPAJE.who]);
    { const ws = new Set([W8_BUNUELOS.who, ...W8_BUNUELOS.rounds.map(R => R.who)]); for (const w of ws) out.push([W8_BUNUELOS.wrong, w], [W8_BUNUELOS.over, w]); }
    return out;
  },
  ambient: () => W8_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD8);

Object.assign(INLINE, {
  tiempo8: d => Tiempo(W8_TIEMPO, d),
  agenda8: d => Horario(W8_AGENDA, d),
  fiestas8: d => Escena(W8_FIESTAS, d),
  maleta8: d => Escena(W8_MALETA, d),
  equipaje8: d => Plato(W8_EQUIPAJE, d),
  test8: d => Escena(W8_TEST, d),
  carrera8: d => Carrera(W8_CARRERA, d),
  programa8: d => Secuencia(W8_PROGRAMA, d),
  vais8: d => Escena(W8_VAIS, d),
  ninots8: d => Escena(W8_NINOTS, d),
  bunuelos8: d => Puesto(W8_BUNUELOS, d),
});

// ---------------- grammar gem 8 ----------------
GEMS[8] = `
<p class="lead">Everything you used in World 8, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · Plans: ir a + infinitive</h3>
<table><tr><th>person</th><th>ir a + infinitive</th></tr>
<tr><td>yo</td><td><i>voy a viajar</i></td></tr><tr><td>tú</td><td><i>vas a venir</i></td></tr><tr><td>él / ella / usted</td><td><i>va a llover</i></td></tr>
<tr><td>nosotros/as</td><td><i>vamos a comer paella</i></td></tr><tr><td>vosotros/as</td><td><i>vais a ver la mascletà</i></td></tr><tr><td>ellos / ellas / ustedes</td><td><i>van a quemar la falla</i></td></tr></table>
<p>The second verb never changes: <i>voy a viajar</i>, not ~~voy a viajo~~. Questions: <i>¿Qué vas a hacer mañana?</i> · <i>¿Qué vais a hacer hoy?</i></p>
<h3>2 · Intentions: pensar + infinitive (no <i>a</i>)</h3>
<p><i>pienso, piensas, piensa, pensamos, pensáis, piensan</i> + infinitive: <i>El sábado pienso ir al teatro.</i> · <i>¿Qué pensáis hacer en Semana Santa?</i> · <i>Mis padres piensan venir a Madrid.</i></p>
<h3>3 · When? Future time words</h3>
<p><i>hoy</i> · <i>esta tarde</i> · <i>esta noche</i> · <i>mañana</i> · <i>pasado mañana</i> · <i>el fin de semana</i> · <i>dentro de tres días</i> · <i>el próximo mes / año</i> · <i>el mes / año que viene</i> · <i>en Navidad</i> · <i>el 19 de marzo</i>.</p>
<p><b>mañana</b> alone = tomorrow; <b>la mañana</b> = the morning: <i>mañana por la mañana</i> = tomorrow morning.</p>
<h3>4 · Comparing</h3>
<table><tr><th>structure</th><th>example</th></tr>
<tr><td><i>más</i> + adjective + <i>que</i></td><td><i>El tren es más rápido que el coche.</i></td></tr>
<tr><td><i>menos</i> + adjective + <i>que</i></td><td><i>una maleta menos cara que la roja</i></td></tr>
<tr><td><i>tan</i> + adjective + <i>como</i></td><td><i>Soy tan rápido como tú.</i></td></tr>
<tr><td><i>igual de</i> + adjective + <i>que</i></td><td><i>La gris es igual de grande que la mía.</i></td></tr>
<tr><td><i>tanto/a/os/as</i> + noun + <i>como</i></td><td><i>tantas flores como globos</i> · <i>tantos bolsillos como la de Nico</i></td></tr>
<tr><td>verb + <i>tanto como</i></td><td><i>Comes tanto como Andrés.</i></td></tr>
<tr><td><i>mejor / peor que</i></td><td><i>La natación es mejor que el sofá.</i></td></tr></table>
<p>Not ~~más bueno~~ but <b>mejor</b>; not ~~más malo~~ but <b>peor</b>.</p>
<h3>5 · The weather</h3>
<table><tr><th>hace + noun</th><th>está + adjective</th><th>hay + noun</th><th>verbs</th></tr>
<tr><td><i>hace sol, hace calor, hace frío, hace viento</i></td><td><i>está nublado, está soleado, está despejado</i></td><td><i>hay tormenta, hay nubes y claros</i></td><td><i>llueve, nieva, graniza</i></td></tr></table>
<p><i>hace</i> + noun takes <b>mucho</b>: <i>hace mucho calor</i> (not ~~muy calor~~). Questions: <i>¿Qué tiempo hace?</i> · <i>¿Qué tiempo va a hacer mañana?</i> → <i>Va a llover.</i> · <i>Va a hacer sol.</i></p>
<p>Compass: <i>el norte, el sur, el este, el oeste, el noreste, el sureste, el suroeste</i>. <i>En el norte llueve; en el sur hace sol.</i></p>
<h3>6 · Months and seasons</h3>
<p><i>enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre</i> (small letters!) · <i>la primavera, el verano, el otoño, el invierno</i>.</p>
<h3>7 · Describing people (2)</h3>
<p><i>fuerte / débil · pequeño · lento · limpio / sucio · sincero · mentiroso · perezoso · callado · tacaño · impuntual · independiente · agradable / desagradable · pesimista · travieso · terco · cotilla</i>.</p>
<h3>8 · Life in Spain: festivals</h3>
<p><b>Las Fallas</b> (Valencia, 15–19 March): huge monuments (<i>fallas</i>) with figures (<i>ninots</i>), the <i>mascletà</i> (firecrackers at 2 pm), the <i>Ofrenda</i> (flowers), and the <i>cremà</i> (everything burns on the night of 19 March). Eat <i>buñuelos</i> with chocolate, and <i>paella valenciana</i> (chicken, rabbit, green beans: no seafood!) at midday.
<b>Sanfermines</b> (Pamplona, July) · <b>Feria de Abril</b> (Sevilla) · <b>Carnaval</b> (Cádiz, February) · <b>Hogueras de San Juan</b> (Alicante, June) · <b>La Tomatina</b> (Buñol, August) · <b>San Isidro</b> (Madrid, 15 May) · <b>12 de octubre</b>: the Fiesta Nacional, a <i>día de fiesta</i> everywhere.</p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W8_CALLES = [{ id: 'norte', pic: '⬆️🎭', label: 'la calle del norte' }, { id: 'este', pic: '➡️🚗', label: 'la calle del este' },
  { id: 'sur', pic: '⬇️🎭', label: 'la calle del sur' }, { id: 'oeste', pic: '⬅️🚗', label: 'la calle del oeste' }].map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50, size: 2 }));
const W8_HUMO = [{ id: 'norte', pic: '⬆️🌫️', label: 'hacia el norte' }, { id: 'sur', pic: '⬇️☀️', label: 'hacia el sur' },
  { id: 'oeste', pic: '⬅️🌫️', label: 'hacia el oeste' }, { id: 'este', pic: '➡️🌫️', label: 'hacia el este' }].map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50, size: 2 }));
const W8_FALLITAS = [{ id: 'a', pic: '🎭🐈🐕🐕🐕' }, { id: 'ok', pic: '🎭🐈🐈🐕🐕' }, { id: 'b', pic: '🎭🐈🐈🐈🐕' }, { id: 'c', pic: '🎭🐕🐕' }]
  .map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50, size: 1.4 }));
const W8_REGALOS = [{ id: 'lampara', pic: '💡', label: 'la lámpara · 30 €' }, { id: 'cuadro', pic: '🖼️', label: 'el cuadro · 45 €' },
  { id: 'reloj', pic: '🕰️', label: 'el reloj · 60 €' }, { id: 'jarron', pic: '🏺', label: 'el jarrón · 25 €' }].map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50, size: 2.2 }));
const W8_EXTRAS = {
  clues: [
    { id: 'w8c1', ep: 'w8e3', pic: '🔑🚪', notes: [['La llave del trastero de Amparo no está en su gancho. Zeta mira la puerta del trastero.', 'The key to Amparo\'s storeroom isn\'t on its hook. Zeta stares at the green storeroom door.'], ['¿Quién se lleva la llave? ¿Y por qué mira Zeta esa puerta?', 'Who takes the key? And why does Zeta stare at that door?']] },
    { id: 'w8c2', ep: 'w8e4', pic: '🐈‍⬛🌧️', notes: [['Irene: «Anoche el gato negro está en la azotea, delante de la puerta del trastero. Toda la noche, con la lluvia».', 'Irene: "Last night the black cat is on the roof terrace, in front of the storeroom door. All night, in the rain."'], ['¿Qué espera el gato negro delante del trastero?', 'What is the black cat waiting for in front of the storeroom?']] },
    { id: 'w8c3', ep: 'w8e6', pic: '🐈🧣', notes: [['En Valencia, Zeta duerme debajo de la falla de Alba, encima de su pañuelo de fallera.', 'In Valencia, Zeta sleeps under Alba\'s falla, on top of her fallera scarf.'], ['La lista: el anuncio, la bufanda, el calcetín, la servilleta, el pañuelo... y la llave del trastero. ¿Dónde están?', 'The list: the advert, the scarf, the sock, the napkin, the fallera scarf... and the storeroom key. Where are they?']] },
  ],
  // ⭐ the boss: Nico's followers answer his post «Se busca gata gris» (a different speaker each round)
  boss: {
    who: 'n', bg: 'fallas', face: '🔎', track: { world: 8 },
    intro: 'Tres seguidores de Nico ven a la gata gris. Escucha y toca la respuesta.', introEn: 'Three of Nico\'s followers see the grey cat. Listen and tap the answer.',
    wrong: 'No, no. Escucha otra vez.', wrongEn: 'No, no. Listen again.',
    rounds: [
      { who: 'ana', scene: 'fallas', say: 'La veo en la calle del este, al lado de una falla más pequeña que un coche.', en: 'I can see her in the street to the east, next to a falla smaller than a car.',
        target: 'este', things: W8_CALLES, yes: '¡Eso es! La calle del este. ¡Corre!', yesEn: 'That\'s it! The street to the east. Run!' },
      { who: 'remedios', scene: 'fallas', say: '¡Hace viento! El humo va hacia el norte. La gata no quiere humo: va hacia el sur, donde está despejado.', en: 'It\'s windy! The smoke is going north. The cat doesn\'t want smoke: she\'s going south, where it\'s clear.',
        target: 'sur', things: W8_HUMO, yes: 'Sí: hacia el sur. ¡Remedios lo sabe todo! Ja, ja.', yesEn: 'Yes: south. Remedios knows everything! Ha ha.' },
      { who: 'fallero', scene: 'fallas', say: 'Está debajo de la falla de los niños: la falla con tantos gatos como perros.', en: 'She\'s under the children\'s falla: the falla with as many cats as dogs.',
        target: 'ok', things: W8_FALLITAS, yes: '¡Dos gatos y dos perros! Es la falla de Alba.', yesEn: 'Two cats and two dogs! It\'s Alba\'s falla.' },
    ],
    end: 'La falla de Alba... ¡Rápido! Se quema a las ocho.', endEn: 'Alba\'s falla... Quick! It burns at eight.',
  },
  // W4–8: one line; World 8's options are 6 words each
  diary: {
    title: ['Mis planes', 'My plans'],
    intro: 'Tu diario: ¿qué planes tienes? Elige una frase.', introEn: 'Your diary: what plans have you got? Choose one sentence.',
    slots: [
      { id: 'a', opts: [{ es: 'Mañana voy a estudiar mucho español.', en: 'Tomorrow I\'m going to study a lot of Spanish.' },
        { es: 'El próximo año pienso vivir aquí.', en: 'Next year I\'m planning to live here.' },
        { es: 'En Navidad pienso volver a casa.', en: 'At Christmas I\'m planning to go back home.' }] },
    ],
  },
  favores: [
    { id: 'w8f1', after: 'w8e3', icon: '🎁', title: ['El regalo de boda', 'The wedding present'], who: 'amparo', bg: 'shop', cast: ['amparo', 'h'], pay: 3,
      intro: [
        { w: 'amparo', es: '{name}, ¿me ayudas? Quiero comprar un regalo de boda para Conchi y Félix. Vamos a la tienda de Yolanda.', en: '{name}, will you help me? I want to buy a wedding present for Conchi and Félix. Let\'s go to Yolanda\'s shop.', pic: '🎁💍', ch: [
          { es: '¡Claro! ¿Qué les gusta?', en: 'Of course! What do they like?', r: [{ w: 'amparo', es: 'Les encanta bailar y leer por la noche. Escucha a Yolanda y toca el regalo.', en: 'They love dancing and reading at night. Listen to Yolanda and tap the present.' }] }] },
      ],
      kits: [
        { kit: 'escena', def: { who: 'yolanda', bg: 'shop', scene: 'tienda', face: '🎁',
          wrong: 'No, ese no. Escucha otra vez.', wrongEn: 'No, not that one. Listen again.',
          rounds: [
            { say: 'Para leer por la noche, la lámpara es perfecta. Es tan bonita como el cuadro, pero es menos cara.', en: 'For reading at night, the lamp is perfect. It\'s as pretty as the picture, but it\'s cheaper.', target: 'lampara',
              things: W8_REGALOS, yes: '¡Sí! La lámpara. ¡Es preciosa!', yesEn: 'Yes! The lamp. It\'s lovely!' },
          ] } },
        { kit: 'puesto', def: { who: 'yolanda', face: '💡', bg: 'shop', board: '🛋️ MUEBLES YOLANDA', items: [], charge: false,
          over: '¡Uy! Es demasiado.', overEn: 'Oops! That\'s too much.', wrong: 'No, eso no.', wrongEn: 'No, not that.',
          rounds: [{ say: 'La lámpara y el papel de regalo: son treinta euros con cincuenta.', en: 'The lamp and the wrapping paper: that\'s thirty euros fifty.', pay: 3050,
            yes: '¡Gracias! ¡Enhorabuena a los novios!', yesEn: 'Thanks! Congratulations to the happy couple!' }] } },
      ],
      thanks: [{ w: 'amparo', es: '¡Qué regalo tan bonito! Conchi va a estar muy contenta. Toma, tres euros por tu ayuda.', en: 'What a lovely present! Conchi is going to be very happy. Here, three euros for your help.', pic: '💶' }],
      again: [{ w: 'amparo', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
    { id: 'w8f2', after: 'w8e5', icon: '✉️', title: ['La postal para Irene', 'The postcard for Irene'], who: 'alba', bg: 'valencia', pay: 2,
      intro: [
        { w: 'alba', es: '¡{name}! Vamos a escribir una postal a Irene. ¡Está sola en Madrid, con la lluvia!', en: '{name}! Let\'s write a postcard to Irene. She\'s alone in Madrid, with the rain!', pic: '✉️🌧️', ch: [
          { es: '¡Buena idea! ¿Qué escribimos?', en: 'Good idea! What shall we write?', r: [{ w: 'alba', es: 'Escucha y ordena las palabras.', en: 'Listen and put the words in order.' }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'alba', items: [
        { es: 'Aquí hace sol y mucho calor.', en: 'Here it\'s sunny and very hot.' },
        { es: 'Esta noche vamos a ver la cremà.', en: 'Tonight we\'re going to watch the cremà.' },
        { es: 'Zeta está bien, pero es muy traviesa.', en: 'Zeta is fine, but she\'s very naughty.' },
      ] } }],
      thanks: [{ w: 'alba', es: '¡Qué postal tan bonita! Toma, dos euros para el sello... y para ti. ¡Gracias, {name}!', en: 'What a lovely postcard! Here, two euros for the stamp... and for you. Thanks, {name}!', pic: '💶' }],
      again: [{ w: 'alba', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
  ],
  // pins: the Madrid map; `map: 'valencia'` = the Valencia inset (hub.js)
  postcards: [
    { id: 'atocha', ep: 'w8e4', place: 'La estación de Atocha', icon: '🚄', pin: [64, 90], bg: 'atocha', board: '09:00 AVE VALENCIA · VÍA 5', cast: ['amparo', 'manolo', 'h'], es: 'La estación de Atocha: un jardín con palmeras y el AVE a Valencia. ¡Manolo llega a las nueve menos dos!', en: 'Atocha station: a garden with palm trees and the AVE to Valencia. Manolo arrives at two minutes to nine!' },
    { id: 'fallas', ep: 'w8e5', map: 'valencia', place: 'Las Fallas', icon: '🎭', pin: [50, 52], bg: 'valencia', board: 'LA FALLA GRANDE', cast: ['alba', 'manolo', 'h'], es: '¡Hola desde Valencia! La falla grande es enorme. ¡Y un ninot es igual de gordito que Manolo!', en: 'Hello from Valencia! The big falla is enormous. And one ninot is just as chubby as Manolo!' },
    { id: 'turia', ep: 'w8e4', map: 'valencia', place: 'El jardín del Turia', icon: '🌳', pin: [36, 30], bg: 'turia', board: 'EL JARDÍN DEL TURIA', cast: ['andres', 'alba', 'h'], es: 'El jardín del Turia: un río sin agua y un parque muy largo. ¡Corro tan rápido como Andrés!', en: 'The Turia gardens: a river with no water and a very long park. I run as fast as Andrés!' },
  ],
};
WORLD8.extras = W8_EXTRAS;
{ const t = WORLD8.texts, s = WORLD8.speech; WORLD8.texts = () => [...t.call(WORLD8), ...extrasTexts(W8_EXTRAS)]; WORLD8.speech = () => [...s.call(WORLD8), ...extrasSpeech(W8_EXTRAS)]; }
INLINE.boss8 = d => Escena(W8_EXTRAS.boss, d);
INLINE.diario8 = d => Diario.build(8, d);

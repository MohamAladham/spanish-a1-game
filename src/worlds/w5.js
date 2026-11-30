// ===== worlds/w5.js: World 5 · Nuestra salud (Unidad 5) — all Spanish lives here =====
// Tuesday (day 9): the hero has a cold after the rain of World 4. Irene's thermometer, the cita by phone, the centro de salud
// (the health card, the waiting room, Tom the nurse, the doctor), Nuria's pharmacy and the first-aid kit, Inés says Zeta isn't
// ill (she eats and sleeps a lot), and at night Manolo feels very ill on the stairs: the hero calls 112. Zeta is found asleep
// by the terrace door. Grammar: doler (every person), estar / tener + symptoms, tener que / hay que, ¿por qué? / porque.
// Rules: A1 Spain Spanish, every line has `en`.
'use strict';

Object.assign(CHARS, {
  tom: { n: 'Tom', e: '👨🏼‍⚕️', v: 'alvaro_hi', c: '#fdfefe' },
  doctora: { n: 'Doctora Ortega', e: '👩🏽‍⚕️', v: 'ximena_lo', c: '#fdfefe' },
  lourdes: { n: 'Lourdes', e: '💁🏻‍♀️', v: 'elvira_hi', c: '#5dade2' },
  sophie: { n: 'Sophie', e: '👩🏼', v: 'ximena_hi', c: '#9b59b6' },
  operadora: { n: 'Emergencias 112', e: '🎧', v: 'ximena_hi', c: '#c0392b' },
  alex: { n: 'Álex', e: '🧑🏻‍⚕️', v: 'alvaro_lo', c: '#f39c12' },
});

// the health card (Form overlay): what the hero answers fills it in
const W5_FORM = {
  title: '🏥 Tarjeta sanitaria · Comunidad de Madrid',
  labels: ['Nombre', 'Apellido', 'Fecha de nacimiento', 'Edad', 'Profesión', 'Domicilio', 'Teléfono'],
  rows: h => [['Nombre', h.name], ['Apellido', h.surname], ['Fecha de nacimiento', 'pasaporte ✓'], ['Edad', h.age],
    ['Profesión', h.job != null ? JOBS[h.job][h.g] : ''], ['Domicilio', h.addr || 'C/ de las Flores, 12, 3.º B'], ['Teléfono', h.phone]],
};

// ---------------- Episode 1 · ¡Achís! (the flat, Tuesday 08:00) ----------------
SCRIPTS.w5e1 = [
  { stage: ['flat', ['h', 'z'], 'El dormitorio'] },
  { w: 'n', es: 'Es martes. Son las ocho de la mañana. {name} está en la cama, en su dormitorio.', en: 'It\'s Tuesday. It\'s eight in the morning. {name} is in bed, in their bedroom.', pic: '🛏️' },
  { w: 'h', es: '¡Achís! ¡Achís! Uf... Tengo frío. Y ahora tengo calor. ¿Qué me pasa?', en: 'Atchoo! Atchoo! Ugh... I\'m cold. And now I\'m hot. What\'s wrong with me?', pic: '🤧' },
  { w: 'n', es: 'Zeta duerme encima de la cama. No se despierta a las siete, como todos los días. ¡Duerme y duerme!', en: 'Zeta is sleeping on the bed. She doesn\'t wake up at seven, like every day. She sleeps and sleeps!', pic: '🐈💤' },
  { stage: ['flat', ['irene', 'h', 'z'], 'El dormitorio'] },
  { w: 'irene', es: '¡Buenos días, {name}! ¿Todavía estás en la cama? ¿Qué te pasa?', en: 'Good morning, {name}! Are you still in bed? What\'s wrong?' },
  { w: 'irene', es: 'Tienes mala cara. ¿Qué tal estás?', en: 'You don\'t look well. How are you?', ch: [
    { es: 'No me encuentro bien.', en: 'I don\'t feel well.', tu: 1, r: [{ w: 'irene', es: '¡Ay, pobre! Es por la lluvia de anoche. ¡Normal!', en: 'Oh, poor thing! It\'s because of last night\'s rain. No wonder!' }] },
    { es: 'Estoy muy mal. ¡Me duele todo!', en: 'I\'m really ill. Everything hurts!', r: [{ w: 'irene', es: '¡Ay, pobre! Es por la lluvia de anoche. ¡Normal!', en: 'Oh, poor thing! It\'s because of last night\'s rain. No wonder!' }] },
  ] },
  { w: 'irene', es: '¿Te duele la cabeza?', en: 'Does your head hurt?' },
  { w: 'h', es: 'Sí, me duele mucho la cabeza. Y me duele la garganta: ¡tengo la boca muy seca!', en: 'Yes, my head really hurts. And my throat hurts: my mouth is really dry!', pic: '🤕' },
  { w: 'irene', es: '¿Y tienes tos? ¿Te duelen los ojos?', en: 'And have you got a cough? Do your eyes hurt?' },
  { w: 'h', es: 'Sí, tengo tos. ¡Cof, cof! Y me duelen los ojos y la espalda.', en: 'Yes, I\'ve got a cough. Cough, cough! And my eyes and my back hurt.', pic: '😷' },
  { w: 'irene', es: 'Espera. En el botiquín hay un termómetro. Está en el baño, encima del lavabo.', en: 'Wait. There\'s a thermometer in the first-aid kit. It\'s in the bathroom, above the washbasin.', pic: '🌡️' },
  { w: 'n', es: 'Irene trae el termómetro. Un minuto... Treinta y ocho grados y medio.', en: 'Irene brings the thermometer. One minute... Thirty-eight and a half degrees.', pic: '🌡️' },
  { w: 'irene', es: '¡Treinta y ocho y medio! Tienes fiebre. Estás resfriad{o|a}... o tienes gripe.', en: 'Thirty-eight and a half! You\'ve got a temperature. You\'ve got a cold... or you\'ve got flu.' },
  { w: 'h', es: 'Me duele la cabeza y tengo fiebre. Y estoy muy cansad{o|a}.', en: 'I\'ve got a headache and a temperature. And I\'m very tired.' },
  { w: 'irene', es: 'Claro: tienes sueño y estás cansad{o|a}. ¡Estás enferm{o|a}! Hoy no puedes salir de casa.', en: 'Of course: you\'re sleepy and tired. You\'re ill! Today you can\'t leave the house.' },
  { w: 'h', es: 'Y tengo mucha sed. ¿Me das un vaso de agua, por favor?', en: 'And I\'m really thirsty. Can you give me a glass of water, please?', pic: '🥛' },
  { w: 'irene', es: 'Toma. Aquí tienes un vaso de agua y una botella para la mesita. Hay que beber mucha agua.', en: 'Here you go. Here\'s a glass of water and a bottle for the bedside table. You have to drink lots of water.', pic: '🥛🍶' },
  { w: 'irene', es: 'En el frigorífico hay zumo de naranja. Y caliento un poco de leche en el microondas, ¿vale?', en: 'There\'s orange juice in the fridge. And I\'ll heat up a bit of milk in the microwave, OK?', pic: '🧃♨️' },
  { w: 'irene', es: 'Hoy no te duchas, ¿eh? Con fiebre, mejor no.', en: 'You\'re not having a shower today, eh? With a temperature, better not.' },
  { w: 'h', es: 'No, hoy no me ducho, no me visto... ¡y no me peino! Ja, ja. Normalmente me levanto a las siete y media, pero hoy no puedo.', en: 'No, today I\'m not having a shower, I\'m not getting dressed... and I\'m not combing my hair! Ha ha. I usually get up at half past seven, but today I can\'t.', pic: '🛌' },
  { w: 'h', es: 'Hoy llevo un pijama viejo y unos calcetines de lana. ¡Parezco un fantasma!', en: 'Today I\'m wearing old pyjamas and woolly socks. I look like a ghost!', pic: '🧦👻' },
  { w: 'irene', es: 'Ja, ja. Yo sí: me ducho, me lavo los dientes, me visto y me pongo el abrigo. ¡Hoy hace mucho frío!', en: 'Ha ha. Well, I am: I\'m having a shower, brushing my teeth, getting dressed and putting my coat on. It\'s very cold today!', pic: '🧥' },
  { w: 'irene', es: 'Si tienes frío, te pones el jersey gordo. Y si tienes calor, te lo quitas. ¿Vale?', en: 'If you\'re cold, put on the thick jumper. And if you\'re hot, take it off. OK?', pic: '🧶' },
  { w: 'irene', es: 'Mi hermano nunca está enfermo. Se baña con agua fría todas las mañanas y va al trabajo en moto... ¡con el pelo mojado!', en: 'My brother is never ill. He has a cold bath every morning and goes to work by motorbike... with wet hair!', pic: '🏍️💧' },
  { w: 'h', es: '¿Con agua fría? ¡No me gusta nada el agua fría! Me muero de frío solo con pensarlo.', en: 'With cold water? I don\'t like cold water at all! I\'m freezing just thinking about it.' },
  { w: 'irene', es: 'Tienes que descansar. Y tienes que ir al médico: con fiebre, hay que ir al médico.', en: 'You have to rest. And you have to go to the doctor: with a temperature, you have to go to the doctor.', pic: '🩺' },
  { w: 'h', es: '¿Al médico? Pero no tengo tarjeta sanitaria. ¡Soy nuev{o|a} en Madrid!', en: 'To the doctor? But I haven\'t got a health card. I\'m new in Madrid!', pic: '💳' },
  { w: 'irene', es: 'No pasa nada. Pides la tarjeta sanitaria en el centro de salud. ¡Es gratis!', en: 'No problem. You ask for the health card at the health centre. It\'s free!', pic: '🏥' },
  { w: 'irene', es: 'Tienes que llevar el pasaporte y el empadronamiento. ¡Ya estás empadronad{o|a}! ¿Recuerdas a Carmen, en el Ayuntamiento?', en: 'You have to take your passport and your registration. You\'re already registered! Do you remember Carmen, at the town hall?' },
  { w: 'irene', es: 'El centro de salud está muy cerca, al final de nuestra calle, al lado de la farmacia de Nuria.', en: 'The health centre is very close, at the end of our street, next to Nuria\'s pharmacy.' },
  { w: 'irene', es: 'Primero hay que pedir cita. Hay una aplicación en el móvil... ¿Sabes tu contraseña?', en: 'First you have to make an appointment. There\'s an app on your phone... Do you know your password?', pic: '📱🔒' },
  { w: 'h', es: 'No, no recuerdo la contraseña. ¡Y la aplicación es muy difícil!', en: 'No, I can\'t remember the password. And the app is very difficult!' },
  { w: 'irene', es: '¡Ja, ja! Sí, esa aplicación no tiene ni pies ni cabeza. Mejor llamas por teléfono.', en: 'Ha ha! Yes, that app makes no sense at all. You\'d better phone.', pic: '📞' },
  { w: 'irene', es: 'El número está en la pizarra de la cocina, debajo de la lista de la compra. Escucha y marca el número.', en: 'The number is on the whiteboard in the kitchen, under the shopping list. Listen and dial the number.', pic: '📝' },
  { run: 'cita5' },
  { stage: ['flat', ['lourdes', 'h'], 'Centro de salud · Teléfono'] },
  { w: 'lourdes', es: 'Centro de salud Lavapiés, buenos días. ¿Dígame?', en: 'Lavapiés health centre, good morning. Hello?' },
  { w: 'h', es: 'Buenos días. Quiero pedir cita con el médico, por favor.', en: 'Good morning. I\'d like to make an appointment with the doctor, please.' },
  { w: 'lourdes', es: '¿Para cuándo?', en: 'For when?' },
  { w: 'h', es: '¿Puede ser hoy por la mañana? ¡Estoy muy mal!', en: 'Can it be this morning? I feel really ill!' },
  { w: 'lourdes', es: 'Sí, puede ser hoy. Hay dos citas libres por la mañana.', en: 'Yes, it can be today. There are two free appointments in the morning.' },
  { w: 'lourdes', es: 'Muy bien. ¿Qué le pasa?', en: 'Very good. What\'s wrong? (formal)', ch: [
    { es: 'Estoy resfriad{o|a} y tengo tos.', en: 'I\'ve got a cold and a cough.', tu: 1, r: [{ w: 'lourdes', es: 'Vale. ¿Y tiene fiebre?', en: 'OK. And have you got a temperature? (formal)' }, { w: 'h', es: 'Sí, tengo treinta y ocho y medio.', en: 'Yes, it\'s thirty-eight and a half.' }] },
    { es: 'Me duele la cabeza y tengo fiebre.', en: 'I\'ve got a headache and a temperature.', r: [{ w: 'lourdes', es: 'Vale. ¿Y tiene tos?', en: 'OK. And have you got a cough? (formal)' }, { w: 'h', es: 'Sí, tengo tos y me duele la garganta.', en: 'Yes, I\'ve got a cough and my throat hurts.' }] },
  ] },
  { w: 'lourdes', es: '¿Me da su número de tarjeta sanitaria?', en: 'Can you give me your health card number? (formal)' },
  { w: 'h', es: 'No tengo tarjeta sanitaria. Soy nuev{o|a} en Madrid, pero estoy empadronad{o|a}.', en: 'I haven\'t got a health card. I\'m new in Madrid, but I\'m registered.' },
  { w: 'lourdes', es: 'No pasa nada. Tiene que venir a las diez y media con el pasaporte. Hacemos la tarjeta aquí.', en: 'No problem. You have to come at half past ten with your passport. We make the card here. (formal)' },
  { w: 'lourdes', es: 'Y después tiene cita con la doctora Ortega, a las once y cuarto. Consulta tres.', en: 'And then you have an appointment with Doctor Ortega, at quarter past eleven. Consulting room three. (formal)', pic: '🕚' },
  { w: 'h', es: 'A las diez y media, con el pasaporte. Consulta tres. ¡Muchas gracias!', en: 'At half past ten, with my passport. Consulting room three. Thanks a lot!' },
  { stage: ['flat', ['irene', 'h', 'z'], 'El dormitorio'] },
  { w: 'irene', es: '¿Ves? ¡Muy fácil! Y mira a Zeta: tampoco se levanta. ¿Está enferma también?', en: 'See? Very easy! And look at Zeta: she isn\'t getting up either. Is she ill too?', pic: '🐈' },
  { w: 'irene', es: 'Esta semana come muchísimo: ¡desayuna dos veces al día! Su pescado y mi tostada. Y después duerme y duerme...', en: 'This week she\'s eating loads: she has breakfast twice a day! Her fish and my toast. And then she sleeps and sleeps...', pic: '🐟🍞', clue: 'w5c1' },
  { w: 'h', es: '¿Dos desayunos? ¡Qué raro! Normalmente come poco.', en: 'Two breakfasts? How strange! She usually eats very little.' },
  { w: 'irene', es: 'Me encantan los gatos, pero no me gusta nada su pelo en el sofá. ¡Y ahora Zeta duerme en tu cama! Ja, ja.', en: 'I love cats, but I don\'t like their hair on the sofa at all. And now Zeta sleeps on your bed! Ha ha.' },
  { w: 'irene', es: 'Mi amiga Inés es veterinaria. Yo no sé nada de gatos enfermos. ¡Hay que preguntar a Inés!', en: 'My friend Inés is a vet. I don\'t know anything about ill cats. We have to ask Inés!', pic: '🩺🐈' },
  { w: 'n', es: '¡Din, don! Alguien llama a la puerta. Es Amparo, con una olla.', en: 'Ding dong! Someone is at the door. It\'s Amparo, with a pot.', pic: '🍲' },
  { stage: ['flat', ['amparo', 'toby', 'irene', 'h', 'z'], 'El dormitorio'] },
  { w: 'amparo', es: '¡Buenos días! ¿Estás enferm{o|a}? Lo sé por Irene. Te traigo sopa: ¡la sopa de la abuela lo cura todo!', en: 'Good morning! Are you ill? Irene told me. I\'ve brought you soup: grandma\'s soup cures everything!', pic: '🍲' },
  { w: 'h', es: '¡Muchas gracias, Amparo! Es usted muy amable. ¿Y qué tal está usted?', en: 'Thank you very much, Amparo! You\'re very kind. And how are you? (formal)' },
  { w: 'amparo', es: 'Yo, muy bien. Pero Manolo también está resfriado: tiene tos y le duele la espalda.', en: 'Me, very well. But Manolo has a cold too: he has a cough and his back hurts.', pic: '👴🏽🤧' },
  { w: 'amparo', es: 'Irene, ¿tienes algo para la tos? ¡Manolo tose toda la noche y no duermo nada!', en: 'Irene, have you got anything for a cough? Manolo coughs all night and I don\'t sleep at all!' },
  { w: 'irene', es: 'Lo siento, Amparo. Nuestro botiquín está casi vacío. Nuria, en la farmacia, tiene de todo.', en: 'Sorry, Amparo. Our first-aid kit is almost empty. Nuria, at the pharmacy, has everything.' },
  { w: 'amparo', es: '¡Y no quiere ir al médico! Los hombres, cuando están enfermos, son como niños. Ja, ja.', en: 'And he doesn\'t want to go to the doctor! Men, when they\'re ill, are like children. Ha ha.' },
  { w: 'amparo', es: 'Los abuelos de Martina somos muy diferentes: yo nunca estoy enferma y él siempre tiene algo. ¡Hoy le duelen las piernas!', en: 'Martina\'s grandparents are very different: I\'m never ill and he always has something. Today his legs hurt!' },
  { w: 'irene', es: '¡Amparo habla por los codos! Ja, ja. Amparo, ¿tiene usted prisa?', en: 'Amparo never stops talking! Ha ha. Amparo, are you in a hurry? (formal)' },
  { w: 'amparo', es: 'Sí, sí, me voy. Pero el ascensor no funciona: ¡ochenta escalones! Manolo sube muy despacio, pobre.', en: 'Yes, yes, I\'m off. But the lift doesn\'t work: eighty steps! Manolo goes up very slowly, poor thing.', pic: '🪜' },
  { w: 'toby', es: '¡Guau! ¡Guau, guau!', en: 'Woof! Woof, woof!' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { stage: ['flat', ['amparo', 'toby', 'irene', 'h'], 'El dormitorio'] },
  { w: 'n', es: 'Toby ladra. Zeta salta de la cama, corre por el pasillo y sale por la puerta. ¡Adiós, Zeta!', en: 'Toby barks. Zeta jumps off the bed, runs down the hall and goes out of the door. Bye, Zeta!', pic: '🐕🐈💨' },
  { w: 'amparo', es: '¡Ay, Toby! ¡Qué perro! Lo siento mucho.', en: 'Oh, Toby! What a dog! I\'m really sorry.' },
  { w: 'irene', es: 'Tranquil{o|a}: Zeta siempre vuelve. Y tú, primero el médico, ¿eh? Yo me voy al colegio: son las ocho y cuarto.', en: 'Don\'t worry: Zeta always comes back. And you, the doctor first, eh? I\'m off to school: it\'s quarter past eight.', pic: '🚲' },
  { w: 'irene', es: 'Esta tarde, después de clase, me corto el pelo en la peluquería de Ion. ¡Hasta luego! ¡Y bebe agua!', en: 'This afternoon, after school, I\'m getting my hair cut at Ion\'s salon. See you later! And drink water!' },
  { w: 'h', es: '¡Hasta luego! Primero la sopa de Amparo... y después, al centro de salud. ¡Achís!', en: 'See you later! First Amparo\'s soup... and then, to the health centre. Atchoo!', pic: '🍲🏥' },
];

// ---------------- Episode 2 · Al centro de salud (platform: Lavapiés in the morning) ----------------
SCRIPTS.w5omar = [
  { w: 'omar', es: '¡Hola, {name}! ¿Qué te pasa? Tienes los ojos rojos.', en: 'Hi, {name}! What\'s wrong? Your eyes are red.', pic: '🥖' },
  { w: 'omar', es: 'Yo tengo sueño: trabajo toda la noche. ¡Ahora me voy a la cama! ¿Zeta? Sí, ¡mira, allí va! Corre hacia el centro de salud.', en: 'I\'m sleepy: I work all night. Now I\'m off to bed! Zeta? Yes, look, there she goes! She\'s running towards the health centre.' },
];
SCRIPTS.w5rosa = [
  { w: 'rosa', es: '¡Hola! Hoy me duelen los pies. ¡Camino veinte kilómetros al día!', en: 'Hi! My feet hurt today. I walk twenty kilometres a day!', pic: '🦶📬' },
  { w: 'rosa', es: 'Por la noche pongo los pies en agua caliente. ¡Qué bien!', en: 'At night I put my feet in hot water. Lovely!' },
];
SCRIPTS.w5raul = [
  { w: 'raul', es: '¡Ey, {name}! Me duele la rodilla. ¡Siempre me caigo de la bici! ¡Qué tonto soy!', en: 'Hey, {name}! My knee hurts. I\'m always falling off my bike! I\'m so silly!', pic: '🚴🤕' },
  { w: 'raul', es: 'No es grave. Pero hoy no trabajo: tengo que descansar.', en: 'It isn\'t serious. But today I\'m not working: I have to rest.' },
];
SCRIPTS.w5ion = [
  { w: 'ion', es: '¡Hola! ¿Estás resfriad{o|a}? ¡Uy! No me das la mano, ¿eh? Ja, ja.', en: 'Hi! Have you got a cold? Oh, don\'t shake my hand, eh? Ha ha.', pic: '💈' },
  { w: 'ion', es: 'Hay que lavarse las manos con agua y jabón muchas veces al día. ¡Yo siempre me lavo las manos!', en: 'You have to wash your hands with soap and water many times a day. I always wash my hands!', pic: '🧼' },
];
SCRIPTS.w5paco = [
  { w: 'paco', es: '¡Hola! Me duele el cuello: conduzco el taxi ocho horas al día.', en: 'Hi! My neck hurts: I drive the taxi eight hours a day.', pic: '🚕' },
  { w: 'paco', es: 'Mi madre tiene noventa años y nunca está enferma. ¡Y yo siempre tengo algo! Ja, ja.', en: 'My mother is ninety and she\'s never ill. And I always have something! Ha ha.' },
];
SCRIPTS.w5sergio = [
  { w: 'sergio', es: '¡Hola! ¿Un chocolate caliente? ¡Es bueno para la garganta! Ja, ja.', en: 'Hi! A hot chocolate? It\'s good for your throat! Ha ha.', pic: '🍫' },
  { w: 'sergio', es: 'Bueno, no: con fiebre hay que beber agua y zumo. ¡Nada de chocolate!', en: 'Well, no: with a temperature you have to drink water and juice. Not chocolate!' },
];
SCRIPTS.w5nuria = [
  { w: 'nuria', es: '¡Hola, {name}! ¿Qué te pasa? ¡Tienes la nariz muy roja!', en: 'Hi, {name}! What\'s wrong? Your nose is very red!', pic: '💊' },
  { w: 'h', es: 'Estoy resfriad{o|a}. Tengo fiebre y tos. Voy al centro de salud: tengo cita.', en: 'I\'ve got a cold. I\'ve got a temperature and a cough. I\'m going to the health centre: I have an appointment.' },
  { w: 'nuria', es: '¡Muy bien! Mira el mapa del barrio. El centro de salud no está lejos: está al lado de la farmacia, a la derecha.', en: 'Very good! Look at the map of the neighbourhood. The health centre isn\'t far: it\'s next to the pharmacy, on the right.', pic: '🗺️🏥' },
  { w: 'nuria', es: 'Está entre la farmacia y el banco, enfrente de la churrería. La puerta es verde. Delante de la puerta hay dos bancos, y detrás del edificio hay un parque pequeño.', en: 'It\'s between the pharmacy and the bank, opposite the churros shop. The door is green. In front of the door there are two benches, and behind the building there\'s a small park.' },
  { w: 'nuria', es: 'Y la clínica veterinaria de Inés está a la izquierda, al final de la calle.', en: 'And Inés\'s vet clinic is on the left, at the end of the street.', pic: '⬅️🐾' },
  { w: 'h', es: '¿A qué hora abre la farmacia? ¿Y a qué hora cierra?', en: 'What time does the pharmacy open? And what time does it close?' },
  { w: 'nuria', es: 'Normalmente abre de nueve a diez: de las nueve de la mañana a las diez de la noche. Pero esta semana estamos de guardia: ¡abrimos toda la noche! Después ven con la receta.', en: 'Normally it\'s open from nine to ten: from nine in the morning to ten at night. But this week we\'re on duty: we\'re open all night! Come back later with the prescription.' },
  { w: 'nuria', es: 'Y una cosa: Zeta está en la puerta del centro de salud. ¡Una gata gris en el centro de salud! Ja, ja.', en: 'And one thing: Zeta is at the door of the health centre. A grey cat at the health centre! Ha ha.', pic: '🐈🏥' },
  { w: 'nuria', es: '¿Tu gata también está enferma? ¡Qué familia! Ja, ja. ¡Corre!', en: 'Is your cat ill too? What a family! Ha ha. Run!' },
];
LEVELS.w5calle = {
  title: 'Al centro de salud', time: 'day', width: 182, exit: 174, exitLabel: '🏥 Centro de salud', exitNeeds: 'w5nuria',
  exitMsg: '¿Y Zeta? Habla con Nuria, en la farmacia.',
  intro: [{ w: 'n', es: 'Lavapiés, por la mañana. Son las diez. {name} tiene fiebre y le duele todo el cuerpo.', en: 'Lavapiés, in the morning. It\'s ten o\'clock. {name} has a temperature and their whole body hurts.' },
    { w: 'n', es: 'Lleva el pasaporte en la mochila. El centro de salud está al final de la calle, al lado de la farmacia.', en: 'They have their passport in their backpack. The health centre is at the end of the street, next to the pharmacy.' },
    { w: 'n', es: 'Hoy vas despacio: estás enferm{o|a}. ¡Y cuidado con las palomas!', en: 'Today you go slowly: you\'re ill. And watch out for the pigeons!' }],
  signs: [[4, '☀️ Martes · 10:00'], [10, '🕙 Son las diez y cinco.'], [18, '🧼 Hay que lavarse las manos.'], [30, '🤧 ¿Tienes tos? ¿Tienes fiebre? Tienes que ir al médico.'],
    [42, '💧 Hay que beber mucha agua.'], [54, '🕙 Son las diez y diez.'], [64, '🦷 Dentista: ¿te duelen las muelas?'], [76, '🚑 Urgencias: llama al 112 · 24 horas'],
    [88, '🐾 Clínica veterinaria: de 9 a 22 h'], [100, '😴 ¿Tienes sueño? Hay que dormir ocho horas.'], [110, '🕙 Son las diez y veinte.'], [120, '🕥 Son las diez y veinticinco.'],
    [124, '🍊 Para el resfriado: hay que comer fruta.'], [134, '💊 Farmacia: de 9 a 22 h'], [150, '🕥 Son las diez y media.'], [160, '🏥 Centro de salud: de lunes a viernes, de 8 a 21 h'], [172, '🏥 Centro de salud ➜']],
  buildings: [[10, 7, 6, 'PANADERÍA', '#f9e79f'], [36, 8, 6, 'PELUQUERÍA', '#e8daef'], [60, 8, 6, 'DENTISTA', '#d6eaf8'], [84, 10, 6, 'VETERINARIA', '#d5f5e3'],
    [104, 8, 6, 'CHURRERÍA', '#fdebd0'], [128, 8, 6, 'FARMACIA', '#abebc6'], [156, 12, 7, 'CENTRO DE SALUD', '#e3f1ea']],
  npcs: [[14, 'omar', 'w5omar'], [26, 'rosa', 'w5rosa'], [38, 'ion', 'w5ion'], [52, 'vecino', 'w5amb0'], [66, 'raul', 'w5raul'], [80, 'vecina', 'w5amb1'],
    [94, 'paseante', 'w5amb2'], [108, 'sergio', 'w5sergio'], [126, 'paco', 'w5paco'], [144, 'paseante2', 'w5amb3'], [138, 'nuria', 'w5nuria']],
  q: [[18, 10, 'el resfriado'], [19, 10, 'coin'], [44, 10, 'el cuerpo'], [45, 10, 'coin'], [70, 9, 'la urgencia'], [71, 9, 'coin'],
    [104, 10, 'el jabón'], [105, 10, 'coin'], [140, 10, 'la alergia'], [141, 10, 'coin']],
  plats: [[86, 11, 3, 'p'], [90, 8, 3, 'p'], [94, 5, 8, 'p'], [146, 11, 4, 'p']],
  steps: [[162, 3]],
  stickers: [[6, 12, 'tener tos'], [30, 12, 'tener fiebre'], [58, 12, 'la nariz'], [95, 3, 'el pie'], [98, 3, 'la mano'], [118, 12, 'estar resfriado / resfriada'], [152, 12, 'la tarjeta sanitaria']],
  coins: [[32, 12, 3], [96, 4, 3], [114, 11, 3], [158, 12, 3]],
  gaps: [[24, 2], [78, 2], [116, 3], [148, 2]],
  enemies: [30, 62, 90, 124, 160],
  zeta: [34, 110, 168],
};

// ---------------- Episode 3 · La sala de espera (the centro de salud, 10:30) ----------------
// La sala de espera (Escena kit): why does each patient come? (porque) → tap the picture; then hear the answer, pick the question
const W5_PICS = [{ id: 'piernas', pic: '🦵', x: 12, y: 32 }, { id: 'gripe', pic: '🤒', x: 37, y: 32 }, { id: 'nauseas', pic: '🤢', x: 62, y: 32 }, { id: 'corte', pic: '☝️🩸', x: 87, y: 32 },
  { id: 'quema', pic: '✋🔥', x: 12, y: 72 }, { id: 'muela', pic: '🦷', x: 37, y: 72 }, { id: 'alergia', pic: '🌼🤧', x: 62, y: 72 }, { id: 'tobillo', pic: '🦶⚽', x: 87, y: 72 }].map(t => Object.assign(t, { size: 2.2 }));
const W5_Q = ok => [{ id: 'q1', label: '¿Por qué vienes al centro de salud?', x: 27, y: 30 }, { id: 'q2', label: '¿A qué hora es tu cita?', x: 73, y: 30 },
  { id: 'q3', label: '¿Dónde está la farmacia?', x: 27, y: 72 }, { id: 'q4', label: '¿Por qué no vas al colegio hoy?', x: 73, y: 72 }].map(t => Object.assign(t, { ok: t.id === ok, size: 1 }));
const W5_SALA = {
  who: 'tom', bg: 'consulta', scene: 'consulta', face: '📋',
  intro: 'Escucha: ¿por qué viene cada paciente? Toca el dibujo.', introEn: 'Listen: why is each patient here? Tap the picture.',
  wrong: 'No, no es eso. Escucha otra vez.', wrongEn: 'No, that\'s not it. Listen again.',
  rounds: [
    { who: 'dolores', say: 'Vengo porque me duelen mucho las piernas. ¡Tengo ochenta años!', en: 'I\'ve come because my legs really hurt. I\'m eighty!', target: 'piernas',
      yes: 'Eso es. Le duelen las piernas.', yesEn: 'That\'s right. Her legs hurt.', things: W5_PICS },
    { who: 'bilal', say: 'Porque tengo gripe: tengo fiebre y me duele todo el cuerpo.', en: 'Because I\'ve got flu: I\'ve got a temperature and my whole body hurts.', target: 'gripe',
      yes: '¡Sí! Bilal tiene gripe.', yesEn: 'Yes! Bilal has flu.', things: W5_PICS },
    { who: 'larissa', say: 'Porque tengo náuseas y estoy un poco mareada.', en: 'Because I feel sick and I\'m a bit dizzy.', target: 'nauseas',
      yes: '¡Muy bien! Larissa tiene náuseas.', yesEn: 'Very good! Larissa feels sick.', things: W5_PICS },
    { who: 'chinedu', say: 'Vengo porque en el taller siempre me corto. ¡Hoy me duele mucho el dedo!', en: 'I\'ve come because I\'m always cutting myself in the workshop. Today my finger really hurts!', target: 'corte',
      yes: '¡Eso es! Chinedu tiene un corte en el dedo.', yesEn: 'That\'s it! Chinedu has a cut on his finger.', things: W5_PICS },
    { who: 'maria', say: 'Porque en la cocina del restaurante siempre me quemo. ¡Hoy me duele mucho la mano!', en: 'Because I\'m always burning myself in the restaurant kitchen. Today my hand really hurts!', target: 'quema',
      yes: '¡Sí! María tiene una quemadura en la mano.', yesEn: 'Yes! María has a burn on her hand.', things: W5_PICS },
    { who: 'lucia', say: 'Vengo porque me duele mucho una muela. ¡No puedo comer!', en: 'I\'ve come because one of my back teeth really hurts. I can\'t eat!', target: 'muela',
      yes: '¡Muy bien! A Lucía le duele una muela.', yesEn: 'Very good! Lucía has toothache.', things: W5_PICS },
    { who: 'joy', say: 'Porque tengo alergia a las flores. ¡Estoy hasta las narices! Ja, ja.', en: 'Because I\'m allergic to flowers. I\'m fed up! Ha ha.', target: 'alergia',
      yes: '¡Eso es! Joy tiene alergia.', yesEn: 'That\'s it! Joy has an allergy.', things: W5_PICS },
    { who: 'h', say: 'Porque estoy resfriad{o|a}: tengo fiebre y tos.', en: 'Because I\'ve got a cold: I\'ve got a temperature and a cough.', target: 'q1',
      yes: '¡Perfecto! «¿Por qué vienes?» «Porque estoy resfriad{o|a}.»', yesEn: 'Perfect! "Why have you come?" "Because I\'ve got a cold."', things: W5_Q('q1') },
    { who: 'leo', say: 'Porque me duele la tripa. ¡Y estoy aquí, en el médico, con papá!', en: 'Because my tummy hurts. And I\'m here at the doctor\'s with Dad!', target: 'q4',
      yes: '¡Muy bien! «¿Por qué no vas al colegio?» «Porque me duele la tripa.»', yesEn: 'Very good! "Why aren\'t you going to school?" "Because my tummy hurts."', things: W5_Q('q4') },
  ],
  end: '¡Muy bien! ¿Por qué? Porque escuchas muy bien. Ja, ja.', endEn: 'Very good! Why? Because you listen really well. Ha ha.',
};
SCRIPTS.w5e3 = [
  { stage: ['consulta', ['lourdes', 'h'], '13'] },
  { w: 'n', es: 'El centro de salud. Son las diez y media. En la sala de espera hay muchos pacientes.', en: 'The health centre. It\'s half past ten. In the waiting room there are lots of patients.', pic: '🏥' },
  { w: 'n', es: 'En la pantalla pone: «Turno trece». Al lado de la puerta hay un cartel: «Hay que lavarse las manos».', en: 'The screen says: "Turn thirteen". Next to the door there\'s a sign: "You have to wash your hands".', pic: '🧼' },
  { w: 'lourdes', es: 'Buenos días. ¿Qué desea?', en: 'Good morning. Can I help you? (formal)' },
  { w: 'h', es: 'Buenos días. Tengo cita a las once y cuarto, pero no tengo tarjeta sanitaria.', en: 'Good morning. I have an appointment at quarter past eleven, but I haven\'t got a health card.' },
  { w: 'lourdes', es: '¡Ah, sí! Usted es {name}, ¿verdad? Soy Lourdes, la del teléfono. Hacemos la tarjeta ahora mismo. ¿Tiene el pasaporte?', en: 'Ah, yes! You\'re {name}, right? I\'m Lourdes, from the phone call. We\'ll make the card right now. Have you got your passport? (formal)' },
  { w: 'h', es: 'Sí, aquí tiene mi pasaporte.', en: 'Yes, here\'s my passport.', pic: '🛂' },
  { w: 'lourdes', es: 'Muy bien. Vamos a ver el formulario de la tarjeta sanitaria.', en: 'Very good. Let\'s look at the health card form.', do: () => Form.show(W5_FORM) },
  { w: 'lourdes', es: '¿Cómo se llama usted?', en: 'What\'s your name? (formal)' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.' },
  { w: 'lourdes', es: '¿Y cómo se apellida?', en: 'And what\'s your surname? (formal)' },
  { w: 'h', es: 'Me apellido {surname}.', en: 'My surname is {surname}.' },
  { w: 'lourdes', es: '¿Su fecha de nacimiento, por favor?', en: 'Your date of birth, please? (formal)' },
  { w: 'h', es: 'Está en el pasaporte. Aquí.', en: 'It\'s in the passport. Here.' },
  { w: 'lourdes', es: 'Gracias. ¿Y cuál es su edad? ¿Cuántos años tiene?', en: 'Thanks. And what\'s your age? How old are you? (formal)' },
  { w: 'h', es: 'Tengo {ageW} años.', en: 'I\'m {age}.' },
  { w: 'lourdes', es: '¿Y su profesión? ¿A qué se dedica?', en: 'And your profession? What do you do? (formal)' },
  { w: 'h', es: 'Soy {job}.', en: 'I\'m a {jobEn}.' },
  { w: 'lourdes', es: '¿Y su domicilio? ¿Dónde vive?', en: 'And your address? Where do you live? (formal)' },
  { w: 'h', es: 'Vivo en la calle de las Flores, número doce, tercero B. Comparto piso con una compañera.', en: 'I live at number twelve, calle de las Flores, third floor B. I share a flat with a flatmate.' },
  { w: 'lourdes', es: 'Perfecto, está empadronad{o|a} en esa zona. Y su teléfono ya lo tengo. ¡Ya está!', en: 'Perfect, you\'re registered in that area. And I already have your phone number. That\'s it! (formal)' },
  { w: 'lourdes', es: 'Aquí tiene su tarjeta sanitaria. Con la tarjeta, la consulta es gratis. Y las recetas son electrónicas: están en la tarjeta.', en: 'Here\'s your health card. With the card, the appointment is free. And prescriptions are electronic: they\'re on the card. (formal)', pic: '💳', do: () => Form.hide() },
  { w: 'h', es: '¿Gratis? ¡Qué bien! ¿Y cuánto cuestan los medicamentos?', en: 'Free? Great! And how much do medicines cost?' },
  { w: 'lourdes', es: 'Con receta, usted paga solo una parte en la farmacia. Sin receta, paga todo. Su turno es el diecinueve. ¡Espere en la sala, por favor!', en: 'With a prescription, you only pay part of it at the pharmacy. Without one, you pay everything. Your turn is number nineteen. Wait in the waiting room, please! (formal)', pic: '🎫' },
  { stage: ['consulta', ['lourdes', 'sophie', 'h'], '14'] },
  { w: 'n', es: 'En la recepción hay una chica joven. Le duele un pie y no habla mucho español.', en: 'At reception there\'s a young woman. Her foot hurts and she doesn\'t speak much Spanish.', pic: '🦶' },
  { w: 'lourdes', es: 'Señorita, ¿cómo se llama? ¿De dónde es usted? ¿Tiene tarjeta sanitaria?', en: 'Miss, what\'s your name? Where are you from? Have you got a health card? (formal)' },
  { w: 'sophie', es: 'Perdone, no entiendo. ¿Puede hablar más despacio, por favor?', en: 'Sorry, I don\'t understand. Can you speak more slowly, please?' },
  { w: 'lourdes', es: '{name}, usted también es nuev{o|a} en Madrid. ¿Me echa una mano con esta chica?', en: '{name}, you\'re new in Madrid too. Will you give me a hand with this girl? (formal)', ch: [
    { es: '¡Claro! Yo le traduzco.', en: 'Of course! I\'ll translate for her.', r: [{ w: 'lourdes', es: '¡Muchas gracias! Es usted muy amable.', en: 'Thank you very much! You\'re very kind. (formal)' }] },
  ] },
  { w: 'h', es: '¡Hola! ¿Cómo te llamas?', en: 'Hi! What\'s your name?' },
  { w: 'sophie', es: 'Me llamo Sophie. ¿Y tú?', en: 'My name is Sophie. And you?' },
  { w: 'h', es: 'Me llamo {name}. ¡Encantad{o|a}! ¿De dónde eres?', en: 'My name is {name}. Nice to meet you! Where are you from?' },
  { w: 'sophie', es: '¡Encantada! Soy francesa, de Lyon. Mi madre es italiana y mi padre es belga.', en: 'Nice to meet you! I\'m French, from Lyon. My mother is Italian and my father is Belgian.', pic: '🇫🇷' },
  { w: 'h', es: '¿Cuántos años tienes? ¿Y a qué te dedicas?', en: 'How old are you? And what do you do?' },
  { w: 'sophie', es: 'Tengo veinte años. Soy estudiante de arte. Trabajo en un museo los fines de semana.', en: 'I\'m twenty. I\'m an art student. I work in a museum at weekends.', pic: '🎨' },
  { w: 'h', es: '¿Qué idiomas hablas?', en: 'What languages do you speak?' },
  { w: 'sophie', es: 'Hablo francés, italiano, inglés y un poco de español. Me gusta mucho aprender idiomas.', en: 'I speak French, Italian, English and a bit of Spanish. I really like learning languages.' },
  { w: 'h', es: '¿Y dónde vives? ¿Tienes correo electrónico? Lourdes necesita tus datos.', en: 'And where do you live? Have you got an email address? Lourdes needs your details.' },
  { w: 'sophie', es: 'Vivo con dos amigas en una residencia, pero busco un piso cerca del metro. Mis padres viven en Lyon, pero vuelan a Madrid el sábado.', en: 'I live with two friends in a student residence, but I\'m looking for a flat near the metro. My parents live in Lyon, but they\'re flying to Madrid on Saturday.' },
  { w: 'h', es: 'En mi edificio hay un piso libre, en el cuarto piso. Pero creo que es para la hermana de Ana.', en: 'In my building there\'s a free flat, on the fourth floor. But I think it\'s for Ana\'s sister.' },
  { w: 'sophie', es: '¿Cuánto es el alquiler? ¿Los gastos están incluidos? ¿Hay ascensor? ¿Está amueblado?', en: 'How much is the rent? Are the bills included? Is there a lift? Is it furnished?' },
  { w: 'h', es: 'Mil doscientos euros, con los gastos incluidos. Está amueblado. Hay ascensor... ¡pero no funciona nunca! Ja, ja.', en: 'Twelve hundred euros, bills included. It\'s furnished. There is a lift... but it never works! Ha ha.' },
  { w: 'h', es: 'Mi piso no es muy grande, pero es muy luminoso. ¡Me encanta!', en: 'My flat isn\'t very big, but it\'s very bright. I love it!' },
  { w: 'lourdes', es: '¿Y su apellido? ¿Cómo se escribe?', en: 'And your surname? How do you spell it? (formal)' },
  { w: 'sophie', es: 'Lefebvre: ele, e, efe, e, be, uve, erre, e.', en: 'Lefebvre: L, E, F, E, B, V, R, E.' },
  { w: 'h', es: 'Perdona, ¿puedes repetir, por favor? ¿Con be o con uve?', en: 'Sorry, can you repeat, please? With a B or with a V?' },
  { w: 'sophie', es: '¡Con be y con uve: las dos! Ja, ja. En español suenan igual, ¿verdad? Tú me corriges, ¿vale?', en: 'With a B and a V: both! Ha ha. In Spanish they sound the same, don\'t they? You correct me, OK?' },
  { w: 'sophie', es: '¿Cómo se dice «ankle» en español? Me duele mucho aquí. Juego al fútbol los sábados con mis amigas...', en: 'How do you say "ankle" in Spanish? It really hurts here. I play football on Saturdays with my friends...', pic: '🦶⚽' },
  { w: 'h', es: 'Se dice «tobillo». Te duele el tobillo.', en: 'You say "tobillo". Your ankle hurts.' },
  { w: 'lourdes', es: 'Seguro que necesita una radiografía. Y si está roto... ¡una escayola!', en: 'I\'m sure she needs an X-ray. And if it\'s broken... a plaster cast!', pic: '🩻' },
  { w: 'sophie', es: '¿Qué significa «escayola»?', en: 'What does "escayola" mean?' },
  { w: 'h', es: 'Es una cosa blanca y dura para la pierna. ¡Tranquila! Primero, la radiografía.', en: 'It\'s a hard white thing for your leg. Don\'t you worry! First, the X-ray.' },
  { w: 'sophie', es: '¡Gracias, {name}! ¡Eres muy amable!', en: 'Thanks, {name}! You\'re very kind!' },
  { w: 'h', es: 'De nada. Te doy mi número de teléfono. ¡Y la hermana de Ana también busca piso!', en: 'You\'re welcome. I\'ll give you my phone number. And Ana\'s sister is looking for a flat too!' },
  { stage: ['consulta', ['dolores', 'ruben', 'leo', 'h', 'z'], '16'] },
  { w: 'n', es: 'En la pantalla: «Turno dieciséis». Y debajo de una silla... ¡una gata gris duerme!', en: 'On the screen: "Turn sixteen". And under a chair... a grey cat is sleeping!', pic: '🪑🐈💤' },
  { w: 'h', es: '¡Zeta! ¿Qué haces aquí? ¿Estás enferma tú también?', en: 'Zeta! What are you doing here? Are you ill too?' },
  { w: 'dolores', es: '¿Es tu gata? ¡Qué bonita! Duerme aquí desde las diez. ¡Está muy tranquila!', en: 'Is she your cat? How pretty! She\'s been sleeping here since ten. She\'s very calm!' },
  { w: 'h', es: 'Sí, es mi gata. Perdone. Y usted, señora, ¿qué tal está?', en: 'Yes, she\'s my cat. Sorry. And you, madam, how are you?' },
  { w: 'dolores', es: 'Ay, hij{o|a}... Me duelen las piernas. Tengo ochenta años, ¡y vivo en un cuarto piso sin ascensor!', en: 'Oh, dear... My legs hurt. I\'m eighty, and I live on a fourth floor without a lift!', pic: '🦵' },
  { w: 'dolores', es: 'Todos los martes vengo a la consulta. La doctora es morena, alta y lleva gafas. Es muy simpática y un poco habladora. ¿Y a ti qué te pasa?', en: 'Every Tuesday I come to the doctor. The doctor has dark hair, is tall and wears glasses. She\'s very nice and a bit chatty. And what\'s wrong with you?' },
  { w: 'h', es: 'No me encuentro bien. Estoy resfriad{o|a}.', en: 'I don\'t feel well. I\'ve got a cold.' },
  { w: 'dolores', es: '¡Ay! Hay tres pacientes antes de ti. ¿Te duele la cabeza? ¿Quieres un caramelo?', en: 'Oh! There are three patients before you. Does your head hurt? Do you want a sweet?' },
  { w: 'h', es: 'Sí, tengo dolor de cabeza. Tengo fiebre, tos y me duele la garganta. ¡Y tengo calor! ¿Puedo abrir la ventana?', en: 'Yes, I\'ve got a headache. I\'ve got a temperature, a cough and a sore throat. And I\'m hot! Can I open the window?' },
  { w: 'dolores', es: '¡No, no! ¡Yo tengo frío! Ja, ja. Mira, Tom, el enfermero, es bastante tranquilo y muy trabajador. Él te ayuda.', en: 'No, no! I\'m cold! Ha ha. Look, Tom, the nurse, is quite calm and very hard-working. He\'ll help you.' },
  { w: 'ruben', es: '¡Hola, {name}! ¿Te acuerdas de nosotros? Hoy Leo no va al colegio. A mi hijo le duele la tripa.', en: 'Hi, {name}! Do you remember us? Today Leo isn\'t going to school. My son has a tummy ache.', pic: '🤢' },
  { w: 'leo', es: 'Me duele mucho la tripa. Y tengo náuseas. ¡No quiero tomar el jarabe!', en: 'My tummy really hurts. And I feel sick. I don\'t want to take the syrup!' },
  { w: 'ruben', es: 'El jarabe está muy rico, Leo. ¡Sabe a fresa!', en: 'The syrup is really nice, Leo. It tastes of strawberry!' },
  { w: 'leo', es: 'Papá, no me chupo el dedo. ¡Los jarabes siempre están malos!', en: 'Dad, I\'m not a baby. Syrups always taste horrible!' },
  { w: 'ruben', es: '¿Te gusta el chocolate?', en: 'Do you like chocolate?' },
  { w: 'leo', es: 'Sí, me encanta.', en: 'Yes, I love it.' },
  { w: 'ruben', es: '¿Y te gusta la fruta?', en: 'And do you like fruit?' },
  { w: 'leo', es: 'No mucho. No me gusta mucho la fruta... ¡y no me gusta nada el jarabe!', en: 'Not much. I don\'t like fruit much... and I don\'t like the syrup at all!' },
  { w: 'h', es: 'A mí tampoco me gusta el jarabe.', en: 'I don\'t like the syrup either.' },
  { w: 'leo', es: '¡A ti tampoco! ¿Ves, papá?', en: 'You don\'t either! See, Dad?' },
  { w: 'ruben', es: 'Pues a mí sí. ¡Me gusta! Ja, ja. Leo, ¿por qué no te sientas un poco? Juegas mucho al fútbol y estás cansado.', en: 'Well, I do. I like it! Ha ha. Leo, why don\'t you sit down for a bit? You play football a lot and you\'re tired.' },
  { w: 'leo', es: 'Mis amigos juegan al fútbol hoy... ¡y yo, aquí! Siempre juego con ellos, pero hoy, no.', en: 'My friends are playing football today... and me, here! I always play with them, but not today.' },
  { w: 'ruben', es: 'Leo juega al fútbol los martes y los jueves, después de clase. ¡Y nunca está cansado!', en: 'Leo plays football on Tuesdays and Thursdays, after school. And he\'s never tired!' },
  { w: 'ruben', es: 'Venimos porque a mi hijo le duele la tripa. Y vosotros, ¿os duele algo? ¡Todo Lavapiés está aquí hoy!', en: 'We\'ve come because my son\'s tummy hurts. And you (all)? Does anything hurt? The whole of Lavapiés is here today!' },
  { w: 'dolores', es: 'Mi nieto es moreno y tiene los ojos verdes, como Leo. ¡Y también le duele la tripa a menudo!', en: 'My grandson has dark hair and green eyes, like Leo. And his tummy often hurts too!' },
  { w: 'dolores', es: 'Vengo en autobús o a pie. Normalmente almuerzo un bocadillo aquí, mientras espero. ¡La sala de espera es mi segunda casa! Ja, ja.', en: 'I come by bus or on foot. I usually have a sandwich here, while I wait. The waiting room is my second home! Ha ha.', pic: '🚌🥪' },
  { stage: ['consulta', ['hugo', 'bilal', 'larissa', 'h', 'z'], '17'] },
  { w: 'n', es: 'En la pantalla: «Turno diecisiete». Hugo, el músico, lleva una bufanda.', en: 'On the screen: "Turn seventeen". Hugo, the musician, is wearing a scarf.', pic: '🧣' },
  { w: 'hugo', es: '¡Hola! Me duele la garganta y no puedo cantar. ¡Un músico sin voz! Estoy hasta las narices de esta tos.', en: 'Hi! My throat hurts and I can\'t sing. A musician without a voice! I\'m fed up with this cough.', pic: '🎸🤐' },
  { w: 'bilal', es: '¡Hola, {name}! Yo tengo gripe. Tengo dolor de cabeza, tengo fiebre y me duele todo: la espalda, los brazos...', en: 'Hi, {name}! I\'ve got flu. I\'ve got a headache, I\'ve got a temperature and everything hurts: my back, my arms...', pic: '🤒' },
  { w: 'larissa', es: 'Y yo estoy un poco mareada. ¿Os duele la cabeza también? A Bilal y a mí nos duele mucho.', en: 'And I\'m a bit dizzy. Do your heads hurt too? Bilal\'s and mine really hurt.', pic: '😵‍💫' },
  { w: 'h', es: 'Sí, a mí también me duele la cabeza. ¡Hoy no vamos a clase de español! Elena está sola.', en: 'Yes, my head hurts too. We\'re not going to Spanish class today! Elena is on her own.' },
  { w: 'bilal', es: 'No, hoy es martes: la clase es mañana. Pero yo no voy: tengo que descansar. ¡Y tampoco voy al trabajo!', en: 'No, today is Tuesday: the class is tomorrow. But I\'m not going: I have to rest. And I\'m not going to work either!' },
  { stage: ['consulta', ['jorge', 'rocio', 'andres', 'h'], 'TV'] },
  { w: 'n', es: 'En la sala de espera hay una tele. Es el programa de Jorge: «Un día sano en Madrid».', en: 'In the waiting room there\'s a TV. It\'s Jorge\'s programme: "A healthy day in Madrid".', pic: '📺' },
  { w: 'dolores', es: '¡Mira! ¡Es Rocío, la hija de Amparo, con su marido!', en: 'Look! It\'s Rocío, Amparo\'s daughter, with her husband!' },
  { w: 'jorge', es: 'Buenos días. ¿Cómo os llamáis? ¿A qué os dedicáis?', en: 'Good morning. What are your names? What do you (both) do?' },
  { w: 'rocio', es: 'Yo soy Rocío y soy médica en el hospital. Él es Andrés, mi marido: es cocinero.', en: 'I\'m Rocío and I\'m a doctor at the hospital. He\'s Andrés, my husband: he\'s a cook.' },
  { w: 'jorge', es: '¿De dónde sois? ¿Dónde vivís? ¿Cuántos hijos tenéis?', en: 'Where are you (both) from? Where do you live? How many children have you got?' },
  { w: 'andres', es: 'Somos de Madrid. Vivimos en Lavapiés y tenemos dos hijos: Nico y Martina.', en: 'We\'re from Madrid. We live in Lavapiés and we have two children: Nico and Martina.' },
  { w: 'jorge', es: '¿Estáis sanos? ¿Qué coméis? ¿Habláis de comida con los niños?', en: 'Are you (both) healthy? What do you eat? Do you talk about food with the kids?' },
  { w: 'andres', es: 'Estamos muy bien, gracias. Comemos mucha fruta y verdura, y poca carne. Y hablamos mucho de comida: ¡soy cocinero!', en: 'We\'re very well, thanks. We eat lots of fruit and vegetables, and not much meat. And we talk about food a lot: I\'m a cook!', pic: '🥦🍎' },
  { w: 'rocio', es: 'Pero a los niños no les gusta la verdura. ¡Hablan de pizza todo el día! Ja, ja.', en: 'But the kids don\'t like vegetables. They talk about pizza all day! Ha ha.', pic: '🍕' },
  { w: 'jorge', es: '¿Y qué desayunáis? ¿Os gusta el café?', en: 'And what do you (both) have for breakfast? Do you like coffee?' },
  { w: 'rocio', es: 'Desayunamos pan con tomate y un café. ¡Nos encanta el pan con tomate!', en: 'We have bread with tomato and a coffee for breakfast. We love bread with tomato!', pic: '🍅🍞' },
  { w: 'jorge', es: '¿Hacéis deporte? ¿Jugáis al tenis? ¿Vais al gimnasio?', en: 'Do you (both) do sport? Do you play tennis? Do you go to the gym?' },
  { w: 'andres', es: 'Jugamos al pádel una vez a la semana. Y vamos al trabajo en bici: ¡nunca cogemos el coche! Los niños van al colegio a pie.', en: 'We play padel once a week. And we go to work by bike: we never take the car! The kids go to school on foot.', pic: '🎾🚲' },
  { w: 'jorge', es: '¿Y os duele algo después del pádel?', en: 'And does anything hurt after padel (for you both)?' },
  { w: 'andres', es: 'A veces nos duelen las piernas. ¡Y a Rocío le duele el brazo! Ja, ja.', en: 'Sometimes our legs hurt. And Rocío\'s arm hurts! Ha ha.' },
  { w: 'jorge', es: '¿Os levantáis pronto? ¿Os ducháis por la mañana?', en: 'Do you (both) get up early? Do you have a shower in the morning?' },
  { w: 'rocio', es: 'Sí. Nos levantamos a las seis y media, nos duchamos y nos vestimos muy rápido. Los niños se duchan por la noche.', en: 'Yes. We get up at half past six, have a shower and get dressed very quickly. The kids have a shower at night.' },
  { w: 'jorge', es: '¿Y qué os ponéis para el pádel? ¿Os vestís igual para trabajar?', en: 'And what do you (both) put on for padel? Do you dress the same for work?' },
  { w: 'andres', es: 'Para el pádel nos ponemos ropa cómoda. Para trabajar, no: Rocío se viste de blanco, con una bata, y yo me pongo el uniforme de cocinero.', en: 'For padel we put on comfy clothes. For work, no: Rocío dresses in white, in a coat, and I put on my chef\'s uniform.', pic: '🥼👨‍🍳' },
  { w: 'rocio', es: 'Los médicos se visten de blanco, ¡y los niños se ponen el pijama a las nueve!', en: 'Doctors dress in white, and the kids put their pyjamas on at nine!' },
  { w: 'jorge', es: '¿Soléis cenar tarde? ¿Y qué pedís en un restaurante?', en: 'Do you (both) usually have dinner late? And what do you order in a restaurant?' },
  { w: 'rocio', es: 'Solemos cenar a las diez de la noche, como muchos españoles. ¡Es demasiado tarde! Pedimos pescado y ensalada.', en: 'We usually have dinner at ten at night, like lots of Spanish people. It\'s too late! We order fish and salad.', pic: '🐟🥗' },
  { w: 'andres', es: '¡Y los niños siempre piden patatas fritas! Muchas familias suelen pedir lo mismo, ¿verdad?', en: 'And the kids always order chips! Lots of families usually order the same, right?', pic: '🍟' },
  { w: 'jorge', es: '¿Y qué les decís a vuestros hijos?', en: 'And what do you (both) say to your children?' },
  { w: 'rocio', es: 'Decimos: «¡Hay que comer fruta!». Pero ellos dicen: «¡No nos gusta la fruta!». Ja, ja.', en: 'We say: "You have to eat fruit!". But they say: "We don\'t like fruit!". Ha ha.' },
  { w: 'jorge', es: '¿Podéis comer churros? ¿Os encantan, como a todos los madrileños?', en: 'Can you (both) eat churros? Do you love them, like everyone in Madrid?' },
  { w: 'andres', es: 'Sí, podemos comer churros... ¡pero solo los domingos! A los niños les encantan. Y a mi suegro, Manolo, también.', en: 'Yes, we can eat churros... but only on Sundays! The kids love them. And so does my father-in-law, Manolo.', pic: '🥨' },
  { w: 'jorge', es: '¿Queréis un perro o un gato? ¿Y qué preferís: el campo o la playa?', en: 'Do you (both) want a dog or a cat? And which do you prefer: the countryside or the beach?' },
  { w: 'rocio', es: 'Los niños quieren un gato, ¡pero nosotros queremos un pez! Ja, ja. Y preferimos el campo.', en: 'The kids want a cat, but we want a fish! Ha ha. And we prefer the countryside.', pic: '🐟🌾' },
  { w: 'jorge', es: '¿Y tú, Rocío? ¿Qué prefieres?', en: 'And you, Rocío? What do you prefer?' },
  { w: 'rocio', es: 'Yo prefiero la montaña y Andrés prefiere el campo. Nuestra sobrina Alba monta a caballo... ¡y los niños prefieren la piscina! Ja, ja.', en: 'I prefer the mountains and Andrés prefers the countryside. Our niece Alba rides horses... and the kids prefer the pool! Ha ha.', pic: '🏔️🌊🐴' },
  { w: 'jorge', es: '¡Muchas gracias! Y ustedes, en casa, ¿comen bien? ¿Hacen deporte? ¡Hasta mañana!', en: 'Thank you very much! And you (all) at home, do you eat well? Do you do sport? See you tomorrow!' },
  { stage: ['consulta', ['dolores', 'hugo', 'h', 'z'], '17'] },
  { w: 'dolores', es: '¡Qué familia tan sana! Yo hago deporte a menudo: camino una hora al día. Y nunca como churros... bueno, ¡a veces! Ja, ja.', en: 'What a healthy family! I often do sport: I walk an hour a day. And I never eat churros... well, sometimes! Ha ha.' },
  { w: 'dolores', es: '¡Y me encantan los gatos! Mira qué gata tan bonita.', en: 'And I love cats! Look what a pretty cat.' },
  { w: 'hugo', es: 'A mí no. ¡Tengo alergia a los gatos! Ja, ja.', en: 'I don\'t. I\'m allergic to cats! Ha ha.' },
  { w: 'hugo', es: 'Yo como churros tres veces a la semana. ¡Por eso me duele la garganta! Ja, ja. ¡Soy muy optimista!', en: 'I eat churros three times a week. That\'s why my throat hurts! Ha ha. I\'m very optimistic!' },
  { stage: ['consulta', ['tom', 'h', 'z'], '17'] },
  { w: 'tom', es: '¡{name}! ¡Hola! ¿Te acuerdas de mí? Soy Tom, el marido de Kate. Soy enfermero aquí, en el centro de salud.', en: '{name}! Hi! Do you remember me? I\'m Tom, Kate\'s husband. I\'m a nurse here, at the health centre.', pic: '👨🏼‍⚕️' },
  { w: 'h', es: '¡Claro! Te conozco: ¡Tom y Kate, de la Plaza Mayor!', en: 'Of course! I know you: Tom and Kate, from the Plaza Mayor!' },
  { w: 'tom', es: 'Hoy tenemos muchos pacientes. ¿Por qué vienen todos? Pregunto a cada paciente: «¿Por qué viene usted?».', en: 'Today we have lots of patients. Why are they all here? I ask each patient: "Why have you come?"' },
  { w: 'tom', es: '¿Me echas una mano? Escucha y toca el dibujo.', en: 'Will you give me a hand? Listen and tap the picture.', ch: [
    { es: '¡Claro! Te echo una mano.', en: 'Of course! I\'ll give you a hand.', r: [{ w: 'tom', es: '¡Gracias! Eres muy amable.', en: 'Thanks! You\'re very kind.' }] },
  ] },
  { run: 'sala' },
  { stage: ['consulta', ['tom', 'h', 'z'], '19'] },
  { w: 'tom', es: '¡Gracias! Y esta gata... ¿es Zeta? ¡Kate tiene fotos de Zeta en el móvil! Pero aquí no pueden entrar animales.', en: 'Thanks! And this cat... is it Zeta? Kate has photos of Zeta on her phone! But animals can\'t come in here.', pic: '🚫🐈' },
  { w: 'h', es: 'Lo sé. Zeta está muy rara: come mucho y duerme mucho. ¿Está enferma?', en: 'I know. Zeta is very strange: she eats a lot and sleeps a lot. Is she ill?' },
  { w: 'tom', es: 'No sé: soy enfermero de personas, no de gatos. Ja, ja. Pero la clínica veterinaria de Inés está en esta calle.', en: 'I don\'t know: I\'m a nurse for people, not for cats. Ha ha. But Inés\'s vet clinic is on this street.' },
  { w: 'tom', es: 'Llamo a Inés. Ella viene ahora y se lleva a Zeta a la clínica. ¿Vale?', en: 'I\'ll call Inés. She\'ll come now and take Zeta to the clinic. OK?', ch: [
    { es: '¡Sí, por favor! ¡Muchas gracias!', en: 'Yes, please! Thanks a lot!', r: [{ w: 'tom', es: 'De nada. ¡Un minuto!', en: 'You\'re welcome. One minute!' }] },
  ] },
  { stage: ['consulta', ['ines', 'tom', 'h', 'z'], '19'] },
  { w: 'ines', es: '¡Hola, {name}! ¿Te acuerdas de mí? Soy Inés. ¡Hola, Zeta, preciosa! Me encantan los animales... ¡y los gatos grises, todavía más!', en: 'Hi, {name}! Do you remember me? I\'m Inés. Hello, Zeta, gorgeous! I love animals... and grey cats, even more!', pic: '🐈' },
  { w: 'ines', es: 'Zeta viene conmigo a la clínica. Hacemos un análisis de sangre y una radiografía, si hace falta. ¡Tranquil{o|a}!', en: 'Zeta is coming with me to the clinic. We\'ll do a blood test and an X-ray, if necessary. Don\'t worry!', pic: '🩻' },
  { w: 'ines', es: 'Tú tienes que ir al médico. ¡Y yo te llamo por teléfono más tarde!', en: 'You have to go to the doctor. And I\'ll phone you later!' },
];

// ---------------- Episode 4 · La consulta (11:15) ----------------
// ¿Dónde le duele? (Cuerpo kit): Tom does triage; each patient says where it hurts → tap that part of the body
const W5_CUERPO = {
  who: 'tom', face: '🩺', bg: 'consulta',
  intro: '¿Dónde le duele a cada paciente? Escucha y toca el cuerpo.', introEn: 'Where does it hurt for each patient? Listen and tap the body.',
  wrong: 'No, eso es {x}.', wrongEn: 'No, that\'s {x}.',
  names: { cabeza: 'la cabeza', pelo: 'el pelo', frente: 'la frente', cuello: 'el cuello', hombro: 'el hombro', pecho: 'el pecho', estomago: 'el estómago',
    brazo: 'el brazo', codo: 'el codo', mano: 'la mano', dedo: 'el dedo', pierna: 'la pierna', rodilla: 'la rodilla', tobillo: 'el tobillo', pie: 'el pie',
    espalda: 'la espalda', oreja: 'la oreja', ojo: 'el ojo', nariz: 'la nariz', boca: 'la boca', muelas: 'una muela', dientes: 'los dientes', lengua: 'la lengua' },
  namesEn: { cabeza: 'the head', pelo: 'the hair', frente: 'the forehead', cuello: 'the neck', hombro: 'the shoulder', pecho: 'the chest', estomago: 'the stomach',
    brazo: 'the arm', codo: 'the elbow', mano: 'the hand', dedo: 'the finger', pierna: 'the leg', rodilla: 'the knee', tobillo: 'the ankle', pie: 'the foot',
    espalda: 'the back', oreja: 'the ear', ojo: 'the eye', nariz: 'the nose', boca: 'the mouth', muelas: 'a back tooth', dientes: 'the teeth', lengua: 'the tongue' },
  rounds: [
    { who: 'rosa', view: 'body', say: 'Me duelen los pies. ¡Camino veinte kilómetros al día!', en: 'My feet hurt. I walk twenty kilometres a day!', target: 'pie',
      yes: '¡Eso es! Le duelen los pies.', yesEn: 'That\'s it! Her feet hurt.' },
    { who: 'raul', view: 'body', say: 'Me duele la rodilla. ¡Siempre me caigo de la bici!', en: 'My knee hurts. I\'m always falling off my bike!', target: 'rodilla',
      yes: '¡Sí! Le duele la rodilla.', yesEn: 'Yes! His knee hurts.' },
    { who: 'paco', view: 'body', say: 'Me duele la espalda. ¡Conduzco el taxi todo el día!', en: 'My back hurts. I drive the taxi all day!', target: 'espalda',
      yes: '¡Muy bien! Le duele la espalda.', yesEn: 'Very good! His back hurts.' },
    { who: 'hugo', view: 'face', say: 'Me duele la garganta. ¡No puedo cantar!', en: 'My throat hurts. I can\'t sing!', target: 'garganta',
      yes: '¡Eso es! Le duele la garganta, aquí, en el cuello.', yesEn: 'That\'s it! His throat hurts, here, in the neck.' },
    { who: 'leo', view: 'body', say: 'Me duele la tripa. ¡Mucho!', en: 'My tummy hurts. A lot!', target: 'tripa',
      yes: '¡Sí! Le duele la tripa.', yesEn: 'Yes! His tummy hurts.' },
    { who: 'wei', view: 'face', say: 'Me duele una muela. ¡No puedo comer!', en: 'One of my back teeth hurts. I can\'t eat!', target: 'muelas',
      yes: '¡Muy bien! Le duele una muela.', yesEn: 'Very good! She has toothache.' },
    { who: 'maria', view: 'body', say: 'En la cocina siempre me quemo. Hoy me duele la mano.', en: 'I\'m always burning myself in the kitchen. Today my hand hurts.', target: 'mano',
      yes: '¡Eso es! Le duele la mano.', yesEn: 'That\'s it! Her hand hurts.' },
    { who: 'nico', view: 'face', say: 'Me duelen los ojos. ¡Miro el móvil todo el día!', en: 'My eyes hurt. I look at my phone all day!', target: 'ojo',
      yes: '¡Sí! Le duelen los ojos.', yesEn: 'Yes! His eyes hurt.' },
    { who: 'dolores', view: 'body', say: 'Me duelen las piernas. ¡Y el hombro!', en: 'My legs hurt. And my shoulder!', target: 'pierna',
      yes: '¡Muy bien! Le duelen las piernas.', yesEn: 'Very good! Her legs hurt.' },
    { who: 'joy', view: 'face', say: 'Me duele un oído. ¡No oigo bien!', en: 'My ear hurts. I can\'t hear well!', target: 'oido',
      yes: '¡Eso es! Le duele el oído, dentro de la oreja.', yesEn: 'That\'s it! Her ear hurts, inside the ear.' },
  ],
  end: '¡Perfecto! Gracias por echarme una mano.', endEn: 'Perfect! Thanks for giving me a hand.',
};
SCRIPTS.w5e4 = [
  { stage: ['consulta', ['tom', 'h'], '19'] },
  { w: 'n', es: 'Son las once. En la sala de espera, Tom lee la lista de pacientes.', en: 'It\'s eleven o\'clock. In the waiting room, Tom reads the list of patients.', pic: '📋' },
  { w: 'tom', es: 'Wei, veintisiete años, cajera. Chinedu, veintinueve años, mecánico. Larissa, veintitrés años, dependienta.', en: 'Wei, twenty-seven, cashier. Chinedu, twenty-nine, mechanic. Larissa, twenty-three, shop assistant.' },
  { w: 'tom', es: 'Hugo, veintiséis años, músico. Marco, sesenta años, abogado. ¡Uf! ¡Hoy viene todo el barrio!', en: 'Hugo, twenty-six, musician. Marco, sixty, lawyer. Phew! Today the whole neighbourhood is coming!' },
  { w: 'tom', es: 'Hoy a muchos pacientes les duele la garganta. Y a los niños les duele la tripa.', en: 'Today lots of patients have sore throats. And the kids have tummy aches.' },
  { w: 'tom', es: 'Primero miro dónde les duele. Así la doctora trabaja más rápido. ¿Me echas una mano otra vez?', en: 'First I check where it hurts for them. That way the doctor works faster. Will you give me a hand again?' },
  { w: 'tom', es: 'Mira: este es el cuerpo. Delante, la cabeza, el cuello, el pecho, el estómago, los brazos, las piernas... y detrás, la espalda.', en: 'Look: this is the body. At the front, the head, the neck, the chest, the stomach, the arms, the legs... and at the back, the back.', pic: '🧍' },
  { w: 'tom', es: 'Y en la cara: los ojos, la nariz, la boca, las orejas... y dentro de la boca, los dientes, las muelas y la lengua.', en: 'And on the face: the eyes, the nose, the mouth, the ears... and inside the mouth, the teeth, the back teeth and the tongue.', pic: '👄' },
  { w: 'tom', es: 'Cuéntame. ¡Soy todo oídos! Ja, ja. Escucha a cada paciente y toca dónde le duele.', en: 'Tell me. I\'m all ears! Ha ha. Listen to each patient and tap where it hurts.' },
  { run: 'cuerpo' },
  { stage: ['consulta', ['tom', 'h'], '21'] },
  { w: 'tom', es: '¡Muy bien! Ahora mira la pantalla: «Turno veintiuno»... No, no eres tú. ¡Tu turno es el diecinueve!', en: 'Very good! Now look at the screen: "Turn twenty-one"... No, it isn\'t you. Your turn is nineteen!' },
  { w: 'n', es: '«Turno diecinueve, consulta tres». ¡Es {name}!', en: '"Turn nineteen, consulting room three". It\'s {name}!', pic: '🚪' },
  { stage: ['consulta', ['doctora', 'h'], '19'] },
  { w: 'doctora', es: 'Buenos días. Soy la doctora Ortega. Pase, pase. ¿Qué le pasa?', en: 'Good morning. I\'m Doctor Ortega. Come in, come in. What\'s wrong? (formal)', pic: '👩🏽‍⚕️' },
  { w: 'h', es: 'Buenos días, doctora. No me encuentro bien.', en: 'Good morning, doctor. I don\'t feel well.', tu: 1 },
  { w: 'doctora', es: '¿Qué le duele?', en: 'What hurts? (formal)', ch: [
    { es: 'Me duele la cabeza y tengo fiebre.', en: 'I\'ve got a headache and a temperature.', tu: 1, r: [{ w: 'doctora', es: '¿Y tiene tos? ¿Le duele la garganta?', en: 'And have you got a cough? Does your throat hurt? (formal)' }, { w: 'h', es: 'Sí, tengo tos y me duele la garganta.', en: 'Yes, I\'ve got a cough and my throat hurts.' }] },
    { es: 'Estoy resfriad{o|a} y tengo tos.', en: 'I\'ve got a cold and a cough.', r: [{ w: 'doctora', es: '¿Y tiene fiebre? ¿Le duele la cabeza?', en: 'And have you got a temperature? Does your head hurt? (formal)' }, { w: 'h', es: 'Sí, me duele la cabeza y tengo fiebre: treinta y ocho y medio.', en: 'Yes, I\'ve got a headache and a temperature: thirty-eight and a half.' }] },
  ] },
  { w: 'doctora', es: '¿Le duelen los ojos? ¿Y los brazos y las piernas?', en: 'Do your eyes hurt? And your arms and legs? (formal)' },
  { w: 'h', es: 'Sí, me duelen los ojos y me duelen un poco las piernas. Y estoy muy cansad{o|a}.', en: 'Yes, my eyes hurt and my legs hurt a bit. And I\'m very tired.' },
  { w: 'doctora', es: 'Vamos a ver. Tiene la frente muy caliente. ¿Le duele el estómago? ¿Tiene diarrea?', en: 'Let\'s see. Your forehead is very hot. Does your stomach hurt? Have you got diarrhoea? (formal)' },
  { w: 'h', es: 'No, el estómago está bien.', en: 'No, my stomach is fine.' },
  { w: 'doctora', es: 'Muy bien. Esta semana, a muchos pacientes les duele el estómago... Ahora miro dentro de las orejas y el cuello: los oídos están bien. ¿Le duelen los dientes o las muelas?', en: 'Very good. This week, lots of patients have stomach aches... Now I\'ll look inside your ears and at your neck: your ears are fine. Do your teeth or your back teeth hurt? (formal)' },
  { w: 'h', es: 'No, los dientes no.', en: 'No, not my teeth.' },
  { w: 'doctora', es: 'Ahora tiene que abrir bien la boca. Diga «aaa».', en: 'Now you have to open your mouth wide. Say "aaah". (formal)', pic: '👄' },
  { w: 'h', es: 'Aaa...', en: 'Aaah...' },
  { w: 'doctora', es: 'Sí, tiene la garganta muy roja. Y ahora tiene que respirar hondo... Muy bien. El pecho está bien.', en: 'Yes, your throat is very red. And now you have to breathe in deeply... Very good. Your chest is fine. (formal)', pic: '🩺' },
  { w: 'doctora', es: 'No es gripe. Es un resfriado fuerte. Tranquil{o|a}: no es grave.', en: 'It isn\'t flu. It\'s a bad cold. Don\'t worry: it isn\'t serious. (formal)' },
  { w: 'doctora', es: 'Es su primera visita, ¿verdad? Tengo que hacerle unas preguntas. ¿De dónde es usted? ¿Y a qué se dedica?', en: 'It\'s your first visit, isn\'t it? I have to ask a few questions. Where are you from? And what do you do? (formal)' },
  { w: 'h', es: 'Soy {nat}. Soy {job}.', en: 'I\'m {natEn}. I\'m a {jobEn}.' },
  { w: 'doctora', es: '¿Fuma usted?', en: 'Do you smoke? (formal)', ch: [
    { es: 'No, no fumo nunca.', en: 'No, I never smoke.', r: [{ w: 'doctora', es: '¡Muy bien!', en: 'Very good! (formal)' }] },
    { es: 'No. Nunca fumo.', en: 'No. I never smoke.', r: [{ w: 'doctora', es: '¡Perfecto!', en: 'Perfect! (formal)' }] },
  ] },
  { w: 'doctora', es: '¿Hace deporte? ¿Con qué frecuencia?', en: 'Do you do any sport? How often? (formal)', ch: [
    { es: 'Sí, hago deporte a menudo: tres días a la semana.', en: 'Yes, I often do sport: three days a week.', r: [{ w: 'doctora', es: '¡Muy bien! Hay que hacer deporte.', en: 'Very good! You have to do sport. (formal)' }] },
    { es: 'A veces. Juego al fútbol una vez a la semana.', en: 'Sometimes. I play football once a week.', r: [{ w: 'doctora', es: 'Está bien. Pero hay que hacer más deporte.', en: 'That\'s OK. But you should do more sport. (formal)' }] },
  ] },
  { w: 'doctora', es: '¿A qué hora se acuesta? ¿Duerme bien?', en: 'What time do you go to bed? Do you sleep well? (formal)', ch: [
    { es: 'Nunca me acuesto antes de las doce.', en: 'I never go to bed before twelve.', r: [{ w: 'doctora', es: '¡Es muy tarde! Tiene que dormir ocho horas.', en: 'That\'s very late! You have to sleep eight hours. (formal)' }] },
    { es: 'Suelo acostarme a las once. Duermo bien.', en: 'I usually go to bed at eleven. I sleep well.', r: [{ w: 'doctora', es: 'Muy bien. Tiene que dormir ocho horas.', en: 'Very good. You have to sleep eight hours. (formal)' }] },
  ] },
  { w: 'doctora', es: '¿Qué desayuna? ¿Come fruta?', en: 'What do you have for breakfast? Do you eat fruit? (formal)', ch: [
    { es: 'Normalmente desayuno té y pan con aceite.', en: 'I usually have tea and bread with oil for breakfast.', r: [{ w: 'doctora', es: '¡Muy sano! ¿Y la fruta?', en: 'Very healthy! And fruit? (formal)' }, { w: 'h', es: 'Como fruta todos los días.', en: 'I eat fruit every day.' }] },
    { es: 'Desayuno un café. Como poca fruta.', en: 'I have a coffee for breakfast. I eat little fruit.', r: [{ w: 'doctora', es: 'Hay que comer más fruta. Tres piezas al día.', en: 'You have to eat more fruit. Three pieces a day. (formal)' }, { w: 'h', es: 'Vale. A partir de hoy, como fruta todos los días.', en: 'OK. From today, I\'ll eat fruit every day.' }] },
  ] },
  { w: 'doctora', es: '¿Cuánta agua bebe al día?', en: 'How much water do you drink a day? (formal)' },
  { w: 'h', es: 'Bebo poca agua. Y bebo demasiado café: ¡cuatro cafés al día!', en: 'I drink little water. And I drink too much coffee: four coffees a day!', pic: '☕☕☕☕' },
  { w: 'doctora', es: 'Eso no está bien. Hay que beber dos litros de agua al día. ¿Y trabaja mucho?', en: 'That\'s not good. You have to drink two litres of water a day. And do you work a lot? (formal)' },
  { w: 'h', es: 'Empiezo a trabajar a las nueve y termino a las cinco de la tarde. Desde las nueve hasta las cinco: ¡muchas horas!', en: 'I start work at nine and finish at five in the afternoon. From nine until five: lots of hours!', pic: '🕘' },
  { w: 'doctora', es: '¿Y suele comer en casa o en el trabajo?', en: 'And do you usually have lunch at home or at work? (formal)' },
  { w: 'h', es: 'Suelo comer en casa. Los fines de semana suelo hacer la compra en el mercado.', en: 'I usually have lunch at home. At weekends I usually do the food shopping at the market.', tu: 1 },
  { w: 'doctora', es: '¡Perfecto! Durante la semana, mucha gente come mal: ¡bocadillos y café! Usted come bien.', en: 'Perfect! During the week, lots of people eat badly: sandwiches and coffee! You eat well. (formal)' },
  { w: 'h', es: '¿Necesito una radiografía o un análisis de sangre?', en: 'Do I need an X-ray or a blood test?' },
  { w: 'doctora', es: 'No, no hace falta. Le receto un jarabe para la tos y un ibuprofeno para la fiebre.', en: 'No, there\'s no need. I\'m prescribing you a syrup for the cough and ibuprofen for the temperature. (formal)', pic: '💊' },
  { w: 'h', es: '¿Cuándo lo tengo que tomar?', en: 'When do I have to take it?' },
  { w: 'doctora', es: 'Cada ocho horas: por la mañana, por la tarde y por la noche. El ibuprofeno, siempre después de comer.', en: 'Every eight hours: in the morning, in the afternoon and at night. The ibuprofen, always after eating. (formal)', pic: '🕗' },
  { w: 'doctora', es: 'Tiene que descansar dos o tres días: tiene que guardar reposo. Nada de trabajar.', en: 'You have to rest for two or three days: you have to stay in bed. No working. (formal)', pic: '🛌' },
  { w: 'doctora', es: 'Y hay que beber mucha agua, zumos, infusiones... Y hay que dormir mucho.', en: 'And you have to drink lots of water, juices, herbal teas... And you have to sleep a lot.', pic: '💧🍵' },
  { w: 'doctora', es: 'La receta está en su tarjeta sanitaria. En la farmacia solo tiene que dar la tarjeta.', en: 'The prescription is on your health card. At the pharmacy you only have to give them the card. (formal)', pic: '💳' },
  { w: 'doctora', es: '¿Tiene alergia a algún medicamento?', en: 'Are you allergic to any medicine? (formal)', ch: [
    { es: 'No, no tengo alergia a nada.', en: 'No, I\'m not allergic to anything.', r: [{ w: 'doctora', es: 'Perfecto. Entonces, el ibuprofeno y el jarabe.', en: 'Perfect. So, the ibuprofen and the syrup. (formal)' }] },
    { es: 'Sí, tengo alergia a la penicilina.', en: 'Yes, I\'m allergic to penicillin.', r: [{ w: 'doctora', es: 'Muy bien, entonces nada de penicilina. El ibuprofeno y el jarabe.', en: 'Very good, so no penicillin. The ibuprofen and the syrup. (formal)' }] },
  ] },
  { w: 'doctora', es: 'Si en tres días sigue mal, tiene que pedir cita otra vez. Y si tiene una urgencia, tiene que llamar al 112.', en: 'If you\'re still ill in three days, you have to make an appointment again. And if you have an emergency, you have to call 112. (formal)', pic: '📞' },
  { w: 'h', es: 'Muchas gracias, doctora. ¡Hasta luego!', en: 'Thank you very much, doctor. Goodbye!' },
  { w: 'doctora', es: '¡Que se mejore! Y ahora, a la farmacia... ¡y a la cama!', en: 'Get well soon! And now, to the pharmacy... and to bed! (formal)' },
];

// ---------------- Episode 5 · La farmacia (12:00) ----------------
// El botiquín (Escena kit): hear Nuria's advice → tap the thing for the first-aid kit
const W5_KIT = [{ id: 'jabon', pic: '🧼', label: 'el jabón', x: 12, y: 32 }, { id: 'tiritas', pic: '🩹', label: 'las tiritas', x: 37, y: 32 }, { id: 'termo', pic: '🌡️', label: 'el termómetro', x: 62, y: 32 },
  { id: 'pomada', pic: '🧴', label: 'la pomada', x: 87, y: 32 }, { id: 'aspirina', pic: '💊', label: 'la aspirina', x: 12, y: 72 }, { id: 'vendas', pic: '🧻', label: 'las vendas', x: 37, y: 72 },
  { id: 'guantes', pic: '🧤', label: 'los guantes desechables', x: 62, y: 72 }, { id: 'suero', pic: '💧', label: 'el suero fisiológico', x: 87, y: 72 }].map(t => Object.assign(t, { size: 1.6 }));
const W5_BOTIQUIN = {
  who: 'nuria', bg: 'farmacia', scene: 'farmacia', face: '🧰',
  intro: 'Este es un buen botiquín. Escucha y toca la cosa para el botiquín.', introEn: 'This is a good first-aid kit. Listen and tap the thing for the first-aid kit.',
  wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.',
  rounds: [
    { say: 'Si te cortas en un dedo, primero hay que lavar el dedo con agua y jabón.', en: 'If you cut your finger, first you have to wash the finger with soap and water.', target: 'jabon',
      yes: '¡Eso es! Agua y jabón.', yesEn: 'That\'s it! Soap and water.', things: W5_KIT },
    { say: 'Después, tienes que poner una tirita.', en: 'Then, you have to put on a plaster.', target: 'tiritas',
      yes: '¡Muy bien! Una tirita.', yesEn: 'Very good! A plaster.', things: W5_KIT },
    { say: 'Para saber si tienes fiebre, hay que tener un termómetro en casa.', en: 'To know if you have a temperature, you need a thermometer at home.', target: 'termo',
      yes: '¡Sí! El termómetro.', yesEn: 'Yes! The thermometer.', things: W5_KIT },
    { say: 'Si te quemas en la cocina, primero agua fría. Después, tienes que poner una pomada.', en: 'If you burn yourself in the kitchen, cold water first. Then you have to put on some ointment.', target: 'pomada',
      yes: '¡Eso es! La pomada.', yesEn: 'That\'s it! The ointment.', things: W5_KIT },
    { say: 'Si te duele el tobillo, tienes que poner una venda.', en: 'If your ankle hurts, you have to put on a bandage.', target: 'vendas',
      yes: '¡Muy bien! Las vendas.', yesEn: 'Very good! The bandages.', things: W5_KIT },
    { say: 'Para limpiar los ojos o la nariz de un niño, hay que usar suero fisiológico.', en: 'To clean a child\'s eyes or nose, you should use saline solution.', target: 'suero',
      yes: '¡Sí! El suero fisiológico.', yesEn: 'Yes! The saline solution.', things: W5_KIT },
    { say: 'Y para curar a otra persona, tienes que ponerte unos guantes.', en: 'And to treat another person, you have to put on some gloves.', target: 'guantes',
      yes: '¡Perfecto! Los guantes desechables.', yesEn: 'Perfect! The disposable gloves.', things: W5_KIT },
  ],
  end: '¡Muy bien! Ya tienes un botiquín completo.', endEn: 'Very good! Now you have a complete first-aid kit.',
};
SCRIPTS.w5e5 = [
  { stage: ['farmacia', ['nuria', 'h'], 'FARMACIA'] },
  { w: 'n', es: 'La farmacia de Nuria. Son las doce. Hay un cartel: «Hoy, farmacia de guardia».', en: 'Nuria\'s pharmacy. It\'s twelve o\'clock. There\'s a sign: "Today, duty pharmacy".', pic: '💊' },
  { w: 'nuria', es: '¡Hola otra vez, {name}! ¿Qué te dice la doctora?', en: 'Hi again, {name}! What does the doctor tell you?' },
  { w: 'h', es: 'Estoy resfriad{o|a}. Tengo que tomar un jarabe y un ibuprofeno. Aquí tienes mi tarjeta sanitaria.', en: 'I\'ve got a cold. I have to take a syrup and ibuprofen. Here\'s my health card.', pic: '💳' },
  { w: 'nuria', es: '¡Ah, ya tienes la tarjeta! Muy bien. Mira, en el ordenador está tu receta electrónica.', en: 'Ah, you\'ve got the card already! Very good. Look, your electronic prescription is on the computer.', pic: '🖥️' },
  { w: 'nuria', es: 'Un jarabe para la tos: una cucharada cada ocho horas. Ibuprofeno: una pastilla cada ocho horas, después de comer.', en: 'A cough syrup: one spoonful every eight hours. Ibuprofen: one tablet every eight hours, after eating.', pic: '🥄💊' },
  { w: 'h', es: '¿Cuándo lo tengo que tomar? ¿Antes o después de comer?', en: 'When do I have to take it? Before or after eating?' },
  { w: 'nuria', es: 'El jarabe, antes o después: no importa. Pero el ibuprofeno, siempre después de comer. Cada ocho horas.', en: 'The syrup, before or after: it doesn\'t matter. But the ibuprofen, always after eating. Every eight hours.' },
  { w: 'nuria', es: 'Con la receta, el jarabe y el ibuprofeno cuestan dos euros con cincuenta.', en: 'With the prescription, the syrup and the ibuprofen cost two euros fifty.', pic: '💶', ch: [
    { es: 'Aquí tienes dos euros con cincuenta.', en: 'Here\'s two euros fifty.', pay: 2.5, r: [{ w: 'nuria', es: '¡Gracias! Aquí tienes tus medicinas.', en: 'Thanks! Here are your medicines.' }] },
  ] },
  { w: 'h', es: '¿Tienes algo para la garganta también?', en: 'Have you got anything for my throat too?', tu: 1 },
  { w: 'n', es: 'Es la una. En la farmacia hay mucha gente.', en: 'It\'s one o\'clock. There are lots of people in the pharmacy.', pic: '🕐' },
  { w: 'nuria', es: 'Hoy todo el mundo pide jarabe para la tos. ¿Y tú, qué pides para la garganta?', en: 'Today everybody is asking for cough syrup. And you, what are you asking for, for your throat?' },
  { w: 'h', es: 'Pido algo sin receta, por favor. ¿Qué me recomiendas?', en: 'Something without a prescription, please. What do you recommend?' },
  { w: 'nuria', es: 'Te recomiendo unos caramelos de miel.', en: 'I recommend some honey sweets.', pic: '🍯' },
  { w: 'h', es: '¿Cuánto cuestan?', en: 'How much do they cost?' },
  { w: 'nuria', es: '¡No cuestan un ojo de la cara! Solo tres euros. ¿Los pruebas?', en: 'They don\'t cost a fortune! Only three euros. Will you try them?' },
  { w: 'h', es: 'Mmm... Te digo una cosa: ¡están buenísimos!', en: 'Mmm... I\'ll tell you something: they\'re delicious!' },
  { w: 'nuria', es: '¿Qué dices? ¡Ja, ja! ¿Ves? Ya estás mejor.', en: 'What are you saying? Ha ha! See? You\'re better already.' },
  { w: 'h', es: 'No mucho. Ahora no veo bien: me duelen los ojos. Y tengo mucho sueño.', en: 'Not much. Now I can\'t see well: my eyes hurt. And I\'m really sleepy.' },
  { stage: ['farmacia', ['nuria', 'paco', 'h'], 'FARMACIA'] },
  { w: 'paco', es: '¡Hola! A mi madre le duelen las rodillas. Nuria, ¿tienes algo para las rodillas? Y yo tengo dolor de espalda: ¡conduzco el taxi ocho horas al día!', en: 'Hi! My mother\'s knees hurt. Nuria, have you got anything for knees? And I\'ve got backache: I drive the taxi eight hours a day!', pic: '🦵🚕' },
  { w: 'paco', es: 'Tengo mujer y dos hijos... y una madre de noventa años. ¡Soy taxista, enfermero y cocinero! Ja, ja.', en: 'I have a wife and two children... and a ninety-year-old mother. I\'m a taxi driver, a nurse and a cook! Ha ha.' },
  { w: 'nuria', es: 'Ja, ja. A tu madre le gusta mucho esta farmacia. Y siempre merienda churros en la Plaza Mayor los domingos, ¿verdad?', en: 'Ha ha. Your mother really likes this pharmacy. And she always has churros as an afternoon snack in the Plaza Mayor on Sundays, doesn\'t she?' },
  { stage: ['farmacia', ['nuria', 'h'], 'FARMACIA'] },
  { w: 'nuria', es: 'Y una infusión caliente antes de dormir. ¡Muy buena para el resfriado!', en: 'And a hot herbal tea before you sleep. Very good for a cold!', pic: '🍵' },
  { w: 'n', es: '¡Pi, pi! Es un mensaje de Irene: «¿Estás en la farmacia? ¡Nuestro botiquín está casi vacío! ¿Compras unas cosas? ¡Gracias!».', en: 'Beep beep! It\'s a message from Irene: "Are you at the pharmacy? Our first-aid kit is almost empty! Can you buy a few things? Thanks!".', pic: '📱🧰' },
  { w: 'nuria', es: '¿Un botiquín? ¡Muy bien! En casa hay que tener un botiquín. Te echo una mano: escucha y toca.', en: 'A first-aid kit? Very good! You have to have a first-aid kit at home. I\'ll give you a hand: listen and tap.', pic: '🧰' },
  { run: 'botiquin' },
  { stage: ['farmacia', ['nuria', 'h'], 'FARMACIA'] },
  { w: 'nuria', es: 'Y también gasas, esparadrapo y unas pinzas. ¡Ah! Y una jeringuilla para dar el jarabe a los niños.', en: 'And also gauze pads, surgical tape and some tweezers. Ah! And a syringe to give syrup to children.', pic: '🩹✂️' },
  { w: 'nuria', es: 'Una cosa importante: los medicamentos caducan. Hay que mirar la fecha en la caja.', en: 'One important thing: medicines expire. You have to check the date on the box.', pic: '📦📅' },
  { w: 'h', es: 'En nuestro botiquín hay una pomada muy vieja. ¡Uf! Seguro que está caducada.', en: 'In our first-aid kit there\'s a very old ointment. Ugh! I bet it\'s out of date.' },
  { w: 'nuria', es: '¡Ja, ja! Pues ya no sirve. Pero no a la basura, ¿eh? Lo repito siempre: hay que traer las medicinas viejas a la farmacia.', en: 'Ha ha! Well, it\'s no good any more. But not in the bin, eh? I always say it: you have to bring old medicines back to the pharmacy.' },
  { w: 'n', es: '¡Ring, ring! Es Inés, la veterinaria.', en: 'Ring, ring! It\'s Inés, the vet.', pic: '📱' },
  { stage: ['farmacia', ['ines', 'h'], 'Clínica veterinaria · Teléfono'] },
  { w: 'ines', es: '¡Hola, {name}! Tengo noticias de Zeta. Tranquil{o|a}: Zeta no está enferma. No tiene fiebre y no le duele nada.', en: 'Hi, {name}! I have news about Zeta. Don\'t worry: Zeta isn\'t ill. She hasn\'t got a temperature and nothing hurts.', pic: '🐈✅' },
  { w: 'ines', es: 'El análisis de sangre está bien. Pero come mucho y duerme mucho. ¡Muchísimo!', en: 'The blood test is fine. But she eats a lot and sleeps a lot. Loads!', pic: '🐟💤', clue: 'w5c2' },
  { w: 'h', es: '¿Y por qué come tanto? ¿Por qué duerme tanto?', en: 'And why does she eat so much? Why does she sleep so much?' },
  { w: 'ines', es: 'Mmm... Tengo una idea, pero necesito una radiografía para estar segura. ¡Es un secreto, de momento! Ja, ja.', en: 'Hmm... I have an idea, but I need an X-ray to be sure. It\'s a secret, for now! Ha ha.' },
  { w: 'ines', es: 'Ahora Zeta duerme en la camilla de la clínica. Puedes venir a buscarla esta noche, a las nueve y media.', en: 'Now Zeta is sleeping on the examination table at the clinic. You can come and get her tonight, at half past nine.', pic: '🛏️🐈' },
  { w: 'h', es: 'Vale. Ahora tengo que guardar reposo. ¡Hasta luego, Inés!', en: 'OK. Now I have to rest in bed. See you later, Inés!' },
  { stage: ['flat', ['h'], 'El dormitorio'] },
  { w: 'n', es: 'En casa. {name} come la sopa de Amparo, toma el jarabe y el ibuprofeno... y se acuesta.', en: 'At home. {name} eats Amparo\'s soup, takes the syrup and the ibuprofen... and goes to bed.', pic: '🍲💊🛌' },
  { w: 'h', es: 'En la mesita tengo un libro, la lámpara y la botella de agua. ¡Y el escritorio lleno de pañuelos! Ja, ja.', en: 'On the bedside table I have a book, the lamp and the bottle of water. And the desk full of tissues! Ha ha.', pic: '📖💡🍶' },
  { w: 'h', es: 'No puedo leer: me duelen los ojos. ¡A dormir!', en: 'I can\'t read: my eyes hurt. Time to sleep!', pic: '😴' },
  { w: 'n', es: '{name} duerme toda la tarde. A las siete, Irene vuelve de la peluquería. ¡Tiene el pelo muy corto!', en: '{name} sleeps all afternoon. At seven, Irene comes back from the hairdresser\'s. Her hair is very short!', pic: '💇‍♀️' },
  { stage: ['flat', ['irene', 'h'], 'El dormitorio'] },
  { w: 'irene', es: '¿Qué tal estás? ¿Te duele la cabeza todavía?', en: 'How are you? Does your head still hurt?' },
  { w: 'h', es: 'Estoy un poco mejor. Tengo poca fiebre, pero tengo tos y estoy cansad{o|a}.', en: 'I\'m a bit better. I\'ve only got a slight temperature, but I\'ve got a cough and I\'m tired.' },
  { w: 'irene', es: '¡Qué bien! Esta noche no vamos al cine, ¿eh? Ja, ja. ¡Tienes que descansar!', en: 'Great! We\'re not going to the cinema tonight, eh? Ha ha. You have to rest!' },
  { w: 'irene', es: '¿Y qué piensas de mi pelo? ¿Te encanta?', en: 'And what do you think of my hair? Do you love it?' },
  { w: 'h', es: 'Sí, me encanta. ¡Pareces otra persona!', en: 'Yes, I love it. You look like a different person!' },
  { w: 'irene', es: 'Ion se ríe mucho de mí. Te cuento una cosa: ¡siempre pierdo las llaves en la peluquería! Y Ion siempre las encuentra en su cesto de toallas. Ja, ja.', en: 'Ion laughs at me a lot. Let me tell you something: I always lose my keys at the hairdresser\'s! And Ion always finds them in his towel basket. Ha ha.', pic: '🔑' },
  { w: 'irene', es: 'Y Amparo me dice por WhatsApp: Manolo se ducha, se afeita y se pone la chaqueta para ir al médico... ¡y después no va! Ja, ja.', en: 'And Amparo tells me on WhatsApp: Manolo has a shower, shaves and puts his jacket on to go to the doctor... and then he doesn\'t go! Ha ha.' },
  { w: 'irene', es: 'Ahora friego los platos y saco la basura. Hoy Amparo no riega las plantas de la terraza: está con Manolo. El domingo tiendo la ropa. Y ahora frío un huevo para cenar. ¿Quieres un huevo frito?', en: 'Now I\'m washing the dishes and taking the rubbish out. Amparo isn\'t watering the roof-terrace plants today: she\'s with Manolo. On Sunday I\'ll hang out the washing. And now I\'m frying an egg for dinner. Do you want a fried egg?', pic: '🍳' },
  { w: 'h', es: 'Quiero cenar, pero prefiero dormir un poco más.', en: 'I want to have dinner, but I prefer to sleep a bit more.' },
  { w: 'irene', es: 'Vale. ¿Sueles tomar infusiones? Te preparo una. Y Zeta sigue en la clínica: seguro que sueña con pescado. Ja, ja.', en: 'OK. Do you usually have herbal teas? I\'ll make you one. And Zeta is still at the clinic: I bet she\'s dreaming about fish. Ha ha.', pic: '🍵' },
  { w: 'h', es: 'Pero a las nueve y media salgo de casa: tengo que ir a la clínica de Inés, a buscar a Zeta.', en: 'But at half past nine I\'m leaving home: I have to go to Inés\'s clinic, to get Zeta.' },
  { w: 'irene', es: 'Vale. ¿Te vistes ahora? Te pones el abrigo y la bufanda, ¿eh? ¡Y vuelves pronto!', en: 'OK. Are you getting dressed now? Put your coat and scarf on, eh? And come back soon!', pic: '🧥🧣' },
];

// ---------------- Episode 6 · ¡Ayuda! (platform: Lavapiés at night → the stairs of nº 12) ----------------
SCRIPTS.w5mercedes = [
  { w: 'mercedes', es: 'Buenas noches. ¿Ves el gato negro, al lado de la fuente? Espera allí todas las noches a las diez.', en: 'Good evening. Can you see the black cat, next to the fountain? He waits there every night at ten.', pic: '🐈‍⬛⛲' },
  { w: 'mercedes', es: 'Pero esta noche está solo. La gata gris no viene. ¡El pobre mira la calle y espera!', en: 'But tonight he\'s alone. The grey cat isn\'t coming. The poor thing looks at the street and waits!', clue: 'w5c3' },
  { w: 'h', es: 'La gata gris es mi gata, Zeta. ¡Y no está en la clínica! ¿Dónde está?', en: 'The grey cat is my cat, Zeta. And she isn\'t at the clinic! Where is she?' },
  { w: 'mercedes', es: '¿Estás resfriad{o|a}? ¡Tienes que volver a casa! Con este frío, hay que estar en la cama. ¡Y yo también! Ja, ja.', en: 'Have you got a cold? You have to go back home! In this cold, you have to be in bed. And me too! Ha ha.' },
];
SCRIPTS.w5ines = [
  { w: 'ines', es: '¡{name}! ¡Lo siento mucho! Zeta no está en la clínica. ¡La ventana está abierta!', en: '{name}! I\'m really sorry! Zeta isn\'t at the clinic. The window is open!', pic: '🪟🐈' },
  { w: 'ines', es: 'Mira en la plaza: ¡a las diez siempre está en la fuente!', en: 'Look in the square: at ten she\'s always at the fountain!' },
];
SCRIPTS.w5hugo = [
  { w: 'hugo', es: 'Hola... Esta noche no canto: ¡no tengo voz! Tengo que descansar la garganta.', en: 'Hi... Tonight I\'m not singing: I haven\'t got a voice! I have to rest my throat.', pic: '🎸🤐' },
];
SCRIPTS.w5omar2 = [
  { w: 'omar', es: '¡Buenas noches! Empiezo a trabajar a las diez. ¿Tú todavía tienes fiebre? ¡Pues a la cama!', en: 'Good evening! I start work at ten. Have you still got a temperature? Well, off to bed!', pic: '🥖🌙' },
];
SCRIPTS.w5nuria2 = [
  { w: 'nuria', es: 'La farmacia de guardia está abierta toda la noche. Si te duele algo, ¡aquí estoy!', en: 'The duty pharmacy is open all night. If anything hurts, here I am!', pic: '💊🌙' },
];
LEVELS.w5noche = {
  title: '¡Ayuda!', time: 'night', width: 170, exit: 162, exitLabel: '🏠 Calle de las Flores, 12', exitNeeds: 'w5mercedes',
  exitMsg: '¿Y Zeta? Habla con Mercedes, en la plaza.',
  intro: [{ w: 'n', es: 'Lavapiés, de noche. Son las nueve y media. {name} va a la clínica de Inés. Hace frío y tiene un poco de fiebre.', en: 'Lavapiés, at night. It\'s half past nine. {name} is going to Inés\'s clinic. It\'s cold and they have a bit of a temperature.' },
    { w: 'n', es: 'Inés llama por teléfono: «¡Lo siento! Zeta no está en la clínica: ¡la ventana está abierta!».', en: 'Inés phones: "I\'m sorry! Zeta isn\'t at the clinic: the window is open!".' },
    { w: 'n', es: '¿Está en la plaza, con el gato negro? ¡Corre! Y cuidado: ¡en la oscuridad casi siempre te caes!', en: 'Is she in the square, with the black cat? Run! And careful: in the dark you almost always fall over!' }],
  signs: [[4, '🌙 Martes · 21:30'], [16, '🐾 Clínica veterinaria: de 9 a 22 h'], [30, '🕤 Son las diez menos veinticinco.'], [44, '💊 Farmacia de guardia: 24 horas'],
    [54, '🕘 Son las diez menos veinte.'], [58, '🕘 Son las diez menos cuarto.'], [72, '🥖 Panadería: abierta de noche'], [86, '🚑 ¿Una urgencia? Llama al 112.'], [108, '🚑 ¿Necesitas una ambulancia? Llama al 112.'], [92, '🕙 Son las diez menos diez.'], [100, '🕙 Son las diez menos cinco.'],
    [114, '🎬 Cine: la película comienza a las 22:15'], [126, '🕙 Son las diez en punto.'], [138, '⛲ Plaza de Lavapiés'], [148, '🏠 Calle de las Flores ➜']],
  buildings: [[8, 9, 5, 'VETERINARIA', '#1e8449'], [40, 8, 6, 'FARMACIA', '#1e8449'], [68, 8, 5, 'PANADERÍA', '#784212'], [110, 8, 6, 'CINE', '#34495e'],
    [134, 10, 5, 'PLAZA', '#283747'], [154, 8, 6, 'Nº 12', '#5b2c6f']],
  npcs: [[12, 'ines', 'w5ines'], [24, 'vecina', 'w5amb0'], [36, 'hugo', 'w5hugo'], [50, 'nuria', 'w5nuria2'], [66, 'vecino', 'w5amb1'], [78, 'omar', 'w5omar2'],
    [92, 'vecina2', 'w5amb2'], [106, 'paseante', 'w5amb3'], [150, 'mercedes', 'w5mercedes']],
  q: [[16, 10, 'coin'], [17, 10, 'tener sueño'], [44, 10, 'la ambulancia'], [45, 10, 'coin'], [66, 10, 'la infusión'], [67, 10, 'coin'], [104, 10, 'coin'], [105, 10, 'guardar reposo'],
    [118, 9, 'el teléfono de emergencias (112)'], [119, 9, 'coin']],
  plats: [[76, 11, 3, 'p'], [80, 8, 3, 'p'], [84, 5, 7, 'p'], [130, 11, 3, 'p']],
  steps: [[142, 3]],
  stickers: [[28, 12, 'estar cansado / cansada'], [56, 12, 'la garganta'], [82, 3, 'la cabeza'], [86, 3, 'el cuello'], [108, 12, 'la receta (médica)'], [138, 9, 'la urgencia'], [150, 12, 'el estómago']],
  coins: [[20, 12, 3], [81, 4, 2], [88, 4, 2], [126, 12, 3]],
  gaps: [[20, 2], [62, 2], [94, 3], [134, 2]],
  enemies: [32, 58, 92, 116, 138],
  zeta: [26, 92, 148],
};
SCRIPTS.w5end = [
  { stage: ['night', ['h'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'Calle de las Flores, número doce. Son las diez y cuarto. El ascensor no funciona... ¡como siempre!', en: 'Calle de las Flores, number twelve. It\'s quarter past ten. The lift doesn\'t work... as always!', pic: '🚫🛗' },
  { w: 'n', es: '{name} sube la escalera, despacio. En el cuarto piso, un hombre está sentado en un escalón. Es Manolo.', en: '{name} goes up the stairs, slowly. On the fourth floor, a man is sitting on a step. It\'s Manolo.', pic: '🪜👴🏽' },
  { stage: ['night', ['manolo', 'amparo', 'h'], 'Cuarto piso'] },
  { w: 'manolo', es: 'Ay... Estoy muy mal. Me duele mucho el pecho... Y estoy mareado.', en: 'Oh... I\'m very ill. My chest really hurts... And I\'m dizzy.', pic: '💔😵‍💫' },
  { w: 'amparo', es: '¡Manolo! ¡Manolo, por favor! ¡Ayuda! ¡Llamen al 112! ¡Necesitamos una ambulancia!', en: 'Manolo! Manolo, please! Help! Call 112! We need an ambulance!', pic: '🆘' },
  { w: 'h', es: 'Tranquila, Amparo. Yo llamo. ¿Cuál es el número de emergencias? ¡Ah, sí: el 112!', en: 'Calm down, Amparo. I\'ll call. What\'s the emergency number? Ah, yes: 112!', pic: '📱' },
  { run: 'tel112' },
  { stage: ['night', ['operadora', 'h'], 'Emergencias 112'] },
  { w: 'operadora', es: 'Emergencias, uno, uno, dos. ¿Dígame? ¿Qué pasa?', en: 'Emergencies, one one two. Hello? What\'s happening? (formal)' },
  { w: 'h', es: 'Mi amigo está muy mal. Le duele mucho el pecho.', en: 'My friend is very ill. His chest really hurts.', tu: 1 },
  { w: 'h', es: 'Necesito una ambulancia, por favor.', en: 'I need an ambulance, please.', tu: 1 },
  { w: 'operadora', es: 'Tranquil{o|a}. ¿Cuál es la dirección exacta?', en: 'Stay calm. What\'s the exact address? (formal)', ch: [
    { es: 'Calle de las Flores, número doce. Cuarto piso.', en: 'Calle de las Flores, number twelve. Fourth floor.', r: [{ w: 'operadora', es: 'Calle de las Flores, doce, cuarto piso. Muy bien. La ambulancia sale ahora.', en: 'Calle de las Flores, twelve, fourth floor. Very good. The ambulance is leaving now.' }] },
    { es: 'Calle de Alcalá, número cuarenta y siete.', en: 'Calle de Alcalá, number forty-seven.', again: true, r: [{ w: 'h', es: '¡No, no! Esa es la dirección del bar de Pablo. ¡Perdone!', en: 'No, no! That\'s the address of Pablo\'s bar. Sorry!' }] },
  ] },
  { w: 'operadora', es: '¿Qué edad tiene su amigo?', en: 'How old is your friend? (formal)' },
  { w: 'amparo', es: '¡Tiene setenta y dos años!', en: 'He\'s seventy-two!' },
  { w: 'operadora', es: '¿Tiene fiebre? ¿Está consciente? ¿Puede hablar?', en: 'Has he got a temperature? Is he conscious? Can he speak?' },
  { w: 'h', es: 'Sí, puede hablar. Tiene un poco de fiebre: tiene gripe, creo. Y está muy cansado.', en: 'Yes, he can speak. He has a bit of a temperature: he has flu, I think. And he\'s very tired.' },
  { w: 'operadora', es: 'Muy bien. Ahora escuche: tiene que hacer tres cosas. ¡Rápido!', en: 'Very good. Now listen: you have to do three things. Quickly! (formal)' },
  { run: 'boss5' },
  { stage: ['night', ['manolo', 'amparo', 'alex', 'h'], 'Cuarto piso'] },
  { w: 'n', es: '{name} enciende la luz de la escalera y abre la puerta del portal. ¡Ni-no, ni-no! La ambulancia llega en cinco minutos. Los sanitarios suben la escalera con una camilla.', en: '{name} turns on the stairway light and opens the main door. Nee-naw, nee-naw! The ambulance arrives in five minutes. The paramedics come up the stairs with a stretcher.', pic: '🚑' },
  { w: 'alex', es: 'Buenas noches. Soy Álex, de la ambulancia. ¿Qué le pasa, señor? ¿Dónde le duele?', en: 'Good evening. I\'m Álex, from the ambulance. What\'s wrong, sir? Where does it hurt? (formal)' },
  { w: 'manolo', es: 'Me duele aquí, el pecho. Y la espalda. Y estoy mareado...', en: 'It hurts here, my chest. And my back. And I\'m dizzy...' },
  { w: 'alex', es: 'Tranquilo, señor. Primero, un electrocardiograma. Después, nos vamos al hospital: hay que hacer un análisis de sangre.', en: 'Stay calm, sir. First, an ECG. Then we\'re going to the hospital: we have to do a blood test. (formal)', pic: '🏥' },
  { w: 'alex', es: '¿Tiene la tarjeta sanitaria del señor?', en: 'Have you got the gentleman\'s health card? (formal)' },
  { w: 'amparo', es: 'Sí, aquí tiene su tarjeta sanitaria. ¡Ay, Manolo! Voy con él en la ambulancia.', en: 'Yes, here\'s his health card. Oh, Manolo! I\'m going with him in the ambulance.', pic: '💳' },
  { w: 'manolo', es: 'No pasa nada, Amparo. A nosotros, los mayores, siempre nos duele algo. Ya estoy un poco mejor, ¡no te miento! ¡Y mira qué chico tan guapo! El sanitario tiene una barba muy bonita. Ja, ja.', en: 'It\'s nothing, Amparo. Us older folk, something always hurts. I\'m a bit better already, I\'m not lying! And look what a handsome lad! The paramedic has a really nice beard. Ha ha.' },
  { w: 'h', es: 'Manolo, ¿me tomas el pelo? ¡Estás enfermo!', en: 'Manolo, are you pulling my leg? You\'re ill!' },
  { w: 'manolo', es: 'Ja, ja... ¡Cof, cof! Sí, sí. Me voy al hospital. ¡Hasta mañana, {name}!', en: 'Ha ha... Cough, cough! Yes, yes. I\'m off to the hospital. See you tomorrow, {name}!' },
  { w: 'amparo', es: '{name}, ¿puedes subir a mi piso y dar de comer a Toby? Aquí tienes mis llaves. ¡Gracias!', en: '{name}, can you go up to my flat and feed Toby? Here are my keys. Thanks!', pic: '🔑🐕' },
  { stage: ['night', ['h', 'toby', 'z'], 'Quinto piso'] },
  { w: 'n', es: 'El quinto piso. Al lado de la puerta verde de la terraza, en el cojín de Toby... ¡una gata gris duerme!', en: 'The fifth floor. Next to the green door of the roof terrace, on Toby\'s cushion... a grey cat is sleeping!', pic: '🚪🐈💤' },
  { w: 'h', es: '¡Zeta! ¡Aquí estás! ¿Por qué no estás en la plaza, con Equis?', en: 'Zeta! Here you are! Why aren\'t you in the square, with Equis?' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'n', es: 'Toby duerme también, al lado de Zeta. ¡No ladra! Esta noche, el perro y la gata son amigos.', en: 'Toby is sleeping too, next to Zeta. He isn\'t barking! Tonight, the dog and the cat are friends.', pic: '🐕🐈' },
  { w: 'h', es: 'Zeta, ¿por qué duermes aquí, al lado de la terraza? ¿Por qué comes tanto? ¡No lo entiendo!', en: 'Zeta, why are you sleeping here, next to the terrace? Why are you eating so much? I don\'t understand!' },
  { stage: ['flat', ['irene', 'h', 'z'], 'La cocina'] },
  { w: 'n', es: 'A las doce, Amparo llama por teléfono desde el hospital.', en: 'At twelve, Amparo phones from the hospital.', pic: '📱🏥' },
  { w: 'amparo', es: '¡Manolo está bien! Nuestra hija Rocío trabaja aquí, en el hospital. Dice que no es el corazón.', en: 'Manolo is fine! Our daughter Rocío works here, at the hospital. She says it isn\'t his heart.', pic: '👩🏻‍⚕️' },
  { w: 'amparo', es: 'Tiene gripe, está muy cansado y sube ochenta escalones con fiebre. ¡Qué hombre! Tiene que guardar reposo una semana.', en: 'He has flu, he\'s very tired and he climbs eighty steps with a temperature. What a man! He has to rest in bed for a week.' },
  { w: 'amparo', es: 'Y Rocío dice: hay que comer bien. Más fruta y verdura... ¡y menos churros! Ja, ja.', en: 'And Rocío says: you have to eat well. More fruit and vegetables... and fewer churros! Ha ha.', pic: '🍎🥦' },
  { w: 'amparo', es: 'El sábado por la mañana vamos todos al mercado: la frutería, la carnicería, la pescadería... ¿Venís?', en: 'On Saturday morning we\'re all going to the market: the greengrocer\'s, the butcher\'s, the fishmonger\'s... Are you (both) coming?', pic: '🛒🐟' },
  { w: 'irene', es: '¡Claro! Y después, la merienda en su casa a las cinco. ¡Pero sin churros! Ja, ja.', en: 'Of course! And then, the afternoon snack at your place at five. But without churros! Ha ha.' },
  { w: 'amparo', es: '¡Y Pepe, el pescadero, tiene el mejor pescado de Madrid! ¡A Zeta le encanta! Ja, ja.', en: 'And Pepe, the fishmonger, has the best fish in Madrid! Zeta loves it! Ha ha.', pic: '🐟' },
  { stage: ['night', ['h', 'z']] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Hoy es martes. ¡Un día muy largo!', en: 'Today is Tuesday. A very long day!' },
  { w: 'h', es: 'Estoy resfriad{o|a}: tengo fiebre y tos, y me duele la cabeza.', en: 'I\'ve got a cold: I have a temperature and a cough, and my head hurts.' },
  { w: 'h', es: 'En el centro de salud, Lourdes hace mi tarjeta sanitaria. ¡Es gratis!', en: 'At the health centre, Lourdes makes my health card. It\'s free!' },
  { w: 'h', es: 'Tom es enfermero. A Rosa le duelen los pies, a Raúl le duele la rodilla y a Leo le duele la tripa.', en: 'Tom is a nurse. Rosa\'s feet hurt, Raúl\'s knee hurts and Leo has a tummy ache.' },
  { w: 'h', es: 'La doctora dice: tengo que tomar el jarabe cada ocho horas y hay que beber mucha agua.', en: 'The doctor says: I have to take the syrup every eight hours and you have to drink lots of water.' },
  { w: 'h', es: 'Inés dice: Zeta no está enferma... pero come mucho y duerme mucho. ¿Por qué?', en: 'Inés says: Zeta isn\'t ill... but she eats a lot and sleeps a lot. Why?' },
  { w: 'h', es: 'Por la noche, Manolo está muy mal en la escalera. ¡Llamo al 112! Ahora está bien.', en: 'At night, Manolo is very ill on the stairs. I call 112! Now he\'s fine.' },
  { w: 'h', es: 'Y Zeta duerme arriba, al lado de la puerta de la terraza. ¡Esta noche no va a la plaza! Equis está solo.', en: 'And Zeta sleeps upstairs, next to the terrace door. Tonight she doesn\'t go to the square! Equis is alone.' },
  { w: 'h', es: 'Ahora tomo el jarabe y me acuesto. ¡Hasta mañana!', en: 'Now I\'m taking the syrup and going to bed. See you tomorrow!' },
  { w: 'n', es: 'Y ahora, tú. ¿Cómo estás de salud? Escribe tu diario.', en: 'And now, you. How\'s your health? Write your diary.', pic: '📔' },
  { run: 'diario5' },
  { w: 'n', es: 'Fin del Mundo 5. ¡Muy bien, {name}! Próximo: Mundo 6, «Vamos al mercado».', en: 'End of World 5. Well done, {name}! Next: World 6, "Let\'s go to the market".', pic: '🏆' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords) ----------------
const W5_AMBIENT = [
  { w: 'vecino', es: '¡Achís! Perdona. Estoy resfriado: ¡todo Madrid está resfriado esta semana!', en: 'Atchoo! Sorry. I\'ve got a cold: the whole of Madrid has a cold this week!' },
  { w: 'vecina', es: 'Llevo a mi hija al médico: le duelen los oídos.', en: 'I\'m taking my daughter to the doctor: her ears hurt.' },
  { w: 'paseante', es: 'Hoy no voy al gimnasio: me duelen las piernas. ¡Demasiado deporte!', en: 'I\'m not going to the gym today: my legs hurt. Too much sport!' },
  { w: 'paseante2', es: '¿La farmacia de guardia? Está al lado del supermercado, a la izquierda.', en: 'The duty pharmacy? It\'s next to the supermarket, on the left.' },
  { w: 'vecino', es: 'Mi abuela tiene noventa años y nunca va al médico. ¡Está muy bien!', en: 'My grandma is ninety and she never goes to the doctor. She\'s really well!' },
  { w: 'vecina', es: 'Necesito comprar pan y leche. ¿La panadería está abierta?', en: 'I need to buy bread and milk. Is the bakery open?' },
  { w: 'paseante', es: 'Trabajo con el ordenador todo el día. ¡Me duele la espalda!', en: 'I work on the computer all day. My back hurts!' },
  { w: 'paseante2', es: 'Hoy llevo un abrigo y una bufanda. ¡Tengo frío!', en: 'Today I\'m wearing a coat and a scarf. I\'m cold!' },
  { w: 'vecino', es: 'Busco el centro de salud. ¿Está cerca o lejos?', en: 'I\'m looking for the health centre. Is it near or far?' },
  { w: 'vecina', es: 'Mi marido es alto y moreno. Siempre lleva gafas.', en: 'My husband is tall and dark-haired. He always wears glasses.' },
  { w: 'paseante', es: 'Mi móvil no tiene batería. ¡Qué desastre!', en: 'My phone has no battery. What a disaster!' },
  { w: 'paseante2', es: 'Mi hijo tiene fiebre. Hoy no va al colegio.', en: 'My son has a temperature. Today he isn\'t going to school.' },
  { w: 'vecino', es: 'Me gusta mucho el fútbol, pero hoy me duele el tobillo. ¡No puedo jugar!', en: 'I really like football, but today my ankle hurts. I can\'t play!' },
  { w: 'vecina', es: 'Vivo en el tercer piso, al lado del ascensor.', en: 'I live on the third floor, next to the lift.' },
  { w: 'paseante', es: 'El metro está a cinco minutos a pie, a la derecha.', en: 'The metro is five minutes on foot, on the right.' },
  { w: 'paseante2', es: 'Tengo sueño. ¡Me acuesto muy tarde todos los días!', en: 'I\'m sleepy. I go to bed very late every day!' },
  { w: 'vecina2', es: 'Buenas noches. Saco al perro y me acuesto. ¡Hace mucho frío!', en: 'Good evening. I\'m taking the dog out and going to bed. It\'s very cold!' },
  { w: 'vecina2', es: 'Mi nieta estudia inglés y francés. ¡Es muy inteligente!', en: 'My granddaughter studies English and French. She\'s very clever!' },
  { w: 'vecina2', es: 'Cuando estoy enferma, tomo una infusión caliente y me acuesto pronto.', en: 'When I\'m ill, I have a hot herbal tea and go to bed early.' },
  { w: 'vecino', es: 'Mi novia es muy simpática y muy habladora.', en: 'My girlfriend is very nice and very talkative.' },
  { w: 'vecina', es: '¿Hay un supermercado cerca? Necesito leche y huevos.', en: 'Is there a supermarket nearby? I need milk and eggs.' },
  { w: 'vecina2', es: 'Me duelen las rodillas. ¡Subo ochenta escalones todos los días!', en: 'My knees hurt. I climb eighty steps every day!' },
];
const W5_AMB_SLOTS = ['w5amb0', 'w5amb1', 'w5amb2', 'w5amb3'];
// fills SCRIPTS.w5amb0..3 for one level: lines with your due / tapped words first, the rest at random
function w5Ambient(level) {
  const focus = getFocusWords(8);
  const slots = LEVELS[level].npcs.filter(n => /^w5amb/.test(n[2]));
  const pool = W5_AMBIENT.filter(l => slots.some(n => n[1] === l.w));
  const scored = shuffle(pool).map(l => { const hit = focusHit(l.es, focus); return { l, hit, s: hit ? 1 : 0 }; }).sort((a, b) => b.s - a.s);
  slots.forEach(([, id, key], i) => {
    const mine = scored.filter(x => x.l.w === id), x = mine[i % mine.length] || scored[i % scored.length];
    SCRIPTS[key] = [{ w: id, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W5_AMB_SLOTS.forEach((k, i) => { SCRIPTS[k] = [{ w: W5_AMBIENT[i].w, es: W5_AMBIENT[i].es, en: W5_AMBIENT[i].en }]; });

// ---------------- the phone calls (Teléfono kit) ----------------
const W5_TEL_CITA = { say: 'El teléfono del centro de salud es el', en: 'The health centre\'s phone number is', digits: '913274650', face: '👩🏻‍🦰', v: 'ximena_lo', bg: 'flat' };
const W5_TEL_112 = { say: 'El número de emergencias es el', en: 'The emergency number is', digits: '112', face: '🆘', v: 'elvira_lo', bg: 'night' };

// ---------------- episodes (map) ----------------
const WORLD5 = {
  n: 5, unit: 5, es: 'Mundo 5 · Nuestra salud', en: 'World 5 · Our health',
  episodes: [
    { id: 'w5e1', es: '¡Achís!', en: 'Atchoo!', icon: '🤧', x: 10, y: 56,
      play(done) { Stage.set('flat', ['h', 'z']); Dialogue.run(SCRIPTS.w5e1, done); } },
    { id: 'w5e2', es: 'Al centro de salud', en: 'To the health centre', icon: '🚶', x: 25, y: 24,
      play(done) { w5Ambient('w5calle'); Game.setScene(PlatformScene(LEVELS.w5calle, done)); } },
    { id: 'w5e3', es: 'La sala de espera', en: 'The waiting room', icon: '🪑', x: 40, y: 56,
      play(done) { Stage.set('consulta', ['lourdes', 'h']); Dialogue.run(SCRIPTS.w5e3, done); } },
    { id: 'w5e4', es: 'La consulta', en: 'The doctor\'s', icon: '🩺', x: 55, y: 24,
      play(done) { Stage.set('consulta', ['tom', 'h']); Dialogue.run(SCRIPTS.w5e4, done); } },
    { id: 'w5e5', es: 'La farmacia', en: 'The pharmacy', icon: '💊', x: 71, y: 56,
      play(done) { Stage.set('farmacia', ['nuria', 'h']); Dialogue.run(SCRIPTS.w5e5, done); } },
    { id: 'w5e6', es: '¡Ayuda!', en: 'Help!', icon: '🚑', x: 87, y: 24,
      play(done) { w5Ambient('w5noche'); Game.setScene(PlatformScene(LEVELS.w5noche, () => (UI.clear(), Dialogue.run(SCRIPTS.w5end, () => { SAVE.gems[5] = true; persist(); done(); Screens.gem(5); })))); } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  texts() {
    const out = [];
    for (const E of [W5_SALA, W5_BOTIQUIN]) {
      out.push([E.intro, E.who, 'escena'], [E.end, E.who, 'escena']);
      for (const R of E.rounds) { out.push([R.say, R.who || E.who, 'escena'], [R.yes, R.who || E.who, 'escena']); for (const t of R.things) if (t.label) out.push([t.label, null, 'escena']); }
    }
    const C = W5_CUERPO; out.push([C.intro, C.who, 'cuerpo'], [C.end, C.who, 'cuerpo']);
    for (const R of C.rounds) out.push([R.say, R.who, 'cuerpo'], [R.yes, R.who, 'cuerpo']);
    out.push([W5_TEL_CITA.say + ' ' + digitsWords(W5_TEL_CITA.digits), 'irene', 'telefono'], [W5_TEL_112.say + ' ' + digitsWords(W5_TEL_112.digits), 'amparo', 'telefono']);
    out.push([W5_FORM.labels.join(' · '), null, 'form']);
    return out;
  },
  // sentences only a kit ever says (wrong-answer replies): recorded, not counted as content
  speech() {
    const C = W5_CUERPO, out = [[W5_SALA.wrong, W5_SALA.who], [W5_BOTIQUIN.wrong, W5_BOTIQUIN.who]];
    for (const R of W5_SALA.rounds) out.push([W5_SALA.wrong, R.who]);
    for (const k of Object.keys(C.names)) out.push([C.wrong.replace('{x}', C.names[k]), C.who]);
    return out;
  },
  ambient: () => W5_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD5);

Object.assign(INLINE, {
  cita5: d => Telefono(W5_TEL_CITA, d),
  tel112: d => Telefono(W5_TEL_112, d),
  sala: d => Escena(W5_SALA, d),
  cuerpo: d => Cuerpo(W5_CUERPO, d),
  botiquin: d => Escena(W5_BOTIQUIN, d),
});

// ---------------- grammar gem 5 ----------------
GEMS[5] = `
<p class="lead">Everything you used in World 5, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · doler works like gustar</h3>
<p>The thing that hurts is the subject: <b>duele</b> + one thing, <b>duelen</b> + two or more.</p>
<table><tr><th></th><th>one thing</th><th>two or more</th></tr>
<tr><td>(a mí)</td><td><i>me duele la cabeza</i></td><td><i>me duelen los pies</i></td></tr>
<tr><td>(a ti)</td><td><i>te duele la garganta</i></td><td><i>te duelen los ojos</i></td></tr>
<tr><td>(a él / ella / usted)</td><td><i>le duele la espalda</i></td><td><i>le duelen las piernas</i></td></tr>
<tr><td>(a nosotros/as)</td><td><i>nos duele la cabeza</i></td><td><i>nos duelen los brazos</i></td></tr>
<tr><td>(a vosotros/as)</td><td><i>os duele la tripa</i></td><td><i>os duelen las muelas</i></td></tr>
<tr><td>(a ellos / ellas / ustedes)</td><td><i>les duele el oído</i></td><td><i>les duelen las rodillas</i></td></tr></table>
<p>With a name or a noun, add <b>a</b>: <i>A mi hijo le duele la tripa.</i> · <i>A Rosa le duelen los pies.</i> In Spanish you say <b>the</b> head, not "my" head: <i>Me duele la cabeza.</i></p>
<h3>2 · How you feel: estar or tener?</h3>
<table><tr><th>estar + adjective (it changes: o / a)</th><th>tener + noun</th></tr>
<tr><td><i>Estoy cansado / cansada.</i></td><td><i>Tengo fiebre.</i></td></tr>
<tr><td><i>Estoy resfriado / resfriada.</i></td><td><i>Tengo tos.</i> · <i>Tengo gripe.</i></td></tr>
<tr><td><i>Estoy enfermo / enferma.</i></td><td><i>Tengo náuseas.</i> · <i>Tengo sueño.</i></td></tr>
<tr><td><i>Estoy mareado / mareada.</i></td><td><i>Tengo frío.</i> · <i>Tengo calor.</i></td></tr>
<tr><td><i>Estoy mal.</i> · <i>Estoy muy mal.</i></td><td><i>Tengo dolor de cabeza.</i> = <i>Me duele la cabeza.</i></td></tr></table>
<p>Questions: <i>¿Qué te pasa?</i> (friends) · <i>¿Qué le pasa?</i> (usted) · <i>No me encuentro bien.</i> → I don't feel well.</p>
<h3>3 · Advice: tener que / hay que + infinitive</h3>
<p><b>tener que</b> = one person has to: <i>Tienes que descansar.</i> · <i>Tiene que tomar el jarabe cada ocho horas.</i></p>
<p><b>hay que</b> = everybody, in general: <i>Hay que beber mucha agua.</i> · <i>Hay que lavarse las manos.</i></p>
<p>After <b>que</b>, always the infinitive: <i>hay que beber</i>, never "hay que bebe".</p>
<h3>4 · ¿Por qué? → porque</h3>
<p>Question: <b>¿Por qué?</b> (two words, accent). Answer: <b>porque</b> (one word, no accent).</p>
<p><i>¿Por qué viene usted?</i> → <i>Porque me duele una muela.</i> · <i>¿Por qué no vas a trabajar?</i> → <i>Porque tengo fiebre.</i></p>
<h3>5 · Body expressions</h3>
<p><i>hablar por los codos</i> (to talk non-stop) · <i>costar un ojo de la cara</i> (to cost a fortune) · <i>ser todo oídos</i> (to be all ears) · <i>tomar el pelo</i> (to pull someone's leg) · <i>no tener ni pies ni cabeza</i> (to make no sense) · <i>chuparse el dedo</i> (to be naive) · <i>estar hasta las narices</i> (to be fed up) · <i>echar una mano</i> (to give a hand)</p>
<p><b>Life in Spain:</b> with your <i>empadronamiento</i> you get a <i>tarjeta sanitaria</i> at the <i>centro de salud</i>; the doctor is free (<i>gratis</i>). You ask for an appointment (<i>pedir cita</i>) by phone or in the app. Prescriptions (<i>recetas</i>) are electronic: at the pharmacy you just give your card. At night there is always a <i>farmacia de guardia</i>. In an emergency: <b>112</b>.</p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W5_MEDS = [{ id: 'jarabe', pic: '🧴', label: 'el jarabe', x: 14, y: 50 }, { id: 'pomada', pic: '🫙', label: 'la pomada', x: 32, y: 50 }, { id: 'aspirina', pic: '💊', label: 'la aspirina', x: 50, y: 50 },
  { id: 'tiritas', pic: '🩹', label: 'las tiritas', x: 68, y: 50 }, { id: 'termo', pic: '🌡️', label: 'el termómetro', x: 86, y: 50 }].map(t => Object.assign(t, { size: 1.8 }));
const W5_BLD = [{ id: 'silla', pic: '🪑', label: 'la silla', x: 14, y: 50 }, { id: 'sofa', pic: '🛋️', label: 'el sofá', x: 38, y: 50 }, { id: 'cama', pic: '🛏️', label: 'la cama', x: 62, y: 50 }, { id: 'escalera', pic: '🪜', label: 'la escalera', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2 }));
const W5_EXTRAS = {
  clues: [
    { id: 'w5c1', ep: 'w5e1', pic: '🐟🍞', notes: [['Zeta desayuna dos veces al día: su pescado y la tostada de Irene. Y después duerme y duerme.', 'Zeta has breakfast twice a day: her fish and Irene\'s toast. And then she sleeps and sleeps.'], ['¿Por qué come tanto? ¿Está enferma?', 'Why is she eating so much? Is she ill?']] },
    { id: 'w5c2', ep: 'w5e5', pic: '🩺🐈', notes: [['Inés, la veterinaria: «Zeta no está enferma... pero come mucho y duerme mucho».', 'Inés, the vet: "Zeta isn\'t ill... but she eats a lot and sleeps a lot".'], ['Inés tiene una idea... ¡pero es un secreto!', 'Inés has an idea... but it\'s a secret!']] },
    { id: 'w5c3', ep: 'w5e6', pic: '🐈‍⬛⛲', notes: [['A las diez, Equis espera solo en la fuente. Zeta no va a la plaza.', 'At ten, Equis waits alone at the fountain. Zeta doesn\'t go to the square.'], ['Zeta duerme arriba, al lado de la puerta verde de la terraza. ¿Por qué allí?', 'Zeta sleeps upstairs, next to the green terrace door. Why there?']] },
  ],
  // ⭐ the boss: the 112 operator's three instructions on the stairs
  boss: {
    who: 'operadora', bg: 'night', face: '🎧', blur: true, track: { world: 5 },
    intro: 'Escuche bien. Tiene que hacer tres cosas. ¡Rápido!', introEn: 'Listen carefully. You have to do three things. Quickly! (formal)',
    wrong: 'No, eso no. Escuche otra vez.', wrongEn: 'No, not that. Listen again. (formal)',
    rounds: [
      { scene: 'building', say: 'Primero, su amigo tiene que estar sentado. ¿Hay una silla cerca? Toque la silla.', en: 'First, your friend has to be sitting down. Is there a chair nearby? Tap the chair. (formal)',
        yes: '¡Muy bien! Su amigo tiene que estar sentado y tranquilo.', yesEn: 'Very good! Your friend has to be sitting down and calm. (formal)', target: 'silla', things: W5_BLD },
      { scene: 'building', say: 'Ahora, tiene que abrir la puerta de la calle: el portal. La ambulancia llega en cinco minutos.', en: 'Now, you have to open the street door: the main entrance. The ambulance arrives in five minutes. (formal)',
        yes: '¡Eso es! El portal está abierto.', yesEn: 'That\'s it! The main door is open. (formal)', target: 'portal',
        things: [{ id: 'portal', pic: '🚪', label: 'PORTAL', x: 14, y: 50 }, { id: 'ascensor', pic: '🛗', label: 'ASCENSOR', x: 38, y: 50 }, { id: 'terraza', pic: '🚪🌙', label: 'TERRAZA', x: 62, y: 50 }, { id: 'buzon', pic: '📬', label: 'BUZONES', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2 })) },
      { scene: 'building', say: 'Y por último, hay que encender la luz de la escalera. ¡Los sanitarios tienen que ver bien!', en: 'And finally, you have to turn on the stairway light. The paramedics have to see well! (formal)',
        yes: '¡Perfecto! Ya se oye la ambulancia.', yesEn: 'Perfect! You can already hear the ambulance. (formal)', target: 'luz',
        things: [{ id: 'timbre', pic: '🔔', label: 'el timbre', x: 14, y: 50 }, { id: 'luz', pic: '💡', label: 'la luz', x: 38, y: 50 }, { id: 'llaves', pic: '🔑', label: 'las llaves', x: 62, y: 50 }, { id: 'lampara', pic: '🛋️💡', label: 'la lámpara del salón', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2 })) },
    ],
    end: '¡Muy bien! Tranquil{o|a}: la ambulancia llega ya.', endEn: 'Very good! Stay calm: the ambulance is arriving now. (formal)',
  },
  // W4–8: one line, every option exactly 5 words in W5 (the whole diary stays 60–70 words)
  diary: {
    title: ['Mi salud', 'My health'],
    intro: 'Tu diario: ¿cómo estás de salud? Elige una frase.', introEn: 'Your diary: how is your health? Choose one sentence.',
    slots: [
      { id: 'a', opts: [{ es: 'Hoy no me duele nada.', en: 'Today nothing hurts.' },
        { es: 'Casi nunca voy al médico.', en: 'I hardly ever go to the doctor.' },
        { es: 'Hoy estoy un poco resfriad{o|a}.', en: 'Today I\'ve got a bit of a cold.' }] },
    ],
  },
  favores: [
    { id: 'w5f1', after: 'w5e4', icon: '🧴', title: ['Las medicinas de Manolo', 'Manolo\'s medicines'], who: 'amparo', bg: 'farmacia', cast: ['amparo', 'nuria', 'h'], pay: 3,
      intro: [
        { w: 'amparo', es: '¡Hola, {name}! Manolo está resfriado y no quiere ir al médico. ¡Qué hombre! ¿Me echas una mano?', en: 'Hi, {name}! Manolo has a cold and doesn\'t want to go to the doctor. What a man! Will you give me a hand?', pic: '👴🏽🤧', ch: [
          { es: '¡Claro! ¿Qué necesita usted?', en: 'Of course! What do you need?', r: [{ w: 'amparo', es: 'Escucha y toca las medicinas para Manolo.', en: 'Listen and tap the medicines for Manolo.' }] }] },
      ],
      kits: [{ kit: 'escena', def: { who: 'amparo', bg: 'farmacia', scene: 'farmacia', face: '🧴', pick: 3,
        wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.', yes: '¡Sí! Esa es.', yesEn: 'Yes! That\'s the one.',
        pool: [
          { say: 'Manolo tiene mucha tos. Necesita un jarabe.', en: 'Manolo has a bad cough. He needs a syrup.', target: 'jarabe' },
          { say: 'Le duele la espalda. Necesita una pomada.', en: 'His back hurts. He needs some ointment.', target: 'pomada' },
          { say: 'Tiene dolor de cabeza. Necesita una aspirina.', en: 'He has a headache. He needs an aspirin.', target: 'aspirina' },
          { say: 'Tiene un corte en el dedo. Necesita unas tiritas.', en: 'He has a cut on his finger. He needs some plasters.', target: 'tiritas' },
          { say: 'Creo que tiene fiebre. Necesito un termómetro nuevo.', en: 'I think he has a temperature. I need a new thermometer.', target: 'termo' },
        ].map(R => Object.assign(R, { things: W5_MEDS })) } }],
      thanks: [{ w: 'amparo', es: '¡Qué bien! Ya tengo todo. Aquí tienes tres euros.', en: 'Great! I\'ve got everything now. Here are three euros.', pic: '💶' },
        { w: 'nuria', es: 'Y Manolo tiene que descansar. ¡Hay que beber mucha agua!', en: 'And Manolo has to rest. You have to drink lots of water!' }],
      again: [{ w: 'amparo', es: '¡Otra vez las medicinas! Gracias, {name}.', en: 'The medicines again! Thanks, {name}.' }] },
    { id: 'w5f2', after: 'w5e5', icon: '🎸', title: ['La garganta de Hugo', 'Hugo\'s throat'], who: 'hugo', bg: 'night', pay: 2,
      intro: [
        { w: 'hugo', es: 'Hola, {name}... Me duele mucho la garganta. ¿Me escribes los consejos de la doctora? ¡No tengo voz!', en: 'Hi, {name}... My throat really hurts. Will you write down the doctor\'s advice for me? I haven\'t got a voice!', pic: '🎸🤐', ch: [
          { es: '¡Claro! ¿Qué dice la doctora?', en: 'Of course! What does the doctor say?', r: [{ w: 'hugo', es: 'Escucha y ordena las palabras. ¡Gracias!', en: 'Listen and put the words in order. Thanks!' }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'hugo', items: [
        { es: 'Tienes que beber mucha agua.', en: 'You have to drink lots of water.' },
        { es: 'Esta noche no puedes cantar.', en: 'Tonight you can\'t sing.' },
        { es: 'Hay que tomar una infusión caliente.', en: 'You have to have a hot herbal tea.' },
      ] } }],
      thanks: [{ w: 'hugo', es: '¡Perfecto! Gracias. Aquí tienes dos euros... y una canción, ¡pero mañana! Ja, ja.', en: 'Perfect! Thanks. Here are two euros... and a song, but tomorrow! Ha ha.', pic: '💶🎶' }],
      again: [{ w: 'hugo', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
  ],
  postcards: [
    { id: 'centrosalud', ep: 'w5e3', place: 'El centro de salud', icon: '🏥', pin: [36, 48], bg: 'consulta', board: '19', cast: ['tom', 'h'], es: 'El centro de salud de Lavapiés. ¡Ya tengo mi tarjeta sanitaria!', en: 'The Lavapiés health centre. I\'ve got my health card now!' },
    { id: 'farmacianuria', ep: 'w5e5', place: 'La farmacia de Nuria', icon: '💊', pin: [50, 70], bg: 'farmacia', cast: ['nuria', 'h'], es: 'La farmacia de Nuria. El jarabe, cada ocho horas.', en: 'Nuria\'s pharmacy. The syrup, every eight hours.' },
    { id: 'ambulancia', ep: 'w5e6', place: 'La calle de las Flores', icon: '🚑', pin: [24, 80], bg: 'night', cast: ['manolo', 'amparo', 'h'], es: 'La calle de las Flores, de noche. ¡Llamo al 112 y llega la ambulancia!', en: 'Calle de las Flores, at night. I call 112 and the ambulance arrives!' },
  ],
};
WORLD5.extras = W5_EXTRAS;
{ const t = WORLD5.texts, s = WORLD5.speech; WORLD5.texts = () => [...t.call(WORLD5), ...extrasTexts(W5_EXTRAS)]; WORLD5.speech = () => [...s.call(WORLD5), ...extrasSpeech(W5_EXTRAS)]; }
INLINE.boss5 = d => Escena(W5_EXTRAS.boss, d);
INLINE.diario5 = d => Diario.build(5, d);

// ===== worlds/w6.js: World 6 · Vamos al mercado (Unidad 6) — all Spanish lives here =====
// Saturday (day 13): the shopping list and Rocío's healthy-eating test, Saturday chores; Zeta hears «pescado» and runs off.
// Lavapiés → the Mercado de San Fernando (Dani, Charo, Toni, Pepe; Jorge's TV programme with Tom & Kate; Sophie and her parents);
// Manolo's telescope on the roof terrace (the black cat takes a fish, Zeta waits); Andrés's tortilla de patatas in Amparo's kitchen;
// the merienda; at night Manolo guides the hero by phone and Zeta is found behind the market, with the black cat and a fish.
// Grammar: estar + gerund (now, these days, annoying habits; every irregular gerund; reflexives), the imperative (tú, usted,
// vosotros, ustedes, negatives, irregular tú, pronouns), ¿cuánto cuesta/cuestan/vale/valen?, quantities and containers.
// Rules: A1 Spain Spanish, every line has `en`.
'use strict';

Object.assign(CHARS, {
  charo: { n: 'Charo', e: '👩🏼‍🌾', v: 'elvira_hi', c: '#f1c40f' },
  kate: { n: 'Kate', e: '👩🏼', v: 'ximena_lo', c: '#e67e22' },
  luc: { n: 'Luc', e: '👨🏼‍🦳', v: 'alvaro_lo', c: '#34495e' },
  giulia: { n: 'Giulia', e: '👩🏽', v: 'elvira_lo', c: '#c0392b' },
});

// the shopping list on Irene's whiteboard (Form overlay)
const W6_LISTA_FORM = {
  title: '📝 La lista de la compra',
  labels: ['Pan', 'Leche', 'Huevos', 'Jamón', 'Atún', 'Galletas', 'Aceite'],
  rows: () => [['Pan', 'una barra'], ['Leche', 'un cartón'], ['Huevos', 'una docena'], ['Jamón', '250 gramos'], ['Atún', 'una lata'], ['Galletas', 'un paquete'], ['Aceite', 'un litro']],
};
// La lista (Escena kit): Irene says what we need → tap it
const W6_COSAS = [{ id: 'barra', pic: '🥖', label: 'una barra de pan', x: 12, y: 32 }, { id: 'carton', pic: '🧃🥛', label: 'un cartón de leche', x: 37, y: 32 },
  { id: 'docena', pic: '🥚🥚🥚', label: 'una docena de huevos', x: 62, y: 32 }, { id: 'huevo', pic: '🥚', label: 'un huevo', x: 87, y: 32 },
  { id: 'jamon', pic: '🍖', label: '250 gramos de jamón', x: 12, y: 72 }, { id: 'lata', pic: '🥫', label: 'una lata de atún', x: 37, y: 72 },
  { id: 'galletas', pic: '📦🍪', label: 'un paquete de galletas', x: 62, y: 72 }, { id: 'aceite', pic: '🫒', label: 'un litro de aceite', x: 87, y: 72 }].map(t => Object.assign(t, { size: 1.7 }));
const W6_LISTA = {
  who: 'irene', bg: 'flat', scene: 'room', face: '📝',
  intro: 'Escucha la lista y toca las cosas. ¡Tú escribes!', introEn: 'Listen to the list and tap the things. You write!',
  wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.',
  rounds: [
    { say: 'Primero, el pan. Necesitamos una barra de pan.', en: 'First, the bread. We need a loaf of bread.', target: 'barra', yes: 'Eso es: una barra de pan.', yesEn: 'That\'s it: a loaf of bread.' },
    { say: 'Hay un poco de leche, pero no mucha. Un cartón de leche.', en: 'There\'s a little milk, but not much. A carton of milk.', target: 'carton', yes: '¡Muy bien! Un cartón de leche.', yesEn: 'Very good! A carton of milk.' },
    { say: 'No queda ningún huevo. Una docena de huevos, por favor.', en: 'There isn\'t a single egg left. A dozen eggs, please.', target: 'docena', yes: 'Sí: una docena. ¡Doce huevos!', yesEn: 'Yes: a dozen. Twelve eggs!' },
    { say: 'Doscientos cincuenta gramos de jamón, para los bocadillos.', en: 'Two hundred and fifty grams of ham, for the sandwiches.', target: 'jamon', yes: '¡Perfecto! Doscientos cincuenta gramos de jamón.', yesEn: 'Perfect! Two hundred and fifty grams of ham.' },
    { say: 'Una lata de atún, para la ensalada.', en: 'A tin of tuna, for the salad.', target: 'lata', yes: 'Eso es: una lata de atún.', yesEn: 'That\'s it: a tin of tuna.' },
    { say: 'Y un paquete de galletas para la merienda de Amparo.', en: 'And a packet of biscuits for Amparo\'s afternoon snack.', target: 'galletas', yes: '¡Sí! Un paquete de galletas.', yesEn: 'Yes! A packet of biscuits.' },
    { say: '¡Ah! Y un litro de aceite de oliva, para la tortilla.', en: 'Oh! And a litre of olive oil, for the tortilla.', target: 'aceite', yes: '¡Muy bien! Un litro de aceite.', yesEn: 'Very good! A litre of oil.' },
  ].map(R => Object.assign(R, { things: W6_COSAS })),
  end: '¡Ya está la lista de la compra! Y las patatas, la fruta y la verdura, en el mercado.', endEn: 'The shopping list is done! And the potatoes, the fruit and the vegetables, at the market.',
};

// ---------------- Episode 1 · La lista de la compra (the flat, Saturday 08:30) ----------------
SCRIPTS.w6e1 = [
  { stage: ['flat', ['h', 'z'], 'La cocina'] },
  { w: 'n', es: 'Es sábado. Son las ocho y media de la mañana. Hoy no hay trabajo.', en: 'It\'s Saturday. It\'s half past eight in the morning. No work today.', pic: '☀️' },
  { w: 'n', es: '{name} está en la cocina: está tomando café. Zeta está durmiendo en una silla.', en: '{name} is in the kitchen: they\'re having coffee. Zeta is sleeping on a chair.', pic: '☕🐈💤' },
  { w: 'h', es: '¡Irene! ¿Dónde estás?', en: 'Irene! Where are you?' },
  { w: 'irene', es: '¡Un momento! ¡Estoy duchándome!', en: 'Just a moment! I\'m having a shower!', pic: '🚿' },
  { w: 'h', es: 'Vale. Mi compañera de piso se está duchando... y yo estoy tomando café. ¡Qué bien!', en: 'OK. My flatmate is having a shower... and I\'m having coffee. Lovely!' },
  { w: 'n', es: 'Cinco minutos después...', en: 'Five minutes later...', pic: '⏱️' },
  { w: 'irene', es: '¡Ya voy! Me estoy secando el pelo... ¡y me estoy vistiendo!', en: 'Coming! I\'m drying my hair... and I\'m getting dressed!', pic: '👕' },
  { w: 'irene', es: 'Los sábados me ducho, me peino y me visto en diez minutos. ¿Y tú? ¿Te duchas ahora? ¿Te vistes rápido? ¿Qué te pones?', en: 'On Saturdays I shower, do my hair and get dressed in ten minutes. And you? Are you having a shower now? Do you get dressed quickly? What are you putting on?' },
  { w: 'h', es: 'Me ducho después. Hoy llevo unos vaqueros y una camiseta blanca. Me pongo un jersey y me visto en un minuto.', en: 'I\'ll shower later. Today I\'m wearing jeans and a white T-shirt. I\'ll put a jumper on and get dressed in a minute.', pic: '👖👕' },
  { stage: ['flat', ['irene', 'h', 'z'], 'La cocina'] },
  { w: 'irene', es: '¡Buenos días, {name}! ¿Qué tal estás? ¿Todavía tienes tos?', en: 'Good morning, {name}! How are you? Have you still got a cough?' },
  { w: 'h', es: 'No, ya no tengo tos ni fiebre. ¡Ya no estoy resfriad{o|a}!', en: 'No, I haven\'t got a cough or a temperature any more. I haven\'t got a cold any more!', pic: '💪' },
  { w: 'irene', es: '¡Qué bien! Y yo tomo café todas las mañanas: ¡no puedo vivir sin café! Ja, ja.', en: 'Great! And I have coffee every morning: I can\'t live without coffee! Ha ha.', pic: '☕' },
  { w: 'irene', es: 'Oye, ¿qué estás haciendo?', en: 'Hey, what are you doing?' },
  { w: 'irene', es: '¿Y qué estás mirando?', en: 'And what are you looking at?', ch: [
    { es: 'Estoy tomando café y estoy mirando la nevera.', en: 'I\'m having coffee and I\'m looking at the fridge.', r: [{ w: 'irene', es: '¿La nevera? Ja, ja. ¡Hoy es sábado: vamos al mercado con Amparo!', en: 'The fridge? Ha ha. Today is Saturday: we\'re going to the market with Amparo!' }] },
    { es: 'Nada. Estoy pensando en el desayuno.', en: 'Nothing. I\'m thinking about breakfast.', r: [{ w: 'irene', es: '¿El desayuno? Ja, ja. ¡Hoy es sábado: vamos al mercado con Amparo!', en: 'Breakfast? Ha ha. Today is Saturday: we\'re going to the market with Amparo!' }] },
  ] },
  { w: 'irene', es: 'Pero primero, la lista de la compra. Abre la nevera, por favor. ¿Qué hay?', en: 'But first, the shopping list. Open the fridge, please. What is there?', pic: '🧊' },
  { w: 'n', es: '{name} abre la nevera.', en: '{name} opens the fridge.', pic: '🧊' },
  { w: 'h', es: 'Hay un poco de leche, dos tomates y un trozo de queso. ¡No queda ningún huevo!', en: 'There\'s a little milk, two tomatoes and a piece of cheese. There isn\'t a single egg left!', pic: '🥛🍅🧀' },
  { w: 'irene', es: '¿Ningún huevo? ¿Y jamón? ¿Hay jamón?', en: 'No eggs? And ham? Is there any ham?' },
  { w: 'h', es: 'No, no hay nada de jamón. ¡La nevera está casi vacía!', en: 'No, there\'s no ham at all. The fridge is almost empty!' },
  { w: 'irene', es: '¡Cierra la nevera, que se va el frío! Ja, ja.', en: 'Close the fridge, the cold is getting out! Ha ha.' },
  { w: 'irene', es: 'Mira, la pizarra de la cocina. Coge un boli y escribe la lista, por favor.', en: 'Look, the kitchen whiteboard. Take a pen and write the list, please.', pic: '📝🖊️' },
  { run: 'lista6' },
  { w: 'irene', es: 'Aquí está la lista de la compra. ¡Qué bonita!', en: 'Here\'s the shopping list. How nice!', pic: '📝', do: () => Form.show(W6_LISTA_FORM) },
  { w: 'irene', es: 'Pon la leche al principio, ¿vale? ¡Es lo más importante para mi café! Ja, ja.', en: 'Put the milk at the top, OK? It\'s the most important thing for my coffee! Ha ha.', do: () => Form.hide() },
  { w: 'irene', es: 'Y ahora, el test de Rocío. Ella dice: hay que comer sano. Mira, está en mi móvil: «¿Comes sano?»', en: 'And now, Rocío\'s test. She says: you have to eat healthily. Look, it\'s on my phone: "Do you eat healthily?"', pic: '📱🥗' },
  { w: 'irene', es: 'Primera pregunta: ¿cuántas veces a la semana comes pescado?', en: 'First question: how many times a week do you eat fish?', pic: '🐟', ch: [
    { es: 'Dos veces a la semana.', en: 'Twice a week.', r: [{ w: 'irene', es: 'Bien. Hay que comer pescado dos o tres veces a la semana.', en: 'Good. You should eat fish two or three times a week.' }] },
    { es: 'Casi nunca. ¡No me gusta mucho!', en: 'Hardly ever. I don\'t like it much!', r: [{ w: 'irene', es: 'Pues hay que comer pescado dos o tres veces a la semana.', en: 'Well, you should eat fish two or three times a week.' }] },
  ] },
  { w: 'irene', es: 'Segunda pregunta: ¿comes fruta y verdura todos los días?', en: 'Second question: do you eat fruit and vegetables every day?', pic: '🍎🥦', ch: [
    { es: 'Sí, como una manzana o un plátano todos los días.', en: 'Yes, I eat an apple or a banana every day.', r: [{ w: 'irene', es: '¡Muy bien! La fruta y la verdura, todos los días. Y las legumbres, dos o tres veces a la semana.', en: 'Very good! Fruit and vegetables, every day. And pulses, two or three times a week.', pic: '🫘' }] },
    { es: 'No, solo los fines de semana.', en: 'No, only at weekends.', r: [{ w: 'irene', es: '¡Uy! La fruta y la verdura, todos los días. Y las legumbres, dos o tres veces a la semana.', en: 'Oops! Fruit and vegetables, every day. And pulses, two or three times a week.', pic: '🫘' }] },
  ] },
  { w: 'irene', es: 'Tercera pregunta: ¿comes comida rápida? Hamburguesas, pizzas...', en: 'Third question: do you eat fast food? Burgers, pizzas...', pic: '🍔🍕', ch: [
    { es: 'A veces, los viernes por la noche.', en: 'Sometimes, on Friday nights.', r: [{ w: 'irene', es: 'La comida rápida, poco: una vez a la semana, o menos.', en: 'Fast food, not much: once a week, or less.' }] },
    { es: 'Nunca. ¡Prefiero cocinar en casa!', en: 'Never. I prefer cooking at home!', r: [{ w: 'irene', es: '¡Muy bien! La comida rápida, poco: una vez a la semana, o menos.', en: 'Very good! Fast food, not much: once a week, or less.' }] },
  ] },
  { w: 'irene', es: 'Y la última: ¿qué desayunas normalmente? Di la verdad, ¿eh?', en: 'And the last one: what do you usually have for breakfast? Tell the truth, eh?', pic: '🥐', ch: [
    { es: 'Suelo desayunar café con leche y tostadas.', en: 'I usually have white coffee and toast for breakfast.', r: [{ w: 'irene', es: 'Como yo. ¡Pero sin demasiado azúcar!', en: 'Like me. But without too much sugar!' }] },
    { es: 'Normalmente desayuno té y galletas.', en: 'I normally have tea and biscuits for breakfast.', r: [{ w: 'irene', es: 'El té está bien. ¡Pero sin demasiado azúcar!', en: 'Tea is fine. But without too much sugar!' }] },
  ] },
  { w: 'irene', es: 'El resultado: «Comes bastante sano. Pero bebes demasiado café». ¡Ja, ja! ¡Es verdad!', en: 'The result: "You eat quite healthily. But you drink too much coffee." Ha ha! It\'s true!', pic: '☕☕☕☕' },
  { w: 'h', es: 'Y tú, Irene, ¿comes sano?', en: 'And you, Irene, do you eat healthily?' },
  { w: 'irene', es: 'Más o menos. Me encantan los lácteos: la leche, el queso, el yogur... ¡y el chocolate! No es una dieta muy sana. Ja, ja.', en: 'More or less. I love dairy: milk, cheese, yoghurt... and chocolate! It isn\'t a very healthy diet. Ha ha.', pic: '🧀🍫' },
  { w: 'irene', es: 'Bueno, antes de salir, las tareas del sábado. ¡Haz la cama, por favor!', en: 'Right, before we go out, the Saturday chores. Make your bed, please!', pic: '🛏️' },
  { w: 'h', es: 'Vale. Hago la cama, ordeno la habitación y paso la aspiradora. ¿Y tú?', en: 'OK. I\'ll make the bed, tidy the room and do the vacuuming. And you?', pic: '🧹' },
  { w: 'irene', es: 'Los sábados limpiamos la casa: yo limpio el baño y la cocina. Mañana pongo la lavadora y tiendo la ropa. ¿Y planchar? ¡Yo nunca plancho! Ja, ja.', en: 'On Saturdays we clean the house: I\'ll clean the bathroom and the kitchen. Tomorrow I\'ll put the washing machine on and hang out the washing. And ironing? I never iron! Ha ha.', pic: '🧺' },
  { w: 'irene', es: 'Y el miércoles, tú barres y friegas el suelo, como siempre. Y esta noche, tira la basura tú, ¿vale?', en: 'And on Wednesday, you sweep and mop the floor, as always. And tonight, you take the rubbish out, OK?', pic: '🗑️' },
  { stage: ['flat', ['amparo', 'irene', 'h', 'z'], 'La cocina'] },
  { w: 'n', es: 'Alguien llama a la puerta. ¡Es Amparo! Toby está con ella.', en: 'Someone knocks at the door. It\'s Amparo! Toby is with her.', pic: '🚪🐕' },
  { w: 'irene', es: '¡Un momento, Amparo! ¡Todavía me estoy vistiendo!', en: 'Just a moment, Amparo! I\'m still getting dressed!', pic: '👕' },
  { w: 'amparo', es: '¡Buenos días, chicos! ¿Qué estáis haciendo? ¡Coged las bolsas y venid! Vamos al Mercado de San Fernando.', en: 'Good morning, you two! What are you doing? Grab the bags and come! We\'re going to the San Fernando Market.', pic: '🛍️' },
  { w: 'amparo', es: 'Manolo está mejor, pero todavía le duelen las piernas. Hoy se queda en casa, en la terraza, con su telescopio.', en: 'Manolo is better, but his legs still hurt. Today he\'s staying at home, on the terrace, with his telescope.', pic: '🔭' },
  { w: 'irene', es: '¿Con su telescopio?', en: 'With his telescope?' },
  { w: 'amparo', es: 'Sí. Hoy no se afeita, no se viste... ¡Está en pijama todo el día! Te cuento una cosa: ¡sueña con churros todas las noches! Ja, ja.', en: 'Yes. Today he isn\'t shaving or getting dressed... He\'s in his pyjamas all day! Let me tell you something: he dreams about churros every night! Ha ha.', pic: '🛌🥨' },
  { w: 'irene', es: 'Yo traigo las bolsas. ¿Recuerdas la lista, {name}? ¡Salgo ya!', en: 'I\'ll bring the bags. Do you remember the list, {name}? I\'m leaving now!', pic: '🛍️' },
  { w: 'amparo', es: 'Y Toby no se baña nunca: ¡huele a perro! Toby, ¡sal de la cocina!', en: 'And Toby never has a bath: he smells like a dog! Toby, get out of the kitchen!', pic: '🐕' },
  { w: 'amparo', es: 'Sí, ¡siempre está mirando por el telescopio! Mira la calle todo el día. ¡Qué pesado!', en: 'Yes, he\'s always looking through his telescope! He watches the street all day. What a pain!' },
  { w: 'amparo', es: 'Y Rocío dice: hay que comprar fruta, verdura, legumbres... y el pescado de Pepe. ¡El mejor pescado de Madrid!', en: 'And Rocío says: we have to buy fruit, vegetables, pulses... and fish from Pepe. The best fish in Madrid!', pic: '🐟' },
  { w: 'n', es: 'Zeta oye la palabra «pescado». Abre los ojos... ¡y corre hacia la puerta!', en: 'Zeta hears the word "fish". She opens her eyes... and runs towards the door!', pic: '🐈💨' },
  { w: 'h', es: '¡Zeta! ¡Ven aquí! ¡Vuelve!', en: 'Zeta! Come here! Come back!' },
  { w: 'toby', es: '¡Guau! ¡Guau, guau!', en: 'Woof! Woof, woof!', pic: '🐕' },
  { w: 'irene', es: '¿Qué es ese ruido? ¡Estoy oyendo a Toby!', en: 'What\'s that noise? I can hear Toby!', pic: '🐕' },
  { w: 'amparo', es: '¡Toby, sé bueno! ¡No ladres!', en: 'Toby, be good! Don\'t bark!' },
  { w: 'n', es: 'Zeta baja la escalera corriendo y sale a la calle.', en: 'Zeta runs down the stairs and goes out into the street.', pic: '🐈🏃' },
  { w: 'irene', es: '¡Esa gata! Siempre está siguiendo el olor del pescado. Ja, ja.', en: 'That cat! She\'s always following the smell of fish. Ha ha.' },
  { w: 'amparo', es: 'No pasa nada. Seguro que va al mercado, como nosotros. ¡Venga, vamos!', en: 'Don\'t worry. I\'m sure she\'s going to the market, like us. Come on, let\'s go!' },
];

// ---------------- Episode 2 · Al mercado (platform: Lavapiés on Saturday morning) ----------------
SCRIPTS.w6omar = [
  { w: 'omar', es: '¡Hola, {name}! Hoy termino tarde. Trabajo toda la noche... ¡y me estoy durmiendo! Ja, ja.', en: 'Hi, {name}! I\'m finishing late today. I work all night... and I\'m falling asleep! Ha ha.', pic: '🥖😴' },
  { w: 'omar', es: '¿Una barra de pan? Toma, es la última. ¡Buen fin de semana!', en: 'A loaf of bread? Here you go, it\'s the last one. Have a good weekend!' },
];
SCRIPTS.w6raul = [
  { w: 'raul', es: '¡Ey, {name}! Estoy llevando una pizza a las diez de la mañana. ¡Qué desayuno! Ja, ja.', en: 'Hey, {name}! I\'m delivering a pizza at ten in the morning. What a breakfast! Ha ha.', pic: '🚴🍕' },
];
SCRIPTS.w6hugo = [
  { w: 'hugo', es: '¡Hola! Ya tengo voz otra vez. Estoy cantando para la gente del mercado. ¡Escucha!', en: 'Hi! I\'ve got my voice back. I\'m singing for the people at the market. Listen!', pic: '🎸🎶' },
];
SCRIPTS.w6leo = [
  { w: 'leo', es: '¡Hola! Estoy montando en bicicleta. Papá está comprando fruta. ¡Y yo quiero plátanos!', en: 'Hi! I\'m riding my bike. Dad is buying fruit. And I want bananas!', pic: '🚲🍌' },
];
SCRIPTS.w6sergio = [
  { w: 'sergio', es: '¡Hola, {name}! ¿Qué tal? Estoy friendo churros. Huelen muy bien, ¿verdad?', en: 'Hi, {name}! How are things? I\'m frying churros. They smell really good, don\'t they?', pic: '☕🍫' },
  { w: 'sergio', es: '¿Un chocolate con churros?', en: 'A hot chocolate with churros?', ch: [
    { es: 'No, gracias. Hoy como sano: ¡fruta y verdura!', en: 'No, thanks. Today I\'m eating healthily: fruit and vegetables!', r: [{ w: 'sergio', es: 'Ja, ja. ¡Todo Lavapiés está a dieta! Manolo tampoco viene hoy.', en: 'Ha ha. The whole of Lavapiés is on a diet! Manolo isn\'t coming today either.' }] },
    { es: 'Hoy no, gracias. Voy al mercado.', en: 'Not today, thanks. I\'m going to the market.', r: [{ w: 'sergio', es: 'Ja, ja. ¡Todo Lavapiés va al mercado! Manolo tampoco viene hoy.', en: 'Ha ha. The whole of Lavapiés is going to the market! Manolo isn\'t coming today either.' }] },
  ] },
  { w: 'sergio', es: '¿Buscas a Zeta? Sí, la gata gris está pasando por aquí. Está siguiendo el olor del pescado.', en: 'Are you looking for Zeta? Yes, the grey cat is passing by here. She\'s following the smell of fish.', pic: '🐈👃🐟' },
  { w: 'sergio', es: 'Ve al final de la calle: el mercado está a la derecha. ¡Corre!', en: 'Go to the end of the street: the market is on the right. Run!', pic: '➡️🧺' },
];
LEVELS.w6calle = {
  title: 'Al mercado', time: 'day', width: 186, exit: 178, exitLabel: '🧺 Mercado de San Fernando', exitNeeds: 'w6sergio',
  exitMsg: '¿Y Zeta? Habla con Sergio, en la churrería.',
  intro: [{ w: 'n', es: 'Lavapiés, sábado por la mañana. Son las diez. Hay mucha gente en la calle.', en: 'Lavapiés, Saturday morning. It\'s ten o\'clock. There are lots of people in the street.' },
    { w: 'n', es: 'El Mercado de San Fernando está al final de esta calle, en la calle de Embajadores.', en: 'The San Fernando Market is at the end of this street, on the Calle de Embajadores.' },
    { w: 'n', es: '¡Cuidado! En las fruterías se están cayendo las naranjas. ¡Salta!', en: 'Careful! At the greengrocer\'s the oranges are falling. Jump!' }],
  signs: [[4, '☀️ Sábado · 10:00'], [28, '🕙 Son las diez y cinco.'], [56, '🕙 Son las diez y diez.'], [96, '🕙 Son las diez y cuarto.'], [140, '🕥 Son las diez y veinticinco.'], [12, '🍞 Barra de pan: 0,90 €'], [22, '🚇 Metro Lavapiés: coge el metro aquí'], [34, '🍊 ¡Cuidado! Se están cayendo las naranjas.'],
    [46, '🥬 Alimentos frescos de temporada'], [68, '🚧 Obras: estamos construyendo una plaza nueva. Perdonen las molestias.'],
    [80, '🍊 Mandarinas de temporada: 2 € el kilo'], [92, '🍌 Plátanos: 1,80 € el kilo'], [104, '🛍️ Centro comercial: 3 paradas de metro'], [116, '🕥 Son las diez y veinte.'], [170, '🕥 Son las diez y media.'],
    [130, '🐟 Pescadería Pepe: pescado fresco y marisco, en el mercado'], [150, '🧺 Mercado de San Fernando: de lunes a sábado'], [174, '🧺 Mercado ➜']],
  buildings: [[8, 8, 6, 'PANADERÍA', '#f9e79f'], [28, 8, 6, 'FRUTERÍA', '#fdebd0'], [52, 8, 6, 'CAFETERÍA', '#e8daef'], [74, 10, 6, 'FRUTERÍA', '#d5f5e3'],
    [98, 8, 6, 'SUPERMERCADO', '#d6eaf8'], [134, 8, 6, 'CHURRERÍA', '#fdebd0'], [158, 14, 7, 'MERCADO DE SAN FERNANDO', '#f6e7c8']],
  fruit: [36, 70, 110],
  npcs: [[14, 'omar', 'w6omar'], [26, 'raul', 'w6raul'], [44, 'vecino', 'w6amb0'], [62, 'leo', 'w6leo'], [88, 'vecina', 'w6amb1'],
    [110, 'paseante', 'w6amb2'], [140, 'sergio', 'w6sergio'], [152, 'hugo', 'w6hugo'], [164, 'paseante2', 'w6amb3']],
  q: [[18, 10, 'la fruta'], [19, 10, 'coin'], [48, 10, 'la verdura'], [49, 10, 'coin'], [70, 9, 'los alimentos frescos'], [71, 9, 'coin'],
    [100, 10, 'de temporada'], [101, 10, 'coin'], [144, 10, 'el mercado'], [145, 10, 'coin']],
  plats: [[84, 11, 3, 'p'], [88, 8, 3, 'p'], [92, 5, 8, 'p'], [146, 11, 4, 'p']],
  steps: [[124, 3]],
  stickers: [[6, 12, 'la mandarina'], [30, 12, 'el plátano'], [58, 12, 'el euro'], [93, 3, 'la manzana'], [96, 3, 'el tomate'], [114, 12, 'la patata'], [156, 12, 'el mercado']],
  coins: [[38, 12, 3], [94, 4, 3], [112, 11, 3], [168, 12, 3]],
  gaps: [[24, 2], [76, 2], [118, 2], [128, 2]],
  enemies: [40, 64, 96, 132, 166],
  zeta: [36, 106, 170],
};

// ---------------- Episode 3 · En el mercado (the Mercado de San Fernando, 10:30) ----------------
// El puesto (Puesto kit): help Dani at the fruit stall, then pay for your own fruit and veg with coins
const W6_FRUTA = [
  { id: 'tomates', pic: '🍅', label: 'los tomates', price: '2,20 € / kg' }, { id: 'patatas', pic: '🥔', label: 'las patatas', price: '1,20 € / kg' },
  { id: 'cebollas', pic: '🧅', label: 'las cebollas', price: '1,60 € / kg' }, { id: 'lechuga', pic: '🥬', label: 'la lechuga', price: '1 €' },
  { id: 'manzanas', pic: '🍎', label: 'las manzanas', price: '2 € / kg' }, { id: 'mandarinas', pic: '🍊', label: 'las mandarinas', price: '2 € / kg' },
  { id: 'platanos', pic: '🍌', label: 'los plátanos', price: '1,80 € / kg' }, { id: 'uvas', pic: '🍇', label: 'las uvas', price: '3 € / kg' },
];
const W6_PUESTO = {
  who: 'dani', face: '🍅', bg: 'mercado', board: '🍅 FRUTERÍA DANI', items: W6_FRUTA, charge: true,
  intro: '¡Hay mucha gente hoy! {name}, ¿me ayudas? Escucha a los clientes y toca la fruta o la verdura.', introEn: 'There are loads of people today! {name}, will you help me? Listen to the customers and tap the fruit or vegetables.',
  wrong: 'No, eso no.', wrongEn: 'No, not that.', over: '¡Uy! Es demasiado.', overEn: 'Oops! That\'s too much.',
  rounds: [
    { who: 'dolores', say: 'Buenos días. ¿Me pone medio kilo de uvas, por favor?', en: 'Good morning. Could I have half a kilo of grapes, please? (formal)', target: 'uvas',
      yes: 'Aquí tiene, Dolores: medio kilo de uvas.', yesEn: 'Here you are, Dolores: half a kilo of grapes. (formal)' },
    { who: 'leo', say: '¡Hola! Mi padre quiere un kilo de plátanos. ¡Me encantan los plátanos!', en: 'Hi! My dad wants a kilo of bananas. I love bananas!', target: 'platanos',
      yes: '¡Aquí tienes, Leo! ¿Algo más?', yesEn: 'Here you are, Leo! Anything else?' },
    { who: 'giulia', say: 'Perdone, ¿cuánto cuestan las mandarinas?', en: 'Excuse me, how much are the tangerines? (formal)', target: 'mandarinas',
      yes: 'Dos euros el kilo, señora. Son de temporada: ¡muy dulces!', yesEn: 'Two euros a kilo, madam. They\'re in season: very sweet!' },
    { say: 'Y ahora tú, {name}: un kilo de patatas y dos lechugas. Son tres euros con veinte.', en: 'And now you, {name}: a kilo of potatoes and two lettuces. That\'s three euros twenty.', pay: 320,
      yes: '¡Justo! Gracias. Aquí tienes tus patatas.', yesEn: 'Exactly right! Thanks. Here are your potatoes.' },
    { say: 'Y medio kilo de tomates: un euro con diez.', en: 'And half a kilo of tomatoes: one euro ten.', pay: 110,
      yes: '¡Perfecto! ¡Qué bien pagas! Ja, ja.', yesEn: 'Perfect! You pay so well! Ha ha.' },
  ],
  end: '¡Gracias por tu ayuda, {name}! Toma: una mandarina para ti. ¡Es gratis!', endEn: 'Thanks for your help, {name}! Here you go: a tangerine for you. It\'s free!',
};
// Charo's stall: pay only
const W6_CHARO_PAGO = {
  who: 'charo', face: '🥚', bg: 'mercado', board: '🥚🧀 CHARO · HUEVOS Y QUESOS', items: [], charge: true,
  over: '¡Uy! Es demasiado.', overEn: 'Oops! That\'s too much.', wrong: 'No, eso no.', wrongEn: 'No, not that.',
  rounds: [{ say: 'Son once euros con cincuenta, por favor.', en: 'That\'s eleven euros fifty, please.', pay: 1150, yes: '¡Gracias! Aquí tienes tu compra. ¡Que aproveche!', yesEn: 'Thanks! Here\'s your shopping. Enjoy!' }],
};
// ¿Uno o muchos? (Escena): la manzana roja → one; las manzanas rojas → many
const W6_CAJAS_M = [{ id: 'r1', pic: '🍎', x: 14, y: 50 }, { id: 'r3', pic: '🍎🍎🍎', x: 38, y: 50 }, { id: 'g1', pic: '🍏', x: 62, y: 50 }, { id: 'g3', pic: '🍏🍏🍏', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2.4 }));
const W6_CAJAS_T = [{ id: 'b1', pic: '🍅', x: 14, y: 50, size: 3.2 }, { id: 'b3', pic: '🍅🍅🍅', x: 38, y: 50, size: 3.2 }, { id: 's1', pic: '🍅', x: 62, y: 50, size: 1.3 }, { id: 's3', pic: '🍅🍅🍅', x: 86, y: 50, size: 1.3 }];
const W6_CAJAS_C = [{ id: 'c1', pic: '🧅', x: 14, y: 50 }, { id: 'c3', pic: '🧅🧅🧅', x: 38, y: 50 }, { id: 'p1', pic: '🥔', x: 62, y: 50 }, { id: 'p3', pic: '🥔🥔🥔', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2.4 }));
const W6_UNO = {
  who: 'dani', bg: 'mercado', scene: 'mercado', face: '📦',
  intro: 'Ahora, ¿uno o muchos? Escucha bien: «la manzana» es una; «las manzanas» son muchas.', introEn: 'Now, one or many? Listen carefully: "la manzana" is one; "las manzanas" are many.',
  wrong: 'No, mira bien. Escucha otra vez.', wrongEn: 'No, look carefully. Listen again.',
  rounds: [
    { say: 'Quiero la manzana roja, para Martina.', en: 'I want the red apple, for Martina.', target: 'r1', yes: 'Sí: la manzana roja. Una manzana.', yesEn: 'Yes: the red apple. One apple.', things: W6_CAJAS_M },
    { say: 'Ahora, las manzanas verdes, para la tarta de Amparo.', en: 'Now, the green apples, for Amparo\'s cake.', target: 'g3', yes: 'Eso es: las manzanas verdes. ¡Muchas!', yesEn: 'That\'s it: the green apples. Lots!', things: W6_CAJAS_M },
    { say: 'Dame el tomate pequeño, por favor.', en: 'Give me the small tomato, please.', target: 's1', yes: '¡Muy bien! El tomate pequeño.', yesEn: 'Very good! The small tomato.', things: W6_CAJAS_T },
    { say: 'Un señor quiere los tomates grandes.', en: 'A man wants the big tomatoes.', target: 'b3', yes: 'Sí: los tomates grandes.', yesEn: 'Yes: the big tomatoes.', things: W6_CAJAS_T },
    { say: 'Y para la tortilla, las cebollas.', en: 'And for the tortilla, the onions.', target: 'c3', yes: '¡Perfecto! Las cebollas: una, dos, tres.', yesEn: 'Perfect! The onions: one, two, three.', things: W6_CAJAS_C },
    { say: 'Y la última: la patata. ¡Solo una!', en: 'And the last one: the potato. Just one!', target: 'p1', yes: 'Eso es: una patata. ¡Muy bien!', yesEn: 'That\'s it: one potato. Very good!', things: W6_CAJAS_C },
  ],
  end: 'Una manzana, dos manzanas. Un tomate, tres tomates. ¡Eres un genio!', endEn: 'One apple, two apples. One tomato, three tomatoes. You\'re a genius!',
};
// Los mercados de Madrid (Escena with door signs): at that time, which market is open? (the game's own timetable)
const W6_MERCADOS_T = [
  { id: 'sf', pic: '🧺', sign: ['SAN FERNANDO', 'de lunes a sábado', 'de 9 a 15 h y de 17 a 21 h'], x: 14, y: 50 },
  { id: 'am', pic: '🧺', sign: ['ANTÓN MARTÍN', 'de lunes a sábado', 'de 9 a 15 h'], x: 38, y: 50 },
  { id: 'lp', pic: '🧺', sign: ['LA PAZ', 'de lunes a viernes', 'de 9 a 20 h'], x: 62, y: 50 },
  { id: 'mv', pic: '🧺', sign: ['MARAVILLAS', 'de lunes a sábado', 'de 8 a 14 h'], x: 86, y: 50 },
];
const W6_MERCADOS = {
  who: 'ana', bg: 'mercado', scene: 'mercado', face: '🕘',
  intro: 'Mira el horario de los mercados de Madrid, en la puerta. Escucha y toca el mercado abierto.', introEn: 'Look at the opening hours of the Madrid markets, on the door. Listen and tap the market that is open.',
  wrong: 'No, ese está cerrado. Lee el horario otra vez.', wrongEn: 'No, that one is closed. Read the opening hours again.',
  rounds: [
    { say: 'Es sábado, a las siete de la tarde. ¿Qué mercado está abierto?', en: 'It\'s Saturday, seven in the evening. Which market is open?', target: 'sf',
      yes: '¡Sí! San Fernando abre los sábados hasta las nueve de la noche.', yesEn: 'Yes! San Fernando is open on Saturdays until nine at night.', things: W6_MERCADOS_T },
    { say: 'Es miércoles, a las ocho y media de la mañana. ¡Muy temprano! ¿Qué mercado está abierto?', en: 'It\'s Wednesday, half past eight in the morning. Very early! Which market is open?', target: 'mv',
      yes: 'Eso es: Maravillas abre a las ocho.', yesEn: 'That\'s it: Maravillas opens at eight.', things: W6_MERCADOS_T },
    { say: 'Es viernes, a las cuatro de la tarde. ¿Qué mercado está abierto?', en: 'It\'s Friday, four in the afternoon. Which market is open?', target: 'lp',
      yes: '¡Muy bien! La Paz abre de lunes a viernes, hasta las ocho. Y San Fernando cierra de tres a cinco: ¡es la hora de comer!', yesEn: 'Very good! La Paz is open Monday to Friday, until eight. And San Fernando closes from three to five: it\'s lunchtime!', things: W6_MERCADOS_T },
  ],
  end: '¡Muy bien! Y el domingo, todos cerrados. ¡El domingo, a descansar!', endEn: 'Very good! And on Sunday, they\'re all closed. Sunday is for resting!',
};
SCRIPTS.w6e3 = [
  { stage: ['mercado', ['amparo', 'irene', 'h'], '🧺 MERCADO DE SAN FERNANDO'] },
  { w: 'n', es: 'El Mercado de San Fernando. Hay muchos puestos: fruta, verdura, carne, pescado, huevos, queso...', en: 'The San Fernando Market. There are lots of stalls: fruit, vegetables, meat, fish, eggs, cheese...', pic: '🧺' },
  { w: 'amparo', es: 'Los alimentos frescos, siempre en el mercado. ¡No en el centro comercial!', en: 'Fresh food, always at the market. Not at the shopping centre!' },
  { w: 'irene', es: '¿Por qué, Amparo?', en: 'Why, Amparo?' },
  { w: 'amparo', es: 'Porque aquí todo es fresco y de temporada. Y los vendedores son mis amigos. ¡Ja, ja!', en: 'Because everything here is fresh and in season. And the sellers are my friends. Ha ha!' },
  { w: 'pepe', es: '¡Pasen, pasen! ¡Miren qué pescado! ¡Fresco, fresquísimo!', en: 'Come in, come in! Look at this fish! Fresh, really fresh! (to everyone)', pic: '🐟📢' },
  { stage: ['mercado', ['dani', 'amparo', 'h'], '🍅 FRUTERÍA DANI'] },
  { w: 'dani', es: '¡Buenos días, Amparo! ¿Qué le pongo?', en: 'Good morning, Amparo! What can I get you?' },
  { w: 'amparo', es: 'Buenos días, Dani. ¿Cuánto cuestan los tomates?', en: 'Good morning, Dani. How much are the tomatoes?', pic: '🍅' },
  { w: 'dani', es: 'A dos euros con veinte el kilo. Son de temporada. Pruebe uno, Amparo: ¡están buenísimos!', en: 'Two euros twenty a kilo. They\'re in season. Try one, Amparo: they\'re delicious! (formal)' },
  { w: 'amparo', es: 'Quiero un kilo de tomates y medio kilo de cebollas.', en: 'I\'d like a kilo of tomatoes and half a kilo of onions.', pic: '🍅🧅' },
  { w: 'dani', es: 'Muy bien. ¿Algo más?', en: 'Very good. Anything else?' },
  { w: 'amparo', es: 'Sí. ¿Cuánto vale la lechuga?', en: 'Yes. How much is the lettuce?', pic: '🥬' },
  { w: 'dani', es: 'Un euro. Y las manzanas, a dos euros el kilo.', en: 'One euro. And the apples, two euros a kilo.' },
  { w: 'amparo', es: 'Pues una lechuga y dos kilos de manzanas. Nada más, gracias. ¿Cuánto es todo?', en: 'Then a lettuce and two kilos of apples. Nothing else, thanks. How much is it all?', pic: '🥬🍎' },
  { w: 'dani', es: 'Son ocho euros justos. Aquí tiene.', en: 'That\'s eight euros exactly. Here you are. (formal)', pic: '💶' },
  { w: 'amparo', es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?', pic: '💳' },
  { w: 'dani', es: 'Claro que sí, Amparo.', en: 'Of course, Amparo.' },
  { w: 'dani', es: 'Y tú, {name}, ¿qué te pongo?', en: 'And you, {name}, what can I get you?' },
  { w: 'h', es: 'Buenos días. ¿Cuánto cuestan los tomates?', en: 'Good morning. How much are the tomatoes?', tu: 1 },
  { w: 'dani', es: 'Ja, ja. ¡A dos euros con veinte, como para Amparo!', en: 'Ha ha. Two euros twenty, same as for Amparo!' },
  { w: 'h', es: '¿Y cuánto vale la lechuga?', en: 'And how much is the lettuce?', tu: 1 },
  { w: 'dani', es: 'Un euro. ¿Y qué más?', en: 'One euro. And what else?' },
  { w: 'h', es: 'Quiero un kilo de patatas, dos lechugas y medio kilo de tomates.', en: 'I\'d like a kilo of potatoes, two lettuces and half a kilo of tomatoes.', tu: 1 },
  { w: 'dani', es: 'Vale... ¡Uy, espera! ¡Hay mucha gente! ¿Me ayudas un momento?', en: 'OK... Oops, wait! There are loads of people! Will you help me for a moment?' },
  { run: 'puesto6' },
  { stage: ['mercado', ['dani', 'h'], '🍅 FRUTERÍA DANI'] },
  { w: 'dani', es: 'Una pregunta, {name}: ¿sabes la diferencia entre uno y muchos? Ja, ja.', en: 'A question, {name}: do you know the difference between one and many? Ha ha.' },
  { run: 'uno6' },
  { w: 'amparo', es: '{name}, ve al puesto de Charo con Irene: tiene los mejores huevos del mercado. ¡Yo voy a la carnicería!', en: '{name}, go to Charo\'s stall with Irene: she has the best eggs in the market. I\'m going to the butcher\'s!' },
  { stage: ['mercado', ['charo', 'irene', 'h'], '🥚🧀 CHARO · HUEVOS Y QUESOS'] },
  { w: 'charo', es: '¡Hola, Irene! Y hola: me llamo Charo. ¿Y tú?', en: 'Hi, Irene! And hello: my name\'s Charo. And you?' },
  { w: 'h', es: 'Me llamo {name}. ¡Encantad{o|a}!', en: 'My name is {name}. Pleased to meet you!' },
  { w: 'charo', es: '¡Encantada! ¿Qué te pongo?', en: 'Pleased to meet you! What can I get you?' },
  { w: 'h', es: '¿Me pones una docena de huevos, por favor?', en: 'Could I have a dozen eggs, please?', tu: 1 },
  { w: 'charo', es: 'Claro. Aquí tienes: una docena de huevos. ¿Algo más?', en: 'Of course. Here you are: a dozen eggs. Anything else?', pic: '🥚' },
  { w: 'charo', es: 'Estos días está viniendo mucha gente nueva al barrio. ¡Bienvenid{o|a}!', en: 'These days lots of new people are coming to the neighbourhood. Welcome!' },
  { w: 'h', es: 'Sí: doscientos cincuenta gramos de jamón y un trozo de queso.', en: 'Yes: two hundred and fifty grams of ham and a piece of cheese.', pic: '🍖🧀' },
  { w: 'charo', es: 'Muy bien. Prueba este queso: ¡es de La Mancha! ¿Algo más? ¿Unos frutos secos? Son muy sanos.', en: 'Very good. Try this cheese: it\'s from La Mancha! Anything else? Some nuts? They\'re very healthy.', pic: '🧀🥜' },
  { w: 'h', es: 'No, nada más, gracias. ¿Cuánto es todo?', en: 'No, nothing else, thanks. How much is it all?', tu: 1 },
  { w: 'h', es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?', tu: 1 },
  { w: 'charo', es: 'Hoy la máquina no funciona. ¡Lo siento! Puedes pagar con tarjeta el lunes... o hoy en efectivo. Ja, ja.', en: 'The card machine isn\'t working today. Sorry! You can pay by card on Monday... or in cash today. Ha ha.', pic: '💳❌' },
  { run: 'pago6' },
  { stage: ['mercado', ['jorge', 'kate', 'tom'], '📺 UN SÁBADO EN EL MERCADO'] },
  { w: 'n', es: 'En el pasillo del mercado hay una cámara de televisión. ¡Es Jorge, con su programa!', en: 'In the market aisle there\'s a TV camera. It\'s Jorge, with his programme!', pic: '🎥' },
  { w: 'jorge', es: '¡Hola! Estamos en el Mercado de San Fernando, en Lavapiés. Hoy, «Un sábado en el mercado».', en: 'Hello! We\'re at the San Fernando Market, in Lavapiés. Today, "A Saturday at the market".' },
  { w: 'jorge', es: 'Hola, chicos. ¿Qué estáis haciendo aquí?', en: 'Hi, you two. What are you doing here?' },
  { w: 'kate', es: 'Estamos comprando fruta y verdura para toda la semana.', en: 'We\'re buying fruit and vegetables for the whole week.', pic: '🍎🥦' },
  { w: 'jorge', es: '¿Y qué estáis buscando ahora?', en: 'And what are you looking for now?' },
  { w: 'tom', es: 'Estamos buscando queso y huevos. Venimos todos los sábados.', en: 'We\'re looking for cheese and eggs. We come every Saturday.' },
  { w: 'jorge', es: '¿Cocináis mucho en casa?', en: 'Do you (both) cook a lot at home?' },
  { w: 'kate', es: 'Sí, cocinamos casi todos los días. Tom suele cocinar: ¡cocina muy bien! ¡Yo friego los platos! Ja, ja.', en: 'Yes, we cook almost every day. Tom usually cooks: he cooks really well! I do the washing-up! Ha ha.' },
  { w: 'jorge', es: '¿Y qué hacéis en vuestro tiempo libre?', en: 'And what do you do in your free time?' },
  { w: 'tom', es: 'Quedamos con amigos y tomamos algo en un bar. O vemos la televisión en casa.', en: 'We meet up with friends and have a drink in a bar. Or we watch TV at home.', pic: '🍻📺' },
  { w: 'jorge', es: '¡Como todos! ¿Y vuestros gatos? ¿Qué están haciendo ahora?', en: 'Like everyone! And your cats? What are they doing now?' },
  { w: 'kate', es: 'Ahora mismo están durmiendo en el sofá. ¡Duermen todo el día! Ja, ja.', en: 'Right now they\'re sleeping on the sofa. They sleep all day! Ha ha.', pic: '🐈🐈💤' },
  { w: 'jorge', es: '¿Y vosotros? ¿Vivís cerca del mercado? ¿Cómo venís?', en: 'And you two? Do you live near the market? How do you get here?' },
  { w: 'kate', es: 'Vivimos en un piso pequeño en el centro. Venimos a pie: ¡está a diez minutos! Casi siempre compramos aquí.', en: 'We live in a small flat in the centre. We come on foot: it\'s ten minutes away! We almost always shop here.', pic: '🚶🚶' },
  { w: 'jorge', es: '¿Y de dónde sois? ¿Qué lenguas habláis en casa?', en: 'And where are you from? What languages do you speak at home?' },
  { w: 'tom', es: 'Somos canadienses, de Toronto. En casa hablamos inglés, y en el trabajo, español.', en: 'We\'re Canadian, from Toronto. At home we speak English, and at work, Spanish.', pic: '🇨🇦' },
  { w: 'kate', es: 'Durante la semana trabajamos mucho. Tom es bastante tranquilo y muy trabajador.', en: 'During the week we work a lot. Tom is quite calm and very hard-working.' },
  { w: 'jorge', es: '¿Coméis siempre en casa los sábados? ¿Qué os gusta comer?', en: 'Do you always eat at home on Saturdays? What do you like eating?' },
  { w: 'kate', es: '¡Nos encanta el pescado! A Tom le gusta mucho la carne, pero a mí no me gusta nada.', en: 'We love fish! Tom really likes meat, but I don\'t like it at all.', pic: '🐟🥩' },
  { w: 'jorge', es: 'Pues a mí me encanta el marisco. ¿Y a vosotros? ¿Os encanta también?', en: 'Well, I love seafood. And you two? Do you love it too?', pic: '🦐' },
  { w: 'tom', es: '¡A mí también!', en: 'Me too!' },
  { w: 'kate', es: 'A mí no. Prefiero la fruta: hoy compro unas manzanas y unas peras. Y no me gustan las ostras.', en: 'Not me. I prefer fruit: today I\'m buying some apples and some pears. And I don\'t like oysters.' },
  { w: 'jorge', es: 'A mí tampoco. ¡Puaj!', en: 'Me neither. Yuck!' },
  { w: 'tom', es: '¡A mí sí! Ja, ja. Kate prefiere la fruta y yo prefiero el marisco.', en: 'I do! Ha ha. Kate prefers fruit and I prefer seafood.' },
  { w: 'jorge', es: '¿Y qué preferís: el mercado o el supermercado?', en: 'And what do you prefer: the market or the supermarket?' },
  { w: 'kate', es: '¡El mercado! Mientras compramos, hablamos con los vendedores. Aprendemos mucho español.', en: 'The market! While we shop, we talk to the sellers. We learn a lot of Spanish.' },
  { w: 'jorge', es: 'Una pregunta personal: ¿os ducháis, os vestís y os ponéis guapos para venir al mercado? Ja, ja.', en: 'A personal question: do you shower, get dressed and dress up to come to the market? Ha ha.' },
  { w: 'kate', es: 'Ja, ja. Los sábados nos levantamos a las nueve, nos duchamos y nos vestimos.', en: 'Ha ha. On Saturdays we get up at nine, have a shower and get dressed.' },
  { w: 'kate', es: 'Nos ponemos ropa cómoda. Tom se ducha y se pone la ropa en cinco minutos...', en: 'We put on comfy clothes. Tom showers and gets dressed in five minutes...' },
  { w: 'tom', es: '¡Y Kate, en media hora! Y los domingos nunca nos levantamos antes de las diez.', en: 'And Kate, in half an hour! And on Sundays we never get up before ten.' },
  { w: 'jorge', es: '¿Hacéis deporte? ¿Soléis jugar al fútbol? ¿Jugáis al tenis?', en: 'Do you do any sport? Do you usually play football? Do you play tennis?' },
  { w: 'tom', es: 'Kate juega al tenis a menudo. Yo no hago deporte: ¡no tengo tiempo!', en: 'Kate often plays tennis. I don\'t do any sport: I haven\'t got time!', pic: '🎾' },
  { w: 'tom', es: 'Bueno, después de trabajar, jugamos con los gatos. Ja, ja.', en: 'Well, after work, we play with the cats. Ha ha.', pic: '🐈' },
  { w: 'jorge', es: '¿Y adónde vais los domingos?', en: 'And where do you go on Sundays?' },
  { w: 'kate', es: 'Los domingos solemos salir de Madrid: vamos a la sierra en tren. ¡Nos encanta la montaña!', en: 'On Sundays we usually leave Madrid: we go to the mountains by train. We love the mountains!', pic: '🚆⛰️' },
  { w: 'kate', es: 'Y estos días están viniendo muchos turistas al mercado. ¡Hay mucha gente!', en: 'And these days lots of tourists are coming to the market. There are loads of people!', pic: '📸' },
  { w: 'jorge', es: '¿Y qué pedís en el bar, después de la montaña?', en: 'And what do you order in the bar, after the mountains?' },
  { w: 'kate', es: 'Pedimos churros con chocolate. ¡Y Tom pide siempre un café solo!', en: 'We order churros with chocolate. And Tom always orders a black coffee!', pic: '🥨☕' },
  { w: 'jorge', es: 'Y vuestros amigos de Canadá, ¿qué dicen? ¿Y qué decís vosotros de Madrid?', en: 'And your friends in Canada, what do they say? And what do you say about Madrid?' },
  { w: 'tom', es: 'Decimos que Madrid es fantástica. ¡Y nuestros amigos quieren venir! Vienen en mayo.', en: 'We say Madrid is fantastic. And our friends want to come! They\'re coming in May.' },
  { w: 'jorge', es: '¿Y queréis vivir aquí muchos años?', en: 'And do you want to live here for many years?' },
  { w: 'kate', es: 'Sí, queremos vivir en Madrid. ¡Somos muy optimistas! Ja, ja.', en: 'Yes, we want to live in Madrid. We\'re very optimistic! Ha ha.' },
  { w: 'jorge', es: '¡Muchas gracias, chicos!', en: 'Thanks a lot, you two!' },
  { w: 'kate', es: '¡De nada! ¡Hasta luego!', en: 'You\'re welcome! See you later!' },
  { stage: ['mercado', ['jorge', 'dolores'], '📺 UN SÁBADO EN EL MERCADO'] },
  { w: 'jorge', es: 'Y usted, señora, ¿qué está comprando?', en: 'And you, madam, what are you buying? (formal)' },
  { w: 'dolores', es: 'Estoy pidiendo un kilo de mandarinas. Pero los vendedores están hablando y riéndose... ¡y yo espero y espero! Ja, ja.', en: 'I\'m ordering a kilo of tangerines. But the sellers are talking and laughing... and I wait and wait! Ha ha.', pic: '🍊' },
  { w: 'jorge', es: 'Ja, ja. ¿Y por qué se está riendo usted ahora?', en: 'Ha ha. And why are you laughing now? (formal)' },
  { w: 'dolores', es: '¡Porque estoy en la televisión con mi abrigo viejo! Ja, ja.', en: 'Because I\'m on television in my old coat! Ha ha.' },
  { stage: ['mercado', ['jorge', 'h'], '📺 UN SÁBADO EN EL MERCADO'] },
  { w: 'jorge', es: 'Y ahora, una persona nueva en el barrio. ¡Hola otra vez, {name}!', en: 'And now, someone new in the neighbourhood. Hello again, {name}!', pic: '🎤' },
  { w: 'jorge', es: 'Para la tele: ¿cómo te llamas? ¿Cuántos años tienes?', en: 'For the telly: what\'s your name? How old are you?' },
  { w: 'h', es: 'Me llamo {name}. Tengo {ageW} años.', en: 'My name is {name}. I\'m {age}.' },
  { w: 'jorge', es: '¿Y a qué te dedicas?', en: 'And what do you do?' },
  { w: 'h', es: 'Soy {job}.', en: 'I\'m a {jobEn}.' },
  { w: 'jorge', es: '¿Dónde vives? ¿Vienes mucho al mercado?', en: 'Where do you live? Do you come to the market a lot?' },
  { w: 'h', es: 'Vivo en la calle de las Flores, cerca de aquí. Vengo todos los sábados con mi vecina Amparo. Mi familia vive lejos de Madrid.', en: 'I live on calle de las Flores, near here. I come every Saturday with my neighbour Amparo. My family lives far from Madrid.' },
  { w: 'jorge', es: 'Yo tengo mujer y dos hijos, y vivimos al lado del Retiro. ¿Qué lenguas hablas tú?', en: 'I\'ve got a wife and two children, and we live next to the Retiro. What languages do you speak?' },
  { w: 'h', es: 'Hablo inglés y un poco de español. ¡Estoy aprendiendo!', en: 'I speak English and a bit of Spanish. I\'m learning!' },
  { w: 'jorge', es: '¡Hablas muy bien! ¿Te gusta el mercado? ¿Te encanta, como a mí?', en: 'You speak very well! Do you like the market? Do you love it, like me?' },
  { w: 'h', es: 'Sí, me encanta.', en: 'Yes, I love it.' },
  { w: 'jorge', es: '¿Y te gusta madrugar los sábados?', en: 'And do you like getting up early on Saturdays?' },
  { w: 'h', es: 'No mucho.', en: 'Not much.' },
  { w: 'jorge', es: '¿Juegas al fútbol? ¿Sueles hacer deporte?', en: 'Do you play football? Do you usually do sport?' },
  { w: 'h', es: 'No, no juego al fútbol. Pero me gusta mucho cocinar. Me encantan los churros, pero no me gusta nada hacer cola.', en: 'No, I don\'t play football. But I really like cooking. I love churros, but I don\'t like queuing at all.' },
  { w: 'jorge', es: 'Ja, ja. ¿Y qué prefieres hacer esta tarde?', en: 'Ha ha. And what do you prefer to do this afternoon?' },
  { w: 'h', es: 'Quiero ir al cine, pero prefiero ir mañana. ¡Hoy hay una merienda en la terraza de Amparo!', en: 'I want to go to the cinema, but I prefer to go tomorrow. Today there\'s an afternoon snack on Amparo\'s terrace!' },
  { w: 'jorge', es: '¡Gracias, {name}! ¡Hasta luego!', en: 'Thanks, {name}! See you later!' },
  { w: 'jorge', es: 'Ya lo ven: Tom y Kate viven en el centro, comen en casa y tienen dos gatos.', en: 'There you have it: Tom and Kate live in the centre, eat at home and have two cats. (to the viewers)' },
  { w: 'jorge', es: 'Juegan con ellos todos los días. Van a la sierra los domingos y piden churros con chocolate.', en: 'They play with them every day. They go to the mountains on Sundays and order churros with chocolate.' },
  { w: 'jorge', es: 'Los vecinos se duchan, se visten, se ponen un abrigo... ¡y vienen al mercado! Suelen venir a pie.', en: 'The neighbours have a shower, get dressed, put on a coat... and come to the market! They usually come on foot.' },
  { w: 'jorge', es: 'A los madrileños les gusta el mercado: les encanta hablar con los vendedores. ¡Y prefieren la fruta de temporada!', en: 'Madrid people like the market: they love talking to the sellers. And they prefer seasonal fruit!' },
  { w: 'jorge', es: 'Y a usted, en casa, ¿qué le gusta comprar? ¡Hasta el sábado que viene!', en: 'And you, at home, what do you like to buy? See you next Saturday! (to the viewers)' },
  { stage: ['mercado', ['sophie', 'luc', 'giulia', 'h'], '🧺 MERCADO DE SAN FERNANDO'] },
  { w: 'sophie', es: '¡{name}! ¡Hola! Mira: estos son mis padres. Están en Madrid desde esta mañana.', en: '{name}! Hi! Look: these are my parents. They\'ve been in Madrid since this morning.', pic: '👨🏼‍🦳👩🏽' },
  { w: 'h', es: '¡Encantad{o|a}! ¿Cómo se llaman ustedes?', en: 'Pleased to meet you! What are your names? (formal)' },
  { w: 'luc', es: 'Yo me llamo Luc, y ella es Giulia. Hablamos un poco de español.', en: 'My name is Luc, and she\'s Giulia. We speak a little Spanish.' },
  { w: 'giulia', es: 'Perdone, ¿cómo se dice «poisson» en español?', en: 'Excuse me, how do you say "poisson" in Spanish? (formal)', pic: '🐟❓' },
  { w: 'h', es: 'Se dice «pescado». ¡Pes-ca-do!', en: 'You say "pescado". Pes-ca-do!' },
  { w: 'giulia', es: 'Perdone, no entiendo. ¿Puede hablar más despacio, por favor?', en: 'Sorry, I don\'t understand. Can you speak more slowly, please? (formal)' },
  { w: 'h', es: 'Pes-ca-do. ¡Pescado!', en: 'Pes-ca-do. Fish!', rate: 0.75 },
  { w: 'h', es: 'Y si no entienden algo, yo les traduzco al inglés.', en: 'And if you don\'t understand something, I\'ll translate into English for you. (formal, to both)' },
  { w: 'sophie', es: 'Mis padres viven en Lyon, pero mi madre es italiana y mi padre es belga.', en: 'My parents live in Lyon, but my mother is Italian and my father is Belgian.' },
  { w: 'luc', es: 'Y usted, ¿de dónde es?', en: 'And you, where are you from? (formal)', pick: 'nat' },
  { w: 'giulia', es: '¿Y cómo se llama usted? ¿Cómo se apellida?', en: 'And what\'s your name? What\'s your surname? (formal)' },
  { w: 'h', es: 'Me llamo {name}. Me apellido {surname}.', en: 'My name is {name}. My surname is {surname}.' },
  { w: 'giulia', es: '¿Y a qué se dedica? ¿Dónde vive usted?', en: 'And what do you do? Where do you live? (formal)' },
  { w: 'h', es: 'Soy {job}. Vivo en Lavapiés, en el mismo barrio que Sophie.', en: 'I\'m a {jobEn}. I live in Lavapiés, in the same neighbourhood as Sophie.' },
  { w: 'luc', es: 'Yo soy profesor de historia. Trabajo en un instituto, en Lyon. Y Giulia es médica.', en: 'I\'m a history teacher. I work at a secondary school, in Lyon. And Giulia is a doctor.', pic: '👨🏼‍🏫' },
  { w: 'giulia', es: 'Conozco bien Madrid: vengo todos los años. Pero no sé hablar bien español. Sophie habla muy bien y siempre me corrige.', en: 'I know Madrid well: I come every year. But I can\'t speak Spanish well. Sophie speaks very well and always corrects me.' },
  { w: 'luc', es: '¡Qué bien! Madrid es una ciudad muy internacional. Ahora estoy leyendo una guía de la ciudad. ¡Y tengo un mapa!', en: 'How nice! Madrid is a very international city. I\'m reading a guidebook of the city now. And I\'ve got a map!', pic: '📖🗺️' },
  { w: 'luc', es: 'Mire: aquí pone «boquerones». ¿Qué significa «boquerones»? ¿Cómo se escribe?', en: 'Look: here it says "boquerones". What does "boquerones" mean? How do you spell it? (formal)' },
  { w: 'h', es: 'Son pescados pequeños. Se escribe así: be, o, cu, u, e, erre, o, ene, e, ese.', en: 'They\'re small fish. It\'s spelt like this: B, O, Q, U, E, R, O, N, E, S.', pic: '🐟' },
  { w: 'luc', es: 'Perdone, ¿puede repetir, por favor? ¿Con be o con uve?', en: 'Sorry, can you repeat, please? With a B or with a V? (formal)' },
  { w: 'h', es: 'Con be. En español, la be y la uve suenan igual. ¡Yo tampoco las oigo! Ja, ja.', en: 'With a B. In Spanish, B and V sound the same. I can\'t hear the difference either! Ha ha.' },
  { w: 'sophie', es: 'Y yo, estos días, estoy buscando piso. ¡Estoy viendo muchos pisos! Pero el precio, la fianza... ¡todo es muy caro!', en: 'And these days, I\'m looking for a flat. I\'m seeing lots of flats! But the price, the deposit... everything is very expensive!', pic: '🏠💸' },
  { w: 'n', es: 'Suena el móvil de Sophie. Es una agencia de pisos.', en: 'Sophie\'s phone rings. It\'s a letting agency.', pic: '📱🏠' },
  { w: 'sophie', es: '¡Hola! Sí, busco un piso de dos habitaciones cerca del metro. ¿Cuánto es el alquiler? ¿Los gastos están incluidos?', en: 'Hi! Yes, I\'m looking for a two-bedroom flat near the metro. How much is the rent? Are the bills included?' },
  { w: 'sophie', es: '¿Hay ascensor? ¿Está amueblado? ¿Puede ser el martes por la mañana? ¡Perfecto, gracias!', en: 'Is there a lift? Is it furnished? Could it be on Tuesday morning? Perfect, thanks!' },
  { w: 'sophie', es: '¡Qué bien! El piso está enfrente del mercado, encima de una panadería. Hay dos habitaciones.', en: 'Great! The flat is opposite the market, above a bakery. There are two bedrooms.', pic: '🏠🥖' },
  { w: 'sophie', es: 'En el salón hay un sofá, una mesa y una televisión. No es muy grande, pero es muy luminoso. ¡Y debajo de mi ventana hay una panadería!', en: 'In the living room there\'s a sofa, a table and a TV. It isn\'t very big, but it\'s very bright. And under my window there\'s a bakery!' },
  { w: 'giulia', es: '¿Una panadería? ¡Pues ya sabes dónde desayunar! Ja, ja. Oiga, ¿a qué hora cierra el mercado?', en: 'A bakery? Well, now you know where to have breakfast! Ha ha. Excuse me, what time does the market close?' },
  { w: 'h', es: 'Está abierto desde las nueve hasta las tres. Por la tarde, de cinco a nueve.', en: 'It\'s open from nine to three. In the afternoon, from five to nine.', pic: '🕘' },
  { w: 'sophie', es: 'Mis padres vuelan a Lyon el lunes. ¡Mamá, papá, mañana vamos al Retiro en metro! Y después, a pie.', en: 'My parents are flying to Lyon on Monday. Mum, Dad, tomorrow we\'re going to the Retiro by metro! And afterwards, on foot.' },
  { w: 'luc', es: 'En Bélgica, en el pueblo de mi padre, vamos a caballo. ¡En Madrid, en metro! Ja, ja.', en: 'In Belgium, in my father\'s village, we go on horseback. In Madrid, by metro! Ha ha.', pic: '🐴🚇' },
  { w: 'giulia', es: '{name}, ¿tiene correo electrónico? Le mando las fotos del mercado.', en: '{name}, have you got an email address? I\'ll send you the photos of the market. (formal)', pic: '📧' },
  { w: 'h', es: 'Sí, claro. Sophie lo tiene. ¡Gracias!', en: 'Yes, of course. Sophie has it. Thanks!' },
  { w: 'h', es: '¿Y ustedes? ¿Cómo viajan por Europa? ¿En avión?', en: 'And you? How do you travel around Europe? By plane? (formal, to both)' },
  { w: 'luc', es: 'Para venir a Madrid, en avión. Pero por Europa preferimos el tren: ¡nos gusta mucho! Y en verano, el barco.', en: 'To come to Madrid, by plane. But around Europe we prefer the train: we like it a lot! And in summer, the boat.', pic: '🚆⛴️' },
  { w: 'dani', es: 'Tomen, señores: dos mandarinas para ustedes. ¡Bienvenidos a Madrid!', en: 'Here you go, sir, madam: two tangerines for you. Welcome to Madrid!', pic: '🍊🍊' },
  { w: 'charo', es: '¡Y prueben este queso! ¡Es el mejor del mercado!', en: 'And try this cheese! It\'s the best in the market! (to both of you)', pic: '🧀' },
  { w: 'giulia', es: '¡Gracias! ¿Y cuánto valen esos quesos pequeños?', en: 'Thank you! And how much are those small cheeses?' },
  { w: 'charo', es: 'Cuatro euros cada uno. Pero hoy no pueden pagar con tarjeta: la máquina no funciona.', en: 'Four euros each. But today you can\'t pay by card: the machine isn\'t working. (formal, to both)' },
  { w: 'luc', es: 'Perfecto. Dos, por favor. ¿Cuánto es todo?', en: 'Perfect. Two, please. How much is it all?' },
  { w: 'charo', es: 'Ocho euros, señor. ¡Que aproveche!', en: 'Eight euros, sir. Enjoy!' },
  { stage: ['mercado', ['ana', 'h'], '🧺 MERCADO DE SAN FERNANDO'] },
  { w: 'ana', es: '¡{name}! Estoy haciendo fotos del mercado para Instagram. ¡Ponte aquí, delante de la fruta! Ahora, ¡di «patata»!', en: '{name}! I\'m taking photos of the market for Instagram. Stand here, in front of the fruit! Now, say "cheese"!', pic: '📸' },
  { w: 'h', es: '¡Patata! Ja, ja.', en: 'Cheese! Ha ha.' },
  { w: 'ana', es: 'Mira, el horario de los mercados de Madrid. ¡Muy útil para ti!', en: 'Look, the opening hours of the Madrid markets. Very useful for you!' },
  { run: 'mercados6' },
  { stage: ['mercado', ['toni', 'amparo', 'h'], '🥩 CARNICERÍA TONI'] },
  { w: 'toni', es: '¡Amparo! ¿Qué le pongo hoy?', en: 'Amparo! What can I get you today?' },
  { w: 'amparo', es: 'Un pollo entero, por favor. Para la comida de mañana.', en: 'A whole chicken, please. For tomorrow\'s lunch.', pic: '🍗' },
  { w: 'toni', es: 'Aquí tiene. ¿Y carne para Manolo?', en: 'Here you are. And meat for Manolo? (formal)', pic: '🥩' },
  { w: 'amparo', es: 'No, no: Manolo está a dieta. Más pescado y menos carne. ¡Rocío lo dice!', en: 'No, no: Manolo is on a diet. More fish and less meat. Rocío says so!' },
  { stage: ['mercado', ['pepe', 'amparo', 'h'], '🐟 PESCADERÍA PEPE'] },
  { w: 'pepe', es: '¡Amparo, guapa! ¿Qué le pongo?', en: 'Amparo, love! What can I get you?' },
  { w: 'amparo', es: '¿Cuánto cuesta la merluza?', en: 'How much is the hake?', pic: '🐟' },
  { w: 'pepe', es: 'Doce euros el kilo. Está fresquísima. Y el marisco, para Navidad: ¡ahora es muy caro!', en: 'Twelve euros a kilo. It\'s really fresh. And seafood, for Christmas: it\'s very expensive now!', pic: '🦐' },
  { w: 'amparo', es: 'Pues una merluza entera. Y una lata de atún para la ensalada.', en: 'Then a whole hake. And a tin of tuna for the salad.' },
  { w: 'pepe', es: 'Aquí tiene. Y para Zeta, ¿un poco de atún crudo? ¡Ella siempre está pidiendo pescado! Ja, ja.', en: 'Here you are. And for Zeta, a bit of raw tuna? She\'s always asking for fish! Ha ha.' },
  { w: 'pepe', es: 'Oiga, Amparo: todos los sábados, a las doce, un gato negro me roba un pescado. ¡Todos los sábados!', en: 'Listen, Amparo (formal): every Saturday, at twelve, a black cat steals a fish from me. Every Saturday!', pic: '🐈‍⬛🐟', clue: 'w6c1' },
  { w: 'pepe', es: 'Hoy también... ¡y con una gata gris encima de las cajas! Últimamente esa gata está viniendo mucho.', en: 'Today too... and with a grey cat on top of the boxes! Lately that cat has been coming a lot.', pic: '🐈📦' },
  { w: 'h', es: '¡Es Zeta! ¿Dónde está ahora?', en: 'It\'s Zeta! Where is she now?' },
  { w: 'pepe', es: 'Ya no está. ¡Esos gatos son muy rápidos!', en: 'She\'s gone. Those cats are very fast!' },
  { w: 'pepe', es: 'Yo conduzco la furgoneta a las cinco de la mañana, almuerzo un bocadillo a las once... ¡y el gato negro viene a las doce! Ja, ja. ¡Ten cuidado, {name}: el suelo está mojado!', en: 'I drive the van at five in the morning, I have a sandwich at eleven... and the black cat comes at twelve! Ha ha. Careful, {name}: the floor is wet!', pic: '🚚🥪' },
  { w: 'irene', es: 'Amparo, ¿qué hora es?', en: 'Amparo, what time is it?' },
  { w: 'amparo', es: 'Bueno, son las doce y media. ¡A casa! Manolo está solo en la terraza, con su telescopio.', en: 'Right, it\'s half past twelve. Home! Manolo is alone on the terrace, with his telescope.', pic: '🔭' },
];

// ---------------- episode 4: El telescopio (Telescopio kit: estar + gerund, all the irregular gerunds) ----------------
const W6_GENTE = [
  { id: 'camarero', x: 6, y: 62, act: '☕', doing: 'ese camarero está sirviendo cafés', doingEn: 'that waiter is serving coffees',
    p: { g: 'm', hair: '#2b1d14', skin: SKIN[1], top: { t: 'camisa', c: '#fdfefe' }, bottom: { t: 'pantalones', c: '#1c1c1c' } } },
  { id: 'nina', x: 14, y: 72, act: '🍦', doing: 'esa niña está pidiendo un helado', doingEn: 'that girl is asking for an ice cream',
    p: { g: 'f', age: 'kid', hair: '#8b5a2b', len: 'long', skin: SKIN[0], top: { t: 'camiseta', c: '#e84393' }, bottom: { t: 'falda', c: '#2e5090' } } },
  { id: 'dormilon', x: 22, y: 60, act: '💤', doing: 'ese señor está durmiendo en un banco', doingEn: 'that man is sleeping on a bench',
    p: { g: 'm', age: 'old', b: 'fat', hair: '#bbb', len: 'bald', skin: SKIN[2], top: { t: 'jersey', c: '#7f8c8d' }, bottom: { t: 'pantalones', c: '#6e4b33' } } },
  { id: 'policia', x: 31, y: 68, act: '📰', doing: 'ese policía está leyendo el periódico', doingEn: 'that police officer is reading the newspaper',
    p: { g: 'm', hair: '#2b1d14', hat: 'cap', hatC: '#1f3a93', skin: SKIN[1], top: { t: 'camisa', c: '#2c3e8f' }, bottom: { t: 'pantalones', c: '#1f2a4d' } } },
  { id: 'chico', x: 39, y: 60, act: '🎧', doing: 'ese chico está escuchando música', doingEn: 'that boy is listening to music',
    p: { g: 'm', hair: '#2b1d14', curly: true, skin: SKIN[3], top: { t: 'camiseta', c: '#f39c12' }, bottom: { t: 'pantalones', c: '#2e5090' }, shoes: '#fff' } },
  { id: 'mujer', x: 46, y: 72, act: '📱', doing: 'esa mujer se está riendo con su móvil', doingEn: 'that woman is laughing at her phone',
    p: { g: 'f', hair: '#c0392b', len: 'long', curly: true, skin: SKIN[0], top: { t: 'camiseta', c: '#8e44ad' }, bottom: { t: 'pantalones', c: '#34495e' } } },
  { id: 'nino', x: 53, y: 62, act: '🏴‍☠️', doing: 'ese niño se está vistiendo de pirata', doingEn: 'that boy is dressing up as a pirate',
    p: { g: 'm', age: 'kid', hair: '#e8c66a', skin: SKIN[0], top: { t: 'camiseta', c: '#1c1c1c' }, bottom: { t: 'pantalones', c: '#c0392b' } } },
  { id: 'obrero', x: 61, y: 70, act: '🧱', doing: 'ese obrero está construyendo una fuente', doingEn: 'that builder is building a fountain',
    p: { g: 'm', b: 'fat', hair: '#2b1d14', hat: 'cap', hatC: '#f1c40f', skin: SKIN[2], top: { t: 'camiseta', c: '#e67e22' }, bottom: { t: 'pantalones', c: '#2e5090' } } },
  { id: 'senora', x: 68, y: 62, act: '🛍️', doing: 'esa señora está llevando una bolsa de pescado', doingEn: 'that lady is carrying a bag of fish',
    p: { g: 'f', age: 'old', hair: '#ddd', len: 'short', glasses: true, skin: SKIN[1], top: { t: 'jersey', c: '#16a085' }, bottom: { t: 'falda', c: '#4a4a4a' } } },
  { id: 'perro', x: 73, y: 74, pic: '🐕', doing: 'ese perro está siguiendo a una señora', doingEn: 'that dog is following a lady' },
  { id: 'raul', x: 79, y: 60, act: '🚲', doing: 'ese es Raúl: está yendo al mercado en bici', doingEn: 'that\'s Raúl: he\'s going to the market by bike',
    p: { g: 'm', hair: '#2b1d14', skin: SKIN[1], top: { t: 'camiseta', c: '#c0392b' }, bottom: { t: 'pantalones', c: '#26324d' } } },
  { id: 'naranjas', x: 85, y: 76, pic: '🍊🍊', doing: 'esas naranjas se están cayendo', doingEn: 'those oranges are falling' },
  { id: 'adios', x: 90, y: 62, act: '👋', doing: 'ese hombre está diciendo adiós', doingEn: 'that man is saying goodbye',
    p: { g: 'm', h: 'tall', hair: '#8b5a2b', glasses: true, skin: SKIN[0], top: { t: 'chaqueta', c: '#2c3e50' }, bottom: { t: 'pantalones', c: '#7f8c8d' } } },
  { id: 'sergio', x: 96, y: 70, act: '🥨', doing: 'ese es Sergio: está friendo churros', doingEn: 'that\'s Sergio: he\'s frying churros',
    p: { g: 'm', b: 'fat', hair: '#2b1d14', mous: '#2b1d14', skin: SKIN[1], top: { t: 'camisa', c: '#fdfefe' }, bottom: { t: 'pantalones', c: '#2e5090' } } },
  { id: 'equis', x: 64, y: 34, pic: '🐈‍⬛', act: '🐟', doing: 'ese gato negro está cogiendo un pescado', doingEn: 'that black cat is taking a fish' },
  { id: 'zeta', x: 70, y: 30, pic: '🐈', doing: 'esa gata gris está esperando... ¡es Zeta!', doingEn: 'that grey cat is waiting... it\'s Zeta!' },
];
const W6_TELE = {
  who: 'manolo', face: '🔭', bg: 'azotea',
  intro: 'Mira por el telescopio. Yo te digo qué está haciendo la gente. ¡Búscala!', introEn: 'Look through the telescope. I\'ll tell you what people are doing. Find them!',
  wrong: 'No, mira bien: {x}.', wrongEn: 'No, look carefully: {x}.',
  decor: [{ pic: '☕🪑', x: 5, y: 80, size: 1.6 }, { pic: '🌳', x: 18, y: 40, size: 3 }, { pic: '🪑', x: 22, y: 70, size: 1.8 }, { pic: '⛲', x: 26, y: 44, size: 2.6 },
    { pic: '🚧', x: 58, y: 82, size: 2 }, { pic: '🏬', x: 66, y: 16, size: 3.4 }, { pic: '🐟📦', x: 60, y: 44, size: 1.4 }, { pic: '🍊🍎🍋', x: 84, y: 88, size: 1.2 },
    { pic: '🚏', x: 92, y: 44, size: 2 }, { pic: '🚌', x: 99, y: 50, size: 2.4 }, { pic: '🌳', x: 48, y: 36, size: 2.6 }, { pic: '🏠', x: 36, y: 20, size: 2.4 }],
  people: W6_GENTE,
  rounds: [
    { say: 'Primero, la cafetería de la plaza. El camarero está sirviendo cafés en la terraza. ¿Lo ves?', en: 'First, the café in the square. The waiter is serving coffees on the terrace. Can you see him?', target: 'camarero',
      yes: '¡Eso es! Está sirviendo dos cafés con leche. ¡Y yo, nada!', yesEn: 'That\'s it! He\'s serving two white coffees. And me, nothing!' },
    { say: 'Ahora busca a una niña. Es pequeña y morena, y tiene los ojos muy grandes. Está pidiendo un helado.', en: 'Now look for a girl. She\'s little and dark-haired, and she has very big eyes. She\'s asking for an ice cream.', target: 'nina',
      yes: '¡Muy bien! Está pidiendo un helado de chocolate.', yesEn: 'Very good! She\'s asking for a chocolate ice cream.' },
    { say: '¿Ves a un señor en un banco, al lado de la fuente? Está durmiendo.', en: 'Can you see a man on a bench, next to the fountain? He\'s sleeping.', target: 'dormilon',
      yes: 'Sí. ¡Tiene sueño y está durmiendo con la boca abierta! Ja, ja.', yesEn: 'Yes. He\'s sleepy and he\'s sleeping with his mouth open! Ha ha.' },
    { say: '¡Mira! ¡Un policía está bailando flamenco en la calle!', en: 'Look! A police officer is dancing flamenco in the street!', target: 'policia',
      yes: 'Ja, ja. ¡Estoy mintiendo! No está bailando: está leyendo el periódico.', yesEn: 'Ha ha. I\'m lying! He isn\'t dancing: he\'s reading the newspaper.' },
    { say: 'Busca a un chico moreno. Tiene el pelo rizado y lleva auriculares: está escuchando música.', en: 'Look for a dark-haired boy. He has curly hair and he\'s wearing headphones: he\'s listening to music.', target: 'chico',
      yes: '¡Sí! Está escuchando música y está bailando. ¡Ese sí está bailando!', yesEn: 'Yes! He\'s listening to music and he\'s dancing. That one really is dancing!' },
    { say: 'Ahí está Paloma, mi vecina, con su móvil. Es muy simpática y un poco habladora. ¡Se está riendo mucho!', en: 'There\'s Paloma, my neighbour, with her phone. She\'s very nice and a bit chatty. She\'s laughing a lot!', target: 'mujer',
      yes: '¡Eso es! ¿Por qué se ríe tanto? ¡Un vídeo de gatos, seguro!', yesEn: 'That\'s it! Why is she laughing so much? A cat video, I bet!' },
    { say: '¿Y el niño? Se está vistiendo de pirata para una fiesta.', en: 'And the boy? He\'s dressing up as a pirate for a party.', target: 'nino',
      yes: '¡Sí! Está poniéndose el sombrero de pirata. ¡Qué guapo!', yesEn: 'Yes! He\'s putting on the pirate hat. How cute!' },
    { say: 'Mira la plaza nueva: un obrero está construyendo una fuente.', en: 'Look at the new square: a builder is building a fountain.', target: 'obrero',
      yes: '¡Muy bien! Están construyendo la fuente... ¡desde enero!', yesEn: 'Very good! They\'ve been building the fountain... since January!' },
    { say: 'Un perro está siguiendo a una señora. La señora lleva una bolsa de pescado.', en: 'A dog is following a lady. The lady is carrying a bag of fish.', target: 'perro',
      yes: '¡Ja, ja! El perro está siguiendo el olor del pescado. ¡Como Zeta!', yesEn: 'Ha ha! The dog is following the smell of the fish. Like Zeta!' },
    { say: '¿Ves a Raúl? Le encanta montar en bicicleta. Ahora está yendo al mercado.', en: 'Can you see Raúl? He loves riding his bike. Now he\'s going to the market.', target: 'raul',
      yes: '¡Sí! Está yendo muy rápido. ¡Cuidado, Raúl!', yesEn: 'Yes! He\'s going very fast. Careful, Raúl!' },
    { say: 'Y al lado del mercado... ¡se están cayendo las naranjas otra vez!', en: 'And next to the market... the oranges are falling again!', target: 'naranjas',
      yes: '¡Ja, ja! Y Dani está corriendo detrás de las naranjas.', yesEn: 'Ha ha! And Dani is running after the oranges.' },
    { say: 'En la parada del autobús hay un hombre. Es alto, delgado y lleva gafas. Está diciendo adiós a su novia.', en: 'At the bus stop there\'s a man. He\'s tall, thin and he wears glasses. He\'s saying goodbye to his girlfriend.', target: 'adios',
      yes: 'Sí. Está diciendo adiós... ¡y ya viene el autobús!', yesEn: 'Yes. He\'s saying goodbye... and here comes the bus!' },
    { say: 'Y ahí, Sergio está friendo churros. ¡Mmm! ¡Me estoy muriendo de hambre!', en: 'And there, Sergio is frying churros. Mmm! I\'m dying of hunger!', target: 'sergio',
      yes: '¡Sí! Está friendo churros... ¡y yo no puedo comer churros!', yesEn: 'Yes! He\'s frying churros... and I can\'t eat churros!' },
    { say: '¡Espera! Mira la pescadería de Pepe. Un gato negro está cogiendo un pescado.', en: 'Wait! Look at Pepe\'s fish stall. A black cat is taking a fish.', target: 'equis',
      yes: '¡Sí! Y está llevando el pescado detrás del mercado. Allí, una gata gris lo está esperando... ¡Es Zeta!', yesEn: 'Yes! And he\'s carrying the fish behind the market. There, a grey cat is waiting for him... It\'s Zeta!' },
  ],
  end: '¡Muy bien! Tienes muy buenos ojos, {name}. Yo, de tanto mirar, estoy un poco mareado. Ja, ja.', endEn: 'Very good! You\'ve got very good eyes, {name}. Me, from so much looking, I\'m a bit dizzy. Ha ha.',
};
SCRIPTS.w6e4 = [
  { stage: ['azotea', ['manolo', 'amparo', 'h'], 'La terraza · 13:00'] },
  { w: 'n', es: 'La terraza de Amparo, en el quinto piso. Es la una. Amparo riega las plantas. Manolo está sentado al lado de su telescopio.', en: 'Amparo\'s roof terrace, on the fifth floor. It\'s one o\'clock. Amparo is watering the plants. Manolo is sitting next to his telescope.', pic: '🔭' },
  { w: 'manolo', es: '¡Hola, {name}! ¿Qué tal el mercado? Yo estoy aquí, descansando. Todavía me duelen las piernas.', en: 'Hi, {name}! How was the market? I\'m here, resting. My legs still hurt.' },
  { w: 'amparo', es: 'Y tiene que descansar: lo dice la doctora. ¡Y nada de churros!', en: 'And he has to rest: the doctor says so. And no churros!' },
  { w: 'manolo', es: 'Ya no tengo fiebre, pero estoy un poco cansado. Y tengo dolor de espalda.', en: 'I haven\'t got a temperature any more, but I\'m a bit tired. And I\'ve got backache.', pic: '😮‍💨' },
  { w: 'amparo', es: 'Toma tu jarabe, Manolo: cada ocho horas. El lunes vas al médico: mañana pido cita por la aplicación, con tu tarjeta sanitaria.', en: 'Take your syrup, Manolo: every eight hours. On Monday you\'re going to the doctor: tomorrow I\'ll make an appointment on the app, with your health card.', pic: '🧴📱' },
  { w: 'manolo', es: 'No me encuentro bien, Amparo... ¡porque tengo hambre! ¡Me muero de hambre!', en: 'I don\'t feel well, Amparo... because I\'m hungry! I\'m starving!' },
  { w: 'amparo', es: '¡Siempre mientes, Manolo! Espera, llamo al fisioterapeuta, para tu espalda.', en: 'You\'re always lying, Manolo! Wait, I\'ll call the physio, for your back.', pic: '📞' },
  { w: 'amparo', es: 'Hola, buenos días. Quiero pedir una cita para mi marido, por favor. Le duele la espalda. ¿Puede ser el martes por la mañana?', en: 'Hello, good morning. I\'d like to make an appointment for my husband, please. His back hurts. Could it be on Tuesday morning?' },
  { w: 'amparo', es: '¿A las diez y veinte? Perfecto. ¡Muchas gracias! Hasta luego.', en: 'At twenty past ten? Perfect. Thank you very much! Goodbye.' },
  { w: 'manolo', es: '¡Ay, Amparo! ¡Me estoy muriendo de hambre!', en: 'Oh, Amparo! I\'m dying of hunger!', pic: '😩' },
  { w: 'amparo', es: '¡Manolo, no seas exagerado! Comemos a las dos, como todos los sábados.', en: 'Manolo, don\'t exaggerate! We have lunch at two, like every Saturday.' },
  { w: 'amparo', es: 'Ahora voy a la cocina. ¡No comas nada, Manolo!', en: 'I\'m going to the kitchen now. Don\'t eat anything, Manolo!' },
  { stage: ['azotea', ['manolo', 'h'], 'La terraza · 13:00'] },
  { w: 'manolo', es: 'Ja, ja. ¿Sabes qué hago todo el día? Miro por el telescopio. Amparo dice: «Siempre estás mirando por el telescopio».', en: 'Ha ha. Do you know what I do all day? I look through the telescope. Amparo says: "You\'re always looking through the telescope".', pic: '🔭' },
  { w: 'manolo', es: 'Parezco un espía, ¿verdad? Desde aquí oigo la música de la plaza y no me pierdo nada. ¡Conozco a todo el barrio!', en: 'I look like a spy, don\'t I? From here I can hear the music in the square and I don\'t miss a thing. I know the whole neighbourhood!', pic: '🕵️' },
  { w: 'manolo', es: 'Desde aquí veo todo Lavapiés: la plaza, el mercado, la cafetería... Oye, {name}, ¿quieres mirar?', en: 'From here I can see all of Lavapiés: the square, the market, the café... Hey, {name}, do you want to look?', ch: [
    { es: '¡Sí, claro! ¿Qué estás mirando?', en: 'Yes, of course! What are you looking at?', r: [{ w: 'manolo', es: 'Ven, {name}, mira. Te digo qué está haciendo la gente y tú la buscas.', en: 'Come, {name}, look. I tell you what people are doing and you look for them.' }] },
    { es: 'Vale. ¿Qué está haciendo la gente?', en: 'OK. What are people doing?', r: [{ w: 'manolo', es: 'Ven, {name}, mira. Te digo qué está haciendo la gente y tú la buscas.', en: 'Come, {name}, look. I tell you what people are doing and you look for them.' }] }] },
  { run: 'telescopio6' },
  { w: 'h', es: '¡Manolo, estás mintiendo! El policía no está bailando flamenco: está leyendo.', en: 'Manolo, you\'re lying! The police officer isn\'t dancing flamenco: he\'s reading.' },
  { w: 'manolo', es: '¡Sí, estoy mintiendo! Ja, ja. ¡Pero el gato negro sí está allí!', en: 'Yes, I\'m lying! Ha ha. But the black cat really is there!' },
  { w: 'h', es: 'El gato negro está llevando un pescado... ¡y Zeta lo está esperando detrás del mercado!', en: 'The black cat is carrying a fish... and Zeta is waiting for him behind the market!', pic: '🐈‍⬛🐟🐈', clue: 'w6c2' },
  { w: 'manolo', es: 'Ese gato va al mercado todos los sábados. Pero... ¿por qué lleva el pescado a Zeta? ¡Qué misterio!', en: 'That cat goes to the market every Saturday. But... why does he take the fish to Zeta? What a mystery!' },
  { w: 'manolo', es: 'Mira, ya viene Amparo con la comida. ¡Por fin!', en: 'Look, here comes Amparo with the food. At last!' },
  { stage: ['azotea', ['manolo', 'amparo', 'h'], 'La terraza · 14:00'] },
  { w: 'amparo', es: 'La comida está lista: ensalada y pescado al horno con verduras. Y mañana, legumbres. ¡Comida sana, Manolo!', en: 'Lunch is ready: salad and baked fish with vegetables. And tomorrow, pulses. Healthy food, Manolo!', pic: '🥗🐟' },
  { w: 'manolo', es: '¿Pescado otra vez? ¡Yo quiero pollo con patatas fritas! ¿Y de postre? ¿Churros?', en: 'Fish again? I want chicken and chips! And for dessert? Churros?' },
  { w: 'amparo', es: 'De postre, una manzana. ¡Y siempre estás diciendo tonterías, Manolo!', en: 'For dessert, an apple. And you\'re always talking nonsense, Manolo!', pic: '🍎' },
  { w: 'amparo', es: '{name}, a las cuatro, ven a mi cocina. Andrés nos enseña a hacer la tortilla de patatas: es la receta de su abuela.', en: '{name}, at four, come to my kitchen. Andrés is teaching us how to make Spanish omelette: it\'s his grandmother\'s recipe.', pic: '🍳' },
  { w: 'amparo', es: 'Y a las cinco, ¡la merienda aquí, en la terraza! Ven con Irene.', en: 'And at five, the afternoon snack here, on the terrace! Come with Irene.' },
];

// ---------------- episode 5: La tortilla (Cocina kit: the imperative in a recipe; then La receta, a Secuencia) ----------------
const W6_COCINA = {
  who: 'andres', face: '👨🏼‍🍳', bg: 'cocina', start: '🍳',
  intro: 'Ya tenemos todos los ingredientes. Yo te digo cada paso y tú lo haces. Toca las cosas en orden. ¡Vamos!', introEn: 'We\'ve got all the ingredients now. I\'ll tell you each step and you do it. Tap the things in order. Let\'s go!',
  wrong: 'No, eso no.', wrongEn: 'No, not that.',
  things: [{ id: 'agua', pic: '🚰', label: 'el agua' }, { id: 'patatas', pic: '🥔', label: 'las patatas' }, { id: 'cuchillo', pic: '🔪', label: 'el cuchillo' },
    { id: 'cebolla', pic: '🧅', label: 'la cebolla' }, { id: 'aceite', pic: '🫒', label: 'el aceite' }, { id: 'sarten', pic: '🍳', label: 'la sartén' },
    { id: 'huevos', pic: '🥚', label: 'los huevos' }, { id: 'bol', pic: '🥣', label: 'el bol' }, { id: 'tenedor', pic: '🍴', label: 'el tenedor' },
    { id: 'sal', pic: '🧂', label: 'la sal' }, { id: 'cuchara', pic: '🥄', label: 'la cuchara' }, { id: 'plato', pic: '🍽️', label: 'el plato' }],
  steps: [
    { say: 'Primero, lava las patatas con agua.', en: 'First, wash the potatoes with water.', need: ['agua', 'patatas'], pan: '🥔💧',
      yes: 'Muy bien. Las patatas están limpias.', yesEn: 'Very good. The potatoes are clean.' },
    { say: 'Coge el cuchillo y pela las patatas.', en: 'Take the knife and peel the potatoes.', need: ['cuchillo', 'patatas'], pan: '🥔',
      yes: '¡Eso es! Estás pelando muy bien.', yesEn: 'That\'s it! You\'re peeling really well.' },
    { say: 'Ahora, córtalas en rodajas finas.', en: 'Now, cut them into thin slices.', need: ['cuchillo', 'patatas'], pan: '🥔🔪',
      yes: '¡Perfecto! Rodajas finas, como en la receta.', yesEn: 'Perfect! Thin slices, like in the recipe.' },
    { say: 'Pica la cebolla en trozos pequeños.', en: 'Chop the onion into small pieces.', need: ['cuchillo', 'cebolla'], pan: '🧅',
      yes: '¡Ay, la cebolla! ¿Estás llorando? Ja, ja.', yesEn: 'Oh, the onion! Are you crying? Ha ha.' },
    { say: 'Echa mucho aceite en la sartén.', en: 'Pour lots of oil into the frying pan.', need: ['aceite', 'sarten'], pan: '🍳🫒',
      yes: 'Muy bien. ¡Aceite de oliva, claro!', yesEn: 'Very good. Olive oil, of course!' },
    { say: 'Fríe las patatas y la cebolla a fuego medio.', en: 'Fry the potatoes and the onion over a medium heat.', need: ['patatas', 'cebolla'], pan: '🍳🥔',
      yes: '¡Mmm! Estamos friendo las patatas. ¡Qué bien huele!', yesEn: 'Mmm! We\'re frying the potatoes. It smells so good!' },
    { say: 'Ahora, rompe los huevos en el bol.', en: 'Now, break the eggs into the bowl.', need: ['huevos', 'bol'], pan: '🥚🥣',
      yes: '¡Muy bien! Seis huevos.', yesEn: 'Very good! Six eggs.' },
    { say: 'Bate los huevos con un tenedor.', en: 'Beat the eggs with a fork.', need: ['tenedor', 'huevos'], pan: '🥣',
      yes: '¡Eso es! Bátelos bien.', yesEn: 'That\'s it! Beat them well.' },
    { say: 'Añade un poco de sal. ¡Solo un poco!', en: 'Add a little salt. Only a little!', need: ['sal', 'bol'], pan: '🥣🧂',
      yes: 'Perfecto: poca sal. No pongas demasiada sal.', yesEn: 'Perfect: not much salt. Don\'t put in too much salt.' },
    { say: 'Saca las patatas con una cuchara y mézclalas con los huevos.', en: 'Take the potatoes out with a spoon and mix them with the eggs.', need: ['cuchara', 'patatas', 'bol'], pan: '🥣🥔',
      yes: '¡Muy bien! Ya tenemos la mezcla.', yesEn: 'Very good! Now we\'ve got the mixture.' },
    { say: 'Echa la mezcla en la sartén, a fuego lento.', en: 'Pour the mixture into the frying pan, over a low heat.', need: ['bol', 'sarten'], pan: '🍳🥚',
      yes: 'Ahora, espera unos minutos...', yesEn: 'Now, wait a few minutes...' },
    { say: 'Y ahora, lo más difícil: ¡dale la vuelta con un plato!', en: 'And now, the hardest part: turn it over with a plate!', need: ['plato', 'sarten'], pan: '🍽️🟡', flip: true,
      yes: '¡Bravo! ¡Qué vuelta! La tortilla está perfecta.', yesEn: 'Bravo! What a flip! The omelette is perfect.' },
  ],
  end: '¡Ya está! Una tortilla de patatas perfecta. ¡Tu primera tortilla! Y ahora, ¡a disfrutar!', endEn: 'Done! A perfect Spanish omelette. Your first tortilla! And now, let\'s enjoy it!',
};
const W6_RECETA = {
  who: 'andres', face: '📝', bg: 'cocina',
  intro: 'Ahora, escribe la receta en tu cuaderno: los ingredientes y los pasos. Escucha y pon los pasos en orden.', introEn: 'Now, write the recipe in your notebook: the ingredients and the steps. Listen and put the steps in order.',
  hint: '👂 Escucha y toca las fotos en orden. (Listen and tap the pictures in order.)',
  again: 'No, esa no. Escucha otra vez.', againEn: 'No, not that one. Listen again.',
  cards: [
    { id: 'pelar', pic: '🥔🔪', cap: 'pelar y cortar', es: 'Pela las patatas y córtalas en rodajas finas.', en: 'Peel the potatoes and cut them into thin slices.' },
    { id: 'picar', pic: '🧅', cap: 'picar', es: 'Pica la cebolla.', en: 'Chop the onion.' },
    { id: 'freir', pic: '🍳🥔', cap: 'freír', es: 'Fríe las patatas y la cebolla a fuego medio.', en: 'Fry the potatoes and the onion over a medium heat.' },
    { id: 'batir', pic: '🥚🍴', cap: 'batir', es: 'Bate los huevos en un bol.', en: 'Beat the eggs in a bowl.' },
    { id: 'mezclar', pic: '🥣', cap: 'mezclar', es: 'Mezcla las patatas con los huevos y añade sal.', en: 'Mix the potatoes with the eggs and add salt.' },
    { id: 'vuelta', pic: '🍽️🔄', cap: 'darle la vuelta', es: 'Echa la mezcla en la sartén, a fuego lento, y dale la vuelta con un plato.', en: 'Pour the mixture into the frying pan, over a low heat, and turn it over with a plate.' },
  ],
  end: '¡Perfecto! Ya tienes la receta de la abuela de Andrés.', endEn: 'Perfect! Now you\'ve got Andrés\'s grandmother\'s recipe.',
};
SCRIPTS.w6e5 = [
  { stage: ['cocina', ['andres', 'martina', 'nico', 'h'], 'La cocina de Amparo · 16:00'] },
  { w: 'n', es: 'Son las cuatro. La cocina de Amparo, en el quinto piso. Andrés, el padre de Martina y Nico, es alto y rubio, y es cocinero.', en: 'It\'s four o\'clock. Amparo\'s kitchen, on the fifth floor. Andrés, Martina and Nico\'s father, is tall and blond, and he\'s a cook.', pic: '👨🏼‍🍳' },
  { w: 'andres', es: '¡Hola, {name}! Hoy hacemos la tortilla de patatas. Es la receta de mi abuela: ¡la mejor tortilla de España!', en: 'Hi, {name}! Today we\'re making Spanish omelette. It\'s my grandmother\'s recipe: the best tortilla in Spain!', pic: '🍳' },
  { w: 'martina', es: '¡Hola! Yo estoy ayudando a papá. ¡Y Nico siempre está mirando el móvil!', en: 'Hi! I\'m helping Dad. And Nico is always looking at his phone!', pic: '📱' },
  { w: 'nico', es: '¡No es verdad! ¡Y tú siempre estás cantando!', en: 'That\'s not true! And you\'re always singing!', pic: '🎤' },
  { w: 'andres', es: '¡Chicos! Lavaos las manos y no toquéis nada, por favor.', en: 'Kids! Wash your hands and don\'t touch anything, please.', pic: '🧼' },
  { w: 'nico', es: 'Vale, vale. Ya me estoy lavando las manos. ¿Comienza ya la clase de cocina?', en: 'OK, OK. I\'m washing my hands now. Is the cooking class starting already?' },
  { w: 'andres', es: 'Sí. Yo también me lavo las manos. Y te recomiendo una cosa, {name}: ¡repite conmigo! «Sin prisa y con mucho amor».', en: 'Yes. I wash my hands too. And I recommend something to you, {name}: repeat after me! "No rush and lots of love".' },
  { w: 'martina', es: '¡Y yo también! Mira, papá: estoy lavándome las manos con jabón.', en: 'And me too! Look, Dad: I\'m washing my hands with soap.' },
  { stage: ['cocina', ['andres', 'martina', 'nico', 'amparo', 'h'], 'La cocina de Amparo · 16:00'] },
  { w: 'amparo', es: 'Chicos, ¿qué estáis haciendo? ¡No comáis las patatas crudas!', en: 'Kids, what are you doing? Don\'t eat the raw potatoes!', pic: '🥔' },
  { w: 'martina', es: 'No estamos comiendo nada, abuela. ¡Estamos ayudando a papá!', en: 'We\'re not eating anything, Grandma. We\'re helping Dad!' },
  { w: 'andres', es: 'Los ingredientes: patatas, huevos, aceite de oliva, sal... ¿y cebolla?', en: 'The ingredients: potatoes, eggs, olive oil, salt... and onion?', pic: '🥔🥚🫒🧂🧅' },
  { w: 'amparo', es: '¡Con cebolla, claro! La tortilla sin cebolla no es tortilla.', en: 'With onion, of course! A tortilla without onion isn\'t a tortilla.' },
  { w: 'andres', es: '¿Con cebolla? ¡No! La tortilla de mi abuela es sin cebolla.', en: 'With onion? No! My grandmother\'s tortilla is without onion.' },
  { w: 'amparo', es: '¿Y el horno? ¿Lo enciendo?', en: 'And the oven? Shall I turn it on?' },
  { w: 'andres', es: 'No, Amparo. La tortilla, en la sartén. ¡El horno es para el pescado!', en: 'No, Amparo. The tortilla goes in the frying pan. The oven is for fish!', pic: '🍳' },
  { w: 'nico', es: 'Ja, ja. Todos los españoles hablan de esto. ¡Es el gran debate de España!', en: 'Ha ha. All Spanish people talk about this. It\'s the great debate in Spain!' },
  { w: 'martina', es: '{name}, ¿tú qué piensas? ¿Con cebolla o sin cebolla?', en: '{name}, what do you think? With onion or without onion?', pic: '🧅❓', ch: [
    { es: '¡Con cebolla! Me encanta la cebolla.', en: 'With onion! I love onion.', r: [{ w: 'amparo', es: '¡Muy bien! ¡{name} tiene razón!', en: 'Very good! {name} is right!' }] },
    { es: 'Sin cebolla, por favor. No me gusta mucho.', en: 'Without onion, please. I don\'t like it much.', r: [{ w: 'andres', es: '¡Eso es! ¡{name} tiene razón!', en: 'That\'s it! {name} is right!' }] }] },
  { w: 'andres', es: 'Vale: mitad con cebolla y mitad sin cebolla. ¡Todos contentos!', en: 'OK: half with onion and half without onion. Everybody happy!' },
  { w: 'andres', es: '{name}, ve a la nevera y saca los huevos, por favor. Seis huevos.', en: '{name}, go to the fridge and take out the eggs, please. Six eggs.', pic: '🥚' },
  { w: 'h', es: 'Aquí tienes los huevos. ¿Y ahora?', en: 'Here are the eggs. And now?' },
  { w: 'andres', es: '¡Shh! ¿Estáis oyendo eso? Es el aceite: ya está caliente.', en: 'Shh! Can you hear that? It\'s the oil: it\'s hot now.', pic: '🍳' },
  { w: 'andres', es: 'Ahora, haz la tortilla tú. ¡Yo te ayudo! Y ten cuidado con el aceite: ¡está muy caliente! ¡Cuidado con los brazos!', en: 'Now, you make the tortilla. I\'ll help you! And be careful with the oil: it\'s very hot! Mind your arms!' },
  { run: 'cocina6' },
  { w: 'n', es: '¡Piii, piii, piii! Hay mucho humo en la cocina. ¡Suena la alarma!', en: 'Beep, beep, beep! There\'s a lot of smoke in the kitchen. The alarm goes off!', pic: '💨🚨' },
  { w: 'martina', es: '¡Hay fuego! ¡Hay fuego en el edificio! ¡Llamad al 112!', en: 'There\'s a fire! There\'s a fire in the building! Call 112!', pic: '🔥' },
  { w: 'nico', es: '¿Puedo abrir la ventana, papá?', en: 'Can I open the window, Dad?' },
  { w: 'andres', es: '¡No hay fuego, Martina! Es el aceite. Sí, Nico, ábrela, por favor.', en: 'There\'s no fire, Martina! It\'s the oil. Yes, Nico, open it, please.', pic: '🪟' },
  { w: 'nico', es: 'Ya la estoy abriendo... ¡Uf, qué humo! Me duele la garganta.', en: 'I\'m opening it... Phew, what smoke! My throat hurts.' },
  { w: 'amparo', es: 'Martina, sal de la cocina, por favor. ¡Y no toques la sartén: está muy caliente!', en: 'Martina, go out of the kitchen, please. And don\'t touch the frying pan: it\'s very hot!' },
  { w: 'martina', es: '¡Ay, me caigo! ¡Ay! ¡Me duele el dedo! ¡Un corte con el cuchillo!', en: 'Oops, I\'m falling! Ow! My finger hurts! A cut from the knife!', pic: '☝️🩸' },
  { w: 'amparo', es: '¡Martina! ¿Por qué tocas el cuchillo? A ver... no es nada. Toma una tirita.', en: 'Martina! Why are you touching the knife? Let\'s see... it\'s nothing. Have a plaster.', pic: '🩹' },
  { w: 'andres', es: 'No te preocupes, {name}: ¡la alarma siempre suena con mi tortilla! Ja, ja. ¡Y está perfecta!', en: 'Don\'t worry, {name}: the alarm always goes off with my tortilla! Ha ha. And it\'s perfect!' },
  { w: 'andres', es: 'Ahora, escribe la receta. ¡Así haces la tortilla en tu casa!', en: 'Now, write down the recipe. That way you can make the tortilla at home!', pic: '📝' },
  { run: 'receta6' },
  { w: 'amparo', es: 'Son casi las cinco. ¡Nico, pon la mesa, por favor! Martina, saca los tenedores y las cucharas. ¡Los cuchillos no!', en: 'It\'s almost five. Nico, set the table, please! Martina, get out the forks and the spoons. Not the knives!', pic: '🍴🥄' },
  { w: 'nico', es: 'Un momento, abuela. Estoy escribiendo a un amigo.', en: 'Just a moment, Grandma. I\'m writing to a friend.', pic: '📱' },
  { w: 'amparo', es: '¡Deja el móvil, Nico! ¡No seas pesado!', en: 'Put the phone down, Nico! Don\'t be a pain!' },
  { w: 'nico', es: 'Vale, vale... Ahora pongo la mesa.', en: 'OK, OK... I\'m setting the table now.' },
  { w: 'andres', es: 'Y yo estoy haciendo el arroz con leche. ¡Es el postre favorito de Manolo!', en: 'And I\'m making the rice pudding. It\'s Manolo\'s favourite dessert!', pic: '🍚🥛' },
  { w: 'andres', es: 'La receta es muy fácil: leche, arroz, azúcar y canela. Martina, añade la canela, por favor.', en: 'The recipe is very easy: milk, rice, sugar and cinnamon. Martina, add the cinnamon, please.' },
  { w: 'martina', es: '¿Y cuánto azúcar echo, papá? ¿Lo pruebo?', en: 'And how much sugar shall I put in, Dad? Shall I taste it?' },
  { w: 'andres', es: 'Poco azúcar, Martina. Y no, no lo pruebes: ¡está muy caliente!', en: 'Not much sugar, Martina. And no, don\'t taste it: it\'s very hot!' },
  { w: 'martina', es: '{name}, ¡ven a la terraza! ¡La merienda!', en: '{name}, come to the terrace! The afternoon snack!' },
];

// ---------------- episode 6: La merienda → La noche del sábado (level) → boss → the end ----------------
SCRIPTS.w6e6 = [
  { stage: ['azotea', ['amparo', 'manolo', 'irene', 'h'], 'La merienda · 17:00'] },
  { w: 'n', es: 'Son las cinco en punto. La merienda en la terraza de Amparo. Hace sol, pero hace un poco de frío.', en: 'It\'s five o\'clock sharp. The afternoon snack on Amparo\'s roof terrace. It\'s sunny, but it\'s a bit cold.', pic: '☀️🫖' },
  { w: 'amparo', es: '¡Hola, hola! ¡Pasad, pasad! Sentaos, por favor.', en: 'Hello, hello! Come in, come in! Sit down, please.', pic: '🪑' },
  { w: 'h', es: 'Gracias, Amparo. Siéntese usted también, por favor.', en: 'Thank you, Amparo. Please sit down too. (formal)', tu: 1 },
  { w: 'irene', es: '¡Qué bonita está la mesa! Hay té, café, galletas, arroz con leche... ¡y la tortilla de {name}!', en: 'The table looks so pretty! There\'s tea, coffee, biscuits, rice pudding... and {name}\'s tortilla!', pic: '🫖☕🍪🍚' },
  { w: 'amparo', es: 'Irene, siéntate aquí, al lado de Manolo. Y quítate el abrigo: ¡aquí hace sol!', en: 'Irene, sit here, next to Manolo. And take your coat off: it\'s sunny here!' },
  { w: 'irene', es: 'Gracias. Uf, me duelen los pies: ¡todo el día en la calle! ¿Me quito los zapatos?', en: 'Thanks. Phew, my feet hurt: all day out and about! Shall I take my shoes off?', pic: '👟' },
  { w: 'amparo', es: '¡Claro, mujer! Estás en tu casa. ¿Quieres té o café?', en: 'Of course, dear! Make yourself at home. Do you want tea or coffee?', pic: '🫖☕' },
  { w: 'irene', es: 'Té, por favor. Con un poco de azúcar. Tengo frío... ¡y tengo sed! ¿Hay agua?', en: 'Tea, please. With a little sugar. I\'m cold... and I\'m thirsty! Is there any water?' },
  { w: 'manolo', es: '¿Frío? ¡Yo tengo calor! Ja, ja. Los sábados siempre merendamos aquí. ¡Y Toby también merienda!', en: 'Cold? I\'m hot! Ha ha. On Saturdays we always have our snack here. And Toby has a snack too!', pic: '🐕🍪' },
  { w: 'amparo', es: 'Irene, ve a la cocina y trae la tetera, por favor.', en: 'Irene, go to the kitchen and bring the teapot, please.', pic: '🫖' },
  { w: 'irene', es: 'Vale. Oye, desde el tercer piso oímos una alarma. ¿Hay fuego en el edificio?', en: 'OK. Hey, from the third floor we heard an alarm. Is there a fire in the building?', pic: '🚨' },
  { w: 'amparo', es: 'No, no hay fuego. ¡Es la tortilla de Andrés! Ja, ja.', en: 'No, there\'s no fire. It\'s Andrés\'s tortilla! Ha ha.' },
  { w: 'manolo', es: '¿Fuego? ¿Dónde? Yo solo veo comida. ¡Me estoy muriendo de hambre!', en: 'Fire? Where? I only see food. I\'m dying of hunger!', pic: '😋' },
  { stage: ['azotea', ['andres', 'martina', 'nico', 'manolo', 'h'], 'La merienda · 17:00'] },
  { w: 'n', es: 'Andrés está sirviendo la tortilla: mitad con cebolla y mitad sin cebolla. ¡Huele muy bien!', en: 'Andrés is serving the tortilla: half with onion and half without onion. It smells really good!', pic: '🍳' },
  { w: 'andres', es: 'Aquí tenéis: la tortilla de {name}. ¡Su primera tortilla!', en: 'Here you are: {name}\'s tortilla. Their first tortilla!' },
  { w: 'nico', es: '¡Papá! ¿Podemos comer ya?', en: 'Dad! Can we eat now?', pic: '😋' },
  { w: 'andres', es: 'Sí, ya podéis comer. Pero {name}, ¿qué se dice antes de comer?', en: 'Yes, you can eat now. But {name}, what do you say before eating?', ch: [
    { es: '¡Buen provecho a todos!', en: 'Enjoy your meal, everyone!', tu: 1, r: [{ w: 'manolo', es: '¡Gracias! ¡Buen provecho!', en: 'Thanks! Enjoy your meal!' }] },
    { es: '¡Qué buena pinta! ¡Buen provecho!', en: 'It looks great! Enjoy your meal!', r: [{ w: 'manolo', es: '¡Gracias! ¡Buen provecho!', en: 'Thanks! Enjoy your meal!' }] }] },
  { w: 'andres', es: 'Comed, comed. ¡Disfrutad!', en: 'Eat, eat. Enjoy!' },
  { w: 'nico', es: '¡Estamos disfrutando mucho! ¡Qué rica está la tortilla!', en: 'We\'re really enjoying it! The tortilla is so tasty!', pic: '🍳' },
  { w: 'martina', es: '¡Toby, no te sientes ahí! ¡Es la silla de la abuela! ¡Sé bueno, Toby!', en: 'Toby, don\'t sit there! It\'s Grandma\'s chair! Be good, Toby!', pic: '🐕🪑' },
  { w: 'andres', es: '¡Niños, no corráis por la terraza, por favor!', en: 'Kids, don\'t run on the terrace, please!' },
  { w: 'n', es: 'Andrés sirve el arroz con leche. Martina come tres platos.', en: 'Andrés serves the rice pudding. Martina eats three bowls.', pic: '🍚🍚🍚' },
  { w: 'martina', es: 'Papá, tengo náuseas... ¡Y a mi hermano le duele la tripa! ¿Tienes algo para la tripa?', en: 'Dad, I feel sick... And my brother has a tummy ache! Have you got something for a tummy ache?' },
  { w: 'andres', es: '¿Os duele la tripa? ¡Normal! ¡Demasiado arroz con leche!', en: 'Have you got tummy aches? No wonder! Too much rice pudding!' },
  { w: 'nico', es: 'Sí, nos duele un poco... ¡pero está buenísimo!', en: 'Yes, they hurt a bit... but it\'s delicious!' },
  { w: 'manolo', es: '¡Mmm! La tortilla está buenísima. ¡Qué bien cocinas, {name}!', en: 'Mmm! The tortilla is delicious. You cook so well, {name}!' },
  { stage: ['azotea', ['irene', 'manolo', 'nico', 'amparo', 'h'], 'La merienda · 17:30'] },
  { w: 'irene', es: 'Manolo, ¿qué tienes en la mano?', en: 'Manolo, what have you got in your hand?' },
  { w: 'manolo', es: '¿Yo? Nada. Una galleta.', en: 'Me? Nothing. A biscuit.' },
  { w: 'amparo', es: '¿Qué dices, Manolo? ¿Y por qué siempre le pides churros a Sergio?', en: 'What are you saying, Manolo? And why do you always ask Sergio for churros?' },
  { w: 'irene', es: '¡Es un churro! ¡Manolo, estás mintiendo!', en: 'It\'s a churro! Manolo, you\'re lying!', pic: '🥨' },
  { w: 'manolo', es: 'Bueno... es un churro pequeño. ¡Me estoy muriendo de hambre!', en: 'Well... it\'s a small churro. I\'m dying of hunger!' },
  { w: 'amparo', es: '¡Manolo! ¡No te comas ese churro! ¡Dámelo ahora mismo!', en: 'Manolo! Don\'t eat that churro! Give it to me right now!' },
  { w: 'manolo', es: '¿El churro? Te lo doy, Amparo... ¡mañana! Ja, ja.', en: 'The churro? I\'ll give it to you, Amparo... tomorrow! Ha ha.' },
  { w: 'amparo', es: '¡Ni mañana ni nunca! Mañana comes pollo con verdura, como dice Rocío.', en: 'Not tomorrow, not ever! Tomorrow you\'re having chicken with vegetables, as Rocío says.', pic: '🍗🥦' },
  { stage: ['azotea', ['rocio', 'manolo', 'nico', 'irene', 'h'], 'La merienda · 17:30'] },
  { w: 'rocio', es: '¿Qué te pasa, papá? ¿Estás enfermo?', en: 'What\'s the matter, Dad? Are you ill?', pic: '🩺' },
  { w: 'manolo', es: 'Me duele la cabeza y tengo fiebre... ¡Me muero! ¡Necesito una ambulancia! O un churro.', en: 'My head hurts and I\'ve got a temperature... I\'m dying! I need an ambulance! Or a churro.' },
  { w: 'rocio', es: '¿Un churro? ¡No! Una aspirina y a la cama. Hay que beber mucha agua. Y el lunes tienes que ir al médico. ¡Eres el peor paciente del mundo! Ja, ja.', en: 'A churro? No! An aspirin and off to bed. You have to drink lots of water. And on Monday you have to go to the doctor. You\'re the worst patient in the world! Ha ha.' },
  { w: 'rocio', es: 'A los niños les duele la tripa, a papá le duele la cabeza... ¡Esta merienda es un hospital!', en: 'The kids have tummy aches, Dad has a headache... This snack is a hospital!', pic: '🏥' },
  { w: 'irene', es: 'Nico, ¿por qué te estás riendo?', en: 'Nico, why are you laughing?' },
  { w: 'nico', es: 'Mirad mi Instagram: «El abuelo está muy mal. Le duele mucho el pecho... ¡porque no tiene churros!». Ja, ja.', en: 'Look at my Instagram: "Grandad is very ill. His chest really hurts... because he hasn\'t got any churros!". Ha ha.', pic: '📱' },
  { w: 'nico', es: 'Estoy subiendo un vídeo del abuelo con el churro a Instagram. ¡Ja, ja!', en: 'I\'m uploading a video of Grandad with the churro to Instagram. Ha ha!', pic: '📱' },
  { w: 'h', es: 'Manolo siempre está diciendo «estoy a dieta»... ¡y siempre está comiendo churros!', en: 'Manolo is always saying "I\'m on a diet"... and he\'s always eating churros!' },
  { w: 'manolo', es: '¡Esto es una fiesta! Y en una fiesta, no hay dieta. Ja, ja.', en: 'This is a party! And at a party, there\'s no diet. Ha ha.', pic: '🎉' },
  { w: 'irene', es: '¡Una foto! {name}, ponte aquí, al lado de Manolo. ¡Di «tortilla»!', en: 'A photo! {name}, stand here, next to Manolo. Say "tortilla"!', pic: '📸' },
  { w: 'amparo', es: 'Haz la foto, Irene. ¡Sonreíd todos!', en: 'Take the photo, Irene. Everybody smile!' },
  { w: 'irene', es: 'Manolo, ¡tienes azúcar en la nariz! Ja, ja.', en: 'Manolo, you\'ve got sugar on your nose! Ha ha.' },
  { w: 'n', es: '¡Clic! Una foto muy bonita: todos sonríen... pero falta alguien.', en: 'Click! A very nice photo: everybody is smiling... but someone is missing.', pic: '📸' },
  { w: 'h', es: '¿Dónde está Zeta? ¡No está en la terraza!', en: 'Where is Zeta? She isn\'t on the terrace!', pic: '🐈❓' },
  { w: 'amparo', es: 'Hoy no viene a la merienda. ¡Qué raro! Siempre está pidiendo galletas.', en: 'She isn\'t coming to the snack today. How strange! She\'s always asking for biscuits.' },
  { w: 'manolo', es: 'Tranquil{o|a}. Esta noche la busco con el telescopio. ¡Y te llamo por teléfono!', en: 'Don\'t worry. Tonight I\'ll look for her with the telescope. And I\'ll phone you!', pic: '🔭📞' },
  { stage: ['night', ['h'], 'La calle de las Flores · 21:30'] },
  { w: 'n', es: 'Son las nueve y media de la noche. Suena el móvil. Es Manolo.', en: 'It\'s half past nine at night. The phone rings. It\'s Manolo.', pic: '📞🔭' },
  { w: 'manolo', es: '¡{name}! El gato negro está yendo hacia el mercado. ¡Y está llevando un pescado! Sal a la calle con el móvil, ¡rápido!', en: '{name}! The black cat is going towards the market. And he\'s carrying a fish! Go out into the street with your phone, quick!' },
  { w: 'amparo', es: '¡Ten cuidado, {name}! Y ponte una chaqueta: hace frío.', en: 'Be careful, {name}! And put a jacket on: it\'s cold.' },
];
SCRIPTS.w6pablo = [
  { w: 'pablo', es: 'Buenas noches, {name}. ¡Ya estoy yendo al bar! Está lleno de gente... ¡y mi camarero está en la cama con gripe!', en: 'Good evening, {name}. I\'m on my way to the bar! It\'s full of people... and my waiter is in bed with flu!', pic: '🍺' },
];
SCRIPTS.w6hugo2 = [
  { w: 'hugo', es: '¡Hola! Esta noche estoy cantando en la plaza. ¡Ya tengo voz otra vez!', en: 'Hi! Tonight I\'m singing in the square. I\'ve got my voice back!', pic: '🎸' },
];
SCRIPTS.w6pepe2 = [
  { w: 'pepe', es: '¿Mi pescadería? Está cerrada. ¡Pero el gato negro está corriendo hacia el mercado con mi pescado! Ja, ja.', en: 'My fish shop? It\'s closed. But the black cat is running towards the market with my fish! Ha ha.', pic: '🐈‍⬛🐟' },
];
SCRIPTS.w6omar2 = [
  { w: 'omar', es: '¡Hola, {name}! Estoy yendo a la panadería: empiezo a trabajar a las diez.', en: 'Hi, {name}! I\'m going to the bakery: I start work at ten.', pic: '🥖🌙' },
  { w: 'omar', es: '¿El gato negro? Sí, está yendo hacia el mercado, por la calle pequeña. ¡Corre!', en: 'The black cat? Yes, he\'s going towards the market, down the little street. Run!', pic: '🐈‍⬛' },
];
LEVELS.w6noche = {
  title: 'La noche del sábado', time: 'night', width: 170, exit: 162, exitLabel: '🏬 Mercado de San Fernando', exitNeeds: 'w6omar2',
  exitMsg: '¿Y el gato negro? Habla con Omar.',
  intro: [{ w: 'n', es: 'Lavapiés, de noche. Son las nueve y media. El mercado está cerrado, pero en la calle hay mucha gente.', en: 'Lavapiés, at night. It\'s half past nine. The market is closed, but there are lots of people in the street.' },
    { w: 'n', es: '¡Sigue al gato negro! Está llevando un pescado hacia el mercado.', en: 'Follow the black cat! He\'s carrying a fish towards the market.' },
    { w: 'n', es: 'Manolo está mirando por el telescopio y te está llamando por teléfono.', en: 'Manolo is looking through the telescope and he\'s phoning you.' }],
  signs: [[4, '🌙 Sábado · 21:30'], [26, '🕤 Son las diez menos veinticinco.'], [52, '🕤 Son las diez menos veinte.'], [70, '🕘 Son las diez menos cuarto.'], [104, '🕘 Son las diez menos diez.'], [124, '🕙 Son las diez menos cinco.'], [150, '🕙 Son las diez en punto.'], [18, '🚧 Obras. Estamos construyendo una plaza nueva. Perdonen las molestias.'], [32, '☕ Cafetería: abierta hasta las doce'],
    [48, '🥖 Panadería: abierta de noche'], [62, '🎶 ¡Vengan a la plaza! Concierto a las diez.'], [78, '💊 Farmacia de guardia. ¿Tienes fiebre? ¿Te duele la garganta? ¡Pasa!'], [84, '🚑 ¿Una urgencia? Llama al 112 y llega la ambulancia.'],
    [96, '🐟 Pescadería Pepe: cerrada. Abrimos el lunes a las nueve.'], [112, '🏬 Mercado de San Fernando: cerrado. De lunes a sábado, de 9 a 15 h y de 17 a 21 h.'],
    [128, '🚫 No tiren basura en la calle. Gracias.'], [146, '🗑️ Contenedores ➜']],
  buildings: [[8, 9, 5, 'OBRAS', '#7f8c8d'], [28, 8, 6, 'CAFETERÍA', '#922b21'], [44, 8, 5, 'PANADERÍA', '#784212'], [74, 8, 6, 'FARMACIA', '#1e8449'],
    [92, 8, 6, 'PESCADERÍA', '#1f618d'], [106, 14, 6, 'MERCADO', '#5d4037'], [150, 8, 5, 'CONTENEDORES', '#2e4053']],
  npcs: [[14, 'vecino', 'w6amb0'], [30, 'pablo', 'w6pablo'], [56, 'hugo', 'w6hugo2'], [68, 'vecina', 'w6amb1'], [86, 'paseante', 'w6amb2'],
    [98, 'pepe', 'w6pepe2'], [122, 'paseante2', 'w6amb3'], [140, 'omar', 'w6omar2']],
  q: [[20, 10, 'coin'], [21, 10, 'la fiesta'], [46, 10, 'el pan'], [47, 10, 'coin'], [80, 10, 'coin'], [81, 10, 'el marisco'],
    [104, 9, 'el pescado'], [105, 9, 'coin'], [118, 10, 'la carne'], [119, 10, 'coin']],
  plats: [[60, 11, 3, 'p'], [64, 8, 3, 'p'], [68, 5, 6, 'p'], [132, 11, 3, 'p']],
  steps: [[144, 3]],
  stickers: [[26, 12, 'el pollo'], [52, 12, 'el queso'], [66, 4, 'la cebolla'], [70, 4, 'el jamón'], [100, 12, 'los frutos secos'], [114, 12, 'la comida'], [136, 9, 'el tomate']],
  coins: [[24, 12, 3], [65, 5, 2], [72, 5, 2], [126, 12, 3]],
  gaps: [[22, 2], [42, 2], [90, 3], [134, 2]],
  enemies: [36, 58, 84, 116, 138],
  zeta: [26, 94, 152],
};
SCRIPTS.w6end = [
  { stage: ['night', ['h'], 'El mercado de San Fernando'] },
  { w: 'n', es: 'El mercado de San Fernando, de noche. Está cerrado. ¿Dónde está el gato negro? Suena el móvil: es Manolo.', en: 'The San Fernando market, at night. It\'s closed. Where is the black cat? The phone rings: it\'s Manolo.', pic: '📞🔭' },
  { w: 'manolo', es: '¡Te estoy viendo con el telescopio! Escucha bien y haz lo que te digo.', en: 'I can see you through the telescope! Listen carefully and do what I tell you.' },
  { run: 'boss6' },
  { stage: ['night', ['h'], 'Detrás del mercado'] },
  { w: 'h', es: '¡Shh! Estoy oyendo algo... ¡Es un gato!', en: 'Shh! I can hear something... It\'s a cat!', pic: '👂' },
  { w: 'n', es: 'Detrás del mercado, al lado de los contenedores, hay una puerta pequeña. {name} la abre muy despacio.', en: 'Behind the market, next to the bins, there\'s a small door. {name} opens it very slowly.', pic: '🚪' },
  { stage: ['night', ['h', 'z'], 'Detrás del mercado'] },
  { w: 'n', es: 'Zeta está comiendo un pescado. Y el gato negro está sentado a su lado. Está mirando... pero no come nada.', en: 'Zeta is eating a fish. And the black cat is sitting next to her. He\'s watching... but he isn\'t eating anything.', pic: '🐈🐟🐈‍⬛' },
  { w: 'h', es: '¡Zeta! ¿Qué estás haciendo aquí? ¿Y por qué el gato negro no come nada? ¡El pescado es para ti!', en: 'Zeta! What are you doing here? And why isn\'t the black cat eating anything? The fish is for you!', clue: 'w6c3' },
  { w: 'n', es: 'El gato negro mira a {name}... y se va por la calle, despacio.', en: 'The black cat looks at {name}... and goes off down the street, slowly.', pic: '🐈‍⬛🌙' },
  { w: 'h', es: 'Ven, Zeta. ¡Vamos a casa! Mañana hablamos con Inés.', en: 'Come, Zeta. Let\'s go home! Tomorrow we\'ll talk to Inés.' },
  { w: 'n', es: 'Suena el móvil. Es Pablo, el del bar.', en: 'The phone rings. It\'s Pablo, from the bar.', pic: '📞' },
  { w: 'pablo', es: '¿{name}? ¿Me oyes? ¡Hay mucho ruido en el bar! Estoy sirviendo cafés y cenas... ¡solo!', en: '{name}? Can you hear me? There\'s a lot of noise in the bar! I\'m serving coffees and dinners... on my own!', pic: '🍺' },
  { w: 'pablo', es: 'Mi camarero tiene gripe: ¡la gripe de Manolo! Ja, ja. ¿Puedes ayudarme mañana, el domingo? ¡Por favor!', en: 'My waiter has flu: Manolo\'s flu! Ha ha. Can you help me tomorrow, Sunday? Please!', ch: [
    { es: '¡Claro! ¿A qué hora?', en: 'Of course! At what time?', r: [{ w: 'pablo', es: 'A las nueve, en el bar. ¡Mil gracias, {name}!', en: 'At nine, at the bar. Thanks a million, {name}!' }] },
    { es: 'Vale, te ayudo. ¿A qué hora empiezo?', en: 'OK, I\'ll help you. What time do I start?', tu: 1, r: [{ w: 'pablo', es: 'A las nueve, en el bar. ¡Mil gracias, {name}!', en: 'At nine, at the bar. Thanks a million, {name}!' }] }] },
  { w: 'pablo', es: 'Y Andrés dice: ¡tu tortilla de patatas está muy buena! La quiero para el bar.', en: 'And Andrés says: your Spanish omelette is really good! I want it for the bar.', pic: '🍳' },
  { stage: ['night', ['h', 'z'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Hoy es sábado. ¡Un día de mucha comida!', en: 'Today is Saturday. A day full of food!' },
  { w: 'h', es: 'Por la mañana, mi compañera de piso y yo hacemos la lista de la compra. Después, vamos al mercado de San Fernando.', en: 'In the morning, my flatmate and I make the shopping list. Then we go to the San Fernando market.' },
  { w: 'h', es: 'Compro fruta, verdura, una docena de huevos, queso y jamón. ¡Pago con monedas!', en: 'I buy fruit, vegetables, a dozen eggs, cheese and ham. I pay with coins!', pic: '🍎🥚🧀' },
  { w: 'h', es: 'A la una, Manolo está mirando por el telescopio... ¡y siempre está mintiendo! Ja, ja.', en: 'At one, Manolo is looking through the telescope... and he\'s always lying! Ha ha.' },
  { w: 'h', es: 'Por la tarde, hago una tortilla de patatas con Andrés: mitad con cebolla y mitad sin cebolla.', en: 'In the afternoon, I make a Spanish omelette with Andrés: half with onion and half without onion.' },
  { w: 'h', es: 'A las cinco, la merienda en la terraza: ¡una fiesta! Té, galletas y arroz con leche.', en: 'At five, the afternoon snack on the terrace: a party! Tea, biscuits and rice pudding.' },
  { w: 'h', es: 'En la merienda, Manolo está comiendo un churro. ¡Y está a dieta!', en: 'At the snack, Manolo is eating a churro. And he\'s on a diet!' },
  { w: 'h', es: 'Por la noche, el gato negro le lleva pescado a Zeta. ¿Por qué le trae comida?', en: 'At night, the black cat takes fish to Zeta. Why does he bring her food?' },
  { w: 'h', es: 'Mañana trabajo en el bar de Pablo. Ahora me acuesto. ¡Buenas noches!', en: 'Tomorrow I\'m working at Pablo\'s bar. Now I\'m going to bed. Good night!' },
  { w: 'n', es: 'Y ahora, tú. ¿Qué comes? ¿Dónde haces la compra? Escribe tu diario.', en: 'And now, you. What do you eat? Where do you do your shopping? Write your diary.', pic: '📔' },
  { run: 'diario6' },
  { w: 'n', es: 'Fin del Mundo 6. ¡Muy bien, {name}! Próximo: Mundo 7, «De bares y restaurantes».', en: 'End of World 6. Well done, {name}! Next: World 7, "Bars and restaurants".', pic: '🏆' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords) ----------------
const W6_AMBIENT = [
  { w: 'vecino', es: 'Los sábados siempre compro pescado fresco en el mercado.', en: 'On Saturdays I always buy fresh fish at the market.' },
  { w: 'vecina', es: 'Estoy buscando una panadería. Necesito una barra de pan.', en: 'I\'m looking for a bakery. I need a loaf of bread.' },
  { w: 'paseante', es: 'Hoy hago una paella: arroz, pollo, tomate y un poco de marisco.', en: 'Today I\'m making a paella: rice, chicken, tomato and a bit of seafood.' },
  { w: 'paseante2', es: '¿El mercado? Sigue todo recto y gira a la derecha.', en: 'The market? Go straight on and turn right.' },
  { w: 'vecino', es: 'Estoy a dieta: como mucha fruta y verdura. ¡Pero me encantan las hamburguesas!', en: 'I\'m on a diet: I eat lots of fruit and vegetables. But I love burgers!' },
  { w: 'vecina', es: 'Mi hija no come carne ni pescado. Come legumbres, huevos y queso.', en: 'My daughter doesn\'t eat meat or fish. She eats pulses, eggs and cheese.' },
  { w: 'paseante', es: 'Las mandarinas son de temporada. ¡Están muy dulces!', en: 'The tangerines are in season. They\'re very sweet!' },
  { w: 'paseante2', es: 'Llevo una lista de la compra muy larga. ¡Y no tengo bolsa!', en: 'I\'ve got a very long shopping list. And I haven\'t got a bag!' },
  { w: 'vecino', es: 'Para el desayuno, tomo té con leche y pan con aceite.', en: 'For breakfast, I have tea with milk and bread with oil.' },
  { w: 'vecina', es: 'No pongas el queso en la nevera: ¡está mejor fuera!', en: 'Don\'t put the cheese in the fridge: it\'s better outside!' },
  { w: 'paseante', es: 'Mi madre siempre dice: «Come despacio y bebe mucha agua».', en: 'My mother always says: "Eat slowly and drink lots of water".' },
  { w: 'paseante2', es: 'Estoy esperando a mi novia. ¡Siempre llega tarde!', en: 'I\'m waiting for my girlfriend. She always arrives late!' },
  { w: 'vecino', es: '¿Cuánto cuestan los tomates hoy? ¡Están muy caros!', en: 'How much are the tomatoes today? They\'re very expensive!' },
  { w: 'vecina', es: 'Esta noche hago una tortilla de patatas. ¿Con cebolla? ¡Claro!', en: 'Tonight I\'m making a Spanish omelette. With onion? Of course!' },
  { w: 'paseante', es: 'Esta noche voy al cine con mis amigos. ¡Y después, a cenar!', en: 'Tonight I\'m going to the cinema with my friends. And afterwards, out for dinner!' },
  { w: 'paseante2', es: 'Los frutos secos son muy sanos, pero no comas demasiados.', en: 'Nuts are very healthy, but don\'t eat too many.' },
  { w: 'vecino', es: 'Mi hijo solo come comida rápida. ¡Qué desastre!', en: 'My son only eats fast food. What a disaster!' },
  { w: 'vecina', es: 'Hoy no cocino: ¡esta noche cenamos en el bar de Pablo!', en: 'I\'m not cooking today: tonight we\'re having dinner at Pablo\'s bar!' },
  { w: 'paseante', es: 'En mi país comemos mucho arroz. Aquí, mucho pan.', en: 'In my country we eat a lot of rice. Here, a lot of bread.' },
  { w: 'paseante2', es: 'Necesito un kilo de manzanas y dos kilos de patatas.', en: 'I need a kilo of apples and two kilos of potatoes.' },
];
const W6_AMB_SLOTS = ['w6amb0', 'w6amb1', 'w6amb2', 'w6amb3'];
// fills SCRIPTS.w6amb0..3 for one level: lines with your due / tapped words first, the rest at random
function w6Ambient(level) {
  const focus = getFocusWords(8);
  const slots = LEVELS[level].npcs.filter(n => /^w6amb/.test(n[2]));
  const pool = W6_AMBIENT.filter(l => slots.some(n => n[1] === l.w));
  const scored = shuffle(pool).map(l => { const hit = focusHit(l.es, focus); return { l, hit, s: hit ? 1 : 0 }; }).sort((a, b) => b.s - a.s);
  slots.forEach(([, id, key], i) => {
    const mine = scored.filter(x => x.l.w === id), x = mine[i % mine.length] || scored[i % scored.length];
    SCRIPTS[key] = [{ w: id, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W6_AMB_SLOTS.forEach((k, i) => { SCRIPTS[k] = [{ w: W6_AMBIENT[i].w, es: W6_AMBIENT[i].es, en: W6_AMBIENT[i].en }]; });

// ---------------- episodes (map) ----------------
const WORLD6 = {
  n: 6, unit: 6, es: 'Mundo 6 · Vamos al mercado', en: 'World 6 · Let\'s go to the market',
  episodes: [
    { id: 'w6e1', es: 'La lista de la compra', en: 'The shopping list', icon: '🧺', x: 10, y: 56,
      play(done) { Stage.set('flat', ['h', 'z']); Dialogue.run(SCRIPTS.w6e1, done); } },
    { id: 'w6e2', es: 'Al mercado', en: 'To the market', icon: '🚶', x: 25, y: 24,
      play(done) { w6Ambient('w6calle'); Game.setScene(PlatformScene(LEVELS.w6calle, done)); } },
    { id: 'w6e3', es: 'En el mercado', en: 'At the market', icon: '🍅', x: 40, y: 56,
      play(done) { Stage.set('mercado', ['amparo', 'irene', 'h']); Dialogue.run(SCRIPTS.w6e3, done); } },
    { id: 'w6e4', es: 'El telescopio', en: 'The telescope', icon: '🔭', x: 55, y: 24,
      play(done) { Stage.set('azotea', ['manolo', 'amparo', 'h']); Dialogue.run(SCRIPTS.w6e4, done); } },
    { id: 'w6e5', es: 'La tortilla', en: 'The tortilla', icon: '🍳', x: 71, y: 56,
      play(done) { Stage.set('cocina', ['andres', 'martina', 'nico', 'h']); Dialogue.run(SCRIPTS.w6e5, done); } },
    { id: 'w6e6', es: 'La merienda', en: 'The afternoon snack', icon: '🎉', x: 87, y: 24,
      play(done) {
        Stage.set('azotea', ['amparo', 'manolo', 'irene', 'h']);
        Dialogue.run(SCRIPTS.w6e6, () => { w6Ambient('w6noche'); Game.setScene(PlatformScene(LEVELS.w6noche, () => (UI.clear(), Dialogue.run(SCRIPTS.w6end, () => { SAVE.gems[6] = true; persist(); done(); Screens.gem(6); })))); });
      } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  texts() {
    const out = [];
    for (const E of [W6_LISTA, W6_UNO, W6_MERCADOS]) {
      out.push([E.intro, E.who, 'escena'], [E.end, E.who, 'escena']);
      for (const R of E.rounds) {
        out.push([R.say, R.who || E.who, 'escena'], [R.yes, R.who || E.who, 'escena']);
        for (const t of R.things) { if (t.label) out.push([t.label, null, 'escena']); for (const l of t.sign || []) out.push([l, null, 'escena']); }
      }
    }
    for (const P of [W6_PUESTO, W6_CHARO_PAGO]) {
      if (P.intro) out.push([P.intro, P.who, 'puesto']);
      if (P.end) out.push([P.end, P.who, 'puesto']);
      for (const R of P.rounds) out.push([R.say, R.who || P.who, 'puesto'], [R.yes, R.who || P.who, 'puesto']);
      for (const it of P.items) out.push([it.label, null, 'puesto']);
    }
    const Tl = W6_TELE; out.push([Tl.intro, Tl.who, 'telescopio'], [Tl.end, Tl.who, 'telescopio']);
    for (const R of Tl.rounds) out.push([R.say, R.who || Tl.who, 'telescopio'], [R.yes, R.who || Tl.who, 'telescopio']);
    const C = W6_COCINA; out.push([C.intro, C.who, 'cocina'], [C.end, C.who, 'cocina']);
    for (const S of C.steps) out.push([S.say, C.who, 'cocina'], [S.yes, C.who, 'cocina']);
    for (const t of C.things) out.push([t.label, null, 'cocina']);
    const V = W6_RECETA; out.push([V.intro, V.who, 'video'], [V.end, V.who, 'video']);
    for (const c of V.cards) out.push([c.es, V.who, 'video'], [c.cap, null, 'video']);
    const F = W6_LISTA_FORM; out.push([F.labels.join(' · '), null, 'form'], [F.rows().map(r => r[1]).join(' · '), null, 'form']);
    return out;
  },
  // sentences only a kit ever says (wrong-answer replies): recorded, not counted as content
  speech() {
    const out = [[W6_LISTA.wrong, W6_LISTA.who], [W6_UNO.wrong, W6_UNO.who], [W6_MERCADOS.wrong, W6_MERCADOS.who],
      [W6_PUESTO.wrong, W6_PUESTO.who], [W6_PUESTO.over, W6_PUESTO.who], [W6_CHARO_PAGO.over, W6_CHARO_PAGO.who],
      ...[W6_PUESTO, W6_CHARO_PAGO].flatMap(P => P.rounds.map(R => [R.pay != null ? P.over : P.wrong, R.who || P.who])),
      [W6_COCINA.wrong, W6_COCINA.who], [W6_RECETA.again, W6_RECETA.who]];
    for (const q of W6_GENTE) out.push([W6_TELE.wrong.replace('{x}', q.doing), W6_TELE.who]);
    return out;
  },
  ambient: () => W6_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD6);

Object.assign(INLINE, {
  lista6: d => Escena(W6_LISTA, d),
  puesto6: d => Puesto(W6_PUESTO, d),
  uno6: d => Escena(W6_UNO, d),
  pago6: d => Puesto(W6_CHARO_PAGO, d),
  mercados6: d => Escena(W6_MERCADOS, d),
  telescopio6: d => Telescopio(W6_TELE, d),
  cocina6: d => Cocina(W6_COCINA, d),
  receta6: d => Secuencia(W6_RECETA, d),
});

// ---------------- grammar gem 6 ----------------
GEMS[6] = `
<p class="lead">Everything you used in World 6, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · What is happening now: estar + gerund</h3>
<table><tr><th></th><th>estar</th><th>+ gerund</th></tr>
<tr><td>yo</td><td><i>estoy</i></td><td rowspan="6"><b>-ar → -ando</b>: <i>comprando, mirando</i><br><b>-er / -ir → -iendo</b>: <i>comiendo, escribiendo</i></td></tr>
<tr><td>tú</td><td><i>estás</i></td></tr><tr><td>él / ella / usted</td><td><i>está</i></td></tr>
<tr><td>nosotros/as</td><td><i>estamos</i></td></tr><tr><td>vosotros/as</td><td><i>estáis</i></td></tr><tr><td>ellos / ellas / ustedes</td><td><i>están</i></td></tr></table>
<p><i>¿Qué estáis comprando?</i> → <i>Estamos comprando fruta.</i> · <i>Sergio está friendo churros.</i></p>
<p><b>Irregular gerunds</b> (you met every one of them today: at the market, on the telescope, in the kitchen):</p>
<table><tr><th>e → i</th><th>o → u</th><th>i → y</th><th>other</th></tr>
<tr><td><i>pedir → pidiendo</i><br><i>decir → diciendo</i><br><i>servir → sirviendo</i><br><i>seguir → siguiendo</i><br><i>mentir → mintiendo</i><br><i>vestir → vistiendo</i><br><i>venir → viniendo</i></td>
<td><i>dormir → durmiendo</i><br><i>morir → muriendo</i></td>
<td><i>leer → leyendo</i><br><i>oír → oyendo</i><br><i>ir → yendo</i><br><i>caer → cayendo</i><br><i>construir → construyendo</i></td>
<td><i>reír → riendo</i><br><i>freír → friendo</i></td></tr></table>
<p><b>Three uses:</b> right now (<i>Me estoy duchando.</i>) · these days (<i>Estos días estoy buscando piso.</i>) · an annoying habit with <i>siempre</i> (<i>¡Siempre estás mirando el móvil!</i>).</p>
<p><b>Reflexive verbs:</b> the pronoun goes before <i>estar</i> or on the end of the gerund: <i>Me estoy lavando las manos.</i> = <i>Estoy lavándome las manos.</i></p>
<h3>2 · Telling people what to do: the imperative</h3>
<table><tr><th></th><th>-ar (lavar)</th><th>-er (comer)</th><th>-ir (añadir)</th></tr>
<tr><td>tú</td><td><i>lava</i></td><td><i>come</i></td><td><i>añade</i></td></tr>
<tr><td>usted</td><td><i>lave</i></td><td><i>coma</i></td><td><i>añada</i></td></tr>
<tr><td>vosotros/as</td><td><i>lavad</i></td><td><i>comed</i></td><td><i>añadid</i></td></tr>
<tr><td>ustedes</td><td><i>laven</i></td><td><i>coman</i></td><td><i>añadan</i></td></tr></table>
<p><b>No + …</b> (the vowel swaps): <i>No toques la sartén.</i> · <i>No toquéis nada.</i> · <i>No comáis las patatas.</i> · <i>No pongas demasiada sal.</i></p>
<p><b>Irregular tú:</b> <i>ven</i> (venir) · <i>ve</i> (ir) · <i>sal</i> (salir) · <i>ten</i> (tener) · <i>di</i> (decir) · <i>haz</i> (hacer) · <i>pon</i> (poner) · <i>oye</i> (oír) · <i>sé</i> (ser): <i>¡Ten cuidado con el aceite!</i> · <i>¡Di «patata»!</i> · <i>¡Sé bueno, Toby!</i></p>
<p>Vowel change stays: <i>¡Cierra la nevera!</i> · <i>¡Vuelve, Zeta!</i> · <i>Fríe las patatas.</i></p>
<p><b>Pronouns:</b> on the end in a yes-command (<i>córtalas, siéntate, dale la vuelta, quítate el abrigo</i>), before the verb in a no-command (<i>No te sientes ahí.</i> · <i>No te preocupes.</i>).</p>
<p><b>Polite:</b> <i>¡Pasen, pasen! ¡Prueben el jamón!</i> (ustedes) · <i>Pruebe uno.</i> · <i>Siéntese, Amparo.</i> (usted).</p>
<h3>3 · At the market</h3>
<p><i>¿Qué le pongo?</i> (seller to you, polite) → <i>¿Me pone un kilo de tomates?</i> · <i>¿Algo más?</i> → <i>No, nada más, gracias. ¿Cuánto es todo?</i> · <i>Aquí tiene.</i></p>
<p>One thing: <i>¿Cuánto cuesta / vale la lechuga?</i> · two or more: <i>¿Cuánto cuestan / valen las mandarinas?</i> · <i>¿Puedo pagar con tarjeta?</i></p>
<p><b>Quantities:</b> <i>un kilo, medio kilo, 250 gramos, un litro, una docena</i> · <b>containers:</b> <i>una barra de pan, un cartón de leche, una lata de atún, un paquete de galletas</i>. Prices: <i>2,20 €</i> = <i>dos euros con veinte</i>.</p>
<p><b>One → many:</b> <i>la manzana roja → las manzanas rojas</i> · <i>el tomate grande → los tomates grandes</i>. <b>Not any:</b> <i>No queda ningún huevo.</i> · <i>No hay nada.</i> · <b>too much:</b> <i>demasiado café</i>.</p>
<p><b>Life in Spain:</b> every neighbourhood has its <i>mercado</i> with small stalls (<i>puestos</i>): fruit, meat, fish, eggs and cheese. Many close at lunchtime (from 3 to 5) and on Sundays. Before eating, you say <i>¡Buen provecho!</i> And the great debate: <i>tortilla con cebolla o sin cebolla</i>?</p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W6_DIRS = [{ id: 'izq', pic: '⬅️', label: 'la izquierda', x: 18, y: 50 }, { id: 'recto', pic: '⬆️', label: 'todo recto', x: 50, y: 50 }, { id: 'der', pic: '➡️', label: 'la derecha', x: 82, y: 50 }].map(t => Object.assign(t, { size: 2.4 }));
const W6_EXTRAS = {
  clues: [
    { id: 'w6c1', ep: 'w6e3', pic: '🐈‍⬛🐟', notes: [['Pepe, el pescadero: «Todos los sábados, un gato negro me roba un pescado».', 'Pepe, the fishmonger: "Every Saturday, a black cat steals a fish from me".'], ['Y Zeta lo mira todo, encima de las cajas.', 'And Zeta watches it all, on top of the boxes.']] },
    { id: 'w6c2', ep: 'w6e4', pic: '🔭🐈', notes: [['Con el telescopio: el gato negro lleva el pescado detrás del mercado. ¡Zeta lo está esperando!', 'Through the telescope: the black cat takes the fish behind the market. Zeta is waiting for him!'], ['¿Por qué le trae comida?', 'Why does he bring her food?']] },
    { id: 'w6c3', ep: 'w6e6', pic: '🐈🐟🐈‍⬛', notes: [['Detrás del mercado, Zeta come el pescado. El gato negro no come nada: solo mira.', 'Behind the market, Zeta eats the fish. The black cat eats nothing: he just watches.'], ['Zeta come mucho, duerme mucho... y Equis le trae comida. ¿Por qué?', 'Zeta eats a lot, sleeps a lot... and Equis brings her food. Why?']] },
  ],
  // ⭐ the boss: Manolo on the phone, with his telescope, guides you to Zeta
  boss: {
    who: 'manolo', bg: 'night', face: '📞', blur: true, track: { world: 6 },
    intro: 'Oye, {name}, ¿me oyes? Tienes que hacer tres cosas. ¡Escucha bien!', introEn: 'Hey, {name}, can you hear me? You have to do three things. Listen carefully!',
    wrong: 'No, no. ¡Escucha otra vez!', wrongEn: 'No, no. Listen again!',
    rounds: [
      { scene: 'night', say: 'El gato negro está yendo por la calle pequeña. Sal de la plaza y ve a la derecha. ¡No vayas a la izquierda!', en: 'The black cat is going down the little street. Leave the square and go right. Don\'t go left!',
        yes: '¡Eso es! Ahora estás al lado de los contenedores.', yesEn: 'That\'s it! Now you\'re next to the bins.', target: 'der', things: W6_DIRS },
      { scene: 'night', say: '¡Ten cuidado! ¡Viene una moto! Espera al lado del contenedor verde.', en: 'Be careful! A motorbike is coming. Wait next to the green bin.',
        yes: '¡Muy bien! La moto ya no está. ¡Ven, rápido!', yesEn: 'Very good! The motorbike has gone. Come, quick!', target: 'verde',
        things: [{ id: 'moto', pic: '🏍️', label: 'la moto', x: 14, y: 50 }, { id: 'verde', pic: '🟩🗑️', label: 'el contenedor verde', x: 38, y: 50 }, { id: 'azul', pic: '🟦🗑️', label: 'el contenedor azul', x: 62, y: 50 }, { id: 'farola', pic: '💡', label: 'la farola', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2 })) },
      { scene: 'night', say: 'Ahora ve a la puerta pequeña del mercado, detrás de los contenedores. ¡Y no hagas ruido!', en: 'Now go to the small door of the market, behind the bins. And don\'t make any noise!',
        yes: 'Sí, esa es. Ábrela... muy despacio.', yesEn: 'Yes, that\'s the one. Open it... very slowly.', target: 'puerta',
        things: [{ id: 'grande', pic: '🚪🚪', label: 'la puerta grande', x: 14, y: 50 }, { id: 'puerta', pic: '🚪', label: 'la puerta pequeña', x: 38, y: 50 }, { id: 'ventana', pic: '🪟', label: 'la ventana', x: 62, y: 50 }, { id: 'escalera', pic: '🪜', label: 'la escalera', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2 })) },
    ],
    end: '¡Muy bien, {name}! Ahora mira dentro. ¿Qué ves?', endEn: 'Very good, {name}! Now look inside. What can you see?',
  },
  // W4–8: one line, every option exactly 5 words
  diary: {
    title: ['Mi comida', 'My food'],
    intro: 'Tu diario: ¿qué comes? ¿Dónde haces la compra? Elige una frase.', introEn: 'Your diary: what do you eat? Where do you do your shopping? Choose one sentence.',
    slots: [
      { id: 'a', opts: [{ es: 'Hago la compra los sábados.', en: 'I do the shopping on Saturdays.' },
        { es: 'Como mucha fruta y verdura.', en: 'I eat lots of fruit and vegetables.' },
        { es: 'Cocino casi todos los días.', en: 'I cook almost every day.' }] },
    ],
  },
  favores: [
    { id: 'w6f1', after: 'w6e3', icon: '🧺', title: ['La cesta de Dolores', 'Dolores\'s basket'], who: 'dolores', bg: 'mercado', cast: ['dolores', 'h'], pay: 3,
      intro: [
        { w: 'dolores', es: '¡Hola, {name}! En el mercado hay mucha gente y hoy me duelen las rodillas: no puedo esperar. ¿Me haces la compra?', en: 'Hi, {name}! There are lots of people at the market and my knees hurt today: I can\'t wait. Will you do my shopping?', pic: '👵🏻🧺', ch: [
          { es: '¡Claro, Dolores! ¿Qué necesitas?', en: 'Of course, Dolores! What do you need?', r: [{ w: 'dolores', es: 'Escucha mi lista y toca las cosas. ¡Gracias!', en: 'Listen to my list and tap the things. Thanks!' }] }] },
      ],
      kits: [
        { kit: 'escena', def: { who: 'dolores', bg: 'mercado', scene: 'mercado', face: '🧺', pick: 3,
          wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.', yes: '¡Sí! Eso es.', yesEn: 'Yes! That\'s it.',
          pool: [
            { say: 'Necesito una barra de pan para el desayuno.', en: 'I need a loaf of bread for breakfast.', target: 'barra' },
            { say: 'Y un cartón de leche, por favor.', en: 'And a carton of milk, please.', target: 'carton' },
            { say: 'Para la cena, una lata de atún.', en: 'For dinner, a tin of tuna.', target: 'lata' },
            { say: 'Mi nieto viene el domingo: un paquete de galletas.', en: 'My grandson is coming on Sunday: a packet of biscuits.', target: 'galletas' },
            { say: 'Una docena de huevos. ¡No uno: doce!', en: 'A dozen eggs. Not one: twelve!', target: 'docena' },
            { say: 'Y doscientos cincuenta gramos de jamón.', en: 'And two hundred and fifty grams of ham.', target: 'jamon' },
          ].map(R => Object.assign(R, { things: W6_COSAS })) } },
        { kit: 'puesto', def: { who: 'charo', face: '🥚', bg: 'mercado', board: '🥚🧀 CHARO · HUEVOS Y QUESOS', items: [], charge: false,
          over: '¡Uy! Es demasiado.', overEn: 'Oops! That\'s too much.', wrong: 'No, eso no.', wrongEn: 'No, not that.',
          rounds: [{ say: 'Es la compra de Dolores, ¿verdad? Son seis euros con setenta.', en: 'It\'s Dolores\'s shopping, isn\'t it? That\'s six euros seventy.', pay: 670,
            yes: '¡Gracias! Y saludos a Dolores.', yesEn: 'Thanks! And say hello to Dolores.' }] } },
      ],
      thanks: [{ w: 'dolores', es: '¡Qué bien! Ya tengo todo. Aquí tienes tres euros. ¡Eres un sol!', en: 'Great! I\'ve got everything now. Here are three euros. You\'re a star!', pic: '💶' }],
      again: [{ w: 'dolores', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
    { id: 'w6f2', after: 'w6e4', icon: '🧁', title: ['El manual de los sueños', 'The dream manual'], who: 'hiro', bg: 'night', pay: 2,
      intro: [
        { w: 'hiro', es: 'Hola, {name}. Esta semana no duermo bien: ¡sueño con pasteles todos los días! ¿Me ayudas?', en: 'Hi, {name}. I\'m not sleeping well this week: I dream about cakes every day! Will you help me?', pic: '😴🧁', ch: [
          { es: '¡Claro! ¿Qué te pasa?', en: 'Of course! What\'s the matter?', r: [{ w: 'hiro', es: 'Tengo un libro: «El manual de los sueños». Escucha los consejos y ordena las palabras.', en: 'I\'ve got a book: "The dream manual". Listen to the advice and put the words in order.', pic: '📖' }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'hiro', items: [
        { es: 'No tomes café por la tarde.', en: 'Don\'t drink coffee in the afternoon.' },
        { es: 'Duerme ocho horas.', en: 'Sleep eight hours.' },
        { es: 'No mires el móvil en la cama.', en: 'Don\'t look at your phone in bed.' },
      ] } }],
      thanks: [{ w: 'hiro', es: '¡Gracias! Hoy duermo ocho horas... y sin pasteles. Ja, ja. Aquí tienes dos euros.', en: 'Thanks! Today I\'ll sleep eight hours... and without cakes. Ha ha. Here are two euros.', pic: '💶' }],
      again: [{ w: 'hiro', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
  ],
  postcards: [
    { id: 'sanfernando', ep: 'w6e2', place: 'El Mercado de San Fernando', icon: '🧺', pin: [20, 32], bg: 'mercado', board: '🧺 MERCADO DE SAN FERNANDO', cast: ['amparo', 'irene', 'h'], es: 'El Mercado de San Fernando, en Lavapiés. ¡Fruta, verdura y pescado fresco!', en: 'The San Fernando Market, in Lavapiés. Fruit, vegetables and fresh fish!' },
    { id: 'pepe', ep: 'w6e3', place: 'El puesto de Pepe', icon: '🐟', pin: [10, 46], bg: 'mercado', board: '🐟 PESCADERÍA PEPE', cast: ['pepe', 'h'], es: 'El puesto de Pepe. ¡El mejor pescado de Madrid!', en: 'Pepe\'s stall. The best fish in Madrid!' },
    { id: 'merienda', ep: 'w6e6', place: 'La merienda en la terraza', icon: '🎉', pin: [8, 78], bg: 'azotea', cast: ['amparo', 'manolo', 'irene', 'h'], es: 'La merienda en la terraza de Amparo. ¡Mi primera tortilla de patatas!', en: 'The afternoon snack on Amparo\'s terrace. My first Spanish omelette!' },
  ],
};
WORLD6.extras = W6_EXTRAS;
{ const t = WORLD6.texts, s = WORLD6.speech; WORLD6.texts = () => [...t.call(WORLD6), ...extrasTexts(W6_EXTRAS)]; WORLD6.speech = () => [...s.call(WORLD6), ...extrasSpeech(W6_EXTRAS)]; }
INLINE.boss6 = d => Escena(W6_EXTRAS.boss, d);
INLINE.diario6 = d => Diario.build(6, d);

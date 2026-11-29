// ===== worlds/w2.js: World 2 · Mi casa y mi barrio (Unidad 2) — all Spanish lives here =====
// Day 2 in Madrid: Zeta runs off with the «Se alquila piso» flyer; flat-hunting in Lavapiés; the empadronamiento;
// Zeta is found at the neighbours' party on the roof terrace. Grammar: hay / está, articles, muy / mucho,
// ir a + place / ir en + transport, poder + infinitive, position words. Rules: A1 Spain Spanish, every line has `en`.
'use strict';

Object.assign(CHARS, {
  julian: { n: 'Julián', e: '👴🏻', v: 'alvaro_lo', c: '#6e4b33' },
  irene: { n: 'Irene', e: '👩🏻‍🦰', v: 'ximena_lo', c: '#e67e22' },
  amparo: { n: 'Amparo', e: '👵🏼', v: 'elvira_lo', c: '#8e44ad' },
  toby: { n: 'Toby', e: '🐕', v: 'alvaro_lo', c: '#a0522d' },
  martina: { n: 'Martina', e: '👧🏻', v: 'ximena_hi', c: '#ff69b4' },
  nuria: { n: 'Nuria', e: '👩🏻‍⚕️', v: 'elvira_hi', c: '#27ae60' },
  sergio: { n: 'Sergio', e: '👨🏻‍🍳', v: 'alvaro_hi', c: '#f5f5f5' },
  hector: { n: 'Héctor', e: '🧔🏽', v: 'alvaro_lo', c: '#7f8c8d' },
  yolanda: { n: 'Yolanda', e: '👩🏽‍🔧', v: 'ximena_lo', c: '#2980b9' },
  raul: { n: 'Raúl', e: '🚴🏽', v: 'alvaro_hi', c: '#f1c40f' },
  samir: { n: 'Samir', e: '👨🏽‍🦱', v: 'alvaro_lo', c: '#16a085' },
  pili: { n: 'Pili', e: '👩🏼‍🦳', v: 'elvira_lo', c: '#d4e6f1' },
  carlos: { n: 'Carlos', e: '👨🏿‍✈️', v: 'alvaro_lo', c: '#1a5276' },
  vecino: { n: 'Vecino', e: '🧑🏻', v: 'alvaro_hi', c: '#5b7bd5' },
  vecina: { n: 'Vecina', e: '👩🏾', v: 'ximena_lo', c: '#c0392b' },
  vecina2: { n: 'Vecina', e: '👵🏽', v: 'elvira_lo', c: '#7d3c98' },
});

// ---------------- Episode 1 · El anuncio (Bar Pablo, 08:30) ----------------
SCRIPTS.w2e1 = [
  { stage: ['bar', ['pablo', 'h', 'z']] },
  { w: 'n', es: 'Madrid. Es el segundo día. Son las ocho y media de la mañana.', en: 'Madrid. It\'s the second day. It\'s half past eight in the morning.' },
  { w: 'pablo', es: '¡Buenos días, {name}! ¿Qué tal la noche?', en: 'Good morning, {name}! How was the night?', ch: [
    { es: 'Muy bien, gracias.', en: 'Very good, thanks.', r: [{ w: 'pablo', es: '¡Me alegro!', en: 'I\'m glad!' }] },
    { es: 'Regular. ¡Tengo sueño!', en: 'So-so. I\'m sleepy!', r: [{ w: 'pablo', es: '¿Sueño? ¡Un café, rápido!', en: 'Sleepy? A coffee, quick!' }] },
  ] },
  { w: 'pablo', es: '¿Qué desayunas? Hay café con leche, zumo de naranja y tostadas.', en: 'What will you have for breakfast? There\'s white coffee, orange juice and toast.', pic: '☕🍊🍞', ch: [
    { es: 'Un café con leche y una tostada, por favor.', en: 'A white coffee and a piece of toast, please.', pay: 3.3, r: [{ w: 'pablo', es: '¡Aquí tienes! Son tres euros con treinta.', en: 'Here you are! That\'s three euros thirty.', pic: '☕🍞' }] },
    { es: 'Un zumo de naranja, por favor.', en: 'An orange juice, please.', pay: 2.5, r: [{ w: 'pablo', es: '¡Aquí tienes! Son dos euros con cincuenta.', en: 'Here you are! That\'s two euros fifty.', pic: '🍊' }] },
    { es: 'Un vaso de agua, por favor. ¡Tengo sed!', en: 'A glass of water, please. I\'m thirsty!', r: [{ w: 'pablo', es: 'Claro. Un vaso de agua: ¡gratis!', en: 'Sure. A glass of water: free!', pic: '🥛' }] },
  ] },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'n', es: 'Zeta está debajo de la mesa, con el papel de ayer: «Se alquila piso».', en: 'Zeta is under the table, with yesterday\'s piece of paper: "Flat for rent".', pic: '🐈📄' },
  { w: 'pablo', es: '¡El anuncio! Buscas un piso para el empadronamiento, ¿no?', en: 'The advert! You\'re looking for a flat for the registration, aren\'t you?' },
  { w: 'h', es: 'Sí. Necesito un piso. ¡Y Zeta necesita una casa!', en: 'Yes. I need a flat. And Zeta needs a home!' },
  { w: 'pablo', es: 'Mira: en mi móvil hay una aplicación de pisos. Hay muchos anuncios.', en: 'Look: on my phone there\'s a flat app. There are lots of adverts.', pic: '📲' },
  { w: 'pablo', es: '¿Cuánto dinero tienes al mes para el alquiler?', en: 'How much money do you have a month for the rent?', ch: [
    { es: 'Unos seiscientos euros al mes.', en: 'About six hundred euros a month.', r: [{ w: 'pablo', es: 'Vale. Con seiscientos euros, puedes alquilar una habitación en un piso compartido.', en: 'OK. With six hundred euros, you can rent a room in a shared flat.' }] },
    { es: '¿Cien euros?', en: 'A hundred euros?', again: true, r: [{ w: 'pablo', es: '¿Cien euros al mes? ¡Ja, ja! En Madrid no. Con cien euros, ¡una habitación para Zeta!', en: 'A hundred euros a month? Ha ha! Not in Madrid. With a hundred euros, a room for Zeta!' }] },
  ] },
  { stage: ['bar', ['maria', 'h', 'paco']] },
  { w: 'maria', es: '¡Hola! Perdona, ¿eres amig{o|a} de Pablo? Me llamo María. ¿Y tú? ¿Cómo te llamas?', en: 'Hi! Excuse me, are you a friend of Pablo\'s? My name is María. And you? What\'s your name?' },
  { w: 'h', es: 'Me llamo {name}. ¡Encantad{o|a}!', en: 'My name is {name}. Nice to meet you!' },
  { w: 'maria', es: 'Soy colombiana, de Bogotá. Soy cocinera. Trabajo en un restaurante de doce a cuatro y de ocho a doce.', en: 'I\'m Colombian, from Bogotá. I\'m a cook. I work in a restaurant from twelve to four and from eight to twelve.' },
  { w: 'maria', es: '¿Y tú? ¿De dónde eres? ¿A qué te dedicas?', en: 'And you? Where are you from? What do you do?', ch: [{ es: 'Soy {nat}. Soy {job}.', en: 'I\'m {nat}. I\'m a/an {job}.' }] },
  { w: 'paco', es: 'Yo soy Paco. Soy taxista: voy por Madrid en taxi todo el día.', en: 'I\'m Paco. I\'m a taxi driver: I go around Madrid by taxi all day.', pic: '🚕' },
  { w: 'paco', es: '¿Y vosotros? ¿Cómo vais al trabajo?', en: 'And you two? How do you get to work?' },
  { w: 'maria', es: 'Yo voy al restaurante en metro. Es muy rápido.', en: 'I go to the restaurant by metro. It\'s very fast.', pic: '🚇' },
  { w: 'h', es: 'Yo voy a pie. ¡No tengo coche!', en: 'I go on foot. I haven\'t got a car!' },
  { w: 'paco', es: '¿A pie? ¿En bici? ¿A caballo? ¡No! En Madrid, en taxi. Mi madre no va en tren, ni en avión, ni en barco: va en taxi... ¡en mi taxi! Ja, ja.', en: 'On foot? By bike? On horseback? No! In Madrid, by taxi. My mother doesn\'t go by train, or by plane, or by boat: she goes by taxi... in my taxi! Ha ha.' },
  { w: 'paco', es: 'De aquí a Lavapiés hay cinco minutos en taxi. Mira las motos: ¡en Madrid hay muchas!', en: 'From here to Lavapiés it\'s five minutes by taxi. Look at the motorbikes: there are lots of them in Madrid!', pic: '🛵' },
  { w: 'maria', es: 'Yo también busco piso: un estudio, cerca del metro. ¡Los pisos de Madrid son muy caros!', en: 'I\'m looking for a flat too: a studio, near the metro. Flats in Madrid are very expensive!' },
  { w: 'paco', es: 'Y yo busco un piso para mi madre. Tiene noventa años: ¡necesita ascensor!', en: 'And I\'m looking for a flat for my mother. She\'s ninety: she needs a lift!' },
  { stage: ['bar', ['pablo', 'h', 'maria', 'paco']] },
  { w: 'pablo', es: '¿Habláis de pisos? ¡Mirad mi aplicación: podéis buscar piso aquí!', en: 'Are you (all) talking about flats? Look at my app: you can look for a flat here!' },
  { w: 'pablo', es: 'Pero primero, Paco y María. ¡Vamos a ver los anuncios!', en: 'But first, Paco and María. Let\'s look at the adverts!' },
  { run: 'anuncios' },
  { stage: ['bar', ['pablo', 'h', 'maria']] },
  { stage: ['bar', ['pablo', 'h', 'maria', 'paco']] },
  { w: 'paco', es: '¿Y tú y Zeta? ¿Vais a ver la habitación hoy?', en: 'And you and Zeta? Are you going to see the room today?', ch: [{ es: '¡Sí, hoy!', en: 'Yes, today!' }] },
  { w: 'maria', es: '¿Y el estudio de Tetuán está amueblado? ¿Y cuánto es el alquiler?', en: 'And is the studio in Tetuán furnished? And how much is the rent?' },
  { w: 'pablo', es: 'Sí, está amueblado. Y el alquiler es de setecientos ochenta euros al mes.', en: 'Yes, it\'s furnished. And the rent is seven hundred and eighty euros a month.' },
  { stage: ['bar', ['pablo', 'h', 'z']] },
  { w: 'pablo', es: '¡Esa habitación es muy bonita! Llama al número del anuncio.', en: 'That room is really nice! Call the number on the advert.' },
  { run: 'telJulian' },
  { w: 'julian', es: '¿Sí? ¿Dígame?', en: 'Hello? (on the phone)' },
  { w: 'h', es: 'Buenos días. Llamo por el anuncio de la habitación.', en: 'Good morning. I\'m calling about the advert for the room.', tu: 1 },
  { w: 'julian', es: '¡Ah, sí! La habitación está en la calle de las Flores, número doce, tercero B.', en: 'Ah, yes! The room is at number twelve, Calle de las Flores, third floor, B.', rate: 1.6, ch: [
    { es: 'Perdone, no entiendo. ¿Puede hablar más despacio, por favor?', en: 'Sorry, I don\'t understand. Can you speak more slowly, please? (formal)', r: [{ w: 'julian', es: 'Perdone. Calle de las Flores... número doce... tercero B.', en: 'Sorry. Calle de las Flores... number twelve... third floor, B.', rate: 0.75 }] },
  ] },
  { w: 'h', es: '¿Cuánto es el alquiler? ¿Y hay ascensor?', en: 'How much is the rent? And is there a lift?', tu: 1 },
  { w: 'julian', es: 'Quinientos cincuenta euros al mes. Y sí, hay ascensor. ¿Cómo se llama usted?', en: 'Five hundred and fifty euros a month. And yes, there\'s a lift. What\'s your name? (formal)' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.' },
  { w: 'julian', es: '¿Cómo se escribe?', en: 'How do you spell it? (formal)' },
  { w: 'h', es: '{spellName}.', en: '(you spell your name, letter by letter)' },
  { w: 'julian', es: '¿Puede repetir, por favor? Hay mucho ruido.', en: 'Can you repeat, please? It\'s very noisy. (formal)' },
  { w: 'h', es: '{spellName}.', en: '(you spell your name again)' },
  { w: 'julian', es: 'Gracias. Yo me llamo Julián y me apellido Moreno. ¿Puede venir usted hoy a las diez?', en: 'Thank you. My name is Julián and my surname is Moreno. Can you come today at ten? (formal)' },
  { w: 'h', es: 'Sí, claro. A las diez. ¡Muchas gracias!', en: 'Yes, of course. At ten. Thank you very much!' },
  { w: 'n', es: 'Fuera del bar, en la puerta, hay un perro.', en: 'Outside the bar, at the door, there\'s a dog.', pic: '🐕' },
  { w: 'toby', es: '¡Guau! ¡Guau!', en: 'Woof! Woof!' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { stage: ['bar', ['pablo', 'h']] },
  { w: 'n', es: '¡Oh, no! Zeta corre a la calle... ¡con el anuncio!', en: 'Oh no! Zeta runs into the street... with the advert!', clue: 'w2c1' },
  { w: 'pablo', es: '¡Corre, {name}! La calle de las Flores está en Lavapiés, en el centro de Madrid, muy cerca. Puedes ir a pie.', en: 'Run, {name}! Calle de las Flores is in Lavapiés, in the centre of Madrid, very close. You can go on foot.' },
  { w: 'pablo', es: 'Y mañana, tú y Zeta podéis desayunar aquí otra vez.', en: 'And tomorrow you and Zeta can have breakfast here again.' },
  { w: 'h', es: '¡Gracias, Pablo! ¡Hasta luego!', en: 'Thanks, Pablo! See you later!' },
];

// Anuncios: three people, three needs, real-style flat adverts
const W2_ADS = [
  { who: 'pablo', say: 'Paco busca un piso para su madre. Ella tiene noventa años: necesita un piso con ascensor o en la planta baja.', en: 'Paco is looking for a flat for his mother. She\'s ninety: she needs a flat with a lift or on the ground floor.',
    yes: '¡Sí! Un piso en la planta baja. ¡Perfecto para la madre de Paco!', yesEn: 'Yes! A ground-floor flat. Perfect for Paco\'s mother!',
    ads: [
      { pic: '🏢', title: ['Quinto piso sin ascensor', 'Fifth floor, no lift'], lines: [['Dos habitaciones', 'Two bedrooms'], ['Muy luminoso', 'Very bright'], ['Terraza grande', 'Big terrace']], price: ['Precio: 850 € al mes', 'Price: €850 a month'],
        say: 'Quinto piso sin ascensor. Dos habitaciones. Ochocientos cincuenta euros al mes.', no: '¿Un quinto sin ascensor? ¡Para la madre de Paco, no!', noEn: 'A fifth floor without a lift? Not for Paco\'s mother!' },
      { pic: '🏠', title: ['Piso en la planta baja', 'Ground-floor flat'], lines: [['Reformado', 'Renovated'], ['Dos habitaciones', 'Two bedrooms'], ['Cerca del metro', 'Near the metro']], price: ['Precio: 900 € al mes', 'Price: €900 a month'],
        say: 'Piso en la planta baja, reformado. Dos habitaciones. Novecientos euros al mes.', ok: true },
      { pic: '🛏️', title: ['Habitación en piso compartido', 'Room in a shared flat'], lines: [['Cuatro compañeros de piso', 'Four flatmates'], ['Todos son estudiantes', 'All of them are students'], ['Sexto piso con ascensor', 'Sixth floor with a lift']], price: ['Precio: 450 € al mes', 'Price: €450 a month'],
        say: 'Habitación en piso compartido, con cuatro estudiantes. Cuatrocientos cincuenta euros al mes.', no: '¿Con cuatro estudiantes? ¡Mucha música y mucha fiesta para una señora de noventa años!', noEn: 'With four students? Too much music and partying for a ninety-year-old lady!' },
    ] },
  { who: 'pablo', say: 'Ahora, María. María quiere vivir sola, en un estudio amueblado. Y la fianza: un mes, no más.', en: 'Now, María. María wants to live alone, in a furnished studio. And the deposit: one month, no more.',
    yes: '¡Muy bien! Un estudio amueblado, con cocina americana. ¡Y la fianza es de un mes!', yesEn: 'Very good! A furnished studio, with an open-plan kitchen. And the deposit is one month!',
    ads: [
      { pic: '📦', title: ['Estudio sin muebles', 'Unfurnished studio'], lines: [['Zona: Chamberí', 'Area: Chamberí'], ['Fianza: un mes', 'Deposit: one month'], ['Gastos no incluidos', 'Bills not included']], price: ['Precio: 700 € al mes', 'Price: €700 a month'],
        say: 'Estudio sin muebles en Chamberí. Setecientos euros al mes.', no: 'No está amueblado: no hay cama, no hay sofá... ¡No hay nada!', noEn: 'It isn\'t furnished: there\'s no bed, no sofa... There\'s nothing!' },
      { pic: '🏡', title: ['Estudio amueblado', 'Furnished studio'], lines: [['Fianza: tres meses', 'Deposit: three months'], ['Armario empotrado', 'Built-in wardrobe'], ['Gastos incluidos', 'Bills included']], price: ['Precio: 750 € al mes', 'Price: €750 a month'],
        say: 'Estudio amueblado. Setecientos cincuenta euros al mes. Fianza: tres meses.', no: '¿Tres meses de fianza? ¡Es mucho dinero!', noEn: 'Three months\' deposit? That\'s a lot of money!' },
      { pic: '🏠', title: ['Estudio amueblado', 'Furnished studio'], lines: [['Cocina americana', 'Open-plan kitchen'], ['Fianza: un mes', 'Deposit: one month'], ['Zona: Tetuán, cerca del metro', 'Area: Tetuán, near the metro']], price: ['Precio: 780 € al mes', 'Price: €780 a month'],
        say: 'Estudio amueblado, con cocina americana. Setecientos ochenta euros al mes. Fianza: un mes.', ok: true },
    ] },
  { who: 'pablo', say: 'Y tú: necesitas una habitación no muy cara, con los gastos incluidos. ¡Y con animales: sí!', en: 'And you: you need a room that isn\'t very expensive, with bills included. And pets allowed!',
    yes: '¡Sí! Quinientos cincuenta euros, gastos incluidos... ¡y Zeta puede vivir aquí!', yesEn: 'Yes! Five hundred and fifty euros, bills included... and Zeta can live here!',
    ads: [
      { pic: '🏙️', title: ['Piso de tres habitaciones', 'Three-bedroom flat'], lines: [['Muy grande, con terraza', 'Very big, with a terrace'], ['Ascensor', 'Lift'], ['Fianza: dos meses', 'Deposit: two months']], price: ['Precio: 1.900 € al mes', 'Price: €1,900 a month'],
        say: 'Piso de tres habitaciones, muy grande. Mil novecientos euros al mes.', no: '¿Mil novecientos euros? ¡Es muy caro!', noEn: 'One thousand nine hundred euros? It\'s very expensive!' },
      { pic: '🛏️', title: ['Habitación en piso compartido', 'Room in a shared flat'], lines: [['Zona: Lavapiés', 'Area: Lavapiés'], ['Compartes la cocina y el baño', 'You share the kitchen and the bathroom'], ['Gastos incluidos', 'Bills included'], ['Animales: sí 🐈', 'Pets: yes 🐈']], price: ['Precio: 550 € al mes', 'Price: €550 a month'],
        say: 'Habitación en piso compartido, en Lavapiés. Quinientos cincuenta euros al mes, gastos incluidos. Animales: sí.', ok: true },
      { pic: '🛌', title: ['Habitación pequeña', 'Small room'], lines: [['Gastos no incluidos', 'Bills not included'], ['Animales: no 🚫', 'Pets: no 🚫'], ['Lejos del centro', 'Far from the centre']], price: ['Precio: 400 € al mes', 'Price: €400 a month'],
        say: 'Habitación pequeña, lejos del centro. Cuatrocientos euros al mes. Animales: no.', no: 'Es barata, pero... ¿animales, no? ¿Y Zeta?', noEn: 'It\'s cheap, but... no pets? What about Zeta?' },
    ] },
];

// ---------------- Episode 2 · El barrio (people in Lavapiés) ----------------
SCRIPTS.w2wei = [
  { w: 'wei', es: '¡Hola, {name}! Soy Wei, de la clase de español. Trabajo aquí, en el supermercado.', en: 'Hi, {name}! I\'m Wei, from the Spanish class. I work here, in the supermarket.', pic: '🛒' },
  { w: 'wei', es: 'El supermercado es bastante grande: hay pan, leche, zumo, fruta... ¡Y no es muy caro!', en: 'The supermarket is quite big: there\'s bread, milk, juice, fruit... And it isn\'t very expensive!' },
  { w: 'wei', es: '¿Una gata gris? ¡Sí! Está debajo de ese coche rojo. ¡Mira, allí!', en: 'A grey cat? Yes! She\'s under that red car. Look, over there!', pic: '🚗🐈' },
];
SCRIPTS.w2nuria = [
  { w: 'nuria', es: 'Buenos días. Soy Nuria, la farmacéutica. ¿Necesitas algo?', en: 'Good morning. I\'m Nuria, the pharmacist. Do you need anything?', pic: '💊', ch: [
    { es: 'No, gracias. Busco a mi gata.', en: 'No, thanks. I\'m looking for my cat.', r: [{ w: 'nuria', es: '¿Una gata? Mmm... No. Pero en este barrio hay muchos gatos.', en: 'A cat? Hmm... No. But there are lots of cats in this neighbourhood.' }] },
    { es: '¿Dónde está la calle de las Flores?', en: 'Where is Calle de las Flores?', r: [{ w: 'nuria', es: 'Está muy cerca: a diez minutos a pie, al lado del parque.', en: 'It\'s very close: ten minutes on foot, next to the park.' }] },
  ] },
  { w: 'nuria', es: 'Mi farmacia está al lado del supermercado. ¡Hasta luego!', en: 'My pharmacy is next to the supermarket. See you later!' },
];
SCRIPTS.w2omar = [
  { w: 'omar', es: '¡{name}! ¡Hola! Soy Omar, el panadero. Ahora trabajo aquí, en la panadería del barrio.', en: '{name}! Hi! I\'m Omar, the baker. Now I work here, in the neighbourhood bakery.', pic: '🥖' },
  { w: 'omar', es: '¿Una barra de pan? Es un euro.', en: 'A baguette? It\'s one euro.', ch: [
    { es: 'Sí, una barra de pan, por favor.', en: 'Yes, a baguette, please.', pay: 1, r: [{ w: 'omar', es: '¡Aquí tienes, en una bolsa! Pan muy rico, de esta mañana.', en: 'Here you are, in a bag! Really tasty bread, from this morning.', pic: '🥖👜' }] },
    { es: 'No, gracias.', en: 'No, thanks.', r: [{ w: 'omar', es: '¡Vale! Hasta luego.', en: 'OK! See you later.' }] },
  ] },
  { w: 'omar', es: '¿Zeta? Sí, una gata gris corre por la calle, delante de mi panadería.', en: 'Zeta? Yes, a grey cat is running down the street, in front of my bakery.' },
];
SCRIPTS.w2sergio = [
  { w: 'sergio', es: '¡Hola! Soy Sergio. Esta es mi churrería. ¿Te apetece un chocolate con churros?', en: 'Hi! I\'m Sergio. This is my churros shop. Do you fancy chocolate with churros?', pic: '🥨☕', ch: [
    { es: 'Sí, por favor. ¿Cuánto es?', en: 'Yes, please. How much is it?', pay: 3.5, r: [{ w: 'sergio', es: 'Son tres euros con cincuenta. ¡Aquí tienes! ¡Buen provecho!', en: 'That\'s three euros fifty. Here you are! Enjoy!', pic: '🥨' }] },
    { es: 'No, gracias. ¡Tengo calor!', en: 'No, thanks. I\'m hot!', r: [{ w: 'sergio', es: '¿Calor? ¡Pues un zumo de naranja! También hay zumo.', en: 'Hot? Then an orange juice! We have juice too.' }] },
  ] },
  { w: 'sergio', es: 'Abro muy temprano: a las seis de la mañana. ¡Los churros son para el desayuno!', en: 'I open very early: at six in the morning. Churros are for breakfast!' },
];
SCRIPTS.w2raul = [
  { w: 'raul', es: '¡Hola! Soy Raúl. Soy repartidor y voy en bici por todo Madrid.', en: 'Hi! I\'m Raúl. I\'m a delivery rider and I go all over Madrid by bike.', pic: '🚲' },
  { w: 'raul', es: 'En Madrid hay coches, taxis, motos, autobuses, patinetes... ¡y monopatines! Y tú, ¿cómo vas a la escuela de español?', en: 'In Madrid there are cars, taxis, motorbikes, buses, scooters... and skateboards! And you, how do you get to the Spanish school?', ch: [
    { es: 'Voy en metro.', en: 'I go by metro.', r: [{ w: 'raul', es: '¡El metro es muy rápido!', en: 'The metro is very fast!', pic: '🚇' }] },
    { es: 'Voy a pie.', en: 'I go on foot.', r: [{ w: 'raul', es: '¡Muy bien! Madrid a pie es muy bonito.', en: 'Very good! Madrid on foot is really nice.', pic: '🚶' }] },
    { es: 'Voy en bici, como tú.', en: 'I go by bike, like you.', r: [{ w: 'raul', es: '¡Genial! La bici es rápida y no es cara.', en: 'Great! Bikes are fast and they aren\'t expensive.', pic: '🚲' }] },
  ] },
];
SCRIPTS.w2hector = [
  { w: 'hector', es: 'Buenos días. Soy Héctor. En mi ferretería hay de todo para la casa: lámparas, llaves, bolsas...', en: 'Good morning. I\'m Héctor. In my hardware shop there\'s everything for the home: lamps, keys, bags...', pic: '🔨' },
  { w: 'hector', es: '¿Vives en el barrio?', en: 'Do you live in the neighbourhood?', ch: [
    { es: 'Todavía no. ¡Busco piso!', en: 'Not yet. I\'m looking for a flat!', r: [{ w: 'hector', es: '¡Ánimo! En este barrio hay muchos anuncios.', en: 'Good luck! There are lots of adverts in this neighbourhood.' }] },
    { es: 'No, vivo en el aeropuerto. ¡Ja, ja!', en: 'No, I live at the airport. Ha ha!', r: [{ w: 'hector', es: '¿En el aeropuerto? ¡Ja, ja! Muy gracioso.', en: 'At the airport? Ha ha! Very funny.' }] },
  ] },
  { w: 'hector', es: '¿Una gata gris? ¡Sí! Está encima de una moto... ¡Ay, ya no! ¡Corre muy rápido!', en: 'A grey cat? Yes! She\'s on top of a motorbike... Not any more! She runs really fast!', pic: '🏍️🐈' },
];
SCRIPTS.w2martina = [
  { w: 'martina', es: '¡Hola! Me llamo Martina. Tengo ocho años. Voy al colegio, ¡y llego tarde!', en: 'Hi! My name is Martina. I\'m eight. I\'m going to school, and I\'m late!', pic: '🎒' },
  { w: 'martina', es: 'En mi mochila hay un cuaderno, un libro, una goma y... ¡un regalo para mi profesora!', en: 'In my backpack there\'s a notebook, a book, a rubber and... a present for my teacher!', pic: '📓📕🎁' },
  { w: 'martina', es: 'En mi clase hay veinte alumnos: diez chicos y diez chicas. ¡Y una pizarra muy grande!', en: 'In my class there are twenty pupils: ten boys and ten girls. And a very big board!' },
  { w: 'martina', es: '¿Una gata gris? ¡Sí! Va a la calle de las Flores. ¡Yo vivo allí, con mi abuela!', en: 'A grey cat? Yes! She\'s going to Calle de las Flores. I live there, with my grandma!' },
];
SCRIPTS.w2samir = [
  { w: 'samir', es: 'Hola. Soy Samir. En mi papelería hay cuadernos, carpetas, gomas, mapas y diccionarios.', en: 'Hi. I\'m Samir. In my stationery shop there are notebooks, folders, rubbers, maps and dictionaries.', pic: '📎' },
  { w: 'samir', es: 'Es una papelería para los alumnos y los profesores del colegio. ¡Hay borradores para la pizarra!', en: 'It\'s a stationery shop for the pupils and teachers of the school. There are board erasers!' },
  { w: 'samir', es: '¿Necesitas un mapa del barrio? ¡Es gratis!', en: 'Do you need a map of the neighbourhood? It\'s free!', ch: [
    { es: 'Sí, gracias.', en: 'Yes, thanks.', r: [{ w: 'samir', es: 'Aquí tienes. Mira: aquí está la calle de las Flores, cerca del parque.', en: 'Here you are. Look: here\'s Calle de las Flores, near the park.', pic: '🗺️' }] },
    { es: 'No, gracias. Tengo el móvil.', en: 'No, thanks. I have my phone.', r: [{ w: 'samir', es: '¡Claro! Ahora todos miran el móvil. Ja, ja.', en: 'Of course! Everybody looks at their phone these days. Ha ha.' }] },
  ] },
];
SCRIPTS.w2pili = [
  { w: 'pili', es: '¡Hola! Soy Pili. Esta es mi lavandería. ¿Tienes lavadora en casa?', en: 'Hi! I\'m Pili. This is my launderette. Do you have a washing machine at home?', pic: '🧺', ch: [
    { es: 'No... ¡No tengo casa!', en: 'No... I don\'t have a home!', r: [{ w: 'pili', es: '¡Ja, ja! Pues aquí hay seis lavadoras para ti.', en: 'Ha ha! Well, here there are six washing machines for you.' }] },
    { es: 'No sé.', en: 'I don\'t know.', r: [{ w: 'pili', es: '¿No sabes? ¡Ja, ja! Bueno, aquí hay lavadoras para todos.', en: 'You don\'t know? Ha ha! Well, here there are washing machines for everyone.' }] },
  ] },
];
SCRIPTS.w2yolanda = [
  { w: 'yolanda', es: 'Buenos días. Soy Yolanda. En mi tienda de muebles hay sofás, camas, sillas, mesas y armarios.', en: 'Good morning. I\'m Yolanda. In my furniture shop there are sofas, beds, chairs, tables and wardrobes.', pic: '🛋️' },
  { w: 'yolanda', es: '¿Buscas muebles?', en: 'Are you looking for furniture?', ch: [
    { es: 'Todavía no. Primero, un piso.', en: 'Not yet. First, a flat.', r: [{ w: 'yolanda', es: '¡Claro! Primero el piso y después los muebles.', en: 'Of course! First the flat and then the furniture.' }] },
    { es: '¿Tienes una cama para una gata?', en: 'Do you have a bed for a cat?', r: [{ w: 'yolanda', es: '¿Para una gata? ¡Ja, ja! Sí, una cama pequeña: doce euros.', en: 'For a cat? Ha ha! Yes, a small bed: twelve euros.', pic: '🐈🛏️' }] },
  ] },
];
SCRIPTS.w2ana = [
  { w: 'ana', es: '¡{name}! ¡Hola! ¿Cómo estás? Mira mi foto de esta mañana.', en: '{name}! Hi! How are you? Look at my photo from this morning.', pic: '📷' },
  { w: 'ana', es: 'Zeta está en la calle de las Flores, delante del número doce.', en: 'Zeta is in Calle de las Flores, in front of number twelve.', pic: '🖼️🐈' },
  { w: 'h', es: '¡El número doce! ¡Es el piso del anuncio!', en: 'Number twelve! That\'s the flat from the advert!' },
  { w: 'ana', es: '¿Sí? ¡Qué bien! ¿Y dónde vives ahora?', en: 'Really? Great! And where do you live now?', ch: [
    { es: 'No sé... ¡Busco piso!', en: 'I don\'t know... I\'m looking for a flat!' },
  ] },
  { w: 'ana', es: '¡Corre, rápido! Son las diez menos cinco. ¿Vas a pie o en bici?', en: 'Run, quick! It\'s five to ten. Are you going on foot or by bike?' },
  { w: 'h', es: 'A pie. La calle de las Flores está muy cerca.', en: 'On foot. Calle de las Flores is very close.' },
  { w: 'ana', es: 'Yo voy a Toledo en tren. ¡Hasta luego!', en: 'I\'m going to Toledo by train. See you later!', pic: '🚆' },
];

// ---------------- Episode 3 · El piso (10:00) ----------------
SCRIPTS.w2e3 = [
  { stage: ['flat', ['julian', 'h'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'Calle de las Flores, número doce. Son las diez en punto.', en: 'Number twelve, Calle de las Flores. It\'s ten o\'clock sharp.' },
  { w: 'julian', es: 'Buenos días. Soy Julián, el dueño del piso. ¿Es usted {name}?', en: 'Good morning. I\'m Julián, the owner of the flat. Are you {name}? (formal)' },
  { w: 'h', es: 'Sí, soy yo. Encantad{o|a}.', en: 'Yes, that\'s me. Nice to meet you.' },
  { w: 'julian', es: 'Encantado. El piso está en el tercero. Hay ascensor, pero... ¡no funciona! Lo siento.', en: 'Nice to meet you. The flat is on the third floor. There\'s a lift, but... it doesn\'t work! I\'m sorry.', pic: '🛗' },
  { w: 'h', es: '¡El barrio me gusta mucho!', en: 'I really like the neighbourhood!' },
  { w: 'julian', es: 'Mire: delante del edificio hay una parada de autobús. Y detrás del edificio está el metro.', en: 'Look: in front of the building there\'s a bus stop. And behind the building is the metro. (formal)', pic: '🚏🚇' },
  { w: 'h', es: '¿Y el piso está amueblado?', en: 'And is the flat furnished?' },
  { w: 'julian', es: 'Sí, está amueblado. Hay muebles en todas las habitaciones.', en: 'Yes, it\'s furnished. There\'s furniture in every room.' },
  { w: 'julian', es: 'Vamos a pie. ¡Uf! Tres plantas.', en: 'Let\'s walk. Phew! Three floors.' },
  { stage: ['flat', ['julian', 'h'], '3.º B · El pasillo'] },
  { w: 'julian', es: 'Aquí está. Mire: este es el pasillo. Es largo, ¿verdad? Y hay poca luz.', en: 'Here it is. Look: this is the hallway. It\'s long, isn\'t it? And there isn\'t much light. (formal)' },
  { stage: ['flat', ['julian', 'h'], 'El salón'] },
  { w: 'julian', es: 'A la derecha está el salón. Es muy luminoso: hay dos ventanas grandes.', en: 'On the right is the living room. It\'s very bright: there are two big windows.' },
  { w: 'julian', es: '¿Qué tal? ¿Tiene calor? ¿Tiene frío?', en: 'How are you? Are you hot? Are you cold? (formal)', ch: [
    { es: 'Tengo calor. ¿Puedo abrir la ventana?', en: 'I\'m hot. Can I open the window?', tu: 1, r: [{ w: 'julian', es: 'Sí, claro. Puede abrir la ventana.', en: 'Yes, of course. You can open the window.', pic: '🪟' }] },
    { es: 'Tengo frío. ¿Puedo poner la calefacción?', en: 'I\'m cold. Can I put the heating on?', r: [{ w: 'julian', es: '¿Frío? ¿Con este sol? ¡Ja, ja! Bueno, sí, puede.', en: 'Cold? With this sunshine? Ha ha! Well, yes, you can.', pic: '♨️' }] },
  ] },
  { w: 'julian', es: 'En el salón hay un sofá, un sillón, una mesa, cuatro sillas y una tele.', en: 'In the living room there\'s a sofa, an armchair, a table, four chairs and a TV.', pic: '🛋️🪑📺' },
  { w: 'julian', es: 'La tele está enfrente del sofá. Y la estantería está entre las dos ventanas.', en: 'The TV is opposite the sofa. And the bookcase is between the two windows.' },
  { w: 'julian', es: 'En el sofá hay tres cojines, y en la pared hay un cuadro.', en: 'On the sofa there are three cushions, and on the wall there\'s a picture.', pic: '🖼️' },
  { w: 'julian', es: 'No hay comedor: comen ustedes en el salón o en la cocina.', en: 'There\'s no dining room: you (both) eat in the living room or in the kitchen. (formal)' },
  { stage: ['flat', ['julian', 'h'], 'La cocina'] },
  { w: 'julian', es: 'Al final del pasillo está la cocina. No es muy grande, pero es muy práctica: tiene de todo.', en: 'At the end of the hallway is the kitchen. It isn\'t very big, but it\'s very practical: it has everything.' },
  { w: 'h', es: '¿Cómo se dice «fridge» en español?', en: 'How do you say "fridge" in Spanish?' },
  { w: 'julian', es: 'Nevera. La nevera.', en: 'Nevera. The fridge.' },
  { w: 'julian', es: 'Mire: aquí hay una nevera, un microondas y una lavadora.', en: 'Look: here there\'s a fridge, a microwave and a washing machine. (formal)', pic: '🧊♨️🧺' },
  { w: 'julian', es: 'La lavadora está debajo de la ventana. El microondas está encima de la nevera.', en: 'The washing machine is under the window. The microwave is on top of the fridge.' },
  { w: 'julian', es: 'Y el agua caliente está incluida, ¿eh? En el armario hay unas tazas y unos vasos.', en: 'And the hot water is included, you know. In the cupboard there are some cups and some glasses.' },
  { w: 'julian', es: '¿Tiene alguna pregunta?', en: 'Do you have any questions? (formal)', ch: [
    { es: 'Tengo sed. ¿Puedo beber un vaso de agua?', en: 'I\'m thirsty. Can I have a glass of water?', r: [{ w: 'julian', es: 'Claro. Los vasos están en el armario, a la izquierda.', en: 'Of course. The glasses are in the cupboard, on the left.', pic: '🥛' }] },
    { es: '¿Hay cerveza en la nevera?', en: 'Is there any beer in the fridge?', again: true, r: [{ w: 'julian', es: '¿Cerveza? ¡No, no! La nevera está vacía. ¡Ja, ja!', en: 'Beer? No, no! The fridge is empty. Ha ha!', pic: '🧊' }] },
  ] },
  { stage: ['flat', ['julian', 'h'], 'El baño'] },
  { w: 'julian', es: 'El baño está aquí, al lado de la cocina. Hay un lavabo, un espejo y una ducha.', en: 'The bathroom is here, next to the kitchen. There\'s a washbasin, a mirror and a shower.', pic: '🚰🪞🚿' },
  { w: 'julian', es: 'El baño es pequeño, pero muy bonito.', en: 'The bathroom is small, but very nice.' },
  { stage: ['flat', ['julian', 'h'], 'El dormitorio'] },
  { w: 'julian', es: 'Y este es el dormitorio: su habitación. Es bastante grande, ¿no?', en: 'And this is the bedroom: your room. It\'s quite big, isn\'t it? (formal)' },
  { w: 'julian', es: 'Hay una cama, un armario y un escritorio para su ordenador.', en: 'There\'s a bed, a wardrobe and a desk for your computer. (formal)', pic: '🛏️💻' },
  { w: 'julian', es: 'Pero no hay sillas, no hay lámparas... ¡y no hay almohada!', en: 'But there are no chairs, no lamps... and no pillow!' },
  { w: 'h', es: 'Está un poco oscura. ¿Puedo encender la luz?', en: 'It\'s a bit dark. Can I turn on the light?', pic: '💡' },
  { w: 'julian', es: 'Sí, puede. Mire: ahora la habitación está muy bonita.', en: 'Yes, you can. Look: now the room is really nice. (formal)' },
  { stage: ['flat', ['julian', 'irene', 'h'], 'El dormitorio'] },
  { w: 'julian', es: 'En la otra habitación vive una chica muy simpática. ¡Mire, aquí está!', en: 'A very nice young woman lives in the other room. Look, here she is! (formal)' },
  { w: 'irene', es: '¡Hola! ¿Eres {el|la} nuev{o|a} compañer{o|a} de piso?', en: 'Hi! Are you the new flatmate?' },
  { w: 'h', es: '¡Hola! Sí... bueno, ¡no sé! Me llamo {name}.', en: 'Hi! Yes... well, I don\'t know! My name is {name}.' },
  { w: 'irene', es: 'Yo soy Irene. Soy española, de Madrid. Soy profesora de música en un colegio: mis alumnos tienen diez años.', en: 'I\'m Irene. I\'m Spanish, from Madrid. I\'m a music teacher at a school: my pupils are ten.' },
  { w: 'irene', es: 'Mis alumnos son de muchos países: hay un niño marroquí y una niña iraní. ¡Y hablan mucho!', en: 'My pupils are from lots of countries: there\'s a Moroccan boy and an Iranian girl. And they talk a lot!' },
  { w: 'irene', es: 'Normalmente trabajo temprano: el colegio abre a las ocho. Hoy no trabajo.', en: 'I usually work early: the school opens at eight. I\'m not working today.' },
  { w: 'irene', es: 'Mis alumnos van al colegio en autobús. Yo no tengo coche: voy en bici. Mi hermano va en moto.', en: 'My pupils go to school by bus. I haven\'t got a car: I go by bike. My brother goes by motorbike.', pic: '🚲🛵' },
  { w: 'irene', es: 'Normalmente, a mediodía, como en el colegio con mis alumnos. Bebo demasiado café... ¡soy profesora! Ja, ja.', en: 'Usually, at lunchtime, I eat at school with my pupils. I drink too much coffee... I\'m a teacher! Ha ha.' },
  { w: 'irene', es: '¿Y tú? ¿Cuánto café bebes?', en: 'And you? How much coffee do you drink?', ch: [
    { es: 'Mucho, ¡como tú!', en: 'Lots, like you!' },
    { es: 'Poco. Bebo té.', en: 'Not much. I drink tea.' },
  ] },
  { w: 'irene', es: '¿Qué lenguas hablas?', en: 'What languages do you speak?', ch: [
    { es: 'Hablo un poco de español.', en: 'I speak a bit of Spanish.', r: [{ w: 'irene', es: 'Yo hablo español e inglés. En el colegio hablamos inglés con los alumnos.', en: 'I speak Spanish and English. At school we speak English with the pupils.' }] },
  ] },
  { w: 'irene', es: '¿Y cuántos años tienes? Yo tengo treinta y cuatro.', en: 'And how old are you? I\'m thirty-four.', ch: [{ es: 'Tengo {ageW} años.', en: 'I\'m {age}.' }] },
  { w: 'irene', es: 'Mi habitación también es mi despacho: trabajo en casa con el ordenador. No es muy grande, pero es muy bonita.', en: 'My room is also my study: I work from home on the computer. It isn\'t very big, but it\'s very nice.', pic: '💻' },
  { w: 'irene', es: 'En mi despacho hay una pizarra pequeña con un borrador, libros de música y un diccionario.', en: 'In my study there\'s a small whiteboard with a board rubber, music books and a dictionary.', pic: '📚' },
  { w: 'irene', es: 'En mi habitación hay una cómoda con cinco cajones... ¡y muchos discos!', en: 'In my room there\'s a chest of drawers with five drawers... and lots of records!', pic: '🗄️💿' },
  { w: 'irene', es: 'Compartimos la cocina, el salón y el baño. ¿Vale?', en: 'We share the kitchen, the living room and the bathroom. OK?', ch: [
    { es: '¡Vale!', en: 'OK!' },
  ] },
  { w: 'h', es: 'Una pregunta: ¿cuántas personas viven en el piso?', en: 'A question: how many people live in the flat?' },
  { w: 'irene', es: 'Dos: tú y yo. Vivimos dos personas... ¡y una gata! ¿Es verdad?', en: 'Two: you and me. Two people live here... and a cat! Is that true?' },
  { w: 'h', es: 'Sí. ¿Puedo tener una gata en el piso?', en: 'Yes. Can I have a cat in the flat?', pic: '🐈' },
  { w: 'julian', es: 'Sí, puede. Aquí los inquilinos pueden tener animales. Pero el perro de la vecina, Toby, no es muy amigo de los gatos.', en: 'Yes, you can. Tenants can have pets here. But the neighbour\'s dog, Toby, isn\'t very fond of cats. (formal)', pic: '🐕' },
  { w: 'julian', es: 'Ustedes pueden usar la lavadora y la terraza. ¿Y de dónde es usted?', en: 'You (both) can use the washing machine and the roof terrace. And where are you from? (formal)', ch: [{ es: 'Soy {nat}.', en: 'I\'m {nat}.' }] },
  { w: 'julian', es: '¿Y a qué se dedica?', en: 'And what do you do? (formal)', ch: [{ es: 'Soy {job}.', en: 'I\'m a/an {job}.' }] },
  { w: 'julian', es: '¿Tiene correo electrónico? Es para el contrato.', en: 'Have you got an email address? It\'s for the contract. (formal)', ch: [{ es: 'Sí, es {email}.', en: 'Yes, it\'s {email}.' }] },
  { w: 'julian', es: 'El alquiler es de quinientos cincuenta euros al mes, con los gastos incluidos: agua, luz e internet.', en: 'The rent is five hundred and fifty euros a month, bills included: water, electricity and internet.', pic: '🧾' },
  { w: 'julian', es: 'Y la fianza es de un mes: quinientos cincuenta euros más.', en: 'And the deposit is one month: five hundred and fifty euros more.', pic: '💰' },
  { w: 'h', es: '¿Qué significa «fianza»?', en: 'What does "fianza" mean?' },
  { w: 'julian', es: 'La fianza es dinero para el dueño: un mes de alquiler. Al final del contrato, el dinero es para usted otra vez.', en: 'The deposit is money for the owner: one month\'s rent. At the end of the contract, the money is yours again. (formal)' },
  { w: 'julian', es: '¿Qué me dice? ¿Alquila la habitación?', en: 'What do you say? Will you rent the room? (formal)', ch: [
    { es: '¡Sí! Alquilo la habitación.', en: 'Yes! I\'ll rent the room.', r: [{ w: 'julian', es: '¡Muy bien! Aquí tiene el contrato y la llave.', en: 'Very good! Here\'s the contract and the key. (formal)', pic: '📄🔑' }] },
    { es: 'Mmm... No sé.', en: 'Hmm... I don\'t know.', again: true, r: [{ w: 'julian', es: 'El piso es muy bonito, ¿no? ¡Y el metro está muy cerca!', en: 'The flat is very nice, isn\'t it? And the metro is very close!' }] },
  ] },
  { w: 'irene', es: '¡Bienvenid{o|a} a casa, {name}!', en: 'Welcome home, {name}!', do: () => { SAVE.hero.addr = 'C/ de las Flores, 12, 3.º B'; persist(); } },
  { w: 'n', es: 'Pero... ¿y Zeta?', en: 'But... what about Zeta?' },
  { w: 'irene', es: 'Mira: en el sofá hay pelos grises. ¿Son de tu gata?', en: 'Look: there are grey hairs on the sofa. Are they your cat\'s?', pic: '🛋️🐈' },
  { w: 'h', es: '¡Sí! Zeta está aquí, en el edificio. Pero ¿dónde?', en: 'Yes! Zeta is here, in the building. But where?' },
  { w: 'irene', es: 'Ahora tienes domicilio. ¡Puedes pedir cita previa para el empadronamiento!', en: 'Now you have an address. You can book an appointment for the registration!' },
  { w: 'h', es: '¡Es verdad! Mira: en la aplicación del Ayuntamiento hay una cita hoy, a la una y media.', en: 'That\'s true! Look: in the town hall app there\'s an appointment today, at half past one.', pic: '📲' },
  { w: 'irene', es: '¿Hoy? ¡Qué suerte!', en: 'Today? How lucky!' },
  { w: 'julian', es: 'Bueno, yo me voy. ¡Adiós y bienvenid{o|a}!', en: 'Well, I\'m off. Goodbye and welcome!' },
];

// ---------------- Episode 4 · Amuebla el piso (11:00) ----------------
SCRIPTS.w2e4 = [
  { stage: ['flat', ['irene', 'h'], 'El salón'] },
  { w: 'n', es: 'Son las once. Irene y {name} cambian los muebles de sitio.', en: 'It\'s eleven. Irene and {name} are moving the furniture around.', pic: '🛋️🪴📚' },
  { w: 'irene', es: 'Ahora los muebles están en el pasillo. ¡Hay demasiados muebles en el pasillo! ¿Puedes ayudarme con el salón y tu dormitorio?', en: 'Now the furniture is in the hallway. There\'s too much furniture in the hallway! Can you help me with the living room and your bedroom?' },
  { w: 'irene', es: 'Y en tu dormitorio hay pocos muebles: hay una silla, una lámpara y un espejo nuevos.', en: 'And in your bedroom there\'s little furniture: there\'s a new chair, lamp and mirror.' },
  { w: 'irene', es: 'Mira mi dibujo. Está sobre la mesa de la cocina.', en: 'Look at my drawing. It\'s on the kitchen table.', pic: '📝' },
  { w: 'irene', es: 'Yo digo dónde está cada mueble en el dibujo. Tú escuchas y pones los muebles.', en: 'I say where each piece of furniture is in the drawing. You listen and put the furniture there.' },
  { w: 'n', es: 'Toca un mueble y después toca el lugar. (También puedes arrastrar.)', en: 'Tap a piece of furniture and then tap the place. (You can also drag.)' },
  { run: 'amuebla' },
  { stage: ['flat', ['irene', 'h'], 'El dormitorio'] },
  { w: 'irene', es: '¡Qué bonito! Ahora el piso es una casa de verdad. Y tu mochila está debajo de la cama. ¡Ahora podemos descansar!', en: 'How nice! Now the flat is a real home. And your backpack is under the bed. Now we can rest!' },
  { w: 'irene', es: '¡Uf! Tengo las manos sucias... y tengo calor. Abro la ventana.', en: 'Phew! My hands are dirty... and I\'m hot. I\'ll open the window.', pic: '🙌🪟' },
  { w: 'irene', es: '¿Tienes hambre? Hay pizza en el microondas. Comemos en el salón. ¿Tienes sed? ¡Hace calor!', en: 'Are you hungry? There\'s pizza in the microwave. We\'ll eat in the living room. Are you thirsty? It\'s hot!', pic: '🍕' },
  { w: 'irene', es: '¿Y el agua? Está en la nevera. Y mira: en la pizarra de la cocina escribo la lista de la compra.', en: 'And the water? It\'s in the fridge. And look: I write the shopping list on the kitchen whiteboard.' },
  { w: 'irene', es: 'Ah, y no tenemos comedor, pero tenemos una mesa muy grande.', en: 'Oh, and we haven\'t got a dining room, but we\'ve got a very big table.' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'irene', es: '¿Un «miau»? ¿Arriba?', en: 'A "meow"? Upstairs?' },
  { w: 'h', es: '¿Qué hay arriba?', en: 'What\'s upstairs?' },
  { w: 'irene', es: 'Arriba está la terraza del edificio. Pero la puerta está cerrada. Amparo, la vecina del quinto, tiene la llave.', en: 'Upstairs is the building\'s roof terrace. But the door is locked. Amparo, the neighbour on the fifth floor, has the key.', pic: '🔑' },
  { w: 'h', es: '¿Y dónde está Amparo?', en: 'And where is Amparo?' },
  { w: 'irene', es: 'No está en casa. Está con su perro, Toby, en el parque. Y Toby se aburre en casa...', en: 'She isn\'t at home. She\'s at the park with her dog, Toby. And Toby gets bored at home...', pic: '🐕' },
  { w: 'irene', es: '¿Qué hora es? ¡Uy! ¡Son las doce y media! Tu cita es a la una y media de la tarde.', en: 'What time is it? Oops! It\'s half past twelve! Your appointment is at half past one in the afternoon.' },
  { w: 'irene', es: 'Primero, unas compras en el barrio: una barra de pan y un cuaderno. Toma una bolsa. Después, al Ayuntamiento. ¿Vale?', en: 'First, some shopping in the neighbourhood: a baguette and a notebook. Take a bag. Then, to the town hall. OK?', pic: '🛍️' },
  { w: 'h', es: '¡Vale! Vamos.', en: 'OK! Let\'s go.' },
];
// rooms: plan = seen from above; wall = seen from the front
const W2_ROOMS = [
  { name: 'El salón', view: 'plan', who: 'irene',
    intro: 'Primero, el salón. Mira: la tele, la ventana y la puerta ya están aquí.', introEn: 'First, the living room. Look: the TV, the window and the door are already here.',
    end: '¡El salón está muy bonito!', endEn: 'The living room looks really nice!',
    fixed: [{ id: 'tele', pic: '📺', name: 'la tele', x: 50, y: 13, size: 2.2 }, { id: 'ventana', pic: '🪟', name: 'la ventana', x: 85, y: 11, size: 2 }, { id: 'puerta', pic: '🚪', name: 'la puerta', x: 5, y: 50, size: 2.2 }],
    steps: [
      { item: { id: 'sofa', pic: '🛋️', name: 'el sofá', en: 'the sofa', size: 3.2 }, say: 'En el dibujo, el sofá está enfrente de la tele.', en: 'In the drawing, the sofa is opposite the TV.', spots: [[50, 80], [28, 15], [85, 55]], ok: 0 },
      { item: { id: 'alfombra', shape: 'rug', name: 'la alfombra', en: 'the rug' }, say: 'La alfombra está entre la tele y el sofá.', en: 'The rug is between the TV and the sofa.', spots: [[50, 47], [18, 84], [84, 84]], ok: 0, z: 1 },
      { item: { id: 'mesa', shape: 'table', name: 'la mesa', en: 'the table' }, say: 'La mesa está encima de la alfombra.', en: 'The table is on the rug.', spots: [[50, 47], [85, 34], [22, 26]], ok: 0, z: 2 },
      { item: { id: 'lampara', pic: '💡', name: 'la lámpara', en: 'the lamp', size: 1.8 }, say: 'La lámpara está a la derecha del sofá.', en: 'The lamp is to the right of the sofa.', spots: [[74, 82], [26, 82], [50, 28]], ok: 0 },
      { item: { id: 'planta', pic: '🪴', name: 'la planta', en: 'the plant', size: 2 }, say: 'La planta está a la izquierda del sofá.', en: 'The plant is to the left of the sofa.', spots: [[26, 82], [70, 15], [92, 64]], ok: 0 },
      { item: { id: 'estanteria', pic: '📚', name: 'la estantería', en: 'the bookcase', size: 2.2 }, say: 'La estantería está al lado de la puerta.', en: 'The bookcase is next to the door.', spots: [[9, 26], [90, 34], [66, 62]], ok: 0 },
      { item: { id: 'libro', pic: '📕', name: 'el libro', en: 'the book', size: 1.3 }, say: 'El libro está encima de la mesa.', en: 'The book is on the table.', spots: [[50, 45], [33, 56], [70, 13]], ok: 0, z: 4 },
    ] },
  { name: 'El dormitorio', view: 'wall', who: 'irene',
    intro: 'Ahora, tu dormitorio. Mira: aquí están la ventana y la puerta.', introEn: 'Now, your bedroom. Look: here are the window and the door.',
    end: '¡Tu dormitorio está muy bonito! Enciende la lámpara.', endEn: 'Your bedroom is really nice! Turn on the lamp.',
    fixed: [{ id: 'ventana', pic: '🪟', name: 'la ventana', x: 50, y: 24, size: 3 }, { id: 'puerta', pic: '🚪', name: 'la puerta', x: 93, y: 52, size: 3.4 }],
    steps: [
      { item: { id: 'cama', pic: '🛏️', name: 'la cama', en: 'the bed', size: 4 }, say: 'La cama está debajo de la ventana.', en: 'The bed is under the window.', spots: [[50, 74], [16, 74], [72, 74]], ok: 0 },
      { item: { id: 'mesilla', shape: 'nightstand', name: 'la mesilla', en: 'the bedside table' }, say: 'La mesilla está a la izquierda de la cama.', en: 'The bedside table is to the left of the bed.', spots: [[30, 79], [70, 79], [50, 94]], ok: 0 },
      { item: { id: 'lampara', pic: '💡', name: 'la lámpara', en: 'the lamp', size: 1.6 }, say: 'La lámpara está encima de la mesilla.', en: 'The lamp is on the bedside table.', spots: [[30, 71], [30, 94], [70, 71]], ok: 0, z: 4 },
      { item: { id: 'escritorio', shape: 'desk', name: 'el escritorio', en: 'the desk' }, say: 'El escritorio está a la izquierda, lejos de la puerta.', en: 'The desk is on the left, far from the door.', spots: [[11, 76], [80, 76]], ok: 0 },
      { item: { id: 'ordenador', pic: '💻', name: 'el ordenador', en: 'the computer', size: 1.5 }, say: 'El ordenador está encima del escritorio.', en: 'The computer is on the desk.', spots: [[11, 67], [11, 94], [50, 62]], ok: 0, z: 4 },
      { item: { id: 'silla', pic: '🪑', name: 'la silla', en: 'the chair', size: 1.8 }, say: 'La silla está delante del escritorio.', en: 'The chair is in front of the desk.', spots: [[16, 88], [70, 90], [50, 40]], ok: 0, z: 5 },
      { item: { id: 'armario', shape: 'wardrobe', name: 'el armario', en: 'the wardrobe' }, say: 'El armario está al lado de la puerta.', en: 'The wardrobe is next to the door.', spots: [[81, 58], [30, 40]], ok: 0 },
      { item: { id: 'mochila', pic: '🎒', name: 'la mochila', en: 'the backpack', size: 1.5 }, say: 'La mochila está debajo de la cama.', en: 'The backpack is under the bed.', spots: [[50, 89], [66, 92], [30, 94]], ok: 0, z: 1 },
      { item: { id: 'espejo', pic: '🪞', name: 'el espejo', en: 'the mirror', size: 1.6 }, say: 'El espejo está entre la ventana y la puerta.', en: 'The mirror is between the window and the door.', spots: [[70, 20], [28, 20]], ok: 0 },
    ] },
];

// ---------------- Episode 5 · Por el barrio (12:30) + el Ayuntamiento (13:30) ----------------
const W2_BARRIO = {
  home: [12, 91], thatIs: 'No, eso es',
  places: [
    { id: 'farmaciaA', pic: '💊', name: 'Farmacia', art: 'la farmacia', en: 'the pharmacy', x: 12, y: 16 },
    { id: 'super', pic: '🛒', name: 'Supermercado', art: 'el supermercado', en: 'the supermarket', x: 37, y: 16 },
    { id: 'cafeA', pic: '☕', name: 'Cafetería', art: 'la cafetería', en: 'the café', x: 63, y: 16 },
    { id: 'metro', pic: '🚇', name: 'Metro', art: 'el metro', en: 'the metro', x: 88, y: 16 },
    { id: 'panaderia', pic: '🥖', name: 'Panadería', art: 'la panadería', en: 'the bakery', x: 12, y: 49 },
    { id: 'parque', pic: '🌳', name: 'Parque', art: 'el parque', en: 'the park', x: 37, y: 49 },
    { id: 'papeleria', pic: '📎', name: 'Papelería', art: 'la papelería', en: 'the stationery shop', x: 63, y: 49 },
    { id: 'farmaciaB', pic: '💊', name: 'Farmacia', art: 'la otra farmacia', en: 'the other pharmacy', x: 88, y: 49 },
    { id: 'casa', pic: '🏠', name: 'Casa', art: 'tu casa', en: 'your home', x: 12, y: 82 },
    { id: 'cafeB', pic: '☕', name: 'Cafetería', art: 'la otra cafetería', en: 'the other café', x: 37, y: 82 },
    { id: 'ferreteria', pic: '🔨', name: 'Ferretería', art: 'la ferretería', en: 'the hardware shop', x: 63, y: 82 },
    { id: 'bus', pic: '🚏', name: 'Parada de autobús', art: 'la parada de autobús', en: 'the bus stop', x: 88, y: 82 },
  ],
  rounds: [
    { who: 'irene', target: 'panaderia', say: 'La panadería está a la izquierda del parque.', en: 'The bakery is to the left of the park.', yes: '¡Muy bien! Es la panadería de Omar. ¿Cuánto cuesta una barra de pan? ¡Un euro! A la bolsa.', yesEn: 'Very good! It\'s Omar\'s bakery. How much is a baguette? One euro! Into the bag.',
      trans: { say: 'Primero, el pan. La panadería está muy cerca de casa. ¿Cómo vas a la panadería?', en: 'First, the bread. The bakery is very close to home. How will you get to the bakery?', opts: [
        { pic: '🚶', es: 'Voy a pie.', en: 'I\'ll go on foot.', ok: true, r: '¡Claro! A pie, dos minutos.', rEn: 'Of course! On foot, two minutes.' },
        { pic: '🚗', es: 'Voy en coche.', en: 'I\'ll go by car.', r: '¿En coche? ¡Qué va! Está muy cerca.', rEn: 'By car? No way! It\'s very close.' },
        { pic: '✈️', es: 'Voy en avión.', en: 'I\'ll go by plane.', r: '¿En avión? ¡Ja, ja, ja! ¿A la panadería?', rEn: 'By plane? Ha ha ha! To the bakery?' } ] } },
    { who: 'irene', target: 'cafeA', say: 'Ahora, un café. Hay dos cafeterías. La cafetería de Sergio está entre el supermercado y el metro.', en: 'Now, a coffee. There are two cafés. Sergio\'s café is between the supermarket and the metro.',
      yes: '¡Sí! El café de Sergio es muy bueno. ¿Te apetece un café?', yesEn: 'Yes! Sergio\'s coffee is very good. Do you fancy a coffee?' },
    { who: 'irene', target: 'papeleria', say: 'Necesitas un cuaderno para la clase de español. La papelería está a la derecha del parque.', en: 'You need a notebook for the Spanish class. The stationery shop is to the right of the park.',
      yes: '¡Eso es! Hay cuadernos, carpetas, gomas y bolígrafos. ¿Cuánto cuesta este cuaderno? ¡Dos euros!', yesEn: 'That\'s it! There are notebooks, folders, rubbers and pens. How much is this notebook? Two euros!' },
    { who: 'irene', target: 'ferreteria', say: 'Ahora, una copia de la llave. ¿Dónde está la ferretería? Está enfrente de la papelería.', en: 'Now, a copy of the key. Where\'s the hardware shop? It\'s opposite the stationery shop.',
      yes: '¡Perfecto! Héctor hace la copia de la llave.', yesEn: 'Perfect! Héctor makes the copy of the key.' },
    { who: 'irene', target: 'farmaciaA', say: 'Hay dos farmacias. ¿Dónde está la farmacia de Nuria? Está a la izquierda del supermercado.', en: 'There are two pharmacies. Where\'s Nuria\'s pharmacy? It\'s to the left of the supermarket.',
      yes: '¡Sí! Hola, Nuria.', yesEn: 'Yes! Hi, Nuria.' },
    { who: 'irene', target: 'bus', say: 'La parada de autobús está al lado de la ferretería.', en: 'The bus stop is next to the hardware shop.', yes: '¡Muy bien! El autobús va al centro comercial.', yesEn: 'Very good! The bus goes to the shopping centre.',
      trans: { say: 'El sábado, el centro comercial. Está lejos y no hay metro, pero hay autobús. ¿Cómo vas al centro comercial?', en: 'On Saturday, the shopping centre. It\'s far and there\'s no metro, but there\'s a bus. How will you get to the shopping centre?', opts: [
        { pic: '🏍️', es: 'Voy en moto.', en: 'I\'ll go by motorbike.', r: '¿En moto? ¡Tú no tienes moto!', rEn: 'By motorbike? You don\'t have a motorbike!' },
        { pic: '🚌', es: 'Voy en autobús.', en: 'I\'ll go by bus.', ok: true, r: '¡Sí! El autobús es muy cómodo.', rEn: 'Yes! The bus is very comfortable.' },
        { pic: '🐎', es: 'Voy a caballo.', en: 'I\'ll go on horseback.', r: '¿A caballo? ¡Ja, ja! ¿Por Madrid?', rEn: 'On horseback? Ha ha! Through Madrid?' } ] } },
    { who: 'irene', target: 'metro', say: '¿Dónde está el metro? La estación está a la derecha de la cafetería de Sergio.', en: 'Where\'s the metro? The station is to the right of Sergio\'s café.', yes: '¡Corre! El metro es rápido. ¡Y mucha suerte con Carmen!', yesEn: 'Run! The metro is fast. And good luck with Carmen!',
      trans: { say: 'Es la una y diez. El Ayuntamiento está bastante lejos. ¿Cómo vas al Ayuntamiento?', en: 'It\'s ten past one. The town hall is quite far. How will you get to the town hall?', opts: [
        { pic: '🚶', es: 'Voy a pie.', en: 'I\'ll go on foot.', r: '¿A pie? ¡Son treinta minutos! Tu cita es a la una y media.', rEn: 'On foot? It\'s thirty minutes! Your appointment is at half past one.' },
        { pic: '⛴️', es: 'Voy en barco.', en: 'I\'ll go by boat.', r: '¿En barco? ¡En Madrid no hay mar! Ja, ja.', rEn: 'By boat? There\'s no sea in Madrid! Ha ha.' },
        { pic: '🚇', es: 'Voy en metro.', en: 'I\'ll go by metro.', ok: true, r: '¡Muy bien! En metro, quince minutos.', rEn: 'Very good! By metro, fifteen minutes.' } ] } },
  ],
};
SCRIPTS.w2e5 = [
  { stage: ['day', ['irene', 'h']] },
  { w: 'irene', es: 'Toma: un mapa del barrio para ti. Es de la papelería de Samir.', en: 'Here you are: a map of the neighbourhood for you. It\'s from Samir\'s stationery shop.', pic: '🗺️' },
  { w: 'irene', es: 'Mira el mapa del barrio. Nuestra casa está aquí, abajo, a la izquierda.', en: 'Look at the map of the neighbourhood. Our home is here, at the bottom, on the left.', pic: '🗺️' },
  { w: 'h', es: '¿Lavapiés se escribe con be o con uve?', en: 'Is Lavapiés spelt with a B or with a V?' },
  { w: 'irene', es: 'Con uve: ele, a, uve, a... ¡Lavapiés!', en: 'With a V: L, A, V, A... Lavapiés!' },
  { w: 'irene', es: 'El parque está en el centro del barrio. Podemos ir a pie: todo está cerca. Escucha y toca el lugar.', en: 'The park is in the middle of the neighbourhood. We can walk: everything is close. Listen and tap the place.' },
  { w: 'irene', es: 'En el barrio hay de todo: una frutería, una carnicería, una pescadería, una tienda de ropa... ¡Pero no hay centro comercial!', en: 'In the neighbourhood there\'s everything: a greengrocer\'s, a butcher\'s, a fishmonger\'s, a clothes shop... But there\'s no shopping centre!', pic: '🍎🥩🐟👕' },
  { run: 'barrio' },
  { stage: ['office', ['h'], '57'] },
  { w: 'n', es: 'El Ayuntamiento. Es la una y media de la tarde. Hay mucha gente... ¡otra vez!', en: 'The town hall. It\'s half past one in the afternoon. There are lots of people... again!', pic: '🎫' },
  { stage: ['office', ['carmen', 'h'], '57'] },
  { w: 'carmen', es: 'Buenos días. ¡Ah! ¿Usted otra vez? ¿Es {el|la} de la gata?', en: 'Good morning. Ah! You again? Are you the one with the cat? (formal)' },
  { w: 'h', es: '¡Sí! Y ahora tengo domicilio: una habitación en un piso de Lavapiés.', en: 'Yes! And now I have an address: a room in a flat in Lavapiés.' },
  { w: 'carmen', es: '¡Qué bien! Vamos a ver la hoja de empadronamiento.', en: 'Great! Let\'s look at the registration form.', do: () => Form.show() },
  { w: 'carmen', es: 'Nombre, apellidos, nacionalidad... Todo está aquí. Mucha gente viene sin cita, ¿sabe? Y ahora, ¿dónde vive usted? ¿Su domicilio?', en: 'First name, surname, nationality... It\'s all here. Lots of people come without an appointment, you know. And now, where do you live? Your address? (formal)' },
  { w: 'h', es: 'Calle de las Flores, número doce, tercero B.', en: 'Number twelve, Calle de las Flores, third floor, B.' },
  { w: 'carmen', es: '¿Y vive usted sol{o|a}?', en: 'And do you live alone? (formal)', ch: [
    { es: 'No, comparto piso con Irene.', en: 'No, I share a flat with Irene.', r: [{ w: 'carmen', es: 'Muy bien. ¿Tiene el contrato de alquiler?', en: 'Very good. Do you have the rental contract? (formal)' }, { w: 'h', es: 'Sí, aquí está.', en: 'Yes, here it is.', pic: '📄' }] },
    { es: 'No, vivo con mi gata.', en: 'No, I live with my cat.', again: true, r: [{ w: 'carmen', es: '¡Ja, ja! Los gatos no están en el padrón.', en: 'Ha ha! Cats aren\'t on the register.' }] },
  ] },
  { w: 'carmen', es: 'Perfecto. Ya está: usted está empadronad{o|a} en Madrid.', en: 'Perfect. That\'s it: you\'re registered in Madrid.', pic: '🎉' },
  { w: 'h', es: '¡Por fin! ¡Muchas gracias, Carmen!', en: 'At last! Thank you very much, Carmen!' },
  { w: 'carmen', es: 'De nada. Con el padrón, ahora puede pedir la tarjeta sanitaria en el centro de salud.', en: 'You\'re welcome. With the registration, now you can apply for the health card at the health centre.', pic: '💳' },
  { w: 'carmen', es: '¿Y la gata? ¿Dónde está hoy?', en: 'And the cat? Where is she today?' },
  { w: 'h', es: 'No sé... Está en el edificio, pero no encuentro a Zeta.', en: 'I don\'t know... She\'s in the building, but I can\'t find Zeta.' },
  { w: 'carmen', es: '¡Ánimo! ¡Hasta luego!', en: 'Cheer up! See you later!', do: () => Form.hide() },
];

// ---------------- Episode 6 · La terraza (night) ----------------
SCRIPTS.w2elena = [
  { w: 'elena', es: '¡{name}! ¡Buenas noches! ¿Vives en Lavapiés? ¡Yo también!', en: '{name}! Good evening! Do you live in Lavapiés? Me too!' },
  { w: 'elena', es: 'Mi casa está muy cerca, detrás de la escuela de español.', en: 'My home is very close, behind the Spanish school.' },
  { w: 'elena', es: 'Una pregunta: ¿tu piso tiene terraza?', en: 'A question: does your flat have a terrace?', ch: [
    { es: 'Sí, una terraza arriba, para todos los vecinos.', en: 'Yes, a roof terrace, for all the neighbours.', r: [{ w: 'elena', es: '¡Qué suerte! Mañana, en clase, hay palabras nuevas en la pizarra: «piso», «barrio», «terraza»...', en: 'How lucky! Tomorrow, in class, there are new words on the board: "flat", "neighbourhood", "terrace"...', pic: '🟩' }] },
  ] },
  { w: 'elena', es: '¿Y Zeta? ¿Está otra vez en la calle?', en: 'And Zeta? Is she in the street again?', ch: [
    { es: 'Sí... ¡No encuentro a Zeta!', en: 'Yes... I can\'t find Zeta!', r: [{ w: 'elena', es: '¡Ánimo! Los gatos siempre van arriba.', en: 'Cheer up! Cats always go upstairs.' }] },
    { es: 'No entiendo. ¿Puedes repetir, por favor?', en: 'I don\'t understand. Can you repeat, please?', again: true, r: [{ w: 'elena', es: '¡Ja, ja! Muy bien, como en clase. ¿Y Zeta? ¿Dónde está?', en: 'Ha ha! Very good, just like in class. And Zeta? Where is she?' }] },
  ] },
];
SCRIPTS.w2sergio2 = [
  { w: 'sergio', es: '¡Buenas noches! La churrería está cerrada. Abro mañana muy temprano.', en: 'Good evening! The churros shop is closed. I open very early tomorrow.' },
  { w: 'sergio', es: '¿Tienes frío? ¡Hay poca gente en la calle esta noche!', en: 'Are you cold? There are few people in the street tonight!', ch: [
    { es: 'Sí, tengo frío.', en: 'Yes, I\'m cold.', r: [{ w: 'sergio', es: '¡Pues a casa, rápido!', en: 'Then home, quick!' }] },
    { es: 'No, tengo calor. ¡Corro mucho!', en: 'No, I\'m hot. I\'m running a lot!', r: [{ w: 'sergio', es: '¿Corres? ¡Ah, la gata! Ja, ja.', en: 'You\'re running? Ah, the cat! Ha ha.' }] },
  ] },
];
SCRIPTS.w2fatou = [
  { w: 'fatou', es: '¡Hola, {name}! Voy al hospital: trabajo de noche, como siempre.', en: 'Hi, {name}! I\'m going to the hospital: I work nights, as always.' },
  { w: 'fatou', es: 'Voy en bici. ¡Es muy rápido y de noche hay pocos coches!', en: 'I go by bike. It\'s really quick and at night there are few cars!', pic: '🚲' },
  { w: 'fatou', es: '¡Mira! Detrás del bar hay una gata gris... ¡No! Es un gato negro.', en: 'Look! Behind the bar there\'s a grey cat... No! It\'s a black cat.', pic: '🐈‍⬛', clue: 'w2c2' },
];
SCRIPTS.w2paco = [
  { w: 'paco', es: '¡Hola, {name}! ¡Taxi! ¿Vas a casa? ¡Diez euros!', en: 'Hi, {name}! Taxi! Are you going home? Ten euros!', pic: '🚕', ch: [
    { es: 'No, gracias. Mi casa está aquí. Voy a pie.', en: 'No, thanks. My home is here. I\'m going on foot.', r: [{ w: 'paco', es: '¡Vale, vale! A pie es gratis. Ja, ja.', en: 'OK, OK! On foot it\'s free. Ha ha.' }] },
    { es: '¿Diez euros? ¡Es muy caro!', en: 'Ten euros? That\'s very expensive!', r: [{ w: 'paco', es: '¡Ja, ja! Es una broma.', en: 'Ha ha! It\'s a joke.' }] },
  ] },
  { w: 'paco', es: '¡Ah, gracias por el piso de mi madre! Está en la planta baja: ¡perfecto!', en: 'Oh, thanks for my mother\'s flat! It\'s on the ground floor: perfect!' },
];
SCRIPTS.w2nuria2 = [
  { w: 'nuria', es: 'Buenas noches. Esta noche mi farmacia está abierta: es la farmacia de guardia.', en: 'Good evening. Tonight my pharmacy is open: it\'s the on-duty pharmacy.', pic: '💊' },
  { w: 'nuria', es: '¿Y tu gata? ¿Otra vez en la calle? ¡Uf!', en: 'And your cat? In the street again? Phew!' },
];
SCRIPTS.w2lucia = [
  { w: 'lucia', es: '¡Buenas noches! ¿{name}? Soy Lucía, la policía del aeropuerto. ¿Qué tal en Madrid?', en: 'Good evening! {name}? I\'m Lucía, the police officer from the airport. How\'s Madrid going? (formal)' },
  { w: 'lucia', es: 'Yo vivo aquí, en el barrio. Voy al trabajo en tren. ¿Y su gata? ¿Está bien?', en: 'I live here, in the neighbourhood. I go to work by train. And your cat? Is she OK? (formal)', pic: '🚆', ch: [
    { es: 'No sé... ¡Busco a Zeta otra vez!', en: 'I don\'t know... I\'m looking for Zeta again!', r: [{ w: 'lucia', es: '¿Otra vez? ¡Corra, {name}, corra! Ja, ja.', en: 'Again? Run, {name}, run! Ha ha. (formal)' }] },
  ] },
];
SCRIPTS.w2carlos = [
  { w: 'carlos', es: 'Buenas noches. Soy Carlos, conductor de autobús. De noche, en Madrid, hay autobuses especiales: los búhos.', en: 'Good evening. I\'m Carlos, a bus driver. At night, in Madrid, there are special buses: the "owls".', pic: '🦉🚌' },
  { w: 'carlos', es: '¿Subes al autobús?', en: 'Are you getting on the bus?', ch: [
    { es: 'No, gracias. Voy a casa a pie.', en: 'No, thanks. I\'m going home on foot.', r: [{ w: 'carlos', es: '¡Buenas noches!', en: 'Good night!' }] },
  ] },
];
SCRIPTS.w2omar2 = [
  { w: 'omar', es: '¡Hola otra vez! Trabajo de noche: mañana, muy temprano, hay pan para todo el barrio.', en: 'Hi again! I work at night: tomorrow, very early, there\'s bread for the whole neighbourhood.', pic: '🥖' },
  { w: 'omar', es: '¿Zeta? Mira: arriba, en la terraza, hay una gata gris. ¡Y hay fiesta!', en: 'Zeta? Look: upstairs, on the roof terrace, there\'s a grey cat. And there\'s a party!', pic: '🎉' },
];
SCRIPTS.w2amparo = [
  { w: 'amparo', es: '¡Buenas noches! Soy Amparo, la vecina del quinto. Y este es Toby.', en: 'Good evening! I\'m Amparo, the neighbour on the fifth floor. And this is Toby.' },
  { w: 'toby', es: '¡Guau!', en: 'Woof!' },
  { w: 'h', es: 'Buenas noches. Soy {name}, {el|la} nuev{o|a} vecin{o|a} del tercero.', en: 'Good evening. I\'m {name}, the new neighbour on the third floor.' },
  { w: 'amparo', es: '¡Ah! ¿Tú eres {el|la} de la gata gris?', en: 'Ah! Are you the one with the grey cat?' },
  { w: 'h', es: '¡Sí! ¿Sabe usted dónde está?', en: 'Yes! Do you know where she is? (formal)' },
  { w: 'amparo', es: '¡Claro! Está arriba, en la terraza. Esta noche hay una fiesta de vecinos. ¡Y yo tengo la llave!', en: 'Of course! She\'s upstairs, on the roof terrace. Tonight there\'s a neighbours\' party. And I have the key!', pic: '🔑🎉' },
  { w: 'amparo', es: 'Toby y yo vamos al parque muy temprano. Y hoy Toby está muy nervioso: ¡hay una gata detrás de la puerta de la terraza!', en: 'Toby and I go to the park very early. And today Toby is very nervous: there\'s a cat behind the roof terrace door!', pic: '🐕🚪' },
  { w: 'amparo', es: 'Vamos. El ascensor no funciona... Podemos subir a pie. Toma la llave: tengo las manos ocupadas. ¿Puedes abrir la puerta, por favor?', en: 'Let\'s go. The lift doesn\'t work... We can walk up. Take the key: my hands are full. Can you open the door, please?', pic: '🔑🙌' },
];
SCRIPTS.w2end = [
  { stage: ['night', ['amparo', 'h']] },
  { run: 'boss2' },
  { stage: ['terraza', ['amparo', 'martina', 'h', 'z', 'irene'], ''] },
  { w: 'n', es: 'La terraza del edificio. Hay luces, música y muchos vecinos.', en: 'The roof terrace of the building. There are lights, music and lots of neighbours.', pic: '🎶' },
  { w: 'n', es: 'Zeta está detrás de una planta, encima de una silla.', en: 'Zeta is behind a plant, on a chair.', pic: '🪴🐈' },
  { w: 'n', es: 'Y detrás de la planta hay una caja pequeña. Dentro... ¡está el anuncio del bar de Pablo!', en: 'And behind the plant there\'s a small box. Inside... is the advert from Pablo\'s bar!', pic: '📦📄', clue: 'w2c3' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'h', es: '¡Zeta! ¡Por fin!', en: 'Zeta! At last!' },
  { w: 'martina', es: '¡Hola otra vez! ¡Soy Martina, la nieta de Amparo! ¿Es tu gata? ¡Es muy bonita!', en: 'Hi again! I\'m Martina, Amparo\'s granddaughter! Is that your cat? She\'s really pretty!' },
  { w: 'irene', es: '¡{name}! ¡Bienvenid{o|a} a la fiesta de los vecinos!', en: '{name}! Welcome to the neighbours\' party!' },
  { w: 'amparo', es: '¿Estáis bien, Irene y tú? ¿Tenéis hambre? ¿Coméis tortilla?', en: 'Are you two OK, Irene and you? Are you hungry? Will you have some tortilla?' },
  { w: 'irene', es: '¡Sí, estamos muy bien! Gracias.', en: 'Yes, we\'re very well! Thanks.' },
  { w: 'amparo', es: 'Hay mucha tortilla. ¿Cuánta quieres, {name}? El agua está en la mesa.', en: 'There\'s lots of tortilla. How much would you like, {name}? The water is on the table.', pic: '🥘💧', ch: [{ es: 'Un poco, por favor.', en: 'A little, please.' }] },
  { w: 'amparo', es: '¿Ahora vivís junt{o|a}s en el tercero?', en: 'So now you two live together on the third floor?' },
  { w: 'irene', es: 'Sí, vivimos en el tercero B.', en: 'Yes, we live on the third floor, B.' },
  { w: 'amparo', es: '¿Y cuánto es el alquiler de tu habitación, {name}?', en: 'And how much is the rent for your room, {name}?', ch: [
    { es: 'Quinientos cincuenta euros al mes.', en: 'Five hundred and fifty euros a month.', r: [{ w: 'amparo', es: '¡Uf! ¡Madrid es muy caro!', en: 'Phew! Madrid is very expensive!' }] },
  ] },
  { w: 'amparo', es: '¿Tienes sed? ¿Un vaso de agua? ¿Un zumo?', en: 'Are you thirsty? A glass of water? A juice?', ch: [
    { es: 'Agua, por favor. ¡Tengo mucha sed!', en: 'Water, please. I\'m very thirsty!', r: [{ w: 'amparo', es: '¡Aquí tienes!', en: 'Here you are!', pic: '🥛' }] },
    { es: 'Un zumo, por favor.', en: 'A juice, please.', r: [{ w: 'amparo', es: '¡Aquí tienes! Zumo de naranja.', en: 'Here you are! Orange juice.', pic: '🍊' }] },
  ] },
  { w: 'amparo', es: 'La terraza es bastante grande y es de todos los vecinos. Hay plantas, unas sillas y una mesa muy grande.', en: 'The roof terrace is quite big and it belongs to all the neighbours. There are plants, some chairs and a very big table.', pic: '🪴🪑' },
  { w: 'amparo', es: 'Los vecinos van a la terraza por la escalera: ¡el ascensor no funciona!', en: 'The neighbours go up to the terrace by the stairs: the lift doesn\'t work!' },
  { w: 'amparo', es: '¿Cuántos vecinos hay? ¡Muchos! Pero hay pocas sillas. Los chicos y las chicas del edificio, ¡de pie!', en: 'How many neighbours are there? Lots! But there aren\'t many chairs. The boys and girls of the building: on your feet!' },
  { w: 'amparo', es: 'Yo tengo dos hijos y tres nietos. Martina va al colegio a pie: ¡el colegio está aquí al lado!', en: 'I\'ve got two children and three grandchildren. Martina walks to school: the school is right next door!' },
  { w: 'irene', es: 'Y hay música: una radio vieja y mis discos de los años ochenta. ¡Ja, ja!', en: 'And there\'s music: an old radio and my records from the eighties. Ha ha!', pic: '📻💿' },
  { w: 'amparo', es: 'Martina, cariño, enciende la radio, por favor.', en: 'Martina, sweetheart, turn on the radio, please.' },
  { w: 'irene', es: 'Mira, {name}: un regalo para tu habitación. ¡Una planta!', en: 'Look, {name}: a present for your room. A plant!', pic: '🎁🪴' },
  { w: 'martina', es: 'Abuela, tengo frío.', en: 'Grandma, I\'m cold.' },
  { w: 'amparo', es: 'Toma mi chaqueta, cariño. ¡Uy, comes demasiadas chucherías!', en: 'Take my jacket, sweetheart. Oh dear, you eat too many sweets!', pic: '🧥' },
  { w: 'martina', es: '¡Tengo una pregunta! ¿Cuántos años tiene Zeta? ¿Y qué come? ¡Zeta me gusta mucho!', en: 'I\'ve got a question! How old is Zeta? And what does she eat? I really like Zeta!', ch: [
    { es: 'Tiene tres años. ¡Y come pescado!', en: 'She\'s three. And she eats fish!' },
  ] },
  { w: 'martina', es: 'Mañana hay colegio. En mi mochila hay un libro, un cuaderno y un lápiz. ¡Y un globo!', en: 'There\'s school tomorrow. In my backpack there\'s a book, a notebook and a pencil. And a balloon!', pic: '🎒🎈' },
  { w: 'martina', es: 'Irene, {name}: ¿habláis inglés? ¿Podéis jugar conmigo? ¡Sois muy simpátic{o|a}s!', en: 'Irene, {name}: do you speak English? Can you play with me? You\'re really nice!' },
  { w: 'amparo', es: 'Irene, {name}: ¿vais a la cama pronto? ¡La fiesta es hasta las doce!', en: 'Irene, {name}: are you two going to bed early? The party goes on until twelve!' },
  { w: 'amparo', es: 'Martina, ¡a la cama pronto! Mira, un avión. ¡Qué bonito, por la noche!', en: 'Martina, off to bed soon! Look, a plane. How pretty, at night!', pic: '✈️🌙' },
  { w: 'amparo', es: 'El sábado es el cumpleaños de Martina. Hay una fiesta con toda la familia: mis hijos, mis nietos, mis hermanos...', en: 'On Saturday it\'s Martina\'s birthday. There\'s a party with the whole family: my children, my grandchildren, my brothers and sisters...', pic: '🎂' },
  { w: 'martina', es: 'Abuela, ¿los gatos pueden venir a la fiesta del sábado?', en: 'Grandma, can cats come to the party on Saturday?' },
  { w: 'amparo', es: '¡Claro que sí!', en: 'Of course they can!' },
  { w: 'martina', es: '¿Venís a la fiesta, tú y Zeta? ¿Hay un regalo para mí?', en: 'Are you two coming to the party, you and Zeta? Is there a present for me?' },
  { w: 'amparo', es: '¡Martina! ¡Ja, ja! Y Toby no está aquí: está en casa. No es muy amigo de los gatos.', en: 'Martina! Ha ha! And Toby isn\'t here: he\'s at home. He isn\'t very fond of cats.' },
  { w: 'n', es: 'Ana, la fotógrafa, también está en la fiesta. Hace una foto a Zeta... ¡y sube la foto a Instagram!', en: 'Ana, the photographer, is at the party too. She takes a photo of Zeta... and puts the photo on Instagram!', pic: '📷🐈📱' },
  { stage: ['night', ['h', 'z']] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Hoy es mi segundo día en Madrid. ¡Y ahora tengo casa!', en: 'Today is my second day in Madrid. And now I have a home!' },
  { w: 'h', es: 'Por la mañana, en el bar de Pablo, miramos los anuncios en una aplicación.', en: 'In the morning, at Pablo\'s bar, we look at the adverts on an app.' },
  { w: 'h', es: 'Mi habitación está en un piso compartido, en Lavapiés: quinientos cincuenta euros al mes, con gastos incluidos.', en: 'My room is in a shared flat, in Lavapiés: five hundred and fifty euros a month, bills included.' },
  { w: 'h', es: 'Julián es el dueño. La fianza es de un mes.', en: 'Julián is the owner. The deposit is one month.' },
  { w: 'h', es: 'Irene es mi compañera de piso. Es profesora de música y es una chica muy simpática. Tiene un regalo para mí: ¡una planta!', en: 'Irene is my flatmate. She\'s a music teacher and she\'s a really nice person. She has a present for me: a plant!' },
  { w: 'h', es: 'Mi habitación no es muy grande, pero es muy luminosa. En la cocina hay una pizarra pequeña: ahí Irene escribe la lista de la compra.', en: 'My room isn\'t very big, but it\'s very bright. In the kitchen there\'s a small whiteboard: that\'s where Irene writes the shopping list.' },
  { w: 'h', es: 'Después de los muebles, Irene y yo tenemos las manos muy sucias. ¡Ja, ja!', en: 'After the furniture, Irene and I have very dirty hands. Ha ha!' },
  { w: 'h', es: 'En el salón hay un sofá, una mesa y una estantería. La tele está enfrente del sofá.', en: 'In the living room there\'s a sofa, a table and a bookcase. The TV is opposite the sofa.' },
  { w: 'h', es: 'En mi habitación hay una cama y un armario. La cama está debajo de la ventana.', en: 'In my room there\'s a bed and a wardrobe. The bed is under the window.' },
  { w: 'h', es: 'En el barrio hay muchas tiendas: una frutería, una carnicería, una pescadería, una tienda de ropa...', en: 'In the neighbourhood there are lots of shops: a greengrocer\'s, a butcher\'s, a fishmonger\'s, a clothes shop...' },
  { w: 'h', es: 'Paco y María van a ver pisos con Pablo.', en: 'Paco and María are going to look at flats with Pablo.' },
  { w: 'h', es: 'Con mi bolsa, compro una barra de pan. Ahora tengo un mapa del barrio.', en: 'With my bag, I buy a baguette. Now I have a map of the neighbourhood.' },
  { w: 'h', es: 'Voy al Ayuntamiento en metro. ¡Y ahora estoy empadronad{o|a}!', en: 'I go to the town hall by metro. And now I\'m registered!' },
  { w: 'h', es: 'Paco va en taxi y Ana va a Toledo en tren. ¿Y yo? En Madrid no voy a caballo ni en barco: ¡voy en metro! Ja, ja.', en: 'Paco goes by taxi and Ana goes to Toledo by train. And me? In Madrid I don\'t go on horseback or by boat: I go by metro! Ha ha.' },
  { w: 'h', es: 'El ascensor no funciona... ¡Subo tres plantas a pie!', en: 'The lift doesn\'t work... I walk up three floors!' },
  { w: 'h', es: 'Por la noche, Zeta está en la terraza, con los vecinos. ¡Qué día!', en: 'At night, Zeta is on the roof terrace, with the neighbours. What a day!' },
  { w: 'h', es: 'El sábado vamos a la fiesta de Martina. ¡Buenas noches, Lavapiés!', en: 'On Saturday we\'re going to Martina\'s party. Good night, Lavapiés!' },
  { w: 'n', es: 'Y ahora, tú. ¿Dónde vives? Escribe tu diario.', en: 'And now, you. Where do you live? Write your diary.', pic: '📔' },
  { run: 'diario2' },
  { w: 'n', es: 'Fin del Mundo 2. ¡Muy bien, {name}! Próximo: Mundo 3, «¿Cómo somos?».', en: 'End of World 2. Well done, {name}! Next: World 3, "What are we like?".', pic: '🏆' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords) ----------------
// Neighbours in both platform levels say one of these. Lines with your tapped words come first (highlighted).
const W2_AMBIENT = [
  { w: 'vecino', es: '¡Hola! Hoy es martes. ¡La semana es muy larga!', en: 'Hi! Today is Tuesday. The week is very long!' },
  { w: 'vecino', es: 'Soy estudiante y vivo con tres compañeros de piso. ¡Tenemos una lavadora para cuatro!', en: 'I\'m a student and I live with three flatmates. We have one washing machine for four!' },
  { w: 'vecina', es: '¿Qué hora es? ¡Uf! Llego tarde a la oficina.', en: 'What time is it? Phew! I\'m late for the office.' },
  { w: 'vecina', es: 'Soy médica y trabajo en el hospital. ¡Hoy tengo mucho sueño!', en: 'I\'m a doctor and I work at the hospital. Today I\'m really sleepy!' },
  { w: 'vecina2', es: 'En este barrio vive gente de muchos países: Marruecos, China, Senegal, Colombia...', en: 'People from many countries live in this neighbourhood: Morocco, China, Senegal, Colombia...' },
  { w: 'vecino', es: 'Yo hablo árabe, francés y un poco de español. ¿Y tú?', en: 'I speak Arabic, French and a bit of Spanish. And you?' },
  { w: 'vecina', es: '¿Tienes un bolígrafo? Necesito escribir un número de teléfono.', en: 'Do you have a pen? I need to write down a phone number.' },
  { w: 'vecina2', es: 'Un café con leche en la cafetería: un euro con ochenta. ¡No es caro!', en: 'A white coffee at the café: one euro eighty. It isn\'t expensive!' },
  { w: 'vecino', es: 'Mañana tengo cita previa en el Ayuntamiento. ¡Por fin!', en: 'Tomorrow I have an appointment at the town hall. At last!' },
  { w: 'vecina', es: 'Mi abuela tiene noventa años y vive en el primer piso.', en: 'My grandma is ninety and she lives on the first floor.' },
  { w: 'vecina', es: 'Hoy es mi primer día de trabajo. Soy dependienta en la tienda de ropa.', en: 'Today is my first day at work. I\'m a shop assistant in the clothes shop.' },
  { w: 'vecino', es: 'El aeropuerto está lejos, pero en metro está a cuarenta minutos.', en: 'The airport is far, but by metro it\'s forty minutes away.' },
  { w: 'vecino', es: 'Soy cocinero en un restaurante. Cocino paella los domingos.', en: 'I\'m a cook in a restaurant. I cook paella on Sundays.' },
  { w: 'vecina2', es: '¿Cómo se dice «window» en español? ¡Ah, sí! «Ventana».', en: 'How do you say "window" in Spanish? Ah, yes! "Ventana".' },
  { w: 'vecino', es: 'No entiendo los anuncios de pisos: ¡hay muchas palabras nuevas!', en: 'I don\'t understand the flat adverts: there are lots of new words!' },
  { w: 'vecino', es: 'Mi móvil no tiene batería. ¿Dónde puedo cargar el móvil?', en: 'My phone has no battery. Where can I charge my phone?' },
  { w: 'vecina2', es: 'Mi hija tiene veintidós años y es enfermera, como Fatou.', en: 'My daughter is twenty-two and she\'s a nurse, like Fatou.' },
  { w: 'vecina2', es: 'Leo el periódico en la cafetería todas las mañanas.', en: 'I read the newspaper in the café every morning.' },
  { w: 'vecina', es: 'Somos de Italia. ¡Bienvenid{o|a} al barrio!', en: 'We\'re from Italy. Welcome to the neighbourhood!' },
  { w: 'vecino', es: 'Mi correo electrónico es muy largo. ¡Y yo no sé escribir mi correo!', en: 'My email address is very long. And I can\'t write my own email!' },
  { w: 'vecina2', es: 'Escucho la radio en la cocina y bailo. ¡Es genial!', en: 'I listen to the radio in the kitchen and I dance. It\'s great!' },
  { w: 'vecino', es: 'Mi profesora de español habla muy rápido. ¡Uf!', en: 'My Spanish teacher speaks really fast. Phew!' },
];
const W2_AMB_SLOTS = ['w2amb0', 'w2amb1', 'w2amb2', 'w2amb3', 'w2amb4', 'w2amb5'];
// fills SCRIPTS.w2amb0..5: lines that hold your tapped words first, the rest at random
function w2Ambient() {
  const focus = getFocusWords(8).map(e => e.key);
  const scored = shuffle(W2_AMBIENT).map(l => {
    const t = tokens(l.es), hit = focus.find(f => t.includes(f));
    return { l, hit, s: hit ? 1 : 0 };
  }).sort((a, b) => b.s - a.s);
  W2_AMB_SLOTS.forEach((k, i) => {
    const x = scored[i % scored.length];
    SCRIPTS[k] = [{ w: x.l.w, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W2_AMB_SLOTS.forEach((k, i) => { SCRIPTS[k] = [{ w: W2_AMBIENT[i].w, es: W2_AMBIENT[i].es, en: W2_AMBIENT[i].en }]; });

// ---------------- platform levels ----------------
LEVELS.w2barrio = {
  title: 'Lavapiés', time: 'day', width: 196, exit: 188, exitLabel: '🏠 C/ de las Flores', exitNeeds: 'w2ana',
  exitMsg: '¿Y Zeta? Habla con Ana, la fotógrafa.',
  intro: [{ w: 'n', es: 'El barrio de Lavapiés. Son las nueve y cuarto. ¿Dónde está Zeta? Habla con la gente.', en: 'The Lavapiés neighbourhood. It\'s quarter past nine. Where is Zeta? Talk to people.' },
    { w: 'n', es: '¿Ves la flecha? Hay un lugar secreto arriba, en los tejados.', en: 'See the arrow? There\'s a secret place up on the rooftops.' }],
  signs: [[4, 'Lavapiés'], [24, '🕤 Son las nueve y media.'], [30, '🥐 Panadería: de siete a tres.'], [38, '🍫 Churrería Sergio: ¡abre muy temprano! Churros desde las seis hasta las doce.'], [57, '⬆️ ¿Qué hay arriba?'],
    [80, '🕤 Son las diez menos veinticinco.'], [99, '📞 Se alquila piso'], [110, '🕤 Son las diez menos veinte.'], [120, '🚲 Se alquilan bicis.'], [132, '⏰ Son las diez menos cuarto.'],
    [142, '🌹 Floristería: rosas rojas, tres euros.'], [152, '🚇 Metro: Lavapiés'], [160, '🛴 Patinetes, monopatines y ciclomotores: ¡despacio!'], [170, '🕙 Son las diez menos diez.'], [184, '🏠 Calle de las Flores ➜']],
  buildings: [[8, 7, 6, 'SUPERMERCADO', '#d6eaf8'], [17, 6, 7, 'FARMACIA', '#d5f5e3'], [25, 6, 6, 'PANADERÍA', '#fae5d3'], [33, 7, 6, 'CHURRERÍA', '#f9e79f'],
    [42, 6, 6, 'FRUTERÍA', '#e9f7ef'], [50, 6, 7, 'CARNICERÍA', '#e6b0aa'], [58, 6, 6, 'PESCADERÍA', '#aed6f1'], [66, 8, 8, 'FERRETERÍA', '#d0d3d4'],
    [76, 8, 6, 'TIENDA DE ROPA', '#f5cba7'], [86, 6, 6, 'JUGUETERÍA', '#fadbd8'], [94, 7, 6, 'PAPELERÍA', '#fcf3cf'], [103, 7, 6, 'LAVANDERÍA', '#d4e6f1'],
    [112, 8, 6, 'TIENDA DE ESPECIAS', '#edbb99'], [122, 6, 6, 'JOYERÍA', '#e8daef'], [130, 7, 6, 'PERFUMERÍA', '#f5b7b1'], [139, 7, 6, 'FLORISTERÍA', '#d5f5e3'],
    [148, 7, 6, 'PASTELERÍA', '#fdebd0'], [157, 9, 7, 'TIENDA DE MUEBLES', '#e5d3b3'], [168, 8, 6, 'TIENDA DE CHUCHERÍAS', '#f8c8dc'], [178, 7, 8, 'CAFETERÍA', '#f0d9b5']],
  npcs: [[11, 'wei', 'w2wei'], [20, 'nuria', 'w2nuria'], [28, 'omar', 'w2omar'], [36, 'sergio', 'w2sergio'], [47, 'raul', 'w2raul'], [54, 'vecino', 'w2amb0'],
    [70, 'hector', 'w2hector'], [80, 'vecina', 'w2amb1'], [90, 'martina', 'w2martina'], [97, 'samir', 'w2samir'], [106, 'pili', 'w2pili'], [116, 'vecina2', 'w2amb2'],
    [161, 'yolanda', 'w2yolanda'], [181, 'ana', 'w2ana']],
  q: [[14, 10, 'la bolsa'], [15, 10, 'coin'], [37, 10, 'los churros'], [38, 10, 'la barra de pan'], [78, 10, 'coin'], [79, 10, 'la moto'],
    [100, 10, 'el cuaderno'], [101, 10, 'coin'], [118, 10, 'el patinete'], [119, 10, 'el monopatín'], [136, 9, 'coin'], [137, 9, 'las rosas'],
    [171, 10, 'las chucherías'], [172, 10, 'coin']],
  plats: [[55, 11, 3, 'p'], [59, 8, 3, 'p'], [63, 5, 9, 'p'], [140, 11, 4, 'p']],
  steps: [[154, 3]],
  stickers: [[6, 12, 'el barrio'], [48, 12, 'la bicicleta (la bici)'], [67, 3, 'el globo'], [70, 3, 'el ciclomotor'], [88, 12, 'el coche'], [110, 12, 'el autobús (el bus)'],
    [124, 11, 'la zona'], [143, 9, 'el taxi'], [150, 12, 'el metro'], [175, 12, 'a pie']],
  coins: [[52, 12, 3], [64, 4, 2], [72, 4, 2], [108, 11, 3], [165, 12, 3]],
  gaps: [[40, 2], [84, 2], [126, 3], [146, 2]],
  enemies: [22, 62, 92, 133, 166],
  zeta: [26, 100, 176],
};
LEVELS.w2noche = {
  title: 'Lavapiés de noche', time: 'night', width: 170, exit: 163, exitLabel: '🏠 Nº 12', exitNeeds: 'w2amparo',
  exitMsg: '¿Dónde está Zeta? Habla con la vecina del perro.',
  intro: [{ w: 'n', es: 'Toda la tarde, {name} busca a Zeta por el barrio. Ahora son las nueve de la noche.', en: '{name} has been looking for Zeta around the neighbourhood all afternoon. Now it\'s nine at night.' }],
  signs: [[4, '🌙 Lavapiés'], [30, '🕘 Son las nueve.'], [56, '🕘 Son las nueve y cinco.'], [71, '💊 Farmacia de guardia'], [90, '🕘 Son las nueve y veinte.'], [101, '🦉 Búho: autobús de noche'],
    [120, '🕤 Son las nueve y veinticinco.'], [140, '🕤 Son las nueve y media.'], [158, '🏠 Nº 12']],
  buildings: [[8, 7, 6, 'CAFETERÍA', '#5d4037'], [18, 7, 7, 'CHURRERÍA', '#6d4c41'], [28, 8, 6, 'SUPERMERCADO', '#34495e'], [42, 9, 8, 'ESCUELA DE ESPAÑOL', '#4a235a'],
    [53, 7, 6, 'PAPELERÍA', '#424949'], [64, 7, 7, 'FARMACIA', '#1e8449'], [76, 8, 6, 'LAVANDERÍA', '#2e4053'], [86, 7, 6, 'BAR', '#7b241c'],
    [108, 10, 7, 'TIENDA DE ROPA', '#283747'], [122, 7, 6, 'PANADERÍA', '#784212'], [149, 8, 10, 'Nº 12', '#5b2c6f']],
  npcs: [[12, 'elena', 'w2elena'], [22, 'sergio', 'w2sergio2'], [34, 'fatou', 'w2fatou'], [48, 'paco', 'w2paco'], [58, 'vecina', 'w2amb3'], [68, 'nuria', 'w2nuria2'],
    [82, 'lucia', 'w2lucia'], [92, 'vecino', 'w2amb4'], [104, 'carlos', 'w2carlos'], [118, 'vecina2', 'w2amb5'], [126, 'omar', 'w2omar2'], [156, 'amparo', 'w2amparo']],
  q: [[16, 10, 'coin'], [17, 10, 'la radio'], [44, 10, 'el disco'], [45, 10, 'coin'], [100, 10, 'el tren'], [101, 10, 'el barco'], [114, 10, 'coin'], [115, 10, 'el ascensor'], [146, 9, 'a caballo'], [147, 9, 'coin']],
  plats: [[72, 11, 3, 'p'], [76, 8, 3, 'p'], [80, 5, 7, 'p'], [130, 11, 3, 'p']],
  steps: [[144, 3]],
  stickers: [[6, 12, 'el perro / la perra'], [55, 12, 'la planta baja'], [82, 3, 'la terraza'], [85, 3, 'arriba / abajo'], [110, 12, 'el avión'], [133, 9, 'el chico / la chica']],
  coins: [[40, 12, 3], [81, 4, 2], [86, 4, 1], [128, 12, 3]],
  gaps: [[38, 2], [62, 2], [96, 3], [134, 2]],
  enemies: [28, 54, 88, 114, 140],
  zeta: [26, 90, 150],
};

// ---------------- episodes (map) ----------------
const WORLD2 = {
  n: 2, unit: 2, es: 'Mundo 2 · Mi casa y mi barrio', en: 'World 2 · My home and my neighbourhood',
  episodes: [
    { id: 'w2e1', es: 'El anuncio', en: 'The advert', icon: '📰', x: 10, y: 56,
      play(done) { Stage.set('bar', ['pablo', 'h', 'z']); Dialogue.run(SCRIPTS.w2e1, done); } },
    { id: 'w2e2', es: 'El barrio', en: 'The neighbourhood', icon: '🏘️', x: 25, y: 24,
      play(done) { w2Ambient(); Game.setScene(PlatformScene(LEVELS.w2barrio, done)); } },
    { id: 'w2e3', es: 'El piso', en: 'The flat', icon: '🔑', x: 40, y: 56,
      play(done) { Stage.set('flat', ['julian', 'h']); Dialogue.run(SCRIPTS.w2e3, done); } },
    { id: 'w2e4', es: 'Amuebla el piso', en: 'Furnish the flat', icon: '🛋️', x: 55, y: 24,
      play(done) { Stage.set('flat', ['irene', 'h']); Dialogue.run(SCRIPTS.w2e4, done); } },
    { id: 'w2e5', es: 'Por el barrio', en: 'Around the neighbourhood', icon: '🗺️', x: 71, y: 56,
      play(done) { Stage.set('day', ['irene', 'h']); Dialogue.run(SCRIPTS.w2e5, done); } },
    { id: 'w2e6', es: 'La terraza', en: 'The roof terrace', icon: '🌙', x: 87, y: 24,
      play(done) { w2Ambient(); Game.setScene(PlatformScene(LEVELS.w2noche, () => (UI.clear(), Dialogue.run(SCRIPTS.w2end, () => { SAVE.gems[2] = true; persist(); done(); Screens.gem(2); })))); } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  // tag: none = every player sees it · 'opt' = only after a tap / a wrong answer · 'alt:<group>' = one sentence of the group
  texts() {
    const out = [];
    for (const R of W2_ADS) {
      out.push([R.say, R.who, 'anuncios'], [R.yes, R.who, 'anuncios']);
      for (const a of R.ads) {
        out.push([a.say, 'n', 'anuncios:ad', 'opt'], [a.title[0], null, 'anuncios:ad'], [a.price[0], null, 'anuncios:ad']);
        for (const l of a.lines) out.push([l[0], null, 'anuncios:ad']);
        if (a.no) out.push([a.no, R.who, 'anuncios', 'opt']);
      }
    }
    for (const R of W2_ROOMS) {
      out.push([R.intro, R.who, 'amuebla'], [R.end, R.who, 'amuebla']);
      for (const s of R.steps) out.push([s.say, R.who, 'amuebla'], ['No, eso es ' + s.item.name + '.', R.who, 'amuebla:wrong', 'opt']);
      out.push(['No, ahí no.', R.who, 'amuebla:wrong', 'opt']);
    }
    out.push([W2_BARRIO.places.map(p => p.name).join(' · '), null, 'barrio:map']);
    for (const R of W2_BARRIO.rounds) {
      out.push([R.say, R.who, 'barrio'], [R.yes, R.who, 'barrio']);
      if (R.trans) { out.push([R.trans.say, R.who, 'barrio']); for (const o of R.trans.opts) out.push([o.es, 'h', 'barrio'], [o.r, R.who, 'barrio', o.ok ? undefined : 'opt']); }
    }
    for (const p of W2_BARRIO.places) out.push([W2_BARRIO.thatIs + ' ' + p.art + '.', 'irene', 'barrio:wrong', 'opt']);
    out.push(['El teléfono de Julián es el ' + digitsWords('677312945'), 'julian', 'telefono']);
    return out;
  },
  ambient: () => W2_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD2);

Object.assign(INLINE, {
  anuncios: d => Anuncios(W2_ADS, d, { bg: 'bar' }),
  telJulian: d => Telefono({ say: 'El teléfono de Julián es el', en: 'Julián\'s phone number is', digits: '677312945', face: '👴🏻', v: CHARS.julian.v, bg: 'bar' }, d),
  amuebla: d => Amuebla(W2_ROOMS, d),
  barrio: d => PorElBarrio(W2_BARRIO, d),
});

// ---------------- grammar gem 2 ----------------
GEMS[2] = `
<p class="lead">Everything you used in World 2, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · hay or está?</h3>
<p><b>hay</b> = there is / there are. It says that something <b>exists</b>. One form for everything: <i>Hay una cama.</i> → There's a bed. <i>Hay dos ventanas.</i> → There are two windows.</p>
<p><b>está / están</b> = is / are (somewhere). It says <b>where</b> a specific thing is: <i>La cama está debajo de la ventana.</i> → The bed is under the window.</p>
<table><tr><th>hay +</th><th>está / están +</th></tr>
<tr><td>un, una, unos, unas</td><td>el, la, los, las</td></tr>
<tr><td>numbers: dos, tres...</td><td>names, mi / tu + noun</td></tr>
<tr><td>mucho, poco, no article</td><td></td></tr>
<tr><td><i>En el salón hay un sofá.</i></td><td><i>El sofá está enfrente de la tele.</i></td></tr></table>
<p>Not <s>Hay la cama</s> → <i>Hay una cama</i> or <i>La cama está aquí.</i></p>
<table><tr><th></th><th>estar</th></tr><tr><td>yo</td><td>estoy</td></tr><tr><td>tú</td><td>estás</td></tr><tr><td>él / ella / usted</td><td>está</td></tr>
<tr><td>nosotros/as</td><td>estamos</td></tr><tr><td>vosotros/as</td><td>estáis</td></tr><tr><td>ellos / ellas / ustedes</td><td>están</td></tr></table>
<h3>2 · Where things are</h3>
<p><i>encima de</i> (on top of) · <i>debajo de</i> (under) · <i>delante de</i> (in front of) · <i>detrás de</i> (behind) · <i>a la izquierda de</i> (to the left of) · <i>a la derecha de</i> (to the right of) · <i>al lado de</i> (next to) · <i>entre</i> (between) · <i>enfrente de</i> (opposite) · <i>cerca de</i> (near) · <i>lejos de</i> (far from) · <i>en el centro de</i> (in the middle of).</p>
<p><b>de + el = del</b>: <i>a la derecha del sofá</i>. <b>a + el = al</b>: <i>Voy al Ayuntamiento.</i> (Not with la: <i>a la farmacia</i>, <i>de la cama</i>.)</p>
<h3>3 · Articles: masculine / feminine, singular / plural</h3>
<table><tr><th></th><th>masculine</th><th>feminine</th></tr>
<tr><td>the</td><td><i>el sofá · los sofás</i></td><td><i>la cama · las camas</i></td></tr>
<tr><td>a / some</td><td><i>un libro · unos libros</i></td><td><i>una silla · unas sillas</i></td></tr></table>
<p>-o is usually masculine, -a feminine. Remember: <i>el sofá, el mapa, el día</i> (masculine) · <i>la moto, la radio</i> (feminine) · <i>el agua</i> (feminine, but el). Plural: vowel + s (<i>mesa → mesas</i>), consonant + es (<i>ordenador → ordenadores</i>, <i>habitación → habitaciones</i>). Some don't change: <i>el microondas → los microondas</i>.</p>
<h3>4 · muy · mucho · poco · bastante</h3>
<p><b>muy</b> + adjective: <i>muy grande, muy luminoso, muy caro</i>. <b>mucho/a/os/as</b> + noun (it agrees): <i>muchos anuncios, muchas tiendas, mucha gente</i>. After a verb, <b>mucho</b> doesn't change: <i>Corro mucho.</i> <b>poco/a/os/as</b>: <i>Hay poca gente.</i> <b>bastante</b> = quite: <i>Es bastante grande.</i></p>
<p>Feelings with <b>tener</b> take <b>mucho/a</b>, not muy: <i>Tengo mucha sed.</i> (not <s>muy sed</s>) · <i>Tengo mucho sueño.</i></p>
<h3>5 · ¿cuánto? agrees with the noun</h3>
<p><i>¿Cuánto dinero?</i> · <i>¿Cuánta gente?</i> · <i>¿Cuántos años?</i> · <i>¿Cuántas personas viven en el piso?</i> · Price: <i>¿Cuánto es?</i></p>
<h3>6 · poder + infinitive: asking permission</h3>
<table><tr><th></th><th>poder</th></tr><tr><td>yo</td><td>puedo</td></tr><tr><td>tú</td><td>puedes</td></tr><tr><td>él / ella / usted</td><td>puede</td></tr>
<tr><td>nosotros/as</td><td>podemos</td></tr><tr><td>vosotros/as</td><td>podéis</td></tr><tr><td>ellos / ellas / ustedes</td><td>pueden</td></tr></table>
<p><i>¿Puedo abrir la ventana?</i> → Can I open the window? · <i>¿Puedo encender la luz?</i> · <i>¿Puedo tener una gata en el piso?</i> · <i>Sí, claro, puede.</i></p>
<p>Hot, cold, thirsty use <b>tener</b>: <i>Tengo calor.</i> · <i>Tengo frío.</i> · <i>Tengo sed.</i></p>
<h3>7 · ir a + place · ir en + transport</h3>
<table><tr><th></th><th>ir</th></tr><tr><td>yo</td><td>voy</td></tr><tr><td>tú</td><td>vas</td></tr><tr><td>él / ella / usted</td><td>va</td></tr>
<tr><td>nosotros/as</td><td>vamos</td></tr><tr><td>vosotros/as</td><td>vais</td></tr><tr><td>ellos / ellas / ustedes</td><td>van</td></tr></table>
<p><i>Voy al Ayuntamiento en metro.</i> → I go to the town hall by metro. · <i>Fatou va al hospital en bici.</i> · <i>en autobús, en coche, en taxi, en tren, en moto, en avión, en barco</i>. Exceptions: <i>a pie</i> (on foot), <i>a caballo</i> (on horseback).</p>
<h3>8 · Life in Spain: renting a flat</h3>
<p>Flat adverts (<b>anuncios</b>) are mostly on apps. The <b>alquiler</b> is per month (<i>al mes</i>). Check if the <b>gastos</b> (water, electricity, internet) are <i>incluidos</i> or <i>no incluidos</i>. For a flat, the legal <b>fianza</b> (deposit) is <b>one month</b>; some owners ask for more as an extra guarantee (by law, at most two more months). <i>amueblado</i> = furnished · <i>piso compartido</i> = shared flat · <i>compañero/a de piso</i> = flatmate · <i>planta baja</i> = ground floor · <i>ascensor</i> = lift.</p>
<p>With your <b>contrato de alquiler</b> you can do the <b>empadronamiento</b> at the Ayuntamiento (with <i>cita previa</i>). With the padrón (and your Social Security number) you can then ask for the <b>tarjeta sanitaria</b> (health card) at your <b>centro de salud</b>.</p>
<p>At night, one pharmacy in each area stays open: the <b>farmacia de guardia</b>. Madrid's night buses are called <b>búhos</b> (owls).</p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W2_EXTRAS = {
  clues: [
    { id: 'w2c1', ep: 'w2e1', pic: '🐈📄', notes: [['Zeta coge el anuncio del bar de Pablo y corre a la calle.', 'Zeta takes the advert from Pablo\'s bar and runs into the street.'], ['¿Por qué? Un papel no es comida.', 'Why? A piece of paper isn\'t food.']] },
    { id: 'w2c2', ep: 'w2e6', pic: '🐈‍⬛', notes: [['Fatou: detrás del bar hay un gato negro.', 'Fatou: behind the bar there\'s a black cat.'], ['Otra vez el gato negro...', 'The black cat again...']] },
    { id: 'w2c3', ep: 'w2e6', pic: '📦📄', notes: [['En la terraza, detrás de una planta, hay una caja pequeña.', 'On the roof terrace, behind a plant, there\'s a small box.'], ['Dentro está el anuncio. ¿Es la casa de Zeta?', 'The advert is inside. Is it Zeta\'s home?']] },
  ],
  // ⭐ the boss: up the stairs with Amparo (the lift doesn't work), to the roof terrace
  boss: {
    who: 'amparo', bg: 'night', face: '🔑', blur: true, track: { world: 2 },
    intro: '¡Vamos, {name}! Muchas escaleras... ¡Escucha bien!', introEn: 'Come on, {name}! Lots of stairs... Listen carefully!',
    wrong: 'No, ahí no. Escucha otra vez.', wrongEn: 'No, not there. Listen again.',
    rounds: [
      { scene: 'building', say: 'Yo vivo en el quinto. Y la terraza está arriba, encima del quinto.', en: 'I live on the fifth floor. And the roof terrace is upstairs, above the fifth floor.',
        yes: '¡Eso es! La terraza está arriba del todo.', yesEn: 'That\'s right! The roof terrace is right at the top.',
        things: [{ id: 'terraza', pic: '🪴', x: 50, y: 10, ok: true }, { id: 'p5', label: '5.º', pic: '🪟', x: 50, y: 25 }, { id: 'p4', label: '4.º', pic: '🪟', x: 50, y: 40 },
          { id: 'p3', label: '3.º', pic: '🪟', x: 50, y: 55 }, { id: 'p2', label: '2.º', pic: '🪟', x: 50, y: 70 }, { id: 'p1', label: '1.º', pic: '🪟', x: 50, y: 85 }] },
      { scene: 'building', say: 'Arriba hay tres puertas. La puerta de la terraza es la verde de la derecha.', en: 'Upstairs there are three doors. The roof terrace door is the green one, on the right.',
        yes: '¡Muy bien! Esa es la puerta.', yesEn: 'Very good! That\'s the door.',
        things: [{ id: 'verdeI', pic: '🚪', bg: '#7dcea0', x: 18, y: 55 }, { id: 'roja', pic: '🚪', bg: '#f1948a', x: 50, y: 55 }, { id: 'verdeD', pic: '🚪', bg: '#7dcea0', x: 82, y: 55, ok: true }] },
      { scene: 'roofs', say: 'Mira: Zeta está detrás de una planta, encima de una silla.', en: 'Look: Zeta is behind a plant, on a chair.',
        yes: '¡Sí! ¡Ahí está Zeta!', yesEn: 'Yes! There\'s Zeta!',
        things: [{ id: 'silla', pic: '🪑', x: 18, y: 60 }, { id: 'plantasilla', pic: '🪴🪑', x: 40, y: 60, ok: true }, { id: 'planta', pic: '🪴', x: 62, y: 60 }, { id: 'mesa', pic: '🪴🍽️', x: 84, y: 60 }] },
    ],
    end: '¡Bienvenid{o|a} a la terraza! ¡Hay una fiesta!', endEn: 'Welcome to the roof terrace! There\'s a party!',
  },
  diary: {
    title: ['Mi casa', 'My home'],
    intro: 'Tu diario: ¿dónde vives? Elige una frase en cada línea.', introEn: 'Your diary: where do you live? Choose one sentence in each line.',
    slots: [
      { id: 'a', opts: [{ es: 'Vivo en Lavapiés, en un piso compartido.', en: 'I live in Lavapiés, in a shared flat.' },
        { es: 'Vivo en un piso pequeño, pero luminoso.', en: 'I live in a small but bright flat.' },
        { es: 'Vivo en Madrid, cerca del metro.', en: 'I live in Madrid, near the metro.' }] },
      { id: 'b', opts: [{ es: 'Voy al trabajo en metro.', en: 'I go to work by metro.' },
        { es: 'Voy al trabajo en autobús.', en: 'I go to work by bus.' },
        { es: 'Voy a clase en bicicleta.', en: 'I go to class by bike.' }] },
    ],
  },
  favores: [
    { id: 'w2f1', after: 'w2e4', icon: '🔑', title: ['Las llaves de Irene', 'Irene\'s keys'], who: 'irene', bg: 'flat', cast: ['h'], pay: 2,
      intro: [
        { w: 'n', es: 'Tienes un mensaje de voz de Irene.', en: 'You have a voice message from Irene.', pic: '📱' },
        { w: 'n', es: 'Escucha el mensaje y ordena las palabras.', en: 'Listen to the message and put the words in order.' },
      ],
      kits: [
        { kit: 'ordena', def: { who: 'irene', items: [
          { es: 'Hola, {name}, soy Irene.', en: 'Hi, {name}, it\'s Irene.' },
          { es: '¿Dónde están mis llaves?', en: 'Where are my keys?' },
          { es: 'Creo que están en el salón.', en: 'I think they\'re in the living room.' },
        ] } },
        { kit: 'escena', def: { who: 'irene', bg: 'flat', scene: 'room', face: '🔑', pick: 1,
          wrong: 'No, ahí no están. Escucha otra vez.', wrongEn: 'No, they aren\'t there. Listen again.', yes: '¡Sí! ¡Las llaves!', yesEn: 'Yes! The keys!',
          decor: [{ pic: '🛋️', x: 22, y: 62, size: 4 }, { pic: '📚', x: 52, y: 30, size: 3.2 }, { pic: '💡', x: 72, y: 55, size: 2.2 }, { pic: '🚪', x: 90, y: 50, size: 4 }],
          pool: [
            { say: 'Creo que las llaves están debajo del sofá.', en: 'I think the keys are under the sofa.', target: 'sofa' },
            { say: 'Creo que las llaves están encima de la estantería.', en: 'I think the keys are on top of the bookcase.', target: 'estanteria' },
            { say: 'Creo que las llaves están al lado de la lámpara.', en: 'I think the keys are next to the lamp.', target: 'lampara' },
            { say: 'Creo que las llaves están en el armario.', en: 'I think the keys are in the cupboard.', target: 'armario' },
          ].map(R => Object.assign(R, { things: [{ id: 'sofa', pic: '❔', x: 22, y: 84, spot: true }, { id: 'estanteria', pic: '❔', x: 52, y: 10, spot: true },
            { id: 'lampara', pic: '❔', x: 62, y: 60, spot: true }, { id: 'armario', pic: '❔', x: 90, y: 50, spot: true }] })) } },
      ],
      thanks: [{ w: 'irene', es: '¡Mis llaves! ¡Muchas gracias, {name}! Aquí tienes dos euros para un café.', en: 'My keys! Thanks a lot, {name}! Here are two euros for a coffee.', pic: '🔑' }],
      again: [{ w: 'irene', es: '¡Otra vez mis llaves! ¡Soy un desastre! Gracias, {name}.', en: 'My keys again! I\'m hopeless! Thanks, {name}.' }] },
    { id: 'w2f2', after: 'w2e6', icon: '🥖', title: ['La compra de Amparo', 'Amparo\'s shopping'], who: 'amparo', bg: 'flat', pay: 5,
      intro: [
        { w: 'amparo', es: '¡Hola, {name}! El ascensor no funciona... y yo vivo en el quinto.', en: 'Hello, {name}! The lift doesn\'t work... and I live on the fifth floor.', pic: '🛗' },
        { w: 'amparo', es: '¿Me compras una barra de pan y un litro de leche, por favor?', en: 'Could you buy me a loaf of bread and a litre of milk, please?', pic: '🥖🥛', ch: [
          { es: '¡Claro! Voy ahora.', en: 'Of course! I\'ll go now.', r: [{ w: 'amparo', es: '¡Gracias! Mira el mapa del barrio.', en: 'Thanks! Look at the map of the neighbourhood.' }] }] },
      ],
      kits: [
        { kit: 'barrio', def: Object.assign({}, W2_BARRIO, { rounds: [{ who: 'amparo', target: 'panaderia', say: 'Primero, el pan. La panadería está a la izquierda del parque.', en: 'First, the bread. The bakery is to the left of the park.', yes: '¡Muy bien! Es la panadería de Omar.', yesEn: 'Very good! It\'s Omar\'s bakery.' }] }) },
        { kit: 'talk', bg: 'day', cast: ['omar', 'h'], lines: [
          { w: 'omar', es: '¡Buenos días! ¿Qué quieres?', en: 'Good morning! What would you like?', ch: [
            { es: 'Una barra de pan, por favor.', en: 'A loaf of bread, please.', pay: 1, r: [{ w: 'omar', es: 'Aquí tienes. Un euro, por favor. ¡Gracias!', en: 'Here you are. One euro, please. Thanks!', pic: '🥖' }] }] }] },
        { kit: 'barrio', def: Object.assign({}, W2_BARRIO, { rounds: [{ who: 'amparo', target: 'super', say: 'Ahora, la leche. El supermercado está enfrente del parque, al lado de la farmacia.', en: 'Now, the milk. The supermarket is opposite the park, next to the pharmacy.', yes: '¡Eso es! El supermercado.', yesEn: 'That\'s it! The supermarket.' }] }) },
        { kit: 'talk', bg: 'day', cast: ['wei', 'h'], lines: [
          { w: 'wei', es: '¡Hola, {name}! ¿Qué necesitas?', en: 'Hi, {name}! What do you need?', ch: [
            { es: 'Un litro de leche, por favor. Nada más.', en: 'A litre of milk, please. Nothing else.', pay: 1, r: [{ w: 'wei', es: 'Un euro. ¡Hasta luego!', en: 'One euro. See you!', pic: '🥛' }] }] }] },
      ],
      thanks: [
        { w: 'amparo', es: '¡Ay, gracias, {name}! Cinco pisos a pie... ¡Qué amable!', en: 'Oh, thank you, {name}! Five floors on foot... How kind!' },
        { w: 'amparo', es: 'Aquí tienes cinco euros. ¡Y un poco de pescado para Zeta!', en: 'Here are five euros. And a bit of fish for Zeta!', pic: '💶🐟' }],
      again: [{ w: 'amparo', es: '¡Pan y leche otra vez! Gracias, cariño. ¡Eres un sol!', en: 'Bread and milk again! Thank you, dear. You\'re an angel!' }] },
  ],
  postcards: [
    { id: 'lavapies', ep: 'w2e2', place: 'Lavapiés', icon: '🏘️', pin: [44, 60], bg: 'day', cast: ['irene', 'h'], es: 'Lavapiés es mi barrio. Hay gente de muchos países.', en: 'Lavapiés is my neighbourhood. There are people from lots of countries.' },
    { id: 'piso', ep: 'w2e3', place: 'Mi piso', icon: '🔑', pin: [30, 72], bg: 'flat', cast: ['h', 'z'], es: 'Mi piso está en la calle de las Flores, número doce.', en: 'My flat is on Calle de las Flores, number twelve.' },
    { id: 'terraza', ep: 'w2e6', place: 'La terraza', icon: '🎶', pin: [18, 58], bg: 'terraza', cast: ['amparo', 'martina', 'h', 'z'], es: 'La terraza de mi edificio: ¡una fiesta con los vecinos!', en: 'The roof terrace of my building: a party with the neighbours!' },
  ],
};
WORLD2.extras = W2_EXTRAS;
{ const t = WORLD2.texts, s = WORLD2.speech; WORLD2.texts = () => [...t.call(WORLD2), ...extrasTexts(W2_EXTRAS)]; WORLD2.speech = () => [...(s ? s.call(WORLD2) : []), ...extrasSpeech(W2_EXTRAS)]; }
INLINE.boss2 = d => Escena(W2_EXTRAS.boss, d);
INLINE.diario2 = d => Diario.build(2, d);

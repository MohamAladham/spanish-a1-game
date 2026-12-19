// ===== worlds/w7.js: World 7 · De bares y restaurantes (Unidad 7) — all Spanish lives here =====
// Sunday (day 14): «Camarero/a por un día». The hero works at Bar Pablo (Calle de Alcalá 47) because Pablo's waiter has
// Manolo's flu. Zeta comes to work in the backpack, rides back from the Plaza Mayor in the bread bag, takes Manolo's napkin
// at lunch and vanishes. Breakfast rush → the bread errand (Sol, Calle Mayor, Plaza Mayor: María's bocadillo de calamares) →
// Elena's class at aperitivo time → Amparo's family and the menú del día → Pablo's break, the TV quiz, Jorge's interview →
// the dinner rush (Kate's birthday, Sophie's parents' last dinner) → the black cat takes the calamares → back to Lavapiés.
// Grammar: question words (+ ¿qué es…? / ¿cuál es…?, ¿por qué? → porque), impersonal se, traer / llevar (+ llevar = contain),
// ordering and paying phrases, ¡Buen provecho! – ¡Igualmente!
// Rules: A1 Spain Spanish, every line has `en`. Tú between waiters and customers; usted with Lucía, Luc and Giulia (both ways)
// and from the hero to Amparo.
'use strict';

// Pablo's chalkboard behind the counter (Stage 'barra'; lines split by \n). Stage boards are scenery: not counted as input.
const W7_PIZARRA = 'MENÚ DEL DÍA: 13,90 €\nprimero · segundo · postre\npan y bebida\nPlato del día: paella\nPincho de tortilla\nde {name}: 2,50 €';

// ---------------- Episode 1 · El primer día (the flat 8:00 → Bar Pablo 9:00) ----------------
// Las normas (Escena): Pablo reads the rules on the door → can you, or can't you?
const W7_SINO = [{ id: 'si', pic: '✅', label: 'Sí, se puede.', x: 28, y: 62, size: 2.6 }, { id: 'no', pic: '🚫', label: 'No se puede.', x: 72, y: 62, size: 2.6 }];
const W7_NORMAS = {
  who: 'pablo', bg: 'barra', scene: 'barra', face: '📋',
  intro: 'Mira las normas del bar, en la puerta. Escucha y toca: ¿se puede o no se puede?', introEn: 'Look at the bar\'s rules, on the door. Listen and tap: can you or can\'t you?',
  wrong: 'No, escucha bien.', wrongEn: 'No, listen carefully.',
  rounds: [
    { say: 'Aquí no se puede fumar. Ni dentro ni en la puerta.', en: 'You can\'t smoke here. Not inside, not at the door.', item: { pic: '🚬' }, target: 'no',
      yes: 'Eso es: no se puede fumar.', yesEn: 'That\'s it: no smoking.' },
    { say: 'Se puede pagar con tarjeta o en efectivo.', en: 'You can pay by card or in cash.', item: { pic: '💳💶' }, target: 'si',
      yes: '¡Sí! Con tarjeta o en efectivo, como quieras.', yesEn: 'Yes! By card or in cash, as you like.' },
    { say: 'En la terraza se puede comer y beber.', en: 'You can eat and drink on the terrace.', item: { pic: '⛱️🍺' }, target: 'si',
      yes: 'Muy bien. ¡La terraza es lo mejor del bar!', yesEn: 'Very good. The terrace is the best part of the bar!' },
    { say: 'Los clientes no pueden entrar en la cocina: ¡es para los camareros!', en: 'Customers can\'t go into the kitchen: it\'s for the waiters!', item: { pic: '🍳' }, target: 'no',
      yes: 'Eso es. ¡Mi cocina, mis normas! Ja, ja.', yesEn: 'That\'s it. My kitchen, my rules! Ha ha.' },
    { say: 'En este bar se habla español... ¡y un poco de inglés!', en: 'In this bar we speak Spanish... and a bit of English!', item: { pic: '🗣️🇪🇸🇬🇧' }, target: 'si',
      yes: '¡Sí! Se habla español con todos los clientes.', yesEn: 'Yes! We speak Spanish with all the customers.' },
    { say: 'Y la última norma: no se puede entrar con perros.', en: 'And the last rule: no dogs allowed.', item: { pic: '🐕' }, target: 'no',
      yes: '¡Eso es! No se puede entrar con perros... ni con gatos.', yesEn: 'That\'s it! No dogs allowed... and no cats.' },
  ].map(R => Object.assign(R, { things: W7_SINO })),
  end: 'Muy bien, {name}. ¡Ya sabes las normas del bar!', endEn: 'Very good, {name}. Now you know the bar\'s rules!',
};

// El camarero (Camarero kit), breakfast: traer = towards the speaker, llevar = away from the speaker
const W7_CAMARERO_A = {
  who: 'pablo', face: '☕', bg: 'barra', tips: true,
  seats: { barra: 'pablo', m1: 'omar', m2: 'fatou', m4: 'karim', m5: 'lucia', t7: 'ines' },
  intro: 'Escucha bien. «Tráeme» es: aquí, a mí. «Lleva» es: allí, a otra mesa. Toca la cosa y después, el sitio.', introEn: 'Listen carefully. "Bring me" means: here, to me. "Take" means: over there, to another table. Tap the thing and then the place.',
  wrong: 'No, ahí no.', wrongEn: 'No, not there.',
  rounds: [
    { who: 'pablo', say: 'Lleva este café con leche a la mesa uno. Es para Omar.', en: 'Take this white coffee to table one. It\'s for Omar.',
      item: { pic: '☕', label: 'el café con leche' }, from: 'barra', to: 'm1', yes: 'Eso es: a la mesa uno.', yesEn: 'That\'s it: to table one.' },
    { who: 'fatou', say: '{name}, ¿me traes un té, por favor?', en: '{name}, can you bring me a tea, please?',
      item: { pic: '🍵', label: 'el té' }, from: 'barra', to: 'm2', yes: '¡Gracias, {name}!', yesEn: 'Thanks, {name}!' },
    { who: 'pablo', say: 'Ahora, tráeme las tazas de la mesa uno. ¡Omar ya se va!', en: 'Now bring me the cups from table one. Omar\'s leaving!',
      item: { pic: '🫖', label: 'las tazas' }, from: 'm1', to: 'barra', yes: 'Perfecto. Las tazas sucias, siempre aquí, a la barra.', yesEn: 'Perfect. Dirty cups, always here, to the bar.' },
    { who: 'karim', say: '¿Me traes los zumos de naranja para los niños?', en: 'Can you bring me the orange juices for the kids?',
      item: { pic: '🧃🧃', label: 'los zumos' }, from: 'barra', to: 'm4', yes: '¡Gracias! Chicos, ¡los zumos!', yesEn: 'Thanks! Boys, the juices!' },
    { who: 'pablo', say: 'Ve a la cocina y lleva las tostadas a la mesa cinco.', en: 'Go to the kitchen and take the toast to table five.',
      item: { pic: '🍞', label: 'las tostadas' }, from: 'cocina', to: 'm5', yes: 'Muy bien: la mesa cinco es la de Lucía.', yesEn: 'Very good: table five is Lucía\'s.' },
    { who: 'lucia', say: 'Perdone, ¿me trae un poco de azúcar, por favor?', en: 'Excuse me, could you bring me a little sugar, please? (formal)',
      item: { pic: '🍬', label: 'el azúcar' }, from: 'barra', to: 'm5', yes: 'Muchas gracias. Es usted muy amable.', yesEn: 'Thank you very much. You\'re very kind. (formal)' },
    { who: 'ines', say: '¡{name}! ¿Me traes la carta, por favor?', en: '{name}! Can you bring me the menu, please?',
      item: { pic: '📜', label: 'la carta' }, from: 'barra', to: 't7', yes: '¡Gracias! A ver... ¿qué hay hoy?', yesEn: 'Thanks! Let\'s see... what is there today?' },
    { who: 'pablo', say: 'Y ahora, tráeme el plato de la mesa dos, por favor.', en: 'And now, bring me the plate from table two, please.',
      item: { pic: '🍽️', label: 'el plato' }, from: 'm2', to: 'barra', yes: '¡Muy bien! Ya lo sabes: traer, hacia mí; llevar, a otro sitio.', yesEn: 'Very good! Now you know: traer, towards me; llevar, somewhere else.' },
  ],
  end: '¡Qué rápid{o|a} eres, {name}! Mira el bote de las propinas: ¡ya tiene dinero!', endEn: 'You\'re so fast, {name}! Look at the tips jar: it\'s already got money in it!',
};

SCRIPTS.w7e1 = [
  { stage: ['flat', ['h', 'z'], 'La cocina'] },
  { w: 'n', es: 'Es domingo. Son las ocho de la mañana. ¡Hoy {name} trabaja en el bar de Pablo!', en: 'It\'s Sunday. It\'s eight in the morning. Today {name} is working at Pablo\'s bar!', pic: '☀️☕' },
  { w: 'n', es: '{name} se levanta a las seis y media y hace una tortilla de patatas para el bar.', en: '{name} gets up at half past six and makes a Spanish omelette for the bar.', pic: '🍳' },
  { stage: ['flat', ['irene', 'h', 'z'], 'La cocina'] },
  { w: 'irene', es: '¡Buenos días! ¿Qué haces tan temprano? ¡Es domingo!', en: 'Good morning! What are you doing so early? It\'s Sunday!' },
  { w: 'h', es: 'Hoy trabajo de camarer{o|a} en el bar de Pablo. Su camarero tiene gripe.', en: 'Today I\'m working as a waiter at Pablo\'s bar. His waiter has flu.', pic: '🧑‍🍳' },
  { w: 'irene', es: '¿De verdad? ¿A qué hora empiezas?', en: 'Really? What time do you start?' },
  { w: 'h', es: 'Empiezo a trabajar a las nueve y termino a las doce de la noche.', en: 'I start work at nine and I finish at twelve at night.' },
  { w: 'irene', es: '¿Qué hora es? ¿Son las ocho y cinco? ¡Uy! ¿Te duchas antes de salir?', en: 'What time is it? Five past eight? Oops! Are you having a shower before you go out?', pic: '🕗' },
  { w: 'h', es: 'Sí, me ducho, me visto y me peino en diez minutos. Hoy no desayuno: ¡no hay tiempo!', en: 'Yes, I shower, get dressed and do my hair in ten minutes. Today I\'m skipping breakfast: there\'s no time!', pic: '🚿' },
  { w: 'irene', es: '¿Y qué te pones? ¿Te vistes de negro?', en: 'And what are you putting on? Are you dressing in black?' },
  { w: 'h', es: 'Me pongo el uniforme: hoy llevo una camisa blanca y unos pantalones negros. Los camareros se visten de blanco y negro.', en: 'I\'m putting on the uniform: today I\'m wearing a white shirt and some black trousers. Waiters dress in black and white.', pic: '👔👖' },
  { w: 'irene', es: '¡Venga! ¿Todavía te estás vistiendo? ¡Son las ocho y veinte!', en: 'Come on! Are you still getting dressed? It\'s twenty past eight!', pic: '🕗' },
  { w: 'irene', es: 'Mi hermano se afeita, se baña con agua fría todas las mañanas, se viste en un minuto... ¡y nunca está resfriado! Ja, ja.', en: 'My brother shaves, has a cold bath every morning, gets dressed in a minute... and he never has a cold! Ha ha.', pic: '🚿🥶' },
  { w: 'irene', es: 'Yo, los domingos, normalmente me levanto a las diez. A veces me baño... ¡y casi nunca me peino! Ja, ja.', en: 'Me, on Sundays, I normally get up at ten. Sometimes I have a bath... and I hardly ever do my hair! Ha ha.', pic: '🛁' },
  { w: 'h', es: 'Pues yo suelo levantarme a las siete. Pero hoy, a las seis y media: ¡la tortilla!', en: 'Well, I usually get up at seven. But today, at half past six: the tortilla!' },
  { w: 'irene', es: '¿Sueles trabajar los domingos?', en: 'Do you usually work on Sundays?' },
  { w: 'h', es: '¡No, nunca! Trabajo cinco días a la semana. ¡Hoy es la primera vez! Ja, ja.', en: 'No, never! I work five days a week. Today\'s the first time! Ha ha.' },
  { w: 'irene', es: '¿Y dónde está el bar de Pablo? No me acuerdo.', en: 'And where is Pablo\'s bar? I can\'t remember.' },
  { w: 'h', es: 'En la calle de Alcalá, en el número cuarenta y siete. Voy en metro.', en: 'On the Calle de Alcalá, at number forty-seven. I\'m going by metro.', pic: '🚇' },
  { w: 'irene', es: '¿Cuántas horas trabajas hoy?', en: 'How many hours are you working today?' },
  { w: 'h', es: '¡Muchas! Desde las nueve de la mañana hasta las doce de la noche.', en: 'Lots! From nine in the morning until twelve at night.', pic: '🕘➡️🕛' },
  { w: 'irene', es: 'Normalmente no te acuestas nunca después de las once. ¡Esta noche, a la una! Ja, ja.', en: 'Normally you never go to bed after eleven. Tonight, at one! Ha ha.' },
  { w: 'h', es: 'Es verdad: nunca me acuesto después de las once. ¡Hoy es un día especial!', en: 'That\'s true: I never go to bed after eleven. Today is a special day!' },
  { w: 'irene', es: '¿Quince horas? ¿Y por qué trabajas un domingo? ¡Es tu día libre!', en: 'Fifteen hours? And why are you working on a Sunday? It\'s your day off!', ch: [
    { es: 'Porque Pablo es mi amigo y necesita ayuda.', en: 'Because Pablo is my friend and he needs help.', r: [{ w: 'irene', es: '¡Qué buen{|a} amig{o|a} eres!', en: 'What a good friend you are!' }] },
    { es: 'Porque me encanta hablar con la gente.', en: 'Because I love talking to people.', r: [{ w: 'irene', es: '¡Pues en un bar se habla mucho! Ja, ja.', en: 'Well, in a bar there\'s a lot of talking! Ha ha.' }] },
  ] },
  { w: 'irene', es: '¿Y cómo es el uniforme? ¿Quién cocina? ¿Cuándo comes? ¡Ay, perdona! Hoy tengo muchas preguntas. Ja, ja.', en: 'And what\'s the uniform like? Who cooks? When do you eat? Oh, sorry! I\'ve got a lot of questions today. Ha ha.' },
  { w: 'h', es: 'Llevo un delantal negro. Pablo cocina. ¡Y como a las cinco!', en: 'I wear a black apron. Pablo cooks. And I eat at five!', pic: '🧑‍🍳' },
  { w: 'irene', es: '¿Y qué llevas en la mochila?', en: 'And what have you got in your backpack?', pic: '🎒' },
  { w: 'h', es: 'El delantal y el móvil. Y llevo la tortilla al bar: ¡Pablo la quiere para los clientes!', en: 'The apron and my phone. And I\'m taking the tortilla to the bar: Pablo wants it for the customers!', pic: '🎒🍳' },
  { w: 'irene', es: '¡Qué bien huele! ¿Me traes un pincho de tortilla esta noche?', en: 'It smells so good! Will you bring me a piece of tortilla tonight?' },
  { w: 'h', es: '¡Claro! Te traigo un pincho.', en: 'Of course! I\'ll bring you a piece.' },
  { w: 'irene', es: 'Mientras trabajas, yo pongo la lavadora y tiendo la ropa en la terraza. ¡Qué domingo tan aburrido! Ja, ja.', en: 'While you\'re working, I\'m putting the washing machine on and hanging the washing on the terrace. What a boring Sunday! Ha ha.', pic: '🧺' },
  { w: 'h', es: 'Salgo de casa a las ocho y media. ¡Sé buena, Zeta!', en: 'I\'m leaving home at half past eight. Be good, Zeta!' },
  { w: 'n', es: 'Nadie mira la mochila. Zeta salta dentro... ¡y no se mueve!', en: 'Nobody is looking at the backpack. Zeta jumps inside... and doesn\'t move!', pic: '🎒🐈' },
  { w: 'h', es: 'Bueno, ¡me voy! ¡Hasta luego, Irene!', en: 'Right, I\'m off! See you later, Irene!' },
  { w: 'irene', es: '¡Hasta luego! ¡Y no te comas la tortilla en el metro! Ja, ja.', en: 'See you later! And don\'t eat the tortilla on the metro! Ha ha.' },
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'Son las nueve menos diez. El bar de Pablo, en la calle de Alcalá, cuarenta y siete.', en: 'It\'s ten to nine. Pablo\'s bar, at Calle de Alcalá forty-seven.', pic: '☕🍺' },
  { w: 'pablo', es: '¡{name}! ¡Qué bien! Pasa, pasa. Toma: tu libreta.', en: '{name}! Great! Come in, come in. Here you go: your notepad.', pic: '📝' },
  { w: 'pablo', es: 'Y un bolígrafo. Yo siempre pierdo los bolígrafos... ¡Toma dos!', en: 'And a pen. I always lose my pens... Take two!', pic: '🖊️🖊️' },
  { w: 'h', es: '¿Qué tal estoy? ¿Parezco camarer{o|a} de verdad?', en: 'How do I look? Do I look like a real waiter?', pic: '🧑‍🍳' },
  { w: 'pablo', es: '¡Pareces {un|una} profesional! Ja, ja.', en: 'You look like a professional! Ha ha.' },
  { w: 'pablo', es: '¿Traes la tortilla?', en: 'Have you brought the tortilla?' },
  { w: 'h', es: 'Sí, aquí está. ¡La traigo en la mochila!', en: 'Yes, here it is. I\'ve brought it in my backpack!', pic: '🎒🍳' },
  { w: 'pablo', es: '¿Y cuál es tu receta? ¿Qué ingredientes lleva?', en: 'And what\'s your recipe? What ingredients are in it?', pic: '📖' },
  { w: 'h', es: 'Pelo las patatas, las lavo y las corto. Frío las patatas y la cebolla en la sartén con aceite y añado un poco de sal.', en: 'I peel the potatoes, wash them and cut them. I fry the potatoes and the onion in the frying pan with oil and add a little salt.', pic: '🥔🔪🍳' },
  { w: 'h', es: 'Después echo los huevos, lo mezclo todo... y al final, saco la tortilla de la sartén.', en: 'Then I pour in the eggs, mix it all... and at the end, I take the tortilla out of the frying pan.', pic: '🥚🍳' },
  { w: 'pablo', es: '¡Qué buena pinta! Mira la pizarra: «Pincho de tortilla de {name}». ¡Ja, ja! ¡Eres famos{o|a}!', en: 'It looks great! Look at the board: "{name}\'s tortilla". Ha ha! You\'re famous!', pic: '🍳' },
  { w: 'pablo', es: 'Te enseño el bar. Esta es la barra: aquí pongo los cafés, las cervezas y las tapas.', en: 'I\'ll show you round the bar. This is the counter: here I put the coffees, the beers and the tapas.', pic: '☕🍺' },
  { w: 'pablo', es: 'Al fondo, a la izquierda, está la cocina. Y los servicios están al fondo a la derecha.', en: 'At the back, on the left, is the kitchen. And the toilets are at the back on the right.', pic: '🍳🚻' },
  { w: 'pablo', es: 'En la cocina está todo: la nevera con el queso, el jamón y el atún; la sartén, los cuchillos y las cucharas.', en: 'In the kitchen there\'s everything: the fridge with the cheese, the ham and the tuna; the frying pan, the knives and the spoons.', pic: '🧊🍳🔪🥄' },
  { w: 'pablo', es: 'Dentro hay seis mesas. Fuera, en la terraza, dos mesas más.', en: 'Inside there are six tables. Outside, on the terrace, two more tables.', pic: '⛱️' },
  { w: 'pablo', es: 'La terraza está delante del bar. La cocina, detrás de la barra. Y la mesa seis está entre la ventana y la mesa cinco.', en: 'The terrace is in front of the bar. The kitchen, behind the counter. And table six is between the window and table five.', pic: '🗺️' },
  { w: 'pablo', es: 'Mi bar está en el centro de Madrid: aquí viene gente de todo el mundo.', en: 'My bar is in the centre of Madrid: people from all over the world come here.', pic: '🌍' },
  { w: 'h', es: '¿A qué hora cierra el bar?', en: 'What time does the bar close?' },
  { w: 'pablo', es: 'Mira el cartel de la puerta: «Abre de 7 a 24 h, todos los días». ¡Muchas horas!', en: 'Look at the sign on the door: "Open from 7 am to midnight, every day". Lots of hours!', pic: '🕖' },
  { w: 'pablo', es: 'Los domingos vienen los vecinos de siempre. ¿Los conoces?', en: 'On Sundays the usual neighbours come. Do you know them?' },
  { w: 'h', es: '¡Sí, conozco a muchos: a Omar, a Fatou, a Karim...!', en: 'Yes, I know lots of them: Omar, Fatou, Karim...!' },
  { w: 'pablo', es: 'Una norma para los camareros: se lavan las manos y se ponen el delantal. ¡Lávate las manos, {name}!', en: 'A rule for waiters: they wash their hands and put on their apron. Wash your hands, {name}!', pic: '🧼' },
  { w: 'pablo', es: 'Esta es la carta: las tapas, los pinchos, las raciones y los bocadillos.', en: 'This is the menu: tapas, pinchos, portions and sandwiches.', pic: '📜' },
  { w: 'pablo', es: 'Y en la pizarra, el menú del día: primer plato, segundo plato, postre, pan y bebida. Trece euros con noventa.', en: 'And on the board, the set lunch menu: first course, main course, dessert, bread and a drink. Thirteen euros ninety.', pic: '📋' },
  { w: 'h', es: '¿Y qué es el plato del día?', en: 'And what is the dish of the day?' },
  { w: 'pablo', es: 'Es un plato especial, solo para hoy. Hoy el plato del día es paella: ¡los domingos siempre hay paella!', en: 'It\'s a special dish, just for today. Today the dish of the day is paella: on Sundays there\'s always paella!', pic: '🥘' },
  { w: 'pablo', es: 'Mi bar no es un restaurante elegante: es un bar de barrio. ¡Pero la comida es muy buena!', en: 'My bar isn\'t a posh restaurant: it\'s a neighbourhood bar. But the food is really good!' },
  { w: 'pablo', es: 'Escucha: en un bar, casi todos nos hablamos de tú. Al cliente le dices: «¿Qué te pongo?».', en: 'Listen: in a bar, almost everybody uses «tú». You say to the customer: "What can I get you?"' },
  { w: 'h', es: '¿Y con las personas mayores?', en: 'And with older people?' },
  { w: 'pablo', es: 'Con algunos clientes, de usted: «¿Qué le pongo?». Tú mira y escucha.', en: 'With some customers, «usted»: "What can I get you?" (formal). You just watch and listen.' },
  { w: 'pablo', es: 'Y ahora, los gestos. Mira mis manos.', en: 'And now, the gestures. Look at my hands.', pic: '✋' },
  { w: 'pablo', es: 'Con este gesto, el cliente dice: «La cuenta, por favor».', en: 'With this gesture, the customer says: "The bill, please".', pic: '✍️' },
  { w: 'pablo', es: 'Este es: «¡Qué rico!». Y este: «¡Ojo!», es decir, ten cuidado.', en: 'This one is: "Delicious!". And this one: "Watch out!", that is, be careful.', pic: '😘👌👁️' },
  { w: 'pablo', es: 'Y ahora, las normas. ¿Qué se puede hacer en mi bar?', en: 'And now, the rules. What can you do in my bar?', pic: '📋' },
  { run: 'normas7' },
  { stage: ['barra', ['pablo', 'h', 'z'], W7_PIZARRA] },
  { w: 'n', es: 'De la mochila sale un ruido...', en: 'A noise comes out of the backpack...', pic: '🎒' },
  { w: 'z', es: '¡Miau!', en: 'Miaow!', pic: '🐈' },
  { w: 'pablo', es: '¿Un gato? ¿En mi bar? ¡Es Zeta!', en: 'A cat? In my bar? It\'s Zeta!', pic: '😮' },
  { w: 'h', es: '¡Zeta! ¿Por qué estás en mi mochila?', en: 'Zeta! Why are you in my backpack?' },
  { w: 'pablo', es: 'Ja, ja. ¡Esta gata siempre viene a mi bar! Vale: puede estar en la terraza, pero no en la cocina. ¡Ojo!', en: 'Ha ha. This cat always comes to my bar! OK: she can stay on the terrace, but not in the kitchen. Watch out!' },
  { w: 'pablo', es: '¡Venga, Zeta, a la terraza! ¡Y a la cocina, no!', en: 'Come on, Zeta, out to the terrace! And not into the kitchen!' },
  { w: 'n', es: 'Zeta sale de la mochila y se sienta en una silla de la terraza, al sol.', en: 'Zeta gets out of the backpack and sits on a chair on the terrace, in the sun.', pic: '🐈☀️' },
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'Son las nueve y media. ¡Llegan los clientes del desayuno!', en: 'It\'s half past nine. The breakfast customers are arriving!', pic: '🥐☕' },
  { w: 'pablo', es: '¡Pon la cafetera, {name}! ¡Haz los cafés conmigo!', en: 'Put the coffee machine on, {name}! And make the coffees with me!', pic: '☕' },
  { w: 'pablo', es: 'Yo sirvo los cafés en la barra y tú los llevas a las mesas. ¡A trabajar!', en: 'I serve the coffees at the counter and you take them to the tables. Let\'s get to work!', pic: '☕' },
  { w: 'pablo', es: '¡Venga, {name}! Yo estoy en la barra. Tú llevas los cafés a las mesas y me traes los platos sucios. ¿Vale?', en: 'Come on, {name}! I\'m at the counter. You take the coffees to the tables and bring me the dirty plates. OK?' },
  { stage: ['barra', ['omar', 'fatou', 'h'], W7_PIZARRA] },
  { w: 'omar', es: '¡Buenos días, {name}! ¿Tú, de camarer{o|a}? ¡Qué sorpresa! Los domingos, después del trabajo, siempre desayuno aquí.', en: 'Good morning, {name}! You, a waiter? What a surprise! On Sundays, after work, I always have breakfast here.', pic: '🥖😴' },
  { w: 'omar', es: '¿Me pones una tostada con tomate, por favor?', en: 'Can I have some toast with tomato, please?', pic: '🍞🍅' },
  { w: 'h', es: '¡Ahora mismo! ¿Y para ti, Fatou?', en: 'Right away! And for you, Fatou?' },
  { w: 'fatou', es: 'Yo vengo de Urgencias: ¡qué noche! ¿Qué me recomiendas para comer?', en: 'I\'ve come from A&E: what a night! What do you recommend to eat?', pic: '🏥😩' },
  { w: 'h', es: 'Te recomiendo el pincho de tortilla. ¡Es de hoy!', en: 'I recommend the piece of tortilla. It\'s from today!', pic: '🍳' },
  { w: 'fatou', es: '¡Vale! Un pincho de tortilla, por favor.', en: 'OK! A piece of tortilla, please.' },
  { w: 'n', es: '{name} les lleva el pincho y la tostada.', en: '{name} takes them the tortilla and the toast.', pic: '🍳🍞' },
  { w: 'omar', es: '¡Buen provecho, Fatou!', en: 'Enjoy your meal, Fatou!' },
  { w: 'fatou', es: '¡Igualmente, Omar! Mmm... ¡qué rica la tortilla! Gracias, {name}.', en: 'You too, Omar! Mmm... the tortilla is delicious! Thanks, {name}.' },
  { w: 'h', es: '¡De nada!', en: 'You\'re welcome!' },
  { stage: ['barra', ['karim', 'h'], W7_PIZARRA] },
  { w: 'karim', es: '¡Hola, {name}! Una mesa para tres, por favor. Tengo dos hijos... ¡y siempre tienen hambre!', en: 'Hi, {name}! A table for three, please. I\'ve got two sons... and they\'re always hungry!', pic: '👨‍👦‍👦' },
  { w: 'karim', es: 'En Gaza se desayuna mucho: hummus, aceitunas, pan, huevos... ¡y té con menta! ¿Y en España, qué se desayuna?', en: 'In Gaza people have a big breakfast: hummus, olives, bread, eggs... and mint tea! And in Spain, what do people have for breakfast?', pic: '🫒🥚🍵' },
  { w: 'h', es: 'Aquí se desayuna poco: un café con leche y una tostada. ¡Y a las once, otro café! Ja, ja.', en: 'Here people have a small breakfast: a white coffee and toast. And at eleven, another coffee! Ha ha.', pic: '☕🍞' },
  { w: 'karim', es: 'Para los niños, dos zumos de naranja y un paquete de galletas. Y para mí, un café solo, sin azúcar. Me gusta amargo.', en: 'For the boys, two orange juices and a packet of biscuits. And for me, a black coffee, no sugar. I like it bitter.', pic: '🧃🍪☕' },
  { w: 'h', es: '¿Algo más?', en: 'Anything else?' },
  { w: 'karim', es: 'No, nada más, gracias.', en: 'No, nothing else, thanks.' },
  { stage: ['barra', ['lucia', 'h'], W7_PIZARRA] },
  { w: 'lucia', es: 'Buenos días. ¿Me pone un café con leche, por favor?', en: 'Good morning. Could I have a white coffee, please? (formal)', pic: '☕' },
  { w: 'h', es: 'Ahora mismo, señora. ¿Lo quiere con azúcar?', en: 'Right away, madam. Would you like it with sugar? (formal)' },
  { w: 'lucia', es: 'Sí, un poco, por favor.', en: 'Yes, a little, please.' },
  { w: 'h', es: 'Aquí tiene su café, señora.', en: 'Here\'s your coffee, madam. (formal)', pic: '☕' },
  { w: 'lucia', es: 'Gracias. ¿Y el camarero de siempre? Es un chico alto, delgado y lleva gafas.', en: 'Thank you. And the usual waiter? He\'s a tall, slim young man and he wears glasses.' },
  { w: 'lucia', es: 'Es moreno y tiene los ojos verdes. Tiene el pelo corto. Es muy simpático y un poco hablador.', en: 'He\'s dark-haired and has green eyes. He has short hair. He\'s very friendly and a bit chatty.' },
  { w: 'h', es: '¡Ah, el camarero de Pablo! Es bastante tranquilo y muy trabajador, ¿verdad? Hoy está en la cama.', en: 'Ah, Pablo\'s waiter! He\'s quite calm and very hard-working, isn\'t he? Today he\'s in bed.' },
  { w: 'lucia', es: '¿Cuánto es todo?', en: 'How much is it all?' },
  { w: 'h', es: 'Son dos euros con veinte.', en: 'That\'s two euros twenty.' },
  { w: 'lucia', es: '¿Puedo pagar con tarjeta de débito?', en: 'Can I pay with a debit card?', pic: '💳' },
  { w: 'h', es: 'Sí, claro. Aquí se puede pagar con tarjeta o en efectivo.', en: 'Yes, of course. Here you can pay by card or in cash.' },
  { w: 'h', es: 'Perdone, Lucía, esta es su tarjeta sanitaria. Ja, ja.', en: 'Excuse me, Lucía, this is your health card. Ha ha. (formal)', pic: '🪪' },
  { w: 'lucia', es: '¡Uy, perdón! Aquí tiene la tarjeta de débito.', en: 'Oops, sorry! Here\'s the debit card.', pic: '💳' },
  { stage: ['barra', ['ines', 'h'], W7_PIZARRA] },
  { w: 'ines', es: '¡Hola, {name}! ¿Trabajas aquí? ¡Qué bien! ¿Y Zeta? ¿Dónde está?', en: 'Hi, {name}! Are you working here? Great! And Zeta? Where is she?' },
  { w: 'h', es: 'Está en la terraza, al sol.', en: 'She\'s on the terrace, in the sun.', pic: '🐈☀️' },
  { w: 'ines', es: '¡Perfecto! Oye, mañana, lunes, tráeme a Zeta a la consulta, a las diez.', en: 'Perfect! Listen, tomorrow, Monday, bring Zeta to my surgery, at ten.', pic: '🩺' },
  { w: 'h', es: '¿Por qué? ¿Está enferma?', en: 'Why? Is she ill?' },
  { w: 'ines', es: 'No, no. Quiero ver una cosa. ¡Es un secreto! Ja, ja.', en: 'No, no. I want to check something. It\'s a secret! Ha ha.', pic: '🤫' },
  { w: 'h', es: '¿Tengo que pedir cita? ¿Puede ser a las diez y media?', en: 'Do I have to make an appointment? Could it be at half past ten?' },
  { w: 'ines', es: 'No hay que pedir cita. Pero a las diez en punto, ¿eh?', en: 'There\'s no need to make an appointment. But at ten o\'clock sharp, OK?' },
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'Ahora el bar está lleno de gente. ¡Rápido, {name}!', en: 'Now the bar is full of people. Quick, {name}!', pic: '🏃' },
  { run: 'camarero7a' },
  { w: 'h', es: '¡Uf! ¡Casi me caigo con la bandeja!', en: 'Phew! I nearly fell over with the tray!', pic: '🫨' },
  { w: 'n', es: 'Hace viento. ¡Las servilletas de la terraza vuelan! Zeta las mira... con mucho interés.', en: 'It\'s windy. The napkins on the terrace are flying away! Zeta watches them... with great interest.', pic: '🧻💨🐈' },
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'pablo', es: 'Mi camarero no se encuentra bien. Está muy mal: tiene fiebre y tiene tos.', en: 'My waiter isn\'t feeling well. He\'s in a bad way: he\'s got a temperature and a cough.', pic: '🤒' },
  { w: 'pablo', es: 'Mira, me escribe: «Me duele la cabeza y tengo fiebre: treinta y nueve. ¡Lo dice el termómetro!». ¡Pobre! Hoy no viene, claro. Él suele abrir el bar conmigo a las siete...', en: 'Look, he\'s texted me: "My head hurts and I\'ve got a temperature: thirty-nine. The thermometer says so!". Poor thing! He isn\'t coming today, of course. He usually opens the bar with me at seven...', pic: '📱🌡️' },
  { w: 'pablo', es: '¡Uy! ¡No queda pan! Y mi panadería está cerrada los domingos.', en: 'Oh no! There\'s no bread left! And my bakery is closed on Sundays.', pic: '🥖❌' },
  { w: 'pablo', es: '{name}, ve a la panadería de la calle Mayor y tráeme diez barras, por favor.', en: '{name}, go to the bakery on the Calle Mayor and bring me ten loaves, please.', pic: '🥖' },
  { w: 'h', es: '¿Dónde está la calle Mayor?', en: 'Where is the Calle Mayor?' },
  { w: 'pablo', es: 'Al lado de la Puerta del Sol. Sigue la calle de Alcalá hasta Sol y después, la calle Mayor.', en: 'Next to the Puerta del Sol. Follow the Calle de Alcalá to Sol and then the Calle Mayor.', pic: '🗺️' },
  { w: 'h', es: '¿Voy en metro?', en: 'Shall I go by metro?' },
  { w: 'pablo', es: '¡No! No está lejos de aquí: vas a pie en veinte minutos. Mira el mapa: la panadería está enfrente del mercado de San Miguel. ¡Son las diez menos cinco! ¡Corre!', en: 'No! It isn\'t far from here: you can walk it in twenty minutes. Look at the map: the bakery is opposite the San Miguel market. It\'s five to ten! Run!', pic: '🏃' },
];

// ---------------- Episode 2 · ¡No queda pan! (platform: Calle de Alcalá → Sol → Calle Mayor → Plaza Mayor, Sunday 10:00) ----------------
SCRIPTS.w7paco = [
  { w: 'paco', es: '¡Hola, {name}! Los domingos desayuno churros con mi madre en la Plaza Mayor. ¡Tiene noventa años y come seis churros! Ja, ja.', en: 'Hi, {name}! On Sundays I have churros for breakfast with my mother in the Plaza Mayor. She\'s ninety and she eats six churros! Ha ha.', pic: '👵🏻🥨' },
  { w: 'paco', es: '¿Y tú? ¿Trabajas hoy? ¿En qué bar?', en: 'And you? Are you working today? In which bar?', ch: [
    { es: 'En el bar de Pablo, en la calle de Alcalá.', en: 'In Pablo\'s bar, on the Calle de Alcalá.', r: [{ w: 'paco', es: '¡Lo conozco! ¡Tiene los mejores calamares de Madrid!', en: 'I know it! It\'s got the best squid in Madrid!' }] },
    { es: 'En el bar de Pablo. ¡Hoy soy camarer{o|a}!', en: 'In Pablo\'s bar. Today I\'m a waiter!', r: [{ w: 'paco', es: '¡Qué bien! Pues yo voy de cliente. ¡Tiene los mejores calamares de Madrid!', en: 'Great! Then I\'ll come as a customer. It\'s got the best squid in Madrid!' }] },
  ] },
];
SCRIPTS.w7dolores = [
  { w: 'dolores', es: '¡Hola, {name}! Hoy compro una tarta para la comida del domingo. ¡Viene toda mi familia!', en: 'Hi, {name}! Today I\'m buying a cake for Sunday lunch. My whole family is coming!', pic: '👵🏻🎂' },
  { w: 'dolores', es: '¿Cuál compro: la tarta de chocolate o la tarta de manzana?', en: 'Which one shall I buy: the chocolate cake or the apple cake?', ch: [
    { es: 'La de chocolate. ¡Es muy dulce!', en: 'The chocolate one. It\'s very sweet!', r: [{ w: 'dolores', es: '¡Vale! Mis nietos prefieren el chocolate.', en: 'OK! My grandchildren prefer chocolate.' }] },
    { es: 'La de manzana. ¡Me encanta!', en: 'The apple one. I love it!', r: [{ w: 'dolores', es: '¡Vale! La tarta de manzana es mi favorita.', en: 'OK! Apple cake is my favourite.' }] },
  ] },
];
SCRIPTS.w7hugo = [
  { w: 'hugo', es: '¡Hola! Normalmente toco en el Retiro, pero hoy, en la calle Mayor. Aquí se gana poco dinero... ¡pero se come muy bien! Ja, ja.', en: 'Hi! I normally play in the Retiro, but today, on the Calle Mayor. You don\'t earn much money here... but you eat really well! Ha ha.', pic: '🎸' },
];
SCRIPTS.w7raul = [
  { w: 'raul', es: '¡Ey, {name}! ¿Vas a la panadería? ¡Yo llevo churros a un piso de Sol! ¡Qué hambre!', en: 'Hey, {name}! Are you going to the bakery? I\'m taking churros to a flat in Sol! I\'m so hungry!', pic: '🚴🥘' },
];
SCRIPTS.w7maria = [
  { w: 'maria', es: '¡{name}! ¡Aquí, en los soportales! ¿Qué haces en la Plaza Mayor? Hoy empiezo pronto.', en: '{name}! Over here, under the arcades! What are you doing in the Plaza Mayor? I\'m starting early today.', pic: '👩🏽‍🍳' },
  { w: 'h', es: 'Busco pan para el bar de Pablo. ¡Hoy soy camarer{o|a}!', en: 'I\'m looking for bread for Pablo\'s bar. Today I\'m a waiter!' },
  { w: 'maria', es: 'La panadería está aquí al lado. Pero primero, ¡ven a mi terraza un momento!', en: 'The bakery is just here. But first, come to my terrace for a moment!' },
];
LEVELS.w7centro = {
  title: '¡No queda pan!', time: 'day', width: 184, exit: 176, exitLabel: '🏛️ Plaza Mayor', exitNeeds: 'w7maria',
  exitMsg: 'Busca a María, en los soportales de la Plaza Mayor.',
  intro: [{ w: 'n', es: 'La calle de Alcalá, domingo por la mañana. Son las diez. Los bares ya están abiertos.', en: 'The Calle de Alcalá, Sunday morning. It\'s ten o\'clock. The bars are already open.' },
    { w: 'n', es: 'Pablo necesita pan: diez barras. La panadería está en la calle Mayor, al lado de la Plaza Mayor.', en: 'Pablo needs bread: ten loaves. The bakery is on the Calle Mayor, next to the Plaza Mayor.' },
    { w: 'n', es: '¡Ojo! Los camareros llevan bandejas por las terrazas. ¡Salta! Y en las sombrillas se salta muy alto.', en: 'Watch out! The waiters are carrying trays across the terraces. Jump! And on the sunshades you bounce really high.' }],
  signs: [[4, '☀️ Domingo · 10:00'], [11, '🛣️ Calle de Alcalá'], [20, '📋 Menú del día: 13,90 € · pan y bebida'], [30, '🥘 Plato del día: paella'], [39, '🍢 Tapas · raciones · bocadillos'], [50, '🏠 Se alquila local'], [62, '🚲 Se venden bicis'], [72, '☀️ La Puerta del Sol'], [82, '🇬🇧 Aquí se habla inglés'], [92, '🛣️ Calle Mayor'], [100, '🔒 Cerrado los domingos'], [110, '🍦 Helados: chocolate, fresa, limón'], [125, '📋 De primero, sopa · De segundo, filete con patatas · De postre, flan'], [140, '🥖 Panadería: domingos de 8 a 14 h'], [150, '🦑 Bocadillo de calamares: 4 €'], [159, '💳 Se aceptan tarjetas'], [167, '🧑‍🍳 Se busca camarero'], [174, '🏛️ Plaza Mayor ➜']],
  buildings: [[6, 8, 6, 'BAR', '#f6ddcc'], [24, 8, 6, 'RESTAURANTE', '#fdebd0'], [46, 8, 6, 'SE ALQUILA', '#d6eaf8'], [58, 8, 6, 'BICIS', '#d5f5e3'],
    [68, 14, 7, 'PUERTA DEL SOL', '#f9e79f'], [96, 8, 6, 'TIENDA', '#e8daef'], [106, 8, 6, 'HELADERÍA', '#fadbd8'], [128, 8, 6, 'PANADERÍA', '#f9e79f'],
    [140, 8, 6, 'BOCADILLOS', '#fdebd0'], [162, 14, 7, 'PLAZA MAYOR', '#e59866']],
  umbrellas: [[20, 10], [34, 10], [114, 10], [148, 10], [156, 10]],
  waiters: [30, 54, 104, 150],
  npcs: [[12, 'vecino', 'w7amb0'], [26, 'raul', 'w7raul'], [44, 'vecina', 'w7amb1'], [76, 'paseante', 'w7amb2'], [88, 'dolores', 'w7dolores'],
    [116, 'hugo', 'w7hugo'], [136, 'paseante2', 'w7amb3'], [158, 'paco', 'w7paco'], [172, 'maria', 'w7maria']],
  q: [[18, 10, 'la carta'], [19, 10, 'coin'], [40, 10, 'la ración'], [41, 10, 'coin'], [64, 9, 'el bocadillo'], [65, 9, 'coin'],
    [98, 10, 'el helado'], [99, 10, 'coin'], [142, 10, 'los calamares'], [143, 10, 'coin']],
  plats: [[80, 11, 3, 'p'], [84, 8, 3, 'p'], [88, 5, 6, 'p'], [124, 11, 3, 'p']],
  steps: [[166, 3]],
  stickers: [[8, 12, 'el restaurante'], [30, 12, 'las tapas'], [52, 12, 'el pincho'], [86, 4, 'la paella'], [90, 4, 'el chocolate'], [118, 12, 'la tarta'], [146, 12, 'la bebida']],
  coins: [[22, 12, 3], [86, 4, 3], [112, 11, 3], [168, 12, 3]],
  gaps: [[42, 2], [94, 2], [122, 2], [138, 2]],
  enemies: [36, 60, 100, 130, 164],
  zeta: [48, 108, 170],
};
// after the level: under the arcades of the Plaza Mayor, the hero is the customer for once (🗣️ Tu turno)
SCRIPTS.w7e2b = [
  { stage: ['plaza', ['maria', 'h'], 'Restaurante · Plaza Mayor'] },

  { w: 'n', es: 'Son las diez y cuarto. La Plaza Mayor, en los soportales. Hay poca gente: es temprano.', en: 'It\'s quarter past ten. The Plaza Mayor, under the arcades. There aren\'t many people: it\'s early.', pic: '🏛️' },
  { w: 'n', es: 'En el centro de la plaza hay un rey a caballo. María trabaja en un restaurante de la plaza. Su terraza es muy bonita.', en: 'In the middle of the square there\'s a king on horseback. María works in a restaurant on the square. Its terrace is very pretty.', pic: '🐎⛱️' },
  { w: 'maria', es: '¡Hola, {name}! ¿Qué prefieres: una mesa al sol o a la sombra?', en: 'Hi, {name}! What do you prefer: a table in the sun or in the shade?', pic: '☀️⛱️' },
  { w: 'h', es: 'Prefiero el sol: tengo frío.', en: 'I prefer the sun: I\'m cold.', pic: '🥶' },
  { w: 'maria', es: 'Siéntate. Hoy tú eres {el cliente|la clienta} y yo, la camarera. Ja, ja. ¿Qué te pongo?', en: 'Sit down. Today you\'re the customer and I\'m the waitress. Ha ha. What can I get you?' },
  { w: 'h', es: '¿Qué me recomiendas?', en: 'What do you recommend?', tu: 1 },
  { w: 'maria', es: 'Te recomiendo el bocadillo de calamares. ¡Es el bocadillo más famoso de Madrid!', en: 'I recommend the squid sandwich. It\'s the most famous sandwich in Madrid!', pic: '🥖🦑' },
  { w: 'h', es: '¿Qué es un bocadillo de calamares?', en: 'What is a squid sandwich?' },
  { w: 'maria', es: 'Es pan con calamares fritos. ¡Muy rico! Los turistas siempre lo piden.', en: 'It\'s bread with fried squid. Delicious! Tourists always order it.' },
  { w: 'h', es: '¿Y qué lleva?', en: 'And what\'s in it?', tu: 1 },
  { w: 'maria', es: 'Lleva pan, calamares y un poco de limón. ¡Nada más!', en: 'It\'s got bread, squid and a bit of lemon. Nothing else!', pic: '🥖🦑🍋' },
  { w: 'h', es: 'Vale. ¿Me pones un bocadillo de calamares, por favor?', en: 'OK. Can I have a squid sandwich, please?', tu: 1 },
  { w: 'maria', es: '¡Muy bien! ¿Y para beber?', en: 'Very good! And to drink?' },
  { w: 'h', es: 'Para beber, agua, por favor.', en: 'To drink, water, please.', tu: 1 },
  { w: 'n', es: 'Cinco minutos después...', en: 'Five minutes later...', pic: '⏱️' },
  { w: 'maria', es: 'Aquí tienes. ¡Que aproveche!', en: 'Here you are. Enjoy!', pic: '🥖🦑💧' },
  { w: 'h', es: 'Perdona, ¿dónde están los servicios?', en: 'Excuse me, where are the toilets?', tu: 1 },
  { w: 'maria', es: 'Al fondo a la derecha.', en: 'At the back on the right.', pic: '🚻' },
  { w: 'n', es: '{name} come el bocadillo. ¡Está buenísimo!', en: '{name} eats the sandwich. It\'s delicious!', pic: '😋' },
  { w: 'maria', es: '¿Está rico, eh? Ja, ja.', en: 'It\'s good, isn\'t it? Ha ha.' },
  { w: 'h', es: '¿Me traes la cuenta, por favor?', en: 'Can you bring me the bill, please?', tu: 1 },
  { w: 'maria', es: 'Hoy no hay cuenta: ¡te invito yo!', en: 'There\'s no bill today: it\'s on me!' },
  { w: 'h', es: '¿De verdad? Pero... ¿cuánto vale el bocadillo?', en: 'Really? But... how much is the sandwich?' },
  { w: 'maria', es: 'Cuatro euros. ¡Pero hoy, para ti, nada!', en: 'Four euros. But today, for you, nothing!' },
  { w: 'h', es: '¡Muchas gracias, María! Todo muy bueno.', en: 'Thank you very much, María! Everything was really good.', tu: 1 },
  { stage: ['plaza', ['maria', 'h', 'z'], 'Restaurante · Plaza Mayor'] },
  { w: 'maria', es: '¡Mira! ¿Quién está debajo de la mesa?', en: 'Look! Who\'s under the table?', pic: '🐈' },
  { w: 'maria', es: '¡Es Zeta! Viene todos los días a las diez. ¡Le encantan mis calamares!', en: 'It\'s Zeta! She comes every day at ten. She loves my squid!', pic: '🐈🦑' },
  { w: 'h', es: '¡Zeta! ¿Por qué estás aquí? ¿No estás en la terraza del bar de Pablo?', en: 'Zeta! Why are you here? Aren\'t you on the terrace at Pablo\'s bar?' },
  { w: 'maria', es: 'Ja, ja. Los gatos van donde quieren.', en: 'Ha ha. Cats go wherever they like.' },
  { w: 'n', es: '{name} compra diez barras en la panadería de la calle Mayor y vuelve al bar. ¿Y Zeta? ¿Dónde está?', en: '{name} buys ten loaves at the bakery on the Calle Mayor and goes back to the bar. And Zeta? Where is she?', pic: '🥖🥖🥖' },
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'pablo', es: '¡Por fin! ¿Me traes el pan?', en: 'At last! Have you brought me the bread?' },
  { w: 'h', es: 'Sí, aquí tienes: diez barras.', en: 'Yes, here you are: ten loaves.', pic: '🥖' },
  { w: 'n', es: 'La bolsa del pan se mueve...', en: 'The bread bag moves...', pic: '🛍️' },
  { w: 'z', es: '¡Miau!', en: 'Miaow!', pic: '🐈' },
  { w: 'pablo', es: '¿Diez barras de pan... y una gata? ¡Ja, ja! ¡Zeta, a la terraza!', en: 'Ten loaves of bread... and a cat? Ha ha! Zeta, out to the terrace!', pic: '🥖🐈' },
];

// ---------------- Episode 3 · La hora del aperitivo (Bar Pablo, 12:30: Elena's class) ----------------
// ¿Qué lleva? (Plato kit): a student asks what's in a dish → Pablo answers → put every ingredient on the plate; «sin…» → take one off
const W7_INGRED = [
  { id: 'lechuga', pic: '🥬', label: 'lechuga' }, { id: 'tomate', pic: '🍅', label: 'tomate' }, { id: 'huevoduro', pic: '🥚', label: 'huevo duro' },
  { id: 'esparragos', pic: '🌱', label: 'espárragos' }, { id: 'aceitunas', pic: '🫒', label: 'aceitunas' }, { id: 'pepino', pic: '🥒', label: 'pepino' },
  { id: 'pimiento', pic: '🫑', label: 'pimiento' }, { id: 'ajo', pic: '🧄', label: 'ajo' }, { id: 'aceite', pic: '🫗', label: 'aceite' },
  { id: 'pan', pic: '🥖', label: 'pan' }, { id: 'calamares', pic: '🦑', label: 'calamares' }, { id: 'limon', pic: '🍋', label: 'limón' },
  { id: 'carne', pic: '🥩', label: 'carne' }, { id: 'cebolla', pic: '🧅', label: 'cebolla' }, { id: 'patata', pic: '🥔', label: 'patata' },
  { id: 'huevo', pic: '🍳', label: 'huevo' }, { id: 'jamon', pic: '🍖', label: 'jamón' },
];
const W7_PLATO = {
  who: 'pablo', face: '🥗', bg: 'barra', things: W7_INGRED,
  intro: 'Los clientes siempre preguntan: «¿Qué lleva?». Escucha y pon todo en el plato.', introEn: 'Customers always ask: "What\'s in it?". Listen and put everything on the plate.',
  wrong: 'No, eso no lleva {x}.', wrongEn: 'No, that hasn\'t got {x} in it.',
  rounds: [
    { who: 'larissa', ask: '¿Qué lleva la ensalada de la casa?', askEn: 'What\'s in the house salad?', dish: 'la ensalada', dishEn: 'the salad', pic: '🥗',
      say: 'Lleva lechuga, tomate, huevo duro, espárragos y aceitunas.', en: 'It\'s got lettuce, tomato, hard-boiled egg, asparagus and olives.',
      need: ['lechuga', 'tomate', 'huevoduro', 'esparragos', 'aceitunas'], sin: 'aceitunas',
      sinSay: '¡Ay, no me gustan las aceitunas! Sin aceitunas, por favor.', sinEn: 'Oh, I don\'t like olives! No olives, please.',
      yes: '¡Perfecto! Una ensalada sin aceitunas. ¡Gracias!', yesEn: 'Perfect! A salad without olives. Thanks!' },
    { who: 'bilal', ask: '¿Y qué es el gazpacho? ¿Qué lleva?', askEn: 'And what is gazpacho? What\'s in it?', dish: 'el gazpacho', dishEn: 'the gazpacho', pic: '🥣',
      say: 'Es una sopa fría. Lleva tomate, pepino, pimiento, ajo, aceite y un poco de pan.', en: 'It\'s a cold soup. It\'s got tomato, cucumber, pepper, garlic, oil and a bit of bread.',
      need: ['tomate', 'pepino', 'pimiento', 'ajo', 'aceite', 'pan'], yes: 'Eso es. ¡Y se toma muy frío!', yesEn: 'That\'s it. And you have it very cold!' },
    { who: 'wei', ask: '¿Qué lleva el bocadillo de calamares?', askEn: 'What\'s in the squid sandwich?', dish: 'el bocadillo', dishEn: 'the sandwich', pic: '🥖',
      say: 'Lleva pan y calamares. ¡Y un poco de limón, si quieres!', en: 'It\'s got bread and squid. And a bit of lemon, if you like!',
      need: ['pan', 'calamares', 'limon'], yes: 'Muy bien: pan, calamares y limón. ¡Muy fácil!', yesEn: 'Very good: bread, squid and lemon. Very easy!' },
    { who: 'amadou', ask: '¿Qué llevan las albóndigas?', askEn: 'What\'s in the meatballs?', dish: 'las albóndigas', dishEn: 'the meatballs', pic: '🧆',
      say: 'Llevan carne, huevo, pan, ajo y cebolla. ¡Y una salsa de tomate!', en: 'They\'ve got meat, egg, bread, garlic and onion. And a tomato sauce!',
      need: ['carne', 'huevo', 'pan', 'ajo', 'cebolla', 'tomate'], yes: '¡Perfecto! Son las albóndigas de mi abuela.', yesEn: 'Perfect! They\'re my grandmother\'s meatballs.' },
    { who: 'joy', ask: '¿Y qué lleva la tortilla de {name}?', askEn: 'And what\'s in {name}\'s tortilla?', dish: 'la tortilla', dishEn: 'the tortilla', pic: '🍳',
      say: 'Lleva huevo, patata, aceite... ¡y cebolla!', en: 'It\'s got egg, potato, oil... and onion!',
      need: ['huevo', 'patata', 'aceite', 'cebolla'], sin: 'cebolla',
      sinSay: '¿Con cebolla? ¡No, por favor! ¿Hay tortilla sin cebolla?', sinEn: 'With onion? No, please! Is there any tortilla without onion?',
      yes: '¡Sí! Un pincho sin cebolla. ¡Qué rico!', yesEn: 'Yes! A piece without onion. Delicious!' },
  ],
  end: '¡Muy bien! Ya sabes qué lleva cada plato. ¡Eres {un camarero|una camarera} estupend{o|a}!', endEn: 'Very good! Now you know what\'s in every dish. You\'re a great waiter!',
};
// Cata de sabores (Escena): eyes closed, a student wants something sweet / bitter / sour / salty → bring it
const W7_SABORES = [
  { id: 'helado', pic: '🍦', label: 'el helado', x: 14, y: 36 }, { id: 'cafe', pic: '☕', label: 'el café solo', x: 38, y: 36 },
  { id: 'limon', pic: '🍋', label: 'el limón', x: 62, y: 36 }, { id: 'aceitunas', pic: '🫒', label: 'las aceitunas', x: 86, y: 36 },
  { id: 'chocolate', pic: '🍫', label: 'el chocolate', x: 26, y: 74 }, { id: 'gazpacho', pic: '🥣', label: 'el gazpacho', x: 50, y: 74 },
  { id: 'patatas', pic: '🍟', label: 'las patatas fritas', x: 74, y: 74 },
].map(t => Object.assign(t, { size: 2 }));
const W7_CATA = {
  who: 'elena', bg: 'barra', scene: 'mesa', face: '😋',
  intro: 'Un juego: ¡cerrad los ojos! {name} os trae la comida. ¿Es dulce, salada, amarga o ácida?', introEn: 'A game: close your eyes! {name} brings you the food. Is it sweet, salty, bitter or sour?',
  wrong: 'Mmm... no, eso no.', wrongEn: 'Mmm... no, not that.',
  rounds: [
    { who: 'joy', say: 'Quiero algo dulce y frío.', en: 'I want something sweet and cold.', target: 'helado', yes: '¡Mmm! Es dulce y está muy frío: ¡un helado!', yesEn: 'Mmm! It\'s sweet and very cold: an ice cream!' },
    { who: 'chinedu', say: 'Ahora yo: quiero algo amargo.', en: 'Now me: I want something bitter.', target: 'cafe', yes: '¡Uf, qué amargo! Es un café solo, sin azúcar.', yesEn: 'Ugh, how bitter! It\'s a black coffee, no sugar.' },
    { who: 'larissa', say: 'Para mí, algo ácido, por favor.', en: 'For me, something sour, please.', target: 'limon', yes: '¡Ay, qué ácido! ¡Es un limón!', yesEn: 'Ooh, how sour! It\'s a lemon!' },
    { who: 'amadou', say: 'Yo quiero algo salado... ¡y verde!', en: 'I want something salty... and green!', target: 'aceitunas', yes: 'Está salado... ¡son aceitunas!', yesEn: 'It\'s salty... they\'re olives!' },
    { who: 'wei', say: 'Y yo, algo dulce, pero no frío.', en: 'And me, something sweet, but not cold.', target: 'chocolate', yes: '¡Me encanta! Es chocolate.', yesEn: 'I love it! It\'s chocolate.' },
    { who: 'bilal', say: 'Quiero algo frío, pero no dulce. ¡Una sopa!', en: 'I want something cold, but not sweet. A soup!', target: 'gazpacho', yes: '¡Es gazpacho! Está frío y un poco ácido.', yesEn: 'It\'s gazpacho! It\'s cold and a bit sour.' },
  ].map(R => Object.assign(R, { things: W7_SABORES })),
  end: '¡Muy bien, chicos! Dulce, salado, amargo, ácido... ¡y frío!', endEn: 'Very good, everyone! Sweet, salty, bitter, sour... and cold!',
};
// La vuelta al mundo (Escena): «En mi país se come…» → tap that dish; the student's flag is the round picture
const W7_PLATOS_MUNDO = [
  { id: 'especias', pic: '🍛', label: 'el arroz con especias', x: 14, y: 40 }, { id: 'arroz', pic: '🍚', label: 'el arroz blanco', x: 38, y: 40 },
  { id: 'platanos', pic: '🍌', label: 'los plátanos fritos', x: 62, y: 40 }, { id: 'brasa', pic: '🥩🔥', label: 'la carne a la brasa', x: 86, y: 40 },
  { id: 'fideos', pic: '🍜', label: 'la sopa de fideos', x: 26, y: 76 }, { id: 'pescado', pic: '🐟🍚', label: 'el pescado con arroz', x: 50, y: 76 },
  { id: 'paella', pic: '🥘', label: 'la paella', x: 74, y: 76 },
].map(t => Object.assign(t, { size: 2 }));
const W7_MUNDO = {
  who: 'elena', bg: 'barra', scene: 'mesa', face: '🌍',
  intro: 'Y ahora, la vuelta al mundo. Cada alumno dice qué se come en su país. Escucha y toca el plato.', introEn: 'And now, around the world. Each student says what people eat in their country. Listen and tap the dish.',
  wrong: 'No, ese plato no.', wrongEn: 'No, not that dish.',
  rounds: [
    { who: 'bilal', item: { pic: '🇵🇰' }, say: 'En Pakistán se come mucho arroz con especias. ¡Y es muy picante!', en: 'In Pakistan people eat a lot of rice with spices. And it\'s very spicy!', target: 'especias', yes: 'Sí: arroz con especias. ¡Qué rico!', yesEn: 'Yes: rice with spices. Delicious!' },
    { who: 'joy', item: { pic: '🇵🇭' }, say: 'En Filipinas se come arroz blanco en el desayuno, en la comida y en la cena.', en: 'In the Philippines people eat white rice at breakfast, lunch and dinner.', target: 'arroz', yes: '¡Eso es! Arroz blanco, ¡todos los días!', yesEn: 'That\'s it! White rice, every day!' },
    { who: 'chinedu', item: { pic: '🇳🇬' }, say: 'En Nigeria se comen muchos plátanos fritos. ¡Son dulces!', en: 'In Nigeria people eat lots of fried plantains. They\'re sweet!', target: 'platanos', yes: 'Sí, plátanos fritos. ¡Me encantan!', yesEn: 'Yes, fried plantains. I love them!' },
    { who: 'larissa', item: { pic: '🇧🇷' }, say: 'En Brasil se come mucha carne a la brasa... ¡y se bebe mucho café!', en: 'In Brazil people eat a lot of barbecued meat... and drink a lot of coffee!', target: 'brasa', yes: '¡Muy bien! Carne a la brasa, como en Brasil.', yesEn: 'Very good! Barbecued meat, like in Brazil.' },
    { who: 'wei', item: { pic: '🇨🇳' }, say: 'En mi país, en China, se come mucha sopa de fideos. ¡Y se bebe té!', en: 'In my country, China, people eat a lot of noodle soup. And they drink tea!', target: 'fideos', yes: 'Sí, una sopa de fideos. ¡Muy caliente!', yesEn: 'Yes, a noodle soup. Very hot!' },
    { who: 'amadou', item: { pic: '🇲🇱' }, say: 'En Mali, en Bamako, se come pescado con arroz. ¡Mi madre lo cocina muy bien!', en: 'In Mali, in Bamako, people eat fish with rice. My mother cooks it really well!', target: 'pescado', yes: '¡Eso es! Pescado con arroz.', yesEn: 'That\'s it! Fish with rice.' },
    { who: 'pablo', item: { pic: '🇪🇸' }, say: 'Y en España... ¡los domingos se come paella!', en: 'And in Spain... on Sundays people eat paella!', target: 'paella', yes: '¡Sí, señor! La paella de los domingos.', yesEn: 'Yes indeed! Sunday paella.' },
  ].map(R => Object.assign(R, { things: W7_PLATOS_MUNDO })),
  end: '¡Qué hambre! En el mundo se come de todo.', endEn: 'I\'m so hungry! In the world, people eat everything.',
};

SCRIPTS.w7e3 = [
  { stage: ['barra', ['elena', 'bilal', 'joy', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'Son las doce y media. ¡Es la hora del aperitivo! El bar está lleno de gente.', en: 'It\'s half past twelve. It\'s aperitivo time! The bar is full of people.', pic: '🍺🫒' },
  { w: 'n', es: 'Entra Elena con sus alumnos: Bilal, Joy, Chinedu, Larissa, Wei y Amadou.', en: 'In comes Elena with her students: Bilal, Joy, Chinedu, Larissa, Wei and Amadou.', pic: '🧑‍🏫' },
  { w: 'elena', es: '¡Hola, {name}! Hoy, clase de español... ¡en el bar! Una mesa para siete, por favor.', en: 'Hi, {name}! Today, Spanish class... in the bar! A table for seven, please.' },
  { w: 'h', es: '¡Claro! Pasad, pasad. La mesa del fondo es muy grande.', en: 'Of course! Come in, come in. The table at the back is really big.' },
  { stage: ['barra', ['pablo', 'bilal', 'larissa', 'h'], W7_PIZARRA] },
  { w: 'pablo', es: '¡Bienvenidos! Podéis sentaros en la mesa del fondo. ¿Sois compañeros de clase?', en: 'Welcome! You can sit at the table at the back. Are you classmates?' },
  { w: 'bilal', es: 'Sí. Hola, me llamo Bilal. ¿Y tú?', en: 'Yes. Hi, my name\'s Bilal. And you?' },
  { w: 'pablo', es: 'Yo me llamo Pablo. ¡Encantado! ¿Y tú? ¿Cómo te llamas?', en: 'My name\'s Pablo. Nice to meet you! And you? What\'s your name?' },
  { w: 'larissa', es: 'Me llamo Larissa. Soy brasileña.', en: 'My name\'s Larissa. I\'m Brazilian.', pic: '🇧🇷' },
  { w: 'pablo', es: '¿Y a qué os dedicáis?', en: 'And what do you all do?' },
  { w: 'larissa', es: 'Yo soy dependienta y Bilal es informático.', en: 'I\'m a shop assistant and Bilal works in IT.' },
  { stage: ['barra', ['pablo', 'joy', 'chinedu', 'amadou'], W7_PIZARRA] },
  { w: 'joy', es: 'Yo soy Joy, de Filipinas. Soy limpiadora. Trabajo en unas oficinas.', en: 'I\'m Joy, from the Philippines. I\'m a cleaner. I work in some offices.', pic: '🇵🇭' },
  { w: 'pablo', es: '¿Y dónde vivís?', en: 'And where do you all live?' },
  { w: 'joy', es: 'Chinedu, Larissa, Amadou y yo vivimos en Usera. Bilal vive en Lavapiés.', en: 'Chinedu, Larissa, Amadou and I live in Usera. Bilal lives in Lavapiés.' },
  { w: 'pablo', es: '¡Muchos de mis clientes viven en Lavapiés! ¿Os encanta el barrio, chicos?', en: 'Lots of my customers live in Lavapiés! Do you all love the neighbourhood?' },
  { w: 'bilal', es: '¡Sí! A mis amigos y a mí nos encanta. ¡A mis amigos les encantan los bares de Lavapiés!', en: 'Yes! My friends and I love it. My friends love the bars in Lavapiés!', pic: '🍻' },
  { w: 'chinedu', es: 'Yo soy mecánico. Hablo inglés, igbo y un poco de español.', en: 'I\'m a mechanic. I speak English, Igbo and a bit of Spanish.', pic: '🔧' },
  { w: 'pablo', es: '¿Y tú, Amadou? ¿Qué idiomas hablas?', en: 'And you, Amadou? What languages do you speak?' },
  { w: 'amadou', es: 'Perdona, no entiendo. ¿Puedes hablar más despacio, por favor?', en: 'Sorry, I don\'t understand. Can you speak more slowly, please?' },
  { w: 'pablo', es: '¡Claro! Te lo repito: ¿Qué... idiomas... hablas?', en: 'Of course! I\'ll repeat it: What... languages... do you speak?', pic: '🐢' },
  { w: 'amadou', es: '¡Ah! Hablo bambara y francés. Con el móvil, a veces traduzco las palabras al francés.', en: 'Ah! I speak Bambara and French. With my phone, I sometimes translate the words into French.', pic: '📱' },
  { w: 'pablo', es: '¡Qué bien! En este bar, los clientes hablan muchos idiomas. ¡Nos encanta tener clientes como vosotros!', en: 'Great! In this bar, the customers speak lots of languages. We love having customers like you!' },
  { stage: ['barra', ['elena', 'larissa', 'joy', 'h'], W7_PIZARRA] },
  { w: 'elena', es: 'Chicos, ¡y no habléis inglés, eh! Hoy, solo español.', en: 'Everyone, and don\'t speak English, OK! Today, only Spanish.' },
  { w: 'elena', es: 'Chicos, en España, a la una se toma el aperitivo: una bebida y una tapa.', en: 'Everyone, in Spain, at one o\'clock you have the aperitivo: a drink and a tapa.', pic: '🍺🫒' },
  { w: 'larissa', es: 'Perdona, ¿puedes repetir, por favor? ¿Qué significa «aperitivo»?', en: 'Sorry, can you repeat that, please? What does "aperitivo" mean?' },
  { w: 'elena', es: 'Es una bebida y algo de comer, antes de la comida.', en: 'It\'s a drink and something to eat, before lunch.' },
  { w: 'bilal', es: 'Profesora, ¿qué es una tapa?', en: 'Miss, what is a tapa?' },
  { stage: ['barra', ['pablo', 'joy', 'larissa', 'h'], W7_PIZARRA] },
  { w: 'pablo', es: 'Una tapa es un plato muy pequeño. ¡Y en mi bar, con cada bebida, la tapa es gratis!', en: 'A tapa is a very small dish. And in my bar, with every drink, the tapa is free!', pic: '🫒' },
  { w: 'joy', es: '¿Y qué es una ración?', en: 'And what is a ración?' },
  { w: 'pablo', es: 'Una ración es un plato grande, para compartir con los amigos.', en: 'A ración is a big plate, to share with your friends.', pic: '🍽️' },
  { w: 'joy', es: '¿Y cuánto cuesta una ración de calamares?', en: 'And how much is a portion of squid?' },
  { w: 'pablo', es: 'Ocho euros. ¡Y es muy grande!', en: 'Eight euros. And it\'s really big!' },
  { w: 'larissa', es: '¿Y un pincho? ¿Cuál es la diferencia?', en: 'And a pincho? What\'s the difference?' },
  { w: 'pablo', es: 'El pincho lleva pan: un poco de comida encima de un trozo de pan. Como el pincho de tortilla de {name}.', en: 'A pincho has bread: a bit of food on top of a piece of bread. Like {name}\'s tortilla pincho.', pic: '🥖🍳' },
  { stage: ['barra', ['elena', 'wei', 'chinedu', 'h'], W7_PIZARRA] },
  { w: 'wei', es: 'Profesora, ¿cómo se dice «olive» en español?', en: 'Miss, how do you say "olive" in Spanish?', pic: '🫒' },
  { w: 'elena', es: 'Se dice «aceituna». Mira: la tapa de hoy son aceitunas y un poco de queso.', en: 'You say "aceituna". Look: today\'s tapa is olives and a bit of cheese.', pic: '🫒🧀' },
  { w: 'chinedu', es: '¿Y cómo se escribe «aceituna»? ¿Con ce o con zeta?', en: 'And how do you spell "aceituna"? With a C or with a Z?' },
  { w: 'elena', es: 'Con ce: a, ce, e, i, te, u, ene, a. ¡La zeta es para la gata! Ja, ja.', en: 'With a C: a, c, e, i, t, u, n, a. The Z is for the cat! Ha ha.', pic: '🐈' },
  { w: 'wei', es: '¿Y «vino»? ¿Se escribe con be o con uve?', en: 'And "vino"? Is it spelt with a B or a V?', pic: '🍷' },
  { w: 'elena', es: 'Con uve. En español, la be y la uve suenan igual. ¡Muy bien, Wei! Siempre corriges a tus compañeros.', en: 'With a V. In Spanish, B and V sound the same. Very good, Wei! You always correct your classmates.' },
  { stage: ['barra', ['amadou', 'h'], W7_PIZARRA] },
  { w: 'amadou', es: '¿Me traes la carta, por favor?', en: 'Can you bring me the menu, please?' },
  { w: 'h', es: 'Aquí tienes la carta. ¿Qué os pongo?', en: 'Here\'s the menu. What can I get you all?', pic: '📜' },
  { w: 'amadou', es: 'Para beber, seis cañas... ¿Y tú qué pides, Joy?', en: 'To drink, six small beers... And what are you having, Joy?', pic: '🍺' },
  { w: 'joy', es: 'Yo no bebo alcohol. Pido un zumo de naranja.', en: 'I don\'t drink alcohol. I\'ll have an orange juice.', pic: '🧃' },
  { w: 'h', es: 'Muy bien. ¿Y de comer? ¿Qué pedís?', en: 'Very good. And to eat? What are you having?' },
  { w: 'amadou', es: 'Pedimos dos raciones para compartir: calamares y patatas bravas.', en: 'We\'ll have two portions to share: squid and patatas bravas.', pic: '🦑🥔' },
  { w: 'pablo', es: 'Ja, ja. ¡Todos los estudiantes piden calamares! ¿Y qué queréis de tapa? ¿Aceitunas o queso?', en: 'Ha ha. All students order squid! And what do you want as a tapa? Olives or cheese?' },
  { w: 'amadou', es: 'Queremos aceitunas, por favor.', en: 'We\'d like olives, please.', pic: '🫒' },
  { w: 'pablo', es: '{name}, ve a la cocina. Los clientes siempre quieren saber qué lleva cada plato.', en: '{name}, go to the kitchen. The customers always want to know what\'s in every dish.', pic: '🍳' },
  { run: 'plato7' },
  { stage: ['barra', ['elena', 'joy', 'chinedu', 'h'], W7_PIZARRA] },
  { w: 'elena', es: 'Y ahora, un juego con los sabores. ¡Cerrad los ojos!', en: 'And now, a game with flavours. Close your eyes!', pic: '🙈' },
  { run: 'cata7' },
  { stage: ['barra', ['elena', 'wei', 'larissa', 'joy'], W7_PIZARRA] },
  { w: 'elena', es: '¿Os gustan las aceitunas?', en: 'Do you like olives?', pic: '🫒' },
  { w: 'chinedu', es: '¡Sí! Me gustan mucho.', en: 'Yes! I like them a lot.' },
  { w: 'bilal', es: 'A mí también.', en: 'Me too.' },
  { w: 'larissa', es: 'A mí no. No me gustan nada.', en: 'I don\'t. I don\'t like them at all.', pic: '🙅‍♀️' },
  { w: 'joy', es: 'A mí tampoco.', en: 'Me neither.' },
  { w: 'wei', es: '¡A mí sí! Me encantan.', en: 'I do! I love them.', pic: '😋' },
  { w: 'elena', es: '¿Y tú, Amadou? ¿Te gustan?', en: 'And you, Amadou? Do you like them?' },
  { w: 'amadou', es: 'No mucho. No me gustan mucho.', en: 'Not much. I don\'t like them much.' },
  { w: 'elena', es: 'Ja, ja. ¡A Wei le encantan! A mis alumnos les gusta mucho este bar, Pablo.', en: 'Ha ha. Wei loves them! My students really like this bar, Pablo.' },
  { w: 'elena', es: 'Última pregunta, chicos: ¿qué se come en vuestros países?', en: 'Last question, everyone: what do people eat in your country?', pic: '🌍' },
  { run: 'mundo7' },
  { stage: ['barra', ['elena', 'h'], W7_PIZARRA] },
  { w: 'elena', es: '¿Y en tu país, {name}? ¿Qué se come?', en: 'And in your country, {name}? What do people eat?', ch: [
    { es: 'En mi país se come mucho arroz.', en: 'In my country people eat a lot of rice.', r: [{ w: 'elena', es: '¡Como en Filipinas y en Pakistán!', en: 'Like in the Philippines and Pakistan!' }] },
    { es: 'En mi país se come mucho pan.', en: 'In my country people eat a lot of bread.', r: [{ w: 'elena', es: '¡Como en España! Aquí se come pan con todo.', en: 'Like in Spain! Here people eat bread with everything.' }] },
    { es: 'En mi país se comen muchas verduras.', en: 'In my country people eat lots of vegetables.', r: [{ w: 'elena', es: '¡Qué sano! Hay que comer verdura todos los días.', en: 'How healthy! You have to eat vegetables every day.' }] },
  ] },
  { w: 'elena', es: '¿Qué hora es? ¡Uy! Es la una y veinticinco. Siempre lo digo: en el bar se aprende mucho español.', en: 'What time is it? Oops! It\'s twenty-five past one. I always say it: you learn a lot of Spanish in a bar.', pic: '🕐' },
  { w: 'elena', es: '¡Muy bien, chicos! Hoy aprendemos mucho... ¡y comemos mucho! {name}, la cuenta, por favor.', en: 'Very good, everyone! Today we\'re learning a lot... and eating a lot! {name}, the bill, please.', pic: '✍️' },
  { w: 'h', es: 'Son veintiocho euros con cincuenta.', en: 'That\'s twenty-eight euros fifty.', pic: '🧾' },
  { w: 'elena', es: 'Aquí tienes. ¡Hasta mañana en clase, {name}!', en: 'Here you are. See you tomorrow in class, {name}!', pic: '💶' },
];

// ---------------- Episode 4 · El menú del día (Bar Pablo, 14:00: Amparo's family) ----------------
// La comanda (Comanda kit): each one orders from the menú del día board → tap their dishes; the notepad writes them down
const W7_COMANDA = {
  who: 'pablo', face: '📝', bg: 'barra', board: 'MENÚ DEL DÍA · 13,90 €', table: 'Mesa 6',
  cols: [
    { title: 'De primero', items: [{ id: 'sopa', pic: '🍲', label: 'sopa' }, { id: 'ensalada', pic: '🥗', label: 'ensalada' },
      { id: 'gazpacho', pic: '🥣', label: 'gazpacho' }, { id: 'esparragos', pic: '🌱', label: 'espárragos' }] },
    { title: 'De segundo', items: [{ id: 'merluza', pic: '🐟', label: 'merluza al horno' }, { id: 'lubina', pic: '🐠', label: 'lubina a la plancha' },
      { id: 'filete', pic: '🥩🍟', label: 'filete con patatas' }, { id: 'pollo', pic: '🍗', label: 'pollo asado' },
      { id: 'chuletas', pic: '🍖', label: 'chuletas de cordero' }, { id: 'cocido', pic: '🫘', label: 'cocido madrileño' }] },
    { title: 'De postre', items: [{ id: 'flan', pic: '🍮', label: 'flan' }, { id: 'natillas', pic: '🍨', label: 'natillas' },
      { id: 'helado', pic: '🍦', label: 'helado' }, { id: 'tarta', pic: '🥧', label: 'tarta de manzana' },
      { id: 'fresas', pic: '🍓', label: 'fresas con nata' }, { id: 'fruta', pic: '🍎', label: 'fruta' }] },
    { title: 'Para beber', items: [{ id: 'agua', pic: '💧', label: 'agua' }, { id: 'vino', pic: '🍷', label: 'vino tinto' },
      { id: 'cerveza', pic: '🍺', label: 'cerveza' }, { id: 'zumo', pic: '🧃', label: 'zumo de naranja' }] },
  ],
  intro: 'Ahora, la comanda. Mira la pizarra: primer plato, segundo plato y postre. Escucha a cada cliente y toca sus platos.', introEn: 'Now, the order. Look at the board: first course, main course and dessert. Listen to each customer and tap their dishes.',
  wrong: 'No, no.', wrongEn: 'No, no.',
  rounds: [
    { who: 'amparo', say: 'De primero, quiero la sopa. De segundo, merluza al horno. Y de postre, flan.', en: 'For starters, I\'d like the soup. For the main course, baked hake. And for dessert, crème caramel.',
      want: ['sopa', 'merluza', 'flan'], yes: 'Gracias, {name}. ¡Qué bien escribes!', yesEn: 'Thank you, {name}. You write so well!' },
    { who: 'andres', say: 'Para mí, de primero, espárragos. De segundo, cocido madrileño. De postre, tarta de manzana. Y para beber, vino tinto.', en: 'For me, for starters, asparagus. For the main course, cocido madrileño. For dessert, apple cake. And to drink, red wine.',
      want: ['esparragos', 'cocido', 'vino', 'tarta'], yes: '¡Perfecto! El cocido de los domingos.', yesEn: 'Perfect! Sunday cocido.' },
    { who: 'rocio', say: 'Yo, de primero, gazpacho. De segundo, lubina a la plancha. Y para beber, agua.', en: 'Me, for starters, gazpacho. For the main course, grilled sea bass. And to drink, water.',
      want: ['gazpacho', 'lubina', 'agua'], yes: 'Gracias. ¡Una comida muy sana!', yesEn: 'Thanks. A very healthy meal!' },
    { who: 'manolo', say: 'De primero... ensalada. De segundo, lubina a la plancha. Y de postre... fruta. ¡Qué triste!', en: 'For starters... salad. For the main course, grilled sea bass. And for dessert... fruit. How sad!',
      want: ['ensalada', 'lubina', 'fruta'], yes: 'Ja, ja. ¡Rocío me mira!', yesEn: 'Ha ha. Rocío\'s watching me!' },
    { who: 'nico', say: 'Yo, de segundo, filete con patatas. De postre, fresas con nata. Y para beber, un zumo de naranja.', en: 'Me, for the main course, steak and chips. For dessert, strawberries and cream. And to drink, an orange juice.',
      want: ['filete', 'fresas', 'zumo'], yes: 'Gracias. ¡Tengo mucha hambre!', yesEn: 'Thanks. I\'m really hungry!' },
    { who: 'martina', say: '¡Yo quiero pollo asado! Y de postre, ¡helado!', en: 'I want roast chicken! And for dessert, ice cream!',
      want: ['pollo', 'helado'], yes: '¡Bien! ¡Me encanta el helado!', yesEn: 'Yay! I love ice cream!' },
  ],
  end: '¡Perfecto! Seis menús del día. ¡Una comanda perfecta!', endEn: 'Perfect! Six set menus. A perfect order!',
};
// El camarero (Camarero kit), lunch: the whole family sits at table 6
const W7_CAMARERO_B = {
  who: 'pablo', face: '🍽️', bg: 'barra', tips: true,
  seats: { barra: 'pablo', m6: 'amparo', m3: 'sergio' },
  intro: 'Recuerda: «tráeme» es aquí, a mí; «lleva» es allí, a la mesa. ¡Venga!', introEn: 'Remember: "bring me" is here, to me; "take" is over there, to the table. Come on!',
  wrong: 'No, ahí no.', wrongEn: 'No, not there.',
  rounds: [
    { who: 'pablo', say: 'Lleva la sopa a la mesa seis. Es para Amparo.', en: 'Take the soup to table six. It\'s for Amparo.',
      item: { pic: '🍲', label: 'la sopa' }, from: 'cocina', to: 'm6', yes: 'Muy bien. ¡Cuidado, que quema!', yesEn: 'Very good. Careful, it\'s hot!' },
    { who: 'manolo', at: 'm6', say: '{name}, ¿me traes un tenedor, por favor? No tengo.', en: '{name}, can you bring me a fork, please? I haven\'t got one.',
      item: { pic: '🍴', label: 'el tenedor' }, from: 'barra', to: 'm6', yes: 'Gracias. ¡Ahora sí puedo comer!', yesEn: 'Thanks. Now I can eat!' },
    { who: 'pablo', say: 'Ahora, el cocido de Andrés. Lleva el cocido a la mesa seis.', en: 'Now, Andrés\'s cocido. Take the cocido to table six.',
      item: { pic: '🫘', label: 'el cocido' }, from: 'cocina', to: 'm6', yes: '¡Eso es! ¡Qué bien huele!', yesEn: 'That\'s it! It smells so good!' },
    { who: 'sergio', say: 'Perdona, ¿me traes un vaso de agua?', en: 'Excuse me, can you bring me a glass of water?',
      item: { pic: '💧', label: 'el vaso de agua' }, from: 'barra', to: 'm3', yes: '¡Gracias! Hoy no hago churros: ¡hoy como yo! Ja, ja.', yesEn: 'Thanks! I\'m not making churros today: today I\'m the one eating! Ha ha.' },
    { who: 'rocio', at: 'm6', say: '¿Me traes un poco más de pan, por favor?', en: 'Can you bring me a bit more bread, please?',
      item: { pic: '🥖', label: 'el pan' }, from: 'barra', to: 'm6', yes: 'Gracias, {name}. ¡Qué pan tan rico!', yesEn: 'Thanks, {name}. What lovely bread!' },
    { who: 'pablo', say: 'Tráeme los platos sucios de la mesa seis, por favor.', en: 'Bring me the dirty plates from table six, please.',
      item: { pic: '🍽️', label: 'los platos' }, from: 'm6', to: 'barra', yes: 'Muy bien. Ahora, los postres.', yesEn: 'Very good. Now, the desserts.' },
    { who: 'pablo', say: 'Lleva estos postres a la mesa seis: el flan, el helado, la fruta...', en: 'Take these desserts to table six: the crème caramel, the ice cream, the fruit...',
      item: { pic: '🍮🍦🍎', label: 'los postres' }, from: 'cocina', to: 'm6', yes: '¡Perfecto!', yesEn: 'Perfect!' },
    { who: 'andres', at: 'm6', say: '{name}, ¿nos traes dos cafés, por favor? Uno para Amparo y otro para mí.', en: '{name}, can you bring us two coffees, please? One for Amparo and one for me.',
      item: { pic: '☕☕', label: 'los cafés' }, from: 'barra', to: 'm6', yes: '¡Gracias! Eres {el mejor camarero|la mejor camarera} de Madrid.', yesEn: 'Thanks! You\'re the best waiter in Madrid.' },
  ],
  end: '¡Muy bien, {name}! El bote de las propinas está cada vez más lleno.', endEn: 'Very good, {name}! The tips jar is getting fuller and fuller.',
};
// La cuenta: the bill (Form overlay), then who pays how (Escena), then Martina pays her ice cream with her savings (Puesto)
const W7_CUENTA_FORM = {
  title: '🧾 Bar Pablo · Mesa 6',
  labels: ['Menú del día', 'Cafés', 'Total'],
  rows: () => [['Menú del día (6)', '83,40 €'], ['Cafés (2)', '3,00 €'], ['Total', '86,40 €']],
};
const W7_FORMAS_PAGO = [{ id: 'efectivo', pic: '💶', label: 'en efectivo', x: 14, y: 55 }, { id: 'tarjeta', pic: '💳', label: 'con tarjeta', x: 38, y: 55 },
  { id: 'movil', pic: '📱', label: 'con el móvil', x: 62, y: 55 }, { id: 'transferencia', pic: '🏦', label: 'por transferencia', x: 86, y: 55 }].map(t => Object.assign(t, { size: 2.2 }));
const W7_PAGO = {
  who: 'pablo', bg: 'barra', scene: 'barra', face: '💶',
  intro: '¡Todos quieren pagar! Escucha: ¿cómo paga cada uno?', introEn: 'Everyone wants to pay! Listen: how does each one pay?',
  wrong: 'No, escucha otra vez.', wrongEn: 'No, listen again.',
  rounds: [
    { who: 'andres', say: 'La comida la pago yo, con tarjeta. Aquí tienes mi tarjeta de crédito.', en: 'I\'ll pay for the meal, by card. Here\'s my credit card.', target: 'tarjeta',
      yes: '¡Ya está! Ochenta y tres euros con cuarenta.', yesEn: 'Done! Eighty-three euros forty.' },
    { who: 'amparo', say: 'Pues los cafés los pago yo, en efectivo. Aquí tienes tres euros.', en: 'Well, I\'ll pay for the coffees, in cash. Here are three euros.', target: 'efectivo',
      yes: 'Gracias, {name}. ¡Y una moneda para el bote!', yesEn: 'Thank you, {name}. And a coin for the jar!' },
    { who: 'manolo', say: 'Y yo pago la propina... ¡con el móvil! ¡Soy muy moderno! Ja, ja.', en: 'And I\'ll pay the tip... with my phone! I\'m very modern! Ha ha.', target: 'movil',
      yes: '¡Ya está! Dos euros para el bote.', yesEn: 'Done! Two euros for the jar.' },
  ].map(R => Object.assign(R, { things: W7_FORMAS_PAGO })),
  end: 'Ja, ja. ¡Qué familia! Todos pagan algo.', endEn: 'Ha ha. What a family! They all pay something.',
};
const W7_AHORROS = {
  who: 'martina', face: '🐷', bg: 'barra', board: '🍦 HELADO · 2,50 €', items: [], charge: false,
  over: '¡Uy! Es demasiado.', overEn: 'Oops! That\'s too much.', wrong: 'No, eso no.', wrongEn: 'No, not that.',
  rounds: [{ say: 'Quiero otro helado y lo pago yo, con mis ahorros. Son dos euros con cincuenta. ¿Me ayudas a contar?', en: 'I want another ice cream and I\'ll pay for it, with my savings. It\'s two euros fifty. Will you help me count?', pay: 250,
    yes: '¡Justo! Dos euros con cincuenta. ¡Gracias, {name}!', yesEn: 'Exactly right! Two euros fifty. Thanks, {name}!' }],
};

SCRIPTS.w7e4 = [
  { stage: ['barra', ['amparo', 'manolo', 'rocio', 'andres'], W7_PIZARRA] },
  { w: 'n', es: 'Son las dos y diez. Llega la familia de Amparo: Amparo, Manolo, Rocío, Andrés, Martina y Nico. ¡Y Toby!', en: 'It\'s ten past two. Amparo\'s family arrives: Amparo, Manolo, Rocío, Andrés, Martina and Nico. And Toby!', pic: '👨‍👩‍👧‍👦🐕' },
  { w: 'amparo', es: '¡Hola, {name}! Una mesa para seis, por favor. ¿Podemos comer al lado de la ventana?', en: 'Hi, {name}! A table for six, please. Can we eat next to the window?' },
  { w: 'manolo', es: '¡Rápido, por favor! ¡Me muero de hambre!', en: 'Quick, please! I\'m starving!', pic: '😩' },
  { w: 'h', es: 'Buenas tardes. Pasen, por favor. Pueden sentarse aquí, al lado de la ventana. ¿Le gusta esta mesa, Amparo?', en: 'Good afternoon. Come in, please. You can sit here, next to the window. Do you like this table, Amparo? (formal)', pic: '🪟' },
  { w: 'amparo', es: '¡Perfecta! Pero Toby no puede entrar, ¿verdad?', en: 'Perfect! But Toby can\'t come in, can he?', pic: '🐕' },
  { w: 'pablo', es: 'No, lo siento: aquí no se puede entrar con perros. Toby puede esperar en la terraza.', en: 'No, I\'m sorry: dogs aren\'t allowed in here. Toby can wait on the terrace.' },
  { w: 'n', es: 'Toby se sienta en la terraza... al lado de Zeta. ¡Son amigos!', en: 'Toby sits down on the terrace... next to Zeta. They\'re friends!', pic: '🐕🐈' },
  { w: 'pablo', es: 'Ja, ja. ¡{name}, aquí todos de tú! Bueno, familia, ¿qué coméis hoy? ¿Menú del día?', en: 'Ha ha. {name}, here we all say «tú»! Right, family, what are you having today? The set menu?' },
  { w: 'amparo', es: 'Sí. Manolo y yo venimos aquí a menudo los fines de semana, a desayunar. ¡Pero hoy, a comer!', en: 'Yes. Manolo and I often come here at weekends, for breakfast. But today, for lunch!' },
  { w: 'andres', es: 'Los domingos siempre vamos al campo. ¡Pero hoy no: hoy comemos tu tortilla!', en: 'On Sundays we always go to the countryside. But not today: today we\'re eating your tortilla!', pic: '🍳' },
  { w: 'rocio', es: 'Y el menú del día. Mira la pizarra, papá: de primer plato hay sopa, ensalada, gazpacho...', en: 'And the set menu. Look at the board, Dad: for the first course there\'s soup, salad, gazpacho...', pic: '📋' },
  { w: 'manolo', es: '¡Yo quiero cocido madrileño!', en: 'I want cocido madrileño!', pic: '🫘' },
  { w: 'amparo', es: 'Manolo siempre prefiere el cocido. ¡Siempre!', en: 'Manolo always prefers cocido. Always!' },
  { w: 'rocio', es: '¡Papá! El cocido lleva garbanzos, carne, chorizo, patatas... ¡Es un plato muy grande!', en: 'Dad! Cocido has chickpeas, meat, chorizo, potatoes... It\'s a really big dish!' },
  { w: 'manolo', es: '¿Y por qué no? ¡Los garbanzos son legumbres! ¡Son muy sanos!', en: 'And why not? Chickpeas are pulses! They\'re very healthy!' },
  { w: 'rocio', es: 'Porque estás a dieta, papá. Ya sé que te encanta, pero para ti, ensalada y pescado a la plancha.', en: 'Because you\'re on a diet, Dad. I know you love it, but for you, salad and grilled fish.' },
  { w: 'manolo', es: '¡Uf! ¡Sueño con un cocido todas las noches! ¿Y de postre?', en: 'Ugh! I dream about cocido every night! And for dessert?' },
  { w: 'rocio', es: 'De postre, fruta. ¡Y nada de helado!', en: 'For dessert, fruit. And no ice cream!', pic: '🍎' },
  { w: 'martina', es: 'Mamá, yo quiero un helado, pero prefiero dos. ¡Ja, ja!', en: 'Mum, I want an ice cream, but I\'d prefer two. Ha ha!', pic: '🍦🍦' },
  { w: 'h', es: '¿Y ustedes qué quieren para beber?', en: 'And what would you all like to drink? (formal)' },
  { w: 'manolo', es: 'Ja, ja. ¿«Ustedes»? ¡Otra vez! Aquí, de tú, {name}.', en: 'Ha ha. «Ustedes»? Again! Here, use «tú», {name}.' },
  { w: 'pablo', es: '¿Qué preferís: agua o vino?', en: 'What do you prefer: water or wine?' },
  { w: 'amparo', es: 'Preferimos agua. Manolo no puede beber vino.', en: 'We prefer water. Manolo can\'t drink wine.', pic: '💧' },
  { w: 'andres', es: 'Y los niños prefieren zumo. ¡Uf, tengo calor! ¿Puedo abrir la ventana?', en: 'And the children prefer juice. Phew, I\'m hot! Can I open the window?', pic: '🪟' },
  { w: 'h', es: 'Sí, claro.', en: 'Yes, of course.' },
  { run: 'comanda7' },
  { stage: ['barra', ['pablo', 'manolo', 'h'], W7_PIZARRA] },
  { w: 'pablo', es: '¡Muy bien! Lleva la comanda a la cocina, por favor.', en: 'Very good! Take the order to the kitchen, please.', pic: '📝' },
  { w: 'n', es: 'Pablo cocina muy rápido. Y la cafetera nueva hace mucho ruido: ¡PSSSHHH!', en: 'Pablo cooks really fast. And the new coffee machine makes a lot of noise: PSSSHHH!', pic: '☕💨' },
  { w: 'nico', es: '¿Oyes eso, abuelo?', en: 'Can you hear that, Grandad?' },
  { w: 'manolo', es: '¡Ay, mis oídos! ¡No oigo nada! ¡Qué ruido!', en: 'Oh, my ears! I can\'t hear a thing! What a noise!', pic: '👂' },
  { w: 'martina', es: '¡Abuelo, tápate las orejas! Ja, ja.', en: 'Grandad, cover your ears! Ha ha.', pic: '🙉' },
  { w: 'pablo', es: '¡Perdón! Es mi cafetera nueva: es muy buena... ¡pero hace mucho ruido! Ja, ja.', en: 'Sorry! It\'s my new coffee machine: it\'s very good... but it makes a lot of noise! Ha ha.' },
  { run: 'camarero7b' },
  { stage: ['barra', ['amparo', 'manolo', 'rocio', 'h'], W7_PIZARRA] },
  { w: 'h', es: '¡Buen provecho!', en: 'Enjoy your meal!', tu: 1 },
  { w: 'amparo', es: '¡Gracias, {name}!', en: 'Thank you, {name}!' },
  { w: 'manolo', es: '¡Buen provecho, Rocío!', en: 'Enjoy your meal, Rocío!' },
  { w: 'rocio', es: '¡Igualmente, papá!', en: 'You too, Dad!' },
  { w: 'n', es: 'Manolo se pone la servilleta en el cuello, como un niño.', en: 'Manolo tucks his napkin round his neck, like a child.', pic: '👴🏻🧻' },
  { stage: ['barra', ['martina', 'manolo', 'andres', 'h'], W7_PIZARRA] },
  { w: 'martina', es: '¡Abuelo, pareces un bebé! Ja, ja.', en: 'Grandad, you look like a baby! Ha ha.' },
  { w: 'n', es: 'Todos se ríen. Mientras comen, Toby duerme en la terraza.', en: 'Everyone laughs. While they eat, Toby sleeps on the terrace.', pic: '😂🐕' },
  { w: 'manolo', es: '¡Es para la camisa! ¡Es nueva!', en: 'It\'s for my shirt! It\'s new!', pic: '👔' },
  { w: 'andres', es: 'A ver... pruebo la tortilla.', en: 'Let\'s see... I\'ll try the tortilla.', pic: '🍳' },
  { w: 'andres', es: 'Mmm... la tortilla de {name} está un poco salada... ¡pero está muy buena!', en: 'Mmm... {name}\'s tortilla is a bit salty... but it\'s really good!', pic: '🍳🧂' },
  { w: 'h', es: '¿Salada? ¡Uy! Gracias, Andrés.', en: 'Salty? Oops! Thanks, Andrés.' },
  { w: 'andres', es: 'A mí me encantan los postres, pero no me gusta nada el flan. ¡Hoy, tarta!', en: 'I love desserts, but I don\'t like flan at all. Today, cake!', pic: '🍰' },
  { w: 'rocio', es: 'Niños, ¡no juguéis con el pan! Y durante la comida, nada de móviles, Nico.', en: 'Kids, don\'t play with the bread! And during the meal, no phones, Nico.', pic: '📵' },
  { stage: ['barra', ['rocio', 'manolo', 'martina', 'h'], W7_PIZARRA] },
  { w: 'rocio', es: 'Papá, el gazpacho es muy sano y muy bueno para el cuerpo: tomate, pepino, pimiento... ¿Quieres un poco?', en: 'Dad, gazpacho is very healthy and very good for your body: tomato, cucumber, pepper... Do you want some?', pic: '🥣' },
  { w: 'manolo', es: 'No, gracias. Andrés, ¿me das un poco de cocido? ¡Solo un poco!', en: 'No, thanks. Andrés, will you give me a bit of cocido? Just a little!', pic: '🫘' },
  { w: 'martina', es: '¡Ay! ¡Me duelen los dientes! ¡El helado está muy frío!', en: 'Ow! My teeth hurt! The ice cream is really cold!', pic: '🍦🦷' },
  { w: 'rocio', es: '¿Te duele mucho? ¡Despacio, Martina! Come despacio.', en: 'Does it hurt a lot? Slowly, Martina! Eat slowly.' },
  { w: 'martina', es: '¡Pero me gusta mucho comer helado! Después de comer, juego con Toby y con Zeta en la terraza.', en: 'But I really like eating ice cream! After lunch, I\'m playing with Toby and Zeta on the terrace.', pic: '🐕🐈' },
  { w: 'manolo', es: '¿Y no juegas con el abuelo al dominó?', en: 'And aren\'t you playing dominoes with Grandad?' },
  { w: 'n', es: 'Diez minutos después...', en: 'Ten minutes later...', pic: '⏱️' },
  { w: 'manolo', es: 'Ay... me duele el estómago. ¿Alguien tiene un ibuprofeno?', en: 'Ow... my stomach hurts. Has anyone got an ibuprofen?', pic: '🤢' },
  { w: 'rocio', es: '¡Nada de ibuprofeno! Ese medicamento es malo para el estómago. ¿Por qué comes cocido, papá? ¡Comes demasiado!', en: 'No ibuprofen! That medicine is bad for your stomach. Why are you eating cocido, Dad? You eat too much!', pic: '💊❌' },
  { w: 'manolo', es: 'Porque me encanta. ¡Es el mejor plato de Madrid!', en: 'Because I love it. It\'s the best dish in Madrid!' },
  { w: 'manolo', es: 'Ay... tengo dolor de estómago y estoy un poco mareado. ¡Necesito una ambulancia!', en: 'Ow... I\'ve got stomach ache and I feel a bit dizzy. I need an ambulance!', pic: '😵‍💫' },
  { w: 'rocio', es: '¡Papá, no exageres! ¿Tienes náuseas?', en: 'Dad, don\'t exaggerate! Do you feel sick?' },
  { w: 'manolo', es: 'No, no. Solo estoy cansado... y lleno. Ja, ja.', en: 'No, no. I\'m just tired... and full. Ha ha.' },
  { w: 'h', es: 'Pablo, ¿tienes algo para el estómago?', en: 'Pablo, have you got anything for a stomach ache?' },
  { w: 'pablo', es: 'Una manzanilla, ¡es muy buena! ¿Os duele el estómago a todos? ¿Es la tortilla de {name}? Ja, ja.', en: 'A camomile tea, it\'s very good! Have you all got stomach ache? Is it {name}\'s tortilla? Ha ha.', pic: '🍵' },
  { w: 'martina', es: '¡No! A nosotros nos duele la tripa de reír. Ja, ja.', en: 'No! Our tummies hurt from laughing. Ha ha.', pic: '😂' },
  { w: 'amparo', es: 'A mi marido le duele el estómago todos los domingos. A los hombres de esta familia siempre les duele algo. Ja, ja.', en: 'My husband has stomach ache every Sunday. The men in this family always have something hurting. Ha ha.' },
  { w: 'rocio', es: 'Papá, esta tarde tienes que descansar. Y mañana tienes que ir al médico. ¡Y hay que beber mucha agua!', en: 'Dad, this afternoon you have to rest. And tomorrow you have to go to the doctor. And you have to drink lots of water!', pic: '💧' },
  { w: 'amparo', es: 'Y el jarabe, Manolo: cada ocho horas.', en: 'And your syrup, Manolo: every eight hours.', pic: '🧴' },
  { w: 'n', es: 'Manolo deja la servilleta en la silla. De repente... ¡Toby ladra!', en: 'Manolo leaves his napkin on the chair. Suddenly... Toby barks!', pic: '🐕' },
  { w: 'toby', es: '¡Guau! ¡Guau, guau!', en: 'Woof! Woof, woof!', pic: '🐕' },
  { w: 'andres', es: '¿Toby? ¡Pero si está durmiendo en la terraza!', en: 'Toby? But he\'s sleeping on the terrace!' },
  { stage: ['barra', ['manolo', 'h', 'z'], W7_PIZARRA] },
  { w: 'n', es: 'Zeta entra en el bar, coge la servilleta de Manolo con la boca... ¡y sale corriendo!', en: 'Zeta comes into the bar, picks up Manolo\'s napkin in her mouth... and runs out!', pic: '🐈🧻💨', clue: 'w7c1' },
  { w: 'h', es: '¡Zeta! ¡Ven aquí! ¿Por qué te llevas la servilleta?', en: 'Zeta! Come here! Why are you taking the napkin?' },
  { stage: ['barra', ['pablo', 'manolo', 'h'], W7_PIZARRA] },
  { w: 'pablo', es: 'Ja, ja. ¡Zeta se lleva la servilleta! {name}, hay mucha gente: trabaja ahora y busca a Zeta después.', en: 'Ha ha. Zeta\'s taking the napkin! {name}, there are lots of people: work now and look for Zeta later.' },
  { w: 'manolo', es: '¡Mi servilleta! Bueno... {name}, ¿nos traes la cuenta, por favor?', en: 'My napkin! Oh well... {name}, can you bring us the bill, please?', pic: '✍️' },
  { w: 'pablo', es: 'Aquí está la cuenta de la mesa seis. Son ochenta y seis euros con cuarenta.', en: 'Here\'s the bill for table six. That\'s eighty-six euros forty.', pic: '🧾', do: () => Form.show(W7_CUENTA_FORM) },
  { w: 'amparo', es: '¡Pago yo!', en: 'I\'ll pay!', do: () => Form.hide() },
  { w: 'andres', es: '¡No, no! ¡Pago yo!', en: 'No, no! I\'ll pay!' },
  { w: 'manolo', es: '¡No, señor! ¡Pago yo!', en: 'No way! I\'ll pay!' },
  { w: 'pablo', es: 'Ja, ja. En España, siempre igual: ¡todos quieren pagar!', en: 'Ha ha. In Spain, it\'s always the same: everyone wants to pay!' },
  { run: 'pago7' },
  { stage: ['barra', ['martina', 'rocio', 'h'], W7_PIZARRA] },
  { w: 'martina', es: '¡Mamá! ¡Quiero otro helado!', en: 'Mum! I want another ice cream!', pic: '🍦' },
  { w: 'rocio', es: 'Vale, pero lo pagas tú, con tus ahorros. ¡Y es el último!', en: 'OK, but you pay for it, with your savings. And it\'s the last one!', pic: '🐷' },
  { run: 'ahorros7' },
  { w: 'rocio', es: 'Gracias, {name}. ¡Todo muy bueno! Y la tortilla, ¡riquísima!', en: 'Thanks, {name}. Everything was really good! And the tortilla, delicious!' },
];

// ---------------- Episode 5 · ¿Verdad o mentira? (Bar Pablo, 17:00: Pablo's break, the TV quiz, Jorge's interview) ----------------
// ¿Verdad o mentira? (Escena, the bar TV): Jorge's Sunday quiz about life in Spain (facts kept safe and general)
const W7_VM = [{ id: 'v', pic: '✅', label: '¡Verdad!', x: 28, y: 62, size: 2.6 }, { id: 'm', pic: '❌', label: '¡Mentira!', x: 72, y: 62, size: 2.6 }];
const W7_VERDAD = {
  who: 'jorge', bg: 'barra', board: 'TV', scene: 'tele', face: '📺',
  intro: '¡Hola, Madrid! Esto es «¿Verdad o mentira?». Escuchad bien y decid: ¿verdad o mentira?', introEn: 'Hello, Madrid! This is "True or false?". Listen carefully and say: true or false?',
  wrong: '¡Uy, no!', wrongEn: 'Oops, no!',
  rounds: [
    { say: 'En España se cena a las seis de la tarde.', en: 'In Spain people have dinner at six in the evening.', item: { pic: '🍽️🕕' }, target: 'm',
      yes: '¡Mentira! En España se cena tarde: a las nueve, a las diez...', yesEn: 'False! In Spain people have dinner late: at nine, at ten...' },
    { say: 'En Nochevieja, a las doce de la noche, se comen doce uvas.', en: 'On New Year\'s Eve, at twelve midnight, people eat twelve grapes.', item: { pic: '🍇🕛' }, target: 'v',
      yes: '¡Verdad! Doce uvas... ¡muy rápido!', yesEn: 'True! Twelve grapes... very fast!' },
    { say: 'Los Reyes Magos traen regalos a los niños el seis de enero.', en: 'The Three Kings bring the children presents on the sixth of January.', item: { pic: '👑🎁' }, target: 'v',
      yes: '¡Verdad! El seis de enero, los niños abren los regalos.', yesEn: 'True! On the sixth of January, the children open their presents.' },
    { say: 'Todos los españoles duermen la siesta.', en: 'All Spanish people have a siesta.', item: { pic: '😴🛋️' }, target: 'm',
      yes: '¡Mentira! Mucha gente trabaja por la tarde y no duerme la siesta.', yesEn: 'False! Lots of people work in the afternoon and don\'t have a siesta.' },
    { say: 'Para saludar, muchas personas se dan dos besos.', en: 'To say hello, lots of people give each other two kisses.', item: { pic: '😘😘' }, target: 'v',
      yes: '¡Verdad! Dos besos: uno en cada mejilla.', yesEn: 'True! Two kisses: one on each cheek.' },
    { say: 'La Semana Santa es siempre en diciembre.', en: 'Easter week is always in December.', item: { pic: '📅' }, target: 'm',
      yes: '¡Mentira! La Semana Santa es en marzo o en abril.', yesEn: 'False! Easter week is in March or April.' },
    { say: 'Con este gesto, en un bar, se pide la cuenta.', en: 'With this gesture, in a bar, you ask for the bill.', item: { pic: '✍️' }, target: 'v',
      yes: '¡Verdad! Así se pide la cuenta.', yesEn: 'True! That\'s how you ask for the bill.' },
    { say: 'En España se come a las doce.', en: 'In Spain people have lunch at twelve.', item: { pic: '🍽️🕛' }, target: 'm',
      yes: '¡Mentira! Se come a las dos o a las tres.', yesEn: 'False! People have lunch at two or three.' },
  ].map(R => Object.assign(R, { things: W7_VM })),
  end: '¡Enhorabuena! ¡Sabéis mucho de España! Hasta el domingo que viene.', endEn: 'Congratulations! You know a lot about Spain! See you next Sunday.',
};
// La entrevista (Escena): the coffee machine drowns Jorge's questions; hear Pablo's answer → tap the question (Evaluación task 14)
const W7_PREGUNTAS = [
  { id: 'edad', label: '¿Cuántos años tienes?', x: 16, y: 26 }, { id: 'hora', label: '¿A qué hora abres?', x: 50, y: 26 }, { id: 'porque', label: '¿Por qué tienes un bar?', x: 84, y: 26 },
  { id: 'cual', label: '¿Cuál es el plato más famoso?', x: 16, y: 52 }, { id: 'quien', label: '¿Quién cocina?', x: 50, y: 52 }, { id: 'donde', label: '¿De dónde eres?', x: 84, y: 52 },
  { id: 'cuando', label: '¿Cuándo descansas?', x: 33, y: 78 }, { id: 'como', label: '¿Cómo es un día normal?', x: 67, y: 78 },
].map(t => Object.assign(t, { pic: '❓', size: 1 }));
const W7_ENTREVISTA = {
  who: 'jorge', bg: 'barra', scene: 'barra', face: '🎤',
  intro: '¡Uy, la cafetera! No se oyen mis preguntas... Escucha las respuestas de Pablo y toca la pregunta.', introEn: 'Oh no, the coffee machine! You can\'t hear my questions... Listen to Pablo\'s answers and tap the question.',
  wrong: 'No, esa pregunta no.', wrongEn: 'No, not that question.',
  rounds: [
    { who: 'pablo', say: 'Cuarenta y dos.', en: '(☕💨 PSSSHHH!) Forty-two.', target: 'edad', yes: '¿Cuántos años tengo? ¡Cuarenta y dos!', yesEn: 'How old am I? Forty-two!' },
    { who: 'pablo', say: 'A las siete de la mañana.', en: '(☕💨 PSSSHHH!) At seven in the morning.', target: 'hora', yes: '¿A qué hora abro? A las siete. ¡Muy temprano!', yesEn: 'What time do I open? At seven. Very early!' },
    { who: 'pablo', say: 'Porque me encanta la gente.', en: '(☕💨 PSSSHHH!) Because I love people.', target: 'porque', yes: '¿Por qué tengo un bar? Porque me encanta la gente.', yesEn: 'Why have I got a bar? Because I love people.' },
    { who: 'pablo', say: 'La tortilla de {name}. ¡Ja, ja!', en: '(☕💨 PSSSHHH!) {name}\'s tortilla. Ha ha!', target: 'cual', yes: '¿Cuál es el plato más famoso del bar? ¡Hoy, la tortilla de {name}!', yesEn: 'What\'s the bar\'s most famous dish? Today, {name}\'s tortilla!' },
    { who: 'pablo', say: 'Yo. Y hoy, {name} también.', en: '(☕💨 PSSSHHH!) Me. And today, {name} too.', target: 'quien', yes: '¿Quién cocina? Yo... y hoy, {name}.', yesEn: 'Who cooks? Me... and today, {name}.' },
    { who: 'pablo', say: 'De Madrid, de toda la vida.', en: '(☕💨 PSSSHHH!) From Madrid, born and bred.', target: 'donde', yes: '¿De dónde soy? ¡De Madrid!', yesEn: 'Where am I from? From Madrid!' },
    { who: 'pablo', say: 'Los lunes por la tarde.', en: '(☕💨 PSSSHHH!) On Monday afternoons.', target: 'cuando', yes: '¿Cuándo descanso? Los lunes por la tarde. ¡Solo una tarde!', yesEn: 'When do I rest? On Monday afternoons. Just one afternoon!' },
    { who: 'pablo', say: 'Muy largo: ¡diecisiete horas de trabajo!', en: '(☕💨 PSSSHHH!) Very long: seventeen hours of work!', target: 'como', yes: '¿Cómo es un día normal? ¡Muy largo!', yesEn: 'What\'s a normal day like? Very long!' },
  ].map(R => Object.assign(R, { things: W7_PREGUNTAS })),
  end: '¡Perfecto! Muchas gracias, Pablo. ¡Y apaga la cafetera! Ja, ja.', endEn: 'Perfect! Thank you very much, Pablo. And switch off the coffee machine! Ha ha.',
};

SCRIPTS.w7e5 = [
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'Son las cinco menos veinticinco. El bar está tranquilo. ¡Por fin!', en: 'It\'s twenty-five to five. The bar is quiet. At last!', pic: '🕓☕' },
  { w: 'pablo', es: '¡Uf! ¡Qué día! {name}, siéntate: es mi descanso. Ahora tú eres {el cliente|la clienta}. ¿Qué te pongo?', en: 'Phew! What a day! {name}, sit down: it\'s my break. Now you\'re the customer. What can I get you?' },
  { w: 'h', es: '¿Me pones un café con leche y un pincho de tortilla?', en: 'Can I have a white coffee and a piece of tortilla?', tu: 1 },
  { w: 'pablo', es: '¡Ahora mismo!', en: 'Right away!' },
  { w: 'n', es: 'La cafetera hace mucho ruido: ¡PSSSHHH!', en: 'The coffee machine makes a lot of noise: PSSSHHH!', pic: '☕💨' },
  { w: 'pablo', es: '¡Ay, ay, ay! ¡Me duele el dedo! ¡La cafetera está muy caliente!', en: 'Ow, ow, ow! My finger hurts! The coffee machine is really hot!', pic: '☝️🔥' },
  { w: 'h', es: '¿Tienes una pomada para las quemaduras?', en: 'Have you got an ointment for burns?' },
  { w: 'pablo', es: 'Sí, en el botiquín, al lado de la cocina, hay una crema.', en: 'Yes, in the first-aid kit, next to the kitchen, there\'s a cream.', pic: '🧴' },
  { w: 'n', es: '{name} le pone la pomada en el dedo.', en: '{name} puts the ointment on his finger.', pic: '🧴☝️' },
  { w: 'pablo', es: 'Gracias. Esta cafetera es nueva... ¡y muy cara! La pago con un préstamo del banco.', en: 'Thanks. This coffee machine is new... and very expensive! I\'m paying for it with a loan from the bank.', pic: '🏦' },
  { w: 'pablo', es: 'Mira mis papeles: las facturas de la luz y del agua, los impuestos del bar... ¡y la hipoteca de mi piso!', en: 'Look at my papers: the electricity and water bills, the bar\'s taxes... and the mortgage on my flat!', pic: '🧾🧾🧾' },
  { w: 'pablo', es: 'La factura del agua: veintiocho euros. La de la luz: ciento dieciocho. ¡Qué cara!', en: 'The water bill: twenty-eight euros. The electricity one: a hundred and eighteen. So expensive!', pic: '💧💡' },
  { w: 'pablo', es: 'Y la factura del mercado: diez kilos de patatas, tres kilos de cebollas, cinco docenas de huevos y veinte litros de leche...', en: 'And the market bill: ten kilos of potatoes, three kilos of onions, five dozen eggs and twenty litres of milk...', pic: '🥔🧅🥚🥛' },
  { w: 'pablo', es: '...un paquete de café, una lata de aceitunas y quinientos gramos de queso. ¡Y mañana, otra vez la lista de la compra!', en: '...a packet of coffee, a tin of olives and five hundred grams of cheese. And tomorrow, the shopping list all over again!', pic: '📝' },
  { w: 'h', es: '¿Y cuánto cuestan diez kilos de patatas?', en: 'And how much do ten kilos of potatoes cost?' },
  { w: 'pablo', es: 'Doce euros. ¡Con la tortilla de {name}, necesito muchas patatas! Ja, ja.', en: 'Twelve euros. With {name}\'s tortilla, I need lots of potatoes! Ha ha.' },
  { w: 'h', es: '¿Cómo pagas las facturas? ¿En efectivo?', en: 'How do you pay the bills? In cash?' },
  { w: 'pablo', es: 'No, las facturas se pagan por el banco. Y el pan de la panadería, por transferencia, todos los meses.', en: 'No, bills are paid through the bank. And the bread from the bakery, by bank transfer, every month.', pic: '🏦' },
  { w: 'h', es: '¿Y los clientes? ¿Cómo pagan?', en: 'And the customers? How do they pay?' },
  { w: 'pablo', es: 'Casi todos, con tarjeta de crédito o con tarjeta de débito. ¡Y los mayores, en efectivo!', en: 'Almost all of them, by credit card or debit card. And older people, in cash!', pic: '💳💶' },
  { w: 'pablo', es: 'Oye, ¿y a ti? ¿Te pago hoy en efectivo o por transferencia?', en: 'Hey, and you? Shall I pay you today in cash or by bank transfer?', ch: [
    { es: 'En efectivo, por favor.', en: 'In cash, please.', r: [{ w: 'pablo', es: '¡Vale! En efectivo, esta noche. Y el bote de las propinas, ¡para ti!', en: 'OK! In cash, tonight. And the tips jar, for you!' }] },
    { es: 'Por transferencia, está bien.', en: 'By bank transfer is fine.', r: [{ w: 'pablo', es: '¡Vale! Por transferencia, mañana. Y el bote de las propinas, ¡para ti!', en: 'OK! By bank transfer, tomorrow. And the tips jar, for you!' }] },
  ] },
  { w: 'pablo', es: 'Y con mis ahorros... ¡una semana en la playa! En agosto, el bar está cerrado.', en: 'And with my savings... a week at the beach! In August, the bar is closed.', pic: '🏖️' },
  { w: 'pablo', es: 'Entre semana, los obreros almuerzan aquí a las once: un bocadillo y un café. Y por la tarde, los niños del barrio meriendan aquí.', en: 'During the week, the builders have their mid-morning snack here at eleven: a sandwich and a coffee. And in the afternoon, the neighbourhood kids have their snack here.', pic: '🥪🧒' },
  { stage: ['barra', ['pablo', 'h'], 'TV'] },
  { w: 'n', es: 'Pablo enciende la tele del bar. Comienza un programa: «¿Verdad o mentira?», con Jorge.', en: 'Pablo switches on the bar\'s TV. A programme starts: "True or false?", with Jorge.', pic: '📺' },
  { w: 'pablo', es: '¡Mira, es Jorge! Todos los domingos hace un concurso sobre España. ¡Juega, {name}!', en: 'Look, it\'s Jorge! Every Sunday he does a quiz about Spain. Play, {name}!' },
  { run: 'verdad7' },
  { w: 'pablo', es: '¡Qué bien! Sabes mucho de España. Pero yo... ¡nunca duermo la siesta! Ja, ja.', en: 'Great! You know a lot about Spain. But me... I never have a siesta! Ha ha.' },
  { w: 'h', es: '¿Nunca? ¡Estás mintiendo, Pablo! Ja, ja.', en: 'Never? You\'re lying, Pablo! Ha ha.' },
  { w: 'pablo', es: '¡No miento! Bueno... los lunes, a veces. Ja, ja.', en: 'I\'m not lying! Well... on Mondays, sometimes. Ha ha.' },
  { stage: ['barra', ['jorge', 'pablo', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'Diez minutos después, se abre la puerta... ¡Es Jorge, de verdad! Llega en moto, con su cámara.', en: 'Ten minutes later, the door opens... It\'s Jorge, for real! He arrives on a motorbike, with his camera.', pic: '🏍️🎥' },
  { w: 'jorge', es: '¡Hola, {name}! ¡Hola, Pablo! Hoy grabo un programa: «Un domingo en el bar». ¿Os puedo hacer unas preguntas?', en: 'Hi, {name}! Hi, Pablo! Today I\'m filming a programme: "A Sunday in the bar". Can I ask you a few questions?', pic: '🎤' },
  { w: 'pablo', es: '¡Claro! Pero cuidado: la cafetera hace mucho ruido. Ja, ja.', en: 'Of course! But careful: the coffee machine makes a lot of noise. Ha ha.' },
  { w: 'jorge', es: 'Primero, a los dos: ¿a qué hora abrís el bar? ¿Y cuántos clientes tenéis los domingos?', en: 'First, to both of you: what time do you open the bar? And how many customers do you have on Sundays?' },
  { w: 'h', es: 'Abrimos a las siete. ¿Y clientes? ¡Tenemos muchos! Hoy servimos cien cafés, más o menos.', en: 'We open at seven. And customers? We\'ve got lots! Today we\'re serving a hundred coffees, more or less.', pic: '☕×100' },
  { w: 'jorge', es: '¡PSSSHHH! Pablo, ¿me estás oyendo? ¡Esa cafetera! ¿Sois amigos?', en: 'PSSSHHH! Pablo, can you hear me? That coffee machine! Are you friends?' },
  { w: 'h', es: '¡Sí! Y hoy, compañeros de trabajo.', en: 'Yes! And today, workmates.' },
  { w: 'jorge', es: '¿Y venís a trabajar todos los días?', en: 'And do you both come to work every day?' },
  { w: 'pablo', es: 'Yo sí. {name} viene hoy porque mi camarero está enfermo.', en: 'I do. {name} is coming today because my waiter is ill.' },
  { w: 'jorge', es: '¿Cómo os vestís para trabajar? ¿Os ponéis uniforme?', en: 'How do you dress for work? Do you put on a uniform?' },
  { w: 'pablo', es: 'Nos vestimos de blanco y negro y nos ponemos el delantal. ¡Muy elegantes! Ja, ja.', en: 'We dress in black and white and we put on our aprons. Very smart! Ha ha.', pic: '👔' },
  { w: 'jorge', es: 'Una pregunta para mi programa «Un día normal»: ¿os ducháis por la mañana o por la noche?', en: 'A question for my programme "A normal day": do you shower in the morning or at night?' },
  { w: 'pablo', es: 'Ja, ja. ¡Qué preguntas! Nos duchamos por la mañana, claro. ¿Y tú, Jorge?', en: 'Ha ha. What questions! We shower in the morning, of course. And you, Jorge?' },
  { w: 'jorge', es: 'Yo, por la noche. Mis compañeros de la tele se duchan por la mañana. ¡Y mi jefe se ducha dos veces al día! Ja, ja.', en: 'Me, at night. My colleagues at the TV station shower in the morning. And my boss showers twice a day! Ha ha.' },
  { w: 'jorge', es: '¿Habláis inglés con los turistas?', en: 'Do you speak English with the tourists?' },
  { w: 'pablo', es: 'Yo, un poco. {name} habla inglés muy bien.', en: 'Me, a little. {name} speaks English very well.' },
  { w: 'jorge', es: '¿Y qué les decís a los clientes con el plato en la mesa?', en: 'And what do you say to the customers when the plate\'s on the table?' },
  { w: 'h', es: 'Decimos: «¡Buen provecho!».', en: 'We say: "Enjoy your meal!"' },
  { w: 'pablo', es: 'Y ellos dicen: «¡Gracias!». Yo siempre digo también: «¿Qué te pongo?».', en: 'And they say: "Thank you!". I always say as well: "What can I get you?"' },
  { w: 'jorge', es: '¿Estáis cansados?', en: 'Are you tired?' },
  { w: 'h', es: '¡Sí! Estamos muy cansados... pero estamos contentos.', en: 'Yes! We\'re really tired... but we\'re happy.' },
  { w: 'jorge', es: '¿Y qué estáis haciendo ahora?', en: 'And what are you doing now?' },
  { w: 'pablo', es: 'Ahora estamos sirviendo cafés... ¡y hablando con la tele! Ja, ja.', en: 'Right now we\'re serving coffees... and talking to the TV! Ha ha.', pic: '📺' },
  { w: 'jorge', es: '¿Soléis cerrar tarde?', en: 'Do you usually close late?' },
  { w: 'pablo', es: 'Solemos cerrar a las doce. Los clientes suelen cenar a las diez.', en: 'We usually close at twelve. The customers usually have dinner at ten.', pic: '🕛' },
  { w: 'jorge', es: 'Y después, ¿vais a casa en metro?', en: 'And afterwards, do you go home by metro?' },
  { w: 'pablo', es: 'Yo no conduzco: siempre voy a pie o en metro. ¡Soy muy deportista! Ja, ja.', en: 'I don\'t drive: I always walk or take the metro. I\'m very sporty! Ha ha.', pic: '🚶' },
  { w: 'jorge', es: '¿Y tú, {name}? ¿Dónde vives?', en: 'And you, {name}? Where do you live?' },
  { w: 'h', es: 'Vivo en Lavapiés, con Irene... ¡y con Zeta! Voy en metro o a pie: no está lejos.', en: 'I live in Lavapiés, with Irene... and with Zeta! I go by metro or on foot: it isn\'t far.', pic: '🐈' },
  { w: 'jorge', es: '¿Os gusta trabajar juntos?', en: 'Do you like working together?' },
  { w: 'h', es: '¡Sí, nos gusta mucho!', en: 'Yes, we like it a lot!', pic: '🤝' },
  { w: 'jorge', es: '¿Y jugáis a las cartas con los clientes?', en: 'And do you play cards with the customers?', pic: '🃏' },
  { w: 'pablo', es: 'Los domingos por la tarde, los jubilados juegan al dominó aquí. Y a veces jugamos con ellos.', en: 'On Sunday afternoons, the pensioners play dominoes here. And sometimes we play with them.', pic: '🁫' },
  { w: 'jorge', es: '¡Cien cafés! Y ahora, Pablo, unas preguntas para ti.', en: 'A hundred coffees! And now, Pablo, a few questions for you.' },
  { run: 'entrevista7' },
  { w: 'jorge', es: '¿Y tú, {name}? ¿Qué piensas de tu primer día? ¿Te gusta ser camarer{o|a}?', en: 'And you, {name}? What do you think of your first day? Do you like being a waiter?', pic: '🎤', ch: [
    { es: 'Sí, me encanta: hablo con mucha gente.', en: 'Yes, I love it: I talk to lots of people.', r: [{ w: 'jorge', es: '¡Y practicas el español! Ja, ja.', en: 'And you practise your Spanish! Ha ha.' }] },
    { es: 'Sí, pero es muy cansado. ¡Me duelen los pies!', en: 'Yes, but it\'s very tiring. My feet hurt!', r: [{ w: 'jorge', es: 'Ja, ja. ¡Es un trabajo muy duro!', en: 'Ha ha. It\'s a very hard job!' }] },
  ] },
  { stage: ['barra', ['jorge', 'lucia', 'h'], W7_PIZARRA] },
  { w: 'jorge', es: '¡Y ahora, una clienta! Perdone, señora, ¿cómo se llama?', en: 'And now, a customer! Excuse me, madam, what\'s your name? (formal)', pic: '🎤' },
  { w: 'lucia', es: 'Me llamo Lucía.', en: 'My name\'s Lucía.' },
  { w: 'jorge', es: '¿Y cómo se apellida?', en: 'And what\'s your surname? (formal)' },
  { w: 'lucia', es: 'Me apellido Romero. Lucía Romero.', en: 'My surname is Romero. Lucía Romero.' },
  { w: 'jorge', es: '¿De dónde es usted? ¿Y a qué se dedica?', en: 'Where are you from? And what do you do? (formal)' },
  { w: 'lucia', es: 'Soy de Madrid. Soy policía. Trabajo en el aeropuerto.', en: 'I\'m from Madrid. I\'m a police officer. I work at the airport.', pic: '👮‍♀️✈️' },
  { w: 'jorge', es: '¿Y dónde vive?', en: 'And where do you live? (formal)' },
  { w: 'lucia', es: 'Vivo en Lavapiés. Voy al trabajo en tren, todos los días.', en: 'I live in Lavapiés. I go to work by train, every day.', pic: '🚆' },
  { w: 'jorge', es: '¡Muchas gracias! El programa sale el domingo que viene. Pablo, ¿tienes correo electrónico? Te mando el vídeo.', en: 'Thank you very much! The programme is on next Sunday. Pablo, have you got an email address? I\'ll send you the video.', pic: '📧' },
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'pablo', es: 'Oye, {name}, una cosa. Todas las noches viene un gato negro a la puerta de la cocina.', en: 'Hey, {name}, one thing. Every night a black cat comes to the kitchen door.', pic: '🐈‍⬛🚪' },
  { w: 'pablo', es: 'Le doy calamares... y no se los come: ¡se los lleva!', en: 'I give him squid... and he doesn\'t eat it: he takes it away!', pic: '🐈‍⬛🦑', clue: 'w7c2' },
  { w: 'h', es: '¿Se los lleva? ¿Adónde?', en: 'He takes it away? Where to?' },
  { w: 'pablo', es: 'No sé. Siempre se va hacia Sol. ¡Qué misterio! Creo que tiene una familia...', en: 'I don\'t know. He always goes off towards Sol. What a mystery! I think he\'s got a family...', pic: '❓' },
  { w: 'pablo', es: 'Bueno, ¡a trabajar! Yo friego los vasos y tú riegas las plantas de la terraza, ¿vale? Soy muy optimista: ¡esta noche, más clientes!', en: 'Right, back to work! I\'ll wash the glasses and you water the plants on the terrace, OK? I\'m very optimistic: tonight, more customers!', pic: '🪴' },
];

// ---------------- Episode 6 · La cena (Bar Pablo, 21:00 → Lavapiés at night) ----------------
// Las mesas (Escena on the bar plan): hear the group → tap a free table that fits (🍽️ free, 👥 taken)
const w7Mesas = taken => ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 't7', 't8'].map(id => {
  const s = BAR_SPOTS[id];
  return { id, pic: taken.includes(id) ? '👥' : (id[0] === 't' ? '⛱️' : '🍽️'), label: s.label + (taken.includes(id) ? ' · ocupada' : ' · libre'), x: s.x, y: s.y, size: 1.3 };
});
const W7_MESAS = {
  who: 'pablo', bg: 'barra', scene: 'barplan', face: '🪑',
  decor: [...barPlanDecor(), { pic: '☕🍺', x: 8, y: 52, size: 1.4 }, { pic: '🍳', x: 8, y: 12, size: 1.4 }, { pic: '🚻', x: 92, y: 10, size: 1.4 }],
  intro: '¡Cuánta gente! Escucha a los clientes y toca una mesa libre.', introEn: 'So many people! Listen to the customers and tap a free table.',
  wrong: 'No, esa mesa no.', wrongEn: 'No, not that table.',
  rounds: [
    { who: 'tom', say: 'Buenas noches. Una mesa para dos, al lado de la ventana, por favor.', en: 'Good evening. A table for two, next to the window, please.',
      target: 'm6', things: w7Mesas(['m1', 'm3', 'm5']), yes: '¡Perfecta! Gracias.', yesEn: 'Perfect! Thanks.' },
    { who: 'sophie', say: 'Hola. Una mesa para tres, en la terraza, por favor. ¡Hace buena noche!', en: 'Hi. A table for three, on the terrace, please. It\'s a nice night!',
      target: 't7', things: w7Mesas(['m1', 'm3', 'm5', 'm6', 't8']), yes: '¡Qué bien! Gracias.', yesEn: 'Great! Thanks.' },
    { who: 'raul', say: '¿Tienes una mesa para cuatro? Al fondo, por favor: ¡somos muy ruidosos! Ja, ja.', en: 'Have you got a table for four? At the back, please: we\'re very noisy! Ha ha.',
      target: 'm2', things: w7Mesas(['m1', 'm3', 'm5', 'm6', 't7', 't8']), yes: '¡Genial! Al fondo, al lado de la cocina.', yesEn: 'Great! At the back, next to the kitchen.' },
    { who: 'paco', say: 'Para mi madre y para mí: una mesa para dos, cerca de la barra.', en: 'For my mother and me: a table for two, near the bar.',
      target: 'm4', things: w7Mesas(['m1', 'm2', 'm3', 'm5', 'm6', 't7', 't8']), yes: 'Gracias. Mi madre no puede andar mucho.', yesEn: 'Thanks. My mother can\'t walk much.' },
  ],
  end: '¡Muy bien! ¡Todas las mesas llenas! Así me gusta.', endEn: 'Very good! All the tables full! That\'s how I like it.',
};

SCRIPTS.w7e6 = [
  { stage: ['barra', ['pablo', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'Son las nueve menos veinte. ¡Es la hora de la cena en España! El bar está lleno.', en: 'It\'s twenty to nine. It\'s dinner time in Spain! The bar is full.', pic: '🌙🍽️' },
  { w: 'pablo', es: '{name}, ¡vienen muchos clientes! Escucha y busca una mesa para cada grupo.', en: '{name}, lots of customers are coming! Listen and find a table for each group.' },
  { run: 'mesas7' },
  { w: 'pablo', es: '¡Uf! ¡Qué noche! Todos están pidiendo a la vez. ¡Ayuda!', en: 'Phew! What a night! Everyone\'s ordering at the same time. Help!', pic: '😵' },
  { w: 'pablo', es: '¿Qué estás haciendo, {name}?', en: 'What are you doing, {name}?' },
  { w: 'h', es: '¡Estoy atendiendo la mesa tres!', en: 'I\'m looking after table three!', pic: '🍽️' },
  { w: 'pablo', es: '¡Y yo estoy friendo calamares! ¡Cuidado, {name}! ¡Se está cayendo el vaso!', en: 'And I\'m frying squid! Careful, {name}! The glass is falling!', pic: '🦑🍳' },
  { w: 'h', es: '¡Uf! ¡Lo tengo! Mira, ya están viniendo más clientes.', en: 'Phew! Got it! Look, more customers are coming already.' },
  { stage: ['barra', ['tom', 'kate', 'h'], W7_PIZARRA] },
  { w: 'tom', es: '¡Hola, {name}! Venimos de la sierra, en tren. ¡Y hoy es el cumpleaños de Kate!', en: 'Hi, {name}! We\'ve come from the mountains, by train. And today is Kate\'s birthday!', pic: '🚆🎂' },
  { w: 'h', es: '¡Felicidades, Kate! ¿Cuántos años cumples?', en: 'Happy birthday, Kate! How old are you today?' },
  { w: 'kate', es: '¡Hoy tengo veintiocho años! Ja, ja. ¡Ya soy mayor!', en: 'Today I\'m twenty-eight! Ha ha. I\'m getting old!' },
  { w: 'h', es: '¿Y cuándo es tu cumpleaños, Tom?', en: 'And when is your birthday, Tom?' },
  { w: 'tom', es: 'En julio, en verano. ¡Siempre en la playa!', en: 'In July, in summer. Always at the beach!', pic: '🏖️' },
  { w: 'kate', es: '¿Qué me recomiendas para cenar?', en: 'What do you recommend for dinner?' },
  { w: 'h', es: 'Te recomiendo los pimientos rellenos, al horno. ¡Y las albóndigas están muy buenas!', en: 'I recommend the stuffed peppers, baked in the oven. And the meatballs are really good!', pic: '🫑🧆' },
  { w: 'tom', es: 'Pues una ración de pimientos rellenos y una de albóndigas. ¡Y una botella de agua! ¡Me estoy muriendo de hambre!', en: 'Then a portion of stuffed peppers and one of meatballs. And a bottle of water! I\'m dying of hunger!' },
  { w: 'kate', es: 'Perdona, {name}, ¿dónde están los servicios?', en: 'Excuse me, {name}, where are the toilets?' },
  { w: 'h', es: 'Al fondo a la derecha.', en: 'At the back on the right.', pic: '🚻' },
  { stage: ['barra', ['sophie', 'luc', 'giulia', 'h'], W7_PIZARRA] },
  { w: 'sophie', es: '¡{name}! ¡Hola!', en: '{name}! Hi!' },
  { w: 'n', es: 'Sophie le da dos besos a {name}. Sus padres, Luc y Giulia, sonríen.', en: 'Sophie gives {name} two kisses. Her parents, Luc and Giulia, smile.', pic: '😘😘' },
  { w: 'sophie', es: 'Mis padres se van mañana a Lyon. ¡Es nuestra última cena juntos!', en: 'My parents are going back to Lyon tomorrow. It\'s our last dinner together!', pic: '✈️' },
  { w: 'giulia', es: 'Sophie busca un piso de dos habitaciones cerca del metro. El martes lo ve.', en: 'Sophie is looking for a two-bedroom flat near the metro. She\'s seeing it on Tuesday.', pic: '🏠' },
  { w: 'luc', es: '¿Y cuánto es el alquiler, Sophie? ¿Los gastos están incluidos?', en: 'And how much is the rent, Sophie? Are the bills included?', pic: '💶' },
  { w: 'giulia', es: '¿Hay ascensor? ¿Está amueblado?', en: 'Is there a lift? Is it furnished?' },
  { w: 'sophie', es: '¡Mamá! Sí, hay ascensor y está amueblado. No es muy grande, pero es muy luminoso. Está enfrente del mercado, encima de una panadería.', en: 'Mum! Yes, there\'s a lift and it\'s furnished. It isn\'t very big, but it\'s very bright. It\'s opposite the market, above a bakery.', pic: '🏠🥖' },
  { w: 'n', es: 'Luc busca la carta. Giulia está leyendo la pizarra. Hay mucho ruido en el bar.', en: 'Luc is looking for the menu. Giulia is reading the board. The bar is very noisy.', pic: '📜' },
  { w: 'h', es: 'Perdona, Sophie, ¿qué estás diciendo? ¡No te oigo!', en: 'Sorry, Sophie, what are you saying? I can\'t hear you!' },
  { w: 'luc', es: 'Buenas noches. ¿Me trae la carta, por favor?', en: 'Good evening. Could you bring me the menu, please? (formal)', pic: '📜' },
  { w: 'h', es: 'Aquí tiene, señor.', en: 'Here you are, sir. (formal)' },
  { w: 'luc', es: '¿Qué me recomienda?', en: 'What do you recommend? (formal)' },
  { w: 'h', es: 'Le recomiendo los calamares, señor. ¡Son los mejores de Madrid!', en: 'I recommend the squid, sir. They\'re the best in Madrid! (formal)', pic: '🦑' },
  { w: 'giulia', es: '¿Y qué es el cocido madrileño? Lo veo en la pizarra.', en: 'And what is cocido madrileño? I can see it on the board.' },
  { w: 'h', es: 'Es un plato de Madrid, con garbanzos, carne y verduras. Pero el cocido se come a mediodía, no por la noche.', en: 'It\'s a dish from Madrid, with chickpeas, meat and vegetables. But cocido is eaten at lunchtime, not at night.', pic: '🫘' },
  { w: 'luc', es: 'Entonces, calamares. Y para beber, una copa de vino tinto, por favor.', en: 'Then, squid. And to drink, a glass of red wine, please.', pic: '🍷' },
  { w: 'luc', es: 'Yo soy belga. En Bélgica se cena a las seis y media. ¡Aquí son las diez y no tengo sueño! Ja, ja.', en: 'I\'m Belgian. In Belgium people have dinner at half past six. Here it\'s ten o\'clock and I\'m not sleepy! Ha ha.', pic: '🕡' },
  { w: 'sophie', es: '¡Papá, en España se cena tarde! A las nueve, a las diez...', en: 'Dad, in Spain people have dinner late! At nine, at ten...' },
  { w: 'giulia', es: 'Sophie, ¿cómo se dice «buon appetito» en español?', en: 'Sophie, how do you say "buon appetito" in Spanish?' },
  { w: 'sophie', es: 'Se dice «¡Buen provecho!», mamá.', en: 'You say "¡Buen provecho!", Mum.' },
  { w: 'giulia', es: '¡Ah! ¡Buen provecho a todos! Y perdone, ¿dónde están los servicios?', en: 'Ah! Enjoy your meal, everyone! And excuse me, where are the toilets? (formal)' },
  { w: 'h', es: 'Al fondo a la derecha, señora.', en: 'At the back on the right, madam. (formal)', pic: '🚻' },
  { w: 'luc', es: '¡Igualmente!', en: 'You too!' },
  { stage: ['barra', ['pablo', 'tom', 'kate', 'h'], W7_PIZARRA] },
  { w: 'n', es: 'De repente, Pablo apaga la luz. {name} sale de la cocina con una tarta de manzana y una vela.', en: 'Suddenly, Pablo switches off the light. {name} comes out of the kitchen with an apple cake and a candle.', pic: '🥧🕯️' },
  { w: 'pablo', es: '¡Cumpleaños feliz! ¡Todos juntos!', en: 'Happy birthday! Everybody together!', pic: '🎉' },
  { w: 'kate', es: '¡Qué sorpresa! ¡Gracias a todos! ¡Me encanta la tarta de manzana!', en: 'What a surprise! Thank you everyone! I love apple cake!', pic: '😍' },
  { w: 'tom', es: '¡Una foto! Kate, ¡di «patata»!', en: 'A photo! Kate, say "cheese"!', pic: '📸' },
  { w: 'n', es: 'Kate se está riendo. ¡Qué feliz está!', en: 'Kate is laughing. She\'s so happy!', pic: '😄' },
  { w: 'kate', es: '¡Uy! ¿Hay fuego en la cocina?', en: 'Oh! Is there a fire in the kitchen?', pic: '💨' },
  { w: 'pablo', es: '¡No, no! No hay fuego: son los pimientos al horno. Ja, ja.', en: 'No, no! There\'s no fire: it\'s the peppers in the oven. Ha ha.', pic: '🫑' },
  { w: 'pablo', es: '¡Esto es una fiesta! ¡Disfrutad de la tarta!', en: 'This is a party! Enjoy the cake!', pic: '🎉' },
  { w: 'luc', es: 'Todo muy bueno, gracias. ¡Los calamares, buenísimos!', en: 'Everything was very good, thank you. The squid, excellent!', pic: '😋' },
  { stage: ['night', ['pablo', 'h'], 'La puerta de la cocina'] },
  { w: 'pablo', es: '{name}, sal a la calle con la basura, por favor. ¡Por la puerta de la cocina!', en: '{name}, take the rubbish outside, please. Through the kitchen door!', pic: '🗑️' },
  { w: 'n', es: 'Son las diez y media. {name} lleva la basura a la puerta de la cocina.', en: 'It\'s half past ten. {name} takes the rubbish to the kitchen door.', pic: '🗑️' },
  { w: 'n', es: '¡Ahí está el gato negro! Pablo le da un plato de calamares.', en: 'There\'s the black cat! Pablo gives him a plate of squid.', pic: '🐈‍⬛🦑' },
  { w: 'pablo', es: 'Mira, {name}: ¡otra vez! Coge un calamar... y se va.', en: 'Look, {name}: again! He takes a piece of squid... and off he goes.' },
  { w: 'n', es: 'El gato negro coge un calamar con la boca y se va por la calle de Alcalá, hacia Sol.', en: 'The black cat takes a piece of squid in his mouth and goes off along the Calle de Alcalá, towards Sol.', pic: '🐈‍⬛💨' },
  { w: 'pablo', es: '¡Va hacia Sol, como siempre! ¡Síguelo, {name}! Yo cierro el bar. ¡Y gracias por todo!', en: 'He\'s heading towards Sol, as always! Follow him, {name}! I\'ll close the bar. And thanks for everything!' },
  { w: 'pablo', es: 'Ten cuidado: en la calle de Atocha están construyendo un hotel. Hay obras. ¿Vienes un día de estos a desayunar?', en: 'Be careful: they\'re building a hotel on the Calle de Atocha. There are roadworks. Will you come for breakfast one of these days?', pic: '🚧' },
  { w: 'h', es: '¡Claro! ¡Hasta pronto, Pablo! ¡Ya estoy yendo! ¡Lo estoy siguiendo!', en: 'Of course! See you soon, Pablo! I\'m on my way! I\'m following him!', pic: '🏃' },
];
SCRIPTS.w7carlos = [
  { w: 'carlos', es: '¡Hola, {name}! Esta noche conduzco el búho. ¿Un gato negro? ¡Sí, va hacia la calle de Atocha!', en: 'Hi, {name}! Tonight I\'m driving the night bus. A black cat? Yes, he\'s going towards the Calle de Atocha!', pic: '🚌🦉' },
];
SCRIPTS.w7fatou = [
  { w: 'fatou', es: '¡Hola otra vez! Voy al hospital: esta noche también trabajo. ¡Qué domingo! Ja, ja.', en: 'Hi again! I\'m going to the hospital: I\'m working tonight too. What a Sunday! Ha ha.', pic: '🚲🏥' },
];
SCRIPTS.w7hiro = [
  { w: 'hiro', es: 'Buenas noches, {name}. Voy a la pastelería: esta noche hago cien tartas de cumpleaños. ¡Qué sueño!', en: 'Good evening, {name}. I\'m going to the cake shop: tonight I\'m making a hundred birthday cakes. I\'m so sleepy!', pic: '🎂😴' },
];
SCRIPTS.w7hugo2 = [
  { w: 'hugo', es: '¡Hola! Estoy cantando en la plaza de Lavapiés. ¿El gato negro? Sí, pasa por aquí con algo en la boca.', en: 'Hi! I\'m singing in the plaza de Lavapiés. The black cat? Yes, he comes past here with something in his mouth.', pic: '🎸🐈‍⬛' },
  { w: 'hugo', es: 'Pregunta a la gente de la calle: ¡todos lo ven! ¿Por dónde va? ¿Qué lleva? ¿Dónde está?', en: 'Ask the people in the street: everyone sees him! Which way does he go? What\'s he carrying? Where is he?' },
];
LEVELS.w7noche = {
  title: 'De vuelta a Lavapiés', time: 'night', width: 172, exit: 164, exitLabel: '🏠 Calle de las Flores', exitNeeds: 'w7hugo2',
  exitMsg: '¿Y el gato negro? Habla con Hugo, en la plaza.',
  intro: [{ w: 'n', es: 'Domingo por la noche. Son las diez y media. ¡Sigue al gato negro! Lleva un calamar en la boca.', en: 'Sunday night. It\'s half past ten. Follow the black cat! He\'s carrying a piece of squid in his mouth.' },
    { w: 'n', es: 'El gato va de Sol a Lavapiés, por la calle de Atocha. En los bares todavía se cena.', en: 'The cat is going from Sol to Lavapiés, along the Calle de Atocha. In the bars people are still having dinner.' },
    { w: 'n', es: '¡Ojo con los camareros! Llevan las cenas a las terrazas.', en: 'Watch out for the waiters! They\'re taking the dinners out to the terraces.' }],
  signs: [[4, '🌙 Domingo · 22:30'], [12, '☀️ Puerta del Sol'], [22, '🧑‍🍳 Se busca cocinero'], [34, '🍽️ Cenas hasta las doce'], [46, '💳 Se aceptan tarjetas'], [58, '🛣️ Calle de Atocha'], [69, '🚧 Obras: no se puede pasar. Perdonen las molestias.'], [83, '🥘 Aquí se come la mejor paella de Madrid'], [94, '🏠 Se alquilan habitaciones'], [103, '🍷 Copa de vino tinto: 3 €'], [112, '🎬 Cine: hoy, a las diez y media'], [124, '🍦 Heladería: cerrado. Abrimos mañana a las doce.'], [136, '🍻 Tapas gratis con cada bebida'], [146, '⛲ Plaza de Lavapiés'], [156, '🏠 Calle de las Flores ➜']],
  buildings: [[6, 14, 7, 'PUERTA DEL SOL', '#5d4037'], [24, 8, 6, 'RESTAURANTE', '#922b21'], [40, 8, 6, 'BAR', '#784212'], [60, 8, 6, 'OBRAS', '#7f8c8d'],
    [76, 8, 6, 'RESTAURANTE', '#1f618d'], [88, 8, 5, 'SE ALQUILA', '#2e4053'], [108, 10, 6, 'CINE', '#4a235a'], [122, 8, 6, 'HELADERÍA', '#1e8449'], [134, 8, 6, 'BAR', '#922b21']],
  umbrellas: [[28, 10], [44, 10], [80, 10], [138, 10]],
  waiters: [36, 84, 140],
  npcs: [[10, 'vecino', 'w7amb0'], [18, 'carlos', 'w7carlos'], [40, 'vecina', 'w7amb1'], [52, 'fatou', 'w7fatou'], [72, 'paseante', 'w7amb2'],
    [96, 'hiro', 'w7hiro'], [118, 'paseante2', 'w7amb3'], [150, 'hugo', 'w7hugo2']],
  q: [[20, 10, 'coin'], [21, 10, 'la cena'], [48, 10, 'el aperitivo'], [49, 10, 'coin'], [86, 10, 'coin'], [87, 10, 'las albóndigas'],
    [116, 9, 'el flan'], [117, 9, 'coin'], [130, 10, 'la merluza'], [131, 10, 'coin']],
  plats: [[62, 11, 3, 'p'], [66, 8, 3, 'p'], [70, 5, 6, 'p'], [128, 11, 3, 'p']],
  steps: [[144, 3]],
  stickers: [[26, 12, 'la cuenta'], [54, 12, 'el gazpacho'], [68, 4, 'la sopa'], [72, 4, 'las natillas'], [100, 12, 'la siesta'], [114, 12, 'el cumpleaños'], [134, 9, 'el postre']],
  coins: [[24, 12, 3], [67, 5, 2], [74, 5, 2], [126, 12, 3]],
  gaps: [[32, 2], [56, 2], [94, 3], [132, 2]],
  enemies: [38, 64, 92, 120, 142],
  zeta: [],
};
SCRIPTS.w7end = [
  { stage: ['night', ['h'], 'Lavapiés · 22:45'] },
  { w: 'n', es: 'Lavapiés, a las once menos cuarto. ¿Dónde está el gato negro? En la calle hay tres personas.', en: 'Lavapiés, at a quarter to eleven. Where is the black cat? There are three people in the street.', pic: '🌙' },
  { w: 'h', es: '¡Pregunto a la gente! ¿Por dónde va? ¿Qué lleva? ¿Dónde está?', en: 'I\'ll ask people! Which way is he going? What\'s he carrying? Where is he?' },
  { run: 'boss7' },
  { stage: ['night', ['h'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'Calle de las Flores, doce. Al lado de la puerta, dos gatos...', en: 'Calle de las Flores, number twelve. Next to the door, two cats...', pic: '🚪' },
  { stage: ['night', ['h', 'z'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'Zeta come el calamar. El gato negro está sentado a su lado: mira... y no come nada.', en: 'Zeta is eating the squid. The black cat is sitting next to her: he watches... and doesn\'t eat anything.', pic: '🐈🦑🐈‍⬛' },
  { w: 'h', es: '¡Zeta! ¿Otra vez? ¿Y por qué Equis te trae comida? ¿De quién es este gato?', en: 'Zeta! Again? And why does Equis bring you food? Whose cat is he?' },
  { w: 'n', es: 'El gato negro mira a {name}... y se va por la calle, despacio. Zeta entra en el portal y sube la escalera.', en: 'The black cat looks at {name}... and walks off down the street, slowly. Zeta goes into the building and up the stairs.', pic: '🐈‍⬛🌙' },
  { stage: ['night', ['amparo', 'h', 'z'], 'La escalera · 5.º piso'] },
  { w: 'amparo', es: '¡{name}! ¿Qué tal en el bar? ¡Qué cansad{o|a} estás!', en: '{name}! How was it at the bar? You look so tired!', pic: '🐕' },
  { w: 'h', es: 'Muy bien, pero son muchas horas. ¿Y usted? ¿Viene de la calle?', en: 'Very good, but it\'s a lot of hours. And you? Are you coming in from the street? (formal)' },
  { w: 'amparo', es: 'Sí, de pasear a Toby. Oye, una cosa: esta tarde estoy aquí con Toby y, de repente, ¡veo a Zeta en la escalera del quinto piso con una servilleta blanca!', en: 'Yes, from walking Toby. Listen, one thing: this afternoon I\'m here with Toby and suddenly I see Zeta on the fifth-floor stairs with a white napkin!', pic: '🐈🧻' },
  { w: 'amparo', es: '...¡y ahora no la tiene!', en: '...and now she hasn\'t got it!', clue: 'w7c3' },
  { w: 'h', es: '¿La servilleta de Manolo? ¿Dónde está?', en: 'Manolo\'s napkin? Where is it?' },
  { w: 'amparo', es: 'No sé. ¡Esta gata es un misterio!', en: 'I don\'t know. This cat is a mystery!' },
  { w: 'h', es: 'El anuncio, la bufanda, el calcetín, la servilleta... ¿Dónde están todas las cosas de Zeta?', en: 'The advert, the scarf, the sock, the napkin... Where are all Zeta\'s things?', pic: '📄🧣🧦🧻' },
  { w: 'n', es: 'Suena el móvil de Amparo.', en: 'Amparo\'s phone rings.', pic: '📞' },
  { w: 'amparo', es: '¡Es Luis, mi hijo, desde Valencia! Dice: «Tengo un plan para toda la familia». ¿Qué plan? ¡Mañana te cuento!', en: 'It\'s Luis, my son, from Valencia! He says: "I\'ve got a plan for the whole family". What plan? I\'ll tell you tomorrow!', pic: '📞🍊' },
  { stage: ['night', ['h', 'z'], 'Calle de las Flores, 12'] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Hoy es domingo. ¡Trabajo de camarer{o|a} en el bar de Pablo!', en: 'Today is Sunday. I\'m working as a waiter at Pablo\'s bar!' },
  { w: 'h', es: 'Por la mañana, llevo los cafés a las mesas y le traigo los platos a Pablo.', en: 'In the morning, I take the coffees to the tables and bring the plates back to Pablo.' },
  { w: 'h', es: 'A las diez y cuarto, como un bocadillo de calamares en la Plaza Mayor. ¡Zeta también!', en: 'At quarter past ten, I eat a squid sandwich in the Plaza Mayor. Zeta too!' },
  { w: 'h', es: 'A la una, la clase de Elena en el bar: tapas, raciones y pinchos.', en: 'At one, Elena\'s class in the bar: tapas, portions and pinchos.' },
  { w: 'h', es: 'A las dos, la familia de Amparo come el menú del día. ¡Manolo come cocido y le duele el estómago!', en: 'At two, Amparo\'s family has the set menu. Manolo eats cocido and gets a stomach ache!' },
  { w: 'h', es: 'Por la tarde, Jorge le hace una entrevista a Pablo. ¡Y la cafetera hace mucho ruido!', en: 'In the afternoon, Jorge interviews Pablo. And the coffee machine makes a lot of noise!' },
  { w: 'h', es: 'Por la noche, el cumpleaños de Kate y la última cena de los padres de Sophie.', en: 'In the evening, Kate\'s birthday and Sophie\'s parents\' last dinner.' },
  { w: 'h', es: 'Y el gato negro se lleva los calamares de Pablo... ¡para Zeta! ¿Por qué?', en: 'And the black cat takes Pablo\'s squid... for Zeta! Why?' },
  { w: 'h', es: 'Mañana, a las diez, llevo a Zeta a la consulta de Inés. Ahora me acuesto. ¡Buenas noches!', en: 'Tomorrow, at ten, I\'m taking Zeta to Inés\'s surgery. Now I\'m going to bed. Good night!' },
  { w: 'n', es: 'Y ahora, tú. ¿Qué comes en un bar? ¿Cómo pagas? Escribe tu diario.', en: 'And now, you. What do you eat in a bar? How do you pay? Write your diary.', pic: '📔' },
  { run: 'diario7' },
  { w: 'n', es: 'Fin del Mundo 7. ¡Muy bien, {name}! Próximo: Mundo 8, «¿Qué vas a hacer mañana?».', en: 'End of World 7. Well done, {name}! Next: World 8, "What are you going to do tomorrow?".', pic: '🏆' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords) ----------------
const W7_AMBIENT = [
  { w: 'vecino', es: 'Los domingos siempre tomo el aperitivo con mis amigos: una caña y unas aceitunas.', en: 'On Sundays I always have the aperitivo with my friends: a small beer and some olives.' },
  { w: 'vecina', es: '¿Dónde se come bien por aquí? ¡Tengo mucha hambre!', en: 'Where can you eat well round here? I\'m really hungry!' },
  { w: 'paseante', es: 'El menú del día de este restaurante es muy bueno: ¡y solo cuesta doce euros!', en: 'The set menu at this restaurant is really good: and it only costs twelve euros!' },
  { w: 'paseante2', es: '¿Me traes la cuenta? ¡Ay, perdón! No trabajas aquí. Ja, ja.', en: 'Can you bring me the bill? Oh, sorry! You don\'t work here. Ha ha.' },
  { w: 'vecino', es: 'Yo siempre pido el plato del día. ¡Es una sorpresa!', en: 'I always order the dish of the day. It\'s a surprise!' },
  { w: 'vecina', es: 'Mi hijo solo come filete con patatas. ¡Nunca come verdura!', en: 'My son only eats steak and chips. He never eats vegetables!' },
  { w: 'paseante', es: 'Me encantan las tapas: ¡se come un poco de todo!', en: 'I love tapas: you eat a little bit of everything!' },
  { w: 'paseante2', es: 'Aquí no se puede pagar con tarjeta. ¿Tienes efectivo?', en: 'You can\'t pay by card here. Have you got any cash?' },
  { w: 'vecino', es: 'Después de comer, duermo la siesta: ¡media hora, no más!', en: 'After lunch, I have a siesta: half an hour, no more!' },
  { w: 'vecina', es: 'Hoy es mi cumpleaños y mis hijos me llevan a un restaurante.', en: 'Today is my birthday and my children are taking me to a restaurant.' },
  { w: 'paseante', es: 'Para mí, el mejor postre es el flan. ¿Y para ti?', en: 'For me, the best dessert is crème caramel. And for you?' },
  { w: 'paseante2', es: '¿Una ración de calamares para compartir? ¡Vale!', en: 'A portion of squid to share? OK!' },
  { w: 'vecino', es: 'Este mes tengo muchas facturas: la luz, el agua, el teléfono...', en: 'This month I\'ve got lots of bills: electricity, water, phone...' },
  { w: 'vecina', es: 'Con mis ahorros, este verano voy a la playa.', en: 'With my savings, this summer I\'m going to the beach.' },
  { w: 'paseante', es: 'En mi casa, en Nochevieja se comen doce uvas. ¡Y siempre me río!', en: 'At my house, on New Year\'s Eve we eat twelve grapes. And I always laugh!' },
  { w: 'paseante2', es: 'Perdona, ¿dónde están los servicios? ¿Al fondo a la derecha?', en: 'Excuse me, where are the toilets? At the back on the right?' },
  { w: 'vecino', es: 'El gazpacho se toma frío. ¡Y en verano, todos los días!', en: 'Gazpacho is served cold. And in summer, every day!' },
  { w: 'vecina', es: 'No me gusta el café amargo. Siempre le pongo azúcar.', en: 'I don\'t like bitter coffee. I always put sugar in it.' },
  { w: 'paseante', es: '¿Qué lleva la paella de aquí? ¿Pollo o marisco?', en: 'What\'s in the paella here? Chicken or seafood?' },
  { w: 'paseante2', es: 'Mañana es lunes: ¡a trabajar! Hoy, a cenar fuera.', en: 'Tomorrow is Monday: back to work! Today, dinner out.' },
];
const W7_AMB_SLOTS = ['w7amb0', 'w7amb1', 'w7amb2', 'w7amb3'];
// fills SCRIPTS.w7amb0..3 for one level: lines with your due / tapped words first, the rest at random
function w7Ambient(level) {
  const focus = getFocusWords(8);
  const slots = LEVELS[level].npcs.filter(n => /^w7amb/.test(n[2]));
  const pool = W7_AMBIENT.filter(l => slots.some(n => n[1] === l.w));
  const scored = shuffle(pool).map(l => { const hit = focusHit(l.es, focus); return { l, hit, s: hit ? 1 : 0 }; }).sort((a, b) => b.s - a.s);
  slots.forEach(([, id, key], i) => {
    const mine = scored.filter(x => x.l.w === id), x = mine[i % mine.length] || scored[i % scored.length];
    SCRIPTS[key] = [{ w: id, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W7_AMB_SLOTS.forEach((k, i) => { SCRIPTS[k] = [{ w: W7_AMBIENT[i].w, es: W7_AMBIENT[i].es, en: W7_AMBIENT[i].en }]; });

// ---------------- episodes (map) ----------------
const WORLD7 = {
  n: 7, unit: 7, es: 'Mundo 7 · De bares y restaurantes', en: 'World 7 · Bars and restaurants',
  episodes: [
    { id: 'w7e1', es: 'El primer día', en: 'The first day', icon: '☕', x: 10, y: 56,
      play(done) { Stage.set('flat', ['h', 'z'], 'La cocina'); Dialogue.run(SCRIPTS.w7e1, done); } },
    { id: 'w7e2', es: '¡No queda pan!', en: 'No bread left!', icon: '🥖', x: 25, y: 24,
      play(done) { w7Ambient('w7centro'); Game.setScene(PlatformScene(LEVELS.w7centro, () => (UI.clear(), Stage.set('plaza', ['maria', 'h'], 'Restaurante · Plaza Mayor'), Dialogue.run(SCRIPTS.w7e2b, done)))); } },
    { id: 'w7e3', es: 'La hora del aperitivo', en: 'Aperitivo time', icon: '🫒', x: 40, y: 56,
      play(done) { Stage.set('barra', ['elena', 'bilal', 'joy', 'h'], W7_PIZARRA); Dialogue.run(SCRIPTS.w7e3, done); } },
    { id: 'w7e4', es: 'El menú del día', en: 'The set menu', icon: '🍽️', x: 55, y: 24,
      play(done) { Stage.set('barra', ['amparo', 'manolo', 'rocio', 'andres'], W7_PIZARRA); Dialogue.run(SCRIPTS.w7e4, done); } },
    { id: 'w7e5', es: '¿Verdad o mentira?', en: 'True or false?', icon: '📺', x: 71, y: 56,
      play(done) { Stage.set('barra', ['pablo', 'h'], W7_PIZARRA); Dialogue.run(SCRIPTS.w7e5, done); } },
    { id: 'w7e6', es: 'La cena', en: 'Dinner', icon: '🌙', x: 87, y: 24,
      play(done) {
        Stage.set('barra', ['pablo', 'h'], W7_PIZARRA);
        Dialogue.run(SCRIPTS.w7e6, () => { w7Ambient('w7noche'); Game.setScene(PlatformScene(LEVELS.w7noche, () => (UI.clear(), Dialogue.run(SCRIPTS.w7end, () => { SAVE.gems[7] = true; persist(); done(); Screens.gem(7); })))); });
      } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  texts() {
    const out = [];
    for (const E of [W7_NORMAS, W7_CATA, W7_MUNDO, W7_PAGO, W7_VERDAD, W7_ENTREVISTA, W7_MESAS]) {
      out.push([E.intro, E.who, 'escena'], [E.end, E.who, 'escena']);
      for (const R of E.rounds) {
        out.push([R.say, R.who || E.who, 'escena'], [R.yes, R.who || E.who, 'escena']);
        for (const t of R.things) { if (t.label) out.push([t.label, null, 'escena']); for (const l of t.sign || []) out.push([l, null, 'escena']); }
      }
    }
    for (const C of [W7_CAMARERO_A, W7_CAMARERO_B]) {
      out.push([C.intro, C.who, 'camarero'], [C.end, C.who, 'camarero']);
      for (const R of C.rounds) out.push([R.say, R.who || C.who, 'camarero'], [R.yes, R.who || C.who, 'camarero'], [R.item.label, null, 'camarero']);
      for (const s of Object.values(BAR_SPOTS)) out.push([s.label, null, 'camarero']);
    }
    const M = W7_COMANDA; out.push([M.intro, M.who, 'comanda'], [M.end, M.who, 'comanda'], [M.board, null, 'comanda'], [M.table, null, 'comanda']);
    for (const c of M.cols) { out.push([c.title, null, 'comanda']); for (const it of c.items) out.push([it.label, null, 'comanda']); }
    for (const R of M.rounds) out.push([R.say, R.who || M.who, 'comanda'], [R.yes, R.who || M.who, 'comanda']);
    const Pl = W7_PLATO; out.push([Pl.intro, Pl.who, 'plato'], [Pl.end, Pl.who, 'plato']);
    for (const t of Pl.things) out.push([t.label, null, 'plato']);
    for (const R of Pl.rounds) {
      out.push([R.ask, R.who, 'plato'], [R.say, Pl.who, 'plato'], [R.dish, null, 'plato'], [R.yes, R.sin ? R.who : Pl.who, 'plato']);
      if (R.sin) out.push([R.sinSay, R.who, 'plato']);
    }
    const A = W7_AHORROS; for (const R of A.rounds) out.push([R.say, R.who || A.who, 'puesto'], [R.yes, R.who || A.who, 'puesto']);
    const F = W7_CUENTA_FORM; out.push([F.labels.join(' · '), null, 'form'], [F.rows().map(r => r[0]).join(' · '), null, 'form']);
    return out;
  },
  // sentences only a kit ever says (wrong-answer replies): recorded, not counted as content
  speech() {
    const out = [];
    for (const E of [W7_NORMAS, W7_CATA, W7_MUNDO, W7_PAGO, W7_VERDAD, W7_ENTREVISTA, W7_MESAS]) {
      const ws = new Set([E.who, ...E.rounds.map(R => R.who).filter(Boolean)]);
      for (const w of ws) out.push([E.wrong, w]);
    }
    for (const C of [W7_CAMARERO_A, W7_CAMARERO_B]) { const ws = new Set([C.who, ...C.rounds.map(R => R.who).filter(Boolean)]); for (const w of ws) out.push([C.wrong, w]); }
    { const ws = new Set([W7_COMANDA.who, ...W7_COMANDA.rounds.map(R => R.who)]); for (const w of ws) out.push([W7_COMANDA.wrong, w]); }
    for (const R of W7_PLATO.rounds) for (const t of W7_PLATO.things) if (!R.need.includes(t.id)) out.push([W7_PLATO.wrong.replace('{d}', R.dish).replace('{x}', t.label), W7_PLATO.who]);
    out.push([W7_AHORROS.over, W7_AHORROS.who]);
    return out;
  },
  ambient: () => W7_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD7);

Object.assign(INLINE, {
  normas7: d => Escena(W7_NORMAS, d),
  camarero7a: d => Camarero(W7_CAMARERO_A, d),
  plato7: d => Plato(W7_PLATO, d),
  cata7: d => Escena(W7_CATA, d),
  mundo7: d => Escena(W7_MUNDO, d),
  comanda7: d => Comanda(W7_COMANDA, d),
  camarero7b: d => Camarero(W7_CAMARERO_B, d),
  pago7: d => Escena(W7_PAGO, d),
  ahorros7: d => Puesto(W7_AHORROS, d),
  verdad7: d => Escena(W7_VERDAD, d),
  entrevista7: d => Escena(W7_ENTREVISTA, d),
  mesas7: d => Escena(W7_MESAS, d),
});

// ---------------- grammar gem 7 ----------------
GEMS[7] = `
<p class="lead">Everything you used in World 7, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · Question words</h3>
<table><tr><th>question</th><th>example</th></tr>
<tr><td><i>¿Qué?</i></td><td><i>¿Qué te pongo?</i> · <i>¿Qué lleva el gazpacho?</i></td></tr>
<tr><td><i>¿Cuál? / ¿Cuáles?</i></td><td><i>¿Cuál es el plato más famoso?</i> · <i>¿Cuál compro?</i></td></tr>
<tr><td><i>¿Cómo?</i></td><td><i>¿Cómo pagas?</i> · <i>¿Cómo se dice «olive»?</i></td></tr>
<tr><td><i>¿Dónde? / ¿De dónde? / ¿Por dónde?</i></td><td><i>¿Dónde están los servicios?</i> · <i>¿De dónde eres?</i> · <i>¿Por dónde va el gato?</i></td></tr>
<tr><td><i>¿Cuándo?</i></td><td><i>¿Cuándo es tu cumpleaños?</i></td></tr>
<tr><td><i>¿Quién? / ¿Quiénes?</i></td><td><i>¿Quién cocina?</i></td></tr>
<tr><td><i>¿Cuánto/a/os/as?</i></td><td><i>¿Cuántos años tienes?</i> · <i>¿Cuántas horas trabajas?</i></td></tr>
<tr><td><i>¿A qué hora?</i></td><td><i>¿A qué hora abres?</i></td></tr>
<tr><td><i>¿Por qué?</i> → <i>porque</i></td><td><i>¿Por qué tienes un bar? – Porque me encanta la gente.</i></td></tr></table>
<p><b>¿Qué es…?</b> asks for a definition: <i>¿Qué es una ración?</i> · <b>¿Cuál es…?</b> picks one from a group: <i>¿Cuál es la diferencia?</i> · <i>¿Cuál es tu plato favorito?</i></p>
<p>Question words always have an accent: <i>¿Por qué?</i> (why?) but <i>porque</i> (because).</p>
<h3>2 · Impersonal se: people in general</h3>
<p><i>se</i> + verb, singular with one thing, plural with many: <i>Se alquila local.</i> · <i>Se venden bicis.</i> · <i>Se busca camarero.</i> · <i>Se aceptan tarjetas.</i></p>
<p>Rules and customs: <i>Aquí no se puede fumar.</i> · <i>En España se cena tarde.</i> · <i>En Nochevieja se comen doce uvas.</i> · <i>Así se pide la cuenta.</i> · <i>Aquí se habla inglés.</i></p>
<h3>3 · traer or llevar?</h3>
<table><tr><th>traer → towards me (here)</th><th>llevar → away from me (there)</th></tr>
<tr><td><i>¿Me traes la carta?</i><br><i>Tráeme los platos de la mesa dos.</i><br><i>Te traigo un pincho.</i></td>
<td><i>Lleva este café a la mesa uno.</i><br><i>Llevo la tortilla al bar.</i><br><i>El gato se lleva los calamares.</i></td></tr></table>
<p><b>traer</b>: <i>traigo, traes, trae, traemos, traéis, traen</i> · <b>llevar</b> is regular: <i>llevo, llevas, lleva…</i></p>
<p><b>llevar</b> also means <b>to contain</b>: <i>¿Qué lleva la ensalada? – Lleva lechuga, tomate y huevo duro.</i> (and from World 3: to wear, <i>Llevo un delantal negro.</i>)</p>
<h3>4 · In a bar or a restaurant</h3>
<p>The waiter: <i>¿Qué te pongo?</i> · <i>¿Y para beber?</i> · <i>¿Algo más?</i> · You: <i>Una mesa para dos, por favor.</i> · <i>¿Me traes la carta?</i> · <i>¿Qué me recomiendas?</i> · <i>¿Me pones un café con leche?</i> · <i>De primero…, de segundo… y de postre…</i> · <i>Para beber, agua.</i> · <i>¿Dónde están los servicios? – Al fondo a la derecha.</i> · <i>¿Me traes la cuenta, por favor?</i> · <i>Todo muy bueno, gracias.</i></p>
<p>At the table: <i>¡Buen provecho!</i> (or <i>¡Que aproveche!</i>) → <i>¡Igualmente!</i> · Flavours: <i>dulce, salado, amargo, ácido</i> · <i>a la plancha, al horno, asado, a la brasa</i>.</p>
<p><b>Paying:</b> <i>en efectivo</i> · <i>con tarjeta (de crédito / de débito)</i> · <i>con el móvil</i> · <i>por transferencia</i>. At home: <i>las facturas, los impuestos, el préstamo, la hipoteca, los ahorros</i>.</p>
<h3>5 · Life in Spain</h3>
<p><b>Tú in bars:</b> waiters and customers usually say <i>tú</i>; with some older customers, <i>usted</i> (<i>¿Qué le pongo?</i>).</p>
<p><b>Meal times:</b> breakfast is small (a coffee and toast); at 1 o'clock, the <i>aperitivo</i>: a drink with a free <i>tapa</i>; lunch at 2 or 3; dinner at 9 or 10.
A <i>tapa</i> is a small dish, a <i>pincho</i> comes on bread, a <i>ración</i> is a big plate to share. The <i>menú del día</i>: first course, main course, dessert, bread and a drink, at a fixed price.</p>
<p><b>Gestures:</b> ✍️ «the bill, please» · 👌 kissing your fingertips: «delicious!» · 👁️ «watch out!». <b>Customs:</b> <i>dar dos besos</i> to say hello · twelve grapes on <i>Nochevieja</i> · the <i>Reyes Magos</i> bring presents on 6 January · <i>Semana Santa</i> in March or April · and the great fight: <i>¡Pago yo!</i></p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W7_CALLES = [{ id: 'atocha', pic: '🚧', label: 'la calle de Atocha', x: 14, y: 50 }, { id: 'cine', pic: '🎬', label: 'la calle del cine', x: 38, y: 50 },
  { id: 'banco', pic: '🏦', label: 'la calle del banco', x: 62, y: 50 }, { id: 'iglesia', pic: '⛪', label: 'la calle de la iglesia', x: 86, y: 50 }].map(t => Object.assign(t, { size: 2.2 }));
const W7_GATOS = [{ id: 'pez', pic: '🐈‍⬛🐟🐈', label: 'un pescado y una gata gris', x: 14, y: 50 }, { id: 'ok', pic: '🐈‍⬛🦑🐈', label: 'un calamar y una gata gris', x: 38, y: 50 },
  { id: 'solo', pic: '🐈‍⬛🦑', label: 'un calamar, solo', x: 62, y: 50 }, { id: 'perro', pic: '🐈‍⬛🦑🐕', label: 'un calamar y un perro', x: 86, y: 50 }].map(t => Object.assign(t, { size: 1.8 }));
const W7_PORTALES = [8, 10, 12, 14].map((n, i) => ({ id: 'n' + n, pic: '🚪', num: n, label: 'el número ' + ['ocho', 'diez', 'doce', 'catorce'][i], x: 14 + i * 24, y: 50, size: 2.2 }));
const W7_EXTRAS = {
  clues: [
    { id: 'w7c1', ep: 'w7e4', pic: '🐈🧻', notes: [['En el bar de Pablo, Zeta se lleva la servilleta de Manolo.', 'In Pablo\'s bar, Zeta takes Manolo\'s napkin.'], ['Una servilleta blanca... ¡otra cosa blanda!', 'A white napkin... another soft thing!']] },
    { id: 'w7c2', ep: 'w7e5', pic: '🐈‍⬛🦑', notes: [['Pablo: «Todas las noches viene un gato negro. Le doy calamares y no se los come: ¡se los lleva!».', 'Pablo: "Every night a black cat comes. I give him squid and he doesn\'t eat it: he takes it away!"'], ['¿Para quién son los calamares?', 'Who is the squid for?']] },
    { id: 'w7c3', ep: 'w7e6', pic: '🐈🦑🐈‍⬛', notes: [['En el portal del número doce, Zeta come el calamar. El gato negro no come nada.', 'At the door of number twelve, Zeta eats the squid. The black cat eats nothing.'], ['Amparo: la servilleta no está. El anuncio, la bufanda, el calcetín, la servilleta... ¿Dónde están?', 'Amparo: the napkin has gone. The advert, the scarf, the sock, the napkin... Where are they?']] },
  ],
  // ⭐ the boss: three night witnesses (a different speaker each round) lead the hero to Zeta
  boss: {
    who: 'n', bg: 'night', face: '🔎', track: { world: 7 },
    intro: 'Tres personas ven al gato negro. Pregunta, escucha y toca la respuesta.', introEn: 'Three people see the black cat. Ask, listen and tap the answer.',
    wrong: 'No, no. Escucha otra vez.', wrongEn: 'No, no. Listen again.',
    rounds: [
      { who: 'carlos', scene: 'night', say: '¿Por dónde va? Por la calle de Atocha no se puede pasar: hay obras. Va por la calle pequeña, la del cine.', en: 'Which way is he going? You can\'t get through on the Calle de Atocha: there are road works. He\'s going down the little street, the one with the cinema.',
        target: 'cine', things: W7_CALLES, yes: '¡Eso es! Por la calle del cine. ¡Corre!', yesEn: 'That\'s it! Down the cinema street. Run!' },
      { who: 'hiro', scene: 'night', say: '¿Qué lleva? Lleva un calamar en la boca... y una gata gris va con él.', en: 'What\'s he carrying? He\'s carrying a piece of squid in his mouth... and a grey cat is with him.',
        target: 'ok', things: W7_GATOS, yes: 'Sí: el gato negro, el calamar y la gata gris. ¡Es Zeta!', yesEn: 'Yes: the black cat, the squid and the grey cat. It\'s Zeta!' },
      { who: 'omar', scene: 'night', say: '¿Dónde están? En la calle de las Flores, en el portal del número doce.', en: 'Where are they? On the Calle de las Flores, at the door of number twelve.',
        target: 'n12', things: W7_PORTALES, yes: '¡El número doce! Tu casa, ¿no? Ja, ja.', yesEn: 'Number twelve! Your house, isn\'t it? Ha ha.' },
    ],
    end: 'El portal del número doce... ¡Vamos!', endEn: 'The door of number twelve... Let\'s go!',
  },
  // W4–8: one line, every option exactly 5 words
  diary: {
    title: ['En el bar', 'At the bar'],
    intro: 'Tu diario: ¿qué comes en un bar? ¿Cómo pagas? Elige una frase.', introEn: 'Your diary: what do you eat in a bar? How do you pay? Choose one sentence.',
    slots: [
      { id: 'a', opts: [{ es: 'Me encanta la comida española.', en: 'I love Spanish food.' },
        { es: 'Aquí se cena muy tarde.', en: 'Here people have dinner very late.' },
        { es: 'Casi siempre pago con tarjeta.', en: 'I almost always pay by card.' }] },
    ],
  },
  favores: [
    { id: 'w7f1', after: 'w7e4', icon: '🎂', title: ['La tarta de Kate', 'Kate\'s cake'], who: 'tom', bg: 'day', cast: ['tom', 'h'], pay: 3,
      intro: [
        { w: 'tom', es: 'Hola, {name}. Esta noche cenamos en el bar de Pablo: ¡es el cumpleaños de Kate! ¿Me ayudas con una sorpresa?', en: 'Hi, {name}. Tonight we\'re having dinner at Pablo\'s bar: it\'s Kate\'s birthday! Will you help me with a surprise?', pic: '🎂🤫', ch: [
          { es: '¡Claro! ¿Qué necesitas?', en: 'Of course! What do you need?', r: [{ w: 'tom', es: 'Una tarta de la pastelería de Hiro. Escucha qué le gusta a Kate y toca la tarta.', en: 'A cake from Hiro\'s cake shop. Listen to what Kate likes and tap the cake.' }] }] },
      ],
      kits: [
        { kit: 'escena', def: { who: 'tom', bg: 'day', scene: 'street', face: '🎂',
          wrong: 'No, esa no. Escucha otra vez.', wrongEn: 'No, not that one. Listen again.',
          rounds: [
            { say: 'A Kate le encanta lo dulce, pero no le gusta nada el chocolate. ¡Y le encantan las manzanas!', en: 'Kate loves sweet things, but she doesn\'t like chocolate at all. And she loves apples!', target: 'manzana',
              yes: '¡Sí! La tarta de manzana.', yesEn: 'Yes! The apple cake.',
              things: [{ id: 'choco', pic: '🍫🎂', label: 'la tarta de chocolate' }, { id: 'manzana', pic: '🍎🥧', label: 'la tarta de manzana' },
                { id: 'queso', pic: '🧀🍰', label: 'la tarta de queso' }, { id: 'fresas', pic: '🍓', label: 'las fresas con nata' }].map((t, i) => Object.assign(t, { x: 14 + i * 24, y: 50, size: 2.2 })) },
            { say: 'Y la vela con el número: Kate cumple veintiocho años.', en: 'And the candle with the number: Kate is turning twenty-eight.', target: 'n28',
              yes: '¡Eso es! Veintiocho.', yesEn: 'That\'s it! Twenty-eight.',
              things: [[18, 'dieciocho'], [28, 'veintiocho'], [82, 'ochenta y dos'], [8, 'ocho']].map(([n, l], i) => ({ id: 'n' + n, pic: '🕯️', num: n, label: l, x: 14 + i * 24, y: 50, size: 2 })) },
          ] } },
        { kit: 'puesto', def: { who: 'hiro', face: '🎂', bg: 'day', board: '🧁 PASTELERÍA HIRO', items: [], charge: false,
          over: '¡Uy! Es demasiado.', overEn: 'Oops! That\'s too much.', wrong: 'No, eso no.', wrongEn: 'No, not that.',
          rounds: [{ say: 'La tarta de manzana y la vela: son doce euros con cincuenta.', en: 'The apple cake and the candle: that\'s twelve euros fifty.', pay: 1250,
            yes: '¡Gracias! ¡Feliz cumpleaños a Kate!', yesEn: 'Thanks! Happy birthday to Kate!' }] } },
      ],
      thanks: [{ w: 'tom', es: '¡Perfecto! Kate no sabe nada: ¡es una sorpresa! Toma, tres euros por tu ayuda.', en: 'Perfect! Kate doesn\'t know anything: it\'s a surprise! Here, three euros for your help.', pic: '💶' }],
      again: [{ w: 'tom', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
    { id: 'w7f2', after: 'w7e5', icon: '📋', title: ['La pizarra de mañana', 'Tomorrow\'s board'], who: 'pablo', bg: 'barra', pay: 2,
      intro: [
        { w: 'pablo', es: 'Mañana es lunes y tengo un menú del día nuevo. ¿Me escribes la pizarra? ¡Mi letra es horrible! Ja, ja.', en: 'Tomorrow is Monday and I\'ve got a new set menu. Will you write the board for me? My handwriting is awful! Ha ha.', pic: '📋🖊️', ch: [
          { es: '¡Claro! ¿Qué escribo?', en: 'Of course! What shall I write?', r: [{ w: 'pablo', es: 'Escucha y ordena las palabras.', en: 'Listen and put the words in order.' }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'pablo', items: [
        { es: 'De primero, sopa de verduras.', en: 'For starters, vegetable soup.' },
        { es: 'De segundo, merluza al horno.', en: 'For the main course, baked hake.' },
        { es: 'De postre, natillas o fruta.', en: 'For dessert, custard or fruit.' },
      ] } }],
      thanks: [{ w: 'pablo', es: '¡Qué pizarra tan bonita! Toma, dos euros. ¡Gracias, {name}!', en: 'What a lovely board! Here, two euros. Thanks, {name}!', pic: '💶' }],
      again: [{ w: 'pablo', es: '¡Gracias otra vez, {name}!', en: 'Thanks again, {name}!' }] },
  ],
  postcards: [
    { id: 'detrasbarra', ep: 'w7e1', place: 'Detrás de la barra', icon: '☕', pin: [94, 48], bg: 'barra', board: W7_PIZARRA, cast: ['pablo', 'h'], es: '¡Hola desde el bar de Pablo! Hoy soy camarer{o|a}: llevo cafés y traigo platos.', en: 'Hello from Pablo\'s bar! Today I\'m a waiter: I take coffees and bring back plates.' },
    { id: 'soportales', ep: 'w7e2', place: 'Los soportales de la Plaza Mayor', icon: '🦑', pin: [32, 34], bg: 'plaza', board: 'Restaurante · Plaza Mayor', cast: ['maria', 'h'], es: 'La Plaza Mayor: un bocadillo de calamares en la terraza de María. ¡Riquísimo!', en: 'The Plaza Mayor: a squid sandwich on María\'s terrace. Delicious!' },
    { id: 'comidadomingo', ep: 'w7e4', place: 'La comida del domingo', icon: '🍽️', pin: [80, 46], bg: 'barra', board: W7_PIZARRA, cast: ['amparo', 'manolo', 'rocio', 'h'], es: 'La comida del domingo con la familia de Amparo. ¡Todos quieren pagar!', en: 'Sunday lunch with Amparo\'s family. Everyone wants to pay!' },
  ],
};
WORLD7.extras = W7_EXTRAS;
{ const t = WORLD7.texts, s = WORLD7.speech; WORLD7.texts = () => [...t.call(WORLD7), ...extrasTexts(W7_EXTRAS)]; WORLD7.speech = () => [...s.call(WORLD7), ...extrasSpeech(W7_EXTRAS)]; }
INLINE.boss7 = d => Escena(W7_EXTRAS.boss, d);
INLINE.diario7 = d => Diario.build(7, d);

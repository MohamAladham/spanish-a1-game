// ===== worlds/w4.js: World 4 · Un día normal (Unidad 4) — all Spanish lives here =====
// Monday (day 8): Ana's collar camera shows Zeta's Sunday, and Zeta does the same every day: up at 7, out at 7:30, Omar's
// bakery, the metro to Sol, the Plaza Mayor, home at 3, sleep, and at 10 p.m. a date with the black cat in the plaza de
// Lavapiés. Grammar: irregular present, reflexives, frequency, antes de / después de / mientras / durante, soler, times
// (de… a…, desde… hasta…), opening hours. Rules: A1 Spain Spanish, every line has `en`.
'use strict';

Object.assign(CHARS, {
  leo: { n: 'Leo', e: '👦🏽', v: 'alvaro_hi', c: '#2e86c1' },
  carla: { n: 'Carla', e: '👧🏽', v: 'ximena_hi', c: '#f1948a' },
});

// ---------------- Episode 1 · El vídeo (the flat, Monday 07:00) ----------------
// the collar video of Sunday morning (Secuencia kit)
const W4_VIDEO = {
  who: 'ana', face: '💻', bg: 'flat',
  intro: 'Este es el vídeo del domingo por la mañana. Escucha: ¿qué hace Zeta?', introEn: 'This is the video of Sunday morning. Listen: what does Zeta do?',
  hint: '👂 Escucha y toca las fotos en orden. (Listen and tap the pictures in order.)',
  again: 'No, esa no. Escucha otra vez.', againEn: 'No, not that one. Listen again.',
  cards: [
    { id: 'despierta', pic: '⏰', cap: '7:00', es: 'A las siete en punto, Zeta se despierta.', en: 'At seven o\'clock sharp, Zeta wakes up.' },
    { id: 'lava', pic: '🐾', cap: '7:05', es: 'Después, se lava la cara con la pata.', en: 'Then she washes her face with her paw.' },
    { id: 'desayuna', pic: '🐟', cap: '7:15', es: 'Desayuna pescado en la cocina.', en: 'She has fish for breakfast in the kitchen.' },
    { id: 'sale', pic: '🪟', cap: '7:30', es: 'A las siete y media, sale por la ventana.', en: 'At half past seven, she goes out of the window.' },
    { id: 'calcetin', pic: '🧦', cap: '7:35', es: 'En la terraza, coge un calcetín de la cuerda.', en: 'On the roof terrace, she takes a sock from the washing line.' },
    { id: 'panaderia', pic: '🥖', cap: '8:00', es: 'A las ocho, va a la panadería de Omar.', en: 'At eight, she goes to Omar\'s bakery.' },
  ],
  end: '¡Muy bien! Así es la mañana de Zeta. ¡Todos los días hace lo mismo!', endEn: 'Very good! That\'s Zeta\'s morning. She does the same thing every day!',
};
SCRIPTS.w4e1 = [
  { stage: ['flat', ['irene', 'h', 'z'], 'La cocina'] },
  { w: 'n', es: 'Es lunes. Son las siete de la mañana. ¡Riiing! Suena el despertador.', en: 'It\'s Monday. It\'s seven in the morning. Riiing! The alarm clock goes off.', pic: '⏰' },
  { w: 'h', es: 'Oigo el despertador... ¡Uf, qué pronto!', en: 'I can hear the alarm clock... Ugh, how early!' },
  { w: 'irene', es: '¡Buenos días, {name}! Yo me levanto todos los días a las siete.', en: 'Good morning, {name}! I get up at seven every day.' },
  { w: 'h', es: '¡Buenos días! ¿Parezco cansad{o|a}?', en: 'Good morning! Do I look tired?' },
  { w: 'irene', es: '¡Un poco! Ja, ja. ¿Te vistes rápido? ¡Son las siete y cuarto! Y hace frío: ¿te pones un jersey?', en: 'A bit! Ha ha. Will you get dressed quickly? It\'s quarter past seven! And it\'s cold: are you putting a jumper on?', pic: '🧶' },
  { w: 'irene', es: 'De lunes a viernes me levanto pronto, me ducho y desayuno. ¡A las ocho y media empiezo a trabajar!', en: 'From Monday to Friday I get up early, have a shower and have breakfast. At half past eight I start work!' },
  { w: 'irene', es: '¿Y tú? ¿A qué hora te levantas normalmente?', en: 'And you? What time do you usually get up?', ch: [
    { es: 'Me levanto a las siete y media.', en: 'I get up at half past seven.', tu: 1, r: [{ w: 'irene', es: '¡Muy bien! Yo, a las siete.', en: 'Very good! Me, at seven.' }] },
    { es: 'Normalmente me levanto a las ocho.', en: 'I usually get up at eight.', r: [{ w: 'irene', es: '¡Qué bien! Hoy no tienes prisa.', en: 'Great! You\'re not in a hurry today.' }] },
    { es: '¡Uf! Nunca me levanto antes de las nueve.', en: 'Ugh! I never get up before nine.', r: [{ w: 'irene', es: '¿Antes de las nueve? ¡Hoy sí! Hoy es lunes. Ja, ja.', en: 'Before nine? Today you do! Today is Monday. Ha ha.' }] },
  ] },
  { w: 'irene', es: 'Yo primero me ducho. Después me visto y me peino. ¿Tú te duchas por la mañana o por la noche?', en: 'First I have a shower. Then I get dressed and comb my hair. Do you have a shower in the morning or at night?', ch: [
    { es: 'Me ducho por la mañana, con agua fría.', en: 'I have a shower in the morning, with cold water.', r: [{ w: 'irene', es: '¿Con agua fría? ¡Uf! Mucha gente se ducha por la mañana, pero con agua caliente.', en: 'With cold water? Brr! Lots of people have a shower in the morning, but with hot water.' }] },
    { es: 'Me ducho por la noche, antes de acostarme.', en: 'I have a shower at night, before going to bed.', r: [{ w: 'irene', es: '¡Ah! Mucha gente se ducha por la noche. Yo, por la mañana: ¡así me despierto!', en: 'Ah! Lots of people have a shower at night. Me, in the morning: that\'s how I wake up!' }] },
  ] },
  { w: 'irene', es: 'Siempre enciendo la radio mientras me ducho. ¡Me encanta la música por la mañana!', en: 'I always turn the radio on while I have a shower. I love music in the morning!', pic: '📻' },
  { w: 'irene', es: 'Mi hermano va al trabajo en moto: siempre se levanta tarde. ¡Ja, ja!', en: 'My brother goes to work by motorbike: he always gets up late. Ha ha!', pic: '🏍️' },
  { w: 'n', es: 'Irene se ducha, se viste y se peina. ¡Muy rápido!', en: 'Irene has a shower, gets dressed and combs her hair. Very fast!', pic: '🚿👔💇' },
  { w: 'h', es: 'Yo me lavo los dientes, me visto y me pongo los zapatos.', en: 'I brush my teeth, get dressed and put my shoes on.', pic: '🪥👞' },
  { w: 'irene', es: 'En casa siempre me quito los zapatos. ¿Y haces la cama todos los días?', en: 'At home I always take my shoes off. And do you make your bed every day?', ch: [
    { es: 'Sí, hago la cama todos los días.', en: 'Yes, I make my bed every day.', r: [{ w: 'irene', es: '¡Muy bien! Yo hago la cama una vez al día, por la mañana, y ordeno la habitación los domingos.', en: 'Very good! I make my bed once a day, in the morning, and I tidy my room on Sundays.' }] },
    { es: 'A veces. ¡Casi nunca tengo tiempo!', en: 'Sometimes. I hardly ever have time!', r: [{ w: 'irene', es: '¡Ja, ja! Yo hago la cama una vez al día, por la mañana, y ordeno la habitación los domingos.', en: 'Ha ha! I make my bed once a day, in the morning, and I tidy my room on Sundays.' }] },
  ] },
  { w: 'irene', es: 'Los lunes suelo limpiar la casa. Y mientras desayuno, miro el móvil: los mensajes, las noticias... ¡y los vídeos de gatos!', en: 'On Mondays I usually clean the house. And while I have breakfast, I check my phone: messages, the news... and cat videos!', pic: '📱' },
  { w: 'irene', es: 'Mi café es muy fuerte. ¿Lo pruebas? Yo pongo la mesa y tú haces las tostadas, ¿vale?', en: 'My coffee is very strong. Will you try it? I\'ll set the table and you make the toast, OK?', pic: '🍽️☕' },
  { w: 'irene', es: '¿Qué desayunas?', en: 'What do you have for breakfast?', ch: [
    { es: 'Normalmente desayuno té y pan con aceite.', en: 'I usually have tea and bread with oil for breakfast.', tu: 1, r: [{ w: 'irene', es: '¡Qué rico! Yo casi siempre desayuno café con leche y una tostada.', en: 'Yummy! I almost always have a white coffee and toast for breakfast.' }] },
    { es: 'Desayuno café con leche y una tostada.', en: 'I have a white coffee and toast for breakfast.', r: [{ w: 'irene', es: '¡Como yo! Yo casi siempre desayuno café con leche y una tostada.', en: 'Like me! I almost always have a white coffee and toast for breakfast.' }] },
    { es: 'Nunca desayuno. Solo tomo un café.', en: 'I never have breakfast. I just have a coffee.', r: [{ w: 'irene', es: '¿Nunca? Yo casi siempre desayuno café con leche y una tostada. ¡Siempre tengo hambre!', en: 'Never? I almost always have a white coffee and toast for breakfast. I\'m always hungry!' }] },
  ] },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'irene', es: 'Y Zeta también desayuna. Le doy pescado todas las mañanas. ¡Come tres veces al día!', en: 'And Zeta has breakfast too. I give her fish every morning. She eats three times a day!', pic: '🐟' },
  { w: 'n', es: '¡Din, don! Alguien llama a la puerta.', en: 'Ding dong! Someone is at the door.' },
  { stage: ['flat', ['ana', 'irene', 'h', 'z'], 'La cocina'] },
  { w: 'ana', es: '¡Buenos días! Perdona, es muy pronto, pero traigo el vídeo del collar de Zeta. ¡Todo el domingo!', en: 'Good morning! Sorry, it\'s very early, but I\'ve brought the video from Zeta\'s collar. The whole of Sunday!', pic: '💻' },
  { w: 'irene', es: '¿Qué dices? ¿Un vídeo de Zeta? ¡Qué bien! ¿Quieres un café?', en: 'What are you saying? A video of Zeta? Great! Would you like a coffee?' },
  { w: 'ana', es: 'Sí, gracias. Siempre tomo café antes de empezar a trabajar.', en: 'Yes, thanks. I always have coffee before starting work.', pic: '☕' },
  { w: 'irene', es: '¿Cuánto café bebes al día?', en: 'How much coffee do you drink a day?' },
  { w: 'ana', es: 'Cuatro tazas. ¡Bebo demasiado café! Por eso a veces no duermo bien.', en: 'Four cups. I drink too much coffee! That\'s why sometimes I don\'t sleep well.' },
  { w: 'ana', es: 'Mira mi ordenador. Escucha y toca las fotos en orden: ¿qué hace Zeta un día normal?', en: 'Look at my computer. Listen and tap the pictures in order: what does Zeta do on a normal day?' },
  { run: 'video' },
  { stage: ['flat', ['ana', 'irene', 'h', 'z'], 'La cocina'] },
  { w: 'ana', es: '¿Un calcetín? ¿Por qué coge un calcetín?', en: 'A sock? Why is she taking a sock?', pic: '🧦', clue: 'w4c1' },
  { w: 'irene', es: '¡Es mi calcetín! Los domingos pongo la lavadora y tiendo la ropa en la terraza.', en: 'It\'s my sock! On Sundays I put the washing machine on and hang the washing out on the roof terrace.', pic: '🧺' },
  { w: 'irene', es: 'Siempre pierdo calcetines... ¡Y ahora ya sé por qué! Ja, ja.', en: 'I\'m always losing socks... And now I know why! Ha ha.' },
  { w: 'h', es: 'Primero el anuncio, después la bufanda... ¡y ahora un calcetín!', en: 'First the advert, then the scarf... and now a sock!' },
  { w: 'ana', es: 'Tu gata es muy inteligente. Hago fotos del vídeo y las subo a mi cuenta de Instagram: ¡es mi red social favorita!', en: 'Your cat is very clever. I take photos from the video and upload them to my Instagram account: it\'s my favourite social network!', pic: '📸📱' },
  { w: 'ana', es: 'Y todos los días hace lo mismo: se despierta a las siete y sale a las siete y media. ¡Es una gata muy puntual!', en: 'And she does the same every day: she wakes up at seven and goes out at half past seven. She\'s a very punctual cat!' },
  { stage: ['flat', ['amparo', 'ana', 'irene', 'h', 'z'], 'La cocina'] },
  { w: 'amparo', es: '¡Buenos días, {vecinos|vecinas}! ¡Ya estáis en la cocina!', en: 'Good morning, neighbours! You\'re (both) already in the kitchen!' },
  { w: 'amparo', es: '¿A qué hora os levantáis normalmente? ¿Y a qué hora os acostáis?', en: 'What time do you (all) usually get up? And what time do you go to bed?' },
  { w: 'irene', es: 'Yo me levanto a las siete y me acuesto a las once. ¡Necesito dormir ocho horas!', en: 'I get up at seven and go to bed at eleven. I need to sleep eight hours!' },
  { w: 'amparo', es: '¿Y tú, {name}? ¿Te acuestas tarde?', en: 'And you, {name}? Do you go to bed late?', ch: [
    { es: 'Sí. Nunca me acuesto antes de las doce.', en: 'Yes. I never go to bed before twelve.', tu: 1, r: [{ w: 'amparo', es: '¡Uf! Yo me acuesto a las diez y me levanto a las seis, como Toby.', en: 'Phew! I go to bed at ten and get up at six, like Toby.' }] },
    { es: 'No. Normalmente me acuesto a las once.', en: 'No. I usually go to bed at eleven.', r: [{ w: 'amparo', es: '¡Muy bien! Yo me acuesto a las diez y me levanto a las seis, como Toby.', en: 'Very good! I go to bed at ten and get up at six, like Toby.' }] },
  ] },
  { w: 'amparo', es: '¿Os ducháis por la mañana? Yo me ducho por la noche. Y Manolo se afeita y se ducha a las siete.', en: 'Do you (all) have a shower in the morning? I have one at night. And Manolo shaves and has a shower at seven.' },
  { w: 'amparo', es: 'Manolo siempre lee el periódico durante el desayuno. ¡Y no habla! Ja, ja.', en: 'Manolo always reads the newspaper during breakfast. And he doesn\'t talk! Ha ha.', pic: '📰' },
  { w: 'amparo', es: 'Y por la noche, Manolo saca la basura y pasea a Toby.', en: 'And at night, Manolo takes the rubbish out and walks Toby.', pic: '🗑️🐕' },
  { w: 'amparo', es: 'Mis nietos se duchan por la noche. Y Toby nunca se baña: ¡no le gusta el agua!', en: 'My grandchildren have a shower at night. And Toby never has a bath: he doesn\'t like water!', pic: '🐕💧' },
  { w: 'amparo', es: 'Toby es bajito y un poco gordito... ¡como Manolo, mi marido! Ja, ja.', en: 'Toby is shortish and a bit chubby... like Manolo, my husband! Ha ha.' },
  { w: 'amparo', es: '¿Y {vosotros|vosotras} soléis desayunar {juntos|juntas}?', en: 'And do you (two) usually have breakfast together?' },
  { w: 'irene', es: 'No, casi nunca. Solemos desayunar {solos|solas}: tenemos horarios diferentes.', en: 'No, hardly ever. We usually have breakfast on our own: we have different timetables.' },
  { w: 'amparo', es: '¡Pues Manolo y yo siempre desayunamos juntos!', en: 'Well, Manolo and I always have breakfast together!' },
  { w: 'amparo', es: '¿Y venís a mi casa a merendar esta tarde? ¡Martina viene a las cinco!', en: 'And are you (all) coming to my place for an afternoon snack this afternoon? Martina is coming at five!', pic: '🧁' },
  { w: 'irene', es: '¡Uy, no! Esta tarde limpio la casa. Hoy es lunes: ¡el día de las tareas!', en: 'Oh, no! This afternoon I\'m cleaning the house. Today is Monday: chores day!', pic: '🧹' },
  { w: 'amparo', es: '¡Qué trabajadora! Bueno, ¿y el sábado? ¿Podéis venir el sábado?', en: 'How hard-working! Well, and Saturday? Can you (both) come on Saturday?' },
  { w: 'irene', es: '¡Sí! El sábado podemos. Venimos a las cinco.', en: 'Yes! On Saturday we can. We\'ll come at five.' },
  { w: 'amparo', es: '¡Qué bien! Martina y Nico también vienen. Siempre piden tarta de chocolate.', en: 'Great! Martina and Nico are coming too. They always ask for chocolate cake.', pic: '🎂' },
  { w: 'amparo', es: '¡Uy, qué rápido os vestís! Yo soy muy lenta. Ja, ja.', en: 'Oh, you (both) get dressed so fast! I\'m very slow. Ha ha.' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { stage: ['flat', ['amparo', 'ana', 'irene', 'h'], 'La cocina'] },
  { w: 'n', es: 'Son las siete y media en punto. Zeta salta por la ventana de la cocina... ¡como todos los días!', en: 'It\'s half past seven on the dot. Zeta jumps out of the kitchen window... like every day!', pic: '🪟🐈' },
  { w: 'ana', es: '¡No pasa nada! La cámara sigue en su collar. En mi ordenador veo dónde está.', en: 'Don\'t worry! The camera is still on her collar. On my computer I can see where she is.', pic: '💻' },
  { w: 'ana', es: 'Ahora va a la panadería de Omar, como en el vídeo. Yo voy a trabajar, pero te sigo con el móvil.', en: 'Now she\'s going to Omar\'s bakery, like in the video. I\'m going to work, but I\'ll follow you on my phone.' },
  { w: 'irene', es: 'Y yo salgo de casa a las ocho y cuarto. Voy al colegio en bici. ¡Hasta luego!', en: 'And I leave home at quarter past eight. I go to school by bike. See you later!', pic: '🚲' },
  { w: 'n', es: 'A las ocho y cuarto, Irene se pone el casco de la bici y sale.', en: 'At quarter past eight, Irene puts on her bike helmet and leaves.', pic: '⛑️🚲' },
  { w: 'h', es: '¡Me voy! ¡Hasta luego!', en: 'I\'m off! See you later!' },
];

// ---------------- Episode 2 · Por la mañana (platform: Lavapiés → the metro → Sol) ----------------
SCRIPTS.w4omar = [
  { w: 'omar', es: '¡Hola, {name}! Trabajo de noche, de diez a ocho. Ahora vuelvo a casa y duermo.', en: 'Hi, {name}! I work nights, from ten to eight. Now I\'m going home to sleep.', pic: '🥖' },
  { w: 'omar', es: 'Duermo de día, de nueve a cuatro. ¡Y sueño con pan! Ja, ja.', en: 'I sleep during the day, from nine to four. And I dream about bread! Ha ha.', pic: '😴🍞' },
  { w: 'omar', es: '¿Zeta? Sí, viene todas las mañanas a las ocho. Le doy un poco de agua y se va.', en: 'Zeta? Yes, she comes every morning at eight. I give her a bit of water and off she goes.' },
];
SCRIPTS.w4fatou = [
  { w: 'fatou', es: '¡Buenos días, {name}! Termino de trabajar ahora. Trabajo de noche en el hospital, en urgencias.', en: 'Good morning, {name}! I\'m finishing work now. I work nights at the hospital, in A&E.', pic: '🏥' },
  { w: 'fatou', es: 'Urgencias está abierto las veinticuatro horas. ¡Siempre hay gente!', en: 'A&E is open twenty-four hours. There are always people!' },
  { w: 'fatou', es: 'Ahora vuelvo a casa en bici, desayuno y me acuesto. Duermo hasta las tres.', en: 'Now I\'m going home by bike, having breakfast and going to bed. I sleep until three.', pic: '🚲🛌' },
];
SCRIPTS.w4rosa = [
  { w: 'rosa', es: '¡Hola! Empiezo a trabajar a las ocho y termino a las tres. Camino veinte kilómetros al día.', en: 'Hi! I start work at eight and finish at three. I walk twenty kilometres a day.', pic: '📬' },
  { w: 'rosa', es: 'Siempre llevo zapatillas. ¡Y nunca me pongo zapatos de tacón! Ja, ja.', en: 'I always wear trainers. And I never put on high heels! Ha ha.', pic: '👟' },
];
SCRIPTS.w4raul = [
  { w: 'raul', es: '¡Ey, {name}! Monto en bici todos los días: ¡es mi trabajo!', en: 'Hey, {name}! I ride a bike every day: it\'s my job!', pic: '🚴' },
  { w: 'raul', es: 'Trabajo de ocho a dos. Después de comer, descanso un poco y por la tarde estudio.', en: 'I work from eight to two. After lunch, I rest a bit and in the afternoon I study.' },
];
SCRIPTS.w4ion = [
  { w: 'ion', es: '¡Hola! La peluquería abre a las diez. Antes de abrir, tomo un café aquí.', en: 'Hi! The hairdresser\'s opens at ten. Before opening, I have a coffee here.', pic: '💈☕' },
  { w: 'ion', es: '¿Con qué frecuencia te cortas el pelo? Yo me corto el pelo una vez al mes.', en: 'How often do you get your hair cut? I get my hair cut once a month.', pic: '✂️', ch: [
    { es: 'Me corto el pelo cada dos meses.', en: 'I get my hair cut every two months.', r: [{ w: 'ion', es: '¡Ven a mi peluquería! Abro de diez a ocho.', en: 'Come to my salon! I\'m open from ten to eight.' }] },
    { es: 'Casi nunca. ¡Me gusta el pelo largo!', en: 'Hardly ever. I like long hair!', r: [{ w: 'ion', es: '¡Ja, ja! Vale. Pero si un día quieres, abro de diez a ocho.', en: 'Ha ha! OK. But if you want to one day, I\'m open from ten to eight.' }] },
  ] },
];
SCRIPTS.w4paco = [
  { w: 'paco', es: '¡Hola! Conduzco el taxi de siete a tres. Después de comer, duermo la siesta.', en: 'Hi! I drive the taxi from seven to three. After lunch, I have a nap.', pic: '🚕😴' },
  { w: 'paco', es: '¿El metro? Yo nunca cojo el metro. ¡Prefiero mi taxi!', en: 'The metro? I never take the metro. I prefer my taxi!' },
];
SCRIPTS.w4ana = [
  { w: 'ana', es: '¡{name}! ¡Aquí! Trabajo aquí al lado, en un estudio de fotos.', en: '{name}! Over here! I work just round the corner, in a photo studio.', pic: '📷' },
  { w: 'ana', es: 'Mira mi ordenador: ¡Zeta coge el metro! Todos los días va de Lavapiés a Sol, sola.', en: 'Look at my computer: Zeta takes the metro! Every day she goes from Lavapiés to Sol, on her own.', pic: '💻🚇' },
  { w: 'ana', es: '¿Un gato en el metro? ¡Nunca veo gatos en el metro! Pero el vídeo no miente.', en: 'A cat on the metro? I never see cats on the metro! But the video doesn\'t lie.' },
  { w: 'ana', es: 'A las diez va a la Plaza Mayor. Siempre está allí desde las diez hasta las dos.', en: 'At ten she goes to the Plaza Mayor. She\'s always there from ten until two.' },
  { w: 'ana', es: 'Mira el mapa del metro: Sol está en el centro de Madrid. Y la Plaza Mayor no está lejos de aquí.', en: 'Look at the metro map: Sol is in the centre of Madrid. And the Plaza Mayor isn\'t far from here.', pic: '🗺️' },
  { w: 'h', es: '¡Uf! En el metro casi me caigo: ¡hay mucha gente!', en: 'Phew! I nearly fell over on the metro: there are so many people!' },
  { w: 'h', es: '¿Puedo dejar mi mochila en tu estudio?', en: 'Can I leave my backpack in your studio?', pic: '🎒' },
  { w: 'ana', es: '¡Claro que puedes! Yo no puedo ir contigo: empiezo a trabajar a las nueve y media. ¡Y a las once almuerzo un bocadillo!', en: 'Of course you can! I can\'t go with you: I start work at half past nine. And at eleven I have a sandwich as a mid-morning snack!' },
  { w: 'ana', es: '¿Conoces la Plaza Mayor?', en: 'Do you know the Plaza Mayor?', ch: [
    { es: 'No, no conozco la Plaza Mayor.', en: 'No, I don\'t know the Plaza Mayor.', r: [{ w: 'ana', es: '¡Es muy bonita! Está muy cerca, a cinco minutos a pie.', en: 'It\'s very beautiful! It\'s very close, five minutes on foot.' }] },
    { es: 'Sí, conozco la plaza. ¡Es muy bonita!', en: 'Yes, I know the square. It\'s very beautiful!', r: [{ w: 'ana', es: '¡Sí! Está muy cerca, a cinco minutos a pie.', en: 'Yes! It\'s very close, five minutes on foot.' }] },
  ] },
  { w: 'ana', es: 'Allí hacen un programa de televisión: «Un día normal en Madrid». ¡Corre!', en: 'They\'re making a TV programme there: "A normal day in Madrid". Run!', pic: '🎥' },
];
LEVELS.w4manana = {
  title: 'Por la mañana', time: 'day', width: 182, exit: 174, exitLabel: '🐻 Sol', exitNeeds: 'w4ana',
  exitMsg: '¿Y Zeta? Habla con Ana, en Sol.',
  intro: [{ w: 'n', es: 'Lavapiés, por la mañana. Son las ocho. La gente sale de casa: unos van a trabajar y otros van al colegio.', en: 'Lavapiés, in the morning. It\'s eight o\'clock. People leave home: some go to work and others go to school.' },
    { w: 'n', es: 'En el metro, mucha gente mira el móvil, lee el periódico o duerme un poco.', en: 'On the metro, lots of people check their phones, read the newspaper or sleep a bit.' },
    { w: 'n', es: 'En el vídeo, a las ocho Zeta va a la panadería. Después... ¿coge el metro? ¡Sigue a Zeta! Y cuidado con las palomas: a veces te caes.', en: 'In the video, at eight Zeta goes to the bakery. Then... does she take the metro? Follow Zeta! And watch out for the pigeons: sometimes you fall over.' }],
  signs: [[4, '☀️ Lunes · 8:00'], [18, '🥖 Panadería: todos los días, de 6 a 14 h'], [30, '🕗 Son las ocho y cinco.'], [42, '☕ Cafetería: de 7 a 22 h'], [52, '🕗 Son las ocho y veinte.'],
    [62, '🕣 Son las ocho y veinticinco.'], [74, '🚇 Línea 3 · Dirección: Moncloa'], [86, '🚇 El metro abre a las 6.'], [98, '🎫 El billete cuesta 1,50 €.'], [108, '🚭 Prohibido fumar'],
    [118, '🕣 Son las nueve menos veinticinco.'], [130, '🕘 Son las nueve menos cinco.'], [140, '🚲 Aquí puedes montar en bici.'], [150, '📬 Correos: de 9 a 21 h'],
    [160, '🕘 ¿Qué hora es? Son las nueve y diez.'], [172, '🐻 Puerta del Sol ➜']],
buildings: [[10, 7, 6, 'PANADERÍA', '#f9e79f'], [40, 8, 6, 'CAFETERÍA', '#f0d9b5'], [64, 10, 7, 'METRO', '#d6eaf8'], [100, 10, 7, 'METRO SOL', '#d6eaf8'],
    [132, 8, 7, 'CORREOS', '#fdebd0'], [156, 10, 7, 'PUERTA DEL SOL', '#fae5d3']],
  npcs: [[14, 'omar', 'w4omar'], [26, 'fatou', 'w4fatou'], [38, 'vecino', 'w4amb0'], [52, 'rosa', 'w4rosa'], [66, 'raul', 'w4raul'], [80, 'vecina', 'w4amb1'],
    [94, 'ion', 'w4ion'], [112, 'paseante', 'w4amb2'], [126, 'paco', 'w4paco'], [144, 'paseante2', 'w4amb3'], [166, 'ana', 'w4ana']],
  q: [[18, 10, 'leer el periódico'], [19, 10, 'coin'], [44, 10, 'mirar el móvil'], [45, 10, 'coin'], [70, 9, 'el horario'], [71, 9, 'coin'],
    [104, 10, 'tomar café'], [105, 10, 'coin'], [140, 10, 'salir (de casa)'], [141, 10, 'coin']],
  plats: [[86, 11, 3, 'p'], [90, 8, 3, 'p'], [94, 5, 8, 'p'], [146, 11, 4, 'p']],
  steps: [[162, 3]],
  stickers: [[6, 12, 'coger el metro'], [30, 12, 'empezar a trabajar'], [58, 12, 'montar en bicicleta'], [95, 3, 'pronto'], [98, 3, 'tarde'], [118, 12, 'todos los días'], [152, 12, 'el centro de salud']],
  coins: [[32, 12, 3], [96, 4, 3], [114, 11, 3], [158, 12, 3]],
  gaps: [[24, 2], [78, 2], [116, 3], [148, 2]],
  enemies: [30, 62, 90, 124, 160],
  zeta: [34, 110, 168],
};

// ---------------- Episode 3 · La encuesta (the Plaza Mayor, 12:00) ----------------
// ¿Quién lo dice? (Escena kit): one person or a group, and what they do
const W4_KID = o => Object.assign({ g: 'm', age: 'kid', hair: '#2b1d14', skin: SKIN[1], top: { t: 'camiseta', c: '#2e86c1' }, bottom: { t: 'pantalones', c: '#26324d' }, shoes: '#fff' }, o);
const W4_MAN = o => Object.assign({ g: 'm', h: 'tall', hair: '#4a3020', skin: SKIN[0], top: { t: 'camisa', c: '#fdfefe' }, bottom: { t: 'pantalones', c: '#2c3e50' } }, o);
const W4_WOM = o => Object.assign({ g: 'f', len: 'long', hair: '#8b5a2b', skin: SKIN[1], top: { t: 'jersey', c: '#c0392b' }, bottom: { t: 'falda', c: '#2c3e50' } }, o);
const W4_K2 = W4_KID({ g: 'f', len: 'long', hair: '#e8c66a', skin: SKIN[0], top: { t: 'camiseta', c: '#f1c40f' } });
const W4_M2 = W4_MAN({ hair: '#111', skin: SKIN[2], top: { t: 'jersey', c: '#27ae60' } });
const W4_W2 = W4_WOM({ hair: '#2b1d14', skin: SKIN[2], len: 'short', top: { t: 'camiseta', c: '#8e44ad' }, bottom: { t: 'pantalones', c: '#26324d' } });
// four cards: one person or a group, doing A or B (`ok` = the right one)
const w4q = (one, many, a, b, ok) => [
  { id: 'unoA', p: one, pic: a, x: 14, y: 52 }, { id: 'grupoA', ps: many, pic: a, x: 38, y: 52 },
  { id: 'unoB', p: one, pic: b, x: 62, y: 52 }, { id: 'grupoB', ps: many, pic: b, x: 86, y: 52 }].map(t => Object.assign(t, { ok: t.id === ok }));
const W4_QUIEN = {
  who: 'jorge', bg: 'plaza', scene: 'plaza', face: '🎤',
  intro: 'Escucha a la gente de la plaza. ¿Quién lo dice: una persona o un grupo?', introEn: 'Listen to the people in the square. Who says it: one person or a group?',
  wrong: 'No, no es eso. Escucha otra vez.', wrongEn: 'No, that\'s not it. Listen again.',
  rounds: [
    { say: '«Yo juego al fútbol los sábados».', en: '"I play football on Saturdays."', yes: '¡Sí! Él juega al fútbol los sábados.', yesEn: 'Yes! He plays football on Saturdays.',
      things: w4q(W4_KID(), [W4_KID(), W4_K2], '⚽', '🏊', 'unoA') },
    { say: '«Nosotros jugamos al fútbol los domingos».', en: '"We play football on Sundays."', yes: '¡Eso es! Ellos juegan al fútbol los domingos.', yesEn: 'That\'s it! They play football on Sundays.',
      things: w4q(W4_KID(), [W4_KID(), W4_K2], '🏊', '⚽', 'grupoB') },
    { say: '«Yo me ducho por la noche, antes de acostarme».', en: '"I have a shower at night, before going to bed."', yes: '¡Muy bien! Él se ducha por la noche.', yesEn: 'Very good! He has a shower at night.',
      things: w4q(W4_MAN(), [W4_MAN(), W4_M2], '🚿🌙', '🚿☀️', 'unoA') },
    { say: '«Nosotras nos vestimos muy rápido por la mañana».', en: '"We get dressed very quickly in the morning."', yes: '¡Sí! Ellas se visten muy rápido por la mañana.', yesEn: 'Yes! They get dressed very quickly in the morning.',
      things: w4q(W4_WOM(), [W4_WOM(), W4_W2], '👗🌙', '👗☀️', 'grupoB') },
    { say: '«Yo vengo al centro en bici todos los días».', en: '"I come into the centre by bike every day."', yes: '¡Eso es! Ella viene en bici.', yesEn: 'That\'s it! She comes by bike.',
      things: w4q(W4_WOM(), [W4_WOM(), W4_W2], '🚲', '🚇', 'unoA') },
    { say: '«Nosotros pedimos un café y un bocadillo».', en: '"We order a coffee and a sandwich."', yes: '¡Muy bien! Ellos piden un café y un bocadillo.', yesEn: 'Very good! They order a coffee and a sandwich.',
      things: w4q(W4_MAN(), [W4_MAN(), W4_M2], '🍦', '☕🥪', 'grupoB') },
  ],
  end: '¡Perfecto! Escuchas muy bien.', endEn: 'Perfect! You listen really well.',
};
SCRIPTS.w4e3 = [
  { stage: ['plaza', ['jorge', 'h'], 'PLAZA MAYOR'] },
  { w: 'n', es: 'La Plaza Mayor. Son las doce. Hay mucha gente: turistas, familias, trabajadores...', en: 'The Plaza Mayor. It\'s twelve o\'clock. There are lots of people: tourists, families, workers...' },
  { w: 'jorge', es: '¡Hola! Soy Jorge, de la tele: me dedico a las noticias. ¿Me recuerdas? El programa comienza a las doce y media.', en: 'Hi! I\'m Jorge, from TV: I do the news. Do you remember me? The programme starts at half past twelve.', pic: '📺' },
  { w: 'jorge', es: 'Hoy preguntamos a la gente: ¿a qué hora te levantas? ¿Qué haces por la tarde? ¿Y los fines de semana?', en: 'Today we\'re asking people: what time do you get up? What do you do in the afternoon? And at weekends?' },
  { w: 'jorge', es: 'Mira: en el centro de la plaza hay una estatua de un rey a caballo. Enfrente de la estatua, a la izquierda, hay un bar muy antiguo.', en: 'Look: in the centre of the square there\'s a statue of a king on horseback. Opposite the statue, on the left, there\'s a very old bar.', pic: '🐎👑' },
  { w: 'n', es: 'Las palomas vuelan por la plaza. Jorge lleva una camisa azul, una corbata roja y un cinturón marrón: ¡es para la tele!', en: 'Pigeons fly around the square. Jorge is wearing a blue shirt, a red tie and a brown belt: it\'s for TV!', pic: '🕊️👔' },
  { w: 'jorge', es: '¿Qué hora es? ¡Uy, son las doce y cinco! Perdona, ¿tienes un minuto?', en: 'What time is it? Oops, it\'s five past twelve! Excuse me, have you got a minute?' },
  { w: 'jorge', es: '¿Me ayudas? Tú escuchas y yo pregunto.', en: 'Will you help me? You listen and I ask.', ch: [
    { es: '¡Vale! Me encanta la tele.', en: 'OK! I love TV.', r: [{ w: 'jorge', es: '¡Perfecto! Empezamos.', en: 'Perfect! Let\'s start.' }] },
  ] },
  { stage: ['plaza', ['jorge', 'pareja', 'h'], 'PLAZA MAYOR'] },
  { w: 'jorge', es: 'Buenos días. ¿Cómo os llamáis? ¿De dónde sois?', en: 'Good morning. What are your names? Where are you (both) from?' },
  { w: 'pareja', es: 'Somos Tom y Kate. Somos canadienses. ¡Hola otra vez, {name}!', en: 'We\'re Tom and Kate. We\'re Canadian. Hi again, {name}!' },
  { w: 'jorge', es: '¿A qué hora os levantáis? ¿Y qué desayunáis?', en: 'What time do you (both) get up? And what do you have for breakfast?' },
  { w: 'pareja', es: 'Nos levantamos a las siete y nos duchamos. Desayunamos café y tostadas.', en: 'We get up at seven and have a shower. We have coffee and toast for breakfast.', pic: '☕🍞' },
  { w: 'jorge', es: '¿Y cómo vais al trabajo?', en: 'And how do you (both) get to work?' },
  { w: 'pareja', es: 'Vamos en metro. Cogemos el metro todos los días a las ocho.', en: 'We go by metro. We take the metro every day at eight.', pic: '🚇' },
  { w: 'jorge', es: '¿Dónde vivís? ¿Y habláis español en casa?', en: 'Where do you (both) live? And do you speak Spanish at home?' },
  { w: 'pareja', es: 'Vivimos en un piso pequeño en el centro. En casa hablamos inglés, pero en el trabajo hablamos español.', en: 'We live in a small flat in the centre. At home we speak English, but at work we speak Spanish.' },
  { w: 'jorge', es: '¿Tenéis hijos?', en: 'Have you (both) got children?' },
  { w: 'pareja', es: 'No, no tenemos hijos. ¡Tenemos dos gatos! Y nuestros vecinos tienen un perro.', en: 'No, we haven\'t got children. We\'ve got two cats! And our neighbours have a dog.', pic: '🐈🐈' },
  { w: 'jorge', es: '¿Os gusta Madrid? ¿Qué preferís: Madrid o Toronto?', en: 'Do you (both) like Madrid? Which do you prefer: Madrid or Toronto?' },
  { w: 'pareja', es: '¡Nos encanta Madrid! Queremos ir a Toronto en verano, pero preferimos vivir aquí: hay mucho sol.', en: 'We love Madrid! We want to go to Toronto in summer, but we prefer living here: there\'s lots of sun.', pic: '☀️' },
  { w: 'jorge', es: '¿Y estáis contentos? ¿Queréis vivir aquí siempre?', en: 'And are you (both) happy? Do you want to live here forever?' },
  { w: 'pareja', es: '¡Sí! Estamos muy contentos. Y comemos muy bien: ¡nos gusta mucho la tortilla!', en: 'Yes! We\'re very happy. And we eat really well: we really like tortilla!', pic: '🍳' },
  { w: 'jorge', es: '¿Y qué coméis los domingos? ¿A qué hora soléis comer?', en: 'And what do you (both) eat on Sundays? What time do you usually have lunch?' },
  { w: 'pareja', es: 'Solemos comer a las tres, como los españoles. Y los domingos siempre pedimos churros con chocolate. ¡Nos encantan!', en: 'We usually have lunch at three, like Spanish people. And on Sundays we always order churros with chocolate. We love them!', pic: '🥨🍫' },
  { w: 'jorge', es: '¿Y pedís los churros aquí? ¿Venís mucho a la plaza?', en: 'And do you (both) order the churros here? Do you come to the square a lot?' },
  { w: 'pareja', es: '¡Sí! Venimos todos los domingos.', en: 'Yes! We come every Sunday.' },
  { w: 'jorge', es: '¿Y qué decís de Madrid?', en: 'And what do you (both) say about Madrid?' },
  { w: 'pareja', es: 'Decimos que es una ciudad muy alegre.', en: 'We say it\'s a very cheerful city.' },
  { w: 'jorge', es: '¿Os ponéis ropa especial para trabajar?', en: 'Do you (both) put on special clothes for work?' },
  { w: 'pareja', es: 'Tom se pone un uniforme blanco: es enfermero. Kate se viste como quiere: es periodista.', en: 'Tom puts on a white uniform: he\'s a nurse. Kate dresses how she likes: she\'s a journalist.', pic: '🥼📰' },
  { w: 'jorge', es: '¿Y os vestís igual los domingos?', en: 'And do you (both) dress the same on Sundays?' },
  { w: 'pareja', es: '¡No! Los domingos nos vestimos con ropa cómoda: nos ponemos unos vaqueros y unas zapatillas.', en: 'No! On Sundays we wear comfy clothes: we put on jeans and trainers.', pic: '👖👟' },
  { w: 'jorge', es: '¿Y qué hacéis los fines de semana?', en: 'And what do you (both) do at weekends?' },
  { w: 'pareja', es: 'En nuestro tiempo libre descansamos. Los fines de semana dormimos hasta las diez y por la tarde quedamos con amigos.', en: 'In our free time we rest. At weekends we sleep until ten and in the afternoon we meet up with friends.', pic: '😴🧑‍🤝‍🧑' },
  { w: 'pareja', es: 'Nos gusta navegar por internet, aprender idiomas y conocer gente. ¡Y estudiamos español tres días a la semana!', en: 'We like surfing the internet, learning languages and meeting people. And we study Spanish three days a week!' },
  { w: 'pareja', es: 'Los domingos vamos de excursión al campo o a la sierra. Y los sábados Kate va de compras.', en: 'On Sundays we go on trips to the countryside or the mountains. And on Saturdays Kate goes shopping.', pic: '🌾⛰️🛍️' },
  { stage: ['plaza', ['jorge', 'ruben', 'leo', 'carla', 'h'], 'PLAZA MAYOR'] },
  { w: 'ruben', es: '¡Hola! Hoy los niños no tienen colegio: es fiesta en su colegio. ¡Qué suerte!', en: 'Hi! The kids haven\'t got school today: it\'s a holiday at their school. Lucky them!' },
  { w: 'jorge', es: 'Hola, chicos. ¿Cómo te llamas?', en: 'Hi, kids. What\'s your name?' },
  { w: 'leo', es: 'Me llamo Leo. ¿Y tú?', en: 'My name is Leo. And you?' },
  { w: 'jorge', es: 'Yo me llamo Jorge. ¡Encantado! Y vosotros, ¿a qué jugáis?', en: 'My name is Jorge. Nice to meet you! And you two, what do you play?' },
  { w: 'leo', es: '¡Yo juego al fútbol! Juego los martes y los jueves, después de clase.', en: 'I play football! I play on Tuesdays and Thursdays, after school.', pic: '⚽' },
  { w: 'carla', es: 'Yo no juego al fútbol: yo nado. Los sábados nos bañamos en la piscina con papá.', en: 'I don\'t play football: I swim. On Saturdays we go swimming in the pool with Dad.', pic: '🏊' },
  { w: 'ruben', es: 'Y los domingos jugamos todos juntos en el parque. Mi mujer también juega.', en: 'And on Sundays we all play together in the park. My wife plays too.' },
  { w: 'jorge', es: '¿Y vuestro padre juega bien?', en: 'And does your dad play well?' },
  { w: 'leo', es: '¡No! Papá juega muy mal. ¡Pero siempre se ríe!', en: 'No! Dad plays really badly. But he always laughs!' },
  { w: 'ruben', es: 'Es verdad: siempre pierdo. Ja, ja.', en: 'It\'s true: I always lose. Ha ha.' },
  { w: 'jorge', es: '¿Y tú, Carla? ¿Juegas al fútbol con tu hermano?', en: 'And you, Carla? Do you play football with your brother?' },
  { w: 'carla', es: '¡No! No me gusta mucho el fútbol. A Leo le encanta, pero a mí no.', en: 'No! I don\'t like football much. Leo loves it, but I don\'t.' },
  { w: 'leo', es: 'Yo soy moreno y Carla es castaña. Ella tiene el pelo liso y yo, rizado. Mi hermana es muy simpática y un poco habladora. ¡Y prefiere nadar! Siempre lleva la pelota en la mano... ¡para jugar en el agua!', en: 'I\'ve got dark hair and Carla has brown hair. Hers is straight and mine is curly. My sister is very nice and a bit chatty. And she prefers swimming! She always carries the ball in her hand... to play in the water!', pic: '⚽✋' },
  { w: 'leo', es: 'Me gusta mucho jugar al fútbol.', en: 'I really like playing football.' },
  { w: 'ruben', es: '¡A mí también!', en: 'Me too!' },
  { w: 'carla', es: 'Y no me gusta madrugar.', en: 'And I don\'t like getting up early.' },
  { w: 'leo', es: '¡A mí tampoco!', en: 'Me neither!' },
  { w: 'ruben', es: 'A mí sí. ¡Me encanta madrugar! Ja, ja.', en: 'I do. I love getting up early! Ha ha.' },
  { w: 'ruben', es: 'A mis hijos les gusta mucho la piscina. Leo y sus amigos juegan en el agua toda la mañana.', en: 'My children really like the pool. Leo and his friends play in the water all morning.', pic: '🩱🏊' },
  { w: 'jorge', es: '¿Y qué os ponéis para la piscina? ¿Os ducháis después?', en: 'And what do you (two) put on for the pool? Do you have a shower afterwards?' },
  { w: 'carla', es: 'Nos ponemos el bañador y el gorro. Después, nos duchamos y nos vestimos muy rápido.', en: 'We put on our swimsuits and caps. Afterwards, we have a shower and get dressed really fast.' },
  { w: 'ruben', es: 'Sí: se duchan, se visten y... ¡a comer! Siempre se bañan los sábados.', en: 'Yes: they have a shower, get dressed and... time for lunch! They always go swimming on Saturdays.' },
  { w: 'leo', es: '¿Y tú, {name}? ¿Juegas al fútbol con nosotros el domingo?', en: 'And you, {name}? Will you play football with us on Sunday?', ch: [
    { es: '¡Sí! Juego con vosotros.', en: 'Yes! I\'ll play with you.', r: [{ w: 'leo', es: '¡Bien! ¡Juegas en mi equipo!', en: 'Yay! You\'re playing on my team!' }] },
    { es: 'No, no juego al fútbol. ¡Juego muy mal!', en: 'No, I don\'t play football. I play really badly!', r: [{ w: 'leo', es: '¡Como papá! Pero no importa: ¡juegas en mi equipo!', en: 'Like Dad! But it doesn\'t matter: you\'re playing on my team!' }] },
  ] },
  { w: 'jorge', es: '¿Y os vestís solos por la mañana? ¿Vais al colegio a pie?', en: 'And do you (two) get dressed on your own in the morning? Do you go to school on foot?' },
  { w: 'carla', es: '¡Sí! Nos vestimos solos y nos lavamos los dientes. Y vamos al colegio a pie con papá.', en: 'Yes! We get dressed on our own and brush our teeth. And we go to school on foot with Dad.' },
  { w: 'leo', es: 'Para el fútbol nos ponemos la camiseta del equipo. Y los domingos montamos en bicicleta en el Retiro.', en: 'For football we put on the team shirt. And on Sundays we ride our bikes in the Retiro.', pic: '🚲' },
  { w: 'jorge', es: '¿Y jugáis aquí, en la plaza?', en: 'And do you (two) play here, in the square?' },
  { w: 'leo', es: 'No, aquí no jugamos: ¡hay demasiados turistas! En el colegio, unos niños juegan al fútbol y otros juegan al baloncesto.', en: 'No, we don\'t play here: there are too many tourists! At school, some kids play football and others play basketball.', pic: '⚽🏀' },
  { w: 'jorge', es: '¿Y en el colegio jugáis en el recreo?', en: 'And at school do you (two) play at break time?' },
  { w: 'carla', es: '¡Sí! Todos los días. Y después de clase pedimos la merienda a papá.', en: 'Yes! Every day. And after school we ask Dad for our snack.' },
  { w: 'jorge', es: '¿Os encanta el chocolate, verdad?', en: 'You (two) love chocolate, don\'t you?' },
  { w: 'carla', es: '¡Sí! ¡Nos encanta!', en: 'Yes! We love it!' },
  { w: 'jorge', es: '¿Y qué pedís para merendar?', en: 'And what do you (two) ask for as an afternoon snack?', pic: '🧁' },
  { w: 'carla', es: '¡Yo siempre pido un bocadillo de chocolate!', en: 'I always ask for a chocolate sandwich!', pic: '🥪🍫' },
  { w: 'leo', es: 'Y yo pido un zumo de naranja. Pero mamá dice: «¡Fruta, fruta!».', en: 'And I ask for an orange juice. But Mum says: "Fruit, fruit!".', pic: '🍊' },
  { w: 'ruben', es: 'Los niños siempre piden mucho, ¿eh? Ja, ja.', en: 'Kids always ask for a lot, eh? Ha ha.' },
  { stage: ['plaza', ['jorge', 'karim', 'h'], 'PLAZA MAYOR'] },
  { w: 'jorge', es: '¿Y tú? ¿A qué te dedicas?', en: 'And you? What do you do?' },
  { w: 'karim', es: '¡Hola, {name}! Soy informático. Trabajo desde casa, con el ordenador.', en: 'Hi, {name}! I\'m in IT. I work from home, on the computer.', pic: '💻' },
  { w: 'karim', es: 'Soy palestino, de Gaza. Tengo pareja y dos hijos. Vivimos en Tetuán, un barrio del norte de Madrid.', en: 'I\'m Palestinian, from Gaza. I have a partner and two sons. We live in Tetuán, a neighbourhood in the north of Madrid.' },
  { w: 'karim', es: 'Mis hijos hablan árabe, inglés y un poco de español. ¡Hablan muy bien!', en: 'My sons speak Arabic, English and a bit of Spanish. They speak really well!' },
  { w: 'karim', es: 'Empiezo a trabajar a las ocho y termino a las cuatro.', en: 'I start work at eight and finish at four.' },
  { w: 'karim', es: 'Después de trabajar, juego con mis hijos. ¡Les encanta el fútbol!', en: 'After work, I play with my sons. They love football!', pic: '⚽' },
  { w: 'karim', es: 'Mis hijos se levantan a las siete y media y se visten solos. Son bastante tranquilos y muy responsables.', en: 'My sons get up at half past seven and get dressed on their own. They\'re quite calm and very responsible.' },
  { w: 'karim', es: 'Yo me afeito y me ducho antes de trabajar. Mis hijos se ponen el uniforme del colegio. No conduzco: voy al colegio a pie con ellos.', en: 'I shave and have a shower before work. My sons put on their school uniforms. I don\'t drive: I walk to school with them.' },
  { w: 'jorge', es: '¿Y tus hijos vienen hoy?', en: 'And are your sons coming today?' },
  { w: 'karim', es: 'No, hoy no vienen: están en el colegio. Pero siempre dicen: «¡Papá, queremos salir en la tele!». ¡Mis hijos quieren ser famosos!', en: 'No, they\'re not coming today: they\'re at school. But they always say: "Dad, we want to be on TV!". My sons want to be famous!' },
  { w: 'jorge', es: '¿Y dónde viven tus padres?', en: 'And where do your parents live?' },
  { w: 'karim', es: 'Mis padres viven en Gaza. Hablo con ellos todos los días por el móvil. Mis hijos tienen muchos tíos y primos allí.', en: 'My parents live in Gaza. I talk to them every day on my phone. My sons have lots of uncles, aunts and cousins there.' },
  { stage: ['plaza', ['jorge', 'dolores', 'h'], 'PLAZA MAYOR'] },
  { w: 'jorge', es: 'Buenos días, señora. ¿Cómo se llama usted?', en: 'Good morning, madam. What\'s your name? (formal)' },
  { w: 'dolores', es: 'Me llamo Dolores. ¡Ah, {name}! ¿Me recuerdas? Del Retiro. ¡Hola otra vez! Tú eres de Lavapiés, ¿verdad?', en: 'My name is Dolores. Ah, {name}! Do you remember me? From the Retiro. Hello again! You\'re from Lavapiés, aren\'t you?' },
  { w: 'jorge', es: '¿De dónde es usted? ¿Y a qué se dedica?', en: 'Where are you from? And what do you do? (formal)' },
  { w: 'dolores', es: 'Soy de Madrid. Soy abuela: mi hija y mis nietos vienen a comer los domingos. No trabajo: estoy jubilada. Tengo ochenta años, tengo el pelo blanco y llevo gafas.', en: 'I\'m from Madrid. I\'m a grandmother: my daughter and grandchildren come for lunch on Sundays. I don\'t work: I\'m retired. I\'m eighty, I have white hair and I wear glasses.', pic: '👵👓' },
  { w: 'jorge', es: '¿Y cómo es un día normal para usted?', en: 'And what\'s a normal day like for you? (formal)' },
  { w: 'dolores', es: 'Me levanto pronto, a las siete. Después de desayunar, riego las plantas del balcón y paseo por el Retiro.', en: 'I get up early, at seven. After breakfast, I water the plants on the balcony and go for a walk in the Retiro.', pic: '🪴🌳' },
  { w: 'dolores', es: 'Casi nunca me acuesto tarde. Y no conduzco: ¡voy en autobús a todas partes!', en: 'I hardly ever go to bed late. And I don\'t drive: I go everywhere by bus!', pic: '🚌' },
  { w: 'dolores', es: 'Te cuento una cosa: los martes juego a las cartas con mis amigas. ¡Y casi siempre gano!', en: 'Let me tell you something: on Tuesdays I play cards with my friends. And I almost always win!', pic: '🃏' },
  { w: 'n', es: 'Jorge se ríe. Todos se ríen.', en: 'Jorge laughs. Everyone laughs.' },
  { w: 'jorge', es: '¿Y viene usted a menudo a la Plaza Mayor?', en: 'And do you come to the Plaza Mayor often? (formal)' },
  { w: 'dolores', es: 'Sí, a menudo. Vengo dos veces a la semana, a las diez: hay poca gente. Siempre pido un chocolate con churros.', en: 'Yes, often. I come twice a week, at ten: there are few people. I always order hot chocolate with churros.', pic: '🍫🥨' },
  { w: 'dolores', es: 'Te recomiendo el chocolate. Los turistas comen bocadillos de calamares y se ponen gafas de sol... ¡y yo, chocolate!', en: 'I recommend the hot chocolate. Tourists eat squid sandwiches and put on their sunglasses... and me, hot chocolate!' },
  { w: 'jorge', es: 'Y ustedes, los madrileños, ¿suelen cenar tarde?', en: 'And you madrileños, do you usually have dinner late? (formal, all of you)' },
  { w: 'dolores', es: '¡Sí! Solemos cenar a las diez. Y los jóvenes prefieren cenar muy tarde, a las once.', en: 'Yes! We usually have dinner at ten. And young people prefer to have dinner very late, at eleven.' },
  { stage: ['plaza', ['jorge', 'chiara', 'h'], 'PLAZA MAYOR'] },
  { w: 'chiara', es: '¡Ciao! Soy Chiara, auxiliar de vuelo. Vuelo a Roma tres veces a la semana.', en: 'Ciao! I\'m Chiara, a flight attendant. I fly to Rome three times a week.', pic: '✈️' },
  { w: 'chiara', es: 'Soy italiana, de Roma. Soy muy optimista: ¡siempre estoy contenta! Me gusta mucho viajar.', en: 'I\'m Italian, from Rome. I\'m very optimistic: I\'m always happy! I really like travelling.' },
  { w: 'chiara', es: 'Me encantan los aviones, pero no me gusta nada madrugar.', en: 'I love planes, but I don\'t like getting up early at all.' },
  { w: 'chiara', es: 'Para trabajar me pongo una falda azul, unas botas negras y un pañuelo. Y mi novio vive en Roma: es alto, moreno y muy guapo.', en: 'For work I put on a blue skirt, black boots and a scarf. And my boyfriend lives in Rome: he\'s tall, dark and very handsome.', pic: '✈️💙' },
  { w: 'chiara', es: 'Mi horario es muy raro: a veces me levanto a las cuatro de la mañana.', en: 'My timetable is very strange: sometimes I get up at four in the morning.' },
  { w: 'jorge', es: '¿Y no estás cansada?', en: 'And aren\'t you tired?' },
  { w: 'chiara', es: '¡Me muero de sueño! Pero me encanta mi trabajo.', en: 'I\'m so sleepy! But I love my job.', pic: '🥱' },
  { w: 'jorge', es: '¡Chiara habla tres idiomas! Y tú, {name}, ¿vuelas mucho?', en: 'Chiara speaks three languages! And you, {name}, do you fly much?', ch: [
    { es: 'No, casi nunca.', en: 'No, hardly ever.', r: [{ w: 'chiara', es: 'Yo vuelo a Roma, a París, a Londres... ¡Me encanta volar!', en: 'I fly to Rome, to Paris, to London... I love flying!' }] },
    { es: 'Sí, a menudo.', en: 'Yes, often.', r: [{ w: 'chiara', es: '¡Como yo! Yo vuelo a Roma, a París, a Londres... ¡Me encanta volar!', en: 'Like me! I fly to Rome, to Paris, to London... I love flying!' }] },
  ] },
  { stage: ['plaza', ['jorge', 'maria', 'hiro', 'h'], 'PLAZA MAYOR'] },
  { w: 'maria', es: 'Soy colombiana, de Bogotá. Soy cocinera en un restaurante de la plaza: trabajo de doce a cuatro y de ocho a doce. ¡Ahora tengo cinco minutos libres!', en: 'I\'m Colombian, from Bogotá. I\'m a cook in a restaurant on the square: I work from twelve to four and from eight to twelve. I\'ve got five minutes free now!', pic: '🍳' },
  { w: 'maria', es: 'A mediodía frío patatas para la tortilla. Mi compañero fríe el pescado y yo frío las patatas. ¡Kilos y kilos!', en: 'At midday I fry potatoes for the tortilla. My colleague fries the fish and I fry the potatoes. Kilos and kilos!', pic: '🥔' },
  { w: 'maria', es: 'Y a veces, a las dos, sirvo la comida a los clientes.', en: 'And sometimes, at two, I serve lunch to the customers.' },
  { w: 'hiro', es: 'Y yo soy pastelero. Trabajo de noche: hago cien pasteles cada noche.', en: 'And I\'m a pastry chef. I work at night: I make a hundred cakes every night.', pic: '🧁' },
  { w: 'hiro', es: 'Trabajo durante la noche y duermo durante el día. ¿Y sabes qué? ¡Sueño con pasteles! Ja, ja.', en: 'I work during the night and sleep during the day. And you know what? I dream about cakes! Ha ha.' },
  { w: 'jorge', es: 'Yo almuerzo un pastel a las once, ¡todos los días! Ja, ja.', en: 'I have a cake as a mid-morning snack at eleven, every day! Ha ha.' },
  { w: 'jorge', es: '¿Qué recomendáis aquí, en la Plaza Mayor?', en: 'What do you (both) recommend here, in the Plaza Mayor?' },
  { w: 'maria', es: 'Te recomiendo el bocadillo de calamares. ¡Es muy típico! Mucha gente pide un bocadillo y una caña.', en: 'I recommend the squid sandwich. It\'s very typical! Lots of people order a sandwich and a small beer.', pic: '🥖🦑' },
  { w: 'h', es: '¿Cuánto cuesta el bocadillo?', en: 'How much is the sandwich?' },
  { w: 'maria', es: 'Cuesta unos cuatro euros. ¿Lo pruebas?', en: 'It costs about four euros. Will you try it?', ch: [
    { es: '¡Sí! Pido un bocadillo de calamares, por favor.', en: 'Yes! I\'ll order a squid sandwich, please.', pay: 4, r: [{ w: 'maria', es: '¡Qué rico! A veces pido dos. Ja, ja.', en: 'Yummy! Sometimes I order two. Ha ha.' }] },
    { es: 'No, gracias. No me gustan los calamares.', en: 'No, thanks. I don\'t like squid.', r: [{ w: 'maria', es: '¡No pasa nada! A veces pido una tortilla. ¡Es muy rica!', en: 'No problem! Sometimes I order a tortilla. It\'s really tasty!' }] },
  ] },
  { stage: ['plaza', ['jorge', 'h'], 'PLAZA MAYOR'] },
  { w: 'jorge', es: 'Ahora, un juego para ti. ¿Quién lo dice? Toca a la persona o al grupo.', en: 'Now, a game for you. Who says it? Tap the person or the group.' },
  { run: 'quien4' },
  { stage: ['plaza', ['jorge', 'h'], 'PLAZA MAYOR'] },
  { w: 'jorge', es: 'Para el programa: ¿cómo te llamas? ¿Y cómo te apellidas?', en: 'For the programme: what\'s your name? And what\'s your surname?', ch: [
    { es: 'Me llamo {name}. Me apellido {surname}.', en: 'My name is {name}. My surname is {surname}.' },
  ] },
  { w: 'jorge', es: '¿Y cuántos años tienes?', en: 'And how old are you?', ch: [
    { es: 'Tengo {age} años.', en: 'I\'m {age}.' },
  ] },
  { w: 'jorge', es: '¿Y dónde vives? ¿Qué lenguas hablas?', en: 'And where do you live? What languages do you speak?', ch: [
    { es: 'Vivo en Lavapiés, en un piso compartido. Hablo inglés y un poco de español.', en: 'I live in Lavapiés, in a shared flat. I speak English and a bit of Spanish.' },
  ] },
  { w: 'jorge', es: '¿Y cómo vas al trabajo? ¿Vienes mucho al centro?', en: 'And how do you get to work? Do you come into the centre much?', ch: [
    { es: 'Voy en metro. Casi nunca vengo al centro.', en: 'I go by metro. I hardly ever come into the centre.', r: [{ w: 'jorge', es: '¡Pues hoy sí! Ja, ja.', en: 'Well, today you do! Ha ha.' }] },
    { es: 'Voy a pie. Vengo al centro a menudo.', en: 'I walk. I come into the centre often.', r: [{ w: 'jorge', es: '¡Muy bien! El centro es muy bonito.', en: 'Very good! The centre is very beautiful.' }] },
  ] },
  { w: 'jorge', es: '¿Te vistes elegante para trabajar?', en: 'Do you dress smartly for work?', ch: [
    { es: 'No, me visto con ropa cómoda.', en: 'No, I wear comfy clothes.', r: [{ w: 'jorge', es: '¡Yo también, pero hoy no! Hoy me pongo corbata: ¡estoy en la tele!', en: 'Me too, but not today! Today I\'m wearing a tie: I\'m on TV!' }] },
    { es: 'Sí, siempre me visto muy elegante.', en: 'Yes, I always dress very smartly.', r: [{ w: 'jorge', es: '¡Como yo hoy! Hoy me pongo corbata: ¡estoy en la tele!', en: 'Like me today! Today I\'m wearing a tie: I\'m on TV!' }] },
  ] },
  { w: 'jorge', es: '¿Y qué pides en un bar por la mañana?', en: 'And what do you order in a bar in the morning?', ch: [
    { es: 'Pido un café con leche y una tostada.', en: 'I order a white coffee and toast.' },
    { es: 'Pido un zumo de naranja. ¡Nunca tomo café!', en: 'I order an orange juice. I never have coffee!' },
  ] },
  { w: 'jorge', es: '¡Muy bien! Y ahora, tú. ¿Cómo es un día normal para ti? ¿A qué hora empiezas a trabajar?', en: 'Very good! And now, you. What\'s a normal day like for you? What time do you start work?', ch: [
    { es: 'Empiezo a trabajar a las nueve y termino a las cinco.', en: 'I start work at nine and finish at five.', tu: 1, r: [{ w: 'jorge', es: '¡Un horario muy normal!', en: 'A very normal timetable!' }] },
    { es: 'Empiezo a las ocho y termino a las tres.', en: 'I start at eight and finish at three.', r: [{ w: 'jorge', es: '¡Qué bien! Terminas pronto.', en: 'Great! You finish early.' }] },
  ] },
  { w: 'jorge', es: '¿Y qué haces en tu tiempo libre?', en: 'And what do you do in your free time?', ch: [
    { es: 'Quedo con amigos y tomo algo en un bar.', en: 'I meet up with friends and have a drink in a bar.', r: [{ w: 'jorge', es: '¡Qué bien! Muy español.', en: 'Great! Very Spanish.' }] },
    { es: 'Leo, veo la televisión y descanso.', en: 'I read, watch TV and rest.', r: [{ w: 'jorge', es: '¿Ves la tele? ¡Qué bien! Muy español.', en: 'You watch TV? Great! Very Spanish.' }] },
    { es: 'Monto en bicicleta y hago deporte.', en: 'I ride my bike and do sport.', r: [{ w: 'jorge', es: '¡Qué bien! Muy sano.', en: 'Great! Very healthy.' }] },
  ] },
  { w: 'jorge', es: '¿Y cuántos días a la semana estudias español?', en: 'And how many days a week do you study Spanish?', ch: [
    { es: 'Estudio español cinco días a la semana: tres en clase y dos en casa.', en: 'I study Spanish five days a week: three in class and two at home.', tu: 1, r: [{ w: 'jorge', es: '¡Cinco días a la semana! Por eso hablas tan bien.', en: 'Five days a week! That\'s why you speak so well.' }] },
    { es: 'Estudio español todos los días: en clase y en casa.', en: 'I study Spanish every day: in class and at home.', r: [{ w: 'jorge', es: '¡Todos los días! Por eso hablas tan bien.', en: 'Every day! That\'s why you speak so well.' }] },
  ] },
    { w: 'h', es: '¡Uy, salgo en la tele! ¿Parezco nervios{o|a}?', en: 'Oh, I\'m on TV! Do I look nervous?' },
  { w: 'jorge', es: '¡No! Gracias, {name}. Te doy mi tarjeta y te mando el vídeo del programa. ¿Tienes correo electrónico?', en: 'No! Thanks, {name}. I\'ll give you my card and send you the video of the programme. Have you got an email address?', pic: '📇' },
  { w: 'h', es: 'Sí, claro. ¡Muchas gracias, Jorge!', en: 'Yes, of course. Thanks a lot, Jorge!' },
  { w: 'jorge', es: '¡De nada! ¿Qué hora es? ¡Uy, es la una! El programa termina.', en: 'You\'re welcome! What time is it? Oops, it\'s one o\'clock! The programme is ending.' },
  { w: 'n', es: 'De repente, en la pantalla de la cámara... ¡una gata gris!', en: 'Suddenly, on the camera\'s screen... a grey cat!', pic: '🎥🐈' },
  { w: 'jorge', es: '¡Mira! Una gata pasa por detrás de nosotros. ¡Sale en la tele!', en: 'Look! A cat is walking behind us. She\'s on TV!' },
  { w: 'h', es: '¡Es Zeta! ¡Zeta, ven aquí! ¡Lo siento, Jorge!', en: 'It\'s Zeta! Zeta, come here! Sorry, Jorge!' },
  { stage: ['plaza', ['h'], 'PLAZA MAYOR'] },
  { w: 'n', es: 'Zeta corre hacia el metro. Suena el móvil: es Ana.', en: 'Zeta runs towards the metro. The phone rings: it\'s Ana.', pic: '📱' },
  { w: 'ana', es: '¡{name}! ¿Me oyes? Tranquil{o|a}. En el vídeo, Zeta vuelve a casa a las tres. Todos los días hace lo mismo.', en: '{name}! Can you hear me? Don\'t worry. In the video, Zeta comes back home at three. She does the same every day.' },
  { w: 'h', es: 'Sí, te oigo. ¿Vuelve a casa? ¿Y qué hace por la tarde?', en: 'Yes, I can hear you. She goes back home? And what does she do in the afternoon?' },
  { w: 'ana', es: 'Come y duerme toda la tarde, en el sofá. ¡Es una gata con un horario fijo!', en: 'She eats and sleeps all afternoon, on the sofa. She\'s a cat with a fixed timetable!' },
  { w: 'h', es: '¡Qué vida! Vale, yo también vuelvo a casa.', en: 'What a life! OK, I\'m going back home too.' },
];

// ---------------- Episode 4 · Las tareas (the flat, 15:30) ----------------
const W4_HORARIO = {
  who: 'irene', face: '🗓️', bg: 'flat',
  intro: 'Este es mi horario de tareas. Escucha y toca los días.', introEn: 'This is my chores timetable. Listen and tap the days.',
  days: [['lunes', 'L'], ['martes', 'M'], ['miércoles', 'X'], ['jueves', 'J'], ['viernes', 'V'], ['sábado', 'S'], ['domingo', 'D']], never: ['nunca', 'never'],
  wrong: 'No, mira bien. Escucha otra vez.', wrongEn: 'No, look carefully. Listen again.',
  rounds: [
    { pic: '🛒', say: 'Hago la compra dos veces a la semana: los martes y los viernes.', en: 'I do the food shopping twice a week: on Tuesdays and Fridays.', days: [1, 4],
      yes: '¡Eso es! Los martes y los viernes.', yesEn: 'That\'s it! On Tuesdays and Fridays.' },
    { pic: '🗑️', say: 'Saco la basura todos los días, por la noche.', en: 'I take the rubbish out every day, at night.', days: [0, 1, 2, 3, 4, 5, 6],
      yes: '¡Sí! Todos los días.', yesEn: 'Yes! Every day.' },
    { pic: '🧺', say: 'Los domingos pongo la lavadora y tiendo la ropa en la terraza.', en: 'On Sundays I put the washing machine on and hang the washing out on the roof terrace.', days: [6],
      yes: '¡Muy bien! Los domingos.', yesEn: 'Very good! On Sundays.' },
    { pic: '🛁', say: 'Limpio el baño una vez a la semana, los sábados.', en: 'I clean the bathroom once a week, on Saturdays.', days: [5],
      yes: '¡Eso es! Una vez a la semana.', yesEn: 'That\'s it! Once a week.' },
    { pic: '🪴', say: 'Riego las plantas los lunes y los jueves.', en: 'I water the plants on Mondays and Thursdays.', days: [0, 3],
      yes: '¡Sí! Los lunes y los jueves.', yesEn: 'Yes! On Mondays and Thursdays.' },
    { pic: '🍽️', say: 'Friego los platos de lunes a viernes. Los fines de semana, no.', en: 'I wash the dishes from Monday to Friday. At weekends, I don\'t.', days: [0, 1, 2, 3, 4],
      yes: '¡Muy bien! De lunes a viernes.', yesEn: 'Very good! From Monday to Friday.' },
    { pic: '💨', say: '¿Planchar? ¡Nunca plancho! No me gusta nada.', en: 'Ironing? I never iron! I don\'t like it at all.', days: [],
      yes: '¡Ja, ja! Nunca. No plancho nunca.', yesEn: 'Ha ha! Never. I never iron.' },
  ],
  end: '¡Ya está mi semana! ¡Qué organizada!', endEn: 'My week is done! How organised!',
};
SCRIPTS.w4e4 = [
  { stage: ['flat', ['irene', 'h', 'z'], 'El salón'] },
  { w: 'n', es: 'Son las tres y media de la tarde. Zeta duerme en el sofá, como en el vídeo.', en: 'It\'s half past three in the afternoon. Zeta is sleeping on the sofa, like in the video.', pic: '🛋️🐈' },
  { w: 'irene', es: '¡Hola! Los lunes salgo del colegio a las tres. ¡Qué bien!', en: 'Hi! On Mondays I leave school at three. Great!' },
  { w: 'irene', es: 'Mira a Zeta: duerme catorce horas al día. ¿Con qué sueña? ¿Con pescado?', en: 'Look at Zeta: she sleeps fourteen hours a day. What is she dreaming about? Fish?' },
  { w: 'h', es: '¡Uf! Tengo calor. ¿Puedo abrir la ventana? ¡Me muero de calor!', en: 'Phew! I\'m hot. Can I open the window? I\'m boiling!', pic: '🪟' },
  { w: 'irene', es: '¡Claro! Y te quitas los zapatos, ¿eh? ¡Estás en casa! Ja, ja.', en: 'Of course! And take your shoes off, eh? You\'re at home! Ha ha.' },
  { w: 'irene', es: 'Y ahora, las tareas de la casa. ¿Hacemos un horario? Tú y yo, ¿vale?', en: 'And now, the housework. Shall we make a timetable? You and me, OK?' },
  { w: 'h', es: '¡Vale! ¿Qué tareas hay?', en: 'OK! What chores are there?' },
  { w: 'irene', es: 'Muchas: hacer la compra, limpiar la casa, fregar los platos, pasar la aspiradora, sacar la basura, poner la lavadora...', en: 'Lots: doing the food shopping, cleaning the house, washing the dishes, vacuuming, taking the rubbish out, putting the washing machine on...', pic: '🛒🧹🍽️🗑️🧺' },
  { w: 'irene', es: 'Soy muy ordenada con el horario... ¡pero no con mi habitación! Ja, ja. Primero, mi semana. Escucha y toca los días en el calendario.', en: 'I\'m very organised with the timetable... but not with my room! Ha ha. First, my week. Listen and tap the days on the calendar.', pic: '🗓️' },
  { run: 'horario' },
  { stage: ['flat', ['irene', 'h', 'z'], 'El salón'] },
  { w: 'irene', es: '¿Tú qué piensas? ¿Es un buen horario? ¡Este horario sirve para toda la semana!', en: 'What do you think? Is it a good timetable? This timetable works for the whole week!' },
  { w: 'irene', es: '¿Te encanta limpiar? ¡Ja, ja! A mí no. Amparo riega las plantas de la terraza todos los días. ¡Y yo, solo los lunes y los jueves! Ja, ja.', en: 'Do you love cleaning? Ha ha! I don\'t. Amparo waters the plants on the roof terrace every day. And me, only on Mondays and Thursdays! Ha ha.' },
  { w: 'irene', es: 'Y Zeta no pide permiso nunca: ¡entra y sale cuando quiere! Le doy de comer a las tres. Esta noche frío patatas para la cena.', en: 'And Zeta never asks for permission: she comes in and goes out whenever she wants! I feed her at three. Tonight I\'m frying potatoes for dinner.', pic: '🐈🥔' },
  { w: 'irene', es: 'Y tú, ¿qué tareas eliges? ¿Qué prefieres?', en: 'And you, which chores do you choose? What do you prefer?', ch: [
    { es: 'Prefiero barrer y fregar el suelo.', en: 'I prefer sweeping and mopping the floor.', r: [{ w: 'irene', es: '¡Genial! Entonces tú barres y friegas el suelo los miércoles.', en: 'Great! Then you sweep and mop the floor on Wednesdays.' }] },
    { es: 'Prefiero hacer la cama y ordenar la habitación.', en: 'I prefer making the bed and tidying the room.', r: [{ w: 'irene', es: '¡Genial! Pero cada persona hace su cama. Entonces tú barres y friegas el suelo los miércoles.', en: 'Great! But everyone makes their own bed. So you sweep and mop the floor on Wednesdays.' }] },
    { es: 'Prefiero cocinar. ¡No me gusta limpiar!', en: 'I prefer cooking. I don\'t like cleaning!', r: [{ w: 'irene', es: '¡Ja, ja! A nadie le gusta. Tú cocinas los lunes... y barres y friegas el suelo los miércoles.', en: 'Ha ha! Nobody likes it. You cook on Mondays... and you sweep and mop the floor on Wednesdays.' }] },
  ] },
  { w: 'irene', es: '¿Y cuándo sueles hacer la compra?', en: 'And when do you usually do the food shopping?', ch: [
    { es: 'Los fines de semana suelo hacer la compra.', en: 'At weekends I usually do the food shopping.', tu: 1, r: [{ w: 'irene', es: '¡Perfecto! Yo los martes y los viernes, y tú los sábados.', en: 'Perfect! Me on Tuesdays and Fridays, and you on Saturdays.' }] },
    { es: 'Normalmente hago la compra los lunes.', en: 'I usually do the food shopping on Mondays.', r: [{ w: 'irene', es: '¡Perfecto! Yo los martes y los viernes, y tú los lunes.', en: 'Perfect! Me on Tuesdays and Fridays, and you on Mondays.' }] },
  ] },
  { w: 'h', es: 'Yo paso la aspiradora los sábados y friego el suelo los miércoles.', en: 'I\'ll vacuum on Saturdays and mop the floor on Wednesdays.', pic: '🌪️🪣' },
  { w: 'irene', es: 'Muy bien. En Madrid tiramos la basura por la noche, de ocho a diez.', en: 'Very good. In Madrid we put the rubbish out at night, from eight to ten.' },
  { w: 'h', es: '¿Dónde está la aspiradora?', en: 'Where\'s the vacuum cleaner?' },
  { w: 'irene', es: 'En el armario del pasillo, a la derecha. Y la escoba está encima de la lavadora.', en: 'In the hall cupboard, on the right. And the broom is on top of the washing machine.', pic: '🧹🚪' },
  { w: 'irene', es: 'Nunca encuentro mis llaves: ¡siempre las pierdo! Pero la aspiradora, sí. Ja, ja.', en: 'I can never find my keys: I always lose them! But the vacuum cleaner, yes. Ha ha.', pic: '🔑' },
  { w: 'irene', es: '¿Sabes planchar?', en: 'Can you iron?', ch: [
    { es: 'Sí, sé planchar. ¡Plancho muy bien!', en: 'Yes, I can iron. I iron really well!', r: [{ w: 'irene', es: '¡Qué bien! Yo no plancho nunca: ¡me pongo la ropa sin planchar! Ja, ja.', en: 'Great! I never iron: I put my clothes on without ironing them! Ha ha.' }] },
    { es: 'No, no sé planchar.', en: 'No, I can\'t iron.', r: [{ w: 'irene', es: '¡Yo tampoco! No plancho nunca: ¡me pongo la ropa sin planchar! Ja, ja.', en: 'Me neither! I never iron: I put my clothes on without ironing them! Ha ha.' }] },
  ] },
  { w: 'irene', es: 'Y quitar el polvo... una vez cada dos semanas. ¡Hay mucho polvo en las estanterías!', en: 'And dusting... once every two weeks. There\'s a lot of dust on the shelves!' },
  { w: 'irene', es: 'Pongo el lavavajillas por la noche, después de cenar. ¿Y limpiar los cristales? De vez en cuando... ¡casi nunca! Ja, ja.', en: 'I put the dishwasher on at night, after dinner. And cleaning the windows? From time to time... hardly ever! Ha ha.', pic: '🫧🪟' },
  { w: 'irene', es: 'Ahora doblo la ropa limpia: tu jersey verde, mi vestido morado, la ropa interior, los guantes rosas... ¿Tú preparas la mesa para merendar?', en: 'Now I\'m folding the clean clothes: your green jumper, my purple dress, the underwear, the pink gloves... Will you set the table for our afternoon snack?', pic: '👕' },
  { w: 'h', es: '¡Vale! Yo pongo la mesa.', en: 'OK! I\'ll set the table.' },
  { w: 'irene', es: 'Mañana me corto el pelo en la peluquería de Ion. ¿Tú dónde te cortas el pelo?', en: 'Tomorrow I\'m getting my hair cut at Ion\'s salon. Where do you get your hair cut?', pic: '✂️', ch: [
    { es: 'Me corto el pelo en la peluquería de Ion.', en: 'I get my hair cut at Ion\'s salon.', r: [{ w: 'irene', es: '¡Ion corta el pelo muy bien!', en: 'Ion cuts hair really well!' }] },
    { es: 'Casi nunca me corto el pelo.', en: 'I hardly ever get my hair cut.', r: [{ w: 'irene', es: '¿No? ¡Ion corta el pelo muy bien!', en: 'No? Ion cuts hair really well!' }] },
  ] },
  { w: 'n', es: 'Irene enciende la radio. Siempre escucha música mientras limpia.', en: 'Irene turns on the radio. She always listens to music while she cleans.', pic: '📻' },
  { w: 'irene', es: 'Mientras friego los platos, canto. ¡Así es divertido!', en: 'While I wash the dishes, I sing. That way it\'s fun!', pic: '🍽️🎶' },
  { w: 'n', es: '¡Din, don! Es Ana, con su ordenador.', en: 'Ding dong! It\'s Ana, with her computer.', pic: '💻' },
  { stage: ['flat', ['ana', 'irene', 'h', 'z'], 'El salón'] },
  { w: 'ana', es: '¡Hola! Traigo otro vídeo de Zeta: la noche del domingo. ¡Mirad!', en: 'Hi! I\'ve brought another video of Zeta: Sunday night. Look (both of you)!' },
  { w: 'ana', es: 'Por cierto, busco un piso de dos habitaciones cerca del metro, para mi hermana. ¿Hay pisos libres en vuestro edificio?', en: 'By the way, I\'m looking for a two-bedroom flat near the metro, for my sister. Are there any free flats in your building?' },
  { w: 'irene', es: 'Sí, en el cuarto piso hay uno libre. Es de Julián, nuestro casero.', en: 'Yes, on the fourth floor there\'s a free one. It belongs to Julián, our landlord.' },
  { w: 'ana', es: '¿Cuánto es el alquiler? ¿Los gastos están incluidos?', en: 'How much is the rent? Are the bills included?' },
  { w: 'irene', es: 'Mil doscientos euros al mes, con los gastos incluidos.', en: 'Twelve hundred euros a month, bills included.' },
  { w: 'ana', es: '¿Y el piso está amueblado? ¿Hay ascensor?', en: 'And is the flat furnished? Is there a lift?' },
  { w: 'irene', es: 'Sí, está amueblado. Hay ascensor... ¡pero nunca funciona! Ja, ja.', en: 'Yes, it\'s furnished. There is a lift... but it never works! Ha ha.' },
  { w: 'h', es: 'Seguro que es como nuestro piso: no es muy grande, pero es muy luminoso. En el salón hay un sofá, una mesa y una televisión.', en: 'I bet it\'s like our flat: it isn\'t very big, but it\'s very bright. In the living room there\'s a sofa, a table and a TV.', pic: '🛋️📺' },
  { w: 'ana', es: '¡Perfecto! Bueno, te cuento una cosa: mira el vídeo.', en: 'Perfect! Well, let me tell you something: look at the video.', pic: '💻' },
  { w: 'ana', es: 'A las diez menos cuarto, Zeta suele salir otra vez por la ventana. Va a la plaza de Lavapiés.', en: 'At quarter to ten, Zeta usually goes out of the window again. She goes to the plaza de Lavapiés.' },
  { w: 'ana', es: 'Y a las diez en punto, al lado de la fuente... ¡un gato negro!', en: 'And at ten o\'clock sharp, next to the fountain... a black cat!', pic: '🐈‍⬛⛲', clue: 'w4c2' },
  { w: 'irene', es: '¡Otra vez el gato negro!', en: 'The black cat again!' },
  { w: 'ana', es: 'Y el sábado por la noche, lo mismo: ¡a las diez! El vídeo no miente: ¡Zeta tiene una cita!', en: 'And on Saturday night, the same: at ten! The video doesn\'t lie: Zeta has a date!' },
  { w: 'ana', es: 'Creo que Zeta tiene un amigo. ¿Tú qué piensas?', en: 'I think Zeta has a friend. What do you think?' },
  { w: 'h', es: '¿Una cita? ¿Con un gato? ¡Ja, ja!', en: 'A date? With a cat? Ha ha!' },
  { w: 'ana', es: '¡No es broma! Lo digo en serio.', en: 'It\'s not a joke! I mean it.' },
  { w: 'ana', es: 'Esta noche, a las diez, vamos a la plaza. ¿Vienes?', en: 'Tonight, at ten, we\'re going to the square. Are you coming?', ch: [
    { es: '¡Claro que voy!', en: 'Of course I\'m coming!', r: [{ w: 'ana', es: '¡Perfecto! Te espero a las diez menos diez, en la plaza.', en: 'Perfect! I\'ll wait for you at ten to ten, in the square.' }] },
  ] },
  { w: 'h', es: 'Pero antes, a las siete, tengo clase de español con Elena. Termino a las nueve menos diez.', en: 'But before that, at seven, I have Spanish class with Elena. I finish at ten to nine.' },
  { w: 'ana', es: '¡Muy bien! Primero la clase y después, ¡el gato negro!', en: 'Very good! First the class and then, the black cat!' },
  { w: 'irene', es: 'Y ahora... ¡a limpiar! Tú barres y yo friego. ¡Venga!', en: 'And now... let\'s clean! You sweep and I wash up. Come on!', pic: '🧹🍽️' },
];

// ---------------- Episode 5 · La clase (the Spanish school, 19:00) ----------------
// Los horarios (Escena kit): real door signs; what is open at that time?
const W4_HORARIOS = {
  who: 'elena', bg: 'class', scene: 'class', face: '🕘',
  intro: 'Mirad los carteles. Y tú, {name}, escucha y toca el lugar abierto.', introEn: 'Look at the signs (all of you). And you, {name}, listen and tap the place that is open.',
  wrong: 'No, ese no. Lee el horario y escucha otra vez.', wrongEn: 'No, not that one. Read the opening hours and listen again.',
  rounds: [
    { say: 'Son las tres de la tarde. Necesito leche. ¿Qué tienda está abierta ahora?', en: 'It\'s three in the afternoon. I need milk. Which shop is open now?',
      yes: '¡Sí! El supermercado abre de nueve a nueve, sin cerrar a mediodía.', yesEn: 'Yes! The supermarket is open from nine to nine, without closing at midday.',
      things: [{ id: 'pan', pic: '🥖', sign: ['PANADERÍA', 'de 7 a 14 h'], x: 14, y: 50 }, { id: 'super', pic: '🛒', sign: ['SUPERMERCADO', 'de lunes a sábado', 'de 9 a 21 h'], x: 38, y: 50, ok: true },
        { id: 'ferre', pic: '🔨', sign: ['FERRETERÍA', 'de 10 a 14 h', 'y de 17 a 20 h'], x: 62, y: 50 }, { id: 'pape', pic: '📎', sign: ['PAPELERÍA', 'de 10 a 14 h', 'y de 17 a 20 h'], x: 86, y: 50 }] },
    { say: 'Hoy es lunes. Quiero ver una exposición. ¿Qué museo está abierto?', en: 'Today is Monday. I want to see an exhibition. Which museum is open?',
      yes: '¡Eso es! Ese museo abre todos los días, también los lunes.', yesEn: 'That\'s it! That museum is open every day, Mondays too.',
      things: [{ id: 'arte', pic: '🖼️', sign: ['MUSEO DE ARTE', 'cerrado los lunes'], x: 14, y: 50 }, { id: 'bib', pic: '📚', sign: ['BIBLIOTECA', 'de lunes a viernes', 'de 9 a 21 h'], x: 38, y: 50 },
        { id: 'palacio', pic: '🏰', sign: ['PALACIO', 'de martes a domingo', 'de 10 a 18 h'], x: 62, y: 50 }, { id: 'ciudad', pic: '🏛️', sign: ['MUSEO DE LA CIUDAD', 'abierto todos los días', 'de 10 a 20 h'], x: 86, y: 50, ok: true }] },
    { say: 'Son las tres de la mañana. Necesito un médico. ¿Adónde voy?', en: 'It\'s three in the morning. I need a doctor. Where do I go?',
      yes: '¡Muy bien! Urgencias está abierto las veinticuatro horas.', yesEn: 'Very good! A&E is open twenty-four hours.',
      things: [{ id: 'cs', pic: '🏥', sign: ['CENTRO DE SALUD', 'de lunes a viernes', 'de 8 a 21 h'], x: 14, y: 50 }, { id: 'farma', pic: '💊', sign: ['FARMACIA', 'de 9 a 22 h'], x: 38, y: 50 },
        { id: 'urg', pic: '🚑', sign: ['URGENCIAS', 'abierto 24 horas'], x: 62, y: 50, ok: true }, { id: 'dentista', pic: '🦷', sign: ['DENTISTA', 'de 10 a 19 h'], x: 86, y: 50 }] },
    { say: 'Es domingo y son las once de la mañana. Quiero desayunar churros.', en: 'It\'s Sunday and it\'s eleven in the morning. I want churros for breakfast.',
      yes: '¡Sí! La churrería abre todos los días, también los domingos.', yesEn: 'Yes! The churros shop is open every day, Sundays too.',
      things: [{ id: 'cafe', pic: '☕', sign: ['CAFETERÍA', 'de lunes a viernes', 'de 7 a 15 h'], x: 14, y: 50 }, { id: 'pan2', pic: '🥖', sign: ['PANADERÍA', 'cerrado los domingos'], x: 38, y: 50 },
        { id: 'bar', pic: '🍺', sign: ['BAR', 'de 18 a 2 h'], x: 62, y: 50 }, { id: 'churros', pic: '🥨', sign: ['CHURRERÍA', 'todos los días', 'de 6 a 13 h'], x: 86, y: 50, ok: true }] },
  ],
  end: '¡Muy bien! Ya sabes leer los horarios de España.', endEn: 'Very good! Now you can read Spanish opening hours.',
};
SCRIPTS.w4e5 = [
  { stage: ['class', ['elena', 'h'], 'Lunes · Un día normal'] },
  { w: 'n', es: 'La escuela de español. Son las siete de la tarde. La clase comienza.', en: 'The Spanish school. It\'s seven in the evening. The class begins.', pic: '🏫' },
  { w: 'elena', es: '¡Buenas tardes, chicos! ¿Qué tal el lunes? Hoy hablamos de la rutina: un día normal.', en: 'Good evening, everyone! How was your Monday? Today we\'re talking about routines: a normal day.' },
  { w: 'elena', es: 'Una regla: durante la clase, no miramos el móvil. ¿Vale?', en: 'One rule: during the class, we don\'t look at our phones. OK?', pic: '📵' },
  { w: 'elena', es: 'Primero, una pregunta para todos: ¿a qué hora os levantáis?', en: 'First, a question for everyone: what time do you (all) get up?' },
  { stage: ['class', ['elena', 'bilal', 'joy', 'wei', 'larissa', 'h'], 'Lunes · Un día normal'] },
  { w: 'bilal', es: 'Yo me levanto a las seis y media. Me ducho, me visto y salgo de casa a las siete y cuarto. Cojo el metro a las siete y media.', en: 'I get up at half past six. I have a shower, get dressed and leave home at quarter past seven. I take the metro at half past seven.', pic: '🚇' },
  { w: 'joy', es: 'Yo me levanto muy pronto, a las cinco. Empiezo a trabajar a las seis: ¡limpio oficinas!', en: 'I get up very early, at five. I start work at six: I clean offices!', pic: '🧽' },
  { w: 'wei', es: 'Yo no madrugo. Me levanto a las nueve y empiezo a trabajar a las diez, en el supermercado.', en: 'I don\'t get up early. I get up at nine and start work at ten, in the supermarket.' },
  { w: 'elena', es: '¿Y qué hacéis antes de salir de casa?', en: 'And what do you (all) do before leaving home?' },
  { w: 'bilal', es: 'Antes de salir, me afeito y me pongo la corbata. ¡Trabajo en una oficina!', en: 'Before going out, I shave and put my tie on. I work in an office!', pic: '🪒👔' },
  { w: 'joy', es: 'Yo me peino y me pongo las gafas. ¡Sin gafas no veo nada y me caigo!', en: 'I comb my hair and put my glasses on. Without glasses I can\'t see a thing and I fall over!', pic: '👓' },
  { w: 'wei', es: 'Yo me lavo los dientes y tomo un café. Siempre tomo café antes de salir.', en: 'I brush my teeth and have a coffee. I always have coffee before going out.', pic: '🪥☕' },
  { w: 'elena', es: 'Muy bien. ¿Y os ducháis por la mañana? Muchos españoles se duchan por la mañana.', en: 'Very good. And do you (all) have a shower in the morning? Lots of Spanish people have a shower in the morning.' },
  { w: 'larissa', es: 'Nosotras no: nos duchamos por la noche. ¡Por la mañana no tenemos tiempo!', en: 'We don\'t: we have a shower at night. In the morning we haven\'t got time!' },
  { w: 'elena', es: 'Y vosotros, ¿os ponéis ropa elegante para trabajar?', en: 'And you (all), do you put on smart clothes for work?' },
  { stage: ['class', ['elena', 'larissa', 'wei', 'chinedu', 'amadou', 'h'], 'Lunes · Un día normal'] },
  { w: 'larissa', es: 'Yo sí. Soy dependienta en una tienda de ropa: siempre me visto muy elegante. Las dependientas nos vestimos muy bien.', en: 'I do. I\'m a shop assistant in a clothes shop: I always dress very smartly. We shop assistants dress really well.', pic: '👗' },
  { w: 'chinedu', es: 'Yo no: soy mecánico. Me pongo ropa de trabajo azul.', en: 'I don\'t: I\'m a mechanic. I put on blue work clothes.', pic: '🔧' },
  { w: 'amadou', es: 'Yo soy electricista. Conduzco una furgoneta por todo Madrid. ¿Y tú, {name}? ¿Te vistes elegante? ¿Qué te pones para trabajar?', en: 'I\'m an electrician. I drive a van all over Madrid. And you, {name}? Do you dress smartly? What do you put on for work?', pic: '🚐', ch: [
    { es: 'Me pongo ropa cómoda: unos vaqueros y una camiseta.', en: 'I put on comfy clothes: jeans and a T-shirt.' },
    { es: 'Me pongo una camisa y unos pantalones negros.', en: 'I put on a shirt and black trousers.' },
  ] },
  { w: 'elena', es: '¿Y a qué hora os acostáis?', en: 'And what time do you (all) go to bed?' },
  { w: 'amadou', es: 'Yo me acuesto a las once. Antes de acostarme, veo la televisión o leo un poco.', en: 'I go to bed at eleven. Before going to bed, I watch TV or read a bit.', pic: '📺📖' },
  { w: 'larissa', es: 'Yo casi nunca me acuesto antes de las doce. Soy muy sociable: ¡me encanta salir con amigos y bailar en la discoteca!', en: 'I hardly ever go to bed before twelve. I\'m very sociable: I love going out with friends and dancing at the club!' },
  { w: 'wei', es: 'Yo no: soy un poco tímida. Me acuesto a las diez y media.', en: 'Not me: I\'m a bit shy. I go to bed at half past ten.' },
  { w: 'chinedu', es: 'Mi jefe es muy serio, pero muy amable. ¡Y muy generoso! Pero mi compañero es antipático: nunca dice «buenos días».', en: 'My boss is very serious, but very kind. And very generous! But my colleague is unfriendly: he never says "good morning".' },
  { w: 'elena', es: '¿Y tú, {name}? ¿Te acuestas pronto o tarde?', en: 'And you, {name}? Do you go to bed early or late?', ch: [
    { es: 'Nunca me acuesto antes de las doce.', en: 'I never go to bed before twelve.', r: [{ w: 'elena', es: '¡Como Larissa! Muchos españoles también se acuestan tarde.', en: 'Like Larissa! Lots of Spanish people go to bed late too.' }] },
    { es: 'Normalmente me acuesto a las once.', en: 'I usually go to bed at eleven.', r: [{ w: 'elena', es: '¡Como Amadou! Pero muchos españoles se acuestan tarde.', en: 'Like Amadou! But lots of Spanish people go to bed late.' }] },
  ] },
  { stage: ['class', ['elena', 'bilal', 'joy', 'h'], 'Las comidas en España'] },
  { w: 'elena', es: 'Os cuento una cosa importante: en España comemos tarde, a las dos o a las tres. Y cenamos a las nueve o a las diez.', en: 'Let me tell you (all) something important: in Spain we have lunch late, at two or three. And we have dinner at nine or ten.', pic: '🍽️🕑' },
  { w: 'elena', es: '¿Y tú, {name}? ¿A qué hora comes?', en: 'And you, {name}? What time do you have lunch?', ch: [
    { es: 'Como a las dos, como los españoles.', en: 'I have lunch at two, like Spanish people.' },
    { es: 'Como a la una. ¡A las tres tengo mucha hambre!', en: 'I have lunch at one. At three I\'m very hungry!' },
  ] },
  { w: 'elena', es: '¿Y en vuestros países? ¿A qué hora soléis cenar?', en: 'And in your countries? What time do you (all) usually have dinner?' },
  { w: 'bilal', es: 'En Pakistán solemos cenar a las ocho. Para mí, cenar a las diez es muy tarde: ¡a las diez me muero de hambre!', en: 'In Pakistan we usually have dinner at eight. For me, having dinner at ten is very late: at ten I\'m starving!' },
  { w: 'bilal', es: 'Pero siempre pruebo la comida española. ¡Me encanta!', en: 'But I always try Spanish food. I love it!' },
  { w: 'joy', es: 'En Filipinas desayunamos arroz. ¡Siempre! Y cenamos pronto. Para «buenos días», en tagalo decimos «magandang umaga».', en: 'In the Philippines we have rice for breakfast. Always! And we have dinner early. For "good morning", in Tagalog we say "magandang umaga".', pic: '🍚' },
  { w: 'elena', es: 'Los españoles suelen cenar a las nueve o a las diez. Y entre la comida y la cena, meriendan: un bocadillo, fruta, un café...', en: 'Spanish people usually have dinner at nine or ten. And between lunch and dinner, they have an afternoon snack: a sandwich, fruit, a coffee...', pic: '🥪🍎' },
  { w: 'elena', es: '¿Y tú, {name}? ¿Sueles merendar?', en: 'And you, {name}? Do you usually have an afternoon snack?', ch: [
    { es: 'Sí, suelo merendar fruta.', en: 'Yes, I usually have fruit in the afternoon.', r: [{ w: 'elena', es: 'Mi madre suele merendar pan con chocolate. ¡Muy típico!', en: 'My mother usually has bread with chocolate as a snack. Very typical!' }] },
    { es: 'No, casi nunca meriendo.', en: 'No, I hardly ever have an afternoon snack.', r: [{ w: 'elena', es: '¿No? Mi madre suele merendar pan con chocolate. ¡Muy típico!', en: 'No? My mother usually has bread with chocolate as a snack. Very typical!' }] },
  ] },
  { w: 'elena', es: 'Por la mañana, a las once, mucha gente almuerza algo pequeño. Yo almuerzo a las once en la escuela: ¡un café y una tostada!', en: 'In the morning, at eleven, lots of people have a little mid-morning snack. I have mine at eleven at school: a coffee and toast!', pic: '☕🍞' },
  { w: 'h', es: '¿Desayuno, almuerzo, comida, merienda y cena? ¡Los españoles comen cinco veces al día!', en: 'Breakfast, mid-morning snack, lunch, afternoon snack and dinner? Spanish people eat five times a day!' },
  { w: 'n', es: 'Todos se ríen.', en: 'Everyone laughs.' },
  { stage: ['class', ['elena', 'wei', 'joy', 'h'], 'Palabras nuevas'] },
  { w: 'elena', es: 'Ahora, palabras nuevas de la casa: «barrer», «fregar», «planchar»...', en: 'Now, new words about the house: "barrer", "fregar", "planchar"...', pic: '🧹' },
  { w: 'wei', es: 'Perdona, Elena, no entiendo. ¿Qué significa «barrer»?', en: 'Sorry, Elena, I don\'t understand. What does "barrer" mean?' },
  { w: 'elena', es: 'Barrer es limpiar el suelo con una escoba. Mira el dibujo.', en: 'Barrer is cleaning the floor with a broom. Look at the drawing.', pic: '🧹' },
  { w: 'h', es: '¿Cómo se escribe «barrer»? ¿Con be o con uve?', en: 'How do you spell "barrer"? With a b or with a v?' },
  { w: 'elena', es: 'Con be: be, a, erre, erre, e, erre. En español, la be y la uve suenan igual.', en: 'With a b: b, a, r, r, e, r. In Spanish, b and v sound the same.' },
  { w: 'joy', es: '¿Puedes hablar más despacio, por favor? ¿Lo repites?', en: 'Can you speak more slowly, please? Will you repeat it?' },
  { w: 'elena', es: '¡Claro! Ba-rrer. Y tú, ¿cómo se dice «to iron» en español?', en: 'Of course! Ba-rrer. And you, how do you say "to iron" in Spanish?' },
  { w: 'joy', es: '¡Planchar! En mi casa, mi madre plancha la ropa todos los domingos.', en: 'Planchar! At home, my mum irons the clothes every Sunday.', pic: '💨' },
  { stage: ['class', ['elena', 'chinedu', 'larissa', 'amadou', 'h'], 'Palabras nuevas'] },
  { w: 'elena', es: '¿Y vosotros? ¿Qué hacéis en vuestro tiempo libre? ¿Quién hace las tareas en vuestra casa?', en: 'And you (all)? What do you do in your free time? Who does the chores in your home?' },
  { w: 'chinedu', es: 'Yo vivo solo: hago todas las tareas. ¡Friego los platos una vez al día y hago la compra dos veces a la semana!', en: 'I live alone: I do all the chores. I wash the dishes once a day and do the shopping twice a week!' },
  { w: 'larissa', es: 'Yo vivo con dos amigas. Los sábados limpiamos la casa y cada una ordena su habitación. Y por la tarde quedamos con amigos y tomamos algo.', en: 'I live with two friends. On Saturdays we clean the house and each of us tidies her room. And in the afternoon we meet up with friends and have a drink.', pic: '🧹🍹' },
  { w: 'amadou', es: 'Yo los domingos descanso: veo la televisión todo el día. ¡Ja, ja!', en: 'On Sundays I rest: I watch TV all day. Ha ha!', pic: '📺' },
  { w: 'elena', es: '¿Y cómo decís «buenos días» en vuestras lenguas?', en: 'And how do you (all) say "good morning" in your languages?' },
  { w: 'amadou', es: 'En bambara decimos «i ni sɔgɔma». ¡Y en francés, «bonjour»!', en: 'In Bambara we say "i ni sɔgɔma". And in French, "bonjour"!' },
  { w: 'chinedu', es: 'Y en igbo decimos «ụtụtụ ọma».', en: 'And in Igbo we say "ụtụtụ ọma".' },
  { w: 'elena', es: '¿Y tú, {name}? ¿Qué dices por la mañana?', en: 'And you, {name}? What do you say in the morning?', ch: [
    { es: 'Yo digo «buenos días»... ¡ahora siempre en español!', en: 'I say "buenos días"... now always in Spanish!', r: [{ w: 'elena', es: '¡Muy bien! Tú dices «buenos días», como los españoles: ellos dicen «buenos días» hasta la hora de comer. Y cuando no entendéis, ¿qué decís?', en: 'Very good! You say "buenos días", like Spanish people: they say "buenos días" until lunchtime. And when you (all) don\'t understand, what do you say?' }] },
  ] },
  { w: 'wei', es: 'Decimos: «¿Puedes repetir, por favor?».', en: 'We say: "Can you repeat, please?".' },
  { w: 'larissa', es: '¡Y yo nunca digo «no entiendo»! Mis amigas dicen que hablo mucho. Ja, ja.', en: 'And I never say "I don\'t understand"! My friends say I talk a lot. Ha ha.' },
  { w: 'elena', es: 'Y en un bar, ¿qué pedís para desayunar?', en: 'And in a bar, what do you (all) order for breakfast?' },
  { w: 'larissa', es: 'Nosotras pedimos tostadas con tomate. ¡Muy españolas!', en: 'We order toast with tomato. Very Spanish!', pic: '🍞🍅' },
  { w: 'elena', es: 'Muchos españoles piden un café con leche. Mi padre siempre pide churros. ¿Y tú, {name}, qué pides?', en: 'Lots of Spanish people order a white coffee. My dad always orders churros. And you, {name}, what do you order?', ch: [
    { es: 'Pido un café con leche, como los españoles.', en: 'I order a white coffee, like Spanish people.' },
    { es: 'Pido un té y una tostada.', en: 'I order a tea and toast.' },
  ] },
  { w: 'elena', es: 'Y en España, mucha gente fríe la comida con aceite de oliva. ¡Muy rico!', en: 'And in Spain, lots of people fry food in olive oil. Very tasty!', pic: '🫒' },
  { stage: ['class', ['elena', 'h'], 'Los horarios'] },
  { w: 'elena', es: 'Y ahora, los horarios. Hoy traigo unos carteles de verdad. ¿Para qué sirven los horarios? ¡Para no llegar tarde! En España, muchas tiendas cierran a las dos y abren otra vez a las cinco.', en: 'And now, opening hours. Today I\'ve brought some real signs. What are opening hours for? So you aren\'t late! In Spain, lots of shops close at two and open again at five.', pic: '🏪' },
  { w: 'elena', es: 'Los supermercados abren de nueve a nueve. Muchos museos cierran los lunes. Y urgencias está abierto las veinticuatro horas.', en: 'Supermarkets are open from nine to nine. Lots of museums close on Mondays. And A&E is open twenty-four hours.', pic: '🛒🏛️🚑' },
  { w: 'elena', es: 'El centro de salud abre de ocho de la mañana a nueve de la noche. Para el médico, necesitas pedir cita. Y la escuela está abierta desde las nueve hasta las nueve y media de la noche.', en: 'The health centre is open from eight in the morning to nine at night. For the doctor, you need to make an appointment. And the school is open from nine until half past nine at night.', pic: '🏥🏫' },
  { w: 'elena', es: 'Os recomiendo la biblioteca del barrio: es muy tranquila, y los estudiantes pueden estudiar allí gratis.', en: 'I recommend the neighbourhood library to you (all): it\'s very quiet, and students can study there for free.', pic: '📚' },
  { w: 'elena', es: '¿Tienes una pregunta?', en: 'Have you got a question?', ch: [
    { es: '¿A qué hora abre la biblioteca?', en: 'What time does the library open?', tu: 1, r: [{ w: 'elena', es: 'La biblioteca abre de nueve a nueve, de lunes a viernes. ¡Y es gratis!', en: 'The library is open from nine to nine, Monday to Friday. And it\'s free!', pic: '📚' }] },
    { es: '¿A qué hora cierra el supermercado?', en: 'What time does the supermarket close?', r: [{ w: 'elena', es: 'Cierra a las nueve. La biblioteca también: abre de nueve a nueve, de lunes a viernes.', en: 'It closes at nine. The library too: it\'s open from nine to nine, Monday to Friday.', pic: '🛒📚' }] },
  ] },
    { w: 'elena', es: 'Enciendo el ordenador... ¡Mirad! ¿Qué está abierto? Tú eliges, {name}.', en: 'I\'m turning on the computer... Look (all of you)! What is open? You choose, {name}.', pic: '💻' },
  { run: 'horarios' },
  { stage: ['class', ['elena', 'h'], 'Una llamada'] },
  { w: 'elena', es: 'Ahora, una llamada al centro de salud. {name}, tú pides una cita. Yo soy la recepcionista.', en: 'Now, a phone call to the health centre. {name}, you make an appointment. I\'m the receptionist.', pic: '📞' },
  { w: 'elena', es: 'Centro de salud de Lavapiés, buenas tardes. ¿Dígame?', en: 'Lavapiés health centre, good afternoon. How can I help? (formal)', ch: [
    { es: 'Buenas tardes. Quiero pedir una cita, por favor.', en: 'Good afternoon. I\'d like to make an appointment, please.', tu: 1 },
  ] },
  { w: 'elena', es: 'Muy bien. ¿Para qué día?', en: 'Very good. For which day?', ch: [
    { es: '¿Puede ser el martes por la mañana?', en: 'Can it be on Tuesday morning?', tu: 1 },
  ] },
  { w: 'elena', es: 'El martes por la mañana... ¿Puede ser a las nueve y media? ¿Le va bien?', en: 'Tuesday morning... Can it be at half past nine? Does that suit you? (formal)', ch: [
    { es: 'Sí, perfecto. Muchas gracias.', en: 'Yes, perfect. Thank you very much.' },
  ] },
  { w: 'elena', es: '¡Muy bien, {name}! ¿Lo entendéis todos? ¿Lo repito?', en: 'Very good, {name}! Do you all understand it? Shall I repeat it?' },
  { stage: ['class', ['elena', 'bilal', 'wei', 'amadou', 'h'], 'Los deberes'] },
  { w: 'bilal', es: 'Sí, lo entiendo. Pero tú siempre hablas muy rápido, Elena. Ja, ja.', en: 'Yes, I understand it. But you always speak very fast, Elena. Ha ha.' },
  { w: 'elena', es: '¡Es verdad! Lo repito más despacio: «Quiero pedir una cita».', en: 'That\'s true! I\'ll repeat it more slowly: "I\'d like to make an appointment".' },
  { w: 'n', es: 'Elena corrige los deberes.', en: 'Elena corrects the homework.', pic: '📝' },
  { w: 'elena', es: 'Una cosa más: todos los lunes corrijo vuestros deberes. Bilal, aquí escribes «yo ducho»... Es «yo me ducho», ¿vale?', en: 'One more thing: every Monday I correct your homework. Bilal, here you write "yo ducho"... It\'s "yo me ducho", OK?', pic: '📝' },
  { w: 'bilal', es: '¡Ay, sí! Me ducho, te duchas, se ducha... ¡Ahora lo recuerdo bien!', en: 'Oh, yes! Me ducho, te duchas, se ducha... Now I remember it well!' },
  { w: 'elena', es: 'Y tú, Wei, siempre corriges a tus compañeros. ¡Muy bien!', en: 'And you, Wei, always correct your classmates. Very good!' },
  { w: 'elena', es: '¿Y vosotros traducís las palabras? Yo no traduzco: ¡explico con dibujos!', en: 'And do you (all) translate the words? I don\'t translate: I explain with drawings!', pic: '✏️' },
  { w: 'amadou', es: 'Yo a veces traduzco al francés. ¡En Mali hablamos francés!', en: 'I sometimes translate into French. In Mali we speak French!' },
  { w: 'h', es: 'Yo casi nunca traduzco: ¡ahora pienso en español! Bueno... un poco.', en: 'I hardly ever translate: now I think in Spanish! Well... a bit.' },
  { w: 'elena', es: '¡Uy, son las nueve menos diez! La clase termina. ¿Venís todos el miércoles?', en: 'Oh, it\'s ten to nine! The class is over. Are you all coming on Wednesday?', pic: '🕗' },
  { w: 'bilal', es: '¡Sí, venimos! ¡Hasta el miércoles!', en: 'Yes, we\'re coming! See you on Wednesday!' },
  { w: 'h', es: '¡Las nueve menos diez! A las diez, Zeta tiene su cita. ¡Me voy corriendo!', en: 'Ten to nine! At ten, Zeta has her date. I\'m running off!' },
];

// ---------------- Episode 6 · A las diez (platform: Lavapiés at night → the plaza) ----------------
SCRIPTS.w4hugo = [
  { w: 'hugo', es: '¡Hola otra vez! Por la noche, casi siempre toco la guitarra en mi terraza o en la plaza.', en: 'Hi again! At night, I almost always play the guitar on my terrace or in the square.', pic: '🎸' },
  { w: 'hugo', es: 'A veces la gente me da dinero. Y a veces me dice: «¡Silencio!». Ja, ja.', en: 'Sometimes people give me money. And sometimes they say: "Quiet!". Ha ha.' },
];
SCRIPTS.w4mercedes = [
  { w: 'mercedes', es: 'Buenas noches. Soy Mercedes. Paseo todas las noches por el barrio, de nueve y media a once.', en: 'Good evening. I\'m Mercedes. I walk around the neighbourhood every night, from half past nine to eleven.', pic: '🌙' },
  { w: 'mercedes', es: 'Me encantan los gatos de Lavapiés. Hay muchos, ¿sabes?', en: 'I love the cats of Lavapiés. There are lots of them, you know?', pic: '🐈' },
];
SCRIPTS.w4nuria = [
  { w: 'nuria', es: '¡Hola, {name}! Esta semana la farmacia está de guardia: abrimos toda la noche.', en: 'Hi, {name}! This week the pharmacy is on duty: we\'re open all night.', pic: '💊' },
  { w: 'nuria', es: 'Trabajo de diez de la noche a nueve de la mañana. ¡Y duermo de día!', en: 'I work from ten at night to nine in the morning. And I sleep during the day!' },
];
SCRIPTS.w4sergio = [
  { w: 'sergio', es: '¡Hola! Saco la basura y me acuesto. Mañana me levanto a las cinco: abro la churrería a las seis.', en: 'Hi! I\'m taking the rubbish out and going to bed. Tomorrow I get up at five: I open the churros shop at six.', pic: '🗑️🥨' },
];
SCRIPTS.w4amparo = [
  { w: 'amparo', es: 'Buenas noches, {name}. Paseo a Toby antes de acostarme. ¡Toby, tranquilo!', en: 'Good evening, {name}. I walk Toby before going to bed. Toby, calm down!', pic: '🐕' },
  { w: 'toby', es: '¡Guau! ¡Guau!', en: 'Woof! Woof!' },
];
SCRIPTS.w4ana2 = [
  { w: 'ana', es: '¡{name}! ¡Aquí! Son las diez menos diez. ¿Vienes? ¡Rápido!', en: '{name}! Over here! It\'s ten to ten. Are you coming? Quick!', pic: '🕙' },
  { w: 'ana', es: '¿Te gusta Lavapiés de noche? ¿Sueles salir de noche?', en: 'Do you like Lavapiés at night? Do you usually go out at night?', ch: [
    { es: 'Sí, me encanta.', en: 'Yes, I love it.', r: [{ w: 'ana', es: '¡A mí también! Después de Zeta, ¿tomamos algo?', en: 'Me too! After Zeta, shall we have a drink?' }] },
    { es: 'No mucho. Prefiero dormir.', en: 'Not much. I prefer sleeping.', r: [{ w: 'ana', es: '¡Ja, ja! Hoy no. Después de Zeta, ¿tomamos algo?', en: 'Ha ha! Not today. After Zeta, shall we have a drink?' }] },
  ] },
  { w: 'ana', es: 'Mira mi ordenador: veo el vídeo de la cámara de Zeta. Pero no sé dónde está exactamente.', en: 'Look at my computer: I can see the video from Zeta\'s camera. But I don\'t know exactly where she is.', pic: '💻' },
  { w: 'ana', es: 'Escucha bien y sigue a Zeta conmigo. ¡Despacio, sin hacer ruido!', en: 'Listen carefully and follow Zeta with me. Slowly, without making any noise!' },
  { w: 'ana', es: '¿Oyes algo?', en: 'Can you hear anything?' },
  { w: 'h', es: 'Sí, oigo un «miau». ¡Es Zeta!', en: 'Yes, I can hear a "meow". It\'s Zeta!' },
  { w: 'n', es: 'Ana se pone el abrigo. ¡Hace frío!', en: 'Ana puts her coat on. It\'s cold!', pic: '🧥' },
];
LEVELS.w4noche = {
  title: 'A las diez', time: 'night', width: 170, exit: 162, exitLabel: '⛲ La plaza', exitNeeds: 'w4ana2',
  exitMsg: '¿Y Zeta? Habla con Ana, en la plaza.',
  intro: [{ w: 'n', es: 'Lavapiés, de noche. Son las nueve y media de la noche. La gente vuelve a casa, cena y tira la basura. Muchos vecinos suelen pasear al perro: se ponen el abrigo, ¡hace frío!', en: 'Lavapiés, at night. It\'s half past nine at night. People go back home, have dinner and put the rubbish out. Lots of neighbours usually walk their dogs: they put their coats on, it\'s cold!' },
    { w: 'n', es: 'Zeta sale a las diez menos cuarto. ¡Corre a la plaza! Y cuidado: ¡en la oscuridad casi siempre te caes!', en: 'Zeta goes out at quarter to ten. Run to the square! And careful: in the dark you almost always fall over!' }],
  signs: [[4, '🌙 Lunes · 21:30'], [16, '🕤 Son las nueve y media.'], [30, '🍕 Pizzería: hasta las 24 h'], [44, '💊 Farmacia de guardia: 24 horas'],
    [58, '🕤 Son las diez menos veinticinco.'], [72, '🛒 Supermercado: de 9 a 21 h'], [86, '🕘 Son las diez menos veinte.'], [100, '🗑️ Tirar la basura: de 20 a 22 h'],
    [114, '🕘 Son las diez menos cuarto.'], [126, '🍺 Bar: desde las 20 hasta las 2 h'], [138, '🎬 La película comienza a las 22:15'], [148, '🕙 Son las diez menos diez.'], [158, '⛲ Plaza de Lavapiés ➜']],
buildings: [[8, 7, 5, 'Nº 12', '#5b2c6f'], [26, 8, 6, 'PIZZERÍA', '#34495e'], [40, 8, 6, 'FARMACIA', '#1e8449'], [66, 10, 6, 'SUPERMERCADO', '#424949'],
    [122, 8, 5, 'BAR', '#784212'], [146, 10, 5, 'PLAZA', '#283747']],
  npcs: [[12, 'hugo', 'w4hugo'], [24, 'vecina', 'w4amb0'], [36, 'mercedes', 'w4mercedes'], [50, 'nuria', 'w4nuria'], [62, 'vecino', 'w4amb1'], [78, 'sergio', 'w4sergio'],
    [92, 'vecina2', 'w4amb2'], [106, 'amparo', 'w4amparo'], [134, 'vecino', 'w4amb3'], [152, 'ana', 'w4ana2']],
  q: [[16, 10, 'coin'], [17, 10, 'cenar'], [44, 10, 'acostarse'], [45, 10, 'coin'], [66, 10, 'el tiempo libre'], [67, 10, 'coin'], [104, 10, 'coin'], [105, 10, 'descansar'],
    [118, 9, 'dormir'], [119, 9, 'coin']],
  plats: [[76, 11, 3, 'p'], [80, 8, 3, 'p'], [84, 5, 7, 'p'], [130, 11, 3, 'p']],
  steps: [[142, 3]],
  stickers: [[28, 12, 'tirar la basura'], [56, 12, 'abierto / cerrado'], [82, 3, 'urgencias'], [86, 3, 'volver a casa'], [108, 12, 'quedar con amigos'], [138, 9, 'tomar algo'], [150, 12, 'ver la televisión']],
  coins: [[20, 12, 3], [81, 4, 2], [88, 4, 2], [126, 12, 3]],
  gaps: [[20, 2], [62, 2], [94, 3], [134, 2]],
  enemies: [32, 58, 92, 116, 138],
  zeta: [26, 92, 148],
};
SCRIPTS.w4end = [
  { stage: ['night', ['ana', 'h']] },
  { run: 'boss4' },
  { stage: ['night', ['ana', 'h', 'z'], 'Plaza de Lavapiés'] },
  { w: 'n', es: 'La plaza de Lavapiés. Son las diez en punto. Al lado de la fuente, debajo de un árbol, hay dos gatos.', en: 'The plaza de Lavapiés. It\'s ten o\'clock sharp. Next to the fountain, under a tree, there are two cats.', pic: '⛲🌳' },
  { w: 'n', es: 'Una gata gris con un calcetín... y un gato negro.', en: 'A grey cat with a sock... and a black cat.', pic: '🐈🧦🐈‍⬛' },
  { w: 'ana', es: '¡Despacio! Si corres, se van.', en: 'Slowly! If you run, they\'ll leave.' },
  { w: 'n', es: 'El gato negro es muy grande y tiene los ojos amarillos. Es delgado, tiene unos bigotes muy largos y lleva un collar azul.', en: 'The black cat is very big and has yellow eyes. He\'s slim, has very long whiskers and wears a blue collar.', pic: '🐈‍⬛' },
  { w: 'n', es: 'El gato negro mira a {name}. En el collar hay una chapa. En la chapa pone: «EQUIS».', en: 'The black cat looks at {name}. On the collar there\'s a tag. The tag says: "EQUIS".', pic: '🏷️', clue: 'w4c3' },
  { w: 'h', es: '¿Equis? ¡Como la letra X! ¡Y Zeta, como la letra Z!', en: 'Equis? Like the letter X! And Zeta, like the letter Z!' },
  { w: 'ana', es: '¡Qué nombres! ¡Y qué gato tan guapo! No es feo... ¡es muy elegante! ¿De quién es? ¿Dónde vive?', en: 'What names! And what a handsome cat! He isn\'t ugly... he\'s very elegant! Whose cat is he? Where does he live?' },
  { w: 'n', es: 'El gato negro salta y... ¡adiós! Corre por la calle y desaparece.', en: 'The black cat jumps and... bye! He runs down the street and disappears.', pic: '🐈‍⬛💨' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'h', es: '¡Uy! ¡Casi me caigo! ¡Zeta, ven aquí, con tu calcetín! ¡Qué gata!', en: 'Oops! I nearly fell over! Zeta, come here, with your sock! What a cat!' },
  { w: 'ana', es: 'Mira el vídeo: todas las noches, Zeta y Equis se encuentran aquí, a las diez. ¡Es su cita!', en: 'Look at the video: every night, Zeta and Equis meet here, at ten. It\'s their date!', pic: '💻' },
  { w: 'h', es: '¿Y qué hacen? ¿Por qué coge cosas Zeta? ¡No lo entiendo!', en: 'And what do they do? Why does Zeta take things? I don\'t understand it!' },
  { w: 'ana', es: 'No sé. ¡Es un misterio! Pero el vídeo no miente: Zeta tiene un amigo.', en: 'I don\'t know. It\'s a mystery! But the video doesn\'t lie: Zeta has a friend.' },
  { w: 'n', es: '¡Plic, plic! Empieza a llover. ¡Llueve mucho!', en: 'Pitter-patter! It starts to rain. It\'s pouring!', pic: '🌧️' },
  { stage: ['flat', ['irene', 'h', 'z'], 'El salón'] },
  { w: 'irene', es: '¡Hola! ¡Uy, qué mojad{o|a} estás! ¡Y Zeta también!', en: 'Hi! Oh, you\'re so wet! And Zeta too!', pic: '💧' },
  { w: 'irene', es: 'Tranquil{o|a}: te quitas los zapatos, te pones el pijama... ¡y a la cama!', en: 'Don\'t worry: take your shoes off, put your pyjamas on... and off to bed!' },
  { w: 'irene', es: '¿Te duchas antes de acostarte? ¡Con agua caliente, por favor!', en: 'Are you having a shower before going to bed? With hot water, please!' },
  { w: 'h', es: 'Me quito los zapatos y me pongo el pijama. ¡Parezco {un gato mojado|una gata mojada}! ¡Achís!', en: 'I take my shoes off and put my pyjamas on. I look like a wet cat! Atchoo!', pic: '🥿🛌' },
  { w: 'n', es: 'Zeta come mucho y duerme en el sofá. Duerme y sueña con pescado... ¡y con Equis!', en: 'Zeta eats a lot and sleeps on the sofa. She sleeps and dreams about fish... and about Equis!', pic: '🐈💤' },
  { stage: ['night', ['h', 'z']] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Hoy es lunes: un día normal... ¡pero no muy normal!', en: 'Today is Monday: a normal day... but not very normal!' },
  { w: 'h', es: 'Por la mañana, Irene se ducha, se viste y se peina muy rápido.', en: 'In the morning, Irene has a shower, gets dressed and combs her hair very fast.' },
  { w: 'h', es: 'En el vídeo de Ana, Zeta se despierta a las siete, desayuna pescado y sale por la ventana.', en: 'In Ana\'s video, Zeta wakes up at seven, has fish for breakfast and goes out of the window.' },
  { w: 'h', es: 'Zeta coge el metro sola: ¡de Lavapiés a Sol!', en: 'Zeta takes the metro on her own: from Lavapiés to Sol!' },
  { w: 'h', es: 'En la Plaza Mayor, Jorge hace un programa de televisión. Tom y Kate se levantan a las siete y Leo juega al fútbol los martes.', en: 'In the Plaza Mayor, Jorge is making a TV programme. Tom and Kate get up at seven and Leo plays football on Tuesdays.' },
  { w: 'h', es: 'Por la tarde, Irene y yo hacemos un horario de tareas: ella friega los platos y yo paso la aspiradora.', en: 'In the afternoon, Irene and I make a chores timetable: she washes the dishes and I vacuum.' },
  { w: 'h', es: 'Los domingos, Irene tiende la ropa en la terraza... ¡y Zeta coge calcetines!', en: 'On Sundays, Irene hangs the washing out on the roof terrace... and Zeta takes socks!' },
  { w: 'h', es: 'En clase, Elena dice: «Los españoles cenan muy tarde». ¡Y meriendan!', en: 'In class, Elena says: "Spanish people have dinner very late". And they have an afternoon snack!' },
  { w: 'h', es: 'A las diez, en la plaza de Lavapiés, Zeta se encuentra con un gato negro: Equis.', en: 'At ten, in the plaza de Lavapiés, Zeta meets a black cat: Equis.' },
  { w: 'h', es: '¿De quién es Equis? ¿Y por qué Zeta coge cosas? Un anuncio, una bufanda, un calcetín...', en: 'Whose cat is Equis? And why does Zeta take things? An advert, a scarf, a sock...' },
  { w: 'h', es: 'Ahora me lavo los dientes y me acuesto. ¡Achís! Creo que estoy mal{o|a}...', en: 'Now I\'m brushing my teeth and going to bed. Atchoo! I think I\'m ill...' },
  { w: 'n', es: 'Y ahora, tú. ¿Cómo es tu día? Escribe tu diario.', en: 'And now, you. What\'s your day like? Write your diary.', pic: '📔' },
  { run: 'diario4' },
  { w: 'n', es: 'Fin del Mundo 4. ¡Muy bien, {name}! Próximo: Mundo 5, «Nuestra salud».', en: 'End of World 4. Well done, {name}! Next: World 5, "Our health".', pic: '🏆' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords) ----------------
const W4_AMBIENT = [
  { w: 'vecino', es: 'Todos los días cojo el metro a las ocho. ¡Siempre hay mucha gente!', en: 'Every day I take the metro at eight. There are always lots of people!' },
  { w: 'vecina', es: 'Llevo a mis hijos al colegio y después voy a la oficina.', en: 'I take my children to school and then I go to the office.' },
  { w: 'paseante', es: 'Perdona, ¿qué hora es? ¡Uf, llego tarde al trabajo!', en: 'Excuse me, what time is it? Phew, I\'m late for work!' },
  { w: 'paseante2', es: 'Soy profesora. Mis alumnos son muy simpáticos, pero hablan mucho.', en: 'I\'m a teacher. My pupils are very nice, but they talk a lot.' },
  { w: 'vecino', es: 'Mi piso es pequeño, pero tiene mucha luz. ¡Me encanta!', en: 'My flat is small, but it has lots of light. I love it!' },
  { w: 'vecina', es: 'Necesito comprar pan. ¿La panadería está abierta?', en: 'I need to buy bread. Is the bakery open?' },
  { w: 'paseante', es: 'Mi hermana vive en Barcelona. Habla catalán y español.', en: 'My sister lives in Barcelona. She speaks Catalan and Spanish.' },
  { w: 'paseante2', es: 'Hoy llevo un abrigo y una bufanda. ¡Tengo frío!', en: 'Today I\'m wearing a coat and a scarf. I\'m cold!' },
  { w: 'vecino', es: 'Busco la farmacia. ¿Está cerca o lejos?', en: 'I\'m looking for the pharmacy. Is it near or far?' },
  { w: 'vecina', es: 'Mi marido es alto y moreno. Siempre lleva gafas.', en: 'My husband is tall and dark-haired. He always wears glasses.' },
  { w: 'paseante', es: 'Mi móvil no tiene batería. ¡Qué desastre!', en: 'My phone has no battery. What a disaster!' },
  { w: 'paseante2', es: 'Los lunes voy al gimnasio después de trabajar.', en: 'On Mondays I go to the gym after work.' },
  { w: 'vecino', es: 'Me gusta mucho el fútbol. Los domingos veo el partido en el bar.', en: 'I really like football. On Sundays I watch the match in the bar.' },
  { w: 'vecina', es: 'Vivo en el tercer piso, al lado del ascensor.', en: 'I live on the third floor, next to the lift.' },
  { w: 'paseante', es: 'El metro está a cinco minutos a pie, a la derecha.', en: 'The metro is five minutes on foot, on the right.' },
  { w: 'paseante2', es: 'Mi abuela tiene ochenta años y todavía cocina para toda la familia.', en: 'My grandma is eighty and she still cooks for the whole family.' },
  { w: 'vecina2', es: 'Buenas noches. Mi perro no quiere dormir. ¡Siempre quiere pasear!', en: 'Good evening. My dog doesn\'t want to sleep. He always wants to go for a walk!' },
  { w: 'vecina2', es: 'Mi nieta estudia inglés y francés. ¡Es muy inteligente!', en: 'My granddaughter studies English and French. She\'s very clever!' },
  { w: 'vecina2', es: 'En mi casa hay un sofá muy cómodo y una tele muy grande.', en: 'In my house there\'s a very comfy sofa and a very big TV.' },
  { w: 'vecino', es: 'Mi novia es muy simpática y muy habladora.', en: 'My girlfriend is very nice and very talkative.' },
  { w: 'vecina', es: '¿Hay un supermercado cerca? Necesito leche y huevos.', en: 'Is there a supermarket nearby? I need milk and eggs.' },
  { w: 'vecina2', es: '¿Cómo se dice «laundry» en español? ¡Ah, sí! «La colada».', en: 'How do you say "laundry" in Spanish? Ah, yes! "La colada".' },
];
const W4_AMB_SLOTS = ['w4amb0', 'w4amb1', 'w4amb2', 'w4amb3'];
// fills SCRIPTS.w4amb0..3 for one level: lines with your due / tapped words first, the rest at random
function w4Ambient(level) {
  const focus = getFocusWords(8);
  const slots = LEVELS[level].npcs.filter(n => /^w4amb/.test(n[2]));
  const pool = W4_AMBIENT.filter(l => slots.some(n => n[1] === l.w));
  const scored = shuffle(pool).map(l => { const hit = focusHit(l.es, focus); return { l, hit, s: hit ? 1 : 0 }; }).sort((a, b) => b.s - a.s);
  slots.forEach(([, id, key], i) => {
    const mine = scored.filter(x => x.l.w === id), x = mine[i % mine.length] || scored[i % scored.length];
    SCRIPTS[key] = [{ w: id, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W4_AMB_SLOTS.forEach((k, i) => { SCRIPTS[k] = [{ w: W4_AMBIENT[i].w, es: W4_AMBIENT[i].es, en: W4_AMBIENT[i].en }]; });

// ---------------- episodes (map) ----------------
const WORLD4 = {
  n: 4, unit: 4, es: 'Mundo 4 · Un día normal', en: 'World 4 · A normal day',
  episodes: [
    { id: 'w4e1', es: 'El vídeo', en: 'The video', icon: '📹', x: 10, y: 56,
      play(done) { Stage.set('flat', ['irene', 'h', 'z']); Dialogue.run(SCRIPTS.w4e1, done); } },
    { id: 'w4e2', es: 'Por la mañana', en: 'In the morning', icon: '🚇', x: 25, y: 24,
      play(done) { w4Ambient('w4manana'); Game.setScene(PlatformScene(LEVELS.w4manana, done)); } },
    { id: 'w4e3', es: 'La encuesta', en: 'The survey', icon: '🎤', x: 40, y: 56,
      play(done) { Stage.set('plaza', ['jorge', 'h']); Dialogue.run(SCRIPTS.w4e3, done); } },
    { id: 'w4e4', es: 'Las tareas', en: 'The chores', icon: '🧹', x: 55, y: 24,
      play(done) { Stage.set('flat', ['irene', 'h', 'z']); Dialogue.run(SCRIPTS.w4e4, done); } },
    { id: 'w4e5', es: 'La clase', en: 'The class', icon: '🕖', x: 71, y: 56,
      play(done) { Stage.set('class', ['elena', 'h']); Dialogue.run(SCRIPTS.w4e5, done); } },
    { id: 'w4e6', es: 'A las diez', en: 'At ten', icon: '🌙', x: 87, y: 24,
      play(done) { w4Ambient('w4noche'); Game.setScene(PlatformScene(LEVELS.w4noche, () => (UI.clear(), Dialogue.run(SCRIPTS.w4end, () => { SAVE.gems[4] = true; persist(); done(); Screens.gem(4); })))); } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  texts() {
    const out = [];
    const V = W4_VIDEO; out.push([V.intro, V.who, 'video'], [V.end, V.who, 'video']); for (const c of V.cards) out.push([c.es, V.who, 'video']);
    for (const E of [W4_QUIEN, W4_HORARIOS]) {
      out.push([E.intro, E.who, 'escena'], [E.end, E.who, 'escena']);
      for (const R of E.rounds) { out.push([R.say, E.who, 'escena'], [R.yes, E.who, 'escena']); for (const t of R.things) for (const l of t.sign || []) out.push([l, null, 'escena']); }
    }
    const H = W4_HORARIO; out.push([H.intro, H.who, 'horario'], [H.end, H.who, 'horario'], [H.days.map(d => d[0]).join(' · ') + ' · ' + H.never[0], null, 'horario']);
    for (const R of H.rounds) out.push([R.say, H.who, 'horario'], [R.yes, H.who, 'horario']);
    return out;
  },
  // sentences only a kit ever says (wrong-answer replies): recorded, not counted as content
  speech() {
    return [[W4_VIDEO.again, W4_VIDEO.who], [W4_QUIEN.wrong, W4_QUIEN.who], [W4_HORARIOS.wrong, W4_HORARIOS.who], [W4_HORARIO.wrong, W4_HORARIO.who]];
  },
  ambient: () => W4_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD4);

Object.assign(INLINE, {
  video: d => Secuencia(W4_VIDEO, d),
  quien4: d => Escena(W4_QUIEN, d),
  horario: d => Horario(W4_HORARIO, d),
  horarios: d => Escena(W4_HORARIOS, d),
});

// ---------------- grammar gem 4 ----------------
GEMS[4] = `
<p class="lead">Everything you used in World 4, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · Irregular present: the vowel changes</h3>
<p>The stem vowel changes in every form <b>except nosotros and vosotros</b>.</p>
<table><tr><th></th><th>o → ue · dormir</th><th>e → ie · empezar</th><th>e → i · pedir</th><th>u → ue · jugar</th></tr>
<tr><td>yo</td><td><i>duermo</i></td><td><i>empiezo</i></td><td><i>pido</i></td><td><i>juego</i></td></tr>
<tr><td>tú</td><td><i>duermes</i></td><td><i>empiezas</i></td><td><i>pides</i></td><td><i>juegas</i></td></tr>
<tr><td>él / ella / usted</td><td><i>duerme</i></td><td><i>empieza</i></td><td><i>pide</i></td><td><i>juega</i></td></tr>
<tr><td>nosotros/as</td><td><i>dormimos</i></td><td><i>empezamos</i></td><td><i>pedimos</i></td><td><i>jugamos</i></td></tr>
<tr><td>vosotros/as</td><td><i>dormís</i></td><td><i>empezáis</i></td><td><i>pedís</i></td><td><i>jugáis</i></td></tr>
<tr><td>ellos / ellas / ustedes</td><td><i>duermen</i></td><td><i>empiezan</i></td><td><i>piden</i></td><td><i>juegan</i></td></tr></table>
<p>Like <b>dormir</b>: <i>vuelvo, puedo, encuentro, cuesta, recuerdo, sueño con, vuelo, almuerzo, me muero de sueño</i>. Like <b>empezar</b>: <i>quiero, prefiero, entiendo, cierro, pienso, pierdo, enciendo, friego, tiendo, riego, recomiendo, meriendo, comienza</i>. Like <b>pedir</b>: <i>repito, sirvo, sigo, elijo, corrijo, se ríe, frío patatas</i>. <b>jugar</b> is the only u → ue.</p>
<h3>2 · Irregular "yo" only</h3>
<p><i>hago · pongo · salgo · traigo · me caigo · oigo · veo · conozco · conduzco · traduzco · parezco · sé · doy</i>. The other forms are regular: <i>haces, pones, sales…</i> (but <b>oír</b>: <i>oigo, oyes, oye, oímos, oís, oyen</i>).</p>
<p><b>Both</b> (irregular yo + vowel change): <i>tengo, tienes</i> · <i>vengo, vienes, viene, venimos, venís, vienen</i> · <i>digo, dices, dice, decimos, decís, dicen</i>.</p>
<h3>3 · Reflexive verbs: the action comes back to you</h3>
<table><tr><th></th><th>ducharse</th><th>ponerse</th><th>vestirse (e → i)</th></tr>
<tr><td>yo</td><td><i>me ducho</i></td><td><i>me pongo</i></td><td><i>me visto</i></td></tr>
<tr><td>tú</td><td><i>te duchas</i></td><td><i>te pones</i></td><td><i>te vistes</i></td></tr>
<tr><td>él / ella / usted</td><td><i>se ducha</i></td><td><i>se pone</i></td><td><i>se viste</i></td></tr>
<tr><td>nosotros/as</td><td><i>nos duchamos</i></td><td><i>nos ponemos</i></td><td><i>nos vestimos</i></td></tr>
<tr><td>vosotros/as</td><td><i>os ducháis</i></td><td><i>os ponéis</i></td><td><i>os vestís</i></td></tr>
<tr><td>ellos / ellas / ustedes</td><td><i>se duchan</i></td><td><i>se ponen</i></td><td><i>se visten</i></td></tr></table>
<p>Also: <i>me levanto, me acuesto</i> (o → ue), <i>me lavo los dientes, me peino, me afeito, me baño, me corto el pelo, me quito los zapatos</i>. Not every verb is reflexive: <i>Me lavo las manos</i>, but <i>Lavo la ropa</i>.</p>
<h3>4 · How often</h3>
<p><i>siempre</i> / <i>todos los días</i> → <i>casi siempre</i> → <i>normalmente</i> → <i>a menudo</i> → <i>a veces</i> → <i>casi nunca</i> → <i>nunca</i>.</p>
<p><i>una vez al día · dos veces a la semana · los martes · los fines de semana · de vez en cuando · una vez cada dos semanas</i>.</p>
<p><b>nunca</b> before the verb, or <b>no</b> + verb + <b>nunca</b>: <i>Nunca plancho.</i> = <i>No plancho nunca.</i> → I never iron.</p>
<h3>5 · Before, after, while, during</h3>
<p><b>antes de / después de + infinitive</b>: <i>Siempre tomo café antes de empezar a trabajar.</i> · <i>Después de trabajar, juego con mis hijos.</i></p>
<p><b>mientras + verb</b>: <i>Mientras me ducho, escucho la radio.</i> · <b>durante + noun</b>: <i>durante la clase</i>.</p>
<h3>6 · soler + infinitive = "usually"</h3>
<table><tr><th>soler (o → ue)</th><th>example</th></tr>
<tr><td>suelo · sueles · suele</td><td><i>Los fines de semana suelo hacer la compra.</i></td></tr>
<tr><td>solemos · soléis · suelen</td><td><i>Los españoles suelen cenar tarde.</i></td></tr></table>
<h3>7 · Times and opening hours</h3>
<p><i>a las siete de la mañana</i> · <i>de nueve a nueve</i> · <i>de lunes a viernes</i> · <i>desde las ocho hasta las dos</i> · <i>¿A qué hora abre?</i> · <i>¿A qué hora cierra?</i></p>
<p><b>Life in Spain:</b> many shops close from two to five; supermarkets are often open from nine to nine; many museums close on Mondays; <i>urgencias</i> (A&amp;E) is open 24 hours; for the <i>centro de salud</i> you ask for an appointment (<i>pedir cita</i>). Meals: <i>el desayuno</i> (early), <i>el almuerzo</i> (a snack at about eleven), <i>la comida</i> (two or three), <i>la merienda</i> (about six), <i>la cena</i> (nine or ten).</p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W4_BAG = [{ id: 'banador', pic: '🩱', x: 14, y: 55 }, { id: 'dicc', pic: '📖', x: 32, y: 55 }, { id: 'pelota', pic: '⚽', x: 50, y: 55 },
  { id: 'bocadillo', pic: '🥪', x: 68, y: 55 }, { id: 'cuaderno', pic: '📓', x: 86, y: 55 }].map(t => Object.assign(t, { size: 2.8 }));
const W4_EXTRAS = {
  clues: [
    { id: 'w4c1', ep: 'w4e1', pic: '🧦', notes: [['En el vídeo, Zeta coge un calcetín de la cuerda de la terraza.', 'In the video, Zeta takes a sock from the washing line on the roof terrace.'], ['El anuncio, la bufanda... y ahora un calcetín. ¿Para qué?', 'The advert, the scarf... and now a sock. What for?']] },
    { id: 'w4c2', ep: 'w4e4', pic: '🐈‍⬛⛲', notes: [['Todas las noches, a las diez, Zeta se encuentra con un gato negro en la plaza.', 'Every night, at ten, Zeta meets a black cat in the square.'], ['Siempre a la misma hora. ¡Es una cita!', 'Always at the same time. It\'s a date!']] },
    { id: 'w4c3', ep: 'w4e6', pic: '🏷️🐈‍⬛', notes: [['El gato negro lleva un collar. En la chapa pone: «EQUIS».', 'The black cat wears a collar. The tag says: "EQUIS".'], ['¿Equis, como la letra X? ¿De quién es?', 'Equis, like the letter X? Whose cat is he?']] },
  ],
  // ⭐ the boss: Ana follows the collar camera at night
  boss: {
    who: 'ana', bg: 'night', face: '💻', blur: true, track: { world: 4 },
    intro: '¡{name}! La cámara de Zeta funciona. ¡Escucha bien y sigue a Zeta!', introEn: '{name}! Zeta\'s camera is working. Listen carefully and follow Zeta!',
    wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.',
    rounds: [
      { scene: 'night', say: 'Zeta suele salir de casa a las diez menos cuarto. Toca el reloj.', en: 'Zeta usually leaves home at quarter to ten. Tap the clock.',
        yes: '¡Eso es! Las diez menos cuarto.', yesEn: 'That\'s it! Quarter to ten.',
        things: [{ id: 'c1', clock: [10, 15], x: 14, y: 50 }, { id: 'c2', clock: [9, 45], x: 38, y: 50, ok: true }, { id: 'c3', clock: [9, 15], x: 62, y: 50 }, { id: 'c4', clock: [10, 45], x: 86, y: 50 }] },
      { scene: 'night', say: 'Después, pasa por delante del único sitio abierto. Está abierto toda la noche.', en: 'Then she walks past the only place that is open. It\'s open all night.',
        yes: '¡Sí! La farmacia de guardia.', yesEn: 'Yes! The pharmacy on duty.',
        things: [{ id: 'pan', pic: '🥖', sign: ['PANADERÍA', 'de 6 a 14 h'], x: 14, y: 50 }, { id: 'super', pic: '🛒', sign: ['SUPERMERCADO', 'de 9 a 21 h'], x: 38, y: 50 },
          { id: 'libros', pic: '📚', sign: ['LIBRERÍA', 'de 10 a 20 h'], x: 62, y: 50 }, { id: 'farma', pic: '💊', sign: ['FARMACIA DE GUARDIA', 'abierta 24 horas'], x: 86, y: 50, ok: true }] },
      { scene: 'night', say: 'A las diez en punto, Zeta siempre está al lado de la fuente, debajo del árbol grande.', en: 'At ten o\'clock sharp, Zeta is always next to the fountain, under the big tree.',
        yes: '¡Ahí está! ¡Y no está sola!', yesEn: 'There she is! And she isn\'t alone!',
        things: [{ id: 'fb', pic: '⛲🌳', size: 2.4, x: 16, y: 55, ok: true }, { id: 'fp', pic: '⛲🌱', size: 2.4, x: 39, y: 55 }, { id: 'bb', pic: '🪑🌳', size: 2.4, x: 62, y: 55 }, { id: 'kb', pic: '🚲🌳', size: 2.4, x: 85, y: 55 }] },
    ],
    end: '¡Corre! ¡Son las diez!', endEn: 'Run! It\'s ten o\'clock!',
  },
  // W4–8: one line, every option exactly 6 words (the whole diary stays 60–70 words)
  diary: {
    title: ['Mi día', 'My day'],
    intro: 'Tu diario: ¿cómo es tu día? Elige una frase.', introEn: 'Your diary: what\'s your day like? Choose one sentence.',
    slots: [
      { id: 'a', opts: [{ es: 'Normalmente me levanto a las siete.', en: 'I usually get up at seven.' },
        { es: 'Normalmente me levanto a las ocho.', en: 'I usually get up at eight.' },
        { es: 'De lunes a viernes madrugo mucho.', en: 'From Monday to Friday I get up very early.' }] },
    ],
  },
  favores: [
    { id: 'w4f1', after: 'w4e3', icon: '🎒', title: ['La mochila de Martina', 'Martina\'s school bag'], who: 'martina', bg: 'flat', cast: ['martina', 'amparo', 'h'], pay: 3,
      intro: [
        { w: 'martina', es: '¡Hola, {name}! Mañana es martes y tengo muchas clases. ¿Me ayudas con la mochila?', en: 'Hi, {name}! Tomorrow is Tuesday and I have lots of lessons. Will you help me with my school bag?', pic: '🎒' },
        { w: 'amparo', es: 'Martina siempre pierde cosas. ¡Como Irene! Ja, ja.', en: 'Martina is always losing things. Like Irene! Ha ha.', ch: [
          { es: '¡Claro! ¿Qué necesitas?', en: 'Of course! What do you need?', r: [{ w: 'martina', es: 'Escucha y toca las cosas para la mochila.', en: 'Listen and tap the things for the bag.' }] }] },
      ],
      kits: [{ kit: 'escena', def: { who: 'martina', bg: 'flat', scene: 'room', face: '🎒', pick: 3,
        wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.', yes: '¡Sí! A la mochila.', yesEn: 'Yes! Into the bag.',
        pool: [
          { say: 'Los martes, después de comer, tengo natación. Necesito el bañador.', en: 'On Tuesdays, after lunch, I have swimming. I need my swimsuit.', target: 'banador' },
          { say: 'Por la mañana tengo inglés. Siempre llevo el diccionario.', en: 'In the morning I have English. I always take the dictionary.', target: 'dicc' },
          { say: 'En el recreo juego al fútbol con mis amigos. ¿Dónde está la pelota?', en: 'At break I play football with my friends. Where\'s the ball?', target: 'pelota' },
          { say: 'Después de clase meriendo en el parque. ¡Mi bocadillo, por favor!', en: 'After school I have a snack in the park. My sandwich, please!', target: 'bocadillo' },
          { say: 'A las doce tengo dibujo. Necesito mi cuaderno.', en: 'At twelve I have art. I need my notebook.', target: 'cuaderno' },
        ].map(R => Object.assign(R, { things: W4_BAG })) } }],
      thanks: [{ w: 'amparo', es: '¡Qué bien! Ya está la mochila. Aquí tienes tres euros.', en: 'Great! The bag is ready. Here are three euros.', pic: '💶' },
        { w: 'martina', es: '¡Gracias! Mañana me levanto a las siete y media... ¡y no pierdo nada!', en: 'Thanks! Tomorrow I\'m getting up at half past seven... and I won\'t lose anything!' }],
      again: [{ w: 'martina', es: '¡Otra vez la mochila! Gracias, {name}.', en: 'The bag again! Thanks, {name}.' }] },
    { id: 'w4f2', after: 'w4e5', icon: '💊', title: ['El cartel de Nuria', 'Nuria\'s sign'], who: 'nuria', bg: 'day', pay: 2,
      intro: [
        { w: 'nuria', es: '¡Hola, {name}! La farmacia tiene un horario nuevo. ¿Me ayudas con el cartel?', en: 'Hi, {name}! The pharmacy has new opening hours. Will you help me with the sign?', pic: '🪧', ch: [
          { es: '¡Claro! ¿Qué pone en el cartel?', en: 'Of course! What does the sign say?', r: [{ w: 'nuria', es: 'Escucha y ordena las palabras. ¡Gracias!', en: 'Listen and put the words in order. Thanks!' }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'nuria', items: [
        { es: 'La farmacia abre de lunes a sábado.', en: 'The pharmacy is open from Monday to Saturday.' },
        { es: 'Abrimos de nueve a nueve.', en: 'We\'re open from nine to nine.' },
        { es: 'Los domingos está cerrada.', en: 'On Sundays it\'s closed.' },
      ] } }],
      thanks: [{ w: 'nuria', es: '¡Perfecto! Ahora la gente sabe a qué hora abrimos. Aquí tienes dos euros.', en: 'Perfect! Now people know what time we open. Here are two euros.', pic: '💶' }],
      again: [{ w: 'nuria', es: '¡Muchas gracias otra vez, {name}!', en: 'Thanks a lot again, {name}!' }] },
  ],
  postcards: [
    { id: 'sol', ep: 'w4e2', place: 'La Puerta del Sol', icon: '🚇', pin: [52, 34], bg: 'metro', cast: ['h', 'z'], es: '¡Hola desde Sol! Zeta coge el metro... ¡sola!', en: 'Hello from Sol! Zeta takes the metro... on her own!' },
    { id: 'plazamayor', ep: 'w4e3', place: 'La Plaza Mayor', icon: '🎥', pin: [42, 40], bg: 'plaza', cast: ['jorge', 'h'], es: 'La Plaza Mayor. ¡Salgo en la tele con Jorge!', en: 'The Plaza Mayor. I\'m on TV with Jorge!' },
    { id: 'plazalav', ep: 'w4e6', place: 'La plaza de Lavapiés', icon: '⛲', pin: [58, 64], bg: 'night', cast: ['h', 'z'], es: 'La plaza de Lavapiés, a las diez de la noche. ¡Zeta tiene una cita!', en: 'The plaza de Lavapiés, at ten at night. Zeta has a date!' },
  ],
};
WORLD4.extras = W4_EXTRAS;
{ const t = WORLD4.texts, s = WORLD4.speech; WORLD4.texts = () => [...t.call(WORLD4), ...extrasTexts(W4_EXTRAS)]; WORLD4.speech = () => [...s.call(WORLD4), ...extrasSpeech(W4_EXTRAS)]; }
INLINE.boss4 = d => Escena(W4_EXTRAS.boss, d);
INLINE.diario4 = d => Diario.build(4, d);

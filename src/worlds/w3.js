// ===== worlds/w3.js: World 3 · ¿Cómo somos? (Unidad 3) — all Spanish lives here =====
// Saturday: Martina's birthday party on the roof terrace with Amparo's whole family. Zeta is famous on Instagram, runs off,
// and people post photos of her all over Madrid. Grammar: ser / tener / llevar (descriptions), adjective agreement,
// gustar / encantar + también / tampoco, querer / preferir. Rules: A1 Spain Spanish, every line has `en`.
'use strict';

Object.assign(CHARS, {
  // Amparo's family
  manolo: { n: 'Manolo', e: '👴🏽', v: 'alvaro_lo', c: '#2471a3' },
  rocio: { n: 'Rocío', e: '👩🏻', v: 'elvira_hi', c: '#ecf0f1' },
  andres: { n: 'Andrés', e: '🧔🏼', v: 'alvaro_hi', c: '#27ae60' },
  nico: { n: 'Nico', e: '👦🏻', v: 'alvaro_hi', c: '#222' },
  luis: { n: 'Luis', e: '👨🏻‍🦱', v: 'alvaro_lo', c: '#7f8c8d' },
  sara: { n: 'Sara', e: '👩🏼‍🦱', v: 'ximena_lo', c: '#c0392b' },
  alba: { n: 'Alba', e: '👧🏼', v: 'ximena_hi', c: '#f1c40f' },
  conchi: { n: 'Conchi', e: '👵🏻', v: 'elvira_lo', c: '#8e44ad' },
  // people in Madrid
  marta: { n: 'Marta', e: '💁🏽‍♀️', v: 'elvira_hi', c: '#e84393' },
  bea: { n: 'Bea', e: '🏃🏻‍♀️', v: 'ximena_hi', c: '#ff69b4' },
  hugo: { n: 'Hugo', e: '👨🏻‍🎤', v: 'alvaro_hi', c: '#34495e' },
  ruben: { n: 'Rubén', e: '🧑🏽', v: 'alvaro_lo', c: '#e67e22' },
  dolores: { n: 'Dolores', e: '👩🏼‍🦳', v: 'elvira_lo', c: '#7d3c98' },
  paseante: { n: 'Paseante', e: '🧑🏾', v: 'alvaro_hi', c: '#16a085' },
  paseante2: { n: 'Paseante', e: '👩🏻‍🦱', v: 'ximena_lo', c: '#d35400' },
  // the crowd at the lake (¿Quién es?)
  clara: { n: 'Clara', e: '👩🏽‍🦱', v: 'ximena_hi' },
  felix: { n: 'Félix', e: '👴🏻', v: 'alvaro_lo' },
  marcos: { n: 'Marcos', e: '👦🏼', v: 'alvaro_hi' },
  nerea: { n: 'Nerea', e: '👩🏻', v: 'elvira_hi' },
  emilio: { n: 'Emilio', e: '🧓🏻', v: 'alvaro_lo' },
  jaime: { n: 'Jaime', e: '🧑🏽‍🦱', v: 'alvaro_hi' },
  oscar: { n: 'Óscar', e: '🧔🏽', v: 'alvaro_lo' },
  ivan: { n: 'Iván', e: '👱🏻‍♂️', v: 'alvaro_hi' },
  pilar: { n: 'Pilar', e: '👱🏼‍♀️', v: 'ximena_lo' },
});

// Instagram posts shown on the phone (Perfil.post)
const W3_POSTS = {
  ana: { user: '@ana_fotos', pic: '🐈🌇', likes: '1.024',
    caption: ['Una gata gris en la terraza. ¡Tiene los ojos verdes!', 'A grey cat on the roof terrace. She has green eyes!'],
    comments: [['@pablo_bar', '¡Es Zeta! ¡Qué guapa!', 'It\'s Zeta! How pretty!'], ['@lola_bombera', '¡Me encantan los gatos grises!', 'I love grey cats!'],
      ['@nico_lavapies', '¿Es la gata de la vecina de mi abuela?', 'Is it my grandma\'s neighbour\'s cat?'], ['@gatos_de_madrid', '¿Y el gato negro?', 'And the black cat?']] },
  retiro: { user: '@ana_fotos', pic: '🐈🌳', likes: '356',
    caption: ['Una gata gris en el Retiro, al lado del lago. ¿Es Zeta?', 'A grey cat in the Retiro, next to the lake. Is it Zeta?'],
    comments: [['@bea_corre', '¡Sí! Está aquí, en el parque. ¡Corre mucho!', 'Yes! She\'s here, in the park. She runs a lot!']] },
  tejado: { user: '@vecina_del_14', pic: '🐈🧣🌙', likes: '89',
    caption: ['Una gata gris con una bufanda roja... ¡en mi tejado!', 'A grey cat with a red scarf... on my roof!'],
    comments: [['@nico_lavapies', '¡Es Zeta! ¡Vamos!', 'It\'s Zeta! Let\'s go!']] },
};

// ---------------- Episode 1 · La foto (the flat, Saturday 09:30) ----------------
SCRIPTS.w3e1 = [
  { stage: ['flat', ['irene', 'h', 'z'], 'El salón'] },
  { w: 'n', es: 'Es sábado. Son las nueve y media de la mañana.', en: 'It\'s Saturday. It\'s half past nine in the morning.' },
  { w: 'irene', es: '¡Buenos días, {name}! Mira mi móvil. ¡Zeta es famosa!', en: 'Good morning, {name}! Look at my phone. Zeta is famous!', pic: '📱', do: () => Perfil.post(W3_POSTS.ana) },
  { w: 'irene', es: 'Es la foto de Ana en Instagram: Zeta en la terraza. ¡Tiene mil «me gusta»!', en: 'It\'s Ana\'s photo on Instagram: Zeta on the roof terrace. It has a thousand likes!' },
  { w: 'irene', es: 'Y mira los comentarios: «¡Qué guapa!», «¡Me encantan los gatos grises!»...', en: 'And look at the comments: "How pretty!", "I love grey cats!"...' },
  { w: 'irene', es: 'Y este comentario: «¿Y el gato negro?». ¿Qué gato negro? ¡En la foto solo hay una gata gris!', en: 'And this comment: "And the black cat?". What black cat? There\'s only a grey cat in the photo!', clue: 'w3c1' },
  { w: 'h', es: '¿Mil «me gusta»? ¡Zeta es una estrella!', en: 'A thousand likes? Zeta is a star!' },
  { w: 'h', es: 'Tengo calor. ¿Puedo abrir la ventana?', en: 'I\'m hot. Can I open the window?', tu: 1 },
  { w: 'irene', es: '¡Claro! Es tu casa. Me encantan los sábados, pero no me gusta nada limpiar. ¡Ja, ja!', en: 'Of course! It\'s your home. I love Saturdays, but I don\'t like cleaning at all. Ha ha!', pic: '🪟' },
  { w: 'irene', es: 'Este fin de semana quiero ir al cine, pero prefiero dormir un poco más. ¡Estoy muy cansada!', en: 'This weekend I want to go to the cinema, but I prefer to sleep a bit more. I\'m very tired!' },
  { w: 'h', es: 'Me encanta el café de los sábados.', en: 'I love Saturday coffee.', pic: '☕', tu: 1 },
  { w: 'irene', es: '¡A mí también! ¿Cuánta leche quieres?', en: 'Me too! How much milk would you like?', ch: [{ es: 'Un poco, gracias.', en: 'A little, thanks.' }] },
  { w: 'irene', es: '¿Y tú? ¿Tienes Instagram?', en: 'And you? Do you have Instagram?', ch: [
    { es: 'No, no tengo cuenta.', en: 'No, I don\'t have an account.', r: [{ w: 'irene', es: '¡Pues vamos a crear una cuenta! Es muy fácil.', en: 'Then let\'s create an account! It\'s very easy.' }] },
    { es: 'No. No me gustan mucho las redes sociales.', en: 'No. I don\'t really like social networks.', r: [{ w: 'irene', es: '¿No? A mí sí. ¡Me encanta Instagram! Venga, vamos a crear una cuenta.', en: 'No? I do. I love Instagram! Come on, let\'s create an account.' }] },
  ] },
  { w: 'irene', es: 'Instagram es una red social: subes fotos y miras las fotos de tus amigos.', en: 'Instagram is a social network: you upload photos and look at your friends\' photos.', do: () => Perfil.show() },
  { w: 'irene', es: 'Primero, tu correo electrónico. Tienes correo, ¿verdad?', en: 'First, your email address. You\'ve got an email address, haven\'t you?', do: () => Perfil.set('mail', 1) },
  { w: 'irene', es: 'Después, tu nombre completo: el nombre y el apellido.', en: 'Then, your full name: first name and surname.', do: () => Perfil.set('full', 1) },
  { w: 'irene', es: 'Instagram pregunta: «¿Cómo te llamas? ¿Cómo te apellidas?». ¡Muchas preguntas!', en: 'Instagram asks: "What\'s your name? What\'s your surname?". So many questions!' },
  { w: 'irene', es: 'Ahora, tu fecha de nacimiento: «¿Cuántos años tienes?».', en: 'Now, your date of birth: "How old are you?".' },
  { w: 'h', es: '¿Mi fecha de nacimiento? ¿Para qué?', en: 'My date of birth? What for?' },
  { w: 'irene', es: 'Para la cuenta. Tranquil{o|a}: no es pública.', en: 'For the account. Don\'t worry: it isn\'t public.', do: () => Perfil.set('birth', 1) },
  { w: 'irene', es: 'Y ahora, la contraseña. ¿Qué contraseña quieres?', en: 'And now, the password. What password do you want?', ch: [
    { es: 'Una contraseña larga, con letras y números.', en: 'A long password, with letters and numbers.', r: [{ w: 'irene', es: '¡Muy bien! Una contraseña larga es una contraseña segura. Y es un secreto, ¿vale?', en: 'Very good! A long password is a safe password. And it\'s a secret, OK?' }] },
    { es: '«Zeta».', en: '"Zeta".', again: true, r: [{ w: 'irene', es: '¿«Zeta»? ¡No, no! Es muy fácil. ¡Todo el barrio conoce a Zeta!', en: '"Zeta"? No, no! It\'s very easy. The whole neighbourhood knows Zeta!' }] },
    { es: '«Uno, dos, tres, cuatro, cinco».', en: '"One, two, three, four, five".', again: true, r: [{ w: 'irene', es: '¡Uf! Esa contraseña también es muy fácil.', en: 'Ugh! That password is very easy too.' }] },
  ] },
  { w: 'irene', es: 'Tu nombre de usuario... ¡con Zeta, claro!', en: 'Your username... with Zeta, of course!', do: () => { Perfil.set('pass', 1); Perfil.set('user', 1); } },
  { w: 'irene', es: 'Ahora, una foto para tu perfil. ¡Mira aquí! Uno, dos y... ¡tres!', en: 'Now, a photo for your profile. Look here! One, two and... three!', pic: '📸', do: () => Perfil.set('photo', 1) },
  { w: 'irene', es: '¡Qué guap{o|a}! Ahora, la descripción: ¿cómo eres?', en: 'How good-looking! Now, the description: what are you like?', ch: [
    { es: 'Soy simpátic{o|a}, divertid{o|a} y un poco tímid{o|a}.', en: 'I\'m friendly, fun and a bit shy.', set: { bio: 'Soy simpátic{o|a}, divertid{o|a} y un poco tímid{o|a}.', bioEn: 'I\'m friendly, fun and a bit shy.' },
      r: [{ w: 'irene', es: '¿Tímid{o|a}? ¡Pues no eres muy tímid{o|a}! Ja, ja.', en: 'Shy? Well, you\'re not very shy! Ha ha.' }] },
    { es: 'Soy trabajador{|a}, puntual y muy ordenad{o|a}.', en: 'I\'m hard-working, punctual and very tidy.', set: { bio: 'Soy trabajador{|a}, puntual y muy ordenad{o|a}.', bioEn: 'I\'m hard-working, punctual and very tidy.' },
      r: [{ w: 'irene', es: '¿Muy ordenad{o|a}? ¡Perfecto! Yo no soy muy ordenada... Ja, ja.', en: 'Very tidy? Perfect! I\'m not very tidy... Ha ha.' }] },
    { es: 'Soy alegre, sociable y bastante hablador{|a}.', en: 'I\'m cheerful, sociable and quite talkative.', set: { bio: 'Soy alegre, sociable y bastante hablador{|a}.', bioEn: 'I\'m cheerful, sociable and quite talkative.' },
      r: [{ w: 'irene', es: '¡Es verdad! Y yo también soy muy habladora.', en: 'That\'s true! And I\'m very talkative too.' }] },
  ] },
  { w: 'irene', es: 'Y unas preguntas más: ¿de dónde eres y dónde vives?', en: 'And a few more questions: where are you from and where do you live?', ch: [
    { es: 'Soy {nat} y vivo en Lavapiés, en Madrid.', en: 'I\'m {nat} and I live in Lavapiés, in Madrid.' },
  ] },
  { w: 'irene', es: '¿A qué te dedicas? ¿Qué lenguas hablas?', en: 'What do you do? What languages do you speak?', ch: [
    { es: 'Soy {job}. Hablo un poco de español: ¡me gusta mucho aprender idiomas!', en: 'I\'m a/an {job}. I speak a bit of Spanish: I really like learning languages!' },
  ] },
  { w: 'irene', es: '¿Y qué te gusta hacer?', en: 'And what do you like doing?', ch: [
    { es: 'Me gusta viajar y hacer fotos.', en: 'I like travelling and taking photos.', set: { likes: 'Me gusta viajar y hacer fotos. 📸', likesEn: 'I like travelling and taking photos.' },
      r: [{ w: 'irene', es: '¡A mí también! Me encanta viajar.', en: 'Me too! I love travelling.' }] },
    { es: 'Me encanta escuchar música y bailar.', en: 'I love listening to music and dancing.', set: { likes: 'Me encanta escuchar música y bailar. 🎧', likesEn: 'I love listening to music and dancing.' },
      r: [{ w: 'irene', es: '¡Qué bien! Soy profesora de música... ¡y a mí también me encanta bailar!', en: 'Great! I\'m a music teacher... and I love dancing too!' }] },
    { es: 'Me gusta leer y navegar por internet.', en: 'I like reading and surfing the internet.', set: { likes: 'Me gusta leer y navegar por internet. 📚', likesEn: 'I like reading and surfing the internet.' },
      r: [{ w: 'irene', es: '¿Navegar por internet? ¡A mí también, todo el día! Ja, ja.', en: 'Surfing the internet? Me too, all day! Ha ha.' }] },
    { es: 'No me gusta nada madrugar.', en: 'I don\'t like getting up early at all.', set: { likes: 'No me gusta nada madrugar. 😴', likesEn: 'I don\'t like getting up early at all.' },
      r: [{ w: 'irene', es: '¡A mí tampoco! Pero hoy es sábado: ¡no madrugamos!', en: 'Me neither! But today is Saturday: we don\'t get up early!' }] },
  ] },
  { w: 'irene', es: '¡Ya está! Ahora tienes una cuenta. Mira tu perfil. ¿A que te encanta?', en: 'That\'s it! Now you have an account. Look at your profile. You love it, don\'t you?', do: () => Perfil.set('done', 1) },
  { w: 'h', es: '¡Qué bien! Ahora sigo a Ana... ¡y a ti!', en: 'Great! Now I\'ll follow Ana... and you!', do: () => Perfil.set('follow', 2) },
  { w: 'irene', es: 'Mira: Ana, Pablo y Elena también tienen cuenta. Lee sus perfiles.', en: 'Look: Ana, Pablo and Elena have accounts too. Read their profiles.', pic: '📱' },
  { w: 'n', es: 'Pablo: «Camarero en el Bar Pablo. Soy muy trabajador y puntual. ¡Me encanta el fútbol!»', en: 'Pablo: "Waiter at Bar Pablo. I\'m very hard-working and punctual. I love football!"' },
  { w: 'n', es: 'Ana: «Fotógrafa portuguesa en Madrid. Soy creativa y un poco aventurera. Me encanta viajar y conocer gente.»', en: 'Ana: "Portuguese photographer in Madrid. I\'m creative and a bit adventurous. I love travelling and meeting people."' },
  { w: 'n', es: 'Elena: «Profesora de español. Soy optimista y muy abierta. Me interesan el arte y las películas.»', en: 'Elena: "Spanish teacher. I\'m optimistic and very open. I\'m interested in art and films."' },
  { w: 'irene', es: '¿Y mi perfil? «Profesora de música. Soy alegre y tolerante, pero no muy ordenada. ¡Me encanta escuchar música!»', en: 'And my profile? "Music teacher. I\'m cheerful and tolerant, but not very tidy. I love listening to music!"' },
  { w: 'irene', es: '¡Es verdad! No soy muy ordenada. Ja, ja.', en: 'It\'s true! I\'m not very tidy. Ha ha.' },
  { w: 'n', es: '¡Din, don! Alguien llama a la puerta.', en: 'Ding dong! Someone is at the door.', do: () => Perfil.hide() },
  { stage: ['flat', ['amparo', 'toby', 'irene', 'h', 'z'], 'El salón'] },
  { w: 'amparo', es: '¡Buenos días, {vecinos|vecinas}! Esta tarde es la fiesta de Martina, en la terraza, a las seis.', en: 'Good morning, neighbours! This afternoon is Martina\'s party, on the roof terrace, at six.' },
  { w: 'amparo', es: 'Hoy cumple nueve años. ¡Viene toda la familia: mi marido, mis hijos, mis nietos...!', en: 'She turns nine today. The whole family is coming: my husband, my children, my grandchildren...!', pic: '🎂' },
  { w: 'amparo', es: 'Y {vosotros|vosotras} también venís, ¿verdad? ¡Con vuestros amigos!', en: 'And you (both) are coming too, aren\'t you? With your friends!' },
  { w: 'irene', es: '¡Claro! Nos encantan las fiestas.', en: 'Of course! We love parties.' },
  { w: 'amparo', es: '¡Ya sé que os encantan las fiestas! Ja, ja.', en: 'I know you (both) love parties! Ha ha.' },
  { w: 'amparo', es: '¿Os gusta la tarta de chocolate? A Martina le encanta. ¡Y a mis nietos les encantan los gatos!', en: 'Do you (both) like chocolate cake? Martina loves it. And my grandchildren love cats!', pic: '🎂🐈' },
  { w: 'irene', es: '¡Sí! Nos gusta mucho.', en: 'Yes! We like it a lot.' },
  { w: 'amparo', es: '¿Podéis venir a las seis menos cuarto, para ayudar? ¿Estáis en casa esta tarde? ¿Tenéis planes?', en: 'Can you (both) come at quarter to six, to help? Are you at home this afternoon? Have you got plans?' },
  { w: 'irene', es: 'Estamos aquí y no tenemos planes. ¡Preferimos la fiesta!', en: 'We\'re here and we haven\'t got any plans. We prefer the party!' },
  { w: 'irene', es: 'Queremos ayudar, Amparo. ¡Vamos a las seis menos cuarto!', en: 'We want to help, Amparo. We\'ll come at quarter to six!' },
  { w: 'amparo', es: 'Pero Toby prefiere estar en casa: no le gustan nada las fiestas.', en: 'But Toby prefers to stay at home: he doesn\'t like parties at all.', pic: '🐕' },
  { w: 'toby', es: '¡Guau! ¡Guau!', en: 'Woof! Woof!' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { stage: ['flat', ['amparo', 'toby', 'irene', 'h'], 'El salón'] },
  { w: 'n', es: 'Zeta sale por la puerta y baja por la escalera. ¡Muy rápido!', en: 'Zeta goes out of the door and down the stairs. Very fast!' },
  { w: 'amparo', es: '¡Ay, Toby! ¡Qué perro! Lo siento mucho, {name}.', en: 'Oh, Toby! What a dog! I\'m really sorry, {name}.' },
  { w: 'irene', es: 'Tranquil{o|a}. Zeta es famosa: la gente sube fotos de Zeta a Instagram.', en: 'Don\'t worry. Zeta is famous: people upload photos of Zeta to Instagram.' },
  { w: 'irene', es: '¡Mira! Una foto nueva de Ana: «Una gata gris en el Retiro».', en: 'Look! A new photo from Ana: "A grey cat in the Retiro".', pic: '📷🌳', do: () => Perfil.post(W3_POSTS.retiro) },
  { w: 'h', es: '¿El Retiro? ¿Qué es?', en: 'The Retiro? What is it?' },
  { w: 'irene', es: 'Es un parque muy grande y muy bonito, en el centro de Madrid. Puedes ir en metro.', en: 'It\'s a very big, very beautiful park in the centre of Madrid. You can go by metro.', pic: '🌳🚇' },
  { w: 'irene', es: '¿Cómo vas al Retiro? ¿Prefieres ir en metro o a pie?', en: 'How will you get to the Retiro? Do you prefer to go by metro or on foot?', ch: [
    { es: 'Voy al Retiro en metro. ¡Es muy rápido!', en: 'I\'ll go to the Retiro by metro. It\'s very fast!' },
  ] },
  { w: 'irene', es: '¿Qué hora es? ¡Uy, son las diez y cuarto! ¡Corre!', en: 'What time is it? Oops, it\'s quarter past ten! Run!' },
  { w: 'irene', es: 'Y después, ¡de compras! Necesitas ropa para la fiesta y un regalo para Martina.', en: 'And then, shopping! You need clothes for the party and a present for Martina.', pic: '🛍️🎁', do: () => Perfil.hide() },
  { w: 'h', es: '¡Vale! ¡Hasta luego!', en: 'OK! See you later!' },
];

// ---------------- Episode 2 · El Retiro (platform, Saturday morning) ----------------
SCRIPTS.w3dolores = [
  { w: 'dolores', es: '¡Hola! Soy Dolores. Tengo ochenta años y paseo por el Retiro todos los días.', en: 'Hello! I\'m Dolores. I\'m eighty and I walk in the Retiro every day.' },
  { w: 'dolores', es: 'Me gusta mucho pasear. Y me encantan los animales: los patos, los perros... ¡y las palomas!', en: 'I really like going for walks. And I love animals: ducks, dogs... and pigeons!', pic: '🦆🐕🕊️' },
  { w: 'dolores', es: '¿A ti te gustan las palomas?', en: 'Do you like pigeons?', ch: [
    { es: 'Sí, me gustan mucho.', en: 'Yes, I like them a lot.', r: [{ w: 'dolores', es: '¿Sí? ¡A mí también! No son antipáticas: ¡son muy simpáticas! Y tú eres muy amable.', en: 'Really? Me too! They aren\'t unfriendly: they\'re very nice! And you\'re very kind.' }] },
    { es: 'No, no me gustan nada.', en: 'No, I don\'t like them at all.', r: [{ w: 'dolores', es: '¿No? Pues a mí sí. ¡Ja, ja!', en: 'No? Well, I do. Ha ha!' }] },
  ] },
  { w: 'dolores', es: 'Mira: hoy llevo mi pañuelo favorito. Es azul, como mis ojos.', en: 'Look: today I\'m wearing my favourite scarf. It\'s blue, like my eyes.', pic: '🧣' },
  { w: 'dolores', es: '¿Una gata gris? Sí, con una chica alta. La chica hace fotos.', en: 'A grey cat? Yes, with a tall girl. The girl is taking photos.' },
];
SCRIPTS.w3bea = [
  { w: 'bea', es: '¡Hola! Soy Bea. Corro aquí todos los sábados. Soy joven y muy deportista: ¡me encanta hacer deporte!', en: 'Hi! I\'m Bea. I run here every Saturday. I\'m young and very sporty: I love doing sport!', pic: '🏃‍♀️' },
  { w: 'bea', es: 'Me gusta madrugar: a las siete ya estoy en el parque.', en: 'I like getting up early: at seven I\'m already in the park.', pic: '⏰' },
  { w: 'bea', es: 'Mira: hoy llevo una camiseta naranja y unas zapatillas nuevas. ¡Son rosas! ¿Te gustan?', en: 'Look: today I\'m wearing an orange T-shirt and new trainers. They\'re pink! Do you like them?', pic: '👟', ch: [
    { es: '¡Sí, me encantan!', en: 'Yes, I love them!', r: [{ w: 'bea', es: '¡Gracias! El rosa es mi color favorito.', en: 'Thanks! Pink is my favourite colour.' }] },
    { es: 'No mucho. Prefiero el azul.', en: 'Not much. I prefer blue.', r: [{ w: 'bea', es: '¿El azul? ¡Ja, ja! Vale, vale.', en: 'Blue? Ha ha! OK, OK.' }] },
  ] },
  { w: 'bea', es: '¿Y tú? ¿Prefieres correr o pasear?', en: 'And you? Do you prefer running or walking?', ch: [
    { es: 'Prefiero correr.', en: 'I prefer running.', r: [{ w: 'bea', es: '¡Genial! El sábado que viene, ¡corremos junt{o|a}s!', en: 'Great! Next Saturday, we\'ll run together!' }] },
    { es: 'Prefiero pasear. Es muy tranquilo.', en: 'I prefer walking. It\'s very relaxing.', r: [{ w: 'bea', es: '¡También está muy bien! Pasear es muy sano.', en: 'That\'s very good too! Walking is very healthy.' }] },
  ] },
  { w: 'bea', es: 'Y los domingos voy de excursión a la sierra con mis amigos.', en: 'And on Sundays I go hiking in the mountains with my friends.', pic: '⛰️' },
];
SCRIPTS.w3pablo = [
  { w: 'pablo', es: '¡{name}! ¡Hola! Los sábados no trabajo. ¡Me encanta el fin de semana!', en: '{name}! Hi! I don\'t work on Saturdays. I love the weekend!' },
  { w: 'pablo', es: 'Mira: hoy llevo chándal y zapatillas de deporte. Juego al fútbol con mis amigos.', en: 'Look: today I\'m wearing a tracksuit and trainers. I play football with my friends.', pic: '⚽' },
  { w: 'pablo', es: '¿Te gusta el fútbol?', en: 'Do you like football?', ch: [
    { es: 'Sí, me encanta.', en: 'Yes, I love it.', r: [{ w: 'pablo', es: '¡A mí también! Un día vamos a ver un partido, ¿vale?', en: 'Me too! One day we\'ll go and watch a match, OK?' }] },
    { es: 'No, no me gusta mucho.', en: 'No, I don\'t like it much.', r: [{ w: 'pablo', es: '¿No? ¡Pues a Zeta sí! Corre detrás de la pelota. Ja, ja.', en: 'No? Well, Zeta does! She runs after the ball. Ha ha.' }] },
  ] },
  { w: 'pablo', es: 'Esta tarde voy a la fiesta de Martina. Amparo es muy generosa: ¡invita a todo el barrio!', en: 'This afternoon I\'m going to Martina\'s party. Amparo is very generous: she\'s inviting the whole neighbourhood!' },
  { w: 'pablo', es: 'Y por la noche, salgo con mis amigos a una discoteca. ¡Me encanta bailar!', en: 'And at night, I\'m going out with my friends to a club. I love dancing!', pic: '🪩' },
];
SCRIPTS.w3hugo = [
  { w: 'hugo', es: '¡Hola! Me llamo Hugo. Soy músico: canto aquí, en el parque, los fines de semana.', en: 'Hi! My name is Hugo. I\'m a musician: I sing here, in the park, at weekends.', pic: '🎸' },
  { w: 'hugo', es: 'Soy alto y delgado, tengo el pelo largo y rizado... ¡y una guitarra vieja y muy fea! Ja, ja.', en: 'I\'m tall and slim, I have long curly hair... and an old, very ugly guitar! Ha ha.' },
  { w: 'hugo', es: 'Soy optimista: ¡un día voy a cantar en un concierto muy grande!', en: 'I\'m optimistic: one day I\'ll sing at a really big concert!' },
  { w: 'hugo', es: '¿Qué música te gusta?', en: 'What music do you like?', ch: [
    { es: 'Me gusta el flamenco.', en: 'I like flamenco.', r: [{ w: 'hugo', es: '¡A mí también! ¡Olé!', en: 'Me too! Olé!' }] },
    { es: 'Me encanta el rock.', en: 'I love rock.', r: [{ w: 'hugo', es: '¡El rock! A mí también me encanta.', en: 'Rock! I love it too.' }] },
    { es: 'No me gusta mucho la música.', en: 'I don\'t like music much.', r: [{ w: 'hugo', es: '¿No? ¡Pues a mí sí! Escucha...', en: 'No? Well, I do! Listen...' }] },
  ] },
  { w: 'hugo', es: '¡Mira! Una gata gris escucha mi música. ¡Le gusta mucho!', en: 'Look! A grey cat is listening to my music. She likes it a lot!', pic: '🐈🎶' },
];
SCRIPTS.w3elena = [
  { w: 'elena', es: '¡{name}! ¡Buenos días! Mira: en el Palacio de Cristal hay una exposición de arte.', en: '{name}! Good morning! Look: in the Crystal Palace there\'s an art exhibition.', pic: '🖼️' },
  { w: 'elena', es: 'Me encanta el arte. Los sábados voy a un museo o al cine.', en: 'I love art. On Saturdays I go to a museum or to the cinema.' },
  { w: 'elena', es: 'Y me encanta aprender idiomas: ahora estudio italiano.', en: 'And I love learning languages: now I\'m studying Italian.' },
  { w: 'elena', es: '¿Te gusta el arte?', en: 'Do you like art?', ch: [
    { es: 'Sí, me encantan los museos.', en: 'Yes, I love museums.', r: [{ w: 'elena', es: '¡A mí también! En Madrid hay museos muy buenos: el Prado, el Reina Sofía...', en: 'Me too! In Madrid there are very good museums: the Prado, the Reina Sofía...', pic: '🏛️' }] },
    { es: 'No mucho. Prefiero el cine.', en: 'Not much. I prefer the cinema.', r: [{ w: 'elena', es: '¿El cine? ¡Muy bien! En Madrid hay películas en versión original.', en: 'The cinema? Very good! In Madrid there are films in the original language.', pic: '🎬' }] },
  ] },
  { w: 'elena', es: 'Esta tarde voy a la fiesta de Martina con Ana. ¡Hasta luego!', en: 'This afternoon I\'m going to Martina\'s party with Ana. See you later!' },
];
SCRIPTS.w3ruben = [
  { w: 'ruben', es: 'Hola. Soy Rubén. Estos son mis hijos: Leo tiene diez años y Carla, siete.', en: 'Hi. I\'m Rubén. These are my children: Leo is ten and Carla is seven.', pic: '👦🏽👧🏽' },
  { w: 'ruben', es: 'A Leo le encanta el fútbol. A Carla no: ella prefiere nadar.', en: 'Leo loves football. Carla doesn\'t: she prefers swimming.', pic: '⚽🏊' },
  { w: 'ruben', es: 'Leo es muy responsable y Carla es muy tranquila. Mi mujer trabaja los sábados.', en: 'Leo is very responsible and Carla is very calm. My wife works on Saturdays.' },
  { w: 'ruben', es: 'Los domingos vamos de excursión al campo y comemos con los abuelos.', en: 'On Sundays we go on a trip to the countryside and have lunch with the grandparents.', pic: '🌾' },
  { w: 'ruben', es: '¿Tienes hijos?', en: 'Do you have children?', ch: [
    { es: 'No, no tengo hijos. ¡Tengo una gata!', en: 'No, I don\'t have children. I have a cat!', r: [{ w: 'ruben', es: '¡Ja, ja! Una gata también es familia.', en: 'Ha ha! A cat is family too.' }] },
    { es: 'Sí, tengo hijos.', en: 'Yes, I have children.', r: [{ w: 'ruben', es: '¡Qué bien! ¿Y les gusta el fútbol?', en: 'Great! And do they like football?' }] },
  ] },
];
SCRIPTS.w3kenji = [
  { w: 'kenji', es: '¡Hola, {name}! Soy Kenji, el maestro del colegio. ¿Qué tal?', en: 'Hi, {name}! I\'m Kenji, the teacher from the primary school. How are you?' },
  { w: 'kenji', es: 'Los fines de semana voy de excursión al campo con mi novia, Yumi.', en: 'At weekends I go on trips to the countryside with my girlfriend, Yumi.', pic: '🥾🌾' },
  { w: 'kenji', es: 'Hoy paseamos por el Retiro. Mira: ¡Yumi lleva un sombrero muy grande y gafas de sol! Ja, ja.', en: 'Today we\'re walking in the Retiro. Look: Yumi is wearing a very big hat and sunglasses! Ha ha.', pic: '👒🕶️' },
  { w: 'kenji', es: 'Yumi es japonesa, como yo. Es castaña y tiene el pelo muy largo.', en: 'Yumi is Japanese, like me. She has very long brown hair.' },
  { w: 'kenji', es: 'Yo prefiero el campo: hay poca gente y mucho silencio.', en: 'I prefer the countryside: there are few people and lots of silence.' },
];
SCRIPTS.w3fatou = [
  { w: 'fatou', es: '¡Hola, {name}! Hoy no trabajo: ¡tomo el sol en el parque!', en: 'Hi, {name}! I\'m not working today: I\'m sunbathing in the park!', pic: '🌞' },
  { w: 'fatou', es: 'Me gusta mucho la playa, pero en Madrid no hay playa. ¡Ja, ja!', en: 'I really like the beach, but there\'s no beach in Madrid. Ha ha!', pic: '🏖️' },
  { w: 'fatou', es: 'Este año quiero viajar a Senegal para ver a mis padres y a mis hermanos.', en: 'This year I want to travel to Senegal to see my parents and my brothers and sisters.', pic: '✈️' },
];
SCRIPTS.w3lucia = [
  { w: 'lucia', es: '¡Buenos días! ¿{name}? Soy Lucía, la policía. Hoy no llevo uniforme: ¡es sábado!', en: 'Good morning! {name}? I\'m Lucía, the police officer. I\'m not wearing my uniform today: it\'s Saturday!' },
  { w: 'lucia', es: 'Mire: este es mi marido, Juan, y estos son mis hijos. Vamos en bici por el parque.', en: 'Look: this is my husband, Juan, and these are my children. We\'re cycling in the park. (formal)', pic: '🚲👨‍👩‍👧‍👦' },
  { w: 'lucia', es: '¿Y su gata? ¿Otra vez en la calle? ¡Corra, corra! Ja, ja.', en: 'And your cat? Out in the street again? Run, run! Ha ha. (formal)' },
];
SCRIPTS.w3ana = [
  { w: 'ana', es: '¡{name}! ¡Hola! Hago fotos en el parque. Me encanta hacer fotos de la gente.', en: '{name}! Hi! I\'m taking photos in the park. I love taking photos of people.', pic: '📷' },
  { w: 'ana', es: 'Hace sol: ¡llevo mis gafas de sol! ¿Te gusta el Retiro?', en: 'It\'s sunny: I\'m wearing my sunglasses! Do you like the Retiro?', pic: '😎', ch: [
    { es: 'Sí, me encanta.', en: 'Yes, I love it.', r: [{ w: 'ana', es: '¡A mí también!', en: 'Me too!' }] },
    { es: 'No mucho.', en: 'Not much.', r: [{ w: 'ana', es: '¿No? ¡Pues es muy bonito!', en: 'No? Well, it\'s really beautiful!' }] },
  ] },
  { w: 'ana', es: 'Me encantan los museos, pero no me gusta nada madrugar. ¡Y hoy madrugo para hacer fotos!', en: 'I love museums, but I don\'t like getting up early at all. And today I got up early to take photos!' },
  { w: 'ana', es: 'Mira esta foto: Zeta está aquí, entre dos árboles, a la izquierda del lago, con mucha gente.', en: 'Look at this photo: Zeta is here, between two trees, to the left of the lake, with lots of people.', pic: '🖼️🐈' },
  { w: 'ana', es: 'Y mira el mapa del Retiro: el lago está aquí, lejos de la puerta.', en: 'And look at the map of the Retiro: the lake is here, far from the gate.', pic: '🗺️' },
  { w: 'ana', es: 'Mañana voy de excursión a la sierra con unas amigas.', en: 'Tomorrow I\'m going on a trip to the mountains with some friends.', pic: '⛰️' },
  { w: 'ana', es: 'Ven conmigo al lago. ¡Vamos a buscar a esas personas!', en: 'Come with me to the lake. Let\'s look for those people!' },
];

LEVELS.w3retiro = {
  title: 'El Retiro', time: 'day', width: 196, exit: 188, exitLabel: '🚣 El lago', exitNeeds: 'w3ana',
  exitMsg: '¿Y Zeta? Habla con Ana, la fotógrafa.',
  intro: [{ w: 'n', es: 'El parque del Retiro. Es sábado y hay mucha gente: pasean, corren, hacen deporte...', en: 'Retiro Park. It\'s Saturday and there are lots of people: they walk, run, do sport...' },
    { w: 'n', es: '¿Dónde está Zeta? Habla con la gente. ¡Arriba, en los árboles, hay un lugar secreto!', en: 'Where is Zeta? Talk to people. Up in the trees there\'s a secret place!' }],
  signs: [[4, '🌳 Parque del Retiro'], [31, '🕥 Son las diez y media.'], [50, '🕥 Son las once menos veinticinco.'], [64, '🖼️ Exposición de arte: abierta ➜'], [80, '🕥 Son las once menos veinte.'],
    [90, '🚣 Barcas: de diez a ocho.'], [102, '🚣 Barcas: 6 € · 45 minutos'], [112, '🕦 Son las once menos cuarto.'], [120, '🎸 Concierto en el parque, a las doce.'], [128, '⚽ Fútbol: sí · Perros: sí'],
    [136, '🕦 Son las once menos diez.'], [142, '📚 Biblioteca: desde las diez hasta las dos.'], [150, '🕦 Son las once menos cinco. 🐕 Los perros pueden pasear aquí.'], [160, '🕦 Son las once y media.'], [184, '🚣 El lago ➜']],
  buildings: [[9, 7, 6, 'QUIOSCO', '#f9e79f'], [40, 8, 7, 'CAFETERÍA', '#f0d9b5'], [62, 10, 8, 'PALACIO DE CRISTAL', '#d6eaf8'], [76, 8, 6, 'EXPOSICIÓN', '#e8daef'],
    [103, 7, 6, 'BARCAS', '#aed6f1'], [140, 8, 7, 'BIBLIOTECA', '#fae5d3'], [166, 8, 6, 'HELADERÍA', '#fadbd8']],
  npcs: [[14, 'dolores', 'w3dolores'], [26, 'bea', 'w3bea'], [36, 'pablo', 'w3pablo'], [46, 'paseante', 'w3amb0'], [56, 'hugo', 'w3hugo'], [72, 'elena', 'w3elena'],
    [84, 'paseante2', 'w3amb1'], [96, 'ruben', 'w3ruben'], [110, 'kenji', 'w3kenji'], [122, 'paseante', 'w3amb2'], [134, 'fatou', 'w3fatou'], [150, 'lucia', 'w3lucia'],
    [170, 'paseante2', 'w3amb3'], [181, 'ana', 'w3ana']],
  q: [[18, 10, 'las gafas de sol'], [19, 10, 'coin'], [44, 10, 'la gorra'], [45, 10, 'coin'], [66, 9, 'el sombrero'], [67, 9, 'coin'], [100, 10, 'el bañador'], [101, 10, 'coin'],
    [126, 10, 'las chanclas'], [127, 10, 'las sandalias'], [156, 10, 'coin'], [157, 10, 'el gorro']],
  plats: [[87, 11, 3, 'p'], [91, 8, 3, 'p'], [95, 5, 8, 'p'], [144, 11, 4, 'p']],
  steps: [[176, 3]],
  stickers: [[6, 12, 'el parque'], [50, 12, 'pasear'], [96, 3, 'tomar el sol'], [100, 3, 'el concierto'], [115, 12, 'correr'], [138, 12, 'el fútbol'], [146, 9, 'hacer deporte'], [174, 12, 'los animales']],
  coins: [[33, 12, 3], [97, 4, 3], [108, 11, 3], [164, 12, 3]],
  gaps: [[22, 2], [80, 2], [118, 3], [160, 2]],
  enemies: [30, 64, 92, 128, 168],
  zeta: [32, 116, 178],
};

// ---------------- Episode 3 · ¿Quién es? (the crowd at the lake) ----------------
const W3_CROWD = [
  { id: 'clara', x: 30, y: 2, p: { g: 'f', h: 'tall', hair: '#8b5a2b', len: 'long', curly: true, glasses: true, skin: SKIN[1], top: { t: 'camiseta', c: '#f1c40f' }, bottom: { t: 'pantalones', c: '#2e5090' }, shoes: '#fff' } },
  { id: 'felix', x: 60, y: 40, p: { g: 'm', age: 'old', h: 'tall', b: 'fat', hair: '#bbb', len: 'bald', mous: '#ccc', hat: 'hat', hatC: '#555', skin: SKIN[0], top: { t: 'jersey', c: '#2980b9' }, bottom: { t: 'pantalones', c: '#6e4b33' } } },
  { id: 'marcos', x: 50, y: 2, p: { g: 'm', age: 'kid', hair: '#e8c66a', hat: 'cap', hatC: '#c0392b', skin: SKIN[0], top: { t: 'camiseta', c: '#27ae60' }, bottom: { t: 'pantalones', c: '#2e5090' }, shoes: '#fff' } },
  { id: 'nerea', x: 80, y: 40, p: { g: 'f', hair: '#2b1d14', len: 'long', skin: SKIN[1], top: { t: 'camiseta', c: '#fdfefe' }, bottom: { t: 'falda', c: '#c0392b' } } },
  { id: 'emilio', x: 10, y: 2, p: { g: 'm', age: 'old', h: 'short', hair: '#eee', len: 'bald', beard: '#f2f2f2', scarf: '#27ae60', skin: SKIN[0], top: { t: 'abrigo', c: '#6e4b33' }, bottom: { t: 'pantalones', c: '#444' } } },
  { id: 'jaime', x: 70, y: 2, p: { g: 'm', h: 'short', b: 'fat', hair: '#2b1d14', curly: true, glasses: true, skin: SKIN[2], top: { t: 'camiseta', c: '#e67e22' }, bottom: { t: 'pantalones', c: '#222' } } },
  { id: 'oscar', x: 40, y: 40, p: { g: 'm', h: 'tall', hair: '#2b1d14', beard: true, skin: SKIN[2], top: { t: 'camisa', c: '#fdfefe' }, bottom: { t: 'pantalones', c: '#222' } } },
  { id: 'ivan', x: 20, y: 40, p: { g: 'm', h: 'tall', hair: '#e8c66a', len: 'long', goatee: true, skin: SKIN[0], top: { t: 'camiseta', c: '#222' }, bottom: { t: 'pantalones', c: '#2e5090' } } },
  { id: 'pilar', x: 90, y: 2, p: { g: 'f', h: 'tall', hair: '#e8c66a', glasses: true, skin: SKIN[0], top: { t: 'jersey', c: '#f5a3c7' }, bottom: { t: 'pantalones', c: '#888' } } },
];
const W3_QUIEN = {
  bg: 'park', crowd: W3_CROWD, wrong: 'No, no. Escucha otra vez.', wrongEn: 'No, no. Listen again.',
  rounds: [
    { who: 'ana', target: 'clara', say: 'En mi foto, Zeta está con una chica. Es alta y castaña, tiene el pelo rizado y lleva gafas.', en: 'In my photo, Zeta is with a girl. She\'s tall and has curly brown hair, and she wears glasses.',
      intro: '¡Sí, soy yo! Me llamo Clara. Soy estudiante: me gusta aprender idiomas. ¡Y me encantan los gatos!', introEn: 'Yes, it\'s me! My name is Clara. I\'m a student: I like learning languages. And I love cats!' },
    { who: 'clara', target: 'felix', say: 'Después, la gata va con un señor mayor. Es alto y un poco gordo. Tiene bigote y lleva sombrero.', en: 'Then the cat goes off with an older man. He\'s tall and a bit fat. He has a moustache and wears a hat.',
      intro: 'Buenos días. Soy Félix. Tengo setenta años, pero soy joven por dentro: ¡paseo por aquí todas las mañanas!', introEn: 'Good morning. I\'m Félix. I\'m seventy, but I\'m young at heart: I walk around here every morning!' },
    { who: 'felix', target: 'marcos', say: 'La gata juega con un chico rubio. Es bajo y lleva una gorra roja.', en: 'The cat plays with a blond boy. He\'s short and wears a red cap.',
      intro: '¡Hola! Soy Marcos. Tengo doce años. Me encanta el fútbol... ¡y a la gata también!', introEn: 'Hi! I\'m Marcos. I\'m twelve. I love football... and so does the cat!' },
    { who: 'marcos', target: 'nerea', say: 'La gata corre detrás de una chica morena. Tiene el pelo largo y liso, y lleva una falda roja.', en: 'The cat runs after a dark-haired girl. She has long straight hair and she\'s wearing a red skirt.',
      intro: 'Hola, soy Nerea. Los sábados tomo el sol y leo en el parque. ¡Me encantan las películas románticas!', introEn: 'Hi, I\'m Nerea. On Saturdays I sunbathe and read in the park. I love romantic films!' },
    { who: 'nerea', target: 'emilio', say: 'Ahora la gata está con un señor bajito y delgado. Tiene barba blanca y lleva un abrigo marrón y una bufanda verde.', en: 'Now the cat is with a short, slim man. He has a white beard and is wearing a brown coat and a green scarf.',
      intro: 'Soy Emilio. Soy abuelo: tengo cinco nietos. ¡Y me encantan los animales!', introEn: 'I\'m Emilio. I\'m a grandfather: I have five grandchildren. And I love animals!' },
    { who: 'emilio', target: 'jaime', say: 'Mira: la gata va con un chico gordito. Tiene el pelo rizado, lleva gafas y una camiseta naranja.', en: 'Look: the cat goes off with a chubby young man. He has curly hair and wears glasses and an orange T-shirt.',
      intro: '¡Hola! Me llamo Jaime. Soy un poco tímido... ¡pero me gustan mucho los gatos!', introEn: 'Hi! My name is Jaime. I\'m a bit shy... but I really like cats!' },
    { who: 'jaime', target: 'oscar', say: 'La gata sale del parque. Mi hermano Óscar tiene una foto. Es alto y moreno, y lleva barba, una camisa blanca y pantalones negros.', en: 'The cat leaves the park. My brother Óscar has a photo. He\'s tall and dark-haired, and he has a beard and is wearing a white shirt and black trousers.',
      intro: 'Soy Óscar. Mira mi foto: la gata está delante de una tienda de ropa, en Lavapiés.', introEn: 'I\'m Óscar. Look at my photo: the cat is in front of a clothes shop, in Lavapiés.' },
  ],
};
SCRIPTS.w3e3 = [
  { stage: ['park', ['ana', 'h'], 'El lago'] },
  { w: 'n', es: 'El lago del Retiro. Hay muchas personas: familias, parejas, amigos...', en: 'The lake in the Retiro. There are lots of people: families, couples, friends...', pic: '🚣' },
  { w: 'ana', es: 'En mi foto, Zeta está con una persona. ¿Quién es? Escucha y toca a la persona.', en: 'In my photo, Zeta is with a person. Who is it? Listen and tap the person.' },
  { run: 'busca' },
  { stage: ['park', ['ana', 'h'], 'El lago'] },
  { w: 'ana', es: '¡Muy bien! Óscar tiene una foto de Zeta delante de una tienda de ropa... ¡en Lavapiés!', en: 'Very good! Óscar has a photo of Zeta in front of a clothes shop... in Lavapiés!' },
  { w: 'ana', es: 'Mira: Zeta está debajo de un banco, enfrente de la tienda.', en: 'Look: Zeta is under a bench, opposite the shop.', pic: '🖼️🐈' },
  { w: 'h', es: '¡En mi barrio! Es la tienda de ropa, al lado de la juguetería.', en: 'In my neighbourhood! It\'s the clothes shop, next to the toy shop.' },
  { w: 'ana', es: '¡Corre! Y esta tarde, la fiesta de Martina. ¡Yo hago las fotos!', en: 'Run! And this afternoon, Martina\'s party. I\'m taking the photos!' },
  { w: 'h', es: 'Gracias, Ana. ¡Hasta esta tarde!', en: 'Thanks, Ana. See you this afternoon!' },
];

// ---------------- Episode 4 · La tienda de ropa (Lavapiés, 12:30) ----------------
const W3_SHOP = {
  who: 'marta', thatIs: { el: 'No, ese es', la: 'No, esa es', los: 'No, esos son', las: 'No, esas son' },
  items: [
    { id: 'camiseta-blanca', t: 'camiseta', c: '#fdfefe', name: 'la camiseta blanca', en: 'the white T-shirt', price: 12, cat: 'top', say: 'La camiseta blanca cuesta doce euros. ¡Es muy bonita!', sayEn: 'The white T-shirt costs twelve euros. It\'s very nice!' },
    { id: 'camiseta-roja', t: 'camiseta', c: '#e74c3c', name: 'la camiseta roja', en: 'the red T-shirt', price: 12, cat: 'top', say: 'La camiseta roja cuesta doce euros. ¡El rojo es un color muy alegre!', sayEn: 'The red T-shirt costs twelve euros. Red is a very cheerful colour!' },
    { id: 'camisa-blanca', t: 'camisa', c: '#fdfefe', name: 'la camisa blanca', en: 'the white shirt', price: 25, cat: 'top', say: 'La camisa blanca cuesta veinticinco euros. Es muy elegante.', sayEn: 'The white shirt costs twenty-five euros. It\'s very smart.' },
    { id: 'camisa-azul', t: 'camisa', c: '#5dade2', name: 'la camisa azul', en: 'the blue shirt', price: 25, cat: 'top', say: 'La camisa azul cuesta veinticinco euros. ¿Te gusta el azul?', sayEn: 'The blue shirt costs twenty-five euros. Do you like blue?' },
    { id: 'jersey-verde', t: 'jersey', c: '#27ae60', name: 'el jersey verde', en: 'the green jumper', price: 30, cat: 'top', say: 'El jersey verde cuesta treinta euros. Por la noche, en la terraza, ¡no vas a tener frío!', sayEn: 'The green jumper costs thirty euros. At night, on the roof terrace, you won\'t be cold!' },
    { id: 'jersey-morado', t: 'jersey', c: '#8e44ad', name: 'el jersey morado', en: 'the purple jumper', price: 30, cat: 'top', say: 'El jersey morado cuesta treinta euros. Es un color muy original.', sayEn: 'The purple jumper costs thirty euros. It\'s a very original colour.' },
    { id: 'vestido-verde', t: 'vestido', c: '#27ae60', name: 'el vestido verde', en: 'the green dress', price: 35, cat: 'top', say: 'El vestido verde cuesta treinta y cinco euros. ¡Es precioso!', sayEn: 'The green dress costs thirty-five euros. It\'s gorgeous!' },
    { id: 'vestido-rojo', t: 'vestido', c: '#e74c3c', name: 'el vestido rojo', en: 'the red dress', price: 35, cat: 'top', say: 'El vestido rojo cuesta treinta y cinco euros. ¡Perfecto para una fiesta!', sayEn: 'The red dress costs thirty-five euros. Perfect for a party!' },
    { id: 'camiseta-gato', t: 'camiseta', c: '#8e44ad', print: '🐈', name: 'la camiseta morada con un gato', en: 'the purple T-shirt with a cat', price: 10, cat: 'top', say: 'La camiseta morada con un gato cuesta diez euros. ¡Como Zeta!', sayEn: 'The purple T-shirt with a cat costs ten euros. Like Zeta!' },
    { id: 'camiseta-perro', t: 'camiseta', c: '#f5a3c7', print: '🐕', name: 'la camiseta rosa con un perro', en: 'the pink T-shirt with a dog', price: 10, cat: 'top', say: 'La camiseta rosa con un perro cuesta diez euros. ¡Como Toby! Ja, ja.', sayEn: 'The pink T-shirt with a dog costs ten euros. Like Toby! Ha ha.' },
    { id: 'vaqueros', t: 'vaqueros', c: '#2e5090', name: 'los vaqueros', en: 'the jeans', price: 30, cat: 'bottom', say: 'Los vaqueros cuestan treinta euros. ¡Todo el mundo lleva vaqueros!', sayEn: 'The jeans cost thirty euros. Everybody wears jeans!' },
    { id: 'pantalones-negros', t: 'pantalones', c: '#2c2c2c', name: 'los pantalones negros', en: 'the black trousers', price: 28, cat: 'bottom', say: 'Los pantalones negros cuestan veintiocho euros. Son muy elegantes.', sayEn: 'The black trousers cost twenty-eight euros. They\'re very smart.' },
    { id: 'falda-amarilla', t: 'falda', c: '#f4d03f', name: 'la falda amarilla', en: 'the yellow skirt', price: 20, cat: 'bottom', say: 'La falda amarilla cuesta veinte euros. ¡Qué color tan alegre!', sayEn: 'The yellow skirt costs twenty euros. What a cheerful colour!' },
    { id: 'falda-gris', t: 'falda', c: '#95a5a6', name: 'la falda gris', en: 'the grey skirt', price: 20, cat: 'bottom', say: 'La falda gris cuesta veinte euros. Es muy bonita, con unas botas negras.', sayEn: 'The grey skirt costs twenty euros. It looks very nice with black boots.' },
    { id: 'zapatillas', t: 'zapatillas', c: '#fdfefe', name: 'las zapatillas blancas', en: 'the white trainers', price: 40, cat: 'shoes', say: 'Las zapatillas blancas cuestan cuarenta euros. ¡Para bailar toda la noche!', sayEn: 'The white trainers cost forty euros. For dancing all night!' },
    { id: 'zapatos', t: 'zapatos', c: '#8b5a2b', name: 'los zapatos marrones', en: 'the brown shoes', price: 45, cat: 'shoes', say: 'Los zapatos marrones cuestan cuarenta y cinco euros. Son muy bonitos.', sayEn: 'The brown shoes cost forty-five euros. They\'re very nice.' },
    { id: 'botas', t: 'botas', c: '#222', name: 'las botas negras', en: 'the black boots', price: 50, cat: 'shoes', say: 'Las botas negras cuestan cincuenta euros. ¡A mí me encantan!', sayEn: 'The black boots cost fifty euros. I love them!' },
    { id: 'gafas', t: 'gafas', c: '#111', name: 'las gafas de sol', en: 'the sunglasses', price: 15, cat: 'acc', say: 'Las gafas de sol cuestan quince euros. ¡Qué guap{o|a}!', sayEn: 'The sunglasses cost fifteen euros. You look great!' },
    { id: 'gorra', t: 'gorra', c: '#e67e22', name: 'la gorra naranja', en: 'the orange cap', price: 10, cat: 'acc', say: 'La gorra naranja cuesta diez euros. ¡Es muy divertida!', sayEn: 'The orange cap costs ten euros. It\'s really fun!' },
    { id: 'sombrero', t: 'sombrero', c: '#7f8c8d', name: 'el sombrero gris', en: 'the grey hat', price: 18, cat: 'acc', say: 'El sombrero gris cuesta dieciocho euros. ¡Como un señor del Retiro!', sayEn: 'The grey hat costs eighteen euros. Like a gentleman in the Retiro!' },
    { id: 'bufanda', t: 'bufanda', c: '#f4d03f', name: 'la bufanda amarilla', en: 'the yellow scarf', price: 12, cat: 'acc', say: 'La bufanda amarilla cuesta doce euros. ¡Zeta tiene una bufanda roja! Ja, ja.', sayEn: 'The yellow scarf costs twelve euros. Zeta has a red scarf! Ha ha.' },
    { id: 'corbata-azul', t: 'corbata', c: '#2471a3', name: 'la corbata azul', en: 'the blue tie', price: 15, cat: 'acc', say: 'La corbata azul cuesta quince euros. ¿Una corbata para una fiesta? ¡Vale!', sayEn: 'The blue tie costs fifteen euros. A tie for a party? OK!' },
    { id: 'corbata-roja', t: 'corbata', c: '#c0392b', name: 'la corbata roja', en: 'the red tie', price: 15, cat: 'acc', say: 'La corbata roja cuesta quince euros. ¡Muy elegante!', sayEn: 'The red tie costs fifteen euros. Very smart!' },
    { id: 'guantes-negros', t: 'guantes', c: '#222', name: 'los guantes negros', en: 'the black gloves', price: 15, cat: 'acc', say: 'Los guantes negros cuestan quince euros. ¡Para el frío!', sayEn: 'The black gloves cost fifteen euros. For the cold!' },
    { id: 'cinturon-negro', t: 'cinturon', c: '#222', name: 'el cinturón negro', en: 'the black belt', price: 12, cat: 'belt', say: 'El cinturón negro cuesta doce euros. Va bien con todo.', sayEn: 'The black belt costs twelve euros. It goes with everything.' },
    { id: 'cinturon-marron', t: 'cinturon', c: '#8b5a2b', name: 'el cinturón marrón', en: 'the brown belt', price: 12, cat: 'belt', say: 'El cinturón marrón cuesta doce euros. Es de piel.', sayEn: 'The brown belt costs twelve euros. It\'s leather.' },
    { id: 'guantes-marrones', t: 'guantes', c: '#8b5a2b', name: 'los guantes marrones', en: 'the brown gloves', price: 15, cat: 'acc', say: 'Los guantes marrones cuestan quince euros. Son de piel.', sayEn: 'The brown gloves cost fifteen euros. They\'re leather.' },
  ],
  rounds: [
    { who: 'pablo', target: 'camisa-blanca', say: 'Para la fiesta, quiero una camisa. ¿Blanca o azul? Mmm... Prefiero la camisa blanca.', en: 'For the party, I want a shirt. White or blue? Hmm... I prefer the white shirt.',
      yes: 'Aquí tienes: la camisa blanca. Son veinticinco euros.', yesEn: 'Here you are: the white shirt. That\'s twenty-five euros.' },
    { who: 'pablo', target: 'corbata-azul', say: '¡Y una corbata! Me gusta el rojo, pero prefiero una corbata azul.', en: 'And a tie! I like red, but I prefer a blue tie.',
      yes: '¡Muy elegante! La corbata azul cuesta quince euros.', yesEn: 'Very smart! The blue tie costs fifteen euros.' },
    { who: 'pablo', target: 'cinturon-negro', say: '¡Ah! Y un cinturón negro, por favor. ¡Mis pantalones son muy grandes! Ja, ja.', en: 'Oh! And a black belt, please. My trousers are very big! Ha ha.',
      yes: 'Aquí tienes: el cinturón negro. Son doce euros.', yesEn: 'Here you are: the black belt. That\'s twelve euros.' },
    { who: 'carmen', target: 'guantes-negros', say: 'Buenos días. Busco unos guantes. Quiero unos guantes negros, por favor. ¿Cuánto cuestan?', en: 'Good morning. I\'m looking for some gloves. I\'d like some black gloves, please. How much are they?',
      yes: 'Aquí tiene: unos guantes negros. Son quince euros.', yesEn: 'Here you are: some black gloves. That\'s fifteen euros. (formal)' },
    { who: 'irene', target: 'vestido-verde', say: 'Yo quiero un vestido para la fiesta. El rojo no: prefiero el vestido verde. ¿Cuánto cuesta?', en: 'I want a dress for the party. Not the red one: I prefer the green dress. How much is it?',
      yes: '¡Qué bonito! El vestido verde cuesta treinta y cinco euros.', yesEn: 'How nice! The green dress costs thirty-five euros.' },
    { who: 'irene', target: 'camiseta-gato', pay: 10, say: 'Y ahora, el regalo de Martina. A Martina le encantan los gatos, y su color favorito es el morado.', en: 'And now, Martina\'s present. Martina loves cats, and her favourite colour is purple.',
      yes: '¡Perfecto para una niña de nueve años! Son diez euros.', yesEn: 'Perfect for a nine-year-old girl! That\'s ten euros.' },
  ],
  outfit: {
    say: 'Y ahora, tú. ¿Qué quieres llevar a la fiesta? Toca la ropa: arriba, abajo, los zapatos... ¡y un complemento!', en: 'And now, you. What do you want to wear to the party? Tap the clothes: top, bottom, shoes... and an accessory!',
    total: 'Son {n} euros.', totalEn: 'That\'s {n} euros.', end: '¡Aquí tienes tu bolsa! Ahora llevas ropa nueva.', endEn: 'Here\'s your bag! Now you\'re wearing new clothes.',
    none: '¿Nada? ¡Vale! Tu ropa también es muy bonita.', noneEn: 'Nothing? OK! Your clothes are very nice too.',
  },
};
SCRIPTS.w3e4 = [
  { stage: ['shop', ['marta', 'h'], 'TIENDA DE ROPA'] },
  { w: 'n', es: 'Lavapiés. Son las doce y media. La tienda de ropa está al lado de la juguetería.', en: 'Lavapiés. It\'s half past twelve. The clothes shop is next to the toy shop.' },
  { w: 'marta', es: '¡Hola! Bienvenid{o|a}. Soy Marta, la dependienta. ¡Es mi primera semana aquí!', en: 'Hi! Welcome. I\'m Marta, the shop assistant. It\'s my first week here!' },
  { w: 'marta', es: 'Soy joven: tengo veintidós años. Soy muy trabajadora y un poco habladora. ¡Ja, ja!', en: 'I\'m young: I\'m twenty-two. I\'m very hard-working and a bit talkative. Ha ha!' },
  { w: 'marta', es: 'La tienda abre de diez a dos y de cinco a nueve. Los fines de semana trabajo aquí desde las diez hasta las dos.', en: 'The shop is open from ten to two and from five to nine. At weekends I work here from ten until two.' },
  { w: 'h', es: 'Hola, Marta. Busco a mi gata: es gris y tiene los ojos verdes.', en: 'Hi, Marta. I\'m looking for my cat: she\'s grey and she has green eyes.' },
  { w: 'marta', es: '¿Una gata gris? ¡Sí! Está aquí, en el escaparate, encima de los jerséis.', en: 'A grey cat? Yes! She\'s here, in the shop window, on top of the jumpers.', pic: '🐈🧶' },
  { stage: ['shop', ['marta', 'h', 'z'], 'TIENDA DE ROPA'] },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { stage: ['shop', ['marta', 'h'], 'TIENDA DE ROPA'] },
  { w: 'n', es: 'Zeta salta del escaparate y sale a la calle... ¡con una bufanda roja!', en: 'Zeta jumps out of the shop window and goes out into the street... with a red scarf!', pic: '🐈🧣', clue: 'w3c2' },
  { w: 'marta', es: '¡Ja, ja! ¡Una gata con bufanda! Bueno, la bufanda es un regalo para ella.', en: 'Ha ha! A cat with a scarf! Well, the scarf is a present for her.' },
  { w: 'h', es: '¡Ay, Zeta! Bueno... También necesito ropa para una fiesta. Y un regalo.', en: 'Oh, Zeta! Well... I also need clothes for a party. And a present.' },
  { w: 'marta', es: '¡Perfecto! Mira: a la izquierda está la ropa de mujer: vestidos, faldas, blusas y zapatos de tacón.', en: 'Perfect! Look: on the left there are women\'s clothes: dresses, skirts, blouses and high heels.', pic: '👗👠' },
  { w: 'marta', es: 'A la derecha, la ropa de hombre: trajes, chalecos, pajaritas y corbatas.', en: 'On the right, men\'s clothes: suits, waistcoats, bow ties and ties.', pic: '🤵' },
  { w: 'marta', es: 'Al fondo, la ropa de deporte: chándales, sudaderas, bañadores... ¡y zapatillas!', en: 'At the back, sportswear: tracksuits, sweatshirts, swimsuits... and trainers!', pic: '🏃' },
  { w: 'marta', es: 'Y entre los probadores y la caja, la ropa interior: calcetines, calzoncillos, bragas, sujetadores y medias.', en: 'And between the fitting rooms and the till, underwear: socks, underpants, knickers, bras and tights.', pic: '🧦' },
  { w: 'marta', es: 'Para dormir, hay pijamas y camisones. Y para el frío, abrigos y cazadoras.', en: 'For sleeping, there are pyjamas and nightdresses. And for the cold, coats and jackets.', pic: '🛌🧥' },
  { w: 'marta', es: 'Y los complementos: gafas de sol, gorros, pañuelos y guantes. Y mucho calzado: botas, chanclas, sandalias...', en: 'And accessories: sunglasses, woolly hats, neckerchiefs and gloves. And lots of footwear: boots, flip-flops, sandals...', pic: '🕶️🧤👢' },
  { w: 'marta', es: 'Tenemos ropa de muchos colores: naranja, amarillo, marrón, rosa...', en: 'We have clothes in lots of colours: orange, yellow, brown, pink...', pic: '🟧🟨🟫🩷' },
  { w: 'h', es: '¿Cómo se dice «hoodie» en español?', en: 'How do you say "hoodie" in Spanish?' },
  { w: 'marta', es: 'Sudadera. ¡Mira, aquí hay una!', en: 'Sudadera. Look, here\'s one!' },
  { w: 'h', es: '¿Qué significa «probador»?', en: 'What does "probador" mean?' },
  { w: 'marta', es: 'Es una habitación pequeña para probar la ropa. Hay dos probadores: están a la derecha.', en: 'It\'s a small room for trying clothes on. There are two fitting rooms: they\'re on the right.' },
  { w: 'h', es: '¿Y dónde está la caja? ¿Cuánto cuesta la bufanda roja de Zeta?', en: 'And where is the till? How much is Zeta\'s red scarf?' },
  { w: 'marta', es: 'La caja está al lado de la puerta. Y la bufanda cuesta doce euros... ¡pero Zeta no paga! Ja, ja.', en: 'The till is next to the door. And the scarf costs twelve euros... but Zeta doesn\'t pay! Ha ha.' },
  { w: 'marta', es: '¿Te gusta la tienda?', en: 'Do you like the shop?', ch: [
    { es: 'Sí, me encanta.', en: 'Yes, I love it.', r: [{ w: 'marta', es: '¡Gracias!', en: 'Thanks!' }] },
    { es: 'No mucho.', en: 'Not much.', r: [{ w: 'marta', es: '¿No? ¡Pues hoy hay ropa muy bonita!', en: 'No? Well, today there are really nice clothes!' }] },
  ] },
  { w: 'h', es: '¿Cuántos clientes hay hoy?', en: 'How many customers are there today?' },
  { w: 'marta', es: '¡Muchos! Hay demasiada gente. Pero primero, ¿puedes ayudarme?', en: 'Lots! There are too many people. But first, can you help me?' },
  { w: 'marta', es: 'Hay clientes muy simpáticos... ¡y algunos un poco antipáticos! Ja, ja.', en: 'Some customers are very nice... and some are a bit unfriendly! Ha ha.' },
  { w: 'marta', es: 'Los clientes dicen qué quieren. Tú escuchas y tocas la ropa.', en: 'The customers say what they want. You listen and tap the clothes.' },
  { run: 'tienda' },
  { stage: ['shop', ['marta', 'h'], 'TIENDA DE ROPA'] },
  { w: 'marta', es: '¿Prefieres pagar con tarjeta o en efectivo?', en: 'Do you prefer to pay by card or in cash?', ch: [
    { es: 'Con tarjeta, por favor.', en: 'By card, please.' },
    { es: 'En efectivo.', en: 'In cash.' },
  ] },
  { w: 'marta', es: 'Y el regalo de Martina, en una bolsa. ¡Muchas gracias por tu ayuda!', en: 'And Martina\'s present, in a bag. Thank you very much for your help!', pic: '🎁' },
  { stage: ['shop', ['carmen', 'h', 'marta'], 'TIENDA DE ROPA'] },
  { w: 'carmen', es: '¡Ah! Usted es {el|la} de la gata, ¿verdad? ¡Qué sorpresa!', en: 'Oh! You\'re the one with the cat, aren\'t you? What a surprise! (formal)' },
  { w: 'marta', es: '¿Ustedes se conocen?', en: 'Do you (two) know each other? (formal)' },
  { w: 'h', es: 'Sí, Carmen trabaja en el Ayuntamiento. Carmen, ¿dónde vive usted? ¿Aquí, en Lavapiés? ¿Y usted, de dónde es?', en: 'Yes, Carmen works at the town hall. Carmen, where do you live? Here, in Lavapiés? And where are you from? (formal)' },
  { w: 'carmen', es: 'No, vivo en Chamberí. Soy sevillana, de Sevilla. ¿Y cómo se llama usted? Perdone, en mi oficina hay muchas personas.', en: 'No, I live in Chamberí. I\'m from Seville. And what\'s your name? Sorry, there are so many people at my office. (formal)' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.' },
  { w: 'carmen', es: '¡Ah, sí! ¿Y a qué se dedica?', en: 'Ah, yes! And what do you do? (formal)', ch: [{ es: 'Soy {job}.', en: 'I\'m a/an {job}.' }] },
  { w: 'marta', es: 'Perdone, ¿quiere usted una bolsa? Puede pagar con tarjeta.', en: 'Excuse me, would you like a bag? You can pay by card. (formal)' },
  { w: 'carmen', es: 'Sí, gracias. Usted es muy amable.', en: 'Yes, thank you. You\'re very kind. (formal)' },
  { w: 'marta', es: 'De nada. ¡Hasta luego!', en: 'You\'re welcome. See you!' },
  { stage: ['shop', ['marta', 'h'], 'TIENDA DE ROPA'] },
  { w: 'marta', es: 'En la tienda conozco gente de todo el mundo. Me gusta mucho aprender idiomas: ¡hablo inglés y francés con los clientes!', en: 'In the shop I meet people from all over the world. I really like learning languages: I speak English and French with the customers!' },
  { w: 'marta', es: 'Hoy hay una clienta italiana, una colombiana y un cliente canadiense.', en: 'Today there\'s an Italian customer, a Colombian one and a Canadian customer.' },
  { w: 'marta', es: 'Los jóvenes prefieren las zapatillas y los mayores prefieren los zapatos. Y todos quieren ropa para el verano.', en: 'Young people prefer trainers and older people prefer shoes. And everyone wants clothes for the summer.' },
  { w: 'marta', es: 'A los clientes les encantan los jerséis, pero no les gusta esperar. ', en: 'Customers love the jumpers, but they don\'t like waiting.' },
  { w: 'marta', es: 'Me encanta este jersey morado.', en: 'I love this purple jumper.', pic: '🧶', ch: [
    { es: 'A mí también.', en: 'Me too.', tu: 1, r: [{ w: 'marta', es: '¡Es precioso!', en: 'It\'s gorgeous!' }] },
    { es: 'A mí no.', en: 'I don\'t.', r: [{ w: 'marta', es: '¿No? ¿Prefieres el jersey verde?', en: 'No? Do you prefer the green jumper?' }] },
  ] },
  { w: 'marta', es: '¿Eres deportista? Estas zapatillas son perfectas para hacer deporte.', en: 'Are you sporty? These trainers are perfect for doing sport.' },
  { w: 'marta', es: '¿Y tú? ¿Cómo eres?', en: 'And you? What are you like?', ch: [
    { es: 'Soy bastante tranquil{o|a} y muy trabajador{|a}.', en: 'I\'m quite calm and very hard-working.', tu: 1, r: [{ w: 'marta', es: '¡Como yo!', en: 'Like me!' }] },
  ] },
  { w: 'marta', es: '¿Quieres ropa nueva para la fiesta?', en: 'Do you want new clothes for the party?' },
  { w: 'h', es: '¡Uf! Tengo poco dinero... y tengo las manos llenas de bolsas.', en: 'Phew! I haven\'t got much money... and my hands are full of bags.', pic: '🛍️' },
  { w: 'marta', es: 'Yo vivo con mis padres, aquí en el barrio. Busco un piso pequeño para mí.', en: 'I live with my parents, here in the neighbourhood. I\'m looking for a small flat for myself.' },
  { w: 'marta', es: 'Tú vives en Lavapiés, ¿no? ¿Cuánto es el alquiler? ¿Los gastos están incluidos?', en: 'You live in Lavapiés, don\'t you? How much is the rent? Are bills included?' },
  { w: 'h', es: 'Quinientos cincuenta euros al mes, con los gastos incluidos. Y el piso está amueblado.', en: 'Five hundred and fifty euros a month, bills included. And the flat is furnished.' },
  { w: 'marta', es: '¿Y hay ascensor?', en: 'And is there a lift?' },
  { w: 'h', es: 'Sí, pero no funciona. Mi piso no es muy grande, pero es muy luminoso. En el salón hay un sofá, una mesa y una tele.', en: 'Yes, but it doesn\'t work. My flat isn\'t very big, but it\'s very bright. In the living room there\'s a sofa, a table and a TV.' },
  { w: 'marta', es: '¡Qué bien! A mis padres les gusta mucho su casa, pero yo prefiero vivir sola.', en: 'How nice! My parents really like their house, but I prefer to live on my own.' },
  { w: 'n', es: 'Es la una. ¡{name} tiene hambre!', en: 'It\'s one o\'clock. {name} is hungry!' },
  { w: 'marta', es: 'Y esta noche salgo con mis amigas a una discoteca. ¡Me encanta bailar! No tengo novio, pero tengo muchas amigas.', en: 'And tonight I\'m going out with my friends to a club. I love dancing! I haven\'t got a boyfriend, but I\'ve got lots of friends.' },
  { w: 'h', es: '¡Gracias a ti, Marta! ¡Adiós!', en: 'Thank you, Marta! Bye!' },
  { w: 'marta', es: '¡Adiós! ¡Y pásalo bien en la fiesta!', en: 'Bye! And have fun at the party!' },
];

// ---------------- Episode 5 · La fiesta (the roof terrace, 18:00) ----------------
const W3_FAMILY = {
  amparo: { g: 'f', age: 'old', h: 'short', b: 'fat', hair: '#b0b0b0', curly: true, skin: SKIN[0], top: { t: 'jersey', c: '#8e44ad' } },
  martina: { g: 'f', age: 'kid', hair: '#8b5a2b', len: 'long', skin: SKIN[0], top: { t: 'camiseta', c: '#8e44ad', print: '🐈' } },
  manolo: { g: 'm', age: 'old', h: 'short', b: 'fat', hair: '#eee', mous: '#eee', glasses: true, skin: SKIN[0], top: { t: 'camisa', c: '#5dade2' } },
  rocio: { g: 'f', h: 'tall', hair: '#2b1d14', len: 'long', glasses: true, skin: SKIN[1], top: { t: 'camisa', c: '#fdfefe' } },
  andres: { g: 'm', h: 'tall', hair: '#e8c66a', beard: '#d9b45a', skin: SKIN[0], top: { t: 'camiseta', c: '#27ae60' } },
  nico: { g: 'm', h: 'tall', hair: '#2b1d14', curly: true, skin: SKIN[0], top: { t: 'camiseta', c: '#222' } },
  luis: { g: 'm', h: 'tall', hair: '#2b1d14', goatee: true, skin: SKIN[1], top: { t: 'jersey', c: '#7f8c8d' } },
  sara: { g: 'f', h: 'short', hair: '#8b5a2b', curly: true, skin: SKIN[0], top: { t: 'vestido', c: '#e74c3c' } },
  alba: { g: 'f', age: 'kid', hair: '#e8c66a', len: 'long', glasses: true, skin: SKIN[0], top: { t: 'vestido', c: '#f4d03f' } },
};
const W3_ARBOL = {
  who: 'amparo', wrongSlot: 'No, ahí no.', wrongSlotEn: 'No, not there.',
  intro: 'Este es nuestro árbol genealógico. Mira: aquí estoy yo, y aquí está Martina. Escucha y pon cada foto en su lugar.', introEn: 'This is our family tree. Look: here I am, and here\'s Martina. Listen and put each photo in its place.',
  end: '¡Muy bien! Esta es mi familia: mi marido, mis hijos y mis nietos. ¡Somos una familia muy grande!', endEn: 'Very good! This is my family: my husband, my children and my grandchildren. We\'re a very big family!',
  lines: [[38, 15, 58, 15], [48, 15, 48, 32], [18, 32, 64, 32], [18, 32, 18, 48], [64, 32, 64, 48], [18, 48, 38, 48], [64, 48, 84, 48], [28, 48, 28, 66], [18, 66, 38, 66], [18, 66, 18, 82], [38, 66, 38, 82], [74, 48, 74, 82]],
  fixed: [{ id: 'amparo', name: 'Amparo', p: W3_FAMILY.amparo, x: 38, y: 15 }, { id: 'martina', name: 'Martina', p: W3_FAMILY.martina, x: 18, y: 82 }],
  steps: [
    { item: { id: 'manolo', name: 'Manolo', p: W3_FAMILY.manolo, wrong: 'No, ese es Manolo.', wrongEn: 'No, that\'s Manolo.' }, x: 58, y: 15,
      say: 'Este es mi marido, Manolo. Es bajito y un poco gordito. Tiene el pelo blanco y lleva bigote y gafas.', en: 'This is my husband, Manolo. He\'s short and a bit chubby. He has white hair and he has a moustache and glasses.' },
    { item: { id: 'rocio', name: 'Rocío', p: W3_FAMILY.rocio, wrong: 'No, esa es Rocío.', wrongEn: 'No, that\'s Rocío.' }, x: 18, y: 48,
      say: 'Rocío es mi hija. Es la madre de Martina. Es morena, tiene el pelo largo y lleva gafas.', en: 'Rocío is my daughter. She\'s Martina\'s mother. She has long dark hair and wears glasses.' },
    { item: { id: 'andres', name: 'Andrés', p: W3_FAMILY.andres, wrong: 'No, ese es Andrés.', wrongEn: 'No, that\'s Andrés.' }, x: 38, y: 48,
      say: 'Andrés es el marido de Rocío: el padre de Martina. Es rubio y lleva barba.', en: 'Andrés is Rocío\'s husband: Martina\'s father. He\'s blond and has a beard.' },
    { item: { id: 'nico', name: 'Nico', p: W3_FAMILY.nico, wrong: 'No, ese es Nico.', wrongEn: 'No, that\'s Nico.' }, x: 38, y: 82,
      say: 'Nico es el hermano de Martina. Tiene quince años. Es delgado y moreno, y tiene el pelo rizado.', en: 'Nico is Martina\'s brother. He\'s fifteen. He\'s slim and dark-haired, and he has curly hair.' },
    { item: { id: 'luis', name: 'Luis', p: W3_FAMILY.luis, wrong: 'No, ese es Luis.', wrongEn: 'No, that\'s Luis.' }, x: 64, y: 48,
      say: 'Luis es mi hijo. Es el tío de Martina. Es moreno, tiene el pelo corto y lleva perilla.', en: 'Luis is my son. He\'s Martina\'s uncle. He has short dark hair and a goatee.' },
    { item: { id: 'sara', name: 'Sara', p: W3_FAMILY.sara, wrong: 'No, esa es Sara.', wrongEn: 'No, that\'s Sara.' }, x: 84, y: 48,
      say: 'Sara es la mujer de Luis: la tía de Martina. Es castaña y tiene el pelo corto y rizado.', en: 'Sara is Luis\'s wife: Martina\'s aunt. She has brown hair, short and curly.' },
    { item: { id: 'alba', name: 'Alba', p: W3_FAMILY.alba, wrong: 'No, esa es Alba.', wrongEn: 'No, that\'s Alba.' }, x: 74, y: 82,
      say: 'Y Alba es la hija de Luis y Sara. Es la prima de Martina. Es rubia y lleva gafas, ¡como su abuelo!', en: 'And Alba is Luis and Sara\'s daughter. She\'s Martina\'s cousin. She\'s blonde and wears glasses, like her grandad!' },
  ],
};
const W3_GUSTOS = {
  who: 'martina', again: '¿Cómo? Escucha otra vez.', againEn: 'Sorry? Listen again.',
  end: '¡Tienes muchas cosas en común con mi familia!', endEn: 'You have lots in common with my family!', endLow: '¡Eres muy original! Ja, ja.', endLowEn: 'You\'re very original! Ha ha.',
  opts: [{ k: 'tambien', es: 'A mí también.', en: 'Me too.' }, { k: 'no', es: 'A mí no.', en: 'I don\'t.' }, { k: 'tampoco', es: 'A mí tampoco.', en: 'Me neither.' }, { k: 'si', es: 'A mí sí.', en: 'I do.' }],
  rounds: [
    { who: 'nico', pic: '🌐', pos: true, say: 'Me encanta navegar por internet.', en: 'I love surfing the internet.',
      same: '¿Sí? ¡Genial! Mira mi Instagram.', sameEn: 'Really? Great! Look at my Instagram.', diff: '¿No? Bueno... ¡a mi abuela tampoco! Ja, ja.', diffEn: 'No? Well... my grandma doesn\'t either! Ha ha.' },
    { who: 'conchi', pic: '⏰', pos: false, say: 'No me gusta nada madrugar.', en: 'I don\'t like getting up early at all.',
      same: '¡Claro! Madrugar es horrible.', sameEn: 'Of course! Getting up early is horrible.', diff: '¿A ti sí? ¡Qué raro! Ja, ja.', diffEn: 'You do? How strange! Ha ha.' },
    { who: 'manolo', pic: '⚽', pos: true, say: 'Me gusta mucho el fútbol.', en: 'I really like football.',
      same: '¡Muy bien! Esta noche hay partido en la tele.', sameEn: 'Very good! There\'s a match on TV tonight.', diff: '¿No? ¡A Amparo tampoco! Ja, ja.', diffEn: 'No? Amparo doesn\'t either! Ha ha.' },
    { who: 'sara', pic: '🚗🚗🚗', pos: false, say: 'No me gustan nada los atascos.', en: 'I don\'t like traffic jams at all.',
      same: '¡Uf! Y en Madrid hay muchos atascos.', sameEn: 'Ugh! And there are lots of traffic jams in Madrid.', diff: '¿A ti sí? ¿Los atascos? ¡Ja, ja! ¡Qué divertid{o|a} eres!', diffEn: 'You do? Traffic jams? Ha ha! How funny you are!' },
    { who: 'rocio', pic: '✈️', pos: true, say: 'Me encanta viajar.', en: 'I love travelling.',
      same: '¡Qué bien! El mes que viene queremos ir a la playa.', sameEn: 'Great! Next month we want to go to the beach.', diff: '¿No? ¿Prefieres estar en casa? ¡Normal!', diffEn: 'No? You prefer being at home? That\'s normal!' },
    { who: 'andres', pic: '🛍️', pos: false, say: 'No me gusta ir de compras.', en: 'I don\'t like going shopping.',
      same: '¿A ti tampoco? ¡Somos iguales!', sameEn: 'You don\'t either? We\'re the same!', diff: '¿A ti sí? ¡A Sara también le encanta!', diffEn: 'You do? Sara loves it too!' },
    { who: 'alba', pic: '🐾', pos: true, say: 'Me encantan los animales.', en: 'I love animals.',
      same: '¡Sí! Los perros, los gatos... ¡y Zeta!', sameEn: 'Yes! Dogs, cats... and Zeta!', diff: '¿No? ¡Pero Zeta es muy bonita!', diffEn: 'No? But Zeta is really pretty!' },
    { who: 'luis', pic: '🌾', pos: false, say: 'No me gusta mucho el campo. Prefiero la playa.', en: 'I don\'t like the countryside much. I prefer the beach.',
      same: '¡Claro! En la playa puedes nadar.', sameEn: 'Of course! At the beach you can swim.', diff: '¿Sí? A mi mujer también le gusta el campo.', diffEn: 'You do? My wife likes the countryside too.' },
    { who: 'elena', pic: '🎬', pos: true, say: 'Me gusta ir al cine los sábados.', en: 'I like going to the cinema on Saturdays.',
      same: '¡Pues un sábado vamos junt{o|a}s al cine!', sameEn: 'Then one Saturday we\'ll go to the cinema together!', diff: '¿No? ¿Y el teatro?', diffEn: 'No? What about the theatre?' },
    { who: 'martina', pic: '💃', pos: true, say: '¡Me encanta bailar!', en: 'I love dancing!',
      same: '¡Pues vamos a bailar!', sameEn: 'Then let\'s dance!', diff: '¡Pero hoy es mi cumpleaños! ¡Un baile, por favor!', diffEn: 'But today is my birthday! One dance, please!' },
  ],
};
SCRIPTS.w3e5 = [
  { stage: ['fiesta', ['amparo', 'martina', 'h', 'irene'], '¡Feliz cumpleaños, Martina!'] },
  { w: 'n', es: 'Son las seis de la tarde. La terraza está muy bonita: hay globos, música y una tarta muy grande.', en: 'It\'s six in the evening. The roof terrace looks lovely: there are balloons, music and a very big cake.', pic: '🎈🎶🎂' },
  { w: 'amparo', es: '¡Las seis en punto! ¡Qué puntual eres, {name}!', en: 'Six o\'clock on the dot! How punctual you are, {name}!' },
  { w: 'martina', es: '¡Hola, {name}! ¡Hoy cumplo nueve años!', en: 'Hi, {name}! I\'m nine today!' },
  { w: 'h', es: '¡Feliz cumpleaños, Martina! Toma: un regalo para ti.', en: 'Happy birthday, Martina! Here you are: a present for you.', pic: '🎁' },
  { w: 'martina', es: '¡Una camiseta morada con un gato! ¡Me encanta! El morado es mi color favorito.', en: 'A purple T-shirt with a cat! I love it! Purple is my favourite colour.', pic: '👚🐈' },
  { w: 'martina', es: '¡Gracias! ¡Eres muy generos{o|a}!', en: 'Thank you! You\'re very generous!' },
  { w: 'h', es: '¡De nada, Martina!', en: 'You\'re welcome, Martina!' },
  { w: 'martina', es: '¿Os gusta mi camiseta? ¡Y mis globos son rosas, naranjas y amarillos! ¿Te gusta mi fiesta? ¡A mí me encanta!', en: 'Do you (all) like my T-shirt? And my balloons are pink, orange and yellow! Do you like my party? I love it!', pic: '🎈' },
  { w: 'irene', es: '¡Y qué guap{o|a} estás hoy!', en: 'And you look great today!' },
  { w: 'irene', es: '¡Uf! Tengo calor. Mira, {name}: desde aquí podemos ver todo Lavapiés.', en: 'Phew! I\'m hot. Look, {name}: from here we can see the whole of Lavapiés.' },
  { w: 'amparo', es: 'Ven, {name}: te presento a mi familia. ¡Somos muchos!', en: 'Come, {name}: let me introduce you to my family. There are lots of us!' },
  { w: 'amparo', es: 'Mira mi álbum de fotos. Tú escuchas y pones las fotos en el árbol genealógico.', en: 'Look at my photo album. You listen and put the photos in the family tree.', pic: '📒' },
  { run: 'arbol' },
  { stage: ['fiesta', ['manolo', 'amparo', 'h', 'rocio', 'andres'], '¡Feliz cumpleaños, Martina!'] },
  { w: 'amparo', es: 'Rocío es muy trabajadora y muy responsable. Luis es un poco serio, pero muy amable.', en: 'Rocío is very hard-working and very responsible. Luis is a bit serious, but very kind.' },
  { w: 'amparo', es: 'Y mi mejor amiga es Conchi, mi hermana: es muy simpática y un poco habladora.', en: 'And my best friend is Conchi, my sister: she\'s very nice and a bit talkative.' },
  { w: 'amparo', es: 'Y Toby no es antipático, ¿eh? Es un poco tímido con los gatos.', en: 'And Toby isn\'t unfriendly, you know? He\'s a bit shy with cats.', pic: '🐕' },
  { w: 'manolo', es: '¡Hola! Soy Manolo, el abuelo de Martina. No soy nada serio: ¡soy muy divertido! Ja, ja.', en: 'Hello! I\'m Manolo, Martina\'s grandad. I\'m not serious at all: I\'m very funny! Ha ha.' },
  { w: 'manolo', es: 'Amparo es mi mujer. Ella es muy habladora y yo soy bastante tranquilo y muy divertido. ¡Somos una pareja perfecta!', en: 'Amparo is my wife. She\'s very talkative and I\'m quite calm and very funny. We\'re a perfect couple!' },
  { w: 'manolo', es: 'Soy mayor, pero muy joven por dentro. Tengo el pelo blanco y los ojos marrones.', en: 'I\'m old, but very young at heart. I have white hair and brown eyes.' },
  { w: 'manolo', es: 'Mira esta foto: aquí tengo veinte años y estoy muy guapo. ¡Y ahora soy viejo y feo! Ja, ja.', en: 'Look at this photo: here I\'m twenty and very handsome. And now I\'m old and ugly! Ha ha.', pic: '🖼️' },
  { w: 'amparo', es: '¿Feo? ¡No, Manolo! Eres muy guapo. Y muy romántico: ¡flores para mí todos los sábados!', en: 'Ugly? No, Manolo! You\'re very handsome. And very romantic: flowers for me every Saturday!', pic: '💐' },
  { w: 'manolo', es: 'Y una regla: en las fiestas, ¡no hablamos de política! Ja, ja.', en: 'And one rule: at parties, we don\'t talk about politics! Ha ha.' },
  { w: 'manolo', es: 'No me gusta nada la política.', en: 'I don\'t like politics at all.', ch: [
    { es: 'A mí tampoco.', en: 'Me neither.', r: [{ w: 'manolo', es: '¡Muy bien! ¡A bailar!', en: 'Very good! Let\'s dance!' }] },
    { es: 'A mí sí.', en: 'I do.', r: [{ w: 'manolo', es: '¿Sí? ¡Pues hoy no! Ja, ja.', en: 'Really? Well, not today! Ha ha.' }] },
  ] },
  { w: 'manolo', es: 'A Amparo y a mí nos encanta bailar. ¿Os gusta bailar? ¿O preferís hablar? ¡Los abuelos de Martina somos muy divertidos!', en: 'Amparo and I love dancing. Do you (all) like dancing? Or do you prefer talking? We, Martina\'s grandparents, are great fun!' },
  { w: 'manolo', es: 'Ya veo que os encanta bailar, ¿eh? ¡Ja, ja!', en: 'I can see you (all) love dancing, eh? Ha ha!' },
  { w: 'manolo', es: 'A mí me encanta el fútbol. ¿Y a ti? ¿Te encanta el fútbol, como a mí? ¡Esta noche hay partido!', en: 'I love football. And you? Do you love football, like me? There\'s a match tonight!', ch: [
    { es: '¡Sí, me encanta!', en: 'Yes, I love it!' },
    { es: 'No mucho.', en: 'Not much.' },
  ] },
  { w: 'manolo', es: '¿Os gusta la música de los años ochenta? ¡A mí me encanta! Martina quiere bailar, pero Nico prefiere el móvil.', en: 'Do you (all) like music from the eighties? I love it! Martina wants to dance, but Nico prefers his phone.' },
  { w: 'manolo', es: 'Amparo y Rocío, ¡vosotras habláis mucho! Sois muy habladoras. Ja, ja.', en: 'Amparo and Rocío, you two talk a lot! You\'re very chatty. Ha ha.' },
  { w: 'rocio', es: 'Encantada. Soy Rocío, la madre de Martina. Soy médica. Trabajo en el hospital, con Fatou.', en: 'Nice to meet you. I\'m Rocío, Martina\'s mother. I\'m a doctor. I work at the hospital, with Fatou.' },
  { w: 'rocio', es: 'En el trabajo soy bastante seria y muy trabajadora... ¡pero en las fiestas no! Ja, ja.', en: 'At work I\'m quite serious and very hard-working... but not at parties! Ha ha.' },
  { w: 'rocio', es: 'A Andrés y a mí nos gusta mucho cocinar. Los domingos vamos al Museo del Prado o de excursión al campo.', en: 'Andrés and I really like cooking. On Sundays we go to the Prado museum or on a trip to the countryside.' },
  { w: 'rocio', es: 'Andrés prefiere cocinar en casa. Y mis hijos quieren un gato... ¡como Zeta!', en: 'Andrés prefers cooking at home. And my children want a cat... like Zeta!' },
  { w: 'rocio', es: 'Queremos ir a la playa, pero preferimos esperar al verano.', en: 'We want to go to the beach, but we prefer to wait for the summer.' },
  { w: 'rocio', es: 'Hoy llevo una camisa blanca, una falda negra y unas botas.', en: 'Today I\'m wearing a white shirt, a black skirt and boots.' },
  { w: 'amparo', es: 'Mira: ¡Martina quiere bailar!', en: 'Look: Martina wants to dance!' },
  { w: 'andres', es: 'Y yo soy Andrés, el padre. Soy cocinero: ¡la tarta es de chocolate!', en: 'And I\'m Andrés, the father. I\'m a cook: the cake is chocolate!', pic: '🎂' },
  { w: 'manolo', es: 'Andrés es muy generoso: ¡hay tarta para todo el barrio!', en: 'Andrés is very generous: there\'s cake for the whole neighbourhood!' },
  { w: 'andres', es: '¿Te gusta la tarta de chocolate?', en: 'Do you like chocolate cake?', ch: [
    { es: 'Sí, me encanta.', en: 'Yes, I love it.', r: [{ w: 'andres', es: '¡Qué bien!', en: 'Great!' }] },
    { es: 'No mucho.', en: 'Not much.', r: [{ w: 'andres', es: '¿No? ¡Pues hay fruta!', en: 'No? Well, there\'s fruit!' }] },
  ] },
  { w: 'amparo', es: 'El agua está muy fría. Y Zeta no come tarta, ¿verdad?', en: 'The water is very cold. And Zeta doesn\'t eat cake, does she?' },
  { w: 'andres', es: '¿Quieres un poco de tarta? ¿O prefieres fruta?', en: 'Would you like some cake? Or do you prefer fruit?', ch: [
    { es: 'Quiero tarta, por favor.', en: 'I\'d like cake, please.', r: [{ w: 'andres', es: '¡Aquí tienes! ¡Buen provecho!', en: 'Here you are! Enjoy!', pic: '🍰' }] },
    { es: 'Prefiero fruta, gracias.', en: 'I prefer fruit, thanks.', r: [{ w: 'andres', es: '¿Fruta? ¡Muy bien! Hay uvas, cerezas y sandía.', en: 'Fruit? Very good! There are grapes, cherries and watermelon.', pic: '🍇🍒🍉' }] },
  ] },
  { w: 'andres', es: 'Ya veo que os encanta mi tarta: ¡Manolo y Amparo comen mucha! ¿Queréis zumo o preferís agua?', en: 'I can see you (all) love my cake: Manolo and Amparo are eating loads! Do you want juice or do you prefer water?' },
  { stage: ['fiesta', ['martina', 'h', 'conchi'], '¡Feliz cumpleaños, Martina!'] },
  { w: 'martina', es: 'Mis padres son Rocío y Andrés. Mi madre es médica y mi padre es cocinero.', en: 'My parents are Rocío and Andrés. My mum is a doctor and my dad is a cook.' },
  { w: 'martina', es: 'A mis padres les gusta mucho la música. Mi madre es muy responsable. Y mis tíos viven en Valencia.', en: 'My parents really like music. My mum is very responsible. And my aunt and uncle live in Valencia.' },
  { w: 'martina', es: 'Mi hermano Nico es alto y delgado. A Nico le gusta mucho navegar por internet.', en: 'My brother Nico is tall and slim. Nico really likes surfing the internet.' },
  { w: 'martina', es: 'Mi madre es morena y mi tía Sara es castaña. A mi abuelo le encanta el fútbol... ¡y yo quiero un gato como Zeta!', en: 'My mum has dark hair and my aunt Sara has brown hair. My grandad loves football... and I want a cat like Zeta!' },
  { w: 'martina', es: '¿Queréis ver mis regalos? ¿O preferís bailar?', en: 'Do you (all) want to see my presents? Or do you prefer dancing?' },
  { w: 'martina', es: '¿Coméis tarta conmigo? ¡Hay mucha!', en: 'Will you (all) have some cake with me? There\'s lots!' },
  { w: 'martina', es: 'Quiero bailar, pero prefiero comer tarta primero. ¡Yo como mucha tarta! Los gatos no comen tarta, ¿verdad?', en: 'I want to dance, but I prefer to eat cake first. I eat lots of cake! Cats don\'t eat cake, do they?', pic: '🍰' },
  { w: 'martina', es: 'Toby no es feo y Zeta no es antipática, ¿verdad? ¡Y mi pijama tiene gatos!', en: 'Toby isn\'t ugly and Zeta isn\'t unfriendly, are they? And my pyjamas have cats on them!' },
  { w: 'martina', es: 'Y mis abuelos son muy divertidos. Me encanta la casa de mis abuelos. ¡Mira, aquí está la tía Conchi! Vive en el número diez.', en: 'And my grandparents are really fun. I love my grandparents\' house. Look, here\'s great-aunt Conchi! She lives at number ten.' },
  { w: 'conchi', es: '¡Hola! Soy Conchi, la hermana de Amparo. Soy muy sociable y muy abierta: ¡me encanta conocer gente!', en: 'Hello! I\'m Conchi, Amparo\'s sister. I\'m very sociable and very open: I love meeting people!' },
  { w: 'h', es: 'Perdona, ¿puedes repetir, por favor? ¡La música está muy alta!', en: 'Sorry, can you repeat, please? The music is very loud!' },
  { w: 'conchi', es: '¡Claro! Soy Conchi. Soy mayor, pero soy muy activa y muy optimista.', en: 'Of course! I\'m Conchi. I\'m old, but I\'m very active and very optimistic.' },
  { w: 'conchi', es: 'Soy muy alegre. Me encantan las fiestas, pero no me gusta nada madrugar.', en: 'I\'m very cheerful. I love parties, but I don\'t like getting up early at all.' },
  { w: 'conchi', es: '¿Pareja? No, no tengo pareja. Pero tengo muchos amigos: ¡salgo con mis amigos y voy a la discoteca los fines de semana!', en: 'A partner? No, I don\'t have a partner. But I have lots of friends: I go out with my friends and I go to the club at weekends!', pic: '🪩' },
  { w: 'conchi', es: 'Tengo unas botas rojas para bailar. ¡Mira!', en: 'I\'ve got some red boots for dancing. Look!', pic: '👢' },
  { w: 'conchi', es: 'Me encanta bailar.', en: 'I love dancing.', ch: [
    { es: 'A mí también.', en: 'Me too.', r: [{ w: 'conchi', es: '¡Pues a bailar!', en: 'Then let\'s dance!' }] },
    { es: 'A mí no.', en: 'I don\'t.', r: [{ w: 'conchi', es: '¿No? ¡Pues hoy sí! Ja, ja.', en: 'No? Well, today you do! Ha ha.' }] },
  ] },
  { stage: ['fiesta', ['sara', 'luis', 'h', 'irene', 'nico', 'alba'], '¡Feliz cumpleaños, Martina!'] },
  { w: 'sara', es: '¡Hola! Soy Sara, la tía de Martina, y este es mi marido, Luis. ¡Qué fiesta tan bonita!', en: 'Hi! I\'m Sara, Martina\'s aunt, and this is my husband, Luis. What a lovely party!', rate: 1.7, ch: [
    { es: 'Perdona, no entiendo. ¿Puedes hablar más despacio, por favor?', en: 'Sorry, I don\'t understand. Can you speak more slowly, please?', r: [{ w: 'sara', es: '¡Perdona! Soy Sara... la tía de Martina. Y este es Luis, mi marido.', en: 'Sorry! I\'m Sara... Martina\'s aunt. And this is Luis, my husband.', rate: 0.75 }] },
  ] },
  { w: 'sara', es: 'Soy muy habladora y muy optimista. ¡Y me encanta ir de compras! Mira mi vestido nuevo y mis gafas de sol.', en: 'I\'m very talkative and very optimistic. And I love going shopping! Look at my new dress and my sunglasses.', pic: '👗🕶️' },
  { w: 'sara', es: 'A Luis y a mí nos gusta mucho viajar. En Valencia vamos mucho a la playa y comemos paella.', en: 'Luis and I really like travelling. In Valencia we go to the beach a lot and we eat paella.', pic: '🏖️🥘' },
  { w: 'sara', es: 'Luis y yo queremos vivir en Madrid, pero preferimos el mar. Y nuestros amigos de Madrid prefieren la ciudad. ¡Ja, ja!', en: 'Luis and I want to live in Madrid, but we prefer the sea. And our friends in Madrid prefer the city. Ha ha!' },
  { w: 'sara', es: 'Te encanta Lavapiés, ¿verdad? ¡Es un barrio muy bonito!', en: 'You love Lavapiés, don\'t you? It\'s a really nice neighbourhood!' },
  { w: 'sara', es: 'Y {vosotros|vosotras}, Irene y tú, ¿vivís en el tercero? ¿Sois vecin{o|a}s de Amparo?', en: 'And you two, Irene and you, do you live on the third floor? Are you Amparo\'s neighbours?' },
  { w: 'luis', es: 'Hola. Mi mujer y yo vivimos en Valencia. Esta es nuestra hija, Alba. En Valencia voy al trabajo en moto.', en: 'Hi. My wife and I live in Valencia. This is our daughter, Alba. In Valencia I go to work by motorbike.', pic: '🛵' },
  { w: 'luis', es: 'Los domingos vamos de excursión al campo. A mis amigos les gusta mucho el campo... ¡pero prefieren la montaña!', en: 'On Sundays we go on trips to the countryside. My friends really like the countryside... but they prefer the mountains!' },
  { w: 'luis', es: 'Sara sale mucho con sus amigas.', en: 'Sara goes out with her friends a lot.' },
  { w: 'alba', es: '¡Hola! Me llamo Alba. ¿Y tú?', en: 'Hi! My name is Alba. And you?' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.' },
  { w: 'alba', es: 'Martina es mi prima. ¡Es muy inteligente! Y me encanta su gata... bueno, ¡tu gata!', en: 'Martina is my cousin. She\'s very clever! And I love her cat... well, your cat!' },
  { w: 'alba', es: '¡En las fotos de Ana, Zeta tiene los ojos verdes! A Martina y a mí nos encantan los gatos.', en: 'In Ana\'s photos, Zeta has green eyes! Martina and I love cats.' },
  { w: 'alba', es: 'Me encantan los animales. En el campo voy a caballo. ¡Y mi color favorito es el rosa!', en: 'I love animals. In the countryside I go horse riding. And my favourite colour is pink!', pic: '🐴🩷' },
  { w: 'alba', es: 'Yo no como carne. ¿Y tú? ¿Comes carne?', en: 'I don\'t eat meat. And you? Do you eat meat?', ch: [
    { es: 'Sí, como carne.', en: 'Yes, I eat meat.' },
    { es: 'No, no como carne.', en: 'No, I don\'t eat meat.' },
  ] },
  { w: 'nico', es: 'Hola... Soy Nico, el hermano de Martina. ¿Y tú? ¿Cómo te llamas?', en: 'Hi... I\'m Nico, Martina\'s brother. And you? What\'s your name?' },
  { w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.' },
  { w: 'nico', es: 'Los sábados salgo con mis amigos, voy al cine o escucho música.', en: 'On Saturdays I go out with my friends, go to the cinema or listen to music.', pic: '🎧' },
  { w: 'nico', es: 'Yo siempre llevo unos vaqueros, una camiseta negra y unas zapatillas blancas. ¡Es mi estilo!', en: 'I always wear jeans, a black T-shirt and white trainers. It\'s my style!' },
  { w: 'nico', es: 'Mi mejor amigo es muy simpático y un poco tímido, como yo.', en: 'My best friend is very nice and a bit shy, like me.' },
  { w: 'nico', es: 'Me encantan los videojuegos, pero no me gusta nada estudiar. ¡Ja, ja!', en: 'I love video games, but I don\'t like studying at all. Ha ha!', pic: '🎮' },
  { w: 'nico', es: 'No me gusta mucho bailar: prefiero el móvil. Instagram es mi red social favorita, y veo películas en el móvil.', en: 'I don\'t like dancing much: I prefer my phone. Instagram is my favourite social network, and I watch films on my phone.' },
  { w: 'nico', es: 'A mis amigos les encanta Instagram. ¡Y a mí también!', en: 'My friends love Instagram. And so do I!' },
  { w: 'nico', es: 'No me gustan nada los lunes.', en: 'I don\'t like Mondays at all.', ch: [
    { es: 'A mí tampoco.', en: 'Me neither.', r: [{ w: 'nico', es: '¡Claro! Los lunes hay clase.', en: 'Of course! On Mondays there are classes.' }] },
    { es: 'A mí sí.', en: 'I do.', r: [{ w: 'nico', es: '¿Sí? ¡Qué raro! Ja, ja.', en: 'Really? How strange! Ha ha.' }] },
  ] },
  { w: 'h', es: '¿Cuál es tu usuario de Instagram? ¿Cómo se escribe? ¿Con be o con uve?', en: 'What\'s your Instagram username? How do you spell it? With a B or with a V?' },
  { w: 'nico', es: 'Nico, barra baja, Lavapiés. Con uve, como el barrio.', en: 'Nico, underscore, Lavapiés. With a V, like the neighbourhood.' },
  { w: 'sara', es: 'Nico es un poco tímido, pero es muy inteligente y muy responsable. ¿Y tu novia, Nico?', en: 'Nico is a bit shy, but he\'s very intelligent and very responsible. And your girlfriend, Nico?' },
  { w: 'nico', es: '¡Tía! ¡No tengo novia! Ja, ja.', en: 'Auntie! I don\'t have a girlfriend! Ha ha.' },
  { w: 'n', es: 'En la fiesta, todos hablan de sus gustos. ¿Y a ti, qué te gusta? ¡Contesta!', en: 'At the party, everyone talks about what they like. And what do you like? Answer!' },
  { run: 'gustos' },
  { stage: ['fiesta', ['pablo', 'ana', 'h', 'nico', 'amparo'], '¡Feliz cumpleaños, Martina!'] },
  { w: 'pablo', es: '¡{name}! ¡Qué fiesta! Esta familia es muy simpática.', en: '{name}! What a party! This family is really nice.' },
  { w: 'pablo', es: 'Mira: llevo la camisa blanca, unos pantalones negros, unos zapatos negros, la corbata azul... ¡y el cinturón negro! ¿Qué tal estoy?', en: 'Look: I\'m wearing the white shirt, black trousers, black shoes, the blue tie... and the black belt! How do I look?', ch: [
    { es: '¡Muy guapo!', en: 'Very handsome!', r: [{ w: 'pablo', es: '¡Gracias! Tú también estás muy guap{o|a}.', en: 'Thanks! You look great too.' }] },
    { es: '¿Una corbata en una fiesta? ¡Ja, ja!', en: 'A tie at a party? Ha ha!', r: [{ w: 'pablo', es: '¡Soy muy elegante! Ja, ja.', en: 'I\'m very stylish! Ha ha.' }] },
  ] },
  { w: 'ana', es: 'Yo siempre llevo unos vaqueros y un jersey amarillo. ¡Me encanta el amarillo!', en: 'I always wear jeans and a yellow jumper. I love yellow!' },
  { w: 'ana', es: 'Hago muchas fotos de la fiesta. ¡Después subo las fotos a Instagram!', en: 'I\'m taking lots of photos of the party. Later I\'ll upload the photos to Instagram!', pic: '📷' },
  { w: 'nico', es: '¡Eh! ¡Mirad! Una foto nueva en Instagram.', en: 'Hey! Look (all of you)! A new photo on Instagram.', pic: '📱', do: () => Perfil.post(W3_POSTS.tejado) },
  { w: 'h', es: '¡Es Zeta! ¡Con la bufanda roja de la tienda!', en: 'It\'s Zeta! With the red scarf from the shop!' },
  { w: 'nico', es: 'La foto es de una chica del número catorce. ¡Es aquí al lado! Los tejados están muy cerca.', en: 'The photo is from a girl at number fourteen. It\'s right next door! The roofs are very close.' },
  { w: 'amparo', es: 'Ya es de noche. ¿Quieres ir a buscar a Zeta? Nico va contigo.', en: 'It\'s already dark. Do you want to go and look for Zeta? Nico is going with you.', do: () => Perfil.hide() },
  { w: 'amparo', es: '¿Vais ahora? Podéis ir por la terraza.', en: 'Are you two going now? You can go across the terrace.' },
  { w: 'h', es: '¡Sí! Quiero ir ahora. ¡Vamos, Nico!', en: 'Yes! I want to go now. Let\'s go, Nico!' },
];

// ---------------- Episode 6 · Los tejados (platform, night) ----------------
SCRIPTS.w3nico = [
  { w: 'nico', es: 'Mira mi móvil: la foto es muy reciente. ¡Zeta está cerca!', en: 'Look at my phone: the photo is very recent. Zeta is close!', pic: '📱' },
  { w: 'nico', es: 'En Instagram, mucha gente sube fotos de Zeta. ¡Es muy famosa en Lavapiés! Ja, ja.', en: 'On Instagram, lots of people upload photos of Zeta. She\'s really famous in Lavapiés! Ha ha.' },
  { w: 'nico', es: 'Zeta es una gata muy sociable: ¡le encanta la gente!', en: 'Zeta is a very sociable cat: she loves people!' },
  { w: 'nico', es: '¡Cuidado con las palomas!', en: 'Watch out for the pigeons!' },
];
SCRIPTS.w3lucia2 = [
  { w: 'lucia', es: 'Buenas noches, {name}. ¿Usted, en el tejado? ¡Ja, ja!', en: 'Good evening, {name}. You, on the roof? Ha ha! (formal)' },
  { w: 'lucia', es: 'Yo llevo pijama, zapatillas y un abrigo: ¡ya es tarde!', en: 'I\'m wearing pyjamas, slippers and a coat: it\'s already late!', pic: '🛌' },
  { w: 'lucia', es: '¿Busca a su gata? Está allí, a la derecha.', en: 'Are you looking for your cat? She\'s over there, on the right. (formal)' },
];
SCRIPTS.w3elena2 = [
  { w: 'elena', es: '¡Hola, {name}! Ya estoy en casa. Me encantan las fiestas, pero prefiero dormir temprano.', en: 'Hi, {name}! I\'m already home. I love parties, but I prefer to go to bed early.' },
  { w: 'elena', es: 'Ya llevo pijama. Me gusta leer en la terraza por la noche: es muy tranquilo.', en: 'I\'m already in my pyjamas. I like reading on the terrace at night: it\'s very peaceful.', pic: '📖🌙' },
];
SCRIPTS.w3sergio = [
  { w: 'sergio', es: 'Buenas noches. Mañana madrugo: abro la churrería a las seis. ¡Ahora, pijama y a la cama!', en: 'Good evening. Tomorrow I get up early: I open the churros shop at six. Now, pyjamas and off to bed!', pic: '🥨' },
  { w: 'sergio', es: '¡No me gusta nada madrugar los domingos!', en: 'I don\'t like getting up early on Sundays at all!', ch: [
    { es: '¡A mí tampoco!', en: 'Me neither!', r: [{ w: 'sergio', es: '¡Claro! ¡A nadie le gusta! Ja, ja.', en: 'Of course! Nobody likes it! Ha ha.' }] },
    { es: 'A mí sí. ¡Me encanta madrugar!', en: 'I do. I love getting up early!', r: [{ w: 'sergio', es: '¿Sí? ¡Pues mañana, a las seis, en la churrería! Ja, ja.', en: 'Really? Then tomorrow, at six, at the churros shop! Ha ha.' }] },
  ] },
];
SCRIPTS.w3omar = [
  { w: 'omar', es: '¡Hola, {name}! Trabajo de noche. Desde aquí veo todo el barrio.', en: 'Hi, {name}! I work at night. From here I can see the whole neighbourhood.', pic: '🌃' },
  { w: 'omar', es: '¿Una gata con una bufanda roja? ¡Sí! Va al número catorce.', en: 'A cat with a red scarf? Yes! She\'s going to number fourteen.' },
];
SCRIPTS.w3hugo2 = [
  { w: 'hugo', es: '¡Hola otra vez! Vivo aquí. Por la noche canto en mi terraza.', en: 'Hi again! I live here. At night I sing on my terrace.', pic: '🎸🌙' },
  { w: 'hugo', es: 'A mis vecinos no les gusta mucho... ¡pero a mí me encanta! Ja, ja.', en: 'My neighbours don\'t like it much... but I love it! Ha ha.' },
];
SCRIPTS.w3conchi = [
  { w: 'conchi', es: '¡Hola otra vez! Vivo aquí, en el número diez. Tengo frío: llevo mi abrigo y un pañuelo.', en: 'Hello again! I live here, at number ten. I\'m cold: I\'m wearing my coat and a scarf.' },
  { w: 'conchi', es: 'Soy mayor, pero soy muy activa y muy abierta. Me encanta bailar, viajar y conocer gente.', en: 'I\'m old, but I\'m very active and very open. I love dancing, travelling and meeting people.', pic: '💃' },
  { w: 'conchi', es: '¡Y me encantan las redes sociales! Sigo a Zeta en Instagram. Ja, ja.', en: 'And I love social networks! I follow Zeta on Instagram. Ha ha.', pic: '📱' },
  { w: 'conchi', es: 'Mira, allí hay ropa en las cuerdas: calcetines, camisas, ropa interior... ¡y una gata!', en: 'Look, over there there are clothes on the washing lines: socks, shirts, underwear... and a cat!', pic: '🧦👔🐈' },
];
SCRIPTS.w3ana2 = [
  { w: 'ana', es: '¡{name}! ¡Mira! Zeta está allí, detrás de la chimenea. ¡Con su bufanda roja!', en: '{name}! Look! Zeta is over there, behind the chimney. With her red scarf!', pic: '🐈🧣' },
  { w: 'ana', es: 'Cuidado: hay ropa interior y calcetines en las cuerdas. Despacio, muy despacio...', en: 'Careful: there\'s underwear and there are socks on the washing lines. Slowly, very slowly...' },
];
LEVELS.w3tejados = {
  title: 'Los tejados', time: 'night', width: 172, exit: 165, exitLabel: '🐈 Nº 14', exitNeeds: 'w3ana2',
  exitMsg: '¿Dónde está Zeta? Habla con Ana.',
  intro: [{ w: 'n', es: 'Los tejados de Lavapiés. Son las nueve de la noche. Hay ropa en las cuerdas: camisas, calcetines, ropa interior...', en: 'The rooftops of Lavapiés. It\'s nine at night. There are clothes on the washing lines: shirts, socks, underwear...' }],
  signs: [[4, '🌙 Los tejados'], [42, '🕘 Son las nueve.'], [60, '🕘 Son las nueve y cinco.'], [80, '🕘 Son las nueve y diez.'], [92, '⚠️ ¡Cuidado!'], [102, '🕘 Son las nueve y cuarto.'],
    [112, '🕤 Son las nueve y veinte.'], [124, '🕤 Son las nueve y veinticinco.'], [133, '🕤 Son las nueve y media.'], [161, '🐈 Nº 14 ➜']],
  buildings: [[8, 7, 4, 'Nº 12', '#5b2c6f'], [30, 6, 3, 'TERRAZA', '#4a235a'], [52, 8, 4, 'Nº 10', '#34495e'], [76, 6, 3, 'ÁTICO', '#2e4053'], [100, 8, 4, 'Nº 8', '#424949'],
    [124, 7, 3, 'TERRAZA', '#283747'], [148, 9, 5, 'Nº 14', '#784212']],
  npcs: [[12, 'nico', 'w3nico'], [24, 'vecina', 'w3amb0'], [36, 'lucia', 'w3lucia2'], [48, 'vecino', 'w3amb1'], [60, 'elena', 'w3elena2'], [72, 'sergio', 'w3sergio'],
    [86, 'vecina2', 'w3amb2'], [98, 'omar', 'w3omar'], [112, 'hugo', 'w3hugo2'], [126, 'conchi', 'w3conchi'], [140, 'vecino', 'w3amb3'], [156, 'ana', 'w3ana2']],
  q: [[16, 10, 'coin'], [17, 10, 'el traje'], [44, 10, 'la pajarita'], [45, 10, 'coin'], [66, 10, 'el chaleco'], [67, 10, 'la sudadera'], [104, 10, 'coin'], [105, 10, 'la cazadora'],
    [118, 9, 'la blusa'], [119, 9, 'coin'], [146, 9, 'el camisón'], [147, 9, 'coin']],
  plats: [[78, 11, 3, 'p'], [82, 8, 3, 'p'], [86, 5, 7, 'p'], [132, 11, 3, 'p']],
  steps: [[142, 3]],
  stickers: [[28, 12, 'la ropa interior'], [56, 12, 'los calcetines'], [84, 3, 'los calzoncillos'], [87, 3, 'las bragas'], [90, 3, 'el sujetador'], [108, 12, 'las medias'],
    [136, 9, 'los complementos'], [152, 12, 'el calzado'], [160, 12, 'los zapatos de tacón']],
  coins: [[20, 12, 3], [83, 4, 2], [90, 4, 2], [128, 12, 3]],
  gaps: [[20, 2], [64, 2], [94, 3], [134, 2]],
  enemies: [32, 58, 92, 116, 138],
  zeta: [26, 92, 150],
};
SCRIPTS.w3end = [
  { stage: ['night', ['ana', 'h']] },
  { run: 'boss3' },
  { stage: ['terraza', ['nico', 'h', 'z', 'ana'], 'Nº 14'] },
  { w: 'n', es: 'El tejado del número catorce. Detrás de una chimenea hay una gata gris... con una bufanda roja.', en: 'The roof of number fourteen. Behind a chimney there\'s a grey cat... with a red scarf.', pic: '🐈🧣' },
  { w: 'n', es: 'Y detrás de Zeta... ¡un gato negro! Salta a otro tejado y... ¡adiós!', en: 'And behind Zeta... a black cat! He jumps to another roof and... bye!', pic: '🐈‍⬛', clue: 'w3c3' },
  { w: 'z', es: '¡Miau!', en: 'Meow!' },
  { w: 'h', es: '¡Zeta! ¡Por fin!', en: 'Zeta! At last!' },
  { w: 'nico', es: '¡Qué guapa con su bufanda!', en: 'She looks so pretty with her scarf!' },
  { w: 'ana', es: '¡Una foto, por favor! Zeta, mira aquí...', en: 'A photo, please! Zeta, look here...', pic: '📸' },
  { stage: ['terraza', ['manolo', 'amparo', 'martina', 'h', 'z', 'irene'], '¡Feliz cumpleaños, Martina!'] },
  { w: 'amparo', es: '¡Bienvenida otra vez, Zeta! Toby está en casa, tranquilo. Mira, Zeta come un poco de jamón.', en: 'Welcome back, Zeta! Toby is at home, calm. Look, Zeta is eating a bit of ham.' },
  { w: 'amparo', es: 'Martina, cariño, ¿dónde está tu abrigo? Ya es muy tarde.', en: 'Martina, sweetheart, where\'s your coat? It\'s very late now.', pic: '🧥' },
  { w: 'martina', es: '¡Zeta! ¿Te gusta mi camiseta? ¡Tiene un gato como tú!', en: 'Zeta! Do you like my T-shirt? It has a cat like you!', pic: '👚🐈' },
  { w: 'manolo', es: '¡Una foto de familia! Todos juntos: los abuelos, los padres, los hijos, los primos... ¡y Zeta!', en: 'A family photo! Everyone together: grandparents, parents, children, cousins... and Zeta!', pic: '📸👨‍👩‍👧‍👦' },
  { w: 'irene', es: '¡Martina quiere una foto con Zeta!', en: 'Martina wants a photo with Zeta!' },
  { w: 'ana', es: '¿Queréis una foto aquí o allí? ¿Preferís la mesa o las plantas?', en: 'Do you (all) want a photo here or over there? Do you prefer the table or the plants?' },
  { w: 'n', es: '¡Clic! Una foto con toda la familia y los amigos.', en: 'Click! A photo with the whole family and the friends.' },
  { w: 'ana', es: 'Zeta es muy inteligente. Una pregunta: ¿qué hace Zeta todo el día? ¿Adónde va? ¿Con quién?', en: 'Zeta is very clever. A question: what does Zeta do all day? Where does she go? Who with?' },
  { w: 'h', es: 'No sé... ¡Es un misterio!', en: 'I don\'t know... It\'s a mystery!' },
  { w: 'ana', es: 'Tengo una idea: una cámara muy pequeña en el collar de Zeta. ¡Y mañana vemos su día!', en: 'I have an idea: a very small camera on Zeta\'s collar. And tomorrow we watch her day!', pic: '📷🐈' },
  { w: 'h', es: '¡Qué buena idea! Un día normal de Zeta... ¡en vídeo!', en: 'What a good idea! A normal day in Zeta\'s life... on video!' },
  { stage: ['night', ['h', 'z']] },
  { w: 'n', es: 'El diario de {name}.', en: '{name}\'s diary.', pic: '📔' },
  { w: 'h', es: 'Hoy es sábado: ¡el cumpleaños de Martina!', en: 'Today is Saturday: Martina\'s birthday!' },
  { w: 'h', es: 'Por la mañana, Irene y yo creamos mi cuenta de Instagram. Mi contraseña es un secreto.', en: 'In the morning, Irene and I create my Instagram account. My password is a secret.' },
  { w: 'h', es: 'En el Retiro hay mucha gente: unos pasean, otros corren o hacen deporte.', en: 'In the Retiro there are lots of people: some go for walks, others run or do sport.' },
  { w: 'h', es: 'Con Ana, busco a la gente de su foto: una chica alta con gafas, un señor mayor con bigote...', en: 'With Ana, I look for the people in her photo: a tall girl with glasses, an older man with a moustache...' },
  { w: 'h', es: 'En la tienda de ropa, Marta es muy amable. ¡Y yo ayudo a sus clientes!', en: 'In the clothes shop, Marta is very kind. And I help her customers!' },
  { w: 'h', es: 'El regalo de Martina es una camiseta morada con un gato. ¡Le encanta!', en: 'Martina\'s present is a purple T-shirt with a cat. She loves it!' },
  { w: 'h', es: 'La familia de Amparo es muy grande: su marido, sus hijos, sus nietos y su hermana Conchi.', en: 'Amparo\'s family is very big: her husband, her children, her grandchildren and her sister Conchi.' },
  { w: 'h', es: 'Nico es tímido, Sara es muy habladora y Manolo es muy divertido. Andrés es muy generoso y Conchi es muy abierta y muy sociable.', en: 'Nico is shy, Sara is very talkative and Manolo is very funny. Andrés is very generous and Conchi is very open and very sociable.' },
  { w: 'h', es: 'Nico siempre lleva unos vaqueros y una camiseta negra. Luis lleva un jersey gris.', en: 'Nico always wears jeans and a black T-shirt. Luis is wearing a grey jumper.' },
  { w: 'h', es: 'Rocío y Andrés van al museo los domingos. Y Conchi va a la discoteca. ¡Qué familia!', en: 'Rocío and Andrés go to the museum on Sundays. And Conchi goes to the club. What a family!' },
  { w: 'h', es: 'A Martina le encanta bailar, y a Manolo le gusta mucho el fútbol.', en: 'Martina loves dancing, and Manolo really likes football.' },
  { w: 'h', es: 'Por la noche, Zeta está en un tejado, con una bufanda roja. ¡Qué gata!', en: 'At night, Zeta is on a roof, with a red scarf. What a cat!' },
  { w: 'h', es: 'Mañana, Ana pone una cámara en el collar de Zeta. ¿Qué hace Zeta un día normal?', en: 'Tomorrow, Ana is putting a camera on Zeta\'s collar. What does Zeta do on a normal day?' },
  { w: 'h', es: 'Ahora, pijama y a la cama. ¡Buenas noches, Lavapiés!', en: 'Now, pyjamas and off to bed. Good night, Lavapiés!' },
  { w: 'n', es: 'Y ahora, tú. ¿Cómo eres? Escribe tu diario.', en: 'And now, you. What are you like? Write your diary.', pic: '📔' },
  { run: 'diario3' },
  { w: 'n', es: 'Fin del Mundo 3. ¡Muy bien, {name}! Próximo: Mundo 4, «Un día normal».', en: 'End of World 3. Well done, {name}! Next: World 4, "A normal day".', pic: '🏆' },
];

// ---------------- ambient small talk: brings back the words you tapped (getFocusWords) ----------------
const W3_AMBIENT = [
  { w: 'paseante', es: '¡Qué día tan bonito! Me encantan los sábados.', en: 'What a lovely day! I love Saturdays.' },
  { w: 'paseante2', es: 'Los fines de semana no trabajo. ¡Qué bien!', en: 'I don\'t work at weekends. Great!' },
  { w: 'paseante', es: '¿Qué hora es? ¡Uf! Llego tarde al cine.', en: 'What time is it? Phew! I\'m late for the cinema.' },
  { w: 'paseante2', es: 'Soy enfermera y trabajo en el hospital. Hoy no: ¡hoy paseo!', en: 'I\'m a nurse and I work at the hospital. Not today: today I\'m going for a walk!' },
  { w: 'paseante2', es: 'Mi hija vive en París. Habla francés, inglés y español.', en: 'My daughter lives in Paris. She speaks French, English and Spanish.' },
  { w: 'paseante', es: 'Busco una farmacia. ¿Hay una farmacia cerca?', en: 'I\'m looking for a pharmacy. Is there a pharmacy nearby?' },
  { w: 'paseante', es: 'Mi móvil no tiene batería. ¿Dónde puedo cargar el móvil?', en: 'My phone has no battery. Where can I charge my phone?' },
  { w: 'paseante2', es: 'Hoy como con mis abuelos. ¡Mi abuela cocina muy bien!', en: 'Today I\'m having lunch with my grandparents. My grandma cooks really well!' },
  { w: 'paseante', es: 'El metro está muy cerca, a cinco minutos a pie.', en: 'The metro is very close, five minutes on foot.' },
  { w: 'paseante2', es: 'Tengo un perro y dos gatos. ¡Me encantan los animales!', en: 'I have a dog and two cats. I love animals!' },
  { w: 'paseante', es: 'Mi profesora de español habla muy rápido. ¡Uf!', en: 'My Spanish teacher speaks really fast. Phew!' },
  { w: 'paseante2', es: 'Un café con leche en el parque: dos euros. ¡Es un poco caro!', en: 'A white coffee in the park: two euros. It\'s a bit expensive!' },
  { w: 'paseante', es: 'No entiendo el mapa del parque. ¡Es muy grande!', en: 'I don\'t understand the map of the park. It\'s very big!' },
  { w: 'vecina', es: 'Vivo en un piso compartido con dos compañeros. ¡Somos muy ordenados!', en: 'I live in a shared flat with two flatmates. We\'re very tidy!' },
  { w: 'vecino', es: 'Mi novia es italiana. ¡Cocina una pasta muy rica!', en: 'My girlfriend is Italian. She cooks really tasty pasta!' },
  { w: 'vecina2', es: 'Hoy es mi cumpleaños: tengo setenta años. ¡Qué mayor soy!', en: 'Today is my birthday: I\'m seventy. I\'m so old!' },
  { w: 'vecino', es: 'Me gusta leer el periódico en la terraza.', en: 'I like reading the newspaper on the terrace.' },
  { w: 'vecina', es: 'Mi hermano es taxista: trabaja de noche.', en: 'My brother is a taxi driver: he works at night.' },
  { w: 'vecino', es: 'Estudio español en una escuela. Hay estudiantes de muchos países.', en: 'I study Spanish at a school. There are students from many countries.' },
  { w: 'vecina2', es: '¿Tienes un bolígrafo? Necesito escribir un número de teléfono.', en: 'Do you have a pen? I need to write down a phone number.' },
  { w: 'vecino', es: 'Mi trabajo está lejos, en Tetuán. Voy en autobús.', en: 'My work is far away, in Tetuán. I go by bus.' },
  { w: 'vecina', es: 'Esta noche tengo frío: llevo abrigo y bufanda.', en: 'I\'m cold tonight: I\'m wearing a coat and a scarf.' },
  { w: 'vecina', es: 'Mi abuela tiene noventa años... ¡y todavía baila!', en: 'My grandma is ninety... and she still dances!' },
  { w: 'vecino', es: '¿Cómo se dice «weekend» en español? ¡Ah, sí! «Fin de semana».', en: 'How do you say "weekend" in Spanish? Ah, yes! "Fin de semana".' },
];
const W3_AMB_SLOTS = ['w3amb0', 'w3amb1', 'w3amb2', 'w3amb3'];
// fills SCRIPTS.w3amb0..3 for one level: lines that hold your tapped words first, the rest at random.
// The speaker is the NPC standing in that slot (paseantes in the Retiro, neighbours on the rooftops).
function w3Ambient(level) {
  const focus = getFocusWords(8).map(e => e.key);
  const slots = LEVELS[level].npcs.filter(n => /^w3amb/.test(n[2]));
  const pool = W3_AMBIENT.filter(l => slots.some(n => n[1] === l.w));
  const scored = shuffle(pool).map(l => { const t = tokens(l.es), hit = focus.find(f => t.includes(f)); return { l, hit, s: hit ? 1 : 0 }; }).sort((a, b) => b.s - a.s);
  slots.forEach(([, id, key], i) => {
    const mine = scored.filter(x => x.l.w === id), x = mine[i % mine.length] || scored[i % scored.length];
    SCRIPTS[key] = [{ w: id, es: x.l.es, en: x.l.en, hl: x.hit }];
  });
}
W3_AMB_SLOTS.forEach((k, i) => { SCRIPTS[k] = [{ w: W3_AMBIENT[i].w, es: W3_AMBIENT[i].es, en: W3_AMBIENT[i].en }]; });

// ---------------- episodes (map) ----------------
const WORLD3 = {
  n: 3, unit: 3, es: 'Mundo 3 · ¿Cómo somos?', en: 'World 3 · What are we like?',
  episodes: [
    { id: 'w3e1', es: 'La foto', en: 'The photo', icon: '📷', x: 10, y: 56,
      play(done) { Stage.set('flat', ['irene', 'h', 'z']); Dialogue.run(SCRIPTS.w3e1, done); } },
    { id: 'w3e2', es: 'El Retiro', en: 'Retiro Park', icon: '🌳', x: 25, y: 24,
      play(done) { w3Ambient('w3retiro'); Game.setScene(PlatformScene(LEVELS.w3retiro, done)); } },
    { id: 'w3e3', es: '¿Quién es?', en: 'Who is it?', icon: '👀', x: 40, y: 56,
      play(done) { Stage.set('park', ['ana', 'h']); Dialogue.run(SCRIPTS.w3e3, done); } },
    { id: 'w3e4', es: 'La tienda de ropa', en: 'The clothes shop', icon: '🛍️', x: 55, y: 24,
      play(done) { Stage.set('shop', ['marta', 'h']); Dialogue.run(SCRIPTS.w3e4, done); } },
    { id: 'w3e5', es: 'La fiesta', en: 'The party', icon: '🎂', x: 71, y: 56,
      play(done) { Stage.set('fiesta', ['amparo', 'martina', 'h', 'irene']); Dialogue.run(SCRIPTS.w3e5, done); } },
    { id: 'w3e6', es: 'Los tejados', en: 'The rooftops', icon: '🌙', x: 87, y: 24,
      play(done) { w3Ambient('w3tejados'); Game.setScene(PlatformScene(LEVELS.w3tejados, () => (UI.clear(), Dialogue.run(SCRIPTS.w3end, () => { SAVE.gems[3] = true; persist(); done(); Screens.gem(3); })))); } },
  ],
  // every mini-game sentence, for tools/coverage.js and tools/speech_lines.js: [text, speaker id, source, tag?]
  // tag: none = every player sees it · 'opt' = only after a tap · 'alt:<group>' = one sentence of the group
  texts() {
    const out = [];
    for (const P of Object.values(W3_POSTS)) { out.push([P.caption[0], null, 'insta'], [P.likes + ' me gusta', null, 'insta']); for (const c of P.comments) out.push([c[1], null, 'insta']); }
    out.push([PERFIL_LABELS, null, 'insta'], ['0 publicaciones · 2 seguidos', null, 'insta']);
    for (const R of W3_QUIEN.rounds) out.push([R.say, R.who, 'quien'], [R.intro, R.target, 'quien']);
    for (const R of W3_SHOP.rounds) out.push([R.say, R.who, 'tienda'], [R.yes, W3_SHOP.who, 'tienda']);
    for (const it of W3_SHOP.items) out.push([it.say, W3_SHOP.who, 'tienda', 'opt']);
    const O = W3_SHOP.outfit; out.push([O.say, W3_SHOP.who, 'tienda'], [O.end, W3_SHOP.who, 'tienda', 'alt:pay'], [O.none, W3_SHOP.who, 'tienda', 'alt:pay']);
    out.push([W3_ARBOL.intro, W3_ARBOL.who, 'arbol'], [W3_ARBOL.end, W3_ARBOL.who, 'arbol']);
    for (const s of W3_ARBOL.steps) out.push([s.say, W3_ARBOL.who, 'arbol']);
    W3_GUSTOS.rounds.forEach((R, i) => out.push([R.say, R.who, 'gustos'], [R.same, R.who, 'gustos', 'alt:g' + i], [R.diff, R.who, 'gustos', 'alt:g' + i]));
    for (const o of W3_GUSTOS.opts) out.push([o.es, 'h', 'gustos']);
    out.push([W3_GUSTOS.end, W3_GUSTOS.who, 'gustos', 'alt:end'], [W3_GUSTOS.endLow, W3_GUSTOS.who, 'gustos', 'alt:end']);
    return out;
  },
  // sentences that are only ever spoken by a kit (wrong-answer replies, the shop total): recorded, not counted as content
  speech() {
    const out = [];
    for (const R of W3_QUIEN.rounds) out.push([W3_QUIEN.wrong, R.who]);
    for (const it of W3_SHOP.items) for (const who of new Set(W3_SHOP.rounds.map(R => R.who))) out.push([thatIsFor(W3_SHOP.thatIs, it.name) + ' ' + it.name + '.', who]);
    for (const s of W3_ARBOL.steps) out.push([s.item.wrong, W3_ARBOL.who]);
    out.push([W3_ARBOL.wrongSlot, W3_ARBOL.who]);
    for (const R of W3_GUSTOS.rounds) out.push([W3_GUSTOS.again, R.who]);
    // every total the shop can say: one item (or none) per category
    const byCat = {}; for (const it of W3_SHOP.items) (byCat[it.cat] = byCat[it.cat] || [0]).push(it.price);
    let sums = new Set([0]);
    for (const prices of Object.values(byCat)) { const n = new Set(); for (const s of sums) for (const p of prices) n.add(s + p); sums = n; }
    for (const n of sums) if (n) out.push([W3_SHOP.outfit.total.replace('{n}', euroWords(n)), W3_SHOP.who]);
    return out;
  },
  ambient: () => W3_AMBIENT.map(l => [l.es, [l.w], 'ambient']),
};
WORLDS.push(WORLD3);

Object.assign(INLINE, {
  busca: d => BuscaPersona(W3_QUIEN, d),
  tienda: d => Tienda(W3_SHOP, d),
  arbol: d => ArbolFamilia(W3_ARBOL, d),
  gustos: d => ATiTambien(W3_GUSTOS, d),
});

// ---------------- grammar gem 3 ----------------
GEMS[3] = `
<p class="lead">Everything you used in World 3, in one place. Tap any <b>highlighted Spanish</b> to hear it.</p>
<h3>1 · Describing people: ser · tener · llevar</h3>
<table><tr><th>ser + adjective</th><th>tener + hair / eyes</th><th>llevar + beard, glasses, clothes</th></tr>
<tr><td><i>Es alta y simpática.</i></td><td><i>Tiene el pelo rizado.</i></td><td><i>Lleva gafas.</i></td></tr>
<tr><td><i>Es moreno y bajito.</i></td><td><i>Tiene los ojos verdes.</i></td><td><i>Lleva barba y bigote.</i></td></tr>
<tr><td><i>Es mayor.</i> (polite for old)</td><td><i>Tiene el pelo largo y liso.</i></td><td><i>Lleva una falda roja.</i></td></tr></table>
<p>With beard and moustache you hear both: <i>lleva barba</i> / <i>tiene barba</i>.</p>
<p><b>llevar</b> + clothes = "to be wearing": <i>Hoy llevo unos vaqueros y una camiseta blanca.</i> → Today I'm wearing jeans and a white T-shirt.</p>
<table><tr><th></th><th>llevar</th></tr><tr><td>yo</td><td>llevo</td></tr><tr><td>tú</td><td>llevas</td></tr><tr><td>él / ella / usted</td><td>lleva</td></tr>
<tr><td>nosotros/as</td><td>llevamos</td></tr><tr><td>vosotros/as</td><td>lleváis</td></tr><tr><td>ellos / ellas / ustedes</td><td>llevan</td></tr></table>
<h3>2 · Adjectives agree with the person or thing</h3>
<table><tr><th>ending</th><th>masc.</th><th>fem.</th><th>plural</th></tr>
<tr><td>-o / -a</td><td><i>alto, rojo</i></td><td><i>alta, roja</i></td><td><i>altos, altas, rojos, rojas</i></td></tr>
<tr><td>-e</td><td colspan="2"><i>alegre, verde, amable</i></td><td><i>alegres, verdes</i></td></tr>
<tr><td>-ista</td><td colspan="2"><i>optimista</i></td><td><i>optimistas</i></td></tr>
<tr><td>consonant</td><td colspan="2"><i>azul, gris, joven, marrón</i></td><td><i>azules, grises, jóvenes, marrones</i></td></tr>
<tr><td>-or (people)</td><td><i>hablador, trabajador</i></td><td><i>habladora, trabajadora</i></td><td><i>habladores</i></td></tr></table>
<p>The colour goes <b>after</b> the noun and agrees: <i>la camisa blanca</i> · <i>los zapatos marrones</i> · <i>las botas negras</i> · <i>el jersey verde</i>. <i>naranja</i> and <i>rosa</i> are the same for masculine and feminine: <i>el jersey naranja</i>, <i>la gorra naranja</i>. In the plural you hear both: <i>unas zapatillas rosas</i> or <i>rosa</i>.</p>
<p>Softer words: <i>bajito</i>, <i>gordito</i> (a bit short / chubby) · <i>mayor</i> is more polite than <i>viejo</i>.</p>
<h3>3 · gustar · encantar</h3>
<p>The thing you like is the subject: <b>gusta</b> + one thing or a verb, <b>gustan</b> + plural.</p>
<table><tr><th></th><th>one thing / verb</th><th>plural</th></tr>
<tr><td>(a mí) me</td><td rowspan="6"><i>gusta el fútbol</i><br><i>gusta bailar</i></td><td rowspan="6"><i>gustan los gatos</i><br><i>encantan los museos</i></td></tr>
<tr><td>(a ti) te</td></tr><tr><td>(a él / ella / usted) le</td></tr><tr><td>(a nosotros/as) nos</td></tr><tr><td>(a vosotros/as) os</td></tr><tr><td>(a ellos / ellas / ustedes) les</td></tr></table>
<p><i>A Martina le encanta bailar.</i> · <i>A Leo le encanta el fútbol.</i> · <i>A mis vecinos no les gusta mucho.</i> Not <s>Yo gusto el café</s> → <i>Me gusta el café.</i></p>
<p>How much: <i>me encanta</i> > <i>me gusta mucho</i> > <i>me gusta</i> > <i>no me gusta mucho</i> > <i>no me gusta nada</i>.</p>
<h3>4 · Me too / me neither</h3>
<table><tr><th>They say</th><th>Same</th><th>Different</th></tr>
<tr><td><i>Me gusta el fútbol.</i></td><td><i>A mí también.</i></td><td><i>A mí no.</i></td></tr>
<tr><td><i>No me gusta madrugar.</i></td><td><i>A mí tampoco.</i></td><td><i>A mí sí.</i></td></tr></table>
<h3>5 · querer · preferir + infinitive (or a thing)</h3>
<table><tr><th></th><th>querer</th><th>preferir</th></tr><tr><td>yo</td><td>quiero</td><td>prefiero</td></tr><tr><td>tú</td><td>quieres</td><td>prefieres</td></tr>
<tr><td>él / ella / usted</td><td>quiere</td><td>prefiere</td></tr><tr><td>nosotros/as</td><td>queremos</td><td>preferimos</td></tr>
<tr><td>vosotros/as</td><td>queréis</td><td>preferís</td></tr><tr><td>ellos / ellas / ustedes</td><td>quieren</td><td>prefieren</td></tr></table>
<p><i>¿Quieres ir a buscar a Zeta?</i> · <i>Prefiero pasear.</i> · <i>Quiero unos guantes negros, por favor.</i> · <i>¿Quieres tarta o prefieres fruta?</i></p>
<h3>6 · The family</h3>
<p><i>el abuelo / la abuela</i> → <i>los abuelos</i> · <i>el padre / la madre</i> → <i>los padres</i> · <i>el hijo / la hija</i> → <i>los hijos</i> · <i>el hermano / la hermana</i> · <i>el tío / la tía</i> · <i>el primo / la prima</i> · <i>el marido / la mujer</i> · <i>la pareja</i> · <i>el novio / la novia</i>. A mixed group takes the masculine plural: <i>mis hijos</i> = my sons and daughters.</p>
<p>Possession with <b>de</b>: <i>el padre de Martina</i> · <i>la mujer de Luis</i> · <i>la hermana de Amparo</i>.</p>
<h3>7 · Life in Spain: Instagram and social networks</h3>
<p>To open a <b>cuenta</b> (account) on a <b>red social</b> you give your <i>correo electrónico</i>, <i>nombre completo</i>, <i>fecha de nacimiento</i> and a <i>contraseña</i> (password: long, with letters and numbers, and secret!). Then a <i>nombre de usuario</i>. You <i>subes fotos</i> (upload photos), <i>sigues</i> (follow) friends, and read their <i>comentarios</i> and <i>me gusta</i> (likes).</p>`;

// ---------------- extras (extras.js / hub.js): clues, favours, the boss, Mi diario, postcards ----------------
const W3_GIRL = (o) => Object.assign({ g: 'f', age: 'young', h: 'tall', hair: '#2b1d14', len: 'long', skin: SKIN[1], bottom: { t: 'pantalones', c: '#26324d' } }, o);
const W3_EXTRAS = {
  clues: [
    { id: 'w3c1', ep: 'w3e1', pic: '📱🐈‍⬛', notes: [['Un comentario en la foto de Ana: «¿Y el gato negro?».', 'A comment on Ana\'s photo: "And the black cat?".'], ['¿Qué gato negro?', 'What black cat?']] },
    { id: 'w3c2', ep: 'w3e4', pic: '🐈🧣', notes: [['Zeta coge una bufanda roja en la tienda.', 'Zeta takes a red scarf in the shop.'], ['Primero el anuncio, ahora la bufanda. ¿Por qué coge cosas?', 'First the advert, now the scarf. Why does she take things?']] },
    { id: 'w3c3', ep: 'w3e6', pic: '🏠🐈‍⬛', notes: [['En el tejado, detrás de Zeta, hay un gato negro.', 'On the roof, behind Zeta, there\'s a black cat.'], ['Salta a otro tejado. ¿Adónde va?', 'He jumps to another roof. Where is he going?']] },
  ],
  // ⭐ the boss: Ana, with the photo of the neighbour at number 14
  boss: {
    who: 'ana', bg: 'night', face: '📸', blur: true, track: { world: 3 },
    intro: '¡{name}! ¿Dónde está el número catorce? ¡Escucha bien!', introEn: '{name}! Where\'s number fourteen? Listen carefully!',
    wrong: 'No, eso no. Escucha otra vez.', wrongEn: 'No, not that. Listen again.',
    rounds: [
      { scene: 'roofs', say: 'Zeta está en el número catorce. Es un edificio alto, con las ventanas verdes.', en: 'Zeta is at number fourteen. It\'s a tall building, with green windows.',
        yes: '¡Sí! Es ese edificio.', yesEn: 'Yes! It\'s that building.',
        things: [{ id: 'altoA', bld: { h: 10, c: '#8e6e53', win: '#f7dc6f' }, x: 16, y: 96 }, { id: 'bajoV', bld: { h: 6, c: '#7b7d7d', win: '#58d68d' }, x: 39, y: 96 },
          { id: 'altoV', bld: { h: 10, c: '#a04000', win: '#58d68d' }, x: 62, y: 96, ok: true }, { id: 'bajoA', bld: { h: 6, c: '#5d6d7e', win: '#f7dc6f' }, x: 85, y: 96 }] },
      { scene: 'roofs', say: 'En la terraza está la chica de la foto. Es alta y tiene el pelo largo. Lleva gafas y un jersey azul.', en: 'The girl from the photo is on the roof terrace. She\'s tall and has long hair. She\'s wearing glasses and a blue jumper.',
        yes: '¡Esa es! La chica del catorce.', yesEn: 'That\'s her! The girl at number fourteen.',
        things: [{ id: 'v1', p: W3_GIRL({ glasses: true, top: { t: 'jersey', c: '#2e86c1' } }), x: 16, y: 52, ok: true },
          { id: 'v2', p: W3_GIRL({ top: { t: 'jersey', c: '#2e86c1' } }), x: 39, y: 52 },
          { id: 'v3', p: W3_GIRL({ glasses: true, top: { t: 'jersey', c: '#c0392b' } }), x: 62, y: 52 },
          { id: 'v4', p: W3_GIRL({ h: 'short', len: 'short', glasses: true, top: { t: 'jersey', c: '#2e86c1' } }), x: 85, y: 52 }] },
      { scene: 'roofs', say: 'Zeta está detrás de la chimenea pequeña, al lado de la antena.', en: 'Zeta is behind the small chimney, next to the aerial.',
        yes: '¡Ahí está! ¡Con su bufanda roja!', yesEn: 'There she is! With her red scarf!',
        decor: [{ pic: '📡', x: 30, y: 30, size: 2.4 }, { pic: '📡', x: 72, y: 30, size: 2.4 }],
        things: [{ id: 'grandeA', pic: '🧱', size: 3.4, x: 18, y: 62 }, { id: 'pequenaA', pic: '🧱', size: 1.8, x: 38, y: 66, ok: true },
          { id: 'grandeB', pic: '🧱', size: 3.4, x: 62, y: 62 }, { id: 'pequenaB', pic: '🧱', size: 1.8, x: 88, y: 66 }] },
    ],
    end: '¡Vamos al número catorce!', endEn: 'Let\'s go to number fourteen!',
  },
  diary: {
    title: ['Así soy yo', 'This is me'],
    intro: 'Tu diario: ¿cómo eres? Elige una frase en cada línea.', introEn: 'Your diary: what are you like? Choose one sentence in each line.',
    slots: [
      { id: 'a', opts: [{ es: 'Soy alt{o|a}, moren{o|a} y llevo gafas.', en: 'I\'m tall, dark-haired and I wear glasses.' },
        { es: 'Soy baj{ito|ita} y tengo el pelo corto.', en: 'I\'m a bit short and I have short hair.' },
        { es: 'Soy bastante tranquil{o|a} y muy trabajador{|a}.', en: 'I\'m quite calm and very hard-working.' }] },
      { id: 'b', opts: [{ es: 'Me encanta leer, pero no me gusta madrugar.', en: 'I love reading, but I don\'t like getting up early.' },
        { es: 'Me gusta mucho el fútbol.', en: 'I really like football.' },
        { es: 'Me encantan los museos y el cine.', en: 'I love museums and the cinema.' }] },
    ],
  },
  favores: [
    { id: 'w3f1', after: 'w3e5', icon: '🧺', title: ['La ropa de Pili', 'Pili\'s laundry'], who: 'pili', bg: 'day', pay: 4,
      intro: [
        { w: 'pili', es: '¡Hola otra vez! Soy Pili, de la lavandería. Tengo la ropa limpia de la familia de Amparo.', en: 'Hi again! I\'m Pili, from the launderette. I\'ve got the clean clothes of Amparo\'s family.', pic: '🧺' },
        { w: 'pili', es: '¿Me ayudas? Escucha: ¿para quién es?', en: 'Will you help me? Listen: who is it for?', ch: [
          { es: '¡Vale! ¿Dónde está la familia?', en: 'OK! Where is the family?', r: [{ w: 'pili', es: 'En la terraza, claro. ¡Siempre hay una fiesta!', en: 'On the roof terrace, of course. There\'s always a party!' }] }] },
      ],
      kits: [{ kit: 'escena', def: { who: 'pili', bg: 'fiesta', scene: 'park', face: '🧺', pick: 3,
        wrong: 'No, no es para esa persona. Escucha otra vez.', wrongEn: 'No, it\'s not for that person. Listen again.', yes: '¡Muy bien! ¡Gracias!', yesEn: 'Very good! Thanks!',
        pool: [
          { say: 'Esta camisa azul es para un señor mayor. Es bajito, lleva gafas y tiene bigote.', en: 'This blue shirt is for an older man. He\'s a bit short, wears glasses and has a moustache.', target: 'manolo', item: { cloth: ['camisa', '#5dade2'] } },
          { say: 'Esta camiseta negra es para un chico alto y delgado, con el pelo rizado.', en: 'This black T-shirt is for a tall, slim boy, with curly hair.', target: 'nico', item: { cloth: ['camiseta', '#222'] } },
          { say: 'Este vestido rojo es para una señora con el pelo corto y rizado.', en: 'This red dress is for a woman with short, curly hair.', target: 'sara', item: { cloth: ['vestido', '#e74c3c'] } },
          { say: 'Este vestido rosa es para una niña rubia con gafas.', en: 'This pink dress is for a blonde girl with glasses.', target: 'alba', item: { cloth: ['vestido', '#f5a9c4'] } },
        ].map(R => Object.assign(R, { things: ['manolo', 'nico', 'sara', 'alba'].map((id, k) => ({ id, p: W3_FAMILY[id], x: 18 + k * 21, y: 55 })) })) } }],
      thanks: [{ w: 'pili', es: '¡Perfecto! Cada persona tiene su ropa. Aquí tienes cuatro euros.', en: 'Perfect! Everyone has their clothes. Here are four euros.', pic: '💶' }],
      again: [{ w: 'pili', es: '¡Más ropa limpia! Gracias, {name}. ¡Eres muy trabajador{|a}!', en: 'More clean clothes! Thanks, {name}. You\'re very hard-working!' }] },
    { id: 'w3f2', after: 'w3e5', icon: '💬', title: ['El comentario de Conchi', 'Conchi\'s comment'], who: 'conchi', bg: 'fiesta', pay: 2,
      intro: [
        { w: 'conchi', es: '¡Hola, {name}! Mira esta foto de Zeta en Instagram. ¡Me encanta!', en: 'Hi, {name}! Look at this photo of Zeta on Instagram. I love it!', pic: '📱', do: () => Perfil.post(W3_POSTS.tejado) },
        { w: 'conchi', es: 'Quiero escribir un comentario, pero no escribo bien en el móvil. ¿Me ayudas?', en: 'I want to write a comment, but I can\'t type well on my phone. Will you help me?', ch: [
          { es: '¡Claro! ¿Qué quieres escribir?', en: 'Of course! What do you want to write?', r: [{ w: 'conchi', es: 'Escucha y ordena las palabras. ¡Gracias, cariño!', en: 'Listen and put the words in order. Thanks, dear!', do: () => Perfil.hide() }] }] },
      ],
      kits: [{ kit: 'ordena', def: { who: 'conchi', items: [
        { es: '¡Qué gata tan guapa!', en: 'What a pretty cat!' },
        { es: 'Me encanta su bufanda roja.', en: 'I love her red scarf.' },
        { es: '¡Besos para Zeta!', en: 'Kisses for Zeta!' },
      ] } }],
      thanks: [
        { w: 'conchi', es: '¡Mira! Ya está mi comentario. ¡Qué bien!', en: 'Look! My comment is there now. Great!', do: () => Perfil.post(Object.assign({}, W3_POSTS.tejado, { comments: [...W3_POSTS.tejado.comments, ['@conchi_baila', '¡Qué gata tan guapa! Me encanta su bufanda roja. ¡Besos para Zeta!', 'What a pretty cat! I love her red scarf. Kisses for Zeta!']] })) },
        { w: 'conchi', es: 'Aquí tienes dos euros. ¡Y ahora, a bailar!', en: 'Here are two euros. And now, let\'s dance!', pic: '💃' }],
      again: [{ w: 'conchi', es: '¡Otro comentario! Me encanta Instagram. ¡Gracias, {name}!', en: 'Another comment! I love Instagram. Thanks, {name}!' }] },
  ],
  postcards: [
    { id: 'retiro', ep: 'w3e2', place: 'El Retiro', icon: '🌳', pin: [70, 54], bg: 'park', cast: ['ana', 'h'], es: '¡Hola desde el Retiro! Aquí hay un lago y muchos árboles.', en: 'Hello from the Retiro! There\'s a lake and lots of trees here.' },
    { id: 'tienda', ep: 'w3e4', place: 'La tienda de ropa', icon: '🛍️', pin: [56, 74], bg: 'shop', cast: ['marta', 'h'], es: 'La tienda de ropa de Lavapiés. ¡Marta es muy simpática!', en: 'The clothes shop in Lavapiés. Marta is very nice!' },
    { id: 'tejados', ep: 'w3e6', place: 'Los tejados', icon: '🌙', pin: [42, 86], bg: 'terraza', board: 'Nº 14', cast: ['nico', 'h', 'z'], es: 'Los tejados de Lavapiés, de noche. ¡Zeta está en el número catorce!', en: 'The rooftops of Lavapiés, at night. Zeta is at number fourteen!' },
  ],
};
WORLD3.extras = W3_EXTRAS;
{ const t = WORLD3.texts, s = WORLD3.speech; WORLD3.texts = () => [...t.call(WORLD3), ...extrasTexts(W3_EXTRAS)]; WORLD3.speech = () => [...s.call(WORLD3), ...extrasSpeech(W3_EXTRAS)]; }
INLINE.boss3 = d => Escena(W3_EXTRAS.boss, d);
INLINE.diario3 = d => Diario.build(3, d);

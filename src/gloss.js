// ===== gloss.js: tap-to-translate for words that aren't album entries =====
'use strict';
const GLOSS = {
  a: 'to / at', ah: 'ah', ahora: 'now', al: 'to the (a + el)', allí: 'over there', alquila: 'rents (se alquila = for rent)', amigo: 'friend', amigos: 'friends', amiga: 'friend (woman)', amigas: 'friends (women)', qué: 'what / which',
  apellida: 'has the surname (se apellida)', aquí: 'here', auxiliar: 'assistant', auxiliares: 'assistants', ay: 'oh! / ouch!', batería: 'battery',
  bienvenida: 'welcome (to a woman)', bienvenido: 'welcome (to a man)', bingo: 'bingo', buenas: 'good (buenas tardes = good afternoon)', buenos: 'good (buenos días = good morning)',
  bueno: 'good / well…', busco: 'I look for', café: 'coffee', camino: 'I walk', capital: 'capital city', centro: 'centre', cero: '0, zero', cita: 'appointment',
  claro: 'of course', clase: 'class', como: 'like / as', con: 'with', conmigo: 'with me', corra: 'run! (usted)', corre: 'runs / run! (tú)', correcto: 'correct',
  correo: 'mail (correo electrónico = email)', correos: 'mails, emails', cuarto: 'quarter', dedica: 'works as (se dedica)', dedicas: 'you work as (te dedicas)',
  dedico: 'I work in (me dedico)', del: 'of the (de + el)', de: 'of / from', después: 'after, then', diario: 'diary', dice: 'says', dicen: 'they say', donde: 'where',
  dígame: 'hello? (on the phone, formal)', e: 'and (before i-/hi-)', ejercicio: 'exercise', el: 'the (masc.)', la: 'the (fem.)', los: 'the (masc. pl.)', las: 'the (fem. pl.)',
  electrónico: 'electronic', electrónicos: 'electronic', emergencias: 'emergencies', empieza: 'starts', en: 'in / on / at', encantada: 'nice to meet you (said by a woman)',
  encantado: 'nice to meet you (said by a man)', encantan: 'I love them (me encantan)', entiendes: 'you understand', escuchad: 'listen! (vosotros)', escuche: 'listen! (usted)',
  escucha: 'listen! / he/she listens', escuela: 'school', españa: 'Spain', esta: 'this (fem.)', este: 'this (masc.)', esto: 'this (thing)', estos: 'these', está: 'is (location / state)', estás: 'you are (state)',
  favor: 'favour (por favor = please)', fenomenal: 'great!', fin: 'end', flor: 'flower', flores: 'flowers', foto: 'photo', fotos: 'photos', frases: 'phrases',
  genial: 'great!', gente: 'people', gustan: 'like (me gustan = I like them)', gusta: 'like (me gusta = I like it)', haces: 'you do', hasta: 'until (hasta luego = see you later)',
  hay: 'there is / there are', hora: 'hour, time', horas: 'hours', importante: 'important', interesante: 'interesting', internet: 'internet', ja: 'ha', kilómetros: 'kilometres',
  letra: 'letter (of the alphabet)', letras: 'letters', llama: 'call! / is called', llamamos: 'we are called (nos llamamos)', llamas: 'you are called (te llamas)',
  llamo: 'I am called (me llamo)', lo: 'it', luego: 'later', luna: 'moon', mar: 'sea', media: 'half', menos: 'minus / to (the hour)', mensaje: 'message', me: 'me / myself',
  mi: 'my', mis: 'my (plural)', miau: 'meow', mmm: 'hmm', momento: 'moment', mundo: 'world', más: 'more', nadie: 'nobody', necesita: 'you need (usted) / he/she needs',
  necesitas: 'you need', necesito: 'I need', no: 'no / not', normal: 'normal', nos: 'us / ourselves', noticias: 'news', nueva: 'new', nuevas: 'new', nuevo: 'new', número: 'number',
  números: 'numbers', o: 'or', oh: 'oh', ok: 'OK', palabra: 'word', papel: 'piece of paper', para: 'for', pasa: 'happens (no pasa nada = no problem)', pasteles: 'cakes',
  pena: 'pity (¡qué pena! = what a shame!)', perdón: 'sorry / excuse me', perfecto: 'perfect', periódico: 'newspaper', pero: 'but', personas: 'people', piscina: 'swimming pool',
  por: 'by / for / through (por favor = please)', previa: 'previous (cita previa = appointment)', primer: 'first', primero: 'first', puede: 'can (usted)', puedes: 'you can', punto: 'point (en punto = sharp)',
  página: 'page', que: 'that / than', qué: 'what', quiere: 'wants / you want (usted)', raro: 'strange', rico: 'delicious', sabe: 'knows', sabes: 'you know / can you',
  salta: 'jumps / jump!', saltar: 'to jump', se: '(himself/herself) — se llama = is called', sed: 'thirst (tengo sed = I\'m thirsty)', siento: 'I feel (lo siento = I\'m sorry)',
  significa: 'means', su: 'your (usted) / his / her', sueño: 'sleepiness (tengo sueño = I\'m sleepy)', sí: 'yes', tal: 'such (¿qué tal? = how are you?)', taller: 'garage, workshop',
  también: 'too, also', te: 'you / yourself', termina: 'finishes', ti: 'you (after para)', todas: 'all, every', todo: 'all, everything', todos: 'everybody, all', torre: 'tower',
  tu: 'your', turistas: 'tourists', tus: 'your (plural)', uf: 'phew', vale: 'OK', vamos: 'let\'s go / we go', ven: 'come!', verdad: 'true / truth', vuelo: 'flight', y: 'and',
  ánimo: 'cheer up! / keep going!', árabe: 'Arabic', urdu: 'Urdu', bambara: 'Bambara (language of Mali)', flower: '(English)', garage: '(English)', warda: '(Arabic: flower)',
  un: 'a, one (masc.)', una: 'a, one (fem.)', unos: 'some', unas: 'some', muy: 'very', mucho: 'a lot', mucha: 'a lot of', muchos: 'many', muchas: 'many', poco: 'a little',
  gata: 'cat (female)', gatas: 'cats (female)', gris: 'grey', casa: 'house, home', piso: 'flat, apartment', mañana: 'tomorrow / morning', tarde: 'afternoon / evening / late',
  noche: 'night', hoy: 'today', mesa: 'table', debajo: 'under', ventana: 'window', rápido: 'fast, quick', grande: 'big', bonita: 'pretty', bonito: 'pretty', juego: 'game',
  jugar: 'to play', pregunta: 'question / ask!', cuál: 'which, what', cuántos: 'how many', dónde: 'where', quién: 'who', cómo: 'how', aire: 'air', pan: 'bread', té: 'tea',
  aceite: 'oil', carne: 'meat', pescado: 'fish (food)', pescados: 'fish', pastel: 'cake', tienda: 'shop', supermercado: 'supermarket', restaurante: 'restaurant', mercado: 'market',
  ordenadores: 'computers', parque: 'park', avión: 'plane', taxi: 'taxi', cartas: 'letters (post)', panes: 'loaves', madre: 'mother', música: 'music', nadar: 'to swim',
  hacer: 'to do / make', hago: 'I do / make', busca: 'looks for', encuentro: 'I find', voy: 'I go', va: 'goes', ver: 'to see', siéntate: 'sit down!',
  mira: 'look!', miran: 'they look', estoy: 'I am', cansada: 'tired (woman)', hola: 'hello', bar: 'bar', calle: 'street', tele: 'TV', juzgado: 'court (of law)',
  bomberos: 'fire station / firefighters', pastelería: 'cake shop', carnicería: 'butcher\'s', pescadería: 'fishmonger\'s', panadería: 'bakery', frutería: 'greengrocer\'s',
  oficinas: 'offices', veterinaria: 'vet / veterinary', espacio: 'space (bar)', mohammed: '(name)', hoja: 'sheet, form', empadronamiento: 'registration at the town hall', vez: 'time (otra vez = again)', otra: 'another',
  ella: 'she', él: 'he', usted: 'you (formal)', lunes: 'Monday', martes: 'Tuesday', primera: 'first', semana: 'week', algo: 'something', sola: 'alone',
  gracias: 'thank you', adiós: 'goodbye', normalmente: 'usually', perdona: 'excuse me', idiomas: 'languages', lenguas: 'languages', kilos: 'kilos', 
};
// World 2 · Mi casa y mi barrio
Object.assign(GLOSS, {
  aburre: 'gets bored (se aburre)', ahí: 'there', alegro: 'I\'m glad (me alegro)', alguna: 'any / some', alquilo: 'I rent', alquila: 'rents / you rent (usted) · se alquila = for rent',
  americana: 'American (cocina americana = open-plan kitchen)', amuebla: 'furnish! (amueblar)', amueblar: 'to furnish', apetece: 'feel like (¿te apetece? = do you fancy?)',
  arrastrar: 'to drag', ayer: 'yesterday', b: 'B (the flat\'s door letter: tercero B)', barata: 'cheap', bienvenidos: 'welcome (to several people)', broma: 'joke',
  buen: 'good (buen provecho = enjoy your meal)', búho: 'owl · night bus in Madrid', búhos: 'owls · Madrid\'s night buses', caballo: 'horse (a caballo = on horseback)',
  cada: 'each, every', calor: 'heat (tengo calor = I\'m hot)', frío: 'cold (tengo frío = I\'m cold)', cariño: 'darling, sweetheart', cerrada: 'closed, locked',
  chaqueta: 'jacket', comercial: 'shopping (centro comercial = shopping centre)', compartido: 'shared', compras: 'shopping (unas compras = some shopping)',
  conductor: 'driver', contrato: 'contract', copia: 'copy', corres: 'you run', corro: 'I run', cuatrocientos: 'four hundred', cómodo: 'comfortable',
  derecha: 'right (a la derecha = on the right)', izquierda: 'left (a la izquierda = on the left)', lado: 'side (al lado de = next to)',
  dibujo: 'drawing', ducha: 'shower', dueño: 'owner', edificio: 'building', empadronado: 'registered (at the town hall)', empadronada: 'registered (at the town hall)',
  empotrado: 'built-in (armario empotrado = built-in wardrobe)', encanta: 'love it (me encanta = I love it)', esa: 'that (fem.)', ese: 'that (masc.)', eso: 'that (thing)',
  especiales: 'special', especias: 'spices', estación: 'station', están: 'they are (location / state)', estamos: 'we are', estáis: 'you all are',
  farmacéutica: 'pharmacist (woman)', final: 'end (al final de = at the end of)', flecha: 'arrow', fuera: 'outside (fuera de = outside of)', funciona: 'works (no funciona = it doesn\'t work)',
  gracioso: 'funny', grises: 'grey (plural)', guardia: 'duty (farmacia de guardia = on-duty pharmacy)', guau: 'woof', hace: 'makes / does (hace sol = it\'s sunny; hace una foto = takes a photo)',
  hambre: 'hunger (tengo hambre = I\'m hungry)', hombre: 'man · ¡no, hombre! = no way!', incluidos: 'included', instagram: 'Instagram', larga: 'long', largo: 'long',
  llego: 'I arrive (llego tarde = I\'m late)', llave: 'key', llaves: 'keys', luces: 'lights', luz: 'light · electricity', lugar: 'place', mil: 'a thousand',
  minutos: 'minutes', mire: 'look! (usted)', mueble: 'piece of furniture', muebles: 'furniture', mí: 'me (para mí = for me)', nieta: 'granddaughter', nietos: 'grandchildren',
  novecientos: 'nine hundred', nuestra: 'our', nuevos: 'new', nº: 'number (nº = número)', ochocientos: 'eight hundred', oscura: 'dark', padrón: 'register of residents (el padrón)',
  palabras: 'words', parada: 'stop (parada de autobús = bus stop)', pizza: 'pizza', pones: 'you put', provecho: 'benefit (¡buen provecho! = enjoy your meal!)', próximo: 'next',
  pues: 'well / then', quinientos: 'five hundred', quinto: 'fifth (floor)', repartidor: 'delivery rider', salud: 'health (centro de salud = health centre)',
  sanitaria: 'health (tarjeta sanitaria = health card)', secreto: 'secret', segundo: 'second', seiscientos: 'six hundred', setecientos: 'seven hundred', sexto: 'sixth (floor)',
  señora: 'lady, Mrs', sin: 'without', sol: 'sun (hace sol = it\'s sunny)', solo: 'alone (man)', suerte: 'luck (¡qué suerte! = how lucky!)', tarjeta: 'card',
  tejados: 'rooftops', tercero: 'third (floor)', toca: 'tap! / touch!', toda: 'all, the whole', todavía: 'still / yet (todavía no = not yet)', toma: 'take! (here you are)',
  tostada: 'piece of toast', tostadas: 'toast', vacía: 'empty', van: 'they go', vas: 'you go', vecina: 'neighbour (woman)', vecino: 'neighbour', vecinos: 'neighbours',
  ves: 'you see', alquilar: 'to rent', cambian: 'they change (cambian de sitio = they move around)', cambiar: 'to change', sitio: 'place, spot', vienes: 'you come (¿vienes? = are you coming?)', window: '(English)', ya: 'already / now (ya está = that\'s it)', zumo: 'juice', naranja: 'orange', leche: 'milk', fruta: 'fruit', pequeño: 'small', pequeña: 'small',
  oscuro: 'dark', venir: 'to come', llamo: 'I call / my name is (me llamo)', otra: 'another / other', otro: 'another / other', siempre: 'always', negro: 'black', rojo: 'red',
  fiesta: 'party', cumpleaños: 'birthday', familia: 'family', hijos: 'children, sons', hermanos: 'brothers and sisters', abuela: 'grandma', hija: 'daughter',
  pelos: 'hairs', música: 'music', vieja: 'old', años: 'years (los años ochenta = the eighties)', abierta: 'open', especial: 'special', centro: 'centre',
  cerca: 'near, close', lejos: 'far', encima: 'on top', debajo: 'under', delante: 'in front', detrás: 'behind', enfrente: 'opposite', entre: 'between',
  dormitorio: 'bedroom', libre: 'free', alquiler: 'rent', estudio: 'studio flat · I study', planta: 'plant · floor (planta baja = ground floor)',  paella: 'paella', domingos: 'Sundays', martes: 'Tuesday', dependienta: 'shop assistant (woman)', hacer: 'to do / make', dice: 'says (¿qué dice? = what do you say? usted)',
  me: 'me / myself (me voy = I\'m off)', voy: 'I go (me voy = I\'m off)', menos: 'less / minus / to (the hour)', más: 'more / plus', cien: 'a hundred',
});
// names and places: show a short note instead of nothing
['aires', 'alcalá', 'amadou', 'ana', 'bamako', 'bilal', 'bogotá', 'brasil', 'bruselas', 'bucarest', 'canadá', 'carmen', 'chiara', 'chinedu', 'dakar', 'dani', 'elena', 'emma', 'fatou', 'hiro', 'iker', 'inés', 'ion', 'italia', 'javier', 'jorge', 'joy', 'kate', 'kenji', 'kiev', 'kovalenko', 'larissa', 'lin', 'lisboa', 'lola', 'lucas', 'lucía', 'madrid', 'mali', 'manila', 'marco', 'marruecos', 'maría', 'mercedes', 'montreal', 'nadia', 'nigeria', 'olena', 'omar', 'osaka', 'pablo', 'paco', 'pakistán', 'parís', 'pepe', 'pierre', 'rahim', 'retiro', 'reza', 'roma', 'shanghái', 'tokio', 'tom', 'toni', 'toronto', 'tánger', 'valeria', 'wei', 'youssef', 'zeta', 'filipinas', 'china', 'mayor', 'buenos']
  .concat(['amparo', 'carlos', 'chamberí', 'colombia', 'héctor', 'irene', 'julián', 'lavapiés', 'martina', 'nuria', 'pili', 'raúl', 'samir', 'senegal', 'sergio', 'tetuán', 'toby', 'toledo', 'yolanda'])
  .forEach(n => { if (!GLOSS[n]) GLOSS[n] = '(name of a person or place)'; });
GLOSS.zeta = 'Zeta (the cat) · also the letter Z';
GLOSS.mayor = 'main (calle Mayor = Main Street)';
GLOSS.buenos = 'good (buenos días = good morning)';
GLOSS.china = 'Chinese (woman) / China';

// ---------- World 3 ----------
Object.assign(GLOSS, {
  adónde: 'where (to)?', alguien: 'someone', algunos: 'some (people)', ayuda: 'help', ayudas: 'you help (¿me ayudas? = will you help me?)', baile: 'dance',
  barcas: 'rowing boats', biblioteca: 'library', buena: 'good', chimenea: 'chimney', clic: 'click!', collar: 'collar (of a cat or dog)', color: 'colour',
  comentarios: 'comments', complemento: 'accessory', completo: 'full, complete (nombre completo = full name)', común: 'common (en común = in common)',
  conoce: 'knows (a person)', contesta: 'answer! / answers', contigo: 'with you', cosas: 'things', creamos: 'we create', crear: 'to create', cristal: 'glass (Palacio de Cristal = Crystal Palace)',
  cuerdas: 'washing lines, ropes', cuidado: 'careful! / watch out!', cumple: 'turns (an age): cumple nueve años = she turns nine', cumplo: 'I turn (an age)',
  cámara: 'camera', dentro: 'inside (joven por dentro = young at heart)', deporte: 'sport', descripción: 'description', desde: 'from', despacio: 'slowly',
  din: 'ding (din, don = ding dong)', don: 'dong (din, don = ding dong)', eh: 'hey! / you know?', elegante: 'smart, stylish', elegantes: 'smart, stylish (pl.)',
  esas: 'those (fem.)', escalera: 'stairs', escaparate: 'shop window', estilo: 'style', estrella: 'star', famosa: 'famous (fem.)', favorito: 'favourite',
  fecha: 'date (fecha de nacimiento = date of birth)', feliz: 'happy (¡Feliz cumpleaños! = happy birthday!)', fines: 'ends (fines de semana = weekends)', flamenco: 'flamenco (Spanish music and dance)',
  fácil: 'easy', genealógico: 'family (árbol genealógico = family tree)', guitarra: 'guitar', gustos: 'likes, tastes', hacen: 'they do / they make', heladería: 'ice-cream shop',
  horrible: 'horrible', idea: 'idea', iguales: 'the same, alike', interior: 'inner (ropa interior = underwear)', invita: 'invites', juega: 'plays', juntos: 'together',
  lago: 'lake', le: 'to him / to her (le gusta = he/she likes)', les: 'to them (les gusta = they like)', mirad: 'look! (vosotros)', misterio: 'mystery', músico: 'musician',
  nacimiento: 'birth', navegar: 'to sail, to surf (navegar por internet)', niña: 'girl (child)', nuestro: 'our', olé: 'olé! (bravo!)', original: 'original (versión original = original language)',
  otros: 'others', palacio: 'palace', palomas: 'pigeons', partido: 'match, game', pasta: 'pasta', patos: 'ducks', perfecta: 'perfect (fem.)', perfil: 'profile', perfiles: 'profiles',
  persona: 'person', piel: 'leather; skin', pon: 'put! (tú)', pone: 'puts', precioso: 'gorgeous, lovely', presento: 'I introduce (te presento a… = let me introduce you to…)',
  publicación: 'post', pública: 'public', quiosco: 'kiosk', red: 'network (red social = social network)', redes: 'networks (redes sociales = social networks)', regla: 'rule',
  rica: 'tasty (food)', rock: 'rock (music)', sale: 'goes out', seguidores: 'followers', segura: 'safe, secure (fem.)', señor: 'man, gentleman', sierra: 'mountains (near Madrid)',
  silencio: 'silence', social: 'social', sociales: 'social (pl.)', sus: 'his / her / their (pl.)', tacón: 'heel (zapatos de tacón = high heels)', tampoco: 'neither, not either (a mí tampoco = me neither)',
  tan: 'so (¡qué fiesta tan bonita! = what a lovely party!)', teatro: 'theatre', tejado: 'roof', tejados: 'roofs', tocas: 'you touch, you tap', tomo: 'I take (tomo el sol = I sunbathe)',
  uniforme: 'uniform', usuario: 'user (nombre de usuario = username)', vemos: 'we see, we watch', venga: 'come on!', venís: 'you (all) come', versión: 'version (versión original = original-language film)',
  viene: 'comes', vuestros: 'your (vosotros, pl.)', vídeo: 'video', weekend: '(English) weekend', álbum: 'album', árboles: 'trees', ático: 'penthouse, top-floor flat',
  'nº': 'number (Nº 14 = number 14)', publicaciones: 'posts', seguidos: 'following (people you follow)', reciente: 'recent', ayudo: 'I help', pásalo: 'have it (pásalo bien = have fun)', cantar: 'to sing',
});
['alba', 'andrés', 'bea', 'carla', 'clara', 'conchi', 'dolores', 'emilio', 'félix', 'hugo', 'jaime', 'juan', 'leo', 'luis', 'manolo', 'marcos', 'marta', 'nerea', 'nico', 'prado', 'reina', 'rocío', 'rubén', 'sara', 'sofía', 'valencia', 'yumi', 'óscar', 'iván', 'pilar', 'senegal', 'cádiz']
  .forEach(n => { if (!GLOSS[n]) GLOSS[n] = '(name of a person or place)'; });
GLOSS.reina = 'queen (Reina Sofía = a museum in Madrid)';
GLOSS.prado = 'meadow (el Prado = a famous museum in Madrid)';
// letter names used when spelling
Object.entries(LETTER_NAMES).forEach(([l, n]) => { if (n.includes(' ')) return; GLOSS[n] = GLOSS[n] ? GLOSS[n] + ' · the letter ' + l.toUpperCase() : 'the letter ' + l.toUpperCase(); });
GLOSS.e = 'and (before i-/hi-) · the letter E';
GLOSS.o = 'or · the letter O';
GLOSS.a = 'to / at · the letter A';
GLOSS.i = 'the letter I';
GLOSS.y = 'and · the letter Y = i griega';
// added with the grammar coverage lines (2026-11-29)
Object.assign(GLOSS, {
  alfabeto: 'alphabet', cansado: 'tired (man)', cansados: 'tired (plural)', cat: '(English word: cat)', contento: 'happy (man)', cosa: 'thing',
  dedican: 'they / you (ustedes) work as (se dedican)', ejercicios: 'exercises', hacéis: 'you (all) do', hotel: 'hotel', internacional: 'international',
  mediodía: 'midday, lunchtime', oye: 'hey! (listen)', preparo: 'I make, I prepare', remoto: 'remote (en remoto = remotely)', salsa: 'salsa (dance)',
  alquilan: 'rent out (se alquilan = for rent)', ayudarme: 'help me', bolígrafos: 'pens', caliente: 'hot', compra: 'shopping (la lista de la compra) / buys',
  compro: 'I buy', dame: 'give me', fridge: '(English word: fridge)', incluida: 'included', inquilinos: 'tenants', levantas: 'you get up (te levantas)',
  levanto: 'I get up (me levanto)', lista: 'list', nervioso: 'nervous', ni: 'nor, or (no... ni...)', niño: 'boy, child', ocupadas: 'busy, full (manos ocupadas = hands full)',
  perdone: 'excuse me / sorry (usted)', práctica: 'practical', ruido: 'noise', tortilla: 'Spanish omelette', usar: 'to use', uy: 'oops!', vais: 'you (all) go',
  apellidas: 'your surname is (te apellidas)', banco: 'bench / bank', caja: 'till, checkout / box', clienta: 'customer (woman)', colores: 'colours',
  conocen: 'know (se conocen = know each other)', esperar: 'to wait', estas: 'these (fem.)', favorita: 'favourite (fem.)', fondo: 'back (al fondo = at the back)',
  hoodie: '(English word: hoodie)', llenas: 'full (fem. pl.)', montaña: 'mountains', os: 'you all (os gusta = you all like)', paga: 'pays',
  perfectas: 'perfect (fem. pl.)', probador: 'fitting room', probadores: 'fitting rooms', sevillana: 'from Seville (woman)', sorpresa: 'surprise', videojuegos: 'video games',
  compran: 'they buy', contentos: 'happy (plural)', empezamos: 'we start, let\'s start', llaman: 'they call', preguntan: 'they ask', ayudar: 'to help', nuestros: 'our (masc. pl.)',
  barajas: '(name of a person or place)', gaza: '(name of a person or place)', karim: '(name of a person or place)', usera: '(name of a person or place)', sevilla: '(name of a person or place)',
});
// extras (clues, favours, the boss, Mi diario, postcards, Tu turno)
Object.assign(GLOSS, {
  azafata: 'flight attendant (woman)', beso: 'kiss', besos: 'kisses', cierra: 'closes', cola: 'tail', contenta: 'happy (woman)', elige: 'choose! (tú)',
  frase: 'sentence', línea: 'line', mamá: 'mum', ordena: 'put in order! (tú)', postal: 'postcard', suena: 'rings', coge: 'takes / picks up', desastre: 'disaster, mess',
  escaleras: 'stairs', voz: 'voice (mensaje de voz = voice message)', antena: 'aerial, antenna', comentario: 'comment', turno: 'turn (tu turno = your turn)',
  dilo: 'say it! (tú)', alta: 'high / loud (en voz alta = aloud)', escúchalo: 'listen to it! (tú)', guardar: 'to save', palabras: 'words', pistas: 'clues', pista: 'clue',
  cosas: 'things', salir: 'to leave, go out', cartera: 'postwoman / wallet', menos: 'less, fewer', sitio: 'place', sol: 'sun (¡eres un sol! = you\'re an angel!)',
});
// World 4 · Un día normal
Object.assign(GLOSS, {
  achís: 'atchoo! (a sneeze)', acostáis: 'you all go to bed (os acostáis)', acuestan: 'they go to bed (se acuestan)', acuestas: 'you go to bed (te acuestas)', acuesto: 'I go to bed (me acuesto)',
  afeita: 'shaves (se afeita)', afeito: 'I shave (me afeito)', antes: 'before', antiguo: 'old (a building)', aspiradora: 'vacuum cleaner', así: 'like this / that way', ba: '(first sound of «barrer»)',
  balcón: 'balcony', basura: 'rubbish', baña: 'bathes / swims (se baña)', bañamos: 'we swim / bathe (nos bañamos)', bañan: 'they swim / bathe (se bañan)', billete: 'ticket',
  bonjour: 'good morning (French)', caigo: 'I fall (me caigo)', calcetín: 'sock', calendario: 'calendar', cartel: 'sign, poster', carteles: 'signs, posters', casco: 'helmet',
  casero: 'landlord', casi: 'almost (casi nunca = hardly ever)', catalán: 'Catalan (language)', caña: 'small glass of beer', chapa: 'tag (on a collar)', ciao: 'hi / bye (Italian)',
  cierto: 'certain (por cierto = by the way)', clases: 'classes, lessons', cogemos: 'we take (the metro)', cojo: 'I take (the metro)', comienza: 'begins', comprar: 'to buy',
  corriendo: 'running (me voy corriendo = I\'m rushing off)', corrige: 'corrects', corriges: 'you correct', corrijo: 'I correct', cristales: 'windows, glass', cuando: 'when',
  cuerda: 'washing line, rope', deberes: 'homework', dejar: 'to leave (something)', desaparece: 'disappears', despertador: 'alarm clock', despierta: 'wakes up (se despierta)',
  despierto: 'I wake up (me despierto)', dibujos: 'drawings', diferentes: 'different', dirección: 'direction / address', doblo: 'I fold', duchamos: 'we have a shower (nos duchamos)',
  duchan: 'they have a shower (se duchan)', duchas: 'you have a shower (te duchas)', ducho: 'I have a shower (me ducho)', ducháis: 'you all have a shower (os ducháis)',
  encuesta: 'survey', entonces: 'then, so', entra: 'comes in', equipo: 'team', escoba: 'broom', espero: 'I wait (te espero = I\'ll wait for you)', estatua: 'statue',
  exactamente: 'exactly', explico: 'I explain', ey: 'hey!', famosos: 'famous', fijo: 'fixed', fregar: 'to wash up / to mop', friega: 'washes up / mops', friegas: 'you wash up / mop',
  friego: 'I wash up / mop', fríe: 'fries', fuente: 'fountain', furgoneta: 'van', gano: 'I win', gimnasio: 'gym', grupo: 'group', hacia: 'towards', h: 'h (hours: de 9 a 14 h)',
  igbo: 'Igbo (language of Nigeria)', igual: 'the same', importa: 'matters (no importa = it doesn\'t matter)', iron: '(English word: to iron)', jefe: 'boss', jubilada: 'retired (woman)',
  laundry: '(English word: laundry)', lava: 'washes (se lava = washes herself)', lavamos: 'we wash / brush (nos lavamos)', lavavajillas: 'dishwasher', lavo: 'I wash / brush (me lavo)',
  levanta: 'gets up (se levanta)', levantamos: 'we get up (nos levantamos)', levantan: 'they get up (se levantan)', levantáis: 'you all get up (os levantáis)', libres: 'free (plural)',
  llamada: 'phone call', llamáis: 'you all are called (os llamáis)', llegar: 'to arrive (llegar tarde = to be late)', llover: 'to rain', madrileños: 'people from Madrid', magandang: 'good (Tagalog)',
  malo: 'bad / ill (estoy malo = I\'m ill)', mensajes: 'messages', menudo: '(a menudo = often)', miente: 'lies (tells lies)', minuto: 'minute', misma: 'same (fem.)', mismo: 'same',
  mojado: 'wet', montamos: 'we ride', montar: 'to ride', monto: 'I ride', muero: 'I die (me muero de sueño = I\'m dying of sleep)', niños: 'children', noches: 'nights (todas las noches = every night)',
  oliva: 'olive (aceite de oliva = olive oil)', orden: 'order', ordenamos: 'we tidy', ordenar: 'to tidy', ordeno: 'I tidy', organizada: 'organised (woman)', oscuridad: 'darkness',
  pantalla: 'screen', papá: 'dad', parezco: 'I look / I seem', partes: 'parts (a todas partes = everywhere)', paso: 'I pass (paso la aspiradora = I vacuum)', pata: 'paw',
  peina: 'combs her/his hair (se peina)', peino: 'I comb my hair (me peino)', permiso: 'permission', pizzería: 'pizzeria', plaza: 'square', plic: 'drip (sound of rain)',
  polvo: 'dust', preguntamos: 'we ask', pregunto: 'I ask', preparas: 'you prepare (preparas la mesa = you set the table)', prisa: 'hurry (tener prisa = to be in a hurry)',
  programa: 'programme, show', prohibido: 'forbidden', quedamos: 'we meet up', quedar: 'to meet up', quedo: 'I meet up', quitar: 'to remove (quitar el polvo = to dust)',
  quitas: 'you take off (te quitas)', quito: 'I take off (me quito)', recepcionista: 'receptionist', recomendáis: 'you all recommend', recreo: 'break time (at school)', repente: '(de repente = suddenly)',
  rey: 'king', riega: 'waters (the plants)', riego: 'I water (the plants)', riiing: 'riiing! (an alarm)', rrer: '(second sound of «barrer»)', rutina: 'routine', ríe: 'laughs (se ríe)',
  ríen: 'they laugh (se ríen)', saco: 'I take out (saco la basura)', semanas: 'weeks', si: 'if', solos: 'alone, on their own', suenan: 'sound', sueña: 'dreams', sɔgɔma: 'morning (Bambara)',
  tagalo: 'Tagalog (language of the Philippines)', tareas: 'chores, tasks', tercer: 'third', tiendo: 'I hang out (the washing)', tirar: 'to throw away (tirar la basura = to put the rubbish out)',
  tiro: 'I throw away', to: '(English word: to)', toco: 'I play (an instrument)', tomamos: 'we have (a drink)', típico: 'typical', umaga: 'morning (Tagalog)', veces: 'times (a veces = sometimes)',
  vestimos: 'we get dressed (nos vestimos)', vestís: 'you all get dressed (os vestís)', vida: 'life', viste: 'gets dressed (se viste)', visten: 'they get dressed (se visten)',
  vistes: 'you get dressed (te vistes)', visto: 'I get dressed (me visto)', volar: 'to fly', vuelan: 'they fly', vuelas: 'you fly', vuestra: 'your (vosotros, fem.)',
  vuestras: 'your (vosotros, fem. pl.)', vuestro: 'your (vosotros)', vídeos: 'videos', única: 'only (fem.)', ọma: 'good (Igbo)', ụtụtụ: 'morning (Igbo)',
  saca: 'takes out (saca la basura = takes the rubbish out)', caes: 'you fall (te caes)', colada: 'laundry (the washing)', doscientos: 'two hundred', frecuencia: 'frequency (¿con qué frecuencia? = how often?)',
  mando: 'I send', pasar: 'to pass (pasar la aspiradora = to vacuum)', seguro: 'sure (seguro que… = I bet…)', tiende: 'hangs out (the washing)',
  tira: 'throws away (tira la basura = puts the rubbish out)', tiramos: 'we throw away (tiramos la basura = we put the rubbish out)', único: 'only (masc.)',
  moncloa: '(name of a person or place)', barcelona: '(name of a person or place)', londres: '(name of a person or place)', equis: 'X (the letter) · Equis = the black cat\'s name',
});
// World 5 · Nuestra salud
Object.assign(GLOSS, {
  aaa: 'aaah (open your mouth)', acuerdas: 'you remember (¿te acuerdas? = do you remember?)', acuesta: 'goes to bed (se acuesta) · you (formal) go to bed', algún: 'any / some (before a masc. noun)',
  ankle: '(English word: ankle)', anoche: 'last night', análisis: 'test, analysis (análisis de sangre = blood test)', bancos: 'benches · banks', bata: 'white coat, gown',
  buenísimos: 'really good, delicious', buscarla: 'to get her, to look for her', cafés: 'coffees', caliento: 'I heat up', canción: 'song', caramelo: 'sweet (candy)',
  caramelos: 'sweets (candies)', cesto: 'basket', chupo: 'I suck (no me chupo el dedo = I\'m not naive)', citas: 'appointments', cof: 'cough! (the sound)', consciente: 'conscious',
  consejos: 'advice, tips', corazón: 'heart', cortado: 'cut (adj.)', cucharada: 'spoonful', cura: 'cures', curar: 'to treat, to heal', cuéntame: 'tell me', datos: 'details, data',
  dedicáis: 'you all do for a living (¿a qué os dedicáis?)', desayunos: 'breakfasts', desea: 'wants (¿qué desea? = can I help you?)', desechables: 'disposable',
  difícil: 'difficult', diga: 'say (formal) · ¿Dígame? = hello? (on the phone)', dolor: 'pain (dolor de cabeza = headache)', duele: 'hurts (me duele = it hurts me)',
  duelen: 'hurt (me duelen = they hurt me)', dura: 'hard', echa: 'gives (echar una mano = to give a hand)', echarme: 'to give me (echarme una mano = to give me a hand)',
  echas: 'you give (¿me echas una mano? = will you give me a hand?)', echo: 'I give (te echo una mano = I\'ll give you a hand)', electrónica: 'electronic', electrónicas: 'electronic (fem. pl.)',
  enferma: 'ill (woman)', enfermo: 'ill (man)', enfermos: 'ill (plural)', entrar: 'to come in', escalones: 'steps, stairs', escalón: 'step (of a stair)',
  espera: 'waits · wait (sala de espera = waiting room)', espere: 'wait (formal)', falta: 'lack (no hace falta = there\'s no need)', fantasma: 'ghost', fiebre: 'fever, temperature',
  fisiológico: 'saline (suero fisiológico = saline solution)', formulario: 'form', fresa: 'strawberry', fritas: 'fried (patatas fritas = chips)', frito: 'fried', grados: 'degrees',
  grave: 'serious', gripe: 'flu', hombres: 'men', ladra: 'barks', lana: 'wool', lavarse: 'to wash yourself (lavarse las manos = to wash your hands)', llamar: 'to call',
  llamen: 'call (you all, formal)', llega: 'arrives', lleno: 'full', lluvia: 'rain', mala: 'bad (tener mala cara = to look ill)', malos: 'bad, nasty', marca: 'dials · dial! · brand',
  mareada: 'dizzy (woman)', mareado: 'dizzy (man)', mejore: '(¡que se mejore! = get well soon!)', mesita: 'bedside table', miel: 'honey', miento: 'I lie (no te miento = I\'m not lying)',
  monta: 'rides (monta a caballo = rides horses)', muchísimo: 'a lot, loads', muela: 'back tooth, molar', nieto: 'grandson', náuseas: 'nausea (tener náuseas = to feel sick)',
  olla: 'pot, saucepan', pagas: 'you pay', pareces: 'you look like / you seem', parte: 'part', partir: '(a partir de hoy = from today)', pasaporte: 'passport',
  pase: 'come in (formal)', pastilla: 'tablet, pill', pensarlo: 'thinking about it', pez: 'fish (alive)', piezas: 'pieces', pobre: 'poor (¡pobre! = poor thing!)', portal: 'main door, entrance hall',
  preciosa: 'gorgeous (fem.)', preguntar: 'to ask', preocupes: '(no te preocupes = don\'t worry)', pádel: 'padel (a racket sport)', quemadura: 'burn', quemas: 'you burn yourself (te quemas)',
  quemo: 'I burn myself (me quemo)', rara: 'strange (fem.)', recepción: 'reception', recomiendas: 'you recommend', reposo: 'rest (guardar reposo = to rest in bed)', residencia: 'residence (student halls)',
  respirar: 'to breathe', ring: 'ring! (a phone)', roto: 'broken', sala: 'room, hall (sala de espera = waiting room)', sangre: 'blood', sanitario: 'paramedic · health (adj.)',
  sanitarios: 'paramedics', segunda: 'second (fem.)', sentado: 'sitting', sentar: 'to sit (someone) down', señorita: 'miss, young lady', sientas: 'you sit down (te sientas)',
  sobrina: 'niece', suegro: 'father-in-law', suero: 'serum (suero fisiológico = saline solution)', toallas: 'towels', tonto: 'silly, stupid', toque: 'tap / touch (formal)',
  tos: 'cough', tose: 'coughs', corte: 'cut (un corte en el dedo = a cut on the finger)', hondo: 'deep (respirar hondo = to breathe deeply)', penicilina: 'penicillin', hacerle: 'to ask you (hacerle unas preguntas = to ask you a few questions)', pi: 'beep (a message)', electrocardiograma: 'ECG (heart test)', exacta: 'exact (fem.)', idiomas: 'languages', zumos: 'juices', vacío: 'empty', venda: 'bandage', seca: 'dry (fem.)', último: 'last (por último = finally)',
});
['garcía', 'lefebvre', 'lourdes', 'lyon', 'ortega', 'sophie', 'álex', 'whatsapp'].forEach(n => { if (!GLOSS[n]) GLOSS[n] = '(name of a person or place)'; });

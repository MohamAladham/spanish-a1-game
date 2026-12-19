#!/usr/bin/env python3
"""Turn the flashcard CSV into src/vocab.js: entries with match forms + emoji."""
import csv, json, re, sys, unicodedata

import pathlib
_here = pathlib.Path(__file__).resolve().parent.parent
_default = _here / 'data' / 'vocab.csv'
if not _default.exists(): _default = _here.parent.parent / '03_Vocabulario_A1_flashcards.csv'   # the book notes folder
SRC = sys.argv[1] if len(sys.argv) > 1 else str(_default)
OUT = sys.argv[2] if len(sys.argv) > 2 else 'src/vocab.js'

EMOJI = {
 'el nombre':'🪪','el apellido':'🪪','la nacionalidad':'🌍','la edad':'🎂','la profesión':'💼',
 'la lengua / el idioma':'🗣️','el domicilio':'🏠','el (número de) teléfono':'📞','el correo electrónico':'📧',
 'el país':'🗺️','la ciudad':'🏙️','el compañero / la compañera':'🧑‍🤝‍🧑','el/la estudiante':'🧑‍🎓',
 'llamarse':'🙋','apellidarse':'🪪','ser':'🟰','tener':'🤲','vivir':'🏡','dedicarse (a)':'💼','hablar':'🗣️',
 'trabajar':'🧑‍💻','estudiar':'📚','aprender':'🧠','escribir':'✍️','escuchar':'👂','mirar':'👀','comer':'🍽️',
 'beber':'🥤','leer':'📖','cocinar':'🍳','limpiar':'🧹','desayunar':'🥐','cantar':'🎤','bailar':'💃',
 'visitar':'🧳','creer':'💭','subir':'⬆️','caminar':'🚶','cargar (el móvil)':'🔌',
 'yo':'🙋','tú':'👉','él / ella':'🧍','usted':'🎩','nosotros / nosotras':'👥','vosotros / vosotras':'👥',
 'ellos / ellas':'👥','ustedes':'🎩',
 '¡Hola!':'👋','¿Qué tal?':'🙂','¿Cómo estás?':'🙂','(muy) bien':'👍','regular':'😐','(muy) mal':'👎',
 'gracias':'🙏','¿y tú?':'🫵','¡Buenos días!':'🌅','¡Buenas tardes!':'🌇','¡Buenas noches!':'🌙',
 '¡Adiós!':'👋','¡Hasta luego!':'👋','¡Hasta ahora!':'⏱️','¡Hasta mañana!':'🌄',
 '¿Cómo se dice ... en español?':'❓','¿Qué significa ...?':'❔','¿Cómo se escribe ...?':'🔤',
 'No entiendo.':'😵‍💫','No sé.':'🤷','el bolígrafo (el boli)':'🖊️','el aeropuerto':'✈️',
 '¿Qué hora es?':'🕐','Es la una.':'🕐','Son las dos.':'🕑','en punto':'🕒','y cinco / y diez':'🕔',
 'y cuarto':'🕒','y veinte / y veinticinco':'🕓','y media':'🕧','menos cuarto':'🕘','menos cinco / menos diez':'🕚',
 'el reloj':'⏰','el día':'☀️','la semana':'📅','el mes':'🗓️','el año':'🎆',
 'el teléfono móvil (el móvil)':'📱','la calle':'🛣️','la oficina':'🏢','el número de emergencias':'🚨',
 'el dinero':'💶','la taza (de café)':'☕','la botella':'🍾','las tijeras':'✂️','el lápiz (los lápices)':'✏️',
 'la pelota':'⚽',
 'español / española':'🇪🇸','italiano / italiana':'🇮🇹','francés / francesa':'🇫🇷','portugués / portuguesa':'🇵🇹',
 'chino / china':'🇨🇳','japonés / japonesa':'🇯🇵','colombiano / colombiana':'🇨🇴','argentino / argentina':'🇦🇷',
 'brasileño / brasileña':'🇧🇷','ucraniano / ucraniana':'🇺🇦','rumano / rumana':'🇷🇴','filipino / filipina':'🇵🇭',
 'senegalés / senegalesa':'🇸🇳','nigeriano / nigeriana':'🇳🇬','marroquí':'🇲🇦','pakistaní':'🇵🇰','iraní':'🇮🇷',
 'canadiense':'🇨🇦','belga':'🇧🇪','maliense':'🇲🇱','bangladesí':'🇧🇩',
 'el español':'🇪🇸💬','el inglés':'🇬🇧💬','el francés':'🇫🇷💬','el agua':'💧','el café con leche':'☕',
 'la cerveza':'🍺','las uvas':'🍇','las cerezas':'🍒','la sandía':'🍉',
 'el profesor / la profesora':'🧑‍🏫','el médico / la médica':'🧑‍⚕️','el enfermero / la enfermera':'💉',
 'el camarero / la camarera':'🤵','el cocinero / la cocinera':'🧑‍🍳','el/la policía':'👮',
 'el informático / la informática':'🧑‍💻','el abogado / la abogada':'⚖️','el dependiente / la dependienta':'🛍️',
 'el cajero / la cajera':'🧾','el maestro / la maestra':'🍎','el arquitecto / la arquitecta':'📐',
 'el/la dentista':'🦷','el bombero / la bombera':'🧑‍🚒','el cartero / la cartera':'📬',
 'el veterinario / la veterinaria':'🐶','el químico / la química':'🧪','el/la piloto':'🧑‍✈️',
 'el juez / la jueza':'🧑‍⚖️','el peluquero / la peluquera':'💇','el/la electricista':'💡',
 'el fotógrafo / la fotógrafa':'📷','el/la periodista':'📰','el/la cantante':'🎤','el/la taxista':'🚕',
 'el jardinero / la jardinera':'🧑‍🌾','el panadero / la panadera':'🥖','el carnicero / la carnicera':'🥩',
 'el frutero / la frutera':'🍐','el pescadero / la pescadera':'🐟','el pastelero / la pastelera':'🧁',
 'el/la florista':'💐','el/la auxiliar de vuelo':'🛫','el presentador / la presentadora':'📺',
 'el/la socorrista':'🛟','el secretario / la secretaria':'🗂️','el limpiador / la limpiadora':'🧽',
 'el mecánico / la mecánica':'🔧','el hospital':'🏥','la clínica':'🩺','el colegio':'🏫','el bar':'🍻',
 'la comisaría':'🚓','la peluquería':'💈','el empadronamiento':'📝','el Ayuntamiento':'🏛️',
 'la cita previa':'📆','el distrito':'🗺️',
 # Unidad 2
 'la casa':'🏠','el piso':'🏢','la habitación':'🛏️','el dormitorio':'🛌','el salón':'🛋️','el comedor':'🍽️','la cocina':'🍳',
 'el baño':'🛁','el despacho':'🖥️','el pasillo':'🚪','la terraza':'🌇','la planta baja':'⬇️','la ventana':'🪟','la puerta':'🚪','la pared':'🧱',
 'la cama':'🛏️','la mesa':'🪑','la silla':'🪑','el sofá':'🛋️','el sillón':'💺','el armario':'🚪','la estantería':'📚','la lámpara':'💡',
 'la alfombra':'🟥','la mesilla / la mesita de noche':'🕯️','el escritorio':'🧑‍💻','la televisión (la tele)':'📺','la lavadora':'🧺',
 'el frigorífico / la nevera':'🧊','el microondas':'♨️','el lavabo':'🚰','el cuadro':'🖼️','la planta':'🪴','la bolsa':'👜','la cómoda':'🗄️',
 'el espejo':'🪞','el cojín':'🟨','el cajón':'🗃️','la almohada':'☁️','el libro':'📕','la hoja':'📄',
 'encima (de)':'⬆️','debajo (de)':'⬇️','delante (de)':'⏩','detrás (de)':'⏪','a la izquierda (de)':'⬅️','a la derecha (de)':'➡️',
 'al lado (de)':'↔️','entre':'↕️','enfrente (de)':'🔄','cerca (de)':'📍','lejos (de)':'🔭','en el centro (de)':'🎯','sobre':'🔝',
 'arriba / abajo':'↕️','fuera de':'🚪','grande':'🐘','bonito / bonita':'🌸','luminoso / luminosa':'☀️','bastante':'👌','muy':'❗',
 'mucho / mucha / muchos / muchas':'➕','poco / poca / pocos / pocas':'🤏','¿cuánto / cuánta / cuántos / cuántas?':'🔢','caro / cara':'💸',
 'rápido / rápida':'⚡','¿Puedo + infinitivo?':'🙋','tener sed':'🥵','tener frío':'🥶','tener calor':'🌡️','necesitar':'❗','abrir':'🔓',
 'encender':'💡','poner la calefacción':'♨️','el vaso (de agua)':'🥛','me apetece + infinitivo':'😋','aburrirse (me aburro)':'🥱',
 'la radio':'📻','el disco':'💿','la tienda':'🏪','el supermercado':'🛒','la farmacia':'💊','la panadería':'🥖','la frutería':'🍎',
 'la carnicería':'🥩','la pescadería':'🐟','la cafetería':'☕','la tienda de ropa':'👕','la pastelería':'🎂','la floristería':'💐',
 'la juguetería':'🧸','la ferretería':'🔨','la joyería':'💍','la perfumería':'🧴','la papelería':'📎','la lavandería':'🧺',
 'la churrería':'🥨','la tienda de chucherías':'🍬','la tienda de especias':'🌶️','la tienda de muebles':'🛋️','el centro comercial':'🏬',
 'el barrio':'🏘️','la barra de pan':'🥖','el cuaderno':'📓','las rosas':'🌹','los churros':'🥨','las chucherías':'🍭',
 'ir a + lugar':'📍','ir en + transporte':'🚏','a pie':'🚶','el metro':'🚇','el autobús (el bus)':'🚌','el tren':'🚆','el avión':'✈️',
 'el coche':'🚗','el taxi':'🚕','la bicicleta (la bici)':'🚲','la moto':'🏍️','el barco':'⛴️','a caballo':'🐎','el patinete':'🛴',
 'el monopatín':'🛹','el ciclomotor':'🛵','el globo':'🎈','el anuncio':'📰','buscar':'🔍','el compañero / la compañera de piso':'🧑‍🤝‍🧑',
 'el alquiler':'🔑','el precio':'🏷️','al mes':'📅','los gastos (incluidos / no incluidos)':'🧾','compartir':'🤝','la zona':'🗺️',
 'el ascensor':'🛗','amueblado / amueblada':'🛋️','reformado / reformada':'🛠️','el estudio':'🏠','el armario empotrado':'🚪',
 'la cocina americana':'🍳','la fianza':'💰','la aplicación':'📲','el alumno / la alumna':'🧑‍🎓','la mochila':'🎒','el ordenador':'💻',
 'la pizarra':'🟩','la goma':'🧽','la carpeta':'📁','el mapa':'🗺️','el borrador':'🧽','el diccionario':'📖','la pregunta':'❓',
 'el regalo':'🎁','temprano':'🌅','el gato / la gata':'🐈','el perro / la perra':'🐕','el chico / la chica':'🧒',
 # Unidad 3
 'joven':'🧑','mayor':'🧓','viejo / vieja':'👴','guapo / guapa':'😍','feo / fea':'👹','alto / alta':'🦒','bajo / baja (bajito)':'🐭',
 'gordo / gorda (gordito)':'🫃','delgado / delgada':'🥢','rubio / rubia':'👱','moreno / morena':'🧑🏽','castaño / castaña':'🌰',
 'el pelo largo / corto':'💇','el pelo liso / rizado':'👩‍🦱','los ojos azules / marrones / verdes / negros':'👀','la barba':'🧔','el bigote':'👨',
 'la perilla':'🐐','las gafas':'👓','llevar':'👕','simpático / simpática':'😊','antipático / antipática':'😠','alegre':'😄',
 'divertido / divertida':'🤪','hablador / habladora':'🗣️','tímido / tímida':'🙈','trabajador / trabajadora':'👷','generoso / generosa':'🎁',
 'optimista':'🌈','ordenado / ordenada':'🗂️','puntual':'⏱️','amable':'🤗','responsable':'✅','abierto / abierta':'👐','serio / seria':'😐',
 'inteligente':'🧠','sociable':'🥳','creativo / creativa':'🎨','activo / activa':'🏃','deportista':'🏅','romántico / romántica':'💘',
 'tolerante':'🤝','aventurero / aventurera':'🧗','tranquilo / tranquila':'😌','la ropa':'👚','los pantalones / el pantalón':'👖',
 'los vaqueros':'👖','la camisa':'👔','la camiseta':'👕','el jersey':'🧶','la sudadera':'🧥','la cazadora':'🧥','el abrigo':'🧥',
 'el vestido':'👗','la falda':'👗','la blusa':'👚','el chaleco':'🦺','el chándal':'🏃','el pijama':'🛌','el camisón':'🌙','el traje':'🤵',
 'la ropa interior':'🩲','los calcetines':'🧦','los calzoncillos':'🩲','las bragas':'🩲','el sujetador':'👙','las medias':'🦵',
 'los complementos':'👜','la corbata':'👔','la pajarita':'🎀','el pañuelo':'🧣','la bufanda':'🧣','el gorro':'🧢','la gorra':'🧢',
 'el sombrero':'👒','los guantes':'🧤','el cinturón':'🪢','las gafas de sol':'🕶️','el bañador':'🩱','el calzado':'👞','los zapatos':'👞',
 'las zapatillas (de deporte)':'👟','las botas':'👢','los zapatos de tacón':'👠','las chanclas':'🩴','las sandalias':'👡',
 'rojo / roja':'🟥','naranja':'🟧','amarillo / amarilla':'🟨','verde':'🟩','azul':'🟦','morado / morada':'🟪','marrón':'🟫','negro / negra':'⬛',
 'blanco / blanca':'⬜','gris':'🩶','rosa':'🩷','la familia':'👨‍👩‍👧‍👦','el padre':'👨','la madre':'👩','los padres':'👫','el hijo / la hija':'👶',
 'los hijos':'👧👦','el marido':'🤵','la mujer':'👩','el hermano / la hermana':'👫','el abuelo / la abuela':'👵','los abuelos':'👴👵',
 'el tío / la tía':'🧔','el primo / la prima':'🧒','la pareja':'💑','el novio / la novia':'💏','el árbol genealógico':'🌳',
 'gustar (me gusta / me gustan)':'👍','encantar (me encanta / me encantan)':'😍','interesar (me interesa)':'🤔','A mí también.':'🙋',
 'A mí tampoco.':'🙅','A mí sí. / A mí no.':'↔️','querer + infinitivo':'💭','preferir + infinitivo':'⚖️','el fin de semana':'🗓️',
 'ir al cine':'🎬','escuchar música':'🎧','navegar por internet':'🌐','hacer fotos':'📸','pasear':'🚶','hacer deporte':'🏋️','viajar':'🧳',
 'conocer gente':'🤝','salir con amigos':'🍻','aprender idiomas':'🗣️','ir de excursión':'🥾','ir de compras':'🛍️','nadar':'🏊','correr':'🏃',
 'tomar el sol':'🌞','la película':'🎞️','el museo':'🏛️','la discoteca':'🪩','la música':'🎵','el campo':'🌾','la playa':'🏖️','los animales':'🐾',
 'el fútbol':'⚽','el concierto':'🎸','la exposición':'🖼️','el arte':'🎨','la política':'🗳️','el parque':'🌳','madrugar':'⏰','el atasco':'🚗',
 'la red social':'📱','la cuenta':'👤','la contraseña':'🔒','la fecha de nacimiento':'🎂','subir fotos':'⬆️',
}
NUMS = {'uno':1,'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,'diez':10,
 'once':11,'doce':12,'trece':13,'catorce':14,'quince':15,'dieciséis':16,'diecisiete':17,'dieciocho':18,
 'diecinueve':19,'veinte':20,'veintiuno':21,'veintidós':22,'veintitrés':23,'veinticuatro':24,'veinticinco':25,
 'veintiséis':26,'veintisiete':27,'veintiocho':28,'veintinueve':29,'treinta':30,'treinta y uno':31,
 'cuarenta':40,'cincuenta':50,'sesenta':60,'setenta':70,'ochenta':80,'noventa':90,'cien':100}

# Hand-written forms where the automatic rules are not enough
FORMS = {
 'ser': ['ser','soy','eres','es','somos','sois','son'],
 'usted': ['usted'],
 'tener': ['tener','tengo','tienes','tiene','tenemos','tenéis','tienen'],
 'uno': ['uno','un','una'],
 'veintiuno': ['veintiuno','veintiún'],
 'treinta y uno': ['treinta y uno','treinta y un'],
 'cien': ['cien'],
 'el (número de) teléfono': ['número de teléfono','teléfono','teléfonos'],
 'el teléfono móvil (el móvil)': ['teléfono móvil','móvil','móviles'],
 'el número de emergencias': ['número de emergencias'],
 'cargar (el móvil)': ['cargar el móvil','cargo el móvil','cargar'],
 'el país': ['país','países'],
 'Es la una.': ['es la una'],
 'Son las dos.': ['son las'],
 'y cinco / y diez': ['y cinco','y diez'],
 'y veinte / y veinticinco': ['y veinte','y veinticinco'],
 'menos cinco / menos diez': ['menos cinco','menos diez'],
 '¿Cómo se dice ... en español?': ['cómo se dice'],
 '¿Qué significa ...?': ['qué significa'],
 '¿Cómo se escribe ...?': ['cómo se escribe'],
 '(muy) bien': ['bien'], '(muy) mal': ['mal'],
 '¿y tú?': ['y tú'],
 'el agua': ['agua','aguas'],
 'el español': ['el español','en español','un poco de español','hablo español','habla español','hablamos español','estudiamos español','estudio español','hablas español'],
 'el inglés': ['inglés'],
 'el francés': ['el francés','de francés','hablo francés','habla francés','y francés'],
 'el café con leche': ['café con leche','cafés con leche'],
 'él / ella': ['él','ella'],
 'el juez / la jueza': ['juez','jueza','jueces'],
 'el lápiz (los lápices)': ['lápiz','lápices'],
 'el día': ['día','días'], 'el mes': ['mes','meses'], 'el año': ['año','años'],
 'el reloj': ['reloj','relojes'],
 'regular': ['regular'],
 'el bar': ['bar','bares'],
 'el/la auxiliar de vuelo': ['auxiliar de vuelo','auxiliares de vuelo'],
 'dedicarse (a)': ['dedicarse','me dedico','te dedicas','se dedica','nos dedicamos','os dedicáis','se dedican'],
 'llamarse': ['llamarse','me llamo','te llamas','se llama','nos llamamos','os llamáis','se llaman'],
 'apellidarse': ['apellidarse','me apellido','te apellidas','se apellida','nos apellidamos','se apellidan'],
 'el Ayuntamiento': ['ayuntamiento'],
 'la cita previa': ['cita previa'],
 # Unidad 2: position words without the bare "de" (it would match every "de" in the game)
 'encima (de)': ['encima'], 'debajo (de)': ['debajo'], 'delante (de)': ['delante'], 'detrás (de)': ['detrás'],
 'a la izquierda (de)': ['a la izquierda'], 'a la derecha (de)': ['a la derecha'], 'al lado (de)': ['al lado'],
 'enfrente (de)': ['enfrente'], 'cerca (de)': ['cerca'], 'lejos (de)': ['lejos'], 'en el centro (de)': ['en el centro'],
 'entre': ['entre'], 'sobre': ['sobre'], 'fuera de': ['fuera de', 'fuera del'], 'arriba / abajo': ['arriba', 'abajo'], 'muy': ['muy'], 'bastante': ['bastante', 'bastantes'],
 '¿Puedo + infinitivo?': ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden', 'poder'],
 'tener sed': ['tener sed', 'tengo sed', 'tienes sed', 'tiene sed', 'tenemos sed', 'tenéis sed', 'tienen sed'],
 'tener frío': ['tener frío', 'tengo frío', 'tienes frío', 'tiene frío', 'tenemos frío', 'tenéis frío', 'tienen frío'],
 'tener calor': ['tener calor', 'tengo calor', 'tienes calor', 'tiene calor', 'tenemos calor', 'tenéis calor', 'tienen calor'],
 'necesitar': ['necesitar', 'necesito', 'necesitas', 'necesita', 'necesitamos', 'necesitáis', 'necesitan'],
 'abrir': ['abrir', 'abro', 'abres', 'abre', 'abrimos', 'abrís', 'abren'],
 'encender': ['encender', 'enciendo', 'enciendes', 'enciende', 'encendemos', 'encendéis', 'encienden'],
 'buscar': ['buscar', 'busco', 'buscas', 'busca', 'buscamos', 'buscáis', 'buscan'],
 'compartir': ['compartir', 'comparto', 'compartes', 'comparte', 'compartimos', 'compartís', 'comparten'],
 'poner la calefacción': ['poner la calefacción', 'pongo la calefacción', 'pones la calefacción', 'pone la calefacción', 'calefacción'],
 'me apetece + infinitivo': ['me apetece', 'te apetece', 'le apetece', 'nos apetece', 'os apetece'],
 'aburrirse (me aburro)': ['aburrirse', 'me aburro', 'te aburres', 'se aburre', 'nos aburrimos', 'os aburrís', 'se aburren'],
 'ir a + lugar': ['ir a', 'ir al', 'voy a', 'voy al', 'vas a', 'vas al', 'va a', 'va al', 'vamos a', 'vamos al', 'vais a', 'vais al', 'van a', 'van al'],
 'ir en + transporte': ['ir en', 'voy en', 'vas en', 'va en', 'vamos en', 'vais en', 'van en', 'en metro', 'en autobús', 'en bus', 'en tren', 'en avión', 'en coche', 'en taxi', 'en bici', 'en bicicleta', 'en moto', 'en barco'],
 'el autobús (el bus)': ['autobús', 'autobuses', 'bus'],
 'el compañero / la compañera de piso': ['compañero de piso', 'compañera de piso', 'compañeros de piso', 'compañeras de piso'],
 'los gastos (incluidos / no incluidos)': ['gastos'],
 'el vaso (de agua)': ['vaso', 'vasos'],
 'el microondas': ['microondas'],
 # Unidad 3: verbs conjugated, phrases with their verb forms
 'joven': ['joven', 'jóvenes'],
 'mayor': ['mayor', 'mayores'],
 'gris': ['gris', 'grises'],
 'el jersey': ['jersey', 'jerséis'],
 'bajo / baja (bajito)': ['bajo', 'baja', 'bajos', 'bajas', 'bajito', 'bajita', 'bajitos', 'bajitas'],
 'gordo / gorda (gordito)': ['gordo', 'gorda', 'gordos', 'gordas', 'gordito', 'gordita', 'gorditos', 'gorditas'],
 'el pelo largo / corto': ['pelo largo', 'pelo corto', 'pelo muy largo', 'pelo muy corto', 'largo', 'larga', 'largos', 'largas', 'corto', 'corta', 'cortos', 'cortas'],
 'el pelo liso / rizado': ['pelo liso', 'pelo rizado', 'liso', 'lisa', 'lisos', 'rizado', 'rizada', 'rizados', 'rizadas'],
 'los ojos azules / marrones / verdes / negros': ['ojos', 'ojo'],
 'llevar': ['llevar', 'llevo', 'llevas', 'lleva', 'llevamos', 'lleváis', 'llevan'],
 'gustar (me gusta / me gustan)': ['gusta', 'gustan', 'gustar'],
 'encantar (me encanta / me encantan)': ['encanta', 'encantan', 'encantar'],
 'interesar (me interesa)': ['interesa', 'interesan', 'interesar'],
 'querer + infinitivo': ['querer', 'quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
 'preferir + infinitivo': ['preferir', 'prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
 'el fin de semana': ['fin de semana', 'fines de semana'],
 'ir al cine': ['ir al cine', 'voy al cine', 'vas al cine', 'va al cine', 'vamos al cine', 'vais al cine', 'van al cine', 'cine', 'cines'],
 'escuchar música': ['escuchar música', 'escucho música', 'escuchas música', 'escucha música', 'escuchamos música', 'escucháis música', 'escuchan música'],
 'navegar por internet': ['navegar por internet', 'navego por internet', 'navegas por internet', 'navega por internet', 'navegamos por internet', 'navegáis por internet', 'navegan por internet'],
 'hacer fotos': ['hacer fotos', 'hago fotos', 'haces fotos', 'hace fotos', 'hacemos fotos', 'hacéis fotos', 'hacen fotos', 'hacer una foto', 'hago una foto', 'haces una foto', 'hace una foto', 'hacemos una foto', 'hacéis una foto', 'hacen una foto', 'hacer muchas fotos', 'hago muchas fotos', 'haces muchas fotos', 'hace muchas fotos', 'hacemos muchas fotos', 'hacéis muchas fotos', 'hacen muchas fotos'],
 'pasear': ['pasear', 'paseo', 'paseas', 'pasea', 'paseamos', 'paseáis', 'pasean'],
 'viajar': ['viajar', 'viajo', 'viajas', 'viaja', 'viajamos', 'viajáis', 'viajan'],
 'nadar': ['nadar', 'nado', 'nadas', 'nada', 'nadamos', 'nadáis', 'nadan'],
 'correr': ['correr', 'corro', 'corres', 'corre', 'corremos', 'corréis', 'corren'],
 'madrugar': ['madrugar', 'madrugo', 'madrugas', 'madruga', 'madrugamos', 'madrugáis', 'madrugan'],
 'hacer deporte': ['hacer deporte', 'hago deporte', 'haces deporte', 'hace deporte', 'hacemos deporte', 'hacéis deporte', 'hacen deporte', 'hacer mucho deporte', 'hago mucho deporte', 'haces mucho deporte', 'hace mucho deporte', 'hacemos mucho deporte', 'hacéis mucho deporte', 'hacen mucho deporte'],
 'conocer gente': ['conocer gente', 'conozco gente', 'conoces gente', 'conoce gente', 'conocemos gente', 'conocer a gente', 'conocer gente nueva', 'conozco a mucha gente'],
 'salir con amigos': ['salir con amigos', 'salir con mis amigos', 'salir con tus amigos', 'salir con sus amigos', 'salir con los amigos', 'salir con amigas', 'salir con mis amigas', 'salgo con amigos', 'salgo con mis amigos', 'salgo con tus amigos', 'salgo con sus amigos', 'salgo con los amigos', 'salgo con amigas', 'salgo con mis amigas', 'sales con amigos', 'sales con mis amigos', 'sales con tus amigos', 'sales con sus amigos', 'sales con los amigos', 'sales con amigas', 'sales con mis amigas', 'sale con amigos', 'sale con mis amigos', 'sale con tus amigos', 'sale con sus amigos', 'sale con los amigos', 'sale con amigas', 'sale con mis amigas', 'salimos con amigos', 'salimos con mis amigos', 'salimos con tus amigos', 'salimos con sus amigos', 'salimos con los amigos', 'salimos con amigas', 'salimos con mis amigas', 'salís con amigos', 'salís con mis amigos', 'salís con tus amigos', 'salís con sus amigos', 'salís con los amigos', 'salís con amigas', 'salís con mis amigas', 'salen con amigos', 'salen con mis amigos', 'salen con tus amigos', 'salen con sus amigos', 'salen con los amigos', 'salen con amigas', 'salen con mis amigas'],
 'aprender idiomas': ['aprender idiomas', 'aprendo idiomas', 'aprendes idiomas', 'aprende idiomas', 'aprendemos idiomas', 'aprendéis idiomas', 'aprenden idiomas'],
 'ir de excursión': ['ir de excursión', 'voy de excursión', 'vas de excursión', 'va de excursión', 'vamos de excursión', 'vais de excursión', 'van de excursión', 'excursión', 'excursiones'],
 'ir de compras': ['ir de compras', 'voy de compras', 'vas de compras', 'va de compras', 'vamos de compras', 'vais de compras', 'van de compras', 'de compras'],
 'tomar el sol': ['tomar el sol', 'tomo el sol', 'tomas el sol', 'toma el sol', 'tomamos el sol', 'tomáis el sol', 'toman el sol'],
 'subir fotos': ['subir fotos', 'subir una foto', 'subir la foto', 'subir las fotos', 'subir tus fotos', 'subir mis fotos', 'subir sus fotos', 'subo fotos', 'subo una foto', 'subo la foto', 'subo las fotos', 'subo tus fotos', 'subo mis fotos', 'subo sus fotos', 'subes fotos', 'subes una foto', 'subes la foto', 'subes las fotos', 'subes tus fotos', 'subes mis fotos', 'subes sus fotos', 'sube fotos', 'sube una foto', 'sube la foto', 'sube las fotos', 'sube tus fotos', 'sube mis fotos', 'sube sus fotos', 'subimos fotos', 'subimos una foto', 'subimos la foto', 'subimos las fotos', 'subimos tus fotos', 'subimos mis fotos', 'subimos sus fotos', 'subís fotos', 'subís una foto', 'subís la foto', 'subís las fotos', 'subís tus fotos', 'subís mis fotos', 'subís sus fotos', 'suben fotos', 'suben una foto', 'suben la foto', 'suben las fotos', 'suben tus fotos', 'suben mis fotos', 'suben sus fotos'],
 'la red social': ['red social', 'redes sociales'],
 'A mí sí. / A mí no.': ['a mí sí', 'a mí no'],
 'el árbol genealógico': ['árbol genealógico', 'árbol'],
 'los pantalones / el pantalón': ['pantalones', 'pantalón'],
 'las zapatillas (de deporte)': ['zapatillas', 'zapatillas de deporte'],
 'la ropa interior': ['ropa interior'],
 'el hijo / la hija': ['hijo', 'hija', 'hijas'],
 'el padre': ['padre'],
 'el abuelo / la abuela': ['abuelo', 'abuela', 'abuelas'],
}

# Unidad 4: present tense of every verb (regular + irregular), reflexives with their pronoun, phrases with their verb forms.
# Reflexive forms are always two tokens ("me pongo"), so a bare "pongo" still glosses as poner.
def _pres(*f): return list(f)
PRON = ['me', 'te', 'se', 'nos', 'os', 'se']
def _refl(inf, six, rest=''):
    r = (' ' + rest) if rest else ''
    out = [inf + r] + [p + ' ' + f + r for p, f in zip(PRON, six)]
    out += [inf[:-2] + p + r for p in ('me', 'te', 'nos', 'os')]   # levantarme, levantarte...
    return out
def _phr(inf, six, rest): return [inf + ' ' + rest] + [f + ' ' + rest for f in six]
_AR = lambda st: [st + e for e in ('o', 'as', 'a', 'amos', 'áis', 'an')]
_ER = lambda st: [st + e for e in ('o', 'es', 'e', 'emos', 'éis', 'en')]
_IR = lambda st: [st + e for e in ('o', 'es', 'e', 'imos', 'ís', 'en')]
V4 = {
 'levantar': _AR('levant'), 'duchar': _AR('duch'), 'vestir': ['visto', 'vistes', 'viste', 'vestimos', 'vestís', 'visten'],
 'lavar': _AR('lav'), 'peinar': _AR('pein'), 'hacer': ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
 'coger': ['cojo', 'coges', 'coge', 'cogemos', 'cogéis', 'cogen'], 'empezar': ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
 'salir': ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'], 'volver': ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
 'ver': ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], 'cenar': _AR('cen'), 'acostar': ['acuesto', 'acuestas', 'acuesta', 'acostamos', 'acostáis', 'acuestan'],
 'terminar': _AR('termin'), 'quedar': _AR('qued'), 'tomar': _AR('tom'), 'descansar': _AR('descans'),
 'dormir': ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'], 'limpiar': _AR('limpi'), 'ordenar': _AR('orden'),
 'montar': _AR('mont'), 'mirar': _AR('mir'), 'leer': _ER('le'), 'fumar': _AR('fum'), 'tirar': _AR('tir'), 'preparar': _AR('prepar'),
 'poner': ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'], 'afeitar': _AR('afeit'), 'bañar': _AR('bañ'), 'cortar': _AR('cort'),
 'quitar': _AR('quit'), 'merendar': ['meriendo', 'meriendas', 'merienda', 'merendamos', 'merendáis', 'meriendan'],
 'almorzar': ['almuerzo', 'almuerzas', 'almuerza', 'almorzamos', 'almorzáis', 'almuerzan'],
 'tender': ['tiendo', 'tiendes', 'tiende', 'tendemos', 'tendéis', 'tienden'], 'doblar': _AR('dobl'), 'planchar': _AR('planch'),
 'barrer': ['barres', 'barre', 'barremos', 'barréis', 'barren'], 'fregar': ['friego', 'friegas', 'friega', 'fregamos', 'fregáis', 'friegan'],
 'pasar': _AR('pas'), 'regar': ['riego', 'riegas', 'riega', 'regamos', 'regáis', 'riegan'], 'sacar': _AR('sac'),
 'abrir': _IR('abr'), 'cerrar': ['cierro', 'cierras', 'cierra', 'cerramos', 'cerráis', 'cierran'],
 'poder': ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'], 'querer': ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
 'preferir': ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'], 'entender': ['entiendo', 'entiendes', 'entiende', 'entendemos', 'entendéis', 'entienden'],
 'pensar': ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'], 'perder': ['pierdo', 'pierdes', 'pierde', 'perdemos', 'perdéis', 'pierden'],
 'encontrar': ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran'], 'costar': ['cuesta', 'cuestan'],
 'contar': ['cuento', 'cuentas', 'cuenta', 'contamos', 'contáis', 'cuentan'], 'recordar': ['recuerdo', 'recuerdas', 'recuerda', 'recordamos', 'recordáis', 'recuerdan'],
 'probar': ['pruebo', 'pruebas', 'prueba', 'probamos', 'probáis', 'prueban'], 'jugar': ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
 'pedir': ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'], 'repetir': ['repito', 'repites', 'repite', 'repetimos', 'repetís', 'repiten'],
 'servir': ['sirvo', 'sirves', 'sirve', 'servimos', 'servís', 'sirven'], 'seguir': ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
 'elegir': ['elijo', 'eliges', 'elige', 'elegimos', 'elegís', 'eligen'], 'traer': ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
 'saber': ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'], 'conocer': ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
 'conducir': ['conduzco', 'conduces', 'conduce', 'conducimos', 'conducís', 'conducen'], 'dar': ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
 'oír': ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'], 'traducir': ['traduzco', 'traduces', 'traduce', 'traducimos', 'traducís', 'traducen'],
 'venir': ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'], 'decir': ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
 'ir': ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], 'estar': ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
 'soler': ['suelo', 'sueles', 'suele', 'solemos', 'soléis', 'suelen'],
}
def _v(inf): return [inf] + V4[inf]
FORMS.update({
 'levantarse': _refl('levantarse', V4['levantar']), 'ducharse': _refl('ducharse', V4['duchar']), 'vestirse': _refl('vestirse', V4['vestir']),
 'lavarse los dientes': _refl('lavarse', V4['lavar'], 'los dientes'), 'peinarse': _refl('peinarse', V4['peinar']),
 'hacer la cama': _phr('hacer', V4['hacer'], 'la cama'), 'coger el metro': _phr('coger', V4['coger'], 'el metro'),
 'empezar a trabajar': _phr('empezar', V4['empezar'], 'a trabajar'), 'salir (de casa)': _v('salir'),
 'volver a casa': _phr('volver', V4['volver'], 'a casa'), 'ver la televisión': _phr('ver', V4['ver'], 'la televisión') + _phr('ver', V4['ver'], 'la tele'),
 'cenar': _v('cenar'), 'acostarse': _refl('acostarse', V4['acostar']), 'terminar': _v('terminar'),
 'quedar con amigos': _phr('quedar', V4['quedar'], 'con'), 'tomar algo': _phr('tomar', V4['tomar'], 'algo'), 'descansar': _v('descansar'),
 'dormir': _v('dormir'), 'limpiar la casa': _phr('limpiar', V4['limpiar'], 'la casa'),
 'ordenar la habitación': _phr('ordenar', V4['ordenar'], 'la habitación') + _phr('ordenar', V4['ordenar'], 'mi habitación') + _phr('ordenar', V4['ordenar'], 'tu habitación') + _phr('ordenar', V4['ordenar'], 'su habitación'),
 'hacer la compra': _phr('hacer', V4['hacer'], 'la compra'),
 'montar en bicicleta': _phr('montar', V4['montar'], 'en bicicleta') + _phr('montar', V4['montar'], 'en bici'),
 'tomar café': _phr('tomar', V4['tomar'], 'café') + _phr('tomar', V4['tomar'], 'un café'),
 'mirar el móvil': _phr('mirar', V4['mirar'], 'el móvil'), 'leer el periódico': _phr('leer', V4['leer'], 'el periódico'), 'fumar': _v('fumar'),
 'tirar la basura': _phr('tirar', V4['tirar'], 'la basura'),
 'preparar / poner la mesa': _phr('preparar', V4['preparar'], 'la mesa') + _phr('poner', V4['poner'], 'la mesa'),
 'afeitarse': _refl('afeitarse', V4['afeitar']), 'bañarse': _refl('bañarse', V4['bañar']), 'cortarse el pelo': _refl('cortarse', V4['cortar'], 'el pelo'),
 'ponerse (las gafas)': _refl('ponerse', V4['poner']), 'quitarse (los zapatos)': _refl('quitarse', V4['quitar']),
 'merendar': _v('merendar'), 'almorzar': _v('almorzar'),
 'una vez al día': ['una vez al día', 'vez al día', 'veces al día'], 'los martes': ['los martes'],
 'por la mañana / tarde / noche': ['por la mañana', 'por la tarde', 'por la noche', 'por las mañanas', 'por las tardes', 'por las noches'],
 'poner la lavadora': _phr('poner', V4['poner'], 'la lavadora'), 'tender la ropa': _phr('tender', V4['tender'], 'la ropa'),
 'doblar la ropa': _phr('doblar', V4['doblar'], 'la ropa'), 'planchar': _v('planchar'), 'barrer': _v('barrer'),
 'fregar el suelo': _phr('fregar', V4['fregar'], 'el suelo'),
 'lavar / fregar los platos': _phr('lavar', V4['lavar'], 'los platos') + _phr('fregar', V4['fregar'], 'los platos'),
 'poner el lavavajillas': _phr('poner', V4['poner'], 'el lavavajillas'), 'pasar la aspiradora': _phr('pasar', V4['pasar'], 'la aspiradora'),
 'quitar el polvo': _phr('quitar', V4['quitar'], 'el polvo'), 'regar las plantas': _phr('regar', V4['regar'], 'las plantas'),
 'sacar la basura': _phr('sacar', V4['sacar'], 'la basura'), 'limpiar los cristales': _phr('limpiar', V4['limpiar'], 'los cristales'),
 'antes de + infinitivo': ['antes de'], 'después de + infinitivo': ['después de'],
 'de ... a ...': ['de ' + x + ' a' for x in ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'la una', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'] + [str(n) for n in range(0, 25)]],
 'desde las ... hasta las ...': ['desde las', 'desde la una'],
 'abrir / cerrar': _v('abrir') + _v('cerrar'), 'abierto / cerrado': ['abierto', 'abierta', 'abiertos', 'abiertas', 'cerrado', 'cerrada', 'cerrados', 'cerradas'],
 'poder (puedo)': _v('poder'), 'querer (quiero)': _v('querer'), 'preferir (prefiero)': _v('preferir'), 'entender (entiendo)': _v('entender'),
 'empezar (empiezo)': _v('empezar'), 'cerrar (cierro)': _v('cerrar'), 'pensar (pienso)': _v('pensar'), 'perder (pierdo)': _v('perder'),
 'dormir (duermo)': _v('dormir'), 'volver (vuelvo)': _v('volver'), 'encontrar (encuentro)': _v('encontrar'), 'costar (cuesta)': _v('costar'),
 'contar (cuento)': _v('contar'), 'recordar (recuerdo)': _v('recordar'), 'probar (pruebo)': _v('probar'), 'jugar (juego)': _v('jugar'),
 'pedir (pido)': _v('pedir'), 'repetir (repito)': _v('repetir'), 'servir (sirvo)': _v('servir'), 'seguir (sigo)': _v('seguir'),
 'elegir (elijo)': _v('elegir'), 'hacer (hago)': _v('hacer'), 'poner (pongo)': _v('poner'), 'salir (salgo)': _v('salir'),
 'traer (traigo)': _v('traer'), 'saber (sé)': _v('saber'), 'conocer (conozco)': _v('conocer'), 'conducir (conduzco)': _v('conducir'),
 'dar (doy)': _v('dar'), 'ver (veo)': _v('ver'), 'oír (oigo)': _v('oír'), 'traducir (traduzco)': _v('traducir'),
 'venir (vengo)': _v('venir'), 'decir (digo)': _v('decir'), 'ir (voy)': _v('ir'), 'estar (estoy)': _v('estar'),
 'soler + infinitivo (suelo)': _v('soler'),
})
EMOJI.update({
 'levantarse':'⏰','ducharse':'🚿','vestirse':'👔','lavarse los dientes':'🪥','peinarse':'💇','hacer la cama':'🛏️','coger el metro':'🚇',
 'empezar a trabajar':'🏁','salir (de casa)':'🚪','volver a casa':'🏠','ver la televisión':'📺','cenar':'🍲','acostarse':'🛌','terminar':'🏁',
 'quedar con amigos':'🧑‍🤝‍🧑','tomar algo':'🍹','descansar':'🛋️','dormir':'😴','limpiar la casa':'🧽','ordenar la habitación':'🧸',
 'el tiempo libre':'🎮','hacer la compra':'🛒','montar en bicicleta':'🚴','tomar café':'☕','mirar el móvil':'📱','leer el periódico':'📰',
 'fumar':'🚬','tirar la basura':'🗑️','preparar / poner la mesa':'🍽️','afeitarse':'🪒','bañarse':'🛀','cortarse el pelo':'✂️',
 'ponerse (las gafas)':'🤓','quitarse (los zapatos)':'🥿','merendar':'🧁','almorzar':'🥪','lunes':'1️⃣','martes':'2️⃣','miércoles':'3️⃣',
 'jueves':'4️⃣','viernes':'5️⃣','sábado':'6️⃣','domingo':'7️⃣','siempre':'🔁','todos los días':'📆','casi siempre':'🔂','normalmente':'👌',
 'a menudo':'🔄','a veces':'🎲','casi nunca':'🤏','nunca':'🚫','una vez al día':'☝️','dos veces a la semana':'✌️','los martes':'📅',
 'una vez cada dos semanas':'🗓️','por la mañana / tarde / noche':'🌅','de vez en cuando':'⏳','poner la lavadora':'🧺','tender la ropa':'👕',
 'doblar la ropa':'👚','planchar':'💨','barrer':'🧹','fregar el suelo':'🪣','lavar / fregar los platos':'🍽️','poner el lavavajillas':'🫧',
 'pasar la aspiradora':'🌪️','quitar el polvo':'🪶','regar las plantas':'🪴','sacar la basura':'🗑️','limpiar los cristales':'🪟',
 'antes de + infinitivo':'⏮️','después de + infinitivo':'⏭️','mientras':'↔️','durante':'⏱️','de ... a ...':'↔️','desde las ... hasta las ...':'🕘',
 'el horario':'🗓️','abrir / cerrar':'🔓','abierto / cerrado':'🚪','pronto':'🌄','tarde':'🌆','urgencias':'🚑','el centro de salud':'🏥',
 'poder (puedo)':'💪','querer (quiero)':'💭','preferir (prefiero)':'⚖️','entender (entiendo)':'💡','empezar (empiezo)':'▶️','cerrar (cierro)':'🔒',
 'pensar (pienso)':'🤔','perder (pierdo)':'🔍','dormir (duermo)':'😴','volver (vuelvo)':'🔙','encontrar (encuentro)':'🎯','costar (cuesta)':'💶',
 'contar (cuento)':'🔢','recordar (recuerdo)':'🧠','probar (pruebo)':'😋','jugar (juego)':'🎲','pedir (pido)':'🙋','repetir (repito)':'🔁',
 'servir (sirvo)':'🍽️','seguir (sigo)':'👣','elegir (elijo)':'☑️','hacer (hago)':'🛠️','poner (pongo)':'📥','salir (salgo)':'🚪',
 'traer (traigo)':'🎁','saber (sé)':'🧠','conocer (conozco)':'🤝','conducir (conduzco)':'🚗','dar (doy)':'🤲','ver (veo)':'👀','oír (oigo)':'👂',
 'traducir (traduzco)':'🔤','venir (vengo)':'🚶','decir (digo)':'💬','ir (voy)':'➡️','estar (estoy)':'📍','soler + infinitivo (suelo)':'🔁',
})

# Unidad 5: symptoms with every person of estar / tener, doler for every person, body expressions with their verb forms.
_TEN = ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen']
def _ten(noun, mods=('', 'mucho ', 'mucha ', 'un poco de ')):
    return ['tener ' + noun] + [f + ' ' + m + noun for f in _TEN for m in mods]
def _est(adj):
    return ['estar ' + adj + 'o', 'estar ' + adj + 'a'] + [f + ' ' + m + adj + e for f in V4['estar'] for m in ('', 'muy ', 'un poco ', 'bastante ') for e in ('o', 'a', 'os', 'as')]
FORMS.update({
 'No me encuentro bien.': ['no me encuentro bien', 'no te encuentras bien', 'no se encuentra bien', 'no nos encontramos bien', 'no se encuentran bien', 'no me encuentro muy bien'],
 'me duele + singular': [p + ' duele' for p in ('me', 'te', 'le', 'nos', 'os', 'les')],
 'me duelen + plural': [p + ' duelen' for p in ('me', 'te', 'le', 'nos', 'os', 'les')],
 'tener dolor de cabeza / garganta / espalda': ['dolor de cabeza', 'dolor de garganta', 'dolor de espalda', 'dolor de muelas', 'dolor de tripa', 'dolor de estómago'],
 'tener tos': _ten('tos'), 'tener fiebre': _ten('fiebre'), 'tener gripe': _ten('gripe', ('',)), 'tener náuseas': _ten('náuseas', ('', 'muchas ', 'un poco de ')),
 'tener sueño': _ten('sueño', ('', 'mucho ', 'un poco de ')),
 'estar resfriado / resfriada': _est('resfriad'), 'estar enfermo / enferma': _est('enferm'), 'estar cansado / cansada': _est('cansad'),
 'estar mareado / mareada': _est('maread'),
 'tener que + infinitivo': ['tener que'] + [f + ' que' for f in _TEN],
 'hay que + infinitivo': ['hay que'],
 'quemarse': _refl('quemarse', _AR('quem')), 'cortarse': _refl('cortarse', _AR('cort')),
 'recetar': ['recetar', 'receto', 'recetas', 'recetamos', 'recetan', 'le receto', 'te receto'],
 'caducar': ['caducar', 'caduca', 'caducan', 'caducado', 'caducada', 'caducados', 'caducadas'],
 'guardar reposo': ['guardar reposo'] + [f + ' reposo' for f in _AR('guard')],
 'hablar por los codos': _phr('hablar', ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'], 'por los codos'),
 'costar un ojo de la cara': ['un ojo de la cara'],
 'ser todo oídos': ['todo oídos', 'toda oídos'],
 'tomar el pelo': _phr('tomar', V4['tomar'], 'el pelo') + ['tomando el pelo'],
 'no tener ni pies ni cabeza': ['ni pies ni cabeza'],
 'chuparse el dedo': _refl('chuparse', _AR('chup'), 'el dedo'),
 'estar hasta las narices': ['hasta las narices'],
 'echar una mano': _phr('echar', _AR('ech'), 'una mano') + ['echarme una mano', 'echarte una mano', 'echarle una mano'],
 'tomar (un medicamento)': V4['tomar'] and ['tomar'] + V4['tomar'],
 'ir al médico': ['ir al médico'] + [f + ' al médico' for f in V4['ir']],
 'el teléfono de emergencias (112)': ['teléfono de emergencias', '112'],
 'pedir (una) cita': ['pedir cita', 'pedir una cita'] + [f + ' cita' for f in V4['pedir']] + [f + ' una cita' for f in V4['pedir']],
})
EMOJI.update({
 'el cuerpo':'🧍','la cabeza':'🗣️','el pelo':'💇','la frente':'🤔','el ojo':'👁️','la nariz':'👃','la boca':'👄','la oreja':'👂','el oído':'👂',
 'los dientes':'🦷','las muelas':'🦷','la lengua':'👅','la garganta':'🗣️','el cuello':'🧣','el hombro':'🤷','el pecho':'🫁','la espalda':'🔙',
 'el estómago':'🫃','la tripa':'🫃','el brazo':'💪','el codo':'💪','la mano':'✋','el dedo':'☝️','la pierna':'🦵','la rodilla':'🦵','el tobillo':'🦶','el pie':'🦶',
 'hablar por los codos':'🗣️','costar un ojo de la cara':'💸','ser todo oídos':'👂','tomar el pelo':'😜','no tener ni pies ni cabeza':'🤪',
 'chuparse el dedo':'👶','estar hasta las narices':'😤','echar una mano':'🤝',
 '¿Qué te pasa? / ¿Qué le pasa?':'❓','No me encuentro bien.':'🤒','me duele + singular':'🤕','me duelen + plural':'🤕',
 'tener dolor de cabeza / garganta / espalda':'🤕','tener tos':'😷','tener fiebre':'🤒','tener gripe':'🤧','tener náuseas':'🤢','tener sueño':'😴',
 'estar resfriado / resfriada':'🤧','estar enfermo / enferma':'🤒','estar cansado / cansada':'😩','estar mareado / mareada':'😵‍💫','el resfriado':'🤧',
 'la diarrea':'🚽','la alergia':'🌼','quemarse':'🔥','cortarse':'🩸','ir al médico':'🩺','tener que + infinitivo':'☝️','hay que + infinitivo':'📢',
 'el jarabe':'🧴','la aspirina':'💊','el ibuprofeno':'💊','el termómetro':'🌡️','la tirita':'🩹','la pomada / la crema':'🫙','la infusión':'🍵',
 'la radiografía':'🩻','el medicamento / la medicina':'💊','el botiquín':'🧰','las gasas':'⬜','las vendas':'🧻','el esparadrapo':'🎞️','las pinzas':'🥢',
 'el jabón':'🧼','los guantes desechables':'🧤','la jeringuilla':'💉','el suero fisiológico':'💧','la consulta':'🚪','el/la paciente':'🧑‍🦽',
 'el doctor / la doctora':'👩‍⚕️','tomar (un medicamento)':'💊','recetar':'📝','cada ocho horas':'🕗','guardar reposo':'🛌','la escayola':'🦴',
 'la camilla':'🛏️','el análisis de sangre':'🩸','la ambulancia':'🚑','el teléfono de emergencias (112)':'🆘','la urgencia':'🚨',
 'la tarjeta sanitaria':'💳','pedir (una) cita':'📅','la receta (médica)':'📄','caducar':'📅','gratis':'🆓',
})

# Unidad 6: food with plurals, quantities with numbers, market phrases, cooking verbs with every person + commands
# (tú / usted / vosotros / ustedes, with pronouns on the end) + gerund, sentarse / disfrutar likewise.
def _enc(fs):   # commands with a pronoun on the end: corta → córtalas
    out = []
    for f, acc in fs:
        for p in ('lo', 'la', 'los', 'las', 'le'): out.append(acc + p)
    return out
def _cook(inf, six, tu, ud, vos, uds, ger, acc=()):
    return [inf] + six + [tu, ud, vos, uds, ger, 'no ' + ud[:-1] + ('es' if ud.endswith('e') else 'as')] + _enc(acc)
FORMS.update({
 'el kilo (2 kilos)': ['kilo', 'kilos', 'medio kilo'],
 'el gramo (250 gramos)': ['gramo', 'gramos'],
 'nada': ['nada más', 'no hay nada', 'no queda nada', 'nada de', 'no como nada', 'no hago nada', 'no tengo nada', 'no come nada', 'no compro nada', 'no pasa nada', 'nada, gracias', 'de nada', 'no me duele nada', 'no veo nada', 'no hay nada'],
 'ningún / ninguna': ['ningún', 'ninguna', 'ninguno'],
 'demasiado / demasiada': ['demasiado', 'demasiada', 'demasiados', 'demasiadas'],
 'sano / sana': ['sano', 'sana', 'sanos', 'sanas'], 'crudo / cruda': ['crudo', 'cruda', 'crudos', 'crudas'], 'entero / entera': ['entero', 'entera', 'enteros', 'enteras'],
 '¿Cuánto cuesta / cuestan?': ['cuánto cuesta', 'cuánto cuestan'], '¿Cuánto vale / valen?': ['cuánto vale', 'cuánto valen'],
 '¿Cuánto es todo?': ['cuánto es todo'], '¿Qué le pongo?': ['qué le pongo', 'qué te pongo', 'qué les pongo'], '¿Algo más?': ['algo más'],
 'Aquí tiene.': ['aquí tiene', 'aquí tienen'], 'el euro': ['euro', 'euros'],
 'la lista de la compra': ['lista de la compra', 'listas de la compra'], 'los alimentos frescos': ['alimentos frescos', 'alimento fresco'],
 'de temporada': ['de temporada'], 'los frutos secos': ['frutos secos'], 'la comida rápida': ['comida rápida'],
 'la tortilla de patatas': ['tortilla de patatas', 'tortilla', 'tortillas'],
 '¡Buen provecho!': ['buen provecho'], 'a fuego lento / medio': ['a fuego lento', 'a fuego medio', 'fuego lento', 'fuego medio'],
 'darle la vuelta': ['darle la vuelta', 'dale la vuelta', 'le doy la vuelta', 'le das la vuelta', 'le da la vuelta', 'dadle la vuelta', 'denle la vuelta', 'dando la vuelta', 'dele la vuelta'],
 'coger': _cook('coger', V4['coger'], 'coge', 'coja', 'coged', 'cojan', 'cogiendo', [('coge', 'cóge')]),
 'cortar': _cook('cortar', _AR('cort'), 'corta', 'corte', 'cortad', 'corten', 'cortando', [('corta', 'córta')]),
 'pelar': _cook('pelar', _AR('pel'), 'pela', 'pele', 'pelad', 'pelen', 'pelando', [('pela', 'péla')]),
 'lavar': _cook('lavar', _AR('lav'), 'lava', 'lave', 'lavad', 'laven', 'lavando', [('lava', 'láva')]),
 'añadir': _cook('añadir', _IR('añad'), 'añade', 'añada', 'añadid', 'añadan', 'añadiendo', [('añade', 'añáde')]),
 'mezclar': _cook('mezclar', _AR('mezcl'), 'mezcla', 'mezcle', 'mezclad', 'mezclen', 'mezclando', [('mezcla', 'mézcla')]),
 'freír': _cook('freír', ['frío', 'fríes', 'fríe', 'freímos', 'freís', 'fríen'], 'fríe', 'fría', 'freíd', 'frían', 'friendo', [('fríe', 'fríe')]) + ['frito', 'frita', 'fritas', 'fritos'],
 'echar': _cook('echar', _AR('ech'), 'echa', 'eche', 'echad', 'echen', 'echando', [('echa', 'écha')]),
 'picar': _cook('picar', _AR('pic'), 'pica', 'pique', 'picad', 'piquen', 'picando', [('pica', 'píca')]),
 'batir': _cook('batir', _IR('bat'), 'bate', 'bata', 'batid', 'batan', 'batiendo', [('bate', 'báte')]),
 'romper': _cook('romper', _ER('romp'), 'rompe', 'rompa', 'romped', 'rompan', 'rompiendo', [('rompe', 'rómpe')]),
 'sacar': _cook('sacar', _AR('sac'), 'saca', 'saque', 'sacad', 'saquen', 'sacando', [('saca', 'sáca')]),
 'disfrutar': _cook('disfrutar', _AR('disfrut'), 'disfruta', 'disfrute', 'disfrutad', 'disfruten', 'disfrutando'),
 'sentarse (siéntate)': ['sentarse', 'siéntate', 'siéntese', 'sentaos', 'siéntense', 'me siento', 'te sientas', 'se sienta', 'nos sentamos', 'os sentáis', 'se sientan', 'sentados', 'sentado', 'sentada', 'no te sientes'],
})
EMOJI.update({
 'la comida':'🍽️','la fruta':'🍎','la verdura':'🥦','la carne':'🥩','el pescado':'🐟','el pollo':'🍗','los lácteos':'🥛','las legumbres':'🫘',
 'la comida rápida':'🍔','el huevo':'🥚','la leche':'🥛','el queso':'🧀','el jamón':'🍖','el pan':'🥖','el arroz':'🍚','el aceite':'🫒',
 'la sal':'🧂','el azúcar':'🍬','el té':'🍵','el atún':'🐟','la patata':'🥔','el tomate':'🍅','la cebolla':'🧅','la lechuga':'🥬',
 'la manzana':'🍎','la mandarina':'🍊','el plátano':'🍌','la hamburguesa':'🍔','las galletas':'🍪','los frutos secos':'🥜','el marisco':'🦐',
 'los alimentos frescos':'🥬','de temporada':'🗓️','el kilo (2 kilos)':'⚖️','el gramo (250 gramos)':'⚖️','el litro':'🧴','la docena':'🥚',
 'el paquete':'📦','la barra':'🥖','el cartón':'🧃','la lata':'🥫','demasiado / demasiada':'🙅','nada':'0️⃣','ningún / ninguna':'🚫',
 'sano / sana':'🥗','la dieta':'🥗','crudo / cruda':'🍣','el mercado':'🧺','la lista de la compra':'📝','¿Cuánto cuesta / cuestan?':'💶',
 '¿Cuánto vale / valen?':'💶','¿Cuánto es todo?':'🧾','¿Qué le pongo?':'🙋','¿Algo más?':'➕','Aquí tiene.':'🤲','el euro':'💶',
 'entero / entera':'🍗','la receta':'📖','los ingredientes':'🧺','la nevera':'🧊','coger':'🤏','cortar':'🔪','pelar':'🥔','lavar':'🚰',
 'añadir':'➕','mezclar':'🥣','freír':'🍳','echar':'🫗','picar':'🔪','batir':'🥚','romper':'🥚','sacar':'📤','darle la vuelta':'🔄',
 'a fuego lento / medio':'🔥','el trozo':'🧀','la sartén':'🍳','el horno':'♨️','el bol':'🥣','el tenedor':'🍴','la cuchara':'🥄',
 'el cuchillo':'🔪','el plato':'🍽️','la tortilla de patatas':'🥔','¡Buen provecho!':'😋','sentarse (siéntate)':'🪑','disfrutar':'😊','la fiesta':'🎉',
})

# ---------- Unit 7 (World 7 · De bares y restaurantes) ----------
FORMS.update({
 'el/la cliente': ['cliente', 'clientes', 'clienta', 'clientas'],
 'el menú del día': ['menú del día', 'menús del día'],
 'el primer plato': ['primer plato', 'primeros platos'],
 '¿Me traes ...?': ['me traes', 'me trae', 'nos traes', 'nos trae'],
 '¿Me pones ...?': ['me pones', 'me pone', 'nos pones', 'nos pone'],
 '¿Qué lleva ...?': ['qué lleva', 'qué llevan'],
 'la copa de vino (tinto)': ['copa de vino', 'copas de vino', 'vino tinto'],
 'pagar': ['pagar', 'pago', 'pagas', 'paga', 'pagamos', 'pagáis', 'pagan', 'pague', 'pagad', 'paguen', 'pagando', 'pagarla', 'pagarlo', 'se pagan', 'se paga'],
 'recomendar (recomiendo)': ['recomendar', 'recomiendo', 'recomiendas', 'recomienda', 'recomendamos', 'recomendáis', 'recomiendan', 'recomiéndame'],
 'traer': ['traer', 'traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen', 'tráeme', 'tráela', 'tráelo', 'tráelas', 'tráelos', 'tráemelo', 'tráenos', 'traed', 'trayendo', 'traiga'],
 'la tarjeta de crédito / de débito': ['tarjeta de crédito', 'tarjeta de débito', 'tarjetas de crédito', 'tarjetas de débito'],
 'el efectivo': ['efectivo'],
 'dar dos besos': ['dar dos besos', 'dos besos', 'se dan dos besos', 'le da dos besos', 'nos damos dos besos'],
 'las facturas': ['factura', 'facturas'], 'los impuestos': ['impuesto', 'impuestos'], 'los ahorros': ['ahorros'],
 'la tarta (de manzana)': ['tarta', 'tartas', 'tarta de manzana'],
 'las tapas': ['tapa', 'tapas'], 'las aceitunas': ['aceituna', 'aceitunas'], 'los calamares': ['calamar', 'calamares'],
 'las albóndigas': ['albóndiga', 'albóndigas'], 'los espárragos': ['espárrago', 'espárragos'], 'los garbanzos': ['garbanzo', 'garbanzos'],
 'los pimientos rellenos': ['pimientos rellenos', 'pimiento relleno'], 'las chuletas de cordero': ['chuletas de cordero', 'chuleta de cordero'],
 'el huevo duro': ['huevo duro', 'huevos duros'], 'el cocido madrileño': ['cocido madrileño', 'cocido'],
 'la Nochevieja': ['nochevieja'], 'los Reyes Magos': ['reyes magos'], 'la Semana Santa': ['semana santa'],
})
# ---------- Unit 8 (World 8 · ¿Qué vas a hacer mañana?) ----------
# '*' in a form = any one word (core.js matchEntries): «más * que» counts «más rápido que».
def _six(stems, rest): return [f + ' ' + rest for f in stems]
_IR = ['voy', 'vas', 'va', 'vamos', 'vais', 'van']
FORMS.update({
 'dar una vuelta / un paseo': ['dar una vuelta', 'dar un paseo', 'dando una vuelta', 'dando un paseo', 'un paseo', 'paseos'] + _six(['doy', 'das', 'da', 'damos', 'dais', 'dan'], 'una vuelta') + _six(['doy', 'das', 'da', 'damos', 'dais', 'dan'], 'un paseo'),
 'leer libros / revistas': ['leer libros', 'leer revistas', 'leer una revista', 'leyendo libros', 'leyendo revistas', 'leyendo una revista', 'revista', 'revistas']
   + _six(['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'], 'libros') + _six(['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'], 'revistas') + _six(['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'], 'una revista'),
 'salir al campo': ['salir al campo', 'saliendo al campo'] + _six(['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'], 'al campo'),
 'ir al teatro': ['ir al teatro', 'al teatro'] + _six(_IR, 'al teatro'),
 'oír la radio': ['oír la radio', 'oyendo la radio'] + _six(['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'], 'la radio'),
 'hacer trabajos manuales': ['trabajos manuales'],
 'ir a + infinitivo (voy a ...)': _six(_IR, 'a'),
 'pensar + infinitivo (pienso ...)': ['pensar', 'pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
 'hoy': ['hoy'],
 'dentro de tres días': ['dentro de ' + n + ' ' + u for n in ('dos', 'tres', 'cuatro', 'cinco', 'diez', 'quince', 'un', 'una', 'unos') for u in ('días', 'día', 'semanas', 'semana', 'minutos', 'horas', 'mes', 'meses', 'años', 'año')],
 'el próximo mes / año': ['próximo mes', 'próximo año', 'próxima semana', 'próximo verano', 'próximo sábado', 'próximo lunes'],
 'el mes / año que viene': ['mes que viene', 'año que viene', 'semana que viene', 'verano que viene', 'lunes que viene', 'sábado que viene', 'domingo que viene'],
 'casarse': ['casarse', 'casarnos', 'casaros', 'me caso', 'te casas', 'se casa', 'nos casamos', 'os casáis', 'se casan'],
 'más ... que': ['más * que', 'más * * que'], 'menos ... que': ['menos * que', 'menos * * que'],
 'tan ... como': ['tan * como'], 'igual de ... que': ['igual de * que'],
 'tanto / tanta / tantos / tantas ... como': ['tanto como', 'tanto * como', 'tanta * como', 'tantos * como', 'tantas * como'],
 'mejor': ['mejor', 'mejores'],
 'hace calor': ['hace calor', 'hace mucho calor', 'hacer calor'], 'hace frío': ['hace frío', 'hace mucho frío', 'hacer frío'],
 'hace viento': ['hace viento', 'hace mucho viento', 'hacer viento'],
 'llueve': ['llueve', 'llover', 'está lloviendo', 'lloviendo'], 'nieva': ['nieva', 'nevar', 'está nevando', 'nevando'],
 'graniza': ['graniza', 'granizo', 'granizar'],
 'está nublado': ['está nublado', 'nublado', 'nublados'], 'está soleado / despejado': ['está soleado', 'está despejado', 'soleado', 'despejado'],
 'hay tormenta': ['hay tormenta', 'tormenta', 'tormentas'],
 'el norte / el sur': ['norte', 'sur'], 'el este / el oeste': ['el este', 'al este', 'del este', 'oeste'],
 'el noreste / el sureste / el suroeste': ['noreste', 'sureste', 'suroeste'],
 'el día de fiesta': ['día de fiesta', 'días de fiesta'],
 'el tiempo': ['tiempo'],
})
EMOJI.update({
 'el baloncesto':'🏀','el tenis':'🎾','la natación':'🏊','el ciclismo':'🚴','el atletismo':'🏃','el voleibol':'🏐','el yoga':'🧘','el boxeo':'🥊',
 'el buceo':'🤿','la equitación':'🏇','el esquí':'⛷️','la escalada':'🧗','el senderismo':'🥾','la gimnasia rítmica':'🎀','el/la futbolista':'⚽',
 'el nadador / la nadadora':'🏊','el/la tenista':'🎾','el/la ciclista':'🚴','dar una vuelta / un paseo':'🚶','leer libros / revistas':'📖',
 'las redes sociales':'📱','salir al campo':'🌄','ir al teatro':'🎭','oír la radio':'📻','hacer trabajos manuales':'✂️',
 'ir a + infinitivo (voy a ...)':'➡️','pensar + infinitivo (pienso ...)':'💭','el plan / los planes':'🗓️','hoy':'📍','esta tarde / esta noche':'🌇',
 'mañana':'⏭️','pasado mañana':'⏩','dentro de tres días':'3️⃣','el próximo mes / año':'📆','el mes / año que viene':'📆','en Navidad':'🎄',
 'casarse':'💍','la boda':'💒','la invitación':'💌','fuerte / débil':'💪','pequeño / pequeña':'🤏','lento / lenta':'🐢','limpio / limpia':'🧼',
 'sucio / sucia':'🧦','sincero / sincera':'🤝','mentiroso / mentirosa':'🤥','perezoso / perezosa':'🦥','callado / callada':'🤐','tacaño / tacaña':'💰',
 'impuntual':'⏰','independiente':'🐈','agradable / desagradable':'🙂','pesimista':'🌧️','travieso / traviesa':'😼','terco / terca':'🐐',
 'cotilla':'👂','más ... que':'➕','menos ... que':'➖','tan ... como':'🟰','igual de ... que':'🟰','tanto / tanta / tantos / tantas ... como':'⚖️',
 'mejor':'👍','el tiempo':'🌦️','¿Qué tiempo hace?':'🌦️','hace calor':'🥵','hace frío':'🥶','hace viento':'💨','llueve':'🌧️','nieva':'❄️',
 'está nublado':'☁️','está soleado / despejado':'☀️','hay tormenta':'⛈️','nubes y claros':'⛅','graniza':'🌨️','el norte / el sur':'🧭',
 'el este / el oeste':'🧭','el noreste / el sureste / el suroeste':'🧭','enero':'❄️','febrero':'🎭','marzo':'🔥','abril':'🌷','mayo':'🌸',
 'junio':'🌞','julio':'🏖️','agosto':'🍅','septiembre':'🍂','octubre':'🇪🇸','noviembre':'🍁','diciembre':'🎄','la primavera':'🌷',
 'el verano':'☀️','el otoño':'🍂','el invierno':'⛄','el día de fiesta':'🎉',
})
# the same Spanish text in two units (la cuenta: U3 account / U7 bill; llevar: U3 wear / U7 take, contain): per-unit forms + picture
UNIT_FORMS = {
 (7, 'la cuenta'): ['cuenta', 'cuentas'],
 (7, 'llevar'): ['llevar', 'llevo', 'llevas', 'lleva', 'llevamos', 'lleváis', 'llevan', 'llévalo', 'llévala', 'llévalos', 'llévalas', 'lleve', 'llevad',
                 'lleven', 'llevando', 'se lleva', 'se los lleva', 'te llevas', 'me llevo'],
}
UNIT_EMOJI = {(7, 'la cuenta'): '🧾', (7, 'llevar'): '🫴'}
EMOJI.update({
 'el restaurante':'🍽️','el/la cliente':'🙋','la carta':'📜','el menú del día':'📋','de primero':'1️⃣','de segundo':'2️⃣','de postre':'🍮',
 'el postre':'🍮','el primer plato':'🥗','¿Me traes ...?':'🫴','¿Me pones ...?':'🙋','¿Qué lleva ...?':'🥗','la bebida':'🥤',
 'la copa de vino (tinto)':'🍷','pagar':'💶','en efectivo':'💶','con tarjeta':'💳','los servicios':'🚻','al fondo a la derecha':'↗️',
 'recomendar (recomiendo)':'👍','traer':'🫴','la ensalada':'🥗','a la plancha':'🍳','la lubina':'🐟','las natillas':'🍨','las aceitunas':'🫒',
 'el huevo duro':'🥚','los espárragos':'🌱','las tapas':'🍢','el pincho':'🍢','el bocadillo':'🥖','la ración':'🍽️','el aperitivo':'🍺',
 'la paella':'🥘','a la parrilla / a la brasa':'🔥','al horno':'♨️','asado / asada':'🍗','el filete con patatas':'🥩','la sopa':'🍲',
 'el helado':'🍦','el flan':'🍮','la tarta (de manzana)':'🥧','las fresas con nata':'🍓','la merluza':'🐟','los calamares':'🦑',
 'las albóndigas':'🧆','las chuletas de cordero':'🍖','los pimientos rellenos':'🫑','el gazpacho':'🥣','el cocido madrileño':'🫘',
 'los garbanzos':'🫘','el chocolate':'🍫','el plato del día':'⭐','dulce':'🍬','salado / salada':'🧂','amargo / amarga':'☕','ácido / ácida':'🍋',
 'frío / fría':'🧊','¿Qué?':'❓','¿Cuál? / ¿Cuáles?':'👉','¿Cómo?':'❓','¿Dónde?':'📍','¿Cuándo?':'📅','¿Quién? / ¿Quiénes?':'👤',
 '¿Cuánto? / ¿Cuánta? / ¿Cuántos? / ¿Cuántas?':'🔢','¿Por qué?':'🤔','porque':'💡','¿A qué hora?':'🕐','el cumpleaños':'🎂','el efectivo':'💶',
 'la tarjeta de crédito / de débito':'💳','la transferencia':'🏦','las facturas':'🧾','los ahorros':'🐷','el préstamo':'🏦','la hipoteca':'🏠',
 'los impuestos':'📑','la siesta':'😴','la Nochevieja':'🍇','los Reyes Magos':'👑','la Semana Santa':'📅','dar dos besos':'😘',
})

def strip_accents(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')

def plural(w):
    if w.endswith('s') and not w.endswith('és'): return []
    if re.search(r'[aeiouáéó]$', w): return [w + 's']
    if re.search(r'[íú]$', w): return [w + 'es', w + 's']
    if w.endswith('z'): return [w[:-1] + 'ces']
    m = re.search(r'([áéíóú])([ns])$', w)
    if m:
        base = w[:-2] + strip_accents(m.group(1)) + m.group(2)
        return [base + 'es']
    return [w + 'es']

def conj(v):
    refl = v.endswith('se')
    if refl: v = v[:-2]
    st, end = v[:-2], v[-2:]
    tab = {'ar':['o','as','a','amos','áis','an'],'er':['o','es','e','emos','éis','en'],'ir':['o','es','e','imos','ís','en']}
    if end not in tab: return [v]
    return [v] + [st + e for e in tab[end]]

AMBIG = {'como','camino'}
NOPLURAL = {'Pronouns','Greetings and goodbyes','In class','Numbers','Time and calendar','Question words','Key verbs'}
ARTS = r'^(el|la|los|las|un|una|el/la)\s+'

def forms_for(es, topic):
    if es in FORMS: return FORMS[es]
    s = es.strip()
    s = re.sub(r'[¡!¿?.]', '', s).strip()
    s = re.sub(r'\bel/la\s+', '', s)
    out = []
    # parentheses: optional bits / alternatives
    paren = re.findall(r'\(([^)]*)\)', s)
    core = re.sub(r'\s*\([^)]*\)\s*', ' ', s).strip()
    alts = [a.strip() for a in core.split('/')]
    for p in paren:
        p2 = re.sub(ARTS, '', p.strip())
        if p2 and p2 not in ('a',) and not p2.startswith('de '): alts.append(p2)
    for a in alts:
        a = re.sub(ARTS, '', a).strip()
        if not a: continue
        if re.fullmatch(r'[a-záéíóúñü]+(ar|er|ir)(se)?', a) and topic in ('Key verbs',) :
            out += [f for f in conj(a) if f not in AMBIG]
        else:
            out.append(a.lower())
            if ' ' not in a and topic not in NOPLURAL:
                out += plural(a.lower())
    seen=[]; [seen.append(x) for x in out if x not in seen]
    return seen

rows = list(csv.DictReader(open(SRC, encoding='utf-8')))
entries = []
for i, r in enumerate(rows):
    unit = r['Unit']
    u = 0 if unit.startswith('Extra') else int(unit.split()[-1])
    es = r['Spanish']
    e = {'id': i, 'es': es, 'en': r['English'], 'u': u, 'topic': r['Topic'], 'core': r['Level'] == 'core',
         'pic': UNIT_EMOJI.get((u, es), EMOJI.get(es, '')), 'forms': UNIT_FORMS.get((u, es)) or forms_for(es, r['Topic'])}
    if es in NUMS: e['num'] = NUMS[es]
    entries.append(e)

with open(OUT, 'w', encoding='utf-8') as f:
    f.write('// Generated from 03_Vocabulario_A1_flashcards.csv by tools/gen_vocab.py\n')
    f.write('const VOCAB = ' + json.dumps(entries, ensure_ascii=False) + ';\n')
print(len(entries), 'entries;', sum(1 for e in entries if e['u']==1), 'in Unit 1;',
      sum(1 for e in entries if e['u']==1 and not e['pic'] and 'num' not in e), 'U1 without picture')

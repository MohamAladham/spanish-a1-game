// Self-check of the grammar / phrase matchers in tools/grammar_points.js.
// Usage: node tools/grammar_points.test.js        (exit 1 on any failure)
//   - every entry of units 4–8 must have at least one example below, and every example must match it (book examples);
//   - "no" examples must NOT match (near misses: nouns that look like verbs, indicatives that look like commands…);
//   - entries of units 1–3 are covered by the real game text (coverage gates); a few near misses are checked here too.
const POINTS = require('./grammar_points');
const norm = t => t.toLowerCase().replace(/[«»“”"]/g, '').replace(/\s+/g, ' ').trim();
const byId = Object.fromEntries(POINTS.map(p => [p.id, p]));
const hits = (p, s) => p.re.some(r => r.test(norm(s)));

const YES = {}, NO = {};
const yes = (id, ...s) => (YES[id] = (YES[id] || []).concat(s));
const no = (id, ...s) => (NO[id] = (NO[id] || []).concat(s));

// ---- verb tables: one sentence per person, built from the form in the entry's description
const frames = {
  'g10.pedir': f => `Siempre ${f} café.`, 'g10.jugar': f => `${f} al fútbol.`, 'g10.venir': f => `Hoy ${f} a mi casa.`, 'g10.decir': f => `Siempre ${f} la verdad.`,
  'g11.ducharse': f => `Siempre ${f} por la mañana.`, 'g11.ponerse': f => `${f} el abrigo.`, 'g11.vestirse': f => `${f} muy rápido.`,
  'g12.soler': f => `${f} cenar tarde.`, 'g14.estar': f => `Ahora ${f} cocinando.`, 'g17.irA': f => `Mañana ${f} a viajar.`, 'g17.pensar': f => `${f} viajar a España.`,
};
for (const p of POINTS) {
  const m = p.id.match(/^(.*)\.(\d)$/);
  if (!m || !frames[m[1]]) continue;
  const form = p.desc.split(' · ').pop().replace(/ \+ (?:inf\.|gerund)$/, '').replace(/ a$/, '').split(' / ')[0];
  yes(p.id, frames[m[1]](m[1] === 'g17.irA' ? form.replace(/ a$/, '') : form));
}

['me', 'te', 'le', 'nos', 'os', 'les'].forEach((p, i) => yes(`g8.doler.${i + 1}`, `${p[0].toUpperCase() + p.slice(1)} duele la cabeza.`));

// ---- 10. irregular present
yes('g10.ue.dormir', 'Duermo ocho horas.'); yes('g10.ue.volver', 'Vuelvo a casa a las seis.'); yes('g10.ue.encontrar', 'No encuentro mis llaves.');
yes('g10.ue.recordar', 'Recuerdo que es tu cumpleaños.', '¿Recuerdas su número?'); no('g10.ue.recordar', 'Un recuerdo de Madrid.');
yes('g10.ue.contar', 'Te cuento una historia.', 'Cuento hasta diez.'); no('g10.ue.contar', 'No tengo cuenta.', 'Vamos a crear una cuenta.', 'Me traes la cuenta.');
yes('g10.ue.costar', '¿Cuánto cuesta?'); yes('g10.ue.probar', '¿Te lo pruebas?', 'Pruebo la sopa.'); no('g10.ue.probar', 'Mañana hay una prueba.');
yes('g10.ue.soñar', 'Sueño con el mar.', 'Mi hija sueña mucho.'); no('g10.ue.soñar', 'Tengo sueño.', '¿Sueño? ¡Un café!');
yes('g10.ue.volar', 'Vuelo a Roma mañana.', 'Los pájaros vuelan.'); no('g10.ue.volar', 'Soy auxiliar de vuelo.', 'El vuelo sale a las tres.');
yes('g10.ue.almorzar', 'Almuerzo a las dos.', '¿Dónde almuerzas?'); no('g10.ue.almorzar', 'El almuerzo está listo.');
yes('g10.ue.morir', '¡Me muero de hambre!');
yes('g10.ie.entender', 'No entiendo.'); yes('g10.ie.cerrar', 'La tienda cierra a las nueve.'); yes('g10.ie.empezar', 'La clase empieza a las siete.');
yes('g10.ie.comenzar', 'La película comienza a las diez.'); yes('g10.ie.pensar', 'Pienso mucho en mi familia.'); yes('g10.ie.encender', 'Enciendo la luz.');
yes('g10.ie.perder', 'Siempre pierdo las llaves.'); yes('g10.ie.fregar', 'Yo friego los platos.'); yes('g10.ie.tender', 'Mi padre tiende la ropa.');
no('g10.ie.tender', 'Trabaja en una tienda.', 'La tienda de ropa.');
yes('g10.ie.regar', 'Riego las plantas.', 'Mi madre riega el jardín.'); yes('g10.ie.recomendar', '¿Qué me recomiendas?'); yes('g10.ie.mentir', '¡No miento!');
yes('g10.ie.merendar', 'Los niños meriendan a las cinco.'); no('g10.ie.merendar', 'La merienda está en la mesa.');
yes('g10.i.repetir', '¿Repites, por favor?'); yes('g10.i.servir', 'El camarero sirve el café.'); yes('g10.i.seguir', 'Sigo a Ana en Instagram.');
yes('g10.i.elegir', 'Elijo el vestido rojo.'); yes('g10.i.reír', 'Me río mucho con mis amigos.'); no('g10.i.reír', 'El río es muy largo.');
yes('g10.i.corregir', 'La profesora corrige los ejercicios.'); yes('g10.i.freír', 'Frío patatas.', 'Mi madre fríe huevos.');
no('g10.i.freír', 'Tengo frío.', 'Una cerveza muy fría.', '¿Tiene frío?');
yes('g10.yo.hacer', 'Hago la cama.'); yes('g10.yo.poner', 'Pongo la mesa.'); yes('g10.yo.salir', 'Salgo de casa a las ocho.'); yes('g10.yo.traer', 'Traigo el pan.');
yes('g10.yo.caer', '¡Me caigo!'); yes('g10.yo.oír', 'No oigo nada.'); yes('g10.yo.ver', 'Veo la tele.'); yes('g10.yo.conocer', 'Conozco Madrid.');
yes('g10.yo.conducir', 'Conduzco un taxi.'); yes('g10.yo.traducir', 'Traduzco del árabe al español.'); yes('g10.yo.parecer', 'Parezco cansado.');
yes('g10.yo.saber', 'No sé.', 'Sé hablar inglés.'); yes('g10.yo.dar', 'Doy clases de música.');
no('g10.venir.3', 'El mes que viene voy a Roma.'); no('g10.decir.3', '¿Cómo se dice «cat»?');
no('g10.jugar.1', 'Primero, un juego.');

// ---- 11. reflexives
yes('g11.levantarse', 'Me levanto a las siete.'); yes('g11.acostarse', 'Nunca me acuesto tarde.'); yes('g11.lavarse', 'Me lavo el pelo.');
yes('g11.peinarse', 'Mi hija se peina sola.'); yes('g11.afeitarse', 'Mi padre se afeita todos los días.'); yes('g11.bañarse', 'Nos bañamos en el mar.');
yes('g11.dedicarse', '¿A qué te dedicas?'); no('g11.lavarse', 'Lavo el coche.');

// ---- 12. frequency
yes('g12.freq.siempre', 'Siempre desayuno café.'); yes('g12.freq.casiSiempre', 'Casi siempre como en casa.'); yes('g12.freq.normalmente', 'Normalmente ceno a las nueve.');
yes('g12.freq.aMenudo', 'Voy al cine a menudo.'); yes('g12.freq.aVeces', 'A veces trabajo en casa.'); yes('g12.freq.casiNunca', 'Casi nunca veo la tele.');
yes('g12.freq.nunca', 'Nunca fumo.'); yes('g12.freq.vez', 'Voy al gimnasio dos veces a la semana.'); yes('g12.freq.finde', 'Los fines de semana duermo mucho.');
yes('g12.freq.losDia', 'Los martes voy a clase.'); no('g12.freq.losDia', 'Me encantan los sábados.', 'El café de los sábados.');
yes('g12.nuncaAntes', 'Nunca fumo.'); no('g12.nuncaAntes', 'Nunca la veo.');
yes('g12.noNunca', 'No fumo nunca.'); yes('g12.antes', 'Tomo café antes de empezar la clase.'); yes('g12.despues', 'Después de comer, juego con mis hijos.');
yes('g12.mientras', 'Como mientras veo la televisión.'); yes('g12.durante', 'No hablo durante las clases.');

// ---- 13. symptoms
yes('g13.estar.cansad', 'Estoy cansado.'); yes('g13.estar.resfriad', 'Está resfriada.'); yes('g13.estar.enferm', 'Mi hijo está enfermo.');
yes('g13.estar.maread', 'Estoy un poco mareada.'); yes('g13.estar.mal', 'Mi amigo está muy mal.'); yes('g13.tener.fiebre', 'Tengo fiebre.');
yes('g13.tener.tos', 'Tengo tos.'); yes('g13.tener.gripe', 'Tiene gripe.'); yes('g13.tener.náuseas', 'Tengo náuseas.'); yes('g13.tener.frío', 'Tengo frío.');
yes('g13.tener.calor', 'Tengo calor.'); yes('g13.tener.sueño', 'Tengo sueño.'); yes('g13.tener.dolor', 'Tengo dolor de cabeza.');
yes('g13.tenerQue', 'Tienes que descansar.'); yes('g13.hayQue', 'Hay que beber mucha agua.'); no('g13.hayQue', 'Hay queso en la nevera.');

// ---- 14. estar + gerund
yes('g14.ando', 'Estoy cantando.'); yes('g14.iendo', 'Está comiendo.'); no('g14.ando', 'Estoy cuando quiero.');
for (const g of ['pidiendo', 'diciendo', 'sirviendo', 'siguiendo', 'mintiendo', 'vistiendo', 'viniendo', 'durmiendo', 'muriendo', 'leyendo', 'oyendo', 'yendo', 'cayendo', 'construyendo', 'riendo', 'friendo'])
  yes('g14.irr.' + g, `Está ${g}.`);
yes('g14.reflex', 'Me estoy duchando.', 'Estoy duchándome.');

// ---- 15. imperative
yes('g15.tu', '¡Mira!', 'Habla más despacio, por favor.', 'Escucha: es la radio.'); no('g15.tu', 'Mi madre habla muy rápido.', 'Ella come pescado.');
// World 9 (Barrio limpio): tira / echa / apaga as commands, not the indicative
yes('g15.tu', '¡Tira la botella al contenedor amarillo!', '¡Echa la piel del plátano al marrón!', 'Y en casa: ¡apaga la luz!'); no('g15.tu', 'Irene apaga la luz por la noche.', 'Pablo echa sal a la tortilla.');
yes('g15.tuNo', 'No cojas el coche.'); yes('g15.vosNo', 'No cojáis el ascensor.'); no('g15.tuNo', 'No coges el metro.');
yes('g15.tuNo', 'No hables tan rápido.', 'No comas eso.', 'No te preocupes.'); no('g15.tuNo', 'No hablas inglés.', 'No comes carne.');
yes('g15.usted', 'Hable más despacio, por favor.', '¡Corra!', 'Gire a la derecha.'); no('g15.usted', '¡Venga, vamos!');
yes('g15.vos', '¡Escuchad!', 'Comed la sopa.', 'Escribid vuestro nombre.', 'Sentaos, por favor.'); no('g15.vos', 'Me llamo Mohammed.', 'Vivo en Madrid.', 'Tengo una pared blanca.', 'Es la verdad.', 'Usted es muy amable.');
yes('g15.vosNo', 'No habléis en clase.', 'No comáis en el sofá.'); no('g15.vosNo', 'No habláis inglés.', 'No coméis carne.');
yes('g15.ustedes', 'Llamen al 112.', 'Siéntense, por favor.');
yes('g15.change', 'Piense un número.', '¡Cierra la puerta!'); no('g15.change', 'Mi hermano piensa mucho.');
yes('g15.irr.ve', '¡Ve a la farmacia!', 'Ve al médico.', 'No vayas sola.'); no('g15.irr.ve', 'Mi abuela ve la tele.');
yes('g15.irr.sal', '¡Sal de aquí!', 'No salgas esta noche.'); yes('g15.irr.ten', 'Ten cuidado.', 'No tengas miedo.'); yes('g15.irr.di', 'Di la verdad.', 'No digas nada.');
yes('g15.irr.ven', '¡Ven aquí!', 'Ven conmigo al lago.', 'No vengas tarde.'); no('g15.irr.ven', 'Ellos ven la tele.');
yes('g15.irr.haz', 'Haz los deberes.', 'No hagas ruido.'); yes('g15.irr.pon', 'Pon la mesa.', 'No pongas los pies en el sofá.');
yes('g15.irr.oye', 'Oye, ¿qué hora es?', 'No oigas eso.'); yes('g15.irr.sé', '¡Sé bueno!', 'No seas así.');
yes('g15.pronPos', 'Siéntate.', 'Córtalas.', 'Dímelo.', 'Levántate ya.'); no('g15.pronPos', '¡Buenos días!', 'Son las once menos veinte.', 'Abierta de siete a tres.', 'Una película muy bonita.', 'Me gustan los plátanos.', 'Un chocolate caliente.', 'Los teléfonos móviles.');
yes('g15.pronNeg', 'No te sientes.', 'No te levantes.', 'No me olvides.'); no('g15.pronNeg', 'No me gustan nada.', 'No te llamas Juan.', 'No me escuchas.');

// ---- 16. question words, impersonal se, traer / llevar
yes('g16.q.que', '¿Qué haces los fines de semana?'); no('g16.q.que', '¡Qué bien!', '¡Qué guapa!');
yes('g16.q.cual', '¿Cuál es tu número de teléfono?'); yes('g16.q.como', '¿Cómo es tu casa?'); no('g16.q.como', 'Como en casa.');
yes('g16.q.donde', '¿Dónde están los servicios?'); no('g16.q.donde', 'Yo digo dónde está cada mueble.');
yes('g16.q.cuando', '¿Cuándo es tu cumpleaños?'); yes('g16.q.quien', '¿Quién cocina en tu casa?'); yes('g16.q.cuanto', '¿Cuántos años tienes?');
yes('g16.q.aQueHora', '¿A qué hora cierra el supermercado?'); yes('g16.q.deDonde', '¿De dónde eres?');
yes('g16.q.porque', '¿Por qué estudias español?', 'Porque quiero vivir en España.');
yes('g16.queEs', '¿Qué es un cappuccino?', '¿Cuál es tu color preferido?');
yes('g16.seSing', 'Se alquila piso.', 'En España se cena tarde.', 'En clase no se puede fumar.'); yes('g16.sePl', 'Se venden coches.');
yes('g16.traer', '¿Me traes la carta?'); yes('g16.llevarTake', 'Llevo las bolsas al supermercado.'); no('g16.llevarTake', '¿Qué quieres llevar a la fiesta?');
yes('g16.llevarHas', '¿Qué lleva la ensalada?'); no('g16.llevarHas', 'Lleva una camiseta azul.');

// ---- 17. future
yes('g17.time.hoy', 'Hoy voy al cine.'); yes('g17.time.estaTarde', 'Esta tarde voy a nadar.'); yes('g17.time.estaNoche', 'Esta noche salgo.');
yes('g17.time.manana', 'Mañana va a llover.'); no('g17.time.manana', 'Son las ocho de la mañana.', 'Por la mañana trabajo.', 'Esta mañana hay clase.');
yes('g17.time.pasado', 'Pasado mañana es sábado.'); yes('g17.time.finde', 'Este fin de semana voy a visitar a mis amigos.');
yes('g17.time.dentro', 'Dentro de tres días voy a Roma.'); no('g17.time.dentro', 'Está dentro de la caja.');
yes('g17.time.proximo', 'El próximo año voy a España.'); yes('g17.time.queViene', 'El año que viene pienso viajar a Madrid.'); no('g17.time.queViene', 'Mi madre dice que viene mañana.');
yes('g17.time.navidad', 'En Navidad voy a casa.'); yes('g17.time.fecha', 'El 10 de agosto es mi cumpleaños.');

// ---- 18. comparisons
yes('g18.mas', 'Mi prima es más alta que mi tía.'); yes('g18.menos', 'Hay menos libros aquí que allí.'); yes('g18.tan', 'Soy tan rápido como tú.');
yes('g18.igual', 'Soy igual de inteligente que tú.'); yes('g18.tanto', 'Tengo tantos amigos como tú.'); yes('g18.tantoComo', 'Como tanto como tú.');
yes('g18.mejor', 'El agua es mejor que la cerveza.');

// ---- 19. weather
yes('g19.calor', 'Hace calor.'); yes('g19.frio', 'Hace frío.'); yes('g19.viento', 'Hace viento.'); yes('g19.sol', 'Hace sol.'); yes('g19.nublado', 'Está nublado.');
yes('g19.soleado', 'Está soleado.'); yes('g19.despejado', 'Está despejado.'); yes('g19.tormenta', 'Hay tormenta.'); yes('g19.llueve', 'Llueve mucho.');
yes('g19.nieva', 'En la sierra nieva.'); yes('g19.graniza', 'Hoy graniza.'); yes('g19.muchoCalor', 'Hace mucho calor.'); yes('g19.queTiempo', '¿Qué tiempo hace hoy?');
yes('g19.vaALlover', 'Mañana va a llover.');

// ---- useful phrases, units 4–8
yes('f3.abre', '¿A qué hora abre?', '¿A qué hora cierra?'); yes('f3.deA', 'La oficina abre de 9 a 15.'); yes('f3.cita', 'Quiero pedir una cita, por favor.');
yes('f3.puedeSer', '¿Puede ser el martes por la mañana?');
yes('f7.levanto', 'Me levanto a las siete y media.'); yes('f7.desayuno', 'Normalmente desayuno té y pan con aceite.'); no('f7.desayuno', 'El desayuno es a las ocho.');
yes('f7.empiezo', 'Empiezo a trabajar a las nueve y termino a las cinco.'); no('f7.empiezo', 'La clase termina a las nueve.');
yes('f7.despuesComer', 'Después de comer, juego con mis hijos.'); yes('f7.diasSemana', 'Estudio español cinco días a la semana.');
yes('f7.nuncaAntes', 'Nunca me acuesto antes de las doce.'); no('f7.nuncaAntes', 'Llego antes de las nueve.');
yes('f7.suelo', 'Los fines de semana suelo hacer la compra.');
yes('f8.noEncuentro', 'Buenos días, doctor. No me encuentro bien.'); yes('f8.cabezaFiebre', 'Me duele la cabeza y tengo fiebre.'); yes('f8.piernas', 'Me duelen las piernas.');
yes('f8.resfriado', 'Estoy resfriado y tengo tos.'); yes('f8.tripa', 'A mi hijo le duele la tripa.'); yes('f8.algoPara', '¿Tiene algo para la tos?');
yes('f8.cuandoTomar', '¿Cuándo lo tengo que tomar? – Cada ocho horas.'); yes('f8.tarjeta', 'Aquí tiene mi tarjeta sanitaria.'); yes('f8.descansar', 'Tienes que descansar.');
yes('f8.medico', 'Tienes que ir al médico.'); yes('f8.agua', 'Hay que beber mucha agua.');
yes('f9.ayuda', '¡Ayuda! Llamen al 112.', 'Llamen al uno, uno, dos.'); no('f9.ayuda', '¡Muchas gracias por tu ayuda!');
yes('f9.pecho', 'Mi amigo está muy mal. Le duele mucho el pecho.'); yes('f9.ambulancia', 'Necesito una ambulancia.'); yes('f9.fuego', 'Hay fuego en el edificio.');
yes('f10.cuestan', '¿Cuánto cuestan los tomates?'); yes('f10.vale', '¿Cuánto vale la lechuga?'); yes('f10.kilo', 'Quiero un kilo de manzanas y medio kilo de uvas.');
yes('g15.irr.ve', 'Irene, ve a la cocina y trae la tetera.'); yes('g15.irr.ve', '{name}, ve a la nevera y saca los huevos.'); no('g15.irr.ve', 'Manolo lo ve a las doce.');
yes('g15.irr.sal', 'Martina, sal de la cocina, por favor.'); no('g15.irr.sal', 'Pon un poco de sal en la sartén.');
yes('f10.mePone', '¿Me pone una docena de huevos, por favor?'); no('f10.mePone', 'Me pone nervioso.');
yes('f10.algoMas', '¿Algo más? – No, nada más, gracias.'); no('f10.algoMas', 'Quiero algo más grande.');
yes('f10.todo', '¿Cuánto es todo?'); yes('f10.tarjeta', '¿Puedo pagar con tarjeta?');
yes('f11.mesa', 'Una mesa para cuatro, por favor.'); yes('f11.carta', '¿Me traes la carta, por favor?'); yes('f11.ensalada', '¿Qué lleva la ensalada de la casa?');
yes('f11.primero', 'De primero, sopa; de segundo, pollo con patatas; y de postre, fruta.'); yes('f11.beber', 'Para beber, agua, por favor.');
yes('f11.recomiendas', '¿Qué me recomiendas?'); yes('f11.pones', '¿Me pones un café con leche y un pincho de tortilla?'); yes('f11.cuenta', '¿Me traes la cuenta, por favor?');
yes('f11.servicios', 'Perdona, ¿dónde están los servicios?'); yes('f11.bueno', 'Todo muy bueno, gracias.');
yes('f12.finde', '¿Qué vas a hacer este fin de semana?'); yes('f12.quedar', 'Voy a quedar con unos amigos.'); yes('f12.pienso', 'El año que viene pienso viajar a España.');
yes('f12.tiempo', '¿Qué tiempo hace hoy? – Hace sol y mucho calor.'); yes('f12.llover', 'Mañana va a llover.');
yes('f12.masQue', 'Madrid es más grande que Gaza, pero Gaza está más cerca del mar.'); yes('f12.tanComo', 'Mi hermano es tan alto como yo.');
yes('f13.provecho', '¡Buen provecho!'); yes('f13.igualmente', '¡Igualmente!');

// ---- a few near misses for units 1–3
no('g1.comer.1', 'Es como una casa.', 'Soy tan alto como tú.'); no('g8.aMiNo', 'A mí no me gusta.'); no('g4.poco', 'Hablo un poco de español.');

let fails = 0, checked = 0;
for (const p of POINTS) if (p.unit >= 4 && !YES[p.id]) { fails++; console.log(`✗ ${p.id}: no example`); }
for (const [id, list] of Object.entries(YES)) {
  const p = byId[id]; if (!p) { fails++; console.log(`✗ unknown id ${id}`); continue; }
  for (const s of list) { checked++; if (!hits(p, s)) { fails++; console.log(`✗ ${id} should match: ${s}`); } }
}
for (const [id, list] of Object.entries(NO)) {
  const p = byId[id]; if (!p) { fails++; console.log(`✗ unknown id ${id}`); continue; }
  for (const s of list) { checked++; if (hits(p, s)) { fails++; console.log(`✗ ${id} should NOT match: ${s}`); } }
}
console.log(`${checked} examples checked, ${fails} failure${fails === 1 ? '' : 's'}`);
process.exitCode = fails ? 1 : 0;

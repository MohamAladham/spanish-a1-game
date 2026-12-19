// Checklist of every grammar row of ../../04_Gramatica_A1.md (sections 1–21) and every sentence of ../../05_Frases_utiles.md.
// Each entry: { id, unit, sec, desc, re: [RegExp, ...] }. A line counts for an entry when ANY of its regexes matches the
// line (lower-cased, «» removed). Used by tools/grammar_coverage.js.
// Unit = the unit in the section's Contents label; where a section spans units, the row's page decides
// (U1 ≤p.21, U2 ≤35, U3 ≤52, U4 ≤66, U5 ≤76, U6 ≤91, U7 ≤104, U8 ≤116). Phrases: the unit of their section.
// Phrases are matched by their frame (the structure, not the exact words), so "change one word" versions count.
// Forms that double as nouns/adjectives (tienda, frío, sueño, cuenta…) or as indicatives (habla, no habláis) only count in an
// unambiguous context. tools/grammar_points.test.js checks every unit 4–8 entry against book examples and near misses:
// run it after any change here.
const L = String.raw`\p{L}`;
const W = s => `(?<!${L})(?:${s})(?!${L})`;                // whole words
const rx = s => new RegExp(s, 'u');
const INF = String.raw`${L}+(?:ar|er|ir|ír)(?:me|te|se|lo|la|los|las|le|les|nos|os)?(?!${L})`;   // an infinitive
const GER = String.raw`${L}+(?:ando|iendo|yendo)(?:me|te|se|lo|la|nos|os)?(?!${L})`;          // a gerund
const HOUR = String.raw`(?:la una|las (?:dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|\d{1,2}))`;
const NUM = 'dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|cuarenta|cincuenta|cien|\\d+';
const PERS = ['yo', 'tú', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos / ellas / ustedes'];
const PRON = ['me', 'te', 'le', 'nos', 'os', 'les'];
const PRONP = ['a mí', 'a ti', 'a él / ella / usted', 'a nosotros/as', 'a vosotros/as', 'a ellos / ellas / ustedes'];

const out = [];
const P = (id, unit, sec, desc, ...re) => out.push({ id, unit, sec, desc, re: re.map(r => (r instanceof RegExp ? r : rx(W(r)))) });
// one entry per person of a verb table; forms[i] is a regex source (whole words added unless it is a RegExp)
const verb = (id, unit, sec, name, forms, labels = forms) => forms.forEach((f, i) => P(`${id}.${i + 1}`, unit, sec, `${name}: ${PERS[i]} · ${labels[i]}`, f));

// ---------- 1. Pronouns and the present tense (U1) ----------
verb('g1.hablar', 1, 1, 'hablar', ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']);
verb('g1.comer', 1, 1, 'comer', [
  rx(`${W('yo|no|también|siempre|nunca|normalmente|ahora|hoy|luego|después|veces|casi')} como${'(?!' + L + ')'}|(?<!(?:tan|así|igual|tanto) )${W('como')} (?:en casa|en un|en una|en el|en la|con|pan|fruta|carne|pescado|verdura|tortilla|paella|patatas|arroz|mucho|poco|bien|tarde|pronto|algo|a las|fuera|demasiado|sano|aquí|allí|un bocadillo|una manzana)${'(?!' + L + ')'}`),
  'comes', 'come', 'comemos', 'coméis', 'comen'], ['como', 'comes', 'come', 'comemos', 'coméis', 'comen']);
verb('g1.vivir', 1, 1, 'vivir', ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven']);
P('g1.usted', 1, 1, 'usted + él/ella verb form (¿Dónde vive usted?)', rx(`${W(L + '+')} usted${'(?!' + L + ')'}|${W('usted')} ${L}+`));
P('g1.vosotros', 1, 1, 'vosotros/as = you all (informal, Spain)', 'vosotros|vosotras');
P('g1.ustedes', 1, 1, 'ustedes = you all (formal) + ellos form', 'ustedes');
P('g1.drop', 1, 1, 'pronoun dropped: Vivo en… / Soy… / Tengo…', rx(`(?:^|[.!?¿¡—–-]\\s*)(?:vivo|soy|tengo|hablo|trabajo|estudio|me llamo)${'(?!' + L + ')'}`));

// ---------- 2. ser · estar · tener · ir · hay (U1–U2) ----------
verb('g2.ser', 1, 2, 'ser', ['soy', 'eres', 'es', 'somos', 'sois', 'son']);
verb('g2.estar', 1, 2, 'estar', ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están']);
verb('g2.tener', 1, 2, 'tener', ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen']);
verb('g2.ir', 2, 2, 'ir', ['voy', 'vas', 'va', 'vamos', 'vais', 'van']);
P('g2.hay', 2, 2, 'hay (there is / there are)', 'hay');
P('g2.use.ser', 1, 2, 'ser: name, origin, nationality, job (Soy de… / Es profesora)', rx(`${W('soy|eres|es|somos|sois|son')} (?:de ${L}+|(?:un |una )?${L}+(?:ero|era|ista|or|ora|ano|ana|ino|ina|és|esa|ol|ola|ico|ica|ente|ante))${'(?!' + L + ')'}`));
P('g2.use.estarLoc', 2, 2, 'estar: where a specific thing/person is (El baño está al final…)', rx(`${W('estoy|estás|está|estamos|estáis|están')} (?:en|aquí|allí|ahí|al lado|cerca|lejos|encima|debajo|delante|detrás|a la izquierda|a la derecha|entre|enfrente|al final|en el centro)${'(?!' + L + ')'}`));
P('g2.use.estarState', 1, 2, 'estar: how you are / temporary state (Estoy cansado, Estoy bien)', rx(`${W('estoy|estás|está|estamos|estáis|están')} (?:muy |un poco |bastante )?(?:bien|mal|regular|cansad[oa]s?|content[oa]s?|nervios[oa]s?|tranquil[oa]s?|enferm[oa]s?|resfriad[oa]s?|ocupad[oa]s?|libres?|preocupad[oa]s?|enfadad[oa]s?|triste|tristes|aburrid[oa]s?|perdid[oa]s?|list[oa]s?|solos?|solas?|abiert[oa]s?|cerrad[oa]s?|sucio|limpi[oa]s?)${'(?!' + L + ')'}`));
P('g2.use.tenerAge', 1, 2, 'tener: age, things you own (Tengo 31 años, Tengo un gato)', rx(`${W('tengo|tienes|tiene|tenemos|tenéis|tienen')} (?:[\\p{L}\\d ]{1,30} años|un|una|unos|unas|dos|tres|mucho|muchos|muchas)${'(?!' + L + ')'}`));
P('g2.use.tenerFeel', 2, 2, 'tener frío / calor / sed / hambre', rx(`${W('tengo|tienes|tiene|tenemos|tenéis|tienen')} (?:mucho |mucha )?(?:frío|calor|sed|hambre)${'(?!' + L + ')'}`));
P('g2.use.serTime', 1, 2, 'ser for the time (Son las tres)', rx(W('es la una|son las')));

// ---------- 3. Articles, gender and number (U2; adjectives U3; nationalities U1) ----------
for (const a of ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas']) P('g3.art.' + a, 2, 3, `article «${a}» + noun`, rx(`${W(a)} ${L}{2,}`));
P('g3.gender', 2, 3, 'nouns in -o masculine, -a feminine (el libro, la mesa)', rx(`${W('el|un')} ${L}+o${'(?!' + L + ')'}`), rx(`${W('la|una')} ${L}+a${'(?!' + L + ')'}`));
P('g3.exc.dia', 2, 3, 'exception: el día (masculine)', rx(W('el día|un día|del día|al día|los días|buen día|buenos días|todos los días|este día')));
P('g3.exc.mapa', 2, 3, 'exception: el mapa (masculine)', rx(W('el mapa|un mapa|del mapa|al mapa|los mapas|este mapa|mi mapa|tu mapa')));
P('g3.exc.mano', 2, 3, 'exception: la mano (feminine)', rx(W('la mano|una mano|las manos|mi mano|tu mano|su mano|esta mano|mis manos|tus manos|sus manos')));
P('g3.exc.moto', 2, 3, 'exception: la moto (feminine)', rx(W('la moto|una moto|las motos|mi moto|tu moto|su moto|en moto|esta moto')));
P('g3.exc.agua', 2, 3, 'exception: el agua (feminine, uses el)', rx(W('el agua|un agua|del agua|al agua|agua fría|agua caliente|agua fresca|mucha agua|poca agua|las aguas')));
P('g3.pl.s', 2, 3, 'plural: vowel + -s (mesas, libros)', rx(`${W('los|las|unos|unas|mis|tus|sus|dos|tres|muchos|muchas')} ${L}+[aeiouáéó]s${'(?!' + L + ')'}`));
P('g3.pl.es', 2, 3, 'plural: consonant + -es (ordenadores, lápices)', rx(`(?<!${L})${L}+(?:or|on|al|el|il|ol|ad|ul|ar)es(?!${L})`), rx(W('lápices|luces|peces|actrices|narices|voces|veces|paredes|redes')));
P('g3.adj.oa', 3, 3, 'adjectives -o/-a agree: alto, alta, altos, altas', rx(`${L}+ (?:alt|baj|guap|delgad|gord|rubi|moren|simpátic|antipátic|tímid|nuev|viej|bonit|fe|blanc|negr|amarill|roj|rosad|morad|pequeñ|tranquil|divertid|abiert|seri|list|cansad|content|car|barat|precios|rizad|lis|larg|cort|castañ|calv|habladr)(?:a|os|as)${'(?!' + L + ')'}`));
P('g3.adj.e', 3, 3, 'adjectives in -e: verde / verdes (same for m/f)', rx(W('verdes|grandes|alegres|inteligentes|elegantes|interesantes|calientes|naranjas|independientes|tristes|amables|responsables|agradables|impacientes|pacientes')), rx(`${W('una|la|es|muy')} ${L}+ (?:verde|grande|alegre|inteligente|elegante|interesante|amable|responsable|independiente|paciente|impaciente)${'(?!' + L + ')'}`));
P('g3.adj.ista', 3, 3, 'adjectives in -ista: optimista / optimistas (same for m/f)', rx(W('optimistas?|pesimistas?|realistas?|egoístas?|deportistas?|idealistas?')));
P('g3.adj.cons', 3, 3, 'adjectives ending in a consonant: azul/azules, joven/jóvenes, gris/grises', rx(W('azules|jóvenes|grises|marrones|fáciles|difíciles|normales|especiales|mayores|mejores|peores|felices|azul|gris|marrón|joven|feliz|fácil|difícil|normal|especial|genial')));
P('g3.adj.or', 3, 3, 'adjectives -or for people: trabajador, trabajadora, trabajadores', rx(W('trabajadora|trabajadoras|trabajadores|trabajador|habladora|habladoras|habladores|hablador|soñadora|soñador|encantadora|encantador')));
P('g3.nat.oa', 1, 3, 'nationality -o → -a (italiano → italiana)', rx(W('italiana|colombiana|argentina|brasileña|china|ucraniana|mexicana|peruana|venezolana|cubana|rusa|siria|palestina|egipcia|americana|chilena|italianas|italianos|colombianos|colombianas')));
P('g3.nat.cons', 1, 3, 'nationality consonant → +a (español → española, francés → francesa)', rx(W('española|francesa|portuguesa|alemana|inglesa|japonesa|holandesa|irlandesa|escocesa|españolas|españoles|franceses|alemanes|ingleses|japoneses|portugueses')));
P('g3.nat.same', 1, 3, 'nationality the same for m/f (marroquí, iraní, belga, canadiense)', rx(W('marroquí|marroquíes|iraní|iraníes|belga|belgas|canadiense|canadienses|estadounidense|estadounidenses|paquistaní|saudí')));

// ---------- 4. muy / mucho / poco / demasiado / cuánto (U2) ----------
P('g4.muy', 2, 4, 'muy + adjective/adverb (muy luminosa)', rx(`${W('muy')} ${L}+`));
P('g4.mucho', 2, 4, 'mucho/a/os/as + noun, agrees (muchas hermanas)', rx(`${W('mucho|mucha|muchos|muchas')} ${L}{3,}`));
P('g4.muchoV', 2, 4, 'verb + mucho, no change (Me gusta mucho)', rx(`${W('mucho')}(?=\\s*[.,!?…;:)]|\\s*$| más| menos)`));
P('g4.poco', 2, 4, 'poco/a/os/as + noun, agrees (poca agua)', rx(`(?<!un )${W('poco|poca|pocos|pocas')} ${L}{3,}`));
P('g4.demasiado', 2, 4, 'demasiado/a/os/as (Bebo demasiado café)', 'demasiado|demasiada|demasiados|demasiadas');
P('g4.cuantoU', 2, 4, '¿cuánto/a? + uncountable noun (¿Cuánta agua bebes?)', rx(`${W('cuánta')} ${L}+|${W('cuánto')} (?:dinero|tiempo|café|agua|trabajo|azúcar|pan|ruido|espacio)${'(?!' + L + ')'}`));
P('g4.cuantosC', 2, 4, '¿cuántos/as? + countable noun (¿Cuántos hermanos tienes?)', 'cuántos|cuántas');
P('g4.cuantoP', 2, 4, '¿cuánto? for a price (¿Cuánto cuesta?)', rx(W('cuánto (?:cuesta|cuestan|es|son|vale|valen)')));

// ---------- 5. hay vs está/n · position words · del / al (U2) ----------
P('g5.hayIndef', 2, 5, 'hay + un/una/unos/unas', rx(W('hay (?:un|una|unos|unas)')));
P('g5.hayNum', 2, 5, 'hay + number (Hay dos libros)', rx(W(`hay (?:${NUM})`)));
P('g5.hayMucho', 2, 5, 'hay + mucho/poco (Hay poca agua)', rx(W('hay (?:mucho|mucha|muchos|muchas|poco|poca|pocos|pocas|bastante|demasiad[oa]s?)')));
P('g5.hayBare', 2, 5, 'hay + noun without article (¿Hay ascensor?)', rx(`${W('hay')} (?!un|una|unos|unas|que|mucho|mucha|muchos|muchas|poco|poca|pocos|pocas|${NUM}|el|la|los|las|algo|alguien|nada|nadie|bastante|demasiad)${L}{3,}`));
P('g5.esta', 2, 5, 'está/n + el/la/los/las, a name, mi/tu + noun (La cama está al lado de…)', rx(`${W('el|la|los|las|mi|mis|tu|tus|su|sus|zeta')} (?:${L}+ )?${W('está|están')}`), rx(W('dónde (?:está|están) (?:el|la|los|las|mi|mis|tu|tus|zeta)')));
for (const [k, s] of [['encima', 'encima de|encima del'], ['debajo', 'debajo de|debajo del'], ['delante', 'delante de|delante del'], ['detras', 'detrás de|detrás del'],
  ['izq', 'a la izquierda'], ['der', 'a la derecha'], ['lado', 'al lado de|al lado del'], ['entre', 'entre'], ['enfrente', 'enfrente de|enfrente del'],
  ['cerca', 'cerca de|cerca del|cerca'], ['lejos', 'lejos de|lejos del|lejos'], ['centro', 'en el centro de|en el centro del|en el centro']])
  P('g5.pos.' + k, 2, 5, 'position: ' + s.split('|')[0], s);
P('g5.del', 2, 5, 'de + el = del (al lado del sofá)', 'del');
P('g5.al', 2, 5, 'a + el = al (Voy al médico)', 'al');

// ---------- 6. ir a / ir en · poder (U2) ----------
P('g6.irA', 2, 6, 'ir a + place (Voy a Barcelona)', rx(`${W('voy|vas|va|vamos|vais|van|ir')} (?:al${'(?!' + L + ')'}|a (?!${INF})${L}+)`));
P('g6.irEn', 2, 6, 'ir en + transport (Voy en tren)', rx(`${W('voy|vas|va|vamos|vais|van|ir|vengo|vienes|viene')}[^.?!]*${W('en (?:metro|autobús|bus|tren|coche|taxi|bici|bicicleta|moto|avión|barco|tranvía)')}`));
P('g6.irAEn', 2, 6, 'together: Voy a Barcelona en tren', rx(`${W('voy|vas|va|vamos|vais|van')} (?:al|a) [^.?!]*${W('en (?:metro|autobús|bus|tren|coche|taxi|bici|bicicleta|moto|avión|barco)')}`));
P('g6.pie', 2, 6, 'exception: a pie (on foot)', 'a pie');
P('g6.caballo', 2, 6, 'exception: a caballo (on horseback)', 'a caballo');
verb('g6.poder', 2, 6, 'poder', ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden']);
P('g6.permiso', 2, 6, 'asking permission: ¿Puedo + infinitive? (¿Puedo ir al baño?)', rx(`¿?${W('puedo')} ${INF}`));
P('g6.favor', 2, 6, 'asking a favour: ¿Puedes/Puede + infinitive…? (¿Puedes ayudarme?)', rx(`${W('puedes|puede|podéis|pueden')} ${INF}[^.!]*\\?`));

// ---------- 7. Describing people: ser / tener / llevar (U3) ----------
P('g7.ser', 3, 7, 'ser + adjective (Es alta y simpática)', rx(`${W('soy|eres|es|somos|sois|son')} (?:muy |bastante |un poco |tan |más )?(?:alt|baj|joven|jóvenes|mayor|mayores|guap|delgad|gord|rubi|moren|pelirroj|simpátic|antipátic|tímid|habladr|hablador|trabajador|tranquil|divertid|seri|abiert|optimist|pesimist|inteligente|amable|alegre|castañ)${L}*`));
P('g7.pelo', 3, 7, 'tener el pelo largo/corto/liso/rizado…', rx(W('(?:tengo|tienes|tiene|tenemos|tenéis|tienen) el pelo')));
P('g7.ojos', 3, 7, 'tener los ojos azules/marrones/verdes…', rx(W('(?:tengo|tienes|tiene|tenemos|tenéis|tienen) los ojos')));
P('g7.llevarFace', 3, 7, 'llevar barba / bigote / gafas', rx(W('(?:llevo|llevas|lleva|llevamos|lleváis|llevan|llevar) (?:barba|bigote|gafas|perilla)')));
P('g7.llevarClothes', 3, 7, 'llevar + clothes = is wearing (Hoy lleva una camiseta azul)', rx(`${W('llevo|llevas|lleva|llevamos|lleváis|llevan')} (?:un|una|unos|unas|el|la|los|las|mi|tu|su|ropa|vaqueros|pantalones|zapatos|zapatillas)${'(?!' + L + ')'}`));

// ---------- 8. gustar · encantar · doler (U3; doler U5) ----------
PRON.forEach((p, i) => P(`g8.gustar.${i + 1}`, 3, 8, `gustar: (${PRONP[i]}) ${p} gusta / gustan`, rx(W(`${p} gusta|${p} gustan`))));
PRON.forEach((p, i) => P(`g8.encantar.${i + 1}`, 3, 8, `encantar: (${PRONP[i]}) ${p} encanta / encantan`, rx(W(`${p} encanta|${p} encantan`))));
PRON.forEach((p, i) => P(`g8.doler.${i + 1}`, 5, 8, `doler: (${PRONP[i]}) ${p} duele / duelen`, rx(W(`${p} duele|${p} duelen`))));
P('g8.gustaInf', 3, 8, 'gusta + singular noun or infinitive (Me gusta el cine / pasear)', rx(`${W('gusta|encanta')} (?:el|la|mi|tu|su|${INF})`));
P('g8.gustanPl', 3, 8, 'gustan + plural noun (Me gustan los bares tranquilos)', rx(`${W('gustan|encantan')} (?:los|las|mis|tus|sus|mucho los|mucho las)${'(?!' + L + ')'}`));
P('g8.aName', 3, 8, 'with a name: A Pedro le gusta…', rx(`${W('a')} (?!mí|ti|él|ella|usted|nosotr|vosotr|ellos|ellas|ustedes)${L}+ ${W('le gusta|le gustan|le encanta|le encantan|les gusta|les gustan|les encanta|les encantan')}`), rx(W('a mi (?:padre|madre|hermano|hermana|abuelo|abuela|amigo|amiga|hijo|hija|novio|novia|primo|prima|tío|tía) le')));
P('g8.scale.encanta', 3, 8, 'how much: me encanta/n', rx(W('(?:me|te|le|nos|os|les) encantan?')));
P('g8.scale.mucho', 3, 8, 'how much: me gusta/n mucho', rx(`(?<!no )${W('(?:me|te|le|nos|os|les) gustan? mucho')}`));
P('g8.scale.gusta', 3, 8, 'how much: me gusta/n', rx(`(?<!no )${W('(?:me|te|le|nos|os|les) gustan?')}`));
P('g8.scale.noMucho', 3, 8, 'how much: no me gusta/n mucho', rx(W('no (?:me|te|le|nos|os|les) gustan? mucho')));
P('g8.scale.no', 3, 8, 'how much: no me gusta/n', rx(W('no (?:me|te|le|nos|os|les) gustan?')));
P('g8.scale.nada', 3, 8, 'how much: no me gusta/n nada', rx(W('no (?:me|te|le|nos|os|les) gustan? nada')));
P('g8.tambien', 3, 8, 'agree with a positive: A mí también', rx(W('a (?:mí|ti|él|ella|nosotros|nosotras) también')));
P('g8.aMiNo', 3, 8, 'disagree with a positive: A mí no', rx(`${W('a (?:mí|ti|él|ella|nosotros|nosotras) no')}(?=\\s*[.,!?…]|\\s*$)`));
P('g8.tampoco', 3, 8, 'agree with a negative: A mí tampoco', rx(W('a (?:mí|ti|él|ella|nosotros|nosotras) tampoco')));
P('g8.aMiSi', 3, 8, 'disagree with a negative: A mí sí', rx(`${W('a (?:mí|ti|él|ella|nosotros|nosotras) sí')}(?=\\s*[.,!?…]|\\s*$)`));

// ---------- 9. querer / preferir + infinitive (U3) ----------
verb('g9.querer', 3, 9, 'querer', ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren']);
verb('g9.preferir', 3, 9, 'preferir', ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren']);
P('g9.inf', 3, 9, 'querer / preferir + infinitive (Quiero ir al cine)', rx(`${W('quiero|quieres|quiere|queremos|queréis|quieren|prefiero|prefieres|prefiere|preferimos|preferís|prefieren')} ${INF}`));

// ---------- 10. Irregular present (U4) ----------
// Forms that are also common nouns or adjectives (tienda, frío, sueño, cuenta, vuelo, recuerdo…) only count in a verb context.
const NB = `(?!${L})`;                                        // word end
const DET = '(?:el|la|los|las|un|una|unos|unas|mi|tu|su|mis|tus|sus|de|del|esta|este|mucho|mucha|tengo|tienes|tiene|hay)';
const notAfterDet = f => rx(`(?<!${W(DET)} )${W(f)}`);
verb('g10.pedir', 4, 10, 'pedir (e→i)', ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden']);
verb('g10.jugar', 4, 10, 'jugar (u→ue)', [rx(`${W('juego')} (?:al|a la|a los|con|en|mucho|bien|poco|todos|todas)${NB}`), 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'], ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan']);
// one entry per verb of each list; each regex lists that verb's changed forms (yo, tú, él, ellos) with verb-only contexts where needed
const CHANGE = {
  ue: {
    dormir: W('duermo|duermes|duerme|duermen'), volver: W('vuelvo|vuelves|vuelve|vuelven'), encontrar: W('encuentro|encuentras|encuentra|encuentran'),
    recordar: `${W('recuerdas|recuerda|recuerdan')}|${W('recuerdo')} (?:que|el|la|los|las|bien|tu|su|a)${NB}`,
    contar: `${W('(?:me|te|le|nos|os|les) (?:cuento|cuentas|cuenta|cuentan)')}|${W('(?:cuento|cuentas|cuenta|cuentan) (?:hasta|los|las|el dinero|una historia|un cuento)')}`,
    costar: W('cuesta|cuestan'),
    probar: `${W('pruebo|prueban')}|${W('(?:me|te|se|lo|la|los|las) (?:pruebo|pruebas|prueba|prueban)')}`,
    soñar: `${W('sueño con|sueñas|sueña|sueñan')}`,
    volar: `${W('vuelas|vuelan')}|${W('vuelo|vuela')} (?:a|hasta|en|mucho|por)${NB}`,
    almorzar: `${W('almuerzas|almuerza|almuerzan')}|${W('almuerzo')} (?:a las|en|con|con mis|un|una|pan|fruta)${NB}`,
    morir: W('muero|mueres|muere|mueren'),
  },
  ie: {
    entender: W('entiendo|entiendes|entiende|entienden'), cerrar: W('cierro|cierras|cierra|cierran'), empezar: W('empiezo|empiezas|empieza|empiezan'),
    comenzar: W('comienzas|comienza|comienzan'), pensar: W('pienso|piensas|piensa|piensan'), encender: W('enciendo|enciendes|enciende|encienden'),
    perder: W('pierdo|pierdes|pierde|pierden'), fregar: W('friego|friegas|friega|friegan'), tender: W('tiendo|tiendes|tiende|tienden'),
    regar: W('riegas|riega|riegan|riego las|riego los|riego el|riego la'), recomendar: W('recomiendo|recomiendas|recomienda|recomiendan'),
    mentir: W('miento|mientes|miente|mienten'), merendar: `${W('meriendo|meriendas|meriendan')}|(?<!${W('la|una|mi|tu|su|de')} )${W('merienda')}`,
  },
  i: {
    repetir: W('repito|repites|repite|repiten'), servir: W('sirvo|sirves|sirve|sirven'), seguir: W('sigo|sigues|sigue|siguen'),
    elegir: W('elijo|eliges|elige|eligen'), reír: W('(?:me|te|se|nos|os) (?:río|ríes|ríe|ríen|reímos|reís)|ríe|ríen'),
    corregir: W('corrijo|corriges|corrige|corrigen'), freír: `${W('fríes|fríe|fríen')}|${W('frío')} (?:patatas|huevos|pescado|carne|cebolla|el|la|los|las|un|una)${NB}`,
  },
};
const CH_LABEL = { ue: 'o → ue', ie: 'e → ie', i: 'e → i' };
for (const [ch, vs] of Object.entries(CHANGE)) for (const [v, src] of Object.entries(vs)) P(`g10.${ch}.${v}`, 4, 10, `${CH_LABEL[ch]}: ${v}`, rx(src));
for (const [v, yo] of [['hacer', 'hago'], ['poner', 'pongo'], ['salir', 'salgo'], ['traer', 'traigo'], ['caer', 'caigo'], ['oír', 'oigo'], ['ver', 'veo'],
  ['conocer', 'conozco'], ['conducir', 'conduzco'], ['traducir', 'traduzco'], ['parecer', 'parezco'], ['saber', 'sé'], ['dar', 'doy']])
  P(`g10.yo.${v}`, 4, 10, `irregular yo: ${v} → ${yo}`, v === 'saber' ? rx(W(`no sé|lo sé|ya sé|sé (?:que|hablar|cocinar|nadar|${INF})`)) : yo);
verb('g10.venir', 4, 10, 'venir', ['vengo', 'vienes', rx(`(?<!${W('que')} )${W('viene')}`), 'venimos', 'venís', 'vienen'], ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen']);
verb('g10.decir', 4, 10, 'decir', ['digo', 'dices', rx(`(?<!${W('se')} )${W('dice')}`), 'decimos', 'decís', 'dicen'], ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen']);

// ---------- 11. Reflexive verbs (U4) ----------
verb('g11.ducharse', 4, 11, 'ducharse', ['me ducho', 'te duchas', 'se ducha', 'nos duchamos', 'os ducháis', 'se duchan']);
verb('g11.ponerse', 4, 11, 'ponerse', ['me pongo', 'te pones', 'se pone', 'nos ponemos', 'os ponéis', 'se ponen']);
verb('g11.vestirse', 4, 11, 'vestirse', ['me visto', 'te vistes', 'se viste', 'nos vestimos', 'os vestís', 'se visten']);
for (const [v, forms] of [['levantarse', 'levanto|levantas|levanta|levantamos|levantáis|levantan'], ['acostarse', 'acuesto|acuestas|acuesta|acostamos|acostáis|acuestan'],
  ['lavarse', 'lavo|lavas|lava|lavamos|laváis|lavan'], ['peinarse', 'peino|peinas|peina|peinamos|peináis|peinan'], ['afeitarse', 'afeito|afeitas|afeita|afeitamos|afeitáis|afeitan'],
  ['bañarse', 'baño|bañas|baña|bañamos|bañáis|bañan'], ['llamarse', 'llamo|llamas|llama|llamamos|llamáis|llaman'], ['dedicarse', 'dedico|dedicas|dedica|dedicamos|dedicáis|dedican']]) {
  const stem = v.slice(0, -4);
  P(`g11.${v}`, v === 'llamarse' ? 1 : 4, 11, 'reflexive: ' + v, rx(W(`(?:me|te|se|nos|os) (?:${forms})|${stem}r(?:me|te|se|nos|os)`)));
}

// ---------- 12. Frequency · antes de / después de · mientras · durante · soler (U4) ----------
for (const [k, s] of [['siempre', 'siempre|todos los días|todas las mañanas|todas las noches'], ['casiSiempre', 'casi siempre'], ['normalmente', 'normalmente'], ['aMenudo', 'a menudo'],
  ['aVeces', 'a veces'], ['casiNunca', 'casi nunca'], ['nunca', 'nunca'], ['vez', `(?:una|dos|tres|${NUM}) (?:vez|veces) (?:al|a la) (?:día|semana|mes|año)`],
  ['finde', 'los fines de semana|el fin de semana']])
  P('g12.freq.' + k, 4, 12, 'frequency: ' + s.split('|')[0], s);
P('g12.freq.losDia', 4, 12, 'frequency: los lunes / los sábados… (every Monday…)', rx(`(?<!${W('de|encantan|gustan|odio|prefiero')} )${W('los (?:lunes|martes|miércoles|jueves|viernes|sábados|domingos)')}`));
P('g12.nuncaAntes', 4, 12, 'nunca before the verb (Nunca fumo)', rx(`${W('nunca')} (?:me |te |se |nos |os )?${L}{2,}(?:o|as|a|amos|áis|an|es|e|emos|éis|en|imos|ís)${NB}`));
P('g12.noNunca', 4, 12, 'no + verb + nunca (No fumo nunca)', rx(`${W('no')} (?:me |te |se |lo |la )?${L}{2,}(?:o|as|a|amos|áis|an|es|e|emos|éis|en|imos|ís) (?:[^.?!]* )?${W('nunca')}`));
P('g12.antes', 4, 12, 'antes de + infinitive', rx(`${W('antes de')} ${INF}`));
P('g12.despues', 4, 12, 'después de + infinitive', rx(`${W('después de')} ${INF}`));
P('g12.mientras', 4, 12, 'mientras + verb', rx(`${W('mientras')} (?:me |te |se )?${L}{2,}(?:o|as|a|amos|áis|an|es|e|emos|éis|en|imos|ís)${NB}`));
P('g12.durante', 4, 12, 'durante + noun', rx(`${W('durante')} ${W('el|la|los|las|un|una|dos|tres|cinco|diez|todo|toda|' + L + '+')}`));
verb('g12.soler', 4, 12, 'soler + infinitive', ['suelo', 'sueles', 'suele', 'solemos', 'soléis', 'suelen'].map(f => rx(`${W(f)} ${INF}|${W('(?:me|te|se|nos|os) ' + f)} ${INF}`)), ['suelo', 'sueles', 'suele', 'solemos', 'soléis', 'suelen'].map(f => f + ' + inf.'));

// ---------- 13. Symptoms · tener que / hay que (U5) ----------
for (const a of ['cansad', 'resfriad', 'enferm', 'maread']) P('g13.estar.' + a, 5, 13, `estar + ${a}o/a`, rx(W(`(?:estoy|estás|está|estamos|estáis|están) (?:muy |un poco |bastante )?${a}(?:o|a|os|as)`)));
P('g13.estar.mal', 5, 13, 'estar mal', rx(W('(?:estoy|estás|está|estamos|estáis|están) (?:muy |un poco )?mal')));
for (const n of ['fiebre', 'tos', 'gripe', 'náuseas', 'frío', 'calor', 'sueño', 'dolor de']) P('g13.tener.' + n.split(' ')[0], 5, 13, 'tener + ' + n, rx(W(`(?:tengo|tienes|tiene|tenemos|tenéis|tienen) (?:mucho |mucha |un poco de |un poco |un )?${n}`)));
P('g13.tenerQue', 5, 13, 'tener que + infinitive (Tienes que descansar)', rx(`${W('tengo|tienes|tiene|tenemos|tenéis|tienen|tener') + ' que'} ${INF}`));
P('g13.hayQue', 5, 13, 'hay que + infinitive (Hay que beber agua)', rx(`${W('hay que')} ${INF}`));

// ---------- 14. estar + gerund (U6) ----------
const ESTAR = 'estoy|estás|está|estamos|estáis|están';
verb('g14.estar', 6, 14, 'estar + gerund', ESTAR.split('|').map(f => rx(`${W(f)} ${GER}`)), ESTAR.split('|').map(f => f + ' + gerund'));
P('g14.ando', 6, 14, 'gerund -ar → -ando', rx(`${W(ESTAR)} (?!cuando${NB})${L}+ando(?:me|te|se|lo|la|nos|os)?${NB}`));
P('g14.iendo', 6, 14, 'gerund -er/-ir → -iendo', rx(`${W(ESTAR)} ${L}+iendo(?:me|te|se|lo|la|nos|os)?${NB}`));
for (const g of ['pidiendo', 'diciendo', 'sirviendo', 'siguiendo', 'mintiendo', 'vistiendo', 'viniendo', 'durmiendo', 'muriendo', 'leyendo', 'oyendo', 'yendo', 'cayendo', 'construyendo', 'riendo', 'friendo'])
  P('g14.irr.' + g, 6, 14, 'irregular gerund: ' + g, g + '(?:me|te|se|lo|la)?');
P('g14.reflex', 6, 14, 'reflexive: Me estoy duchando = Estoy duchándome', rx(W(`(?:me|te|se|nos|os) (?:${ESTAR}) ${GER}`)), rx(`${W(ESTAR)} ${L}+(?:ándo|iéndo)(?:me|te|se|nos|os)${NB}`));

// ---------- 15. Imperative (U6) ----------
// Affirmative tú forms look like él/ella indicative (habla, come): they count only as a command: after ¡, before «, por favor»,
// or opening a sentence followed by «:» or «,». Negative and vosotros forms come from explicit verb lists, so indicatives
// (no habláis, no me gustan) don't count.
const T_AR = 'habl|escuch|mir|esper|pas|tom|llam|perdon|descans|gir|cruz|compr|busc|cant|bail|jug|dej|llev|camin|estudi|trabaj|cocin|entr|toc|ayud|pregunt|contest|lav|olvid|preocup|levant|sent|duch|acost|toc|grit|fum|enfad';
const T_ER = 'com|beb|le|corr|escrib|abr|sub|viv|aprend|respond|cog|coj|ten|pon|hac|sal|ven|dec|tra|vend|perd|vuelv|pid|sig|repit|dorm|elij|sirv';
const TU_AFF = 'habla|come|escribe|mira|escucha|espera|pasa|toma|coge|bebe|abre|cierra|piensa|gira|sigue|cruza|lee|repite|corre|salta|busca|compra|llama|perdona|descansa|vuelve|prueba|deja|lleva|trae|ayuda|canta|baila|camina|entra|sube|baja|pregunta|contesta|lava|dime|dame|toma|tira|echa|apaga';
P('g15.tu', 6, 15, 'imperative tú: habla / come / escribe', rx(`¡(?:${TU_AFF})(?:me|te|lo|la|los|las|nos)?${NB}`), rx(`(?:^|[.!?]\\s+)(?:${TU_AFF})(?=\\s*[:,])`), rx(`${W(TU_AFF)},? por favor`), rx(`(?:^|[.!?¡]\\s*)(?:${TU_AFF})(?:me|te|lo|la)?\\s[^.?!]*por favor`));
P('g15.tuNo', 6, 15, 'imperative tú negative: no hables / no comas / no escribas', rx(W(`no (?:te |me |lo |la |los |las |nos )?(?:(?:${T_AR})es|(?:${T_ER})as|toques|cruces|busques|juegues|pagues|llegues|vayas|seas|des|estés|oigas|hagas|digas|pongas|salgas|tengas|vengas|traigas|sientes|acuestes|muevas|pierdas|cierres|duermas|pidas|sigas)`)));
P('g15.usted', 6, 15, 'imperative usted: hable / coma / escriba', rx(W('(?:no )?(?:hable|coma|escriba|mire|escuche|espere|pase|tome|coja|beba|abra|cierre|gire|siga|cruce|lea|repita|corra|llame|perdone|descanse|vuelva|pruebe|deje|diga|haga|ponga|salga|tenga|vaya|siéntese|oiga|dígame|pague|suba|baje|entre|lleve|traiga|piense|duerma)')));
P('g15.vos', 6, 15, 'imperative vosotros: hablad / comed / escribid', rx(W(`(?:${T_AR})ad|(?:com|beb|le|corr|cog|ten|pon|hac|vend|perd|vuelv|aprend|respond|tra)ed|(?:escrib|abr|sub|viv|ven|sal|dec|ped|segu|repet|dorm|eleg|serv)id|id|sentaos|levantaos|callaos`)));
P('g15.vosNo', 6, 15, 'imperative vosotros negative: no habléis / no comáis', rx(W(`no (?:os |me |lo |la |los |las |nos )?(?:(?:${T_AR})éis|(?:${T_ER})áis|toquéis|crucéis|busquéis|juguéis|paguéis|vayáis|seáis|deis|estéis|oigáis|hagáis|digáis|pongáis|salgáis|tengáis|vengáis|traigáis)`)));
P('g15.ustedes', 6, 15, 'imperative ustedes: hablen / coman / escriban', rx(W('(?:no )?(?:hablen|coman|escriban|miren|escuchen|esperen|pasen|tomen|cojan|beban|abran|cierren|giren|sigan|lean|repitan|corran|llamen|vengan|digan|hagan|pongan|salgan|tengan|vayan|siéntense|suban|bajen|entren)')));
P('g15.change', 6, 15, 'vowel-change kept: piensa, piense, pensad, piensen', rx(`¡(?:piensa|cierra|vuelve|duerme|repite|sigue|pide)${NB}`), rx(W('piense|pensad|piensen|cierre|cerrad|cierren|vuelva|volved|vuelvan|duerma|dormid|duerman|repita|repetid|repitan|pida|pedid|pidan')));
for (const [a, n, ctx] of [['ve', 'vayas', '(?:a|al|a la|con)'], ['sal', 'salgas', '(?:de|del|a|al|ya|ahora)'], ['ten', 'tengas', '(?:cuidado|paciencia|esto|la|el)'], ['di', 'digas', '(?:la verdad|hola|que|algo)'],
  ['ven', 'vengas', '(?:aquí|conmigo|a|al|rápido|pronto|mañana)'], ['haz', 'hagas', '(?:la|el|los|las|un|una|tu|tus|esto|eso|deporte)'], ['pon', 'pongas', '(?:la|el|los|las|aquí|ahí|esto|tu)'], ['oye', 'oigas', ','], ['sé', 'seas', '(?:bueno|buena|amable|puntual)']])
  P('g15.irr.' + a, 6, 15, `irregular tú: ${a} → no ${n}`, rx(`¡${a}(?:me|te|lo|la|nos)?${NB}`), rx(`(?:^|[.!?¡]\\s*|[,:]\\s+)${a}(?:me|te|lo|la|nos)?(?:\\s+${ctx}${NB}|${ctx === ',' ? ',' : '(?=,)'})`), rx(W('no (?:te |me |lo |la )?' + n)));
P('g15.pronPos', 6, 15, 'pronoun on the end of a positive command (Siéntate, Córtalas)', rx(`(?<!${L})${L}*[áéíóú]${L}*(?:ate|ete|ite|ame|eme|ime|alo|elo|ala|ela|alos|elos|alas|elas)${NB}`));
P('g15.pronNeg', 6, 15, 'pronoun before a negative command (No te sientes)', rx(W(`no (?:te|me|lo|la|los|las|nos|os|se) (?:(?:${T_AR})(?:es|éis|en)|(?:${T_ER})(?:as|áis|an)|vayas|muevas|toques|pongas|hagas|digas|asustes|rías|vayáis|sientes|acuestes|sentéis|acostéis|preocupéis)`)));

// ---------- 16. Question words · impersonal se · traer / llevar (U7) ----------
// A question word counts inside a question (¿…?), not in an exclamation (¡Qué bien!).
const Qw = s => rx(`¿[^?¡!]*?${W(s)}[^?]*\\?`);
for (const [k, s] of [['que', 'qué'], ['cual', 'cuál|cuáles'], ['como', 'cómo'], ['donde', 'dónde'], ['cuando', 'cuándo'], ['quien', 'quién|quiénes'], ['cuanto', 'cuánto|cuánta|cuántos|cuántas'], ['aQueHora', 'a qué hora'], ['deDonde', 'de dónde']])
  P('g16.q.' + k, 7, 16, '¿' + s.split('|')[0] + '?', Qw(s));
P('g16.q.porque', 7, 16, '¿Por qué? → porque', Qw('por qué'), rx(W('porque')));
P('g16.queEs', 7, 16, '¿Qué es…? (definition) vs ¿Cuál es…? (one from a set)', rx(W('qué es (?:un|una|el|la)|cuál es (?:tu|su|el|la|mi)')));
P('g16.seSing', 7, 16, 'impersonal se + singular (Se alquila piso)', rx(W('se (?:alquila|vende|busca|necesita|habla|come|cena|puede|dice|escribe|prohíbe)')));
P('g16.sePl', 7, 16, 'impersonal se + plural (Se venden coches)', rx(W('se (?:alquilan|venden|buscan|necesitan|hablan|comen)')));
P('g16.traer', 7, 16, 'traer = bring (¿Me traes la carta?)', rx(W('traigo|traes|trae|traemos|traéis|traen|traer|tráeme|traed')));
P('g16.llevarTake', 7, 16, 'llevar = take away (Llevo las bolsas al…)', rx(`${W('llevo|llevas|lleva|llevamos|lleváis|llevan|llevar|lleva')} ${W('la|las|el|los|mi|mis|tu|tus|su|sus|una|un|unas|unos')} ${L}+ (?:${L}+ )?${W('al|a la|a casa|a mi casa|a tu casa|a los|a las')}`));
P('g16.llevarHas', 7, 16, 'llevar = contain (¿Qué lleva la ensalada?)', rx(W('qué lleva|qué llevan|lleva (?:tomate|queso|huevo|carne|pollo|jamón|cebolla|leche|azúcar|ajo|aceite|lechuga)')));

// ---------- 17. ir a + infinitive · pensar + infinitive · future time words (U8) ----------
verb('g17.irA', 8, 17, 'ir a + infinitive', ['voy', 'vas', 'va', 'vamos', 'vais', 'van'].map(f => rx(`${W(f + ' a')} ${INF}`)), ['voy', 'vas', 'va', 'vamos', 'vais', 'van'].map(f => f + ' a + inf.'));
verb('g17.pensar', 8, 17, 'pensar + infinitive (no a)', ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'].map(f => rx(`${W(f)} ${INF}`)), ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'].map(f => f + ' + inf.'));
for (const [k, s, d] of [['hoy', 'hoy', 'hoy'], ['estaTarde', 'esta tarde', 'esta tarde'], ['estaNoche', 'esta noche', 'esta noche'],
  ['manana', `(?<!${W('la|las|esta|una|cada|toda|de')} )${W('mañana')}`, 'mañana (tomorrow, not "la mañana")'], ['pasado', W('pasado mañana'), 'pasado mañana'],
  ['finde', W('el fin de semana|este fin de semana'), 'el fin de semana'], ['dentro', W(`dentro de (?:un|una|unos|unas|dos|tres|cuatro|cinco|diez|quince|\\d+) (?:minutos?|horas?|días?|semanas?|mes|meses|años?)`), 'dentro de tres días'],
  ['proximo', W('el próximo|la próxima'), 'el próximo / la próxima'], ['queViene', W('(?:mes|año|semana|sábado|domingo|lunes|martes|miércoles|jueves|viernes|verano|invierno) que viene'), 'el mes que viene'],
  ['navidad', W('en navidad'), 'en Navidad'], ['fecha', W('el \\d{1,2} de (?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)'), 'el 10 de agosto']])
  P('g17.time.' + k, 8, 17, 'future time: ' + d, rx(s === 'hoy' || s === 'esta tarde' || s === 'esta noche' ? W(s) : s));

// ---------- 18. Comparisons (U8) ----------
P('g18.mas', 8, 18, 'más + adjective/noun + que', rx(W(`más ${L}+ (?:${L}+ )?que`)));
P('g18.menos', 8, 18, 'menos + adjective/noun + que', rx(W(`menos ${L}+ (?:${L}+ )?que`)));
P('g18.tan', 8, 18, 'tan + adjective + como', rx(W(`tan ${L}+ como`)));
P('g18.igual', 8, 18, 'igual de + adjective + que', rx(W(`igual de ${L}+ que`)));
P('g18.tanto', 8, 18, 'tanto/a/os/as + noun + como', rx(W(`(?:tanta|tantos|tantas|tanto) ${L}+ como`)));
P('g18.tantoComo', 8, 18, 'verb + tanto como', rx(`${L}{2,}(?:o|as|a|amos|áis|an|es|e|emos|éis|en) ${W('tanto como')}`));
P('g18.mejor', 8, 18, 'mejor que / peor que', rx(W('mejor que|peor que|mejores que|peores que')));

// ---------- 19. Weather (U8) ----------
for (const [k, s, d] of [['calor', 'hace (?:mucho )?calor', 'hace calor'], ['frio', 'hace (?:mucho )?frío', 'hace frío'], ['viento', 'hace (?:mucho )?viento', 'hace viento'], ['sol', 'hace (?:mucho )?sol', 'hace sol'],
  ['nublado', '(?:está|estará) nublado', 'está nublado'], ['soleado', 'está soleado', 'está soleado'], ['despejado', 'está despejado', 'está despejado'], ['tormenta', 'hay tormenta', 'hay tormenta'],
  ['llueve', 'llueve|está lloviendo', 'llueve'], ['nieva', 'nieva|está nevando', 'nieva'], ['graniza', 'graniza', 'graniza'], ['muchoCalor', 'hace mucho (?:calor|frío|viento)', 'hace mucho calor'],
  ['queTiempo', 'qué tiempo (?:hace|va a hacer)', '¿qué tiempo hace?'], ['vaALlover', 'va a (?:llover|nevar|hacer (?:sol|calor|frío|viento|buen tiempo|mal tiempo))', 'va a llover']])
  P('g19.' + k, 8, 19, 'weather: ' + d, rx(W(s)));

// ---------- 20. Telling the time (U1) ----------
P('g20.queHora', 1, 20, '¿Qué hora es?', 'qué hora es');
P('g20.una', 1, 20, 'Es la una (singular)', 'es la una');
P('g20.son', 1, 20, 'Son las dos, las tres…', rx(W('son las (?:dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)')));
for (const m of ['y cinco', 'y diez', 'y cuarto', 'y veinte', 'y veinticinco', 'y media', 'menos veinticinco', 'menos veinte', 'menos cuarto', 'menos diez', 'menos cinco'])
  P('g20.' + m.replace(' ', '_'), 1, 20, 'time: ' + m, rx(`${W(HOUR)} ${W(m)}`));
P('g20.punto', 1, 20, 'en punto', 'en punto');
P('g20.manana', 1, 20, 'a las … de la mañana', rx(`${W(HOUR)}(?: y ${L}+| menos ${L}+)? ${W('de la mañana')}`));
P('g20.tarde', 1, 20, 'a las … de la tarde', rx(`${W(HOUR)}(?: y ${L}+| menos ${L}+)? ${W('de la tarde')}`));
P('g20.noche', 1, 20, 'a las … de la noche', rx(`${W(HOUR)}(?: y ${L}+| menos ${L}+)? ${W('de la noche')}`));
P('g20.aLas', 1, 20, 'at a time: a las siete / a la una', rx(W('a las (?:dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|\\d{1,2})|a la una')));
P('g20.deA', 1, 20, 'from… to…: de 9 a 15 / de nueve a tres', rx(W(`de (?:\\d{1,2}(?:[:.]\\d\\d)?|${NUM.replace('|\\d+', '')}|la una) a (?:\\d{1,2}(?:[:.]\\d\\d)?|${NUM.replace('|\\d+', '')}|la una)`)));
P('g20.desdeHasta', 1, 20, 'desde las… hasta las…', rx(W('desde (?:las|la) [^.?!]*hasta (?:las|la)')));

// ---------- 21. The alphabet (U1) ----------
P('g21.spell', 1, 21, 'spelling with letter names (eme, o, hache…)', rx(`(?:${W('a|be|ce|de|e|efe|ge|hache|i|jota|ka|ele|eme|ene|eñe|o|pe|cu|erre|ese|te|u|uve|uve doble|equis|i griega|zeta')}[,.]? ){3}`));
P('g21.bv', 1, 21, 'b (be) and v (uve) sound the same', rx(W('be|uve')));
P('g21.ene', 1, 21, 'the letter ñ (eñe): España, año', rx(`${L}*ñ${L}*`));
P('g21.k', 1, 21, 'ca, co, cu, que, qui = /k/ (casa, queso)', rx(`(?<!${L})${L}*(?:qu[ei]|c[aou])${L}*`));
P('g21.th', 1, 21, 'za, zo, zu, ce, ci = /θ/ (zapato, cine)', rx(`(?<!${L})${L}*(?:z[aouáóú]|c[eiéí])${L}*`));
P('g21.g', 1, 21, 'ga, go, gu, gue, gui = /g/ (gato, guerra)', rx(`(?<!${L})${L}*(?:gu[eiéí]|g[aouáóú])${L}*`));
P('g21.j', 1, 21, 'ja, jo, ju, je, ji, ge, gi = /x/ (jarabe, gente)', rx(`(?<!${L})${L}*(?:j[aeiouáéíóú]|g[eiéí])${L}*`));
P('g21.h', 1, 21, 'h is silent (hola, hay)', rx(`(?<!${L})h${L}+`));

// =====================================================================================================
// Useful phrases (05_Frases_utiles.md), matched by frame
// =====================================================================================================
const F = (id, unit, desc, ...re) => P('f' + id, unit, 'F', desc, ...re.map(r => (typeof r === 'string' ? rx(r) : r)));
// 1. Introducing yourself (U1)
F('1.llamo', 1, 'Hola, me llamo … ¿Y tú?', `${W('me llamo')} [^?!]*¿y tú\\?`);
F('1.apellido', 1, 'Me apellido + surname', W('me apellido|se apellida|te apellidas'));
F('1.soyDe', 1, 'Soy + nationality, de + city (Soy palestino, de Gaza)', `${W('soy|eres|es|somos|sois|son')} ${L}+, de ${L}+`);
F('1.edad', 1, 'Tengo 31 años', `${W('tengo|tienes|tiene')} [\\p{L}\\d ]{1,30} años`);
F('1.trabajo', 1, 'Soy ingeniero. Trabajo desde casa / en…', `${W('soy|es|eres')} [^.?!]+[.,] (?:y )?${W('trabajo|trabaja|trabajas')} (?:desde|en)`);
F('1.lenguas', 1, 'Hablo árabe, inglés y un poco de español', `${W('hablo|hablas|habla|hablamos|habláis|hablan')} [^.?!]*${W('un poco de')} ${L}+`);
F('1.familia', 1, 'Tengo pareja y dos hijos', W('(?:tengo|tienes|tiene) (?:pareja|novi[oa]|mujer|marido)|(?:tengo|tienes|tiene) (?:un|una|dos|tres|cuatro) hij[oa]s?'));
F('1.encantado', 1, 'Encantado / Encantada', W('encantad[oa]s?'));
F('1.q.llamas', 1, '¿Cómo te llamas?', W('cómo te llamas'));
F('1.q.eres', 1, '¿De dónde eres?', W('de dónde eres|de dónde sois'));
F('1.q.anos', 1, '¿Cuántos años tienes?', W('cuántos años (?:tienes|tenéis)'));
F('1.q.dedicas', 1, '¿A qué te dedicas?', W('a qué te dedicas|a qué os dedicáis'));
F('1.q.vives', 1, '¿Dónde vives?', W('dónde vives|dónde vivís'));
F('1.q.lenguas', 1, '¿Qué lenguas hablas?', W('qué (?:lenguas|idiomas) (?:hablas|habláis|habla)'));
F('1.q.correo', 1, '¿Tienes correo electrónico?', W('(?:tienes|tiene) (?:correo|correo electrónico|móvil|teléfono|email)'));
F('1.f.llama', 1, 'formal: ¿Cómo se llama (usted)?', W('cómo se llama'));
F('1.f.es', 1, 'formal: ¿De dónde es (usted)?', W('de dónde es'));
F('1.f.dedica', 1, 'formal: ¿A qué se dedica?', W('a qué se dedica|a qué se dedican'));
F('1.f.vive', 1, 'formal: ¿Dónde vive (usted)?', W('dónde vive'));
// 2. In class (U1)
F('2.entiendo', 1, 'No entiendo.', W('no entiendo|no entiende|no entendemos'));
F('2.repetir', 1, '¿Puedes repetir, por favor?', W('(?:puedes|puede|podéis|pueden) repetir'));
F('2.despacio', 1, '¿Puedes hablar más despacio, por favor?', W('(?:puedes|puede|podéis|pueden) hablar más despacio'));
F('2.dice', 1, '¿Cómo se dice «…» en español?', W('cómo se dice'));
F('2.significa', 1, '¿Qué significa «…»?', W('qué significa'));
F('2.escribe', 1, '¿Cómo se escribe?', W('cómo se escribe'));
F('2.beUve', 1, '¿Con be o con uve?', W(`con ${L}+ o con ${L}+`));
F('2.nose', 1, 'No sé.', W('no sé'));
// 3. Time and appointments (U1; opening hours and appointments U4)
F('3.hora', 1, '¿Qué hora es? – Son las cuatro y cuarto.', `${W('qué hora es')}[^.!]*${W('(?:son las|es la) ' + L + '+')}`, `${W('son las ' + L + '+ y cuarto')}`);
F('3.abre', 4, '¿A qué hora abre / cierra?', W('a qué hora (?:abre|cierra|abren|cierran)'));
F('3.deA', 4, 'La oficina abre de 9 a 15.', `${W('abre|abren|cierra|cierran|trabajo|trabaja|está abierto|está abierta')} ${W(`de (?:\\d{1,2}|${NUM.replace('|\\d+', '')}|la una) a`)}`);
F('3.cita', 4, 'Quiero pedir una cita, por favor.', W('pedir (?:una )?cita'));
F('3.puedeSer', 4, '¿Puede ser el martes por la mañana?', W('puede ser (?:el|mañana|hoy|a las|esta)'));
// 4. At home / looking for a flat (U2)
F('4.busco', 2, 'Busco un piso de dos habitaciones cerca del metro.', W('(?:busco|buscas|busca|buscamos|buscáis|buscan) (?:un|una) (?:piso|casa|habitación|estudio|apartamento)'));
F('4.alquiler', 2, '¿Cuánto es el alquiler?', W('cuánto (?:es|cuesta) el alquiler'));
F('4.gastos', 2, '¿Los gastos están incluidos?', W('gastos (?:están |son |no )?incluidos'));
F('4.ascensor', 2, '¿Hay ascensor?', W('hay ascensor'));
F('4.amueblado', 2, '¿El piso está amueblado?', W('(?:está|están|es) amueblad[oa]s?'));
F('4.noMuy', 2, 'Mi casa no es muy grande, pero es muy luminosa.', `${W('no es muy')} ${L}+, pero ${W('es muy')}`);
F('4.enHay', 2, 'En el salón hay un sofá, una mesa y una televisión.', `${W('en (?:el|la|mi|tu|su) ' + L + '+')}(?: ${L}+)? ${W('hay (?:un|una|unos|unas|dos|tres|mucho|muchos|muchas)')}`);
F('4.puedoAbrir', 2, '¿Puedo abrir la ventana?', `${W('puedo|podemos')} ${INF} (?:la|el|los|las)`);
F('4.calor', 2, 'Tengo calor.', W('(?:tengo|tienes|tiene|tenemos|tenéis|tienen) (?:mucho )?(?:calor|frío)'));
F('4.donde', 2, '¿Dónde está la farmacia?', W('dónde (?:está|están) (?:el|la|los|las)'));
F('4.alLado', 2, 'Está al lado del supermercado.', W('(?:está|están|estoy|estamos) (?:justo )?(?:al lado|enfrente|cerca|delante|detrás|encima|debajo|a la izquierda|a la derecha) (?:del|de la|de los|de las|de)'));
F('4.voyAl', 2, 'Voy al centro en autobús.', `${W('voy|vas|va|vamos|vais|van')} (?:al|a la|a) [^.?!]*${W('en (?:metro|autobús|bus|tren|coche|taxi|bici|bicicleta|moto)')}`);
// 5. Describing people (U3)
F('5.esYTiene', 3, 'Mi hijo es moreno y tiene los ojos negros.', `${W('es|soy|eres|son')} [^.?!]*${W('y tiene|y tengo|y tienes|y tienen')} ${W('el pelo|los ojos')}`);
F('5.yLleva', 3, 'Es alto, delgado y lleva gafas.', `${W('es|soy|eres|son')} [^.?!]*${W('y lleva|y llevo|y llevas|y llevan')}`);
F('5.unPoco', 3, 'Mi mejor amigo es muy simpático y un poco hablador.', `${W('muy')} ${L}+ y ${W('un poco')} ${L}+`, `${W('mi mejor amig[oa]')}`);
F('5.bastante', 3, 'Soy bastante tranquilo y muy trabajador.', `${W('bastante')} ${L}+ y ${W('muy')} ${L}+`);
F('5.llevo', 3, 'Hoy llevo unos vaqueros y una camiseta blanca.', `${W('llevo|llevas|lleva|llevamos|lleváis|llevan')} (?:un|una|unos|unas) ${L}+[^.?!]* y (?:un|una|unos|unas) ${L}+`);
// 6. Likes, wishes and opinions (U3)
F('6.gustaMucho', 3, 'Me gusta mucho leer y aprender idiomas.', `${W('(?:me|te|le|nos|os|les) gusta mucho')} ${INF}`);
F('6.encantanPero', 3, 'Me encantan los museos, pero no me gusta nada madrugar.', `${W('encanta|encantan')} [^.?!]*pero ${W('no (?:me|te|le|nos|os|les) gustan? nada')}`);
F('6.teGusta', 3, '¿Te gusta…? – Sí, me encanta.', W('sí, (?:me|nos) encanta|sí, me encantan'));
F('6.noMucho', 3, '¿Te gusta…? – No mucho.', `${W('no mucho')}(?=\\s*[.,!…]|\\s*$)`);
F('6.quieroPero', 3, 'Quiero ir al cine, pero prefiero ir el sábado.', `${W('quiero|quieres|quiere|queremos|queréis|quieren')} [^.?!]*${W('pero (?:yo )?(?:prefiero|prefieres|prefiere|preferimos|preferís|prefieren)')}`);
// 7. Daily routine (U4)
F('7.levanto', 4, 'Me levanto a las siete y media.', W('(?:me|te|se|nos|os) levant' + L + '* a las?'));
F('7.desayuno', 4, 'Normalmente desayuno té y pan con aceite.', W('(?:desayuno|desayunas|desayuna|desayunamos|desayunáis|desayunan) (?:té|café|pan|un|una|unas|unos|tostadas?|zumo|leche|cereales|fruta|churros|algo|poco|mucho|nada)'));
F('7.empiezo', 4, 'Empiezo a trabajar a las nueve y termino a las cinco.', `${W('empiezo|empiezas|empieza|empezamos|empezáis|empiezan')} a ${INF}`, `${W('empiezo|empiezas|empieza|empezamos|empezáis|empiezan')} [^.?!]*${W('termino|terminas|termina|terminamos|termináis|terminan')} a las?${NB}`);
F('7.despuesComer', 4, 'Después de comer, juego con mis hijos.', W('después de comer|después de cenar|después de trabajar|después de clase'));
F('7.diasSemana', 4, 'Estudio español cinco días a la semana.', W(`(?:${NUM}|un|una) (?:días|día|veces|vez) (?:a la|al|por) (?:semana|día|mes)`));
F('7.nuncaAntes', 4, 'Nunca me acuesto antes de las doce.', W('nunca (?:me|te|se|nos|os) (?:acuesto|acuestas|acuesta|acostamos|acostáis|acuestan|levanto|levantas|levanta|levantamos|levantáis|levantan) (?:antes|después) de las?'), W('(?:me|te|se) (?:acuesto|acuestas|acuesta|acuestan) [^.?!]*antes de las?'));
F('7.suelo', 4, 'Los fines de semana suelo hacer la compra.', `${W('suelo|sueles|suele|solemos|soléis|suelen')} ${INF}`);
// 8. Doctor and pharmacy (U5)
F('8.noEncuentro', 5, 'No me encuentro bien.', W('no (?:me|te|se) encuentr' + L + '* bien'));
F('8.cabezaFiebre', 5, 'Me duele la cabeza y tengo fiebre.', `${W('duele|duelen')} [^.?!]*${W('y tengo|y tiene|y tienes')}`);
F('8.piernas', 5, 'Me duelen las piernas.', W('duelen (?:los|las|mis|tus|sus)'));
F('8.resfriado', 5, 'Estoy resfriado y tengo tos.', W('(?:estoy|está|estás) resfriad[oa]'));
F('8.tripa', 5, 'A mi hijo le duele la tripa.', W('a mi ' + L + '+ le (?:duele|duelen)'));
F('8.algoPara', 5, '¿Tiene algo para la tos?', W('(?:tiene|tienes) algo para'));
F('8.cuandoTomar', 5, '¿Cuándo lo tengo que tomar? – Cada ocho horas.', W('cada (?:' + NUM + ') horas'), W('(?:lo|la) tengo que tomar'));
F('8.tarjeta', 5, 'Aquí tiene mi tarjeta sanitaria.', W('tarjeta sanitaria'));
F('8.descansar', 5, 'advice: Tienes que descansar.', W('tienes que descansar|tiene que descansar'));
F('8.medico', 5, 'advice: Tienes que ir al médico.', W('(?:tienes|tiene|tengo) que ir al médico'));
F('8.agua', 5, 'advice: Hay que beber mucha agua.', W('hay que beber'));
// 9. Emergencies (U5, U6)
F('9.ayuda', 5, '¡Ayuda! Llamen al 112.', `¡${W('ayuda|socorro')}!`, W('(?:llamen|llama|llame|llamad) al (?:112|uno, uno, dos)'));
F('9.pecho', 5, 'Mi amigo está muy mal. Le duele mucho el pecho.', W('(?:le|me|te|nos|les) duelen? mucho (?:el|la|los|las)'), W('(?:está|están|estoy) muy mal'));
F('9.ambulancia', 5, 'Necesito una ambulancia.', W('necesit' + L + '* una ambulancia'));
F('9.fuego', 6, 'Hay fuego en el edificio.', W('hay fuego'));
// 10. Market and shops (U6)
F('10.cuestan', 6, '¿Cuánto cuestan los tomates?', W('cuánto cuestan'));
F('10.vale', 6, '¿Cuánto vale la lechuga?', W('cuánto vale|cuánto valen'));
F('10.kilo', 6, 'Quiero un kilo de manzanas y medio kilo de uvas.', W('(?:un|medio|dos|tres) kilos? de'));
F('10.mePone', 6, '¿Me pone una docena de huevos, por favor?', W('me (?:pone|pones) (?:un|una|unos|unas|medio|dos|tres|cuatro|seis|un kilo|una docena)'), W('una docena de'));
F('10.algoMas', 6, '¿Algo más? – No, nada más, gracias.', `¿${W('algo más')}\\?`, W('nada más, gracias|no, nada más'));
F('10.todo', 6, '¿Cuánto es todo?', W('cuánto es todo'));
F('10.tarjeta', 6, '¿Puedo pagar con tarjeta?', W('pagar con tarjeta|pagar en efectivo'));
// 11. Bar / restaurant (U7)
F('11.mesa', 7, 'Una mesa para cuatro, por favor.', W('una mesa para'));
F('11.carta', 7, '¿Me traes la carta, por favor?', W('me traes la carta|me trae la carta'));
F('11.ensalada', 7, '¿Qué lleva la ensalada de la casa?', W('qué lleva'));
F('11.primero', 7, 'De primero…; de segundo…; y de postre…', W('de primero|de segundo|de postre'));
F('11.beber', 7, 'Para beber, agua, por favor.', W('para beber'));
F('11.recomiendas', 7, '¿Qué me recomiendas?', W('qué me recomiendas|qué me recomienda'));
F('11.pones', 7, '¿Me pones un café con leche y un pincho de tortilla?', W('me pones un|me pones una'));
F('11.cuenta', 7, '¿Me traes la cuenta, por favor?', W('la cuenta, por favor|me traes la cuenta|me trae la cuenta|la cuenta, cuando puedas'));
F('11.servicios', 7, 'Perdona, ¿dónde están los servicios?', W('dónde están los servicios|dónde está el baño'));
F('11.bueno', 7, 'Todo muy bueno, gracias.', W('todo muy bueno|todo muy rico'));
// 12. Plans, weather, comparisons (U8)
F('12.finde', 8, '¿Qué vas a hacer este fin de semana?', W('qué (?:vas|vais|va|van) a hacer'));
F('12.quedar', 8, 'Voy a quedar con unos amigos.', W('(?:voy|vas|va|vamos|vais|van) a quedar'));
F('12.pienso', 8, 'El año que viene pienso viajar a España.', `${W('pienso|piensas|piensa|pensamos|pensáis|piensan')} ${INF}`);
F('12.tiempo', 8, '¿Qué tiempo hace hoy? – Hace sol y mucho calor.', W('qué tiempo hace'), W('hace sol y'));
F('12.llover', 8, 'Mañana va a llover.', W('va a llover|va a nevar'));
F('12.masQue', 8, 'Madrid es más grande que Gaza, pero…', W(`(?:es|son|está|soy|eres) más ${L}+ que`));
F('12.tanComo', 8, 'Mi hermano es tan alto como yo.', W(`(?:es|son|soy|eres|somos) tan ${L}+ como`));
// 13. Small polite words (U1; ¡Buen provecho! and ¡Igualmente! at the table, U7)
for (const [k, s, u] of [['porFavor', 'por favor', 1], ['gracias', 'gracias|muchas gracias', 1], ['deNada', 'de nada', 1], ['perdona', 'perdona|perdone', 1], ['siento', 'lo siento', 1],
  ['vale', 'vale', 1], ['claro', 'claro', 1], ['hastaLuego', 'hasta luego', 1], ['provecho', 'buen provecho|que aproveche', 7], ['igualmente', 'igualmente', 7]])
  F('13.' + k, u, s.split('|')[0], W(s));

const ids = new Set();
for (const e of out) { if (ids.has(e.id)) throw new Error('duplicate id ' + e.id); ids.add(e.id); }
module.exports = out;

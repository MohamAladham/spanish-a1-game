# ¿Dónde está Zeta?

A comprehensible-input platform game for *Tejiendo el español 1*: World 1 (Unit 1 · Nos conocemos),
World 2 (Unit 2 · Mi casa y mi barrio; opens after World 1), World 3 (Unit 3 · ¿Cómo somos?; opens after World 2) and
World 4 (Unit 4 · Un día normal; opens after World 3), World 5 (Unit 5 · Nuestra salud; opens after World 4),
World 6 (Unit 6 · Vamos al mercado; opens after World 5), World 7 (Unit 7 · De bares y restaurantes; opens after World 6),
World 8 (Unit 8 · Planes: Las Fallas in Valencia; opens after World 7), World 9 (La Gran Gymkhana: the Evaluación final, 15 pruebas, the mystery solved; opens after World 8),
plus extras in every world (clue notebook, favours, a language boss, Tu turno, Mi diario, Solo audio, Madrid postcards + a Valencia inset)
and 🔁 Repaso del día (spaced review of every word you met).
For personal study only (the book is CC BY-NC-ND).

## Play
Open `dist/index.html` in Chrome or Safari. Keep `dist/audio/` next to it: every line is recorded with
natural Spain-Spanish neural voices (Elvira, Ximena, Álvaro), one voice per character. Anything not recorded
(for example a name other than the one the audio was generated for) falls back to the browser's Spanish voice.
The copy Mohammed plays is `../../donde-esta-zeta-mundo1.html` with `../../audio/`.

Keys: ← → walk · Space jump · E talk · 1–4 choose · Enter next. On a phone, use the on-screen buttons.

## Build & check
    python3 tools/gen_vocab.py                               # ../../03_Vocabulario_A1_flashcards.csv → src/vocab.js (album entries + match forms)
    python3 tools/gen_audio.py --name Mohammed               # record new/changed lines → dist/audio + src/audio_manifest.js
                                                             # (pip install edge-tts; needs internet; ffmpeg trims silence;
                                                             #  read docs/WORKFLOW.md step 10 first: privacy + surname clips)
    python3 tools/build.py                                   # → dist/index.html (one self-contained file)
    node tools/coverage.js --unit N --gloss                  # every Unit N word: core ≥3, extra ≥1 (+ ≥40 recycled, recycling report)
    node tools/grammar_coverage.js --unit N                  # every grammar point + useful phrase of Unit N ≥3 (earlier units ≥1)
    node tools/grammar_points.test.js                        # self-check of the grammar matchers
    python3 tools/playtest.py [--world 1|2|3|4|5|6|7|8|9|x|r]          # headless play-through (needs Playwright); x = extras, r = Repaso del día

How to build a new world: `docs/WORKFLOW.md`.

## Layout
- `src/worlds/w1.js` … `w9.js`: all Spanish per world (scripts, levels, mini-game data, extras `WN_EXTRAS`, grammar gem)
- `src/minigames.js`: Stage backgrounds + World 1 mini-games (Deletrea, Torre del reloj, ¿Quién es?, Bingo, Teléfono)
- `src/kits.js`: World 2 mini-games (Anuncios, Amuebla el piso, Por el barrio)
- `src/kits3.js`: World 3 mini-games (¿Quién es? crowd, La tienda de ropa + outfit, El álbum de fotos, ¿A ti también?, Instagram profile)
- `src/kits4.js`: World 4 mini-games (Secuencia = El vídeo de Zeta, Horario = El horario de Irene); ¿Quién lo dice? and Los horarios use the Escena kit
- `src/kits5.js`: World 5 mini-game Cuerpo (¿Dónde le duele?); La sala de espera, El botiquín and the 112 boss use the Escena kit, pedir cita and 112 the Teléfono kit
- `src/kits6.js`: World 6 mini-games Puesto (El puesto: buy + pay exact change), Telescopio (find who is doing what), Cocina (the tortilla steps); La lista, ¿Uno o muchos?, Los mercados de Madrid and the boss use the Escena kit, La receta the Secuencia kit
- `src/kits7.js`: World 7 mini-games Camarero (El camarero: traer / llevar on the bar plan, tips jar), Comanda (La comanda: the menú del día board + notepad), Plato (¿Qué lleva?: build the dish, take the «sin…» off); Las normas, Cata de sabores, La vuelta al mundo, ¿Verdad o mentira?, La entrevista, Las mesas and the boss use the Escena kit
- `src/kits8.js`: World 8 mini-games Tiempo (El hombre del tiempo: weather stickers on the map of Spain, `spainSVG()`), Carrera (La carrera: tap the runners in the order they finish); La agenda de Irene = Horario, ¿Qué llevo? = Plato, El programa del día = Secuencia, Los buñuelos = Puesto, the rest Escena
- `src/extras.js`: clues, Tu turno, Solo audio, Ordena la frase, Escena (the boss + favour tasks), favours, Mi diario
- `src/hub.js`: 🎒 Mis cosas (🔎 Pistas · 🗺️ Madrid map + postcards · 📔 Mi diario · 🎧 Escucha) and the 📮 Favores list
- `src/words.js`: 📝 Mis palabras (every tapped word + its sentence, speaker, place; Copiar para Claude) and 🔁 Repaso del día
- `src/core.js`: save data, spaced-repetition schedule, `getFocusWords(n)` / `focusHit()`, voice (recorded clips + Web Speech fallback), templates, word matching
- `src/ui.js`: dialogue, album, map, menus
- `src/gloss.js`: tap-to-translate for words that aren't album entries
- `src/platformer.js`: platform engine
- `tools/`: build, coverage (`coverage.js`, `grammar_coverage.js`, `grammar_points.js`, `content_walk.js`), audio (`speech_lines.js`, `gen_audio.py`), `playtest.py`; `srclist.json` = build order
- `docs/`: rules, design, formats, architecture, story bible, workflow, progress (local only, not in git)
- `src/kits9.js`: World 9 (La Gran Gymkhana): the passport, prueba 15 (read your diary aloud + the word count), «Repite la Gymkhana» (🎒 → 🏆, the exam mode)

# ¿Dónde está Zeta?

A comprehensible-input platform game for *Tejiendo el español 1*: World 1 (Unit 1 · Nos conocemos) and
World 2 (Unit 2 · Mi casa y mi barrio; opens after World 1) and World 3 (Unit 3 · ¿Cómo somos?; opens after World 2).
For personal study only (the book is CC BY-NC-ND).

## Play
Open `dist/index.html` in Chrome or Safari. Keep `dist/audio/` next to it: every line is recorded with
natural Spain-Spanish neural voices (Elvira, Ximena, Álvaro), one voice per character. Anything not recorded
(for example a name other than the one the audio was generated for) falls back to the browser's Spanish voice.

Keys: ← → walk · Space jump · E talk · 1–4 choose · Enter next. On a phone, use the on-screen buttons.

## Build & check
    python3 tools/gen_vocab.py data/vocab.csv src/vocab.js   # CSV → album entries + match forms
    python3 tools/gen_audio.py --name Mohammed               # record new/changed lines → dist/audio + src/audio_manifest.js
                                                             # (pip install edge-tts; needs internet; ffmpeg trims silence)
    python3 tools/build.py                                   # → dist/index.html (one self-contained file)
    node tools/coverage.js --unit 2 --gloss                  # every Unit N word: core ≥3, extra ≥1 (+ ≥40 recycled)
    python3 tools/playtest.py [--world 2]                    # headless play-through (needs Playwright)

## Layout
- `src/worlds/w1.js`, `src/worlds/w2.js`: all Spanish per world (scripts, levels, mini-game data, grammar gem)
- `src/kits.js`: World 2 mini-games (Anuncios, Amuebla el piso, Por el barrio)
- `src/kits3.js`: World 3 mini-games (¿Quién es? crowd, La tienda de ropa + outfit, El álbum de fotos, ¿A ti también?, Instagram profile)
- `src/gloss.js`: tap-to-translate for words that aren't album entries
- `src/core.js`: save (`SAVE.words` = tapped words; `getFocusWords(n)` for later worlds), voice (recorded clips + Web Speech fallback), templates, word matching
- `tools/speech_lines.js`: every sentence the game can say, per voice (input to `gen_audio.py`)
- `src/ui.js`: dialogue, album, map, menus
- `src/words.js`: 📝 Mis palabras (every tapped word + its sentence, speaker, place; Copiar para Claude) and the 🔁 Repaso review
- `src/platformer.js`: platform engine
- `src/minigames.js`: Deletrea, Torre del reloj, ¿Quién es?, Bingo, Teléfono

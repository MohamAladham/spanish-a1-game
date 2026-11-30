#!/usr/bin/env python3
"""Headless play-through. Usage: python3 tools/playtest.py [--world 1|2|3|4|5|x|r]   (default: every world). Screenshots go to /tmp/shots."""
import os, re, sys, time, json, pathlib
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = pathlib.Path('/tmp/shots'); SHOTS.mkdir(exist_ok=True)
errors = []
fails = []

def check(cond, msg):
    print(('  ok   ' if cond else '  FAIL ') + msg, flush=True)
    if not cond: fails.append(msg)

def shot(page, name): page.screenshot(path=str(SHOTS / f'{name}.png'))

def advance(page, max_steps=400, until=None):
    """Click through dialogue: first choice, default inputs. Stops when no dialogue for a while."""
    idle = 0
    for _ in range(max_steps):
        if until and until(): return True
        dlg = page.query_selector('#dlgroot .dlg:not([style*="display: none"])')
        if not dlg:
            idle += 1
            if idle > 6: return False
            time.sleep(0.25); continue
        idle = 0
        inp = dlg.query_selector('form.inp input')
        if inp:
            t = inp.get_attribute('type')
            if t == 'tel': inp.fill('612345678')
            elif t == 'number': inp.fill('31')
            elif t == 'email': inp.fill('mohammed@correo.es')
            elif 'apellido' in (inp.get_attribute('placeholder') or ''): inp.fill('García')   # neutral test data (RULES.md)
            else: inp.fill('Mohammed')
            dlg.query_selector('button.okb').click(); time.sleep(0.15); continue
        ch = dlg.query_selector_all('button.choice')
        if ch: (ch[0].query_selector('.num') or ch[0]).click(); time.sleep(0.15); continue   # the number badge: a word in the label opens its gloss instead
        nx = dlg.query_selector('.next')
        (nx or dlg).click(); time.sleep(0.08)
    return False

def run_platform(page, name, npcs):
    for i, x in enumerate(npcs):
        page.evaluate(f'Game.scene.dbg.tp({x})'); time.sleep(0.3)
        page.keyboard.press('e'); time.sleep(0.3)
        advance(page)
        if i == 1: shot(page, f'{name}-npc')
    ex = page.evaluate('Game.scene.dbg.L.def.exit')
    page.evaluate(f'Game.scene.dbg.tp({ex - 3})'); time.sleep(0.2)
    page.keyboard.down('ArrowRight'); time.sleep(1.2); page.keyboard.up('ArrowRight')

def deletrea(page):
    for _ in range(3000):
        st = page.evaluate("(()=>{const s=Game.scene; if(!s||typeof s.dbg!=='function') return null; const d=s.dbg(); return {t:d.target, b:d.blocks.filter(x=>!x.done).map(x=>[x.ch,x.x])}})()")
        if not st: return
        tg = [x for x in st['b'] if x[0] == st['t']]
        if tg: page.evaluate(f"Game.scene.dbg().setHx({tg[0][1]})")
        time.sleep(0.05)

def torre(page):
    for _ in range(60):
        if not (page.evaluate('Game.scene && Game.scene.dbg && Game.scene.dbg.right ? 1 : 0')): return
        page.evaluate('Game.scene.dbg.right()'); time.sleep(0.9)

def quien(page):
    for _ in range(200):  # each right answer waits for the classmate's recorded intro
        if not page.query_selector('.panel.quien'): return
        cur = page.evaluate('window.DBG && window.DBG.quienCur')
        c = page.query_selector(f'.pcard[data-i="{cur}"]:not(.ok)')
        if c: c.click()
        time.sleep(0.6)

def bingo(page):
    for _ in range(1500):  # the next number is called after the last one has been spoken
        if not page.query_selector('.panel.bingo'): return
        for n in page.evaluate('(window.DBG && window.DBG.called) || []'):
            c = page.query_selector(f'.bcell[data-n="{n}"]:not(.on)')
            if c: c.click()
        time.sleep(0.4)

def tap_word(page, word):
    page.click(f'#dlgroot .dlg .say .w:text-is("{word}")'); time.sleep(0.15)

def repaso(page, first_no=False, wrong_first=False, seen=None, shots=None):
    """Answer every Repaso del día card: the right meaning (👍); optionally 🤔 "No lo sé" or a wrong meaning on the first card.
    seen (list) collects DBG.rv of every card. True when the end screen shows."""
    first, last = True, None
    for _ in range(120):
        if page.query_selector('.panel.repasofin'): return True
        if page.query_selector('.repaso .rtools .nextb'): page.click('.repaso .rtools .nextb'); time.sleep(0.4); continue
        if page.query_selector('.repaso .ropt:not([disabled])'):
            rv = page.evaluate('(({ key, i, correct, target, text, v, bg, sentence }) => ({ key, i, correct, target, text, v, bg, sentence, stage: Stage.bg, b: (SAVE.review.items[key] || {}).b, clip: Voice.plan(text, v).every(s => !!s.clip) }))(DBG.rv)')
            if rv['i'] == last: time.sleep(0.2); continue
            last = rv['i']; time.sleep(0.4)   # the sentence starts playing 0.25 s after the card shows
            if seen is not None: seen.append(rv)
            if first and (first_no or wrong_first):
                if shots: shot(page, shots + '-card'); phone_shots(page, shots + '-card', portrait=True)
                if first_no: page.click('.repaso .no')
                else: page.click(f'.repaso .ropt[data-i="{(rv["correct"] + 1) % 3}"]')
                time.sleep(0.5)
                it = page.evaluate(f'SAVE.review.items[{json.dumps(rv["key"])}]')
                check(page.is_visible('.repaso .wgl.on') and bool(page.query_selector('.repaso .ropt.good')), 'Repaso: 🤔 shows the right meaning and the English')
                check(it['b'] == 0 and it['due'] == page.evaluate('today() + 1'), '🤔 sends the word back to box 0, due tomorrow')
                if wrong_first: check(bool(page.query_selector('.repaso .ropt.bad')), 'Repaso: a wrong meaning is marked, no penalty')
                if shots: shot(page, shots + '-thinking'); phone_shots(page, shots + '-thinking', portrait=True)
            else:
                page.click(f'.repaso .ropt[data-i="{rv["correct"]}"]'); time.sleep(0.3)
            first = False
        time.sleep(0.4)
    return False

def words_flow(page):
    """Mis palabras + Repaso, after tapping words in the airport dialogue."""
    W = page.evaluate('SAVE.words')
    a = (W.get('aeropuerto') or {}).get('ctx') or [{}]
    check(a[0].get('es') == 'Madrid. El aeropuerto. Son las ocho de la mañana.', 'tapped word keeps its sentence')
    check(a[0].get('where') == 'El aeropuerto' and a[0].get('who') == 'Narrador' and bool(a[0].get('en')), 'sentence has English, speaker and place')
    h = (W.get('hola') or {}).get('ctx') or [{}]
    check(h[0].get('wid') == 'h' and h[0].get('es') == '¡Hola, Madrid!', 'hero line is saved with the hero as speaker')
    check('madrid' not in W, 'proper names are not saved')
    check(W.get('gracias', {}).get('n') == 2 and W['gracias'].get('ctx') == [], 'old SAVE.look entries are migrated')
    check(bool(page.query_selector('.node.repaso')), 'map shows the Repaso node (3+ words)')
    page.click('.row.bottom .wbtn'); time.sleep(0.4); shot(page, '04b-mis-palabras')
    check(len(page.query_selector_all('.wcard')) >= 4, 'Mis palabras lists the words')
    txt = page.inner_text('.wlist')
    check('Son las ocho de la mañana' in txt and 'El aeropuerto' in txt, 'Mis palabras shows the sentences and the place')
    check('Mohammed · El aeropuerto' in txt, 'hero lines show the hero name')
    page.click('.wbtn.copy'); time.sleep(0.6)
    md = page.evaluate('(window.DBG && window.DBG.copied) || ""')
    check(md.startswith('# Mis palabras · ') and '| aeropuerto | airport' in md and 'Son las ocho' in md, 'Copiar para Claude produces Markdown')
    check('## 🔁 Repaso del día' in md and 'caja 0/5' in md, 'Copiar para Claude includes the review status')
    page.evaluate("window.SAYS = []; const _s = Voice.say.bind(Voice); Voice.say = (t, o) => { SAYS.push([t, (o || {}).v]); return _s(t, o); }; 0")
    page.click('.wbtn.gold'); time.sleep(0.6); shot(page, '04c-repaso')
    check(bool(page.query_selector('.repaso .w.hl')), 'Repaso highlights the target word')
    check(page.evaluate('DBG.rv.list.length') <= 15, 'Repaso del día: at most 15 words')
    seen = []
    check(repaso(page, first_no=True, seen=seen), 'Repaso 1 reaches the end screen')
    says = page.evaluate('SAYS')
    check(['Madrid. El aeropuerto. Son las ocho de la mañana.', 'elvira'] in says, 'Repaso: narrator line in the narrator voice')
    check(['¡Hola, Madrid!', 'alvaro'] in says, 'Repaso: hero line in the hero voice')
    shot(page, '04d-repaso-end')
    page.click('.repasofin button.big'); time.sleep(0.4)
    check('Repaso hecho' in page.inner_text('.node.repaso'), 'map: the node says Repaso hecho after the round')
    # tomorrow: the 🤔 word is back; in 22 days the new album words (👍 at the first check → 21 days) come back
    page.evaluate('DBG.dayShift = 1; Screens.map()'); time.sleep(0.3)
    check(page.evaluate(f'reviewQueue().includes({json.dumps(seen[0]["key"])})'), 'tomorrow: the 🤔 word is due again')
    page.evaluate('DBG.dayShift = 22; Screens.map()'); time.sleep(0.3)
    page.click('.node.repaso'); time.sleep(0.5)
    check(repaso(page), 'Repaso 2 (22 days later) reaches the end screen')
    check('aprendida' in page.inner_text('.panel.repasofin'), 'end screen counts learned words (box 4)')
    page.click('.repasofin button.wbtn:not(.again)'); time.sleep(0.4)
    page.click('.wcard .okw'); time.sleep(0.4); shot(page, '04e-aprendidas')
    check(bool(page.query_selector('details.learned .lrow')), '✓ Ya la sé moves a word to Aprendidas')
    page.click('details.learned summary'); page.click('details.learned .lrow .again'); time.sleep(0.3)
    check(page.evaluate('reviewQueue(99).length') >= 1 and page.evaluate('getFocusWords(99).length') >= 2, 'a learned word can go back on the list')
    page.evaluate('DBG.dayShift = 0; persist()')
    page.click('.words .xbtn'); time.sleep(0.4)

def phone(page):
    d = page.evaluate('window.DBG.phone')
    for k in d:
        page.click(f'.key:text-is("{k}")'); time.sleep(0.12)


def new_page(b, w=1200, h=700):
    page = b.new_page(viewport={'width': w, 'height': h})
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    return page

def world1(b):
    print('== World 1', flush=True)
    page = new_page(b)
    page.goto('file://' + str(ROOT / 'dist' / 'index.html'))
    # an old save with only SAVE.look: must be migrated into SAVE.words
    page.evaluate("localStorage.setItem(SAVE_KEY, JSON.stringify({ look: { gracias: 2, madrid: 1 } }))"); page.reload()
    time.sleep(1.2); shot(page, '01-title')
    page.click('.title .wbtn'); time.sleep(0.3)
    check('gracias' in page.inner_text('.wlist'), 'title button opens Mis palabras')
    page.click('.words .xbtn'); time.sleep(0.3)
    page.click('text=Jugar'); time.sleep(0.4); shot(page, '02-setup')
    page.click('.herocard >> nth=0'); time.sleep(0.6); shot(page, '03-airport')
    for w in ('Madrid', 'aeropuerto', 'ocho', 'mañana'): tap_word(page, w)
    page.click('#dlgroot .dlg .next'); time.sleep(0.2); page.click('#dlgroot .dlg .next'); time.sleep(0.2)
    tap_word(page, 'Hola')
    advance(page); time.sleep(0.4); shot(page, '04-map')
    words_flow(page)
    # E2 street
    page.click('.node.open'); time.sleep(0.8); advance(page); shot(page, '05-street')
    run_platform(page, 'calle', [15, 35, 49, 76, 90, 101, 114, 120, 127, 135, 143, 168]); time.sleep(1); shot(page, '06-map2')
    # E3 town hall
    page.click('.node.open'); time.sleep(0.5)
    advance(page, until=lambda: page.evaluate('!!(Game.scene && typeof Game.scene.dbg === "function")'))
    shot(page, '07-deletrea'); deletrea(page); advance(page); time.sleep(0.5); shot(page, '08-map3')
    # E4 tower
    page.click('.node.open'); time.sleep(0.5)
    advance(page, until=lambda: page.evaluate('!!(Game.scene && Game.scene.dbg && Game.scene.dbg.right)'))
    time.sleep(0.6); shot(page, '09-torre'); torre(page); time.sleep(1.2); advance(page); time.sleep(0.4)
    # E5 class
    page.click('.node.open'); time.sleep(0.5)
    advance(page, until=lambda: bool(page.query_selector('.panel.quien'))); time.sleep(1); shot(page, '10-quien'); quien(page)
    advance(page, until=lambda: bool(page.query_selector('.panel.bingo'))); time.sleep(3); shot(page, '11-bingo'); bingo(page)
    advance(page, until=lambda: bool(page.query_selector('.panel.quien'))); quien(page)
    advance(page); time.sleep(0.5)
    # E6 night
    page.click('.node.open'); time.sleep(0.8); advance(page); shot(page, '12-night')
    npcs = [14, 27, 39, 51, 63, 71, 80, 91, 99, 107]
    run_platform(page, 'noche', npcs)  # without Inés: exit should block
    page.evaluate('Game.scene.dbg.tp(116)'); time.sleep(0.3); page.keyboard.press('e'); time.sleep(0.3)
    advance(page, until=lambda: bool(page.query_selector('.panel.phone'))); shot(page, '13-phone'); phone(page); time.sleep(1.2)
    advance(page)
    ex = page.evaluate('Game.scene.dbg.L.def.exit'); page.evaluate(f'Game.scene.dbg.tp({ex - 3})')
    page.keyboard.down('ArrowRight'); time.sleep(1.2); page.keyboard.up('ArrowRight'); time.sleep(0.8)
    world_end(page, 1, '14a')
    check(page.evaluate('SAVE.clues.w1c3 === 1'), 'W1 clue at Pablo\'s bar given in the story')
    advance(page); time.sleep(0.6); shot(page, '14-gem')
    page.click('.gem button.big'); time.sleep(0.4); shot(page, '15-map-end')
    page.click('text=📒 Álbum'); time.sleep(0.4); shot(page, '16-album')
    st = page.evaluate('({done: SAVE.done, coins: SAVE.coins, u1: VOCAB.filter(v=>v.u===1&&SAVE.exp[v.id]).length, gold: VOCAB.filter(v=>v.u===1&&SAVE.exp[v.id]>=3).length})')
    print('STATE', st)
    page.close()

def until(page, js, secs=60):
    t0 = time.time()
    while time.time() - t0 < secs:
        if page.evaluate(js): return True
        time.sleep(0.25)
    return False

def anuncios(page, try_wrong=True):
    coins = page.evaluate('SAVE.coins')
    for r in range(10):
        if not page.query_selector('.panel.anuncios'): return
        k = page.evaluate('window.DBG.adsOk')
        if try_wrong and r == 0:
            page.click(f'.ad[data-i="{(k + 1) % 3}"] .adpick'); time.sleep(0.6)
            check(page.evaluate('SAVE.coins') == coins and bool(page.query_selector('.panel.anuncios')), 'Anuncios: a wrong ad costs nothing, the game goes on')
            shot(page, 'w2-03-anuncios-wrong')
        page.click(f'.ad[data-i="{k}"] .adpick')
        until(page, f'!document.querySelector(".panel.anuncios") || window.DBG.adsOk !== {k} || document.querySelector(".ad.ok") === null', 40)
        time.sleep(0.5)

def amuebla(page):
    first = True; dragged = False
    for _ in range(200):
        if not page.query_selector('.panel.amuebla'): return
        if not page.query_selector('.spot'): time.sleep(0.4); continue
        am = page.evaluate('window.DBG.am'); prev_am = page.evaluate('JSON.stringify(window.DBG.am)')
        if first:
            other = page.query_selector(f'.tray .it:not([data-id="{am["item"]}"])')
            if other: other.click(); time.sleep(0.5); check('eso es' in page.inner_text('.mgtop').lower(), 'Amuebla: wrong object → the character names it and says it again')
            first = False
        it = page.query_selector(f'.tray .it[data-id="{am["item"]}"]')
        sp = page.query_selector(f'.spot[data-k="{am["ok"]}"]')
        if not it or not sp: time.sleep(0.3); continue
        if not dragged:   # drag and drop once
            a, c = it.bounding_box(), sp.bounding_box()
            page.mouse.move(a['x'] + a['width'] / 2, a['y'] + a['height'] / 2); page.mouse.down()
            page.mouse.move(c['x'] + 20, c['y'] + 20, steps=8); page.mouse.move(c['x'] + c['width'] / 2, c['y'] + c['height'] / 2, steps=4); page.mouse.up()
            dragged = True; time.sleep(0.4)
            check(page.query_selector(f'.spot[data-k="{am["ok"]}"]') is None, 'Amuebla: drag and drop places the object')
        else:
            it.click(); time.sleep(0.25)   # picking an object redraws the places
            page.click(f'.spot[data-k="{am["ok"]}"]')
        until(page, f'!document.querySelector(".panel.amuebla") || JSON.stringify(window.DBG.am) !== {json.dumps(prev_am)}', 40)
        time.sleep(0.3)

def barrio(page):
    wrong = True
    for _ in range(200):
        if not page.query_selector('.panel.barriomap'): return
        bm = page.evaluate('window.DBG.bm'); prev_bm = page.evaluate('JSON.stringify(window.DBG.bm)')
        if bm['phase'] == 'trans':
            b_ = page.query_selector(f'.tbtn[data-i="{bm["okTrans"]}"]')
            if b_: b_.click()
        else:
            if wrong:
                page.click('.bplace[data-id="parque"]'); time.sleep(0.5); wrong = False
                check('eso es el parque' in page.inner_text('.mgtop').lower(), 'Por el barrio: wrong place → "No, eso es el parque" + the directions again')
            b_ = page.query_selector(f'.bplace[data-id="{bm["target"]}"]')
            if b_: b_.click()
        until(page, f'!document.querySelector(".panel.barriomap") || JSON.stringify(window.DBG.bm) !== {json.dumps(prev_bm)}', 40)
        time.sleep(0.3)


# ---------- extras: ⭐ Escena (boss + favour tasks), 🧩 Ordena, 📔 Mi diario ----------
def escena(page, name, wrong_first=True):
    """One wrong tap first (it must cost nothing and repeat the line), then the right thing in every round."""
    if not until(page, '!!(window.DBG && DBG.esc && document.querySelector(".panel.escena .ething"))', 40):
        check(False, name + ': scene opens'); return
    n = page.evaluate('DBG.esc.n'); coins = page.evaluate('SAVE.coins')
    for k in range(n):
        if not until(page, f'!!(DBG.esc.r === {k} && document.querySelector(".panel.escena .ething:not(.ok)"))', 40): break
        ok = page.evaluate('DBG.esc.ok')
        if k == 0 and wrong_first:
            page.click(f'.panel.escena .ething[data-i="{1 if ok == 0 else 0}"]'); time.sleep(0.6)
            check(page.evaluate('DBG.esc.r') == 0 and page.evaluate('SAVE.coins') == coins and 'otra vez' in page.inner_text('.panel.escena .mgtop').lower(),
                  name + ': a wrong tap costs nothing and the line is said again')
        page.click(f'.panel.escena .ething[data-i="{ok}"]')
        until(page, f'!document.querySelector(".panel.escena") || DBG.esc.r !== {k}', 40)
    until(page, '!document.querySelector(".panel.escena")', 40)
    check(not page.query_selector('.panel.escena'), name + ': all ' + str(n) + ' rounds done')

def ordena(page, name, wrong_first=True):
    """Build each sentence; the first time in a wrong order (the sentence replays, the wrong cards go back)."""
    first = wrong_first
    for _ in range(40):
        if not until(page, '!document.querySelector(".panel.ordena") || !!document.querySelector(".panel.ordena .ordtray .ordcard")', 40): break
        if not page.query_selector('.panel.ordena'): break
        st = page.evaluate('DBG.ord'); i0 = st['i']
        if first:
            page.evaluate("(() => { for (let k = 0; k < 40; k++) { const c = document.querySelector('.panel.ordena .ordtray .ordcard'); if (!c) break; c.click(); } })()"); time.sleep(0.2)   # the tray redraws after each tap
            page.click('.panel.ordena .ordok'); time.sleep(0.6)
            st2 = page.evaluate('DBG.ord')
            check(st2['i'] == i0 and len(st2['placed']) < len(st2['target']) and bool(page.query_selector('.panel.ordena')), name + ': a wrong order replays the sentence and changes nothing else')
            shot(page, name.replace(' ', '-') + '-ordena-wrong'); first = False
        st = page.evaluate('DBG.ord')
        for w in st['target'][len(st['placed']):]:
            page.evaluate(f"[...document.querySelectorAll('.panel.ordena .ordtray .ordcard')].find(b => b.textContent === {json.dumps(w)}).click()")
        page.click('.panel.ordena .ordok')
        until(page, f'!document.querySelector(".panel.ordena") || DBG.ord.i !== {i0}', 40)
    check(not page.query_selector('.panel.ordena'), name + ': every sentence in order')

def diario(page, n):
    until(page, '!!document.querySelector(".panel.diario .dopt")', 30)
    page.click('.panel.diario .dsave'); time.sleep(0.3)
    check(page.evaluate(f'!SAVE.diary[{n}]') and bool(page.query_selector('.panel.diario')), f'Mi diario {n}: can\'t save before every line is chosen')
    slots = page.evaluate('DBG.diario.slots')
    for k, sl in enumerate(slots):
        page.click(f'.panel.diario .dopt[data-s="{sl["id"]}"][data-k="{k % sl["n"]}"] .num'); time.sleep(0.25)
    shot(page, f'diario-{n}'); phone_shots(page, f'diario-{n}')
    page.click('.panel.diario .dsave'); time.sleep(0.5)
    check(page.evaluate(f'!!SAVE.diary[{n}] && Object.keys(SAVE.diary[{n}]).length === {len(slots)}'), f'Mi diario {n}: saved (option ids)')

def world_end(page, n, tag):
    """The last episode of a world: the language boss, then Mi diario, then the rest of the ending."""
    coins = page.evaluate('SAVE.coins')
    advance(page, until=lambda: bool(page.query_selector('.panel.escena')))
    until(page, '!!document.querySelector(".panel.escena .ething")', 40); time.sleep(0.4); shot(page, tag + '-boss'); phone_shots(page, tag + '-boss')
    escena(page, f'W{n} boss')
    check(page.evaluate(f'SAVE.boss[{n}] === true') and page.evaluate('SAVE.coins') == coins, f'W{n} boss won by listening; coins unchanged')
    advance(page, until=lambda: bool(page.query_selector('.panel.diario')))
    diario(page, n)

def phone_shots(page, name, portrait=False):
    page.set_viewport_size({'width': 812, 'height': 375}); time.sleep(0.4); shot(page, name + '-phone')
    if portrait: page.set_viewport_size({'width': 375, 'height': 812}); time.sleep(0.4); shot(page, name + '-phone375')
    page.set_viewport_size({'width': 1200, 'height': 700}); time.sleep(0.3)

W1_DONE = {'hero': {'name': 'Mohammed', 'g': 'm', 'nat': 0, 'job': 0, 'surname': 'García', 'age': 31, 'phone': '612345678', 'email': 'mohammed@correo.es'},
           'exp': {}, 'look': {}, 'done': {f'w1e{i}': True for i in range(1, 7)}, 'coins': 16, 'gems': {'1': True},
           'settings': {'rate': 0.95, 'slow': False, 'showEN': False},
           # tapped in World 1: World 2 neighbours should bring them back
           'words': {w: {'w': w, 'en': '', 'n': 3, 'ok': 0, 'first': 1, 'last': 1, 'ctx': []} for w in ('hospital', 'semana', 'oficina', 'batería')}}

def world2(b):
    print('== World 2', flush=True)
    page = new_page(b)
    page.goto('file://' + str(ROOT / 'dist' / 'index.html'))
    # an old World-1 save (no SAVE.world, no hero.addr): must load, and open World 2
    page.evaluate(f"localStorage.setItem(SAVE_KEY, {json.dumps(json.dumps(W1_DONE))})"); page.reload(); time.sleep(1.0)
    page.click('text=Jugar'); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w1e6 === true && SAVE.coins === 16'), 'old World-1 save loads (progress kept)')
    check(bool(page.query_selector('.node.nextworld')) or 'Mundo 2' in page.inner_text('.maphead'), 'map offers World 2 after World 1')
    if page.query_selector('.wnext'): page.click('.wnext'); time.sleep(0.4)
    check('Mundo 2' in page.inner_text('.maphead'), 'World 2 map opens'); shot(page, 'w2-01-map')
    check(bool(page.query_selector('.wprev')), 'World 2 map has ◀ back to World 1')
    # E1 El anuncio
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w2-02-bar')
    advance(page, until=lambda: bool(page.query_selector('.panel.anuncios'))); time.sleep(0.6)
    shot(page, 'w2-03-anuncios'); phone_shots(page, 'w2-03-anuncios')
    anuncios(page)
    advance(page, until=lambda: bool(page.query_selector('.panel.phone'))); time.sleep(0.5); shot(page, 'w2-04-telefono'); phone(page); time.sleep(1.2)
    advance(page); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w2e1 === true'), 'W2 E1 done')
    # E2 El barrio
    page.click('.node.open'); time.sleep(0.8)
    amb = page.evaluate('SCRIPTS.w2amb0.concat(SCRIPTS.w2amb1, SCRIPTS.w2amb2).map(l => l.hl || "")')
    check(any(amb), 'neighbours bring back tapped words (getFocusWords) ' + str(amb))
    advance(page); shot(page, 'w2-05-barrio')
    page.evaluate('Game.scene.dbg.tp(54)'); time.sleep(0.3); page.keyboard.press('e'); time.sleep(0.4)
    if amb[0]: check(bool(page.query_selector('#dlgroot .dlg .say .w.hl')), 'the tapped word is highlighted in the neighbour line')
    shot(page, 'w2-06-vecino'); advance(page)
    page.evaluate('Game.scene.dbg.tp(66); Game.scene.dbg.P.y = 5 * TS - 2'); time.sleep(0.4); shot(page, 'w2-07-tejados')
    run_platform(page, 'w2barrio', [11, 20, 28, 36, 47, 70, 80, 90, 97, 106, 116, 161, 181]); time.sleep(1)
    check(page.evaluate('SAVE.done.w2e2 === true'), 'W2 E2 (platform) done')
    # E3 El piso
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w2-08-piso')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w2e3 === true && /Flores/.test(SAVE.hero.addr || "")'), 'W2 E3 done, the hero has an address')
    # E4 Amuebla
    page.click('.node.open'); time.sleep(0.6)
    advance(page, until=lambda: bool(page.query_selector('.panel.amuebla'))); until(page, '!!document.querySelector(".spot")', 40)
    shot(page, 'w2-09-amuebla'); phone_shots(page, 'w2-09-amuebla')
    amuebla(page); advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w2e4 === true'), 'W2 E4 (Amuebla) done')
    # E5 Por el barrio + Carmen
    page.click('.node.open'); time.sleep(0.6)
    advance(page, until=lambda: bool(page.query_selector('.panel.barriomap'))); time.sleep(1.2)
    shot(page, 'w2-10-barriomap'); phone_shots(page, 'w2-10-barriomap')
    barrio(page)
    advance(page, until=lambda: bool(page.query_selector('.form'))); time.sleep(0.6)
    check('Flores' in page.inner_text('.form'), 'the registration form shows the new address'); shot(page, 'w2-11-carmen'); phone_shots(page, 'w2-11-carmen')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w2e5 === true'), 'W2 E5 done')
    # E6 La terraza
    page.click('.node.open'); time.sleep(0.8); advance(page); shot(page, 'w2-12-noche')
    run_platform(page, 'w2noche', [12, 22, 34, 48, 58, 68, 82, 92, 104, 118, 126, 156]); time.sleep(0.8)
    shot(page, 'w2-13-terraza'); world_end(page, 2, 'w2-13a'); advance(page); time.sleep(0.6); shot(page, 'w2-14-gem')
    check(page.evaluate('SAVE.clues.w2c3 === 1 && SAVE.clues.w2c1 === 1'), 'W2 clues given in the story')
    check(page.evaluate('SAVE.gems[2] === true') and bool(page.query_selector('.panel.gem')), 'World 2 ends with Gema 2')
    page.click('.gem button.big'); time.sleep(0.4); shot(page, 'w2-15-map-end')
    page.click('text=📒 Álbum'); time.sleep(0.4); shot(page, 'w2-16-album')
    check('U2' in page.inner_text('.tabs .on'), 'album opens on Unit 2')
    page.set_viewport_size({'width': 375, 'height': 812}); time.sleep(0.4); shot(page, 'w2-17-portrait')
    check(page.is_visible('#rotate'), 'phone held upright: "Gira el móvil" hint')
    st = page.evaluate('({done: Object.keys(SAVE.done).filter(k => k.startsWith("w2")).length, coins: SAVE.coins, u2: VOCAB.filter(v=>v.u===2&&SAVE.exp[v.id]).length, gold: VOCAB.filter(v=>v.u===2&&SAVE.exp[v.id]>=3).length})')
    print('STATE', st)
    page.close()


def busca(page):
    wrong = True
    for _ in range(200):
        if not page.query_selector('.panel.buscap'): return
        bp = page.evaluate('window.DBG && window.DBG.bp'); prev = page.evaluate('JSON.stringify(window.DBG.bp)')
        if not bp: time.sleep(0.3); continue
        if wrong:
            other = page.query_selector(f'.cperson:not([data-id="{bp["target"]}"])')
            other.click(); time.sleep(0.5); wrong = False
            check('escucha otra vez' in page.inner_text('.mgtop').lower(), '¿Quién es?: wrong person → "No, no. Escucha otra vez." + the description again')
        page.click(f'.cperson[data-id="{bp["target"]}"]')
        until(page, f'!document.querySelector(".panel.buscap") || JSON.stringify(window.DBG.bp) !== {json.dumps(prev)}', 40)
        time.sleep(0.3)

def tienda(page):
    coins0 = page.evaluate('SAVE.coins'); wrong = True
    for _ in range(200):
        if not page.query_selector('.panel.tienda'): return
        td = page.evaluate('window.DBG.td'); prev = page.evaluate('JSON.stringify(window.DBG.td)')
        if td['phase'] == 'serve':
            if wrong:
                page.click(f'.titem:not([data-id="{td["target"]}"])'); time.sleep(0.5); wrong = False
                check(bool(re.search(r'no, es[aeo]s? (es|son) ', page.inner_text('.mgtop').lower())) and page.evaluate('SAVE.coins') == coins0, 'Tienda: wrong item → "No, ese/esa/esos/esas…" + the request again, no cost')
            page.click(f'.titem[data-id="{td["target"]}"]')
            until(page, f'!document.querySelector(".panel.tienda") || JSON.stringify(window.DBG.td) !== {json.dumps(prev)}', 40)
            time.sleep(0.3)
        else:
            shot(page, 'w3-08-outfit'); phone_shots(page, 'w3-08-outfit')
            for iid in ('camisa-azul', 'vaqueros', 'zapatillas', 'gafas'):
                page.click(f'.titem[data-id="{iid}"]'); time.sleep(0.4)
            check('Total: 110 €' in page.inner_text('.wallet'), 'Tienda: the total adds up (25 + 30 + 40 + 15 = 110 €)')
            shot(page, 'w3-09-outfit-picked')
            page.click('.tpay')
            until(page, '!document.querySelector(".panel.tienda")', 40); time.sleep(0.3)
            o = page.evaluate('SAVE.outfit')
            check(bool(o) and o['top']['t'] == 'camisa' and o['acc']['t'] == 'gafas', 'Tienda: the outfit is saved (SAVE.outfit)')
            return

def arbol(page):
    wrong = True
    for _ in range(200):
        if not page.query_selector('.panel.arbol'): return
        if not page.query_selector('.slot'): time.sleep(0.4); continue
        af = page.evaluate('window.DBG.af'); prev = page.evaluate('JSON.stringify(window.DBG.af)')
        if wrong:
            other = page.query_selector(f'.pit:not([data-id="{af["item"]}"])')
            if other: other.click(); time.sleep(0.5); check(' es ' in page.inner_text('.mgtop').lower(), 'Álbum: wrong photo → "No, ese/esa es…" + the description again')
            wrong = False
        it = page.query_selector(f'.pit[data-id="{af["item"]}"]')
        if not it: time.sleep(0.3); continue
        it.click(); time.sleep(0.25)
        page.click(f'.slot[data-k="{af["slot"]}"]')
        until(page, f'!document.querySelector(".panel.arbol") || JSON.stringify(window.DBG.af) !== {json.dumps(prev)}', 40)
        time.sleep(0.3)

def gustos(page):
    wrong = True
    for _ in range(200):
        if not page.query_selector('.panel.atitambien'): return
        at = page.evaluate('window.DBG && window.DBG.at'); prev = page.evaluate('JSON.stringify(window.DBG.at)')
        if not at: time.sleep(0.3); continue
        if wrong:
            page.click('.abtn[data-k="{}"]'.format('tampoco' if at['pos'] else 'tambien')); time.sleep(0.5); wrong = False
            check('escucha otra vez' in page.inner_text('.mgtop').lower(), '¿A ti también?: answer that doesn\'t fit → "¿Cómo? Escucha otra vez." + the line again')
        page.click('.abtn[data-k="{}"]'.format('tambien' if at['pos'] else 'si'))
        until(page, f'!document.querySelector(".panel.atitambien") || JSON.stringify(window.DBG.at) !== {json.dumps(prev)}', 40)
        time.sleep(0.3)

W2_DONE = json.loads(json.dumps(W1_DONE))
W2_DONE['done'].update({f'w2e{i}': True for i in range(1, 7)}); W2_DONE['gems']['2'] = True; W2_DONE['coins'] = 140; W2_DONE['world'] = 2
W2_DONE['hero']['addr'] = 'C/ de las Flores, 12, 3.º B'
W2_DONE['words'].update({w: {'w': w, 'en': '', 'n': 4, 'ok': 0, 'first': 1, 'last': 1, 'ctx': []} for w in ('hospital', 'metro', 'hermano', 'cine')})

def world3(b):
    print('== World 3', flush=True)
    page = new_page(b)
    page.goto('file://' + str(ROOT / 'dist' / 'index.html'))
    # an old World-2 save (no SAVE.outfit, no SAVE.insta): must load, and open World 3
    page.evaluate(f"localStorage.setItem(SAVE_KEY, {json.dumps(json.dumps(W2_DONE))})"); page.reload(); time.sleep(1.0)
    page.click('text=Jugar'); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w2e6 === true && SAVE.coins === 140 && SAVE.outfit === null'), 'old World-2 save loads (progress kept, new fields get defaults)')
    if page.query_selector('.wnext'): page.click('.wnext'); time.sleep(0.4)
    check('Mundo 3' in page.inner_text('.maphead'), 'World 3 map opens'); shot(page, 'w3-01-map')
    # E1 La foto (Instagram)
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w3-02-post')
    advance(page, until=lambda: page.evaluate('!!(SAVE.insta && SAVE.insta.photo)')); time.sleep(0.3)
    shot(page, 'w3-03-perfil-form'); phone_shots(page, 'w3-03-perfil-form')
    advance(page, until=lambda: page.evaluate('!!(SAVE.insta && SAVE.insta.done)')); time.sleep(0.3)
    shot(page, 'w3-04-perfil'); phone_shots(page, 'w3-04-perfil')
    check(page.evaluate('!!SAVE.hero.bio && !!SAVE.hero.likes') and 'Soy' in page.inner_text('.insta'), 'Instagram: the profile shows the description and likes the hero chose')
    advance(page); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w3e1 === true') and not page.query_selector('.insta'), 'W3 E1 done, phone overlay closed')
    # E2 El Retiro
    page.click('.node.open'); time.sleep(0.8)
    amb = page.evaluate('["w3amb0","w3amb1","w3amb2","w3amb3"].map(k => SCRIPTS[k][0].hl || "")')
    check(any(amb), 'Retiro walkers bring back tapped words (getFocusWords) ' + str(amb))
    advance(page); shot(page, 'w3-05-retiro')
    page.evaluate('Game.scene.dbg.tp(93); Game.scene.dbg.P.y = 5 * TS - 2'); time.sleep(0.4); shot(page, 'w3-05b-arboles')
    run_platform(page, 'w3retiro', [14, 26, 36, 46, 56, 72, 84, 96, 110, 122, 134, 150, 170, 181]); time.sleep(1)
    check(page.evaluate('SAVE.done.w3e2 === true'), 'W3 E2 (platform) done')
    # E3 ¿Quién es?
    page.click('.node.open'); time.sleep(0.6)
    advance(page, until=lambda: bool(page.query_selector('.panel.buscap'))); time.sleep(1.0)
    shot(page, 'w3-06-quien'); phone_shots(page, 'w3-06-quien')
    busca(page); advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w3e3 === true'), 'W3 E3 (¿Quién es?) done')
    # E4 La tienda de ropa
    page.click('.node.open'); time.sleep(0.6)
    advance(page, until=lambda: bool(page.query_selector('.panel.tienda'))); time.sleep(0.8)
    shot(page, 'w3-07-tienda'); phone_shots(page, 'w3-07-tienda')
    tienda(page); advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w3e4 === true'), 'W3 E4 (Tienda) done')
    # E5 La fiesta: álbum + ¿A ti también?
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w3-10-fiesta')
    advance(page, until=lambda: bool(page.query_selector('.panel.arbol'))); until(page, '!!document.querySelector(".slot")', 40)
    shot(page, 'w3-11-arbol'); phone_shots(page, 'w3-11-arbol')
    arbol(page); shot(page, 'w3-12-arbol-end')
    advance(page, until=lambda: bool(page.query_selector('.panel.atitambien'))); time.sleep(1.0)
    shot(page, 'w3-13-gustos'); phone_shots(page, 'w3-13-gustos')
    gustos(page)
    advance(page, until=lambda: bool(page.query_selector('.insta.post'))); time.sleep(0.3); shot(page, 'w3-14-post-tejado')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w3e5 === true'), 'W3 E5 (La fiesta) done')
    # E6 Los tejados
    page.click('.node.open'); time.sleep(0.8); advance(page); shot(page, 'w3-15-tejados'); phone_shots(page, 'w3-15-tejados')
    run_platform(page, 'w3tejados', [12, 24, 36, 48, 60, 72, 86, 98, 112, 126, 140, 156]); time.sleep(0.8)
    shot(page, 'w3-16-zeta'); world_end(page, 3, 'w3-16a'); advance(page); time.sleep(0.6); shot(page, 'w3-17-gem')
    check(page.evaluate('SAVE.clues.w3c1 === 1 && SAVE.clues.w3c3 === 1'), 'W3 clues given in the story')
    check(page.evaluate('SAVE.gems[3] === true') and bool(page.query_selector('.panel.gem')), 'World 3 ends with Gema 3')
    phone_shots(page, 'w3-17-gem')
    page.click('.gem button.big'); time.sleep(0.4); shot(page, 'w3-18-map-end')
    page.click('text=📒 Álbum'); time.sleep(0.4); shot(page, 'w3-19-album')
    check('U3' in page.inner_text('.tabs .on'), 'album opens on Unit 3')
    st = page.evaluate('({done: Object.keys(SAVE.done).filter(k => k.startsWith("w3")).length, coins: SAVE.coins, u3: VOCAB.filter(v=>v.u===3&&SAVE.exp[v.id]).length, gold: VOCAB.filter(v=>v.u===3&&SAVE.exp[v.id]>=3).length})')
    print('STATE', st)
    page.close()


# ---------- extras on a save from BEFORE this update (World 3 finished, no clues / favours / boss / diary fields) ----------
W3_DONE = json.loads(json.dumps(W2_DONE))
W3_DONE['done'].update({f'w3e{i}': True for i in range(1, 7)}); W3_DONE['gems']['3'] = True; W3_DONE['coins'] = 60; W3_DONE['world'] = 3
W3_DONE['outfit'] = {'top': {'id': 'camisa-blanca', 't': 'camisa', 'c': '#ffffff'}, 'bottom': {'id': 'vaqueros', 't': 'pantalones', 'c': '#2e4a7d'}, 'shoes': None, 'acc': None}
W3_DONE['insta'] = {'mail': 1, 'full': 1, 'birth': 1, 'pass': 1, 'user': 1, 'photo': 1, 'done': 1, 'follow': ['ana', 'irene']}
W3_DONE['hero'].update({'bio': 'Soy informático.', 'likes': 'Me encanta leer.'})
W3_DONE['exp'] = {'1': 4, '2': 7, '300': 1}
W3_DONE['words']['sofá'] = {'w': 'sofá', 'en': 'sofa', 'n': 5, 'ok': 0, 'first': 1, 'last': 1, 'ctx': [{'es': 'El sofá está enfrente de la tele.', 'en': 'The sofa is opposite the TV.', 'who': 'Julián', 'where': 'El piso', 'wid': 'julian'}]}

def favour(page, n, fid):
    """Play one favour from the 📮 list: every kit it has, then the thanks."""
    page.click(f'.fcard[data-id="{fid}"]'); time.sleep(0.6)
    for _ in range(12):
        advance(page, until=lambda: bool(page.query_selector('.panel.escena, .panel.ordena, .panel.barriomap, .panel.favlist')))
        if page.query_selector('.panel.favlist'): return True
        if page.query_selector('.panel.escena'):
            until(page, '!!document.querySelector(".panel.escena .ething")', 30); time.sleep(0.3); shot(page, f'fav-{fid}-escena'); phone_shots(page, f'fav-{fid}-escena'); escena(page, fid, wrong_first=False)
        elif page.query_selector('.panel.ordena'): shot(page, f'fav-{fid}-ordena'); phone_shots(page, f'fav-{fid}-ordena'); ordena(page, fid)
        elif page.query_selector('.panel.barriomap'): time.sleep(1.0); shot(page, f'fav-{fid}-barrio'); barrio(page)   # its first round starts after 0.4 s
    return bool(page.query_selector('.panel.favlist'))

# ---------- World 4: Secuencia (picture cards), Horario (the week), Escena with groups and door signs ----------
def secuencia(page, name):
    """Tap one wrong card first (nothing changes, the next sentence is said again), then the cards in story order."""
    if not until(page, '!!(window.DBG && DBG.seq && document.querySelector(".panel.secuencia .seqcard"))', 40):
        check(False, name + ': cards shown'); return
    n = page.evaluate('DBG.seq.n'); first = True
    for k in range(n):
        if first:
            page.click(f'.panel.secuencia .seqcard:not([data-i="{k}"])'); time.sleep(0.6)
            check(page.evaluate('DBG.seq.k') == 0 and 'otra vez' in page.inner_text('.panel.secuencia .mgtop').lower(), name + ': a wrong card changes nothing and the sentence is said again')
            first = False
        page.click(f'.panel.secuencia .seqcard[data-i="{k}"]'); time.sleep(0.3)
        check(page.evaluate('DBG.seq.k') == k + 1, f'{name}: card {k + 1} placed') if k in (0, n - 1) else None
    if n: shot(page, name.replace(' ', '-') + '-done')
    until(page, '!document.querySelector(".panel.secuencia")', 40)
    check(not page.query_selector('.panel.secuencia'), name + f': all {n} pictures in order')

def horario(page, name):
    """One wrong week first (nothing changes, the line is said again), then the right days in every round."""
    if not until(page, '!!(window.DBG && DBG.hor && document.querySelector(".panel.horario .hday"))', 40):
        check(False, name + ': calendar shown'); return
    first = True
    for _ in range(20):
        if not until(page, '!document.querySelector(".panel.horario") || (DBG.hor && document.querySelector(".panel.horario .tcard .tpic"))', 40): break
        if not page.query_selector('.panel.horario'): break
        st = page.evaluate('DBG.hor'); r = st['r']
        if first:
            wrong = 7 if 7 not in st['want'] else 0
            page.click(f'.panel.horario .hday[data-d="{wrong}"]'); page.click('.panel.horario .ordok'); time.sleep(0.6)
            check(page.evaluate('DBG.hor.r') == r and 'otra vez' in page.inner_text('.panel.horario .mgtop').lower(), name + ': a wrong day changes nothing and the line is said again')
            first = False
        for d in page.evaluate('DBG.hor.want'):
            page.click(f'.panel.horario .hday[data-d="{d}"]'); time.sleep(0.1)
        page.click('.panel.horario .ordok')
        until(page, f'!document.querySelector(".panel.horario") || DBG.hor.r !== {r}', 40)
        if r == 3: shot(page, name.replace(' ', '-') + '-week'); phone_shots(page, name.replace(' ', '-') + '-week')
    until(page, '!document.querySelector(".panel.horario")', 40)
    check(not page.query_selector('.panel.horario'), name + ': every round done')

def world4(b):
    print('== World 4', flush=True)
    page = new_page(b)
    page.goto('file://' + str(ROOT / 'dist' / 'index.html'))
    # a save from before World 4 (World 3 done, no extras fields): must load and open World 4
    old = json.dumps(W3_DONE)
    page.evaluate(f"localStorage.setItem(SAVE_KEY, {json.dumps(old)})"); page.reload(); time.sleep(1.0)
    page.click('text=Jugar'); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w3e6 === true && SAVE.coins === 60'), 'old World-3 save loads (progress kept)')
    page.evaluate('Screens.map(3)'); time.sleep(0.3)
    if page.query_selector('.wnext'): page.click('.wnext'); time.sleep(0.4)
    check('Mundo 4' in page.inner_text('.maphead'), 'World 4 map opens'); shot(page, 'w4-01-map')
    # E1 El vídeo (Secuencia)
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w4-02-cocina')
    advance(page, until=lambda: bool(page.query_selector('.panel.secuencia'))); time.sleep(0.8)
    shot(page, 'w4-03-video'); phone_shots(page, 'w4-03-video')
    secuencia(page, 'El vídeo de Zeta')
    advance(page); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w4e1 === true && SAVE.clues.w4c1 === 1'), 'W4 E1 done, clue «el calcetín» given')
    # E2 Por la mañana (platform)
    page.click('.node.open'); time.sleep(0.8)
    amb = page.evaluate('["w4amb0","w4amb1","w4amb2","w4amb3"].map(k => SCRIPTS[k][0].hl || "")')
    check(any(amb), 'commuters bring back tapped / due words (getFocusWords) ' + str(amb))
    advance(page); shot(page, 'w4-04-manana'); phone_shots(page, 'w4-04-manana')
    page.evaluate('Game.scene.dbg.tp(94); Game.scene.dbg.P.y = 5 * TS - 2'); time.sleep(0.4); shot(page, 'w4-04b-metro')
    run_platform(page, 'w4manana', [14, 26, 38, 52, 66, 80, 94, 112, 126, 144, 166]); time.sleep(1)
    check(page.evaluate('SAVE.done.w4e2 === true'), 'W4 E2 (platform) done')
    # E3 La encuesta (¿Quién lo dice?: Escena with groups)
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w4-05-plaza'); phone_shots(page, 'w4-05-plaza')
    advance(page, until=lambda: bool(page.query_selector('.panel.escena'))); until(page, '!!document.querySelector(".panel.escena .egroup")', 40); time.sleep(0.4)
    shot(page, 'w4-06-quien'); phone_shots(page, 'w4-06-quien')
    escena(page, '¿Quién lo dice?')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w4e3 === true'), 'W4 E3 (La encuesta) done')
    # E4 Las tareas (Horario)
    page.click('.node.open'); time.sleep(0.6)
    advance(page, until=lambda: bool(page.query_selector('.panel.horario'))); time.sleep(0.8)
    shot(page, 'w4-07-horario'); phone_shots(page, 'w4-07-horario')
    horario(page, 'El horario de Irene')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w4e4 === true && SAVE.clues.w4c2 === 1'), 'W4 E4 done, clue «la cita de las diez» given')
    # E5 La clase (Los horarios: Escena with door signs)
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w4-08-clase')
    advance(page, until=lambda: bool(page.query_selector('.panel.escena'))); until(page, '!!document.querySelector(".panel.escena .esign")', 40); time.sleep(0.4)
    shot(page, 'w4-09-horarios'); phone_shots(page, 'w4-09-horarios')
    escena(page, 'Los horarios')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w4e5 === true'), 'W4 E5 (La clase) done')
    # E6 A las diez (platform) + boss + diary + gem
    page.click('.node.open'); time.sleep(0.8); advance(page); shot(page, 'w4-10-noche'); phone_shots(page, 'w4-10-noche')
    run_platform(page, 'w4noche', [12, 24, 36, 50, 62, 78, 92, 106, 134, 152]); time.sleep(0.8)
    world_end(page, 4, 'w4-11'); advance(page); time.sleep(0.6); shot(page, 'w4-12-gem')
    check(page.evaluate('SAVE.clues.w4c3 === 1'), 'W4 clue «EQUIS» given at the end')
    check(page.evaluate('SAVE.gems[4] === true') and bool(page.query_selector('.panel.gem')), 'World 4 ends with Gema 4')
    phone_shots(page, 'w4-12-gem')
    words = page.evaluate('Diario.full().words'); print('  diary words (W4 only, this save):', words)
    check(page.evaluate('Diario.entry(4) && Diario.count(Diario.entry(4).es) === 6'), 'Mi diario 4: one line of exactly 6 words')
    page.click('.gem button.big'); time.sleep(0.4); shot(page, 'w4-13-map-end')
    # the World 4 extras: postcards, favours
    page.evaluate("Screens.cosas('madrid')"); time.sleep(0.4)
    pins = [p.get_attribute('data-id') for p in page.query_selector_all('.mmap .pin[data-id]:not(.lock)')]
    check(all(x in pins for x in ('sol', 'plazamayor', 'plazalav')), 'Madrid: the 3 World 4 postcards are unlocked')
    page.click('.mmap .pin[data-id="sol"]'); time.sleep(0.6); shot(page, 'w4-14-postal-sol')
    page.evaluate("Screens.cosas('pistas')"); time.sleep(0.4); shot(page, 'w4-15-pistas')
    page.evaluate('Screens.favores(4)'); time.sleep(0.4); shot(page, 'w4-16-favores')
    for fid in ('w4f1', 'w4f2'):
        pay = page.evaluate(f'Favores.list(4).find(f => f.id === "{fid}").pay'); c0 = page.evaluate('SAVE.coins')
        ok = favour(page, 4, fid)
        check(ok and page.evaluate(f'SAVE.quests.{fid}.done === true') and page.evaluate('SAVE.coins') == c0 + pay, f'favour {fid}: done, pays {pay} € once')
    page.click('text=📒 Álbum') if page.query_selector('text=📒 Álbum') else page.evaluate('Screens.map(4)')
    page.evaluate('Screens.map(4)'); time.sleep(0.3); page.click('text=📒 Álbum'); time.sleep(0.4); shot(page, 'w4-17-album')
    check('U4' in page.inner_text('.tabs .on'), 'album opens on Unit 4')
    st = page.evaluate('({done: Object.keys(SAVE.done).filter(k => k.startsWith("w4")).length, coins: SAVE.coins, u4: VOCAB.filter(v=>v.u===4&&SAVE.exp[v.id]).length, gold: VOCAB.filter(v=>v.u===4&&SAVE.exp[v.id]>=3).length})')
    print('STATE', st)
    page.close()

# ---------- World 5: Cuerpo (¿Dónde le duele?), Escena (sala de espera, botiquín, 112 boss), Teléfono (cita, 112), the health card ----------
W4_DONE = json.loads(json.dumps(W3_DONE))
W4_DONE['done'].update({f'w4e{i}': True for i in range(1, 7)}); W4_DONE['gems']['4'] = True; W4_DONE['coins'] = 75; W4_DONE['world'] = 4

def cuerpo(page, name):
    """One wrong tap first (the nurse names the part, the patient says it again, nothing else changes), then the right part in every round."""
    if not until(page, '!!(window.DBG && DBG.cu && document.querySelector(".panel.cuerpo .czone"))', 40):
        check(False, name + ': body shown'); return
    n = page.evaluate('DBG.cu.n'); coins = page.evaluate('SAVE.coins')
    for k in range(n):
        if not until(page, f'DBG.cu.r === {k} && !document.querySelector(".panel.cuerpo .czone.ok")', 40): break
        tgt = page.evaluate('DBG.cu.target')
        if k == 0:
            page.evaluate(f"""[...document.querySelectorAll('.panel.cuerpo .czone')].find(z => !z.dataset.parts.split(' ').includes({json.dumps(tgt)})).dispatchEvent(new MouseEvent('click', {{bubbles: true}}))"""); time.sleep(0.6)
            check(page.evaluate('DBG.cu.r') == 0 and page.evaluate('SAVE.coins') == coins and 'eso es' in page.inner_text('.panel.cuerpo .mgtop').lower(),
                  name + ': a wrong tap costs nothing and the nurse names the part')
            until(page, '!document.querySelector(".panel.cuerpo .czone.no")', 5); time.sleep(1.5)
        page.evaluate(f"""[...document.querySelectorAll('.panel.cuerpo .czone')].find(z => z.dataset.parts.split(' ').includes({json.dumps(tgt)})).dispatchEvent(new MouseEvent('click', {{bubbles: true}}))""")
        if k in (0, 7): time.sleep(0.3); shot(page, name.replace(' ', '-').replace('¿', '').replace('?', '') + f'-{k}')
        until(page, f'!document.querySelector(".panel.cuerpo") || DBG.cu.r !== {k}', 40)
    until(page, '!document.querySelector(".panel.cuerpo")', 40)
    check(not page.query_selector('.panel.cuerpo'), name + f': all {n} rounds done')

def world5(b):
    print('== World 5', flush=True)
    page = new_page(b)
    page.goto('file://' + str(ROOT / 'dist' / 'index.html'))
    # a save from before World 5 (World 4 done, no extras fields): must load and open World 5
    old = json.dumps(W4_DONE)
    page.evaluate(f"localStorage.setItem(SAVE_KEY, {json.dumps(old)})"); page.reload(); time.sleep(1.0)
    page.click('text=Jugar'); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w4e6 === true && SAVE.coins === 75'), 'old World-4 save loads (progress kept)')
    page.evaluate('Screens.map(4)'); time.sleep(0.3)
    if page.query_selector('.wnext'): page.click('.wnext'); time.sleep(0.4)
    check('Mundo 5' in page.inner_text('.maphead'), 'World 5 map opens'); shot(page, 'w5-01-map')
    check(abs(page.evaluate('worldRate()') - 1.05) < 1e-6, 'World 5 voices are a bit faster (1.05)')
    # E1 ¡Achís! (the phone call for the appointment)
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w5-02-dormitorio'); phone_shots(page, 'w5-02-dormitorio')
    advance(page, until=lambda: bool(page.query_selector('.panel.phone'))); time.sleep(0.5); shot(page, 'w5-03-cita'); phone(page); time.sleep(1.2)
    advance(page); time.sleep(0.5)
    check(page.evaluate('SAVE.done.w5e1 === true && SAVE.clues.w5c1 === 1'), 'W5 E1 done, clue «dos desayunos» given')
    # E2 Al centro de salud (platform)
    page.click('.node.open'); time.sleep(0.8)
    amb = page.evaluate('["w5amb0","w5amb1","w5amb2","w5amb3"].map(k => SCRIPTS[k][0].es)')
    check(all(amb), 'neighbours\' small talk filled (getFocusWords)')
    advance(page); shot(page, 'w5-04-calle'); phone_shots(page, 'w5-04-calle')
    run_platform(page, 'w5calle', [14, 26, 38, 52, 66, 80, 94, 108, 126, 138, 144]); time.sleep(1)
    check(page.evaluate('SAVE.done.w5e2 === true'), 'W5 E2 (platform) done')
    # E3 La sala de espera (the health card form, Sophie, the TV, La sala de espera)
    page.click('.node.open'); time.sleep(0.6)
    advance(page, until=lambda: bool(page.query_selector('#dlgroot .form'))); time.sleep(0.5); shot(page, 'w5-05-tarjeta'); phone_shots(page, 'w5-05-tarjeta')
    check('Tarjeta sanitaria' in page.inner_text('#dlgroot .form') and 'Mohammed' in page.inner_text('#dlgroot .form'), 'the health card form fills in with the hero\'s data')
    advance(page, until=lambda: bool(page.query_selector('.panel.escena'))); until(page, '!!document.querySelector(".panel.escena .ething")', 40); time.sleep(0.4)
    check(not page.query_selector('#dlgroot .form'), 'the form is closed after the card')
    shot(page, 'w5-06-sala'); phone_shots(page, 'w5-06-sala')
    escena(page, 'La sala de espera')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w5e3 === true'), 'W5 E3 (La sala de espera) done')
    # E4 La consulta (¿Dónde le duele?)
    page.click('.node.open'); time.sleep(0.6)
    advance(page, until=lambda: bool(page.query_selector('.panel.cuerpo'))); time.sleep(0.8)
    shot(page, 'w5-07-cuerpo'); phone_shots(page, 'w5-07-cuerpo')
    cuerpo(page, '¿Dónde le duele?')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w5e4 === true'), 'W5 E4 (La consulta) done')
    # E5 La farmacia (pay, El botiquín, Inés's call)
    c0 = page.evaluate('SAVE.coins')
    page.click('.node.open'); time.sleep(0.6); shot(page, 'w5-08-farmacia')
    advance(page, until=lambda: bool(page.query_selector('.panel.escena'))); until(page, '!!document.querySelector(".panel.escena .ething")', 40); time.sleep(0.4)
    check(page.evaluate('SAVE.coins') == int(c0 - 2.5), 'the medicines cost 2,50 € (whole coins: 3 fewer)')
    shot(page, 'w5-09-botiquin'); phone_shots(page, 'w5-09-botiquin')
    escena(page, 'El botiquín')
    advance(page); time.sleep(0.4)
    check(page.evaluate('SAVE.done.w5e5 === true && SAVE.clues.w5c2 === 1'), 'W5 E5 done, clue «Inés» given')
    # E6 ¡Ayuda! (platform) + 112 + boss + diary + gem
    page.click('.node.open'); time.sleep(0.8); advance(page); shot(page, 'w5-10-noche'); phone_shots(page, 'w5-10-noche')
    run_platform(page, 'w5noche', [12, 24, 36, 50, 66, 78, 92, 106, 150]); time.sleep(0.8)
    advance(page, until=lambda: bool(page.query_selector('.panel.phone'))); time.sleep(0.5); shot(page, 'w5-11-112')
    check(page.evaluate('window.DBG.phone') == '112', 'the emergency call dials 112')
    phone(page); time.sleep(1.2)
    world_end(page, 5, 'w5-12'); advance(page); time.sleep(0.6); shot(page, 'w5-13-gem')
    check(page.evaluate('SAVE.clues.w5c3 === 1'), 'W5 clue «Equis espera solo» given')
    check(page.evaluate('SAVE.gems[5] === true') and bool(page.query_selector('.panel.gem')), 'World 5 ends with Gema 5')
    phone_shots(page, 'w5-13-gem')
    check(page.evaluate('Diario.entry(5) && Diario.count(Diario.entry(5).es) === 5'), 'Mi diario 5: one line of exactly 5 words')
    page.click('.gem button.big'); time.sleep(0.4); shot(page, 'w5-14-map-end')
    # the World 5 extras: postcards, favours
    page.evaluate("Screens.cosas('madrid')"); time.sleep(0.4)
    pins = [p.get_attribute('data-id') for p in page.query_selector_all('.mmap .pin[data-id]:not(.lock)')]
    check(all(x in pins for x in ('centrosalud', 'farmacianuria', 'ambulancia')), 'Madrid: the 3 World 5 postcards are unlocked')
    page.click('.mmap .pin[data-id="centrosalud"]'); time.sleep(0.6); shot(page, 'w5-15-postal')
    page.evaluate("Screens.cosas('pistas')"); time.sleep(0.4); shot(page, 'w5-16-pistas')
    page.evaluate('Screens.favores(5)'); time.sleep(0.4); shot(page, 'w5-17-favores')
    for fid in ('w5f1', 'w5f2'):
        pay = page.evaluate(f'Favores.list(5).find(f => f.id === "{fid}").pay'); c0 = page.evaluate('SAVE.coins')
        ok = favour(page, 5, fid)
        check(ok and page.evaluate(f'SAVE.quests.{fid}.done === true') and abs(page.evaluate('SAVE.coins') - (c0 + pay)) < 1e-6, f'favour {fid}: done, pays {pay} € once')
    page.evaluate('Screens.map(5)'); time.sleep(0.3); page.click('text=📒 Álbum'); time.sleep(0.4); shot(page, 'w5-18-album')
    check('U5' in page.inner_text('.tabs .on'), 'album opens on Unit 5')
    st = page.evaluate('({done: Object.keys(SAVE.done).filter(k => k.startsWith("w5")).length, coins: SAVE.coins, u5: VOCAB.filter(v=>v.u===5&&SAVE.exp[v.id]).length, gold: VOCAB.filter(v=>v.u===5&&SAVE.exp[v.id]>=3).length})')
    print('STATE', st)
    page.close()

def extras(b):
    print('== Extras (old save, clues, favours, Tu turno, Solo audio, speed, postcards, Mi diario)', flush=True)
    page = new_page(b)
    page.goto('file://' + str(ROOT / 'dist' / 'index.html'))
    old = json.dumps(W3_DONE)
    page.evaluate(f"localStorage.setItem(SAVE_KEY, {json.dumps(old)})"); page.reload(); time.sleep(1.0)
    # nothing of the old save is lost; new fields get defaults
    lost = page.evaluate("""(old => { const out = []; const walk = (a, b, p) => { for (const k of Object.keys(a)) { const q = p + '.' + k;
        if (a[k] && typeof a[k] === 'object') { if (!b || typeof b[k] !== 'object' || b[k] === null) out.push(q); else walk(a[k], b[k], q); }
        else if (!b || b[k] !== a[k]) out.push(q); } }; walk(old, SAVE, 'SAVE'); return out; })(""" + old + ")")
    check(not lost, 'old save: every old field kept ' + str(lost[:5]))
    check(page.evaluate("SAVE.settings.tu === true && typeof SAVE.quests === 'object' && typeof SAVE.boss === 'object' && typeof SAVE.diary === 'object' && typeof SAVE.cards === 'object'"), 'old save: new fields have defaults (settings.tu, quests, boss, diary, cards)')
    check(page.evaluate('Object.keys(SAVE.clues).length') == 9, 'old save: the 9 clues of finished episodes are in the notebook')
    page.click('text=Jugar'); time.sleep(0.5); page.evaluate('Screens.map(1)'); time.sleep(0.4)
    check(bool(page.query_selector('.node.hasnew .newb')), 'map: ✨ on the last episode (new ending to replay)')
    check(bool(page.query_selector('.node.favores')) and bool(page.query_selector('.cosasb')), 'map: 📮 Favores node and 🎒 Mis cosas button')
    shot(page, 'x-01-map'); phone_shots(page, 'x-01-map')
    # 🔎 clues
    page.click('.cosasb'); time.sleep(0.5); shot(page, 'x-02-pistas'); phone_shots(page, 'x-02-pistas')
    check(len(page.query_selector_all('.clue[data-id]')) == 9 and page.evaluate('Object.values(SAVE.clues).every(v => v === 2)'), 'Pistas: 9 clues shown, now marked as seen')
    # 🗺️ postcards
    page.click('.tabs [data-tab="madrid"]'); time.sleep(0.4)
    pins = len(page.query_selector_all('.mmap .pin[data-id]:not(.lock)'))
    check(pins == 12, f'Madrid: 12 postcards for the places visited ({pins})')
    page.click('.mmap .pin[data-id="retiro"]'); time.sleep(0.6)
    check(page.evaluate('DBG.postcard') == 'retiro' and bool(page.query_selector('.pcard2 canvas')) and 'Retiro' in page.inner_text('.pcard2'), 'Madrid: a postcard shows its picture and caption')
    shot(page, 'x-03-madrid'); phone_shots(page, 'x-03-madrid')
    # 📔 Mi diario: write World 1 from Mis cosas, then read and copy it in Mis palabras
    page.click('.tabs [data-tab="diario"]'); time.sleep(0.4); shot(page, 'x-04-diario-empty')
    page.click('.dedit[data-w="1"]'); time.sleep(0.6); diario(page, 1); time.sleep(0.5)
    page.click('.dedit[data-w="3"]'); time.sleep(0.6); diario(page, 3); time.sleep(0.5)
    txt = page.inner_text('.dcard')
    check('Mohammed' in txt and 'palabras' in txt, 'Mi diario: the joined text with its word count')
    shot(page, 'x-05-diario'); phone_shots(page, 'x-05-diario')
    words = page.evaluate('Diario.full().words'); print('  diary words (W1+W3):', words)
    page.evaluate("Screens.words('map')"); time.sleep(0.4)
    check(bool(page.query_selector('.words .dcard')), 'Mis palabras: 📔 Mi diario card at the top')
    page.click('.wbtn.copy'); time.sleep(0.4)
    check('## Mi diario' in (page.evaluate('DBG.copied') or ''), 'Copiar para Claude includes Mi diario')
    # 🎧 Solo audio: text hidden, nothing in the save changes
    before = page.evaluate('JSON.stringify({h: SAVE.hero, c: SAVE.coins, o: SAVE.outfit, d: SAVE.done})')
    page.evaluate("Screens.cosas('escucha')"); time.sleep(0.4); shot(page, 'x-06-escucha')
    page.click('.lscene[data-ep="w1e3"]'); time.sleep(1.0)
    check(bool(page.query_selector('.dlg .say .rich.blur')), 'Solo audio: the text is hidden')
    page.click('.dlg .say .rich.blur'); time.sleep(0.2)
    check(not page.query_selector('.dlg .say .rich.blur'), 'Solo audio: tap the text to read it')
    shot(page, 'x-07-solo-audio'); phone_shots(page, 'x-07-solo-audio')
    advance(page, until=lambda: bool(page.query_selector('.panel.cosas')))
    check(bool(page.query_selector('.panel.cosas')) and page.evaluate('JSON.stringify({h: SAVE.hero, c: SAVE.coins, o: SAVE.outfit, d: SAVE.done})') == before, 'Solo audio: whole scene (with form and inputs) replayed, hero / coins / progress unchanged')
    page.click('.lscene[data-ep="w2e2"]'); time.sleep(0.8); page.click('.listenx'); time.sleep(0.4)
    check(bool(page.query_selector('.panel.cosas')) and not page.query_selector('#dlgroot .dlg'), 'Solo audio: ✕ Salir stops a scene')
    # speed: faster from World 5, 🐢 still slow
    check(page.evaluate('[1, 4, 5, 6, 8, 9].map(n => worldRate(n))') == [1, 1, 1.05, 1.08, 1.1, 1.1], 'worldRate: 1.0 in Worlds 1–4, faster from World 5')
    r = page.evaluate("""(() => { const o = Voice.say; const got = []; Voice.say = (t, op) => got.push(op && op.rate); const w = SAVE.world; SAVE.world = 5;
        Dialogue.run([{ w: 'n', es: 'Hola.', en: 'Hi.' }], () => {}); document.querySelector('.dlg .tools .tb[title=Slowly]').click(); document.querySelector('.dlg .next').click();
        Voice.say = o; SAVE.world = w; return got; })()""")
    check(r[:2] == [1.05, 0.75], f'World 5 voice a little faster, 🐢 still 0.75 ({r})')
    # 🗣️ Tu turno: hear, say it, hear again; off in settings
    page.evaluate("Dialogue.run([{ w: 'h', es: 'Me llamo {name}.', en: 'My name is {name}.', tu: 1 }], () => { window.__tu = 1; })")
    ok = until(page, '!!document.querySelector(".dlg .tuturno")', 15); shot(page, 'x-08-tuturno'); phone_shots(page, 'x-08-tuturno')
    check(ok and until(page, 'DBG.tu && DBG.tu.phase === "done"', 20), 'Tu turno: the line, a pause to say it aloud, the line again')
    page.click('.dlg .next'); time.sleep(0.3)
    page.evaluate("SAVE.settings.tu = false; Dialogue.run([{ w: 'h', es: 'Me llamo {name}.', en: '', tu: 1 }], () => {})"); time.sleep(4)
    check(not page.query_selector('.dlg .tuturno'), 'Tu turno: off in ⚙️ Ajustes')
    page.click('.dlg .next'); page.evaluate('SAVE.settings.tu = true; persist()'); time.sleep(0.3)
    # 📮 favours: all six, each pays once
    spent = {'w2f2': 2}
    for n, fids in ((1, ('w1f1', 'w1f2')), (2, ('w2f1', 'w2f2')), (3, ('w3f1', 'w3f2'))):
        page.evaluate(f'Screens.favores({n})'); time.sleep(0.4)
        if n == 1: shot(page, 'x-09-favores'); phone_shots(page, 'x-09-favores')
        for fid in fids:
            pay = page.evaluate(f'Favores.list({n}).find(f => f.id === "{fid}").pay'); c0 = page.evaluate('SAVE.coins')
            ok = favour(page, n, fid)
            check(ok and page.evaluate(f'SAVE.quests.{fid}.done === true') and page.evaluate('SAVE.coins') == c0 + pay - spent.get(fid, 0), f'favour {fid}: done, pays {pay} € once')
    c0 = page.evaluate('SAVE.coins'); page.evaluate('Screens.favores(1)'); time.sleep(0.3)
    favour(page, 1, 'w1f1')
    check(page.evaluate('SAVE.coins') == c0 and page.evaluate('SAVE.quests.w1f1.n') == 2, 'favour replay: playable again, pays nothing')
    page.close()

# ---------- 🔁 Repaso del día on a save from BEFORE spaced repetition (World 3 done, old 👍 counts, no SAVE.review) ----------
R_OLD = json.loads(json.dumps(W3_DONE))
R_OLD['exp'] = {str(i): 2 for i in range(0, 120)}                        # album words met in Worlds 1–3
R_OLD['words']['metro']['ok'] = 1; R_OLD['words']['hermano']['ok'] = 2   # old Repaso: 👍 once / "learned"
R_OLD['words']['faldas'] = {'w': 'faldas', 'en': 'skirts', 'n': 2, 'ok': 0, 'first': 1, 'last': 1, 'ctx': [{'es': '¡Perfecto! Mira: a la izquierda está la ropa de mujer: vestidos, faldas, blusas y zapatos de tacón.',
    'en': 'Perfect! Look: on the left there are women\'s clothes: dresses, skirts, blouses and high heels.', 'who': 'Marta', 'where': 'La tienda de ropa', 'wid': 'marta'}]}

def review(b):
    print('== Repaso del día (old save, spaced repetition)', flush=True)
    page = new_page(b)
    page.goto('file://' + str(ROOT / 'dist' / 'index.html'))
    old = json.dumps(R_OLD)
    page.evaluate(f"localStorage.setItem(SAVE_KEY, {json.dumps(old)})"); page.reload(); time.sleep(1.0)
    lost = page.evaluate("""(old => { const out = []; const walk = (a, b, p) => { for (const k of Object.keys(a)) { const q = p + '.' + k;
        if (a[k] && typeof a[k] === 'object') { if (!b || typeof b[k] !== 'object' || b[k] === null) out.push(q); else walk(a[k], b[k], q); }
        else if (!b || b[k] !== a[k]) out.push(q); } }; walk(old, SAVE, 'SAVE'); return out; })(""" + old + ")")
    check(not lost, 'old save: every old field kept, nothing reset ' + str(lost[:5]))
    box = page.evaluate("""(() => { const it = w => SAVE.review.items[reviewKey(w)] || {}; const t = today();
        return { hosp: [it('hospital').b, it('hospital').due - t], metro: [it('metro').b, it('metro').due - t], herm: [it('hermano').b, it('hermano').due - t], n: Object.keys(SAVE.review.items).length }; })()""")
    check(box['hosp'] == [0, 0] and box['metro'] == [1, 0] and box['herm'] == [2, 3], f'old 👍 counts migrated: 0 → box 0 today, 1 → box 1 today, learned → box 2 in 3 days {box}')
    page.evaluate('persist()'); page.reload(); time.sleep(0.8)
    check(page.evaluate('Object.keys(SAVE.review.items).length') == box['n'], 'review items survive a reload (migration runs once)')
    page.click('text=Jugar'); time.sleep(0.5); page.evaluate('Screens.map(3)'); time.sleep(0.4)
    node = page.inner_text('.node.repaso') if page.query_selector('.node.repaso') else ''
    check('Repaso del día' in node and '~5 min' in node, 'map: Repaso del día node with the number of words ' + node.replace('\n', ' '))
    shot(page, 'r-01-map'); phone_shots(page, 'r-01-map', portrait=True)
    # due words come first in later worlds' lines (ambient + favours)
    f = page.evaluate('getFocusWords(8).map(x => [x.key, x.due <= today()])')
    check(f and all(d for _, d in f[:3]), 'getFocusWords: due words first ' + str(f[:4]))
    page.evaluate("w3Ambient('w3retiro')")
    amb = page.evaluate('["w3amb0","w3amb1","w3amb2","w3amb3"].map(k => SCRIPTS[k] && SCRIPTS[k][0].hl || "")')
    check(any(amb), 'World 3 walkers bring back a due word ' + str(amb))
    page.evaluate("window.SAYS = []; const _s = Voice.say.bind(Voice); Voice.say = (t, o) => { SAYS.push([t, (o || {}).v]); return _s(t, o); }; 0")
    page.click('.node.repaso'); time.sleep(0.6)
    n = page.evaluate('DBG.rv.list.length')
    check(1 <= n <= 15, f'a round has at most 15 words ({n})')
    seen = []
    check(repaso(page, wrong_first=True, seen=seen, shots='r-02'), 'Repaso del día reaches the end screen')
    shop = [r for r in seen if r['key'] == page.evaluate("reviewKey('faldas')")]
    check(shop and shop[0]['stage'] == 'shop', 'a World 3 word (La tienda de ropa) shows the shop, not the classroom ' + str(shop[:1]))
    album = [r for r in seen if r['key'].startswith('v') and r['sentence'] and not page.evaluate(f"!!tapsByItem()[{json.dumps(r['key'])}]")]
    check(album and all(r['clip'] for r in album), f'never-tapped album words come back in a recorded sentence ({len(album)} cards)')
    says = page.evaluate('SAYS')
    check(album and any(s[0] == album[0]['text'] and s[1] == album[0]['v'] for s in says), "…said in the speaker's voice " + (album[0]['text'] if album else ''))
    ups = page.evaluate('(keys => keys.map(k => (SAVE.review.items[k] || {}).b))(' + json.dumps([r['key'] for r in seen[1:]]) + ')')
    check(all(u is not None and u >= 1 for u in ups), '👍 moves every other word up a box ' + str(ups[:8]))
    shot(page, 'r-03-end'); phone_shots(page, 'r-03-end', portrait=True)
    page.click('.repasofin button.big'); time.sleep(0.4)
    check('Repaso hecho' in page.inner_text('.node.repaso'), 'map: Repaso hecho after the round')
    shot(page, 'r-04-map-done')
    # the schedule over the next days
    q1 = page.evaluate('DBG.dayShift = 1; reviewQueue(99)'); q3 = page.evaluate('DBG.dayShift = 3; reviewQueue(99)')
    check(seen[0]['key'] in q1, 'tomorrow: the 🤔 word is due again')
    check(page.evaluate("reviewKey('hermano')") in q3 and page.evaluate("reviewKey('hermano')") not in q1, 'old "learned" word comes back in 3 days, not before')
    page.evaluate('DBG.dayShift = 0')
    # Mis palabras + Copiar para Claude
    page.evaluate("Screens.words('map')"); time.sleep(0.4)
    check('Próximo repaso' in page.inner_text('.wlist'), 'Mis palabras: each word shows its next review')
    shot(page, 'r-05-mis-palabras'); phone_shots(page, 'r-05-mis-palabras', portrait=True)
    page.click('.wbtn.copy'); time.sleep(0.5)
    md = page.evaluate('DBG.copied || ""')
    check('## 🔁 Repaso del día' in md and 'Cajas (0–5)' in md and 'Más difíciles' in md and '| Repaso |' in md, 'Copiar para Claude: review status included')
    lost = page.evaluate("""(old => { const out = []; const walk = (a, b, p) => { for (const k of Object.keys(a)) { const q = p + '.' + k;
        if (k === 'n' || k === 'last' || k === 'ctx' || k === 'exp' || k === 'en' || k === 'w') continue;
        if (a[k] && typeof a[k] === 'object') { if (!b || typeof b[k] !== 'object' || b[k] === null) out.push(q); else walk(a[k], b[k], q); }
        else if (!b || b[k] !== a[k]) out.push(q); } }; walk(old, SAVE, 'SAVE'); return out; })(""" + old + ")")
    check(not lost, 'after a full review: progress, coins, outfit and old word fields still there ' + str(lost[:5]))
    page.close()

arg = sys.argv[sys.argv.index('--world') + 1] if '--world' in sys.argv else None
with sync_playwright() as p:
    # Playwright's own Chromium if installed (playwright install chromium), else the installed Google Chrome
    try: b = p.chromium.launch()
    except Exception: b = p.chromium.launch(channel='chrome')
    for n, fn in (('1', world1), ('2', world2), ('3', world3), ('4', world4), ('5', world5), ('x', extras), ('r', review)):   # --world x = extras, r = Repaso del día, both on an old save
        if arg is None or arg == n: fn(b)
    b.close()
print('ERRORS', len(errors)); [print(' ', e) for e in errors[:20]]
print('CHECKS FAILED', len(fails)); [print(' ', f) for f in fails]
sys.exit(1 if errors or fails else 0)

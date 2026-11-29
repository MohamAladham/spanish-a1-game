// ===== main.js: episode runner + boot =====
'use strict';
const Episodes = {
  cur: null, where: '',   // current episode id + its name ("La calle"): saved with every tapped word
  start(id) {
    const w = worldOf(id), ep = w && w.episodes.find(e => e.id === id);
    if (!ep) return;
    SAVE.world = w.n;
    this.cur = id; this.where = ep.es;
    UI.clear(); Form.hide(); Perfil.hide();
    ep.play(() => {
      const first = !SAVE.done[id];
      SAVE.done[id] = true; grantEpisodeClues(id); persist(); Form.hide(); Perfil.hide();
      if (!$('.panel.gem')) Screens.map();
      if (first) UI.toast('🎉 ¡Episodio completado!<br><small>Episode complete</small>', 2200);
    });
  },
  runInline(name, done) {
    const prev = Game.scene, st = { bg: Stage.bg, cast: Stage.cast.slice(), board: Stage.board };
    INLINE[name](() => {
      UI.clear();
      Stage.bg = st.bg; Stage.cast = st.cast; Stage.board = st.board;
      Game.scene = prev; Game.keys.clear();
      $('#pad').classList.toggle('show', !!(prev && prev.pad));
      if (prev && prev.resume) prev.resume();
      done();
    });
  },
};
window.addEventListener('load', () => {
  loadSave(); Voice.init(); UI.init(); Game.init();
  Screens.title();
  setTimeout(() => { if ($('.panel.title')) Screens.title(); }, 800); // refresh voice line once voices load
});

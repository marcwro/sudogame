
// The Journey saga: one connected story per map style, defined in saga-kids.js, saga-fantasy.js and saga-cyber.js.
// English and Polish; other languages fall back to English.
// Values: kids = kindness, giving, good manners, following your dream.
//         fantasy = self-worth, showing your strengths, perseverance, reaching your goal.
//         cyber = digging deeper, the best (not the first) solution, thinking outside the box, cleverness.
// Per land: n = strength/value name, m = moral, intro, s = 5 scenes shown BEFORE each level (first time),
// w = 5 outcome lines shown after the level is completed (they lead into the next level),
// fin = land finale, gift = reward the player keeps. Per style: again = beats for repeated boards ({q} = quest),
// praise = praise lines ({n} = boards finished in the Journey).
// New lands must add one entry to every style and language here.
const SAGA = {
kids: SAGA_KIDS,
fantasy: SAGA_FANTASY,
cyber: SAGA_CYBER
};
// Helpers used by the app.
function sagaOf(st) { const s = SAGA[st] || SAGA.kids; return s[LANG] || s.en; }
function sagaLand(st, wi) { const a = sagaOf(st).lands; return a[wi] || a[a.length - 1]; }
function sceneText(st, wi, l) { return sagaLand(st, wi).s[l] || ''; }
// The saga replaces the older titles, intros, endings, land intros and morals of STORY.
for (const st in SAGA) for (const lang in SAGA[st]) {
  const g = SAGA[st][lang], s = STORY[st] && STORY[st][lang];
  if (!s) continue;
  s.title = g.title; s.intro = g.intro; s.end = g.end;
  g.lands.forEach((L, i) => { if (s.r[i]) { s.r[i].m = L.m; s.r[i].intro = L.intro; if (L.q) s.r[i].q = L.q; } });
}
// The stories were rewritten: languages without a translation use the English one.
for (const st in SAGA) for (const lang in STORY[st]) if (!SAGA[st][lang]) {
  const g = SAGA[st].en, s = STORY[st][lang];
  s.title = g.title; s.intro = g.intro; s.end = g.end;
  g.lands.forEach((L, i) => { if (s.r[i]) { s.r[i].m = L.m; s.r[i].intro = L.intro; if (L.q) s.r[i].q = L.q; } });
}

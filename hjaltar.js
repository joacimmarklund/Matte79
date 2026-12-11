/* hjaltar.js – startsidan "Matematikens hjältar": porträtt, svävande formler, demos och spel. */
'use strict';

function portratt(u, storlek) {
  storlek = storlek || 110;
  var h = u.harf || '#3f2a1e', s = '';
  s += '<svg viewBox="0 0 100 100" width="' + storlek + '" height="' + storlek + '" aria-hidden="true">';
  s += '<defs><clipPath id="cl' + u.id + storlek + '"><circle cx="50" cy="50" r="47"/></clipPath></defs>';
  s += '<circle cx="50" cy="50" r="48" fill="' + u.bak + '" stroke="#fff" stroke-width="2"/>';
  s += '<g clip-path="url(#cl' + u.id + storlek + ')">';
  if (u.har === 'lang' || u.har === 'peruk') s += '<path d="M28 40 Q26 75 33 82 L67 82 Q74 75 72 40 Z" fill="' + h + '"/>';
  if (u.har === 'peruk') s += '<circle cx="30" cy="62" r="8" fill="' + h + '"/><circle cx="70" cy="62" r="8" fill="' + h + '"/><circle cx="29" cy="74" r="7" fill="' + h + '"/><circle cx="71" cy="74" r="7" fill="' + h + '"/>';
  s += '<path d="M10 104 Q12 74 50 72 Q88 74 90 104 Z" fill="' + u.klader + '"/>';
  if (u.krage) s += '<path d="M38 74 L50 84 L62 74 Q56 78 50 78 Q44 78 38 74 Z" fill="#fff"/>';
  s += '<rect x="44" y="58" width="12" height="16" rx="4" fill="' + u.hud + '"/>';
  if (u.har === 'knut') s += '<circle cx="50" cy="20" r="9" fill="' + h + '"/>';
  s += '<ellipse cx="50" cy="44" rx="16" ry="19" fill="' + u.hud + '"/>';
  if (u.har === 'lockig') { for (var i = 0; i < 9; i++) { var a = Math.PI * (1.05 + i * 0.11); s += '<circle cx="' + (50 + 17 * Math.cos(a)).toFixed(1) + '" cy="' + (42 + 19 * Math.sin(a)).toFixed(1) + '" r="6" fill="' + h + '"/>'; } }
  if (u.har === 'kort' || u.har === 'lang' || u.har === 'knut' || u.har === 'peruk') s += '<path d="M33 42 Q32 22 50 22 Q68 22 67 42 Q62 30 50 30 Q38 30 33 42 Z" fill="' + h + '"/>';
  if (u.har === 'skallig') s += '<path d="M33 44 Q32 36 35 34 L37 46 Z" fill="' + h + '"/><path d="M67 44 Q68 36 65 34 L63 46 Z" fill="' + h + '"/>';
  if (u.har === 'turban') s += '<path d="M32 38 Q30 18 50 18 Q70 18 68 38 Q60 32 50 33 Q40 32 32 38 Z" fill="' + (u.turf || '#f8fafc') + '" stroke="#cbd5e1" stroke-width="1"/><path d="M36 26 Q50 32 64 24" stroke="#cbd5e1" fill="none"/>';
  if (u.har === 'mossa') s += '<path d="M33 40 Q32 26 50 26 Q68 26 67 40 Q60 36 50 36 Q40 36 33 40 Z" fill="' + h + '"/><path d="M30 32 Q30 14 50 14 Q72 14 72 30 Q60 26 50 26 Q38 26 30 32 Z" fill="' + u.mossf + '"/>';
  if (u.skagg) s += '<path d="M34 46 Q35 70 50 72 Q65 70 66 46 Q62 56 50 57 Q38 56 34 46 Z" fill="' + (u.skaggf || h) + '"/>';
  if (u.mustasch) s += '<path d="M42 53 Q50 49 58 53 Q50 52 42 53 Z" fill="' + h + '" stroke="' + h + '" stroke-width="2"/><path d="M48 60 L52 60 L50 66 Z" fill="' + h + '"/>';
  s += '<circle cx="44" cy="44" r="1.8" fill="#1f2937"/><circle cx="56" cy="44" r="1.8" fill="#1f2937"/>';
  if (!u.skagg) s += '<path d="M45 53 Q50 56 55 53" stroke="#7c2d12" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  s += '</g></svg>';
  return s;
}

var KUB = { v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], s: 6, n: 'kub' };
var TETRA = { v: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], e: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], s: 4, n: 'tetraeder' };
var OKTA = { v: [[1.4, 0, 0], [-1.4, 0, 0], [0, 1.4, 0], [0, -1.4, 0], [0, 0, 1.4], [0, 0, -1.4]], e: [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]], s: 8, n: 'oktaeder' };
var PYR = { v: [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1], [0, -1.2, 0]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]], s: 5, n: 'kvadratisk pyramid' };

var HJALTAR = [
  { id: 'pythagoras', namn: 'Pythagoras', ar: 'ca 570–495 f.Kr.', plats: 'Samos och Kroton (Grekland/Italien)', fodd: -570, lek: '3.7',
    form: 'a^2 + b^2 = c^2', kort: 'Satsen om rätvinkliga trianglar',
    bio: 'Pythagoras grundade en skola där matematik, musik och filosofi hörde ihop. Pythagoréerna trodde att "allt är tal" och upptäckte bland annat sambandet mellan tonhöjd och strängars längd. Satsen som bär hans namn var känd i Babylonien långt tidigare, men hans skola förknippas med att den bevisades. Pythagoréerna upptäckte också – till sin förskräckelse – att diagonalen i en kvadrat inte kan skrivas som ett bråk.',
    u: { hud: '#e8b98f', har: 'lockig', harf: '#d6d3d1', skagg: true, klader: '#f5f5f4', bak: '#fde68a' },
    demo: { txt: 'Ändra kateterna – kvadraternas areor visar satsen.', r: [{ id: 'a', namn: 'a', min: 1, max: 6, steg: 0.5, v: 3 }, { id: 'b', namn: 'b', min: 1, max: 6, steg: 0.5, v: 4 }], h: 320,
      rita: function (c, s, h) { var k = 24, A = [250, 180], B = [250 + s.b * k, 180], C = [250, 180 - s.a * k], dx = B[0] - C[0], dy = B[1] - C[1];
        h.poly([A, B, [B[0], B[1] + s.b * k], [A[0], A[1] + s.b * k]], 'rgba(234,88,12,.3)', F.or); h.poly([A, C, [C[0] - s.a * k, C[1]], [A[0] - s.a * k, A[1]]], 'rgba(37,99,235,.3)', F.bl);
        h.poly([C, B, [B[0] + dy, B[1] - dx], [C[0] + dy, C[1] - dx]], 'rgba(22,163,74,.3)', F.gr); h.poly([A, B, C], '#fff', F.mork, 3);
        h.T(fmt(s.a * s.a), A[0] - s.a * k / 2, A[1] - s.a * k / 2 + 5, { a: 'center', f: 'bold 14px system-ui' }); h.T(fmt(s.b * s.b), A[0] + s.b * k / 2, A[1] + s.b * k / 2 + 5, { a: 'center', f: 'bold 14px system-ui' });
        h.T(fmt(s.a * s.a + s.b * s.b), (C[0] + B[0] + dy) / 2, (C[1] + B[1] - dx) / 2 + 5, { a: 'center', f: 'bold 14px system-ui' }); },
      text: function (s) { return '$' + fm(s.a * s.a) + ' + ' + fm(s.b * s.b) + ' = ' + fm(s.a * s.a + s.b * s.b) + '$ &nbsp; ⇒ &nbsp; $c \\approx ' + fm(Math.sqrt(s.a * s.a + s.b * s.b), 3) + '$'; } } },
  { id: 'euklides', namn: 'Euklides', ar: 'verksam ca 300 f.Kr.', plats: 'Alexandria (Egypten)', fodd: -320, lek: '1.8',
    form: '\\text{SGD}(a, b) = \\text{SGD}(b,\\ r)', kort: 'Euklides algoritm och primtalen',
    bio: 'Euklides skrev Elementa, en samling i tretton böcker som samlade grekernas geometri och talteori. Han byggde allt på några få grundantaganden och bevisade sedan sats efter sats. Elementa användes som lärobok i över 2 000 år. Där finns beviset för att det finns oändligt många primtal och algoritmen för att hitta största gemensamma delaren – en av de äldsta algoritmer som fortfarande används.',
    u: { hud: '#e0ac80', har: 'kort', harf: '#57534e', skagg: true, klader: '#93c5fd', bak: '#bfdbfe' },
    demo: { txt: 'Euklides algoritm som bild: fyll rektangeln med så stora kvadrater som möjligt. Den minsta kvadraten har sidan SGD(a, b).', r: [{ id: 'a', namn: 'a', min: 4, max: 60, v: 42 }, { id: 'b', namn: 'b', min: 2, max: 40, v: 15 }], h: 300,
      rita: function (c, s, h) { var a = Math.max(s.a, s.b), b = Math.min(s.a, s.b), k = Math.min(600 / a, 280 / b), x = 20, y = 10, w = a, hh = b, cols = ['#93c5fd', '#fdba74', '#86efac', '#f9a8d4', '#c4b5fd', '#fde68a'], i = 0, vag = true;
        while (w > 0 && hh > 0 && i < 60) { if (w >= hh) { h.rect(x, y, hh * k, hh * k, cols[i % 6], '#334155'); x += hh * k; w -= hh; } else { h.rect(x, y, w * k, w * k, cols[i % 6], '#334155'); y += w * k; hh -= w; } i++; } },
      text: function (s) { var a = Math.max(s.a, s.b), b = Math.min(s.a, s.b), st = []; while (b) { st.push(a + ' = ' + Math.floor(a / b) + '\\cdot ' + b + ' + ' + a % b); var t = a % b; a = b; b = t; } return '$' + st.join('$<br>$') + '$<br><b>SGD = ' + a + '</b>'; } } },
  { id: 'arkimedes', namn: 'Arkimedes', ar: 'ca 287–212 f.Kr.', plats: 'Syrakusa (Sicilien)', fodd: -287, lek: '3.4',
    form: '3\\tfrac{10}{71} < \\pi < 3\\tfrac{1}{7}', kort: 'Fångade π mellan två månghörningar',
    bio: 'Arkimedes var antikens kanske största matematiker och uppfinnare. Han räknade ut areor och volymer med metoder som påminner om dagens integralkalkyl, beskrev hävstångens princip och upptäckte lagen om lyftkraft i vätskor – enligt legenden i badet, varpå han ropade "Heureka!". Genom att räkna på 96-hörningar innanför och utanför en cirkel visade han hur stort π är.',
    u: { hud: '#e2b48c', har: 'skallig', harf: '#e7e5e4', skagg: true, skaggf: '#e7e5e4', klader: '#fca5a5', bak: '#fecaca' },
    demo: { txt: 'Öka antalet hörn och se hur π fångas in mellan den inre och den yttre månghörningen.', r: [{ id: 'n', namn: 'Antal hörn', min: 3, max: 96, v: 6 }], h: 300,
      rita: function (c, s, h) { var cx = 150, cy = 150, r = 125, n = s.n, R2 = r / Math.cos(Math.PI / n), ut = [], inn = []; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n - Math.PI / 2; inn.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); ut.push([cx + R2 * Math.cos(a + Math.PI / n), cy + R2 * Math.sin(a + Math.PI / n)]); }
        h.poly(ut, 'rgba(234,88,12,.08)', F.or, 2); h.cir(cx, cy, r, null, F.mork, 2); h.poly(inn, 'rgba(37,99,235,.1)', F.bl, 2);
        h.T(fmt(n * Math.sin(Math.PI / n), 5) + ' < π < ' + fmt(n * Math.tan(Math.PI / n), 5), 320, 150, { f: 'bold 17px system-ui' }); },
      text: function (s) { return 'Arkimedes använde 96 hörn – utan räknare!'; } } },
  { id: 'hypatia', namn: 'Hypatia', ar: 'ca 355–415', plats: 'Alexandria (Egypten)', fodd: 355, lek: '4.7',
    form: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1', kort: 'Lärare i matematik och astronomi',
    bio: 'Hypatia var dotter till matematikern Theon och blev själv en av sin tids mest ansedda lärare i Alexandria. Hon undervisade i matematik, astronomi och filosofi och skrev kommentarer till viktiga verk, bland annat om Diofantos ekvationer och om kägelsnitt – kurvor som ellipser, parabler och hyperbler. Hon är den första kvinnliga matematiker vi känner till med säkerhet.',
    u: { hud: '#d9a37a', har: 'knut', harf: '#292524', klader: '#c4b5fd', bak: '#ddd6fe' },
    demo: { txt: 'En ellips – ett av kägelsnitten. För varje punkt P på ellipsen är summan av avstånden till de två brännpunkterna alltid lika stor!', r: [{ id: 'a', namn: 'a', min: 3, max: 7, steg: 0.5, v: 6 }, { id: 'b', namn: 'b', min: 1, max: 6, steg: 0.5, v: 3.5 }, { id: 't', namn: 'Punkten P', min: 0, max: 360, v: 60, vis: function (v) { return v + '°'; } }], h: 300,
      rita: function (c, s, h) { h.vy(-8, 8, -4.5, 4.5); h.rut(1, 1, false); var a = Math.max(s.a, s.b), b = Math.min(s.a, s.b), f = Math.sqrt(a * a - b * b), t = s.t * Math.PI / 180, px = a * Math.cos(t), py = b * Math.sin(t);
        c.beginPath(); for (var i = 0; i <= 200; i++) { var u = i / 200 * 2 * Math.PI; var X = h.X(a * Math.cos(u)), Y = h.Y(b * Math.sin(u)); if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.strokeStyle = F.li; c.lineWidth = 3; c.stroke();
        h.lin(-f, 0, px, py, F.or, 2); h.lin(f, 0, px, py, F.bl, 2); h.pk(-f, 0, F.mork, 'F₁'); h.pk(f, 0, F.mork, 'F₂'); h.pk(px, py, F.rd, 'P'); },
      text: function (s) { var a = Math.max(s.a, s.b), b = Math.min(s.a, s.b), f = Math.sqrt(a * a - b * b), t = s.t * Math.PI / 180, px = a * Math.cos(t), py = b * Math.sin(t), d1 = Math.hypot(px + f, py), d2 = Math.hypot(px - f, py); return '$' + fm(d1, 2) + ' + ' + fm(d2, 2) + ' = ' + fm(d1 + d2, 2) + ' = 2a$'; } } },
  { id: 'brahmagupta', namn: 'Brahmagupta', ar: '598–ca 668', plats: 'Indien', fodd: 598, lek: '1.2',
    form: 'a - (-b) = a + b', kort: 'Regler för noll och negativa tal',
    bio: 'Brahmagupta var astronom och matematiker i Indien. I sin bok från år 628 behandlade han nollan som ett tal i sig och skrev ner regler för att räkna med den och med negativa tal, som han beskrev som skulder. Han skrev till exempel att en skuld minus noll är en skuld och att en skuld gånger en skuld blir en tillgång. Hans arbete fick stor betydelse för hur talsystemet utvecklades.',
    u: { hud: '#a86b45', har: 'kort', harf: '#1c1917', skagg: true, klader: '#fdba74', bak: '#ffedd5' },
    demo: { txt: 'Positiva tal är tillgångar och negativa tal är skulder. Att dra bort en skuld gör dig rikare!', r: [{ id: 'a', namn: 'a', min: -8, max: 8, v: 3 }, { id: 'b', namn: 'b', min: -8, max: 8, v: -4 }], h: 150,
      rita: function (c, s, h) { var X = h.tallinje(-16, 16, 100, 2, 20), r = s.a - s.b; h.pil(X(0), 50, X(s.a), 50, F.bl, 3); h.pil(X(s.a), 75, X(r), 75, F.or, 3); h.cir(X(r), 100, 7, F.rd); h.T(fmt(r), X(r), 135, { a: 'center', f: 'bold 15px system-ui', c: F.rd }); },
      text: function (s) { return '$' + pn(s.a) + ' - ' + pn(s.b) + ' = ' + fm(s.a - s.b) + '$' + (s.b < 0 ? ' – att ta bort skulden ' + (-s.b) + ' ökar värdet!' : ''); } } },
  { id: 'alkhwarizmi', namn: 'al-Khwarizmi', ar: 'ca 780–850', plats: 'Bagdad', fodd: 780, lek: '2.4',
    form: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}', kort: 'Algebrans fader',
    bio: 'Muhammad ibn Musa al-Khwarizmi arbetade vid Visdomens hus i Bagdad, ett centrum för vetenskap där grekiska och indiska texter översattes och utvecklades. Hans bok om <i>al-jabr</i> – att återställa balansen i en ekvation – har gett namn åt algebran. Hans bok om de indiska siffrorna spred positionssystemet, och hans latiniserade namn Algoritmi har gett oss ordet <i>algoritm</i>.',
    u: { hud: '#b07850', har: 'turban', harf: '#1c1917', skagg: true, klader: '#86efac', bak: '#dcfce7' },
    demo: { txt: 'Lös ekvationen med balansmetoden: gör samma sak på båda sidor.', init: function (s) { s.a = 3; s.b = 4; s.c = 19; }, k: [{ t: '−1 på båda sidor', f: function (s) { if (s.b > 0) { s.b--; s.c--; } } }, { t: 'Dela båda sidor med a', f: function (s) { if (s.b === 0 && s.a > 1) { s.c /= s.a; s.a = 1; } } }, { t: 'Ny ↻', f: function (s) { s.a = R(2, 3); var x = R(1, 4); s.b = R(1, 5); s.c = s.a * x + s.b; } }], h: 200,
      rita: function (c, s, h) { h.L(80, 150, 560, 150, '#334155', 6); h.poly([[320, 150], [300, 190], [340, 190]], '#64748b'); var i, x = 90; for (i = 0; i < s.a; i++) { h.rect(x, 95, 44, 55, '#7c3aed'); h.T('x', x + 22, 130, { a: 'center', c: '#fff', f: 'bold 18px system-ui' }); x += 50; } for (i = 0; i < s.b; i++) h.rect(x + (i % 3) * 20, 130 - Math.floor(i / 3) * 20, 18, 18, '#f59e0b', '#b45309'); for (i = 0; i < s.c; i++) h.rect(390 + (i % 8) * 20, 130 - Math.floor(i / 8) * 20, 18, 18, '#f59e0b', '#b45309'); },
      text: function (s) { return '<span style="font-size:1.2rem">$' + (s.a === 1 ? '' : s.a) + 'x' + (s.b ? ' + ' + s.b : '') + ' = ' + s.c + '$</span>' + (s.a === 1 && !s.b ? ' <b style="color:#16a34a">Löst!</b>' : ''); } } },
  { id: 'fibonacci', namn: 'Leonardo Fibonacci', ar: 'ca 1170–1250', plats: 'Pisa (Italien)', fodd: 1170, lek: '1.1',
    form: 'F_n = F_{n-1} + F_{n-2}', kort: 'Spred siffrorna 0–9 i Europa',
    bio: 'Leonardo från Pisa, senare kallad Fibonacci, växte upp i Nordafrika där han lärde sig de indisk-arabiska siffrorna. I boken Liber Abaci (1202) visade han européerna hur mycket enklare det var att räkna med dem än med romerska siffror. I boken finns ett problem om kaniner som förökar sig – det ger talföljden 1, 1, 2, 3, 5, 8, 13, … där varje tal är summan av de två föregående.',
    u: { hud: '#e8b98f', har: 'mossa', harf: '#78350f', mossf: '#dc2626', klader: '#fca5a5', bak: '#fee2e2' },
    demo: { txt: 'Kvadrater med Fibonaccitalen som sidor bildar en spiral. Kvoten mellan två tal närmar sig gyllene snittet, 1,618…', r: [{ id: 'n', namn: 'Antal kvadrater', min: 2, max: 10, v: 7 }], h: 320,
      rita: function (c, s, h) { var f = [1, 1]; while (f.length < s.n) f.push(f[f.length - 1] + f[f.length - 2]); var minx = 0, miny = 0, maxx = 1, maxy = 1, rutor = [[0, 0, 1]];
        for (var i = 1; i < s.n; i++) { var z = f[i], d = i % 4, r; if (d === 1) r = [maxx, miny, z]; else if (d === 2) r = [maxx - z, maxy, z]; else if (d === 3) r = [minx - z, maxy - z, z]; else r = [minx, miny - z, z]; rutor.push(r); minx = Math.min(minx, r[0]); miny = Math.min(miny, r[1]); maxx = Math.max(maxx, r[0] + z); maxy = Math.max(maxy, r[1] + z); }
        var k = Math.min(600 / (maxx - minx), 300 / (maxy - miny)), cols = ['#fde68a', '#fca5a5', '#93c5fd', '#86efac', '#c4b5fd', '#fdba74'];
        rutor.forEach(function (r, i) { h.rect(10 + (r[0] - minx) * k, 10 + (maxy - r[1] - r[2]) * k, r[2] * k, r[2] * k, cols[i % 6], '#334155'); if (r[2] * k > 18) h.T(String(r[2]), 10 + (r[0] - minx + r[2] / 2) * k, 15 + (maxy - r[1] - r[2] / 2) * k, { a: 'center', f: 'bold 13px system-ui' }); }); },
      text: function (s) { var f = [1, 1]; while (f.length < s.n) f.push(f[f.length - 1] + f[f.length - 2]); return f.join(', ') + ' &nbsp; Kvot: $\\frac{' + f[f.length - 1] + '}{' + f[f.length - 2] + '} \\approx ' + fm(f[f.length - 1] / f[f.length - 2], 4) + '$'; } } },
  { id: 'descartes', namn: 'René Descartes', ar: '1596–1650', plats: 'Frankrike, Nederländerna och Stockholm', fodd: 1596, lek: '4.4',
    form: 'y = kx + m', kort: 'Koordinatsystemets upphovsman',
    bio: 'Descartes var filosof och matematiker – känd för meningen "Jag tänker, alltså finns jag". I La Géométrie (1637) förenade han geometri och algebra: punkter kunde beskrivas med tal och kurvor med ekvationer. Därför kallas koordinatsystemet ibland för det kartesiska. Han dog i Stockholm 1650, där han hade bjudits in av drottning Kristina.',
    u: { hud: '#e8c39e', har: 'lang', harf: '#292524', mustasch: true, klader: '#1f2937', krage: true, bak: '#e5e7eb' },
    demo: { txt: 'En rät linje beskrivs av en ekvation. Ändra k och m!', r: [{ id: 'k', namn: 'k', min: -3, max: 3, steg: 0.5, v: 1 }, { id: 'm', namn: 'm', min: -5, max: 5, v: 2 }], h: 300,
      rita: function (c, s, h) { h.vy(-8, 8, -6, 6); h.rut(1, 1); h.fn(function (x) { return s.k * x + s.m; }, F.bl, 3); h.pk(0, s.m, F.rd, '(0, ' + s.m + ')'); },
      text: function (s) { return '$y = ' + lin(s.k, s.m).replace(/\./g, '{,}') + '$'; } } },
  { id: 'pascal', namn: 'Blaise Pascal', ar: '1623–1662', plats: 'Frankrike', fodd: 1623, lek: '5.1',
    form: '\\tbinom{n}{k} = \\tbinom{n-1}{k-1} + \\tbinom{n-1}{k}', kort: 'Sannolikhetslärans grundare',
    bio: 'Pascal var ett underbarn som som tonåring byggde en av de första mekaniska räknemaskinerna för att hjälpa sin far med skatteberäkningar. 1654 brevväxlade han med Pierre de Fermat om hazardspel, och de lade då grunden till sannolikhetsläran. Talmönstret där varje tal är summan av de två ovanför kallas Pascals triangel, även om det var känt långt tidigare i Kina, Indien och Persien.',
    u: { hud: '#ecc9a5', har: 'lang', harf: '#57534e', klader: '#374151', krage: true, bak: '#e0e7ff' },
    demo: { txt: 'Pascals triangel. Rad n visar på hur många sätt man kan få 0, 1, 2, … krona när man singlar slant n gånger.', r: [{ id: 'n', namn: 'Antal rader', min: 3, max: 11, v: 7 }], h: 320,
      rita: function (c, s, h) { var rad = [1], w = 52, y = 26; for (var r = 0; r < s.n; r++) { var x0 = 320 - r * w / 2; rad.forEach(function (v, i) { h.cir(x0 + i * w, y, 19, r === s.n - 1 ? '#fbcfe8' : '#e0e7ff', '#6366f1', 1.5); h.T(String(v), x0 + i * w, y + 5, { a: 'center', f: (v > 99 ? '11' : '14') + 'px system-ui' }); }); var ny = [1]; for (var j = 1; j < rad.length; j++) ny.push(rad[j - 1] + rad[j]); ny.push(1); rad = ny; y += 29; } },
      text: function (s) { var rad = [1]; for (var r = 1; r < s.n; r++) { var ny = [1]; for (var j = 1; j < rad.length; j++) ny.push(rad[j - 1] + rad[j]); ny.push(1); rad = ny; } var tot = Math.pow(2, s.n - 1); return 'Med ' + (s.n - 1) + ' myntkast finns $2^{' + (s.n - 1) + '} = ' + tot + '$ utfall. P(exakt ' + Math.floor((s.n - 1) / 2) + ' krona) $= \\frac{' + rad[Math.floor((s.n - 1) / 2)] + '}{' + tot + '} \\approx ' + fm(rad[Math.floor((s.n - 1) / 2)] / tot, 3) + '$'; } } },
  { id: 'euler', namn: 'Leonhard Euler', ar: '1707–1783', plats: 'Schweiz, S:t Petersburg och Berlin', fodd: 1707, lek: '3.2',
    form: 'H - K + S = 2', kort: 'Historiens mest produktiva matematiker',
    bio: 'Euler skrev mer matematik än nästan någon annan – hans samlade verk fyller över 70 band. Han fortsatte arbeta även efter att han blivit nästan helt blind. Många beteckningar vi använder i dag kommer från honom, till exempel $f(x)$ för funktioner och $\\pi$ för cirkelns konstant. Han upptäckte att antalet hörn minus kanter plus sidoytor alltid blir 2 för kroppar med plana sidor.',
    u: { hud: '#ecc9a5', har: 'peruk', harf: '#e7e5e4', klader: '#7c2d12', krage: true, bak: '#fed7aa' },
    demo: { txt: 'Vrid kroppen och räkna hörn (H), kanter (K) och sidoytor (S).', r: [{ id: 'k', namn: 'Kropp', min: 0, max: 3, v: 0, vis: function (v) { return [KUB, TETRA, OKTA, PYR][v].n; } }, { id: 'v', namn: 'Vrid', min: 0, max: 360, v: 30, vis: function (v) { return v + '°'; } }], h: 280,
      rita: function (c, s, h) { var K = [KUB, TETRA, OKTA, PYR][s.k], a = s.v * Math.PI / 180, b = 0.4; var p = K.v.map(function (q) { var x = q[0] * Math.cos(a) + q[2] * Math.sin(a), z = -q[0] * Math.sin(a) + q[2] * Math.cos(a), y = q[1] * Math.cos(b) - z * Math.sin(b), z2 = q[1] * Math.sin(b) + z * Math.cos(b); return [320 + x * 85, 140 + y * 85, z2]; });
        K.e.forEach(function (e) { var A = p[e[0]], B = p[e[1]], bak = (A[2] + B[2]) / 2 > 0; h.L(A[0], A[1], B[0], B[1], bak ? '#94a3b8' : F.tu, 3, bak ? [6, 5] : null); }); p.forEach(function (q) { h.cir(q[0], q[1], 6, F.rd); }); },
      text: function (s) { var K = [KUB, TETRA, OKTA, PYR][s.k]; return '$' + K.v.length + ' - ' + K.e.length + ' + ' + K.s + ' = ' + (K.v.length - K.e.length + K.s) + '$'; } } },
  { id: 'gauss', namn: 'Carl Friedrich Gauss', ar: '1777–1855', plats: 'Tyskland', fodd: 1777, lek: '7.2',
    form: '1 + 2 + \\ldots + n = \\frac{n(n+1)}{2}', kort: 'Matematikernas furste',
    bio: 'Enligt en berättelse fick Gauss som barn i uppgift att addera alla tal från 1 till 100 – och svarade 5050 nästan direkt. Han såg att 1 + 100, 2 + 99, 3 + 98 … alla blir 101, och att det finns 50 sådana par. Som vuxen gjorde han stora upptäckter i talteori, statistik, astronomi och om magnetism. Normalfördelningskurvan kallas ofta gaussisk efter honom.',
    u: { hud: '#ecc9a5', har: 'kort', harf: '#f5f5f4', klader: '#1e3a8a', krage: true, bak: '#dbeafe' },
    demo: { txt: 'Två trappor med 1 + 2 + … + n klossar bildar en rektangel med n · (n + 1) klossar. En trappa är hälften av det!', r: [{ id: 'n', namn: 'n', min: 2, max: 20, v: 8 }], h: 300,
      rita: function (c, s, h) { var n = s.n, k = Math.min(28, 280 / n, 560 / (n + 1)); for (var r = 0; r < n; r++) for (var j = 0; j <= n; j++) { var blå = j <= r; h.rect(30 + j * k, 290 - (r + 1) * k, k - 2, k - 2, blå ? '#60a5fa' : '#fdba74'); } },
      text: function (s) { return '$1 + 2 + \\ldots + ' + s.n + ' = \\frac{' + s.n + '\\cdot ' + (s.n + 1) + '}{2} = ' + s.n * (s.n + 1) / 2 + '$'; } } },
  { id: 'lovelace', namn: 'Ada Lovelace', ar: '1815–1852', plats: 'England', fodd: 1815, lek: '7.1',
    form: 'x \\leftarrow x + 1', kort: 'Skrev det första publicerade datorprogrammet',
    bio: 'Ada Lovelace samarbetade med uppfinnaren Charles Babbage, som ritade en mekanisk räknemaskin – den analytiska maskinen. 1843 publicerade hon omfattande anteckningar om maskinen, med en algoritm för att räkna ut så kallade Bernoullital. Den räknas ofta som det första publicerade datorprogrammet. Hon förutsåg också att maskiner som denna skulle kunna hantera mer än tal, till exempel musik.',
    u: { hud: '#f0d0b0', har: 'lang', harf: '#3f2a1e', klader: '#9d174d', bak: '#fce7f3' },
    demo: { txt: 'Följ en algoritm steg för steg. Programmet summerar kvadrattal: 1² + 2² + 3² + …', init: function (s) { s.i = 0; s.sum = 0; s.logg = []; }, k: [{ t: 'Nästa steg ▶', f: function (s) { if (s.i < 8) { s.i++; s.sum += s.i * s.i; s.logg.push('i = ' + s.i + ', summa = ' + s.sum); } } }, { t: 'Börja om ↺', f: function (s) { s.i = 0; s.sum = 0; s.logg = []; } }],
      text: function (s) { return '<pre class="kodvisning">summa = 0\nfor i in range(1, 9):\n    summa = summa + i**2\nprint(summa)</pre>' + (s.logg.length ? '<pre class="pyut">' + s.logg.join('\n') + (s.i === 8 ? '\n→ programmet skriver ut ' + s.sum : '') + '</pre>' : ''); } } },
  { id: 'nightingale', namn: 'Florence Nightingale', ar: '1820–1910', plats: 'England (född i Florens)', fodd: 1820, lek: '5.5',
    form: '\\bar{x} = \\frac{x_1 + x_2 + \\ldots + x_n}{n}', kort: 'Räddade liv med statistik',
    bio: 'Florence Nightingale är känd som sjukvårdens pionjär, men hon var också en skicklig statistiker. Under Krimkriget på 1850-talet samlade hon data som visade att de flesta soldater dog av sjukdomar som gick att förebygga – inte av stridsskador. Hon presenterade siffrorna i egna, slagkraftiga diagram och fick politikerna att förbättra hygienen. 1858 blev hon den första kvinnliga medlemmen i Royal Statistical Society.',
    u: { hud: '#f0d0b0', har: 'knut', harf: '#78350f', klader: '#111827', krage: true, bak: '#d1fae5' },
    demo: { txt: 'Ett "rosdiagram" i Nightingales anda (påhittade exempeldata). Varje sektor är en månad. Välj från vilken månad hygienen förbättras och se hur dödsfallen i sjukdom (blått) minskar.', r: [{ id: 'm', namn: 'Bättre hygien från månad', min: 1, max: 12, v: 7 }], h: 320,
      rita: function (c, s, h) { var sj = [10, 14, 22, 30, 38, 46, 50, 48, 42, 36, 30, 24], st = [6, 8, 7, 9, 10, 8, 7, 6, 8, 9, 7, 6], cx = 170, cy = 160;
        for (var i = 0; i < 12; i++) { var v = i + 1 >= s.m ? sj[i] * 0.25 : sj[i], a0 = -Math.PI / 2 + i * Math.PI / 6, a1 = a0 + Math.PI / 6; h.bage(cx, cy, Math.sqrt(v) * 20, a0, a1, 'rgba(59,130,246,.55)', '#1e3a8a'); h.bage(cx, cy, Math.sqrt(st[i]) * 20, a0, a1, 'rgba(239,68,68,.75)', '#7f1d1d'); }
        h.rect(360, 100, 16, 16, 'rgba(59,130,246,.55)'); h.T('Sjukdom', 384, 113); h.rect(360, 130, 16, 16, 'rgba(239,68,68,.75)'); h.T('Stridsskador', 384, 143); h.T('Arean visar antalet', 360, 180, { c: '#64748b', f: '13px system-ui' }); },
      text: function (s) { var sj = [10, 14, 22, 30, 38, 46, 50, 48, 42, 36, 30, 24], tot = 0, fore = 0; sj.forEach(function (v, i) { tot += i + 1 >= s.m ? v * 0.25 : v; fore += v; }); return 'Medelvärde per månad (sjukdom): före åtgärd $' + fm(fore / 12, 1) + '$, med åtgärd $' + fm(tot / 12, 1) + '$'; } } },
  { id: 'kovalevskaja', namn: 'Sofia Kovalevskaja', ar: '1850–1891', plats: 'Ryssland, Tyskland och Stockholm', fodd: 1850, lek: '3.8',
    form: 'v = \\frac{360°}{n}', kort: 'Professor i Stockholm',
    bio: 'Sofia Kovalevskaja fick inte studera vid universitet i Ryssland eftersom hon var kvinna. Hon studerade privat i Tyskland och tog doktorsexamen 1874. 1889 blev hon professor vid Stockholms högskola – en av de första kvinnorna i världen med en sådan tjänst. Hennes mest kända arbete handlade om hur en snurra roterar, och det belönades med det franska Bordinpriset 1888.',
    u: { hud: '#f0d0b0', har: 'lockig', harf: '#3f2a1e', klader: '#4c1d95', krage: true, bak: '#ede9fe' },
    demo: { txt: 'Rotation och symmetri: vrid stjärnan. När den ser likadan ut igen lyser den grönt.', r: [{ id: 'n', namn: 'Antal uddar', min: 3, max: 10, v: 5 }, { id: 'v', namn: 'Vridning', min: 0, max: 360, v: 20, vis: function (v) { return v + '°'; } }], h: 280,
      rita: function (c, s, h) { var cx = 200, cy = 140, n = s.n, p = [], q = [], rot = s.v * Math.PI / 180; for (var i = 0; i < 2 * n; i++) { var a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? 50 : 120; q.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); p.push([cx + r * Math.cos(a + rot), cy + r * Math.sin(a + rot)]); }
        var st = 360 / n, rest = ((s.v % st) + st) % st, ok = rest < 0.5 || st - rest < 0.5; h.poly(q, null, '#cbd5e1', 2); h.poly(p, ok ? 'rgba(22,163,74,.35)' : 'rgba(124,58,237,.25)', ok ? F.gr : F.li, 3); h.cir(p[0][0], p[0][1], 6, F.rd);
        h.T('Minsta vridning: ' + fmt(st, 1) + '°', 380, 130, { f: 'bold 15px system-ui' }); if (ok) h.T('Ser likadan ut ✓', 380, 160, { c: F.gr, f: 'bold 15px system-ui' }); },
      text: function (s) { return '$v = \\frac{360°}{' + s.n + '} = ' + fm(360 / s.n, 1) + '°$'; } } }
];

/* ---------- Bygg sidan ---------- */
function byggStartsida() {
  sidram('Start');
  var flyt = document.getElementById('flyt');
  HJALTAR.forEach(function (p, i) {
    var f = document.createElement('button');
    f.className = 'flytformel'; f.type = 'button'; f.setAttribute('data-k', p.id);
    f.setAttribute('aria-label', 'Formel av ' + p.namn);
    f.innerHTML = '$' + p.form + '$';
    var pos = FLYTPOS[i % FLYTPOS.length];
    f.style.left = (pos[0] + Math.random() * 2) + '%';
    f.style.top = (pos[1] + Math.random() * 2) + '%';
    f.style.animationDuration = (7 + Math.random() * 6) + 's';
    f.style.animationDelay = (-Math.random() * 6) + 's';
    f.addEventListener('mouseenter', function () { markera(p.id, true); });
    f.addEventListener('mouseleave', function () { markera(p.id, false); });
    f.addEventListener('click', function () { oppna(p.id); });
    flyt.appendChild(f);
  });
  var g = document.getElementById('galleri');
  HJALTAR.slice().sort(function (a, b) { return a.fodd - b.fodd; }).forEach(function (p) {
    var k = document.createElement('button');
    k.className = 'hkort'; k.type = 'button'; k.id = 'kort-' + p.id;
    k.innerHTML = portratt(Object.assign({ id: p.id }, p.u), 104) + '<span class="hnamn">' + p.namn + '</span><span class="har">' + p.ar + '</span><span class="hkortt">' + p.kort + '</span><span class="hform">$' + p.form + '$</span>';
    k.addEventListener('click', function () { oppna(p.id); });
    k.addEventListener('mouseenter', function () { markera(p.id, true); });
    k.addEventListener('mouseleave', function () { markera(p.id, false); });
    g.appendChild(k);
  });
  document.getElementById('modguide').innerHTML = MODULER.map(function (m) {
    var n = LEKTIONER_ANTAL[m.n - 1];
    return '<a class="minimod" href="kurs.html#m' + m.n + '" style="border-top:5px solid ' + m.f + '"><span style="font-size:1.6rem">' + m.ikon + '</span><b>' + m.t + '</b><small>' + n + ' lektioner</small></a>';
  }).join('');
  tex(document.body);
  document.getElementById('stang').addEventListener('click', stang);
  document.getElementById('dialog').addEventListener('click', function (e) { if (e.target.id === 'dialog') stang(); });
  document.getElementById('dialog').addEventListener('close', function () { if (location.hash) history.replaceState(null, '', location.pathname + location.search); });
  document.getElementById('foreg').addEventListener('click', function () { bladdra(-1); });
  document.getElementById('nast').addEventListener('click', function () { bladdra(1); });
  spel();
  var hash = location.hash.slice(1);
  if (hash && HJALTAR.some(function (p) { return p.id === hash; })) setTimeout(function () { oppna(hash); }, 200);
}
var LEKTIONER_ANTAL = [8, 7, 8, 7, 6, 4, 3];
var FLYTPOS = [[60, 5], [78, 9], [66, 19], [80, 27], [66, 36], [74, 41], [62, 50], [79, 58], [60, 68], [72, 74], [3, 80], [22, 86], [40, 80], [76, 88]];
function markera(id, pa) {
  document.querySelectorAll('[data-k="' + id + '"]').forEach(function (e) { e.classList.toggle('lyser', pa); });
  var k = document.getElementById('kort-' + id); if (k) k.classList.toggle('lyser', pa);
}
var aktuell = null;
function oppna(id) {
  var p = HJALTAR.filter(function (x) { return x.id === id; })[0]; if (!p) return;
  aktuell = id;
  var d = document.getElementById('dialog');
  document.getElementById('dinnehall').innerHTML =
    '<div class="dhuvud">' + portratt(Object.assign({ id: p.id + 'd' }, p.u), 120) + '<div><h2 style="margin:0">' + p.namn + '</h2><div class="har">' + p.ar + ' · ' + p.plats + '</div>' +
    '<div class="dform">$$' + p.form + '$$</div></div></div><p>' + p.bio + '</p><h3>Prova själv</h3><div id="demo"></div>' +
    '<p style="margin-top:14px"><a class="knapp" href="lektion.html?id=' + p.lek + '">Till lektionen ' + p.lek + ' →</a></p>';
  if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  tex(document.getElementById('dinnehall'));
  widget(document.getElementById('demo'), p.demo);
  history.replaceState(null, '', '#' + id);
}
function stang() { var d = document.getElementById('dialog'); if (d.close) d.close(); else d.removeAttribute('open'); }
function bladdra(steg) {
  var lista = HJALTAR.slice().sort(function (a, b) { return a.fodd - b.fodd; });
  var i = lista.findIndex(function (p) { return p.id === aktuell; });
  oppna(lista[(i + steg + lista.length) % lista.length].id);
  document.getElementById('dialog').scrollTop = 0;
}

/* ---------- Spelet "Vem är vem?" ---------- */
function spel() {
  var el = document.getElementById('spel'), poang = 0, omg = 0, ordning = SH(HJALTAR);
  function runda() {
    if (omg >= 10) {
      el.innerHTML = '<p style="font-size:1.3rem">Du fick <b>' + poang + ' av 10</b> rätt! ' + (poang >= 9 ? '🏆' : poang >= 6 ? '👏' : '💪') + '</p><button class="knapp" type="button" id="igen">Spela igen</button>';
      document.getElementById('igen').addEventListener('click', function () { poang = 0; omg = 0; ordning = SH(HJALTAR); runda(); });
      return;
    }
    var ratt = ordning[omg % ordning.length], alt = SH([ratt].concat(SH(HJALTAR.filter(function (p) { return p !== ratt; })).slice(0, 3)));
    el.innerHTML = '<div class="spelinfo">Fråga ' + (omg + 1) + ' av 10 · Poäng: ' + poang + '</div><div class="spelform">$$' + ratt.form + '$$</div><p>Vem förknippas med formeln?</p><div class="spelalt"></div><div class="spelsvar"></div>';
    var box = el.querySelector('.spelalt');
    alt.forEach(function (p) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'spelknapp';
      b.innerHTML = portratt(Object.assign({ id: p.id + 's' + omg }, p.u), 48) + '<span>' + p.namn + '</span>';
      b.addEventListener('click', function () {
        box.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        var ok = p === ratt; if (ok) poang++;
        b.classList.add(ok ? 'ratt' : 'fel');
        if (!ok) box.querySelectorAll('button')[alt.indexOf(ratt)].classList.add('ratt');
        el.querySelector('.spelsvar').innerHTML = (ok ? '✅ Rätt! ' : '❌ Det var ' + ratt.namn + '. ') + ratt.kort + '. <button class="knapp liten" type="button" id="vidare">Nästa →</button>';
        document.getElementById('vidare').addEventListener('click', function () { omg++; runda(); });
      });
      box.appendChild(b);
    });
    tex(el);
  }
  runda();
}

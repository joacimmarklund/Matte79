/* Modul 5 – Sannolikhet och statistik */
function medel(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
function median(a) { var b = a.slice().sort(function (x, y) { return x - y; }), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; }
function lista(a) { return a.map(function (x) { return fmt(x); }).join(', '); }

L({
  id: '5.1', t: 'Sannolikhet', ak: 7, lgr: ['S1'], m: 'pascal',
  ing: 'Hur stor är chansen? Sannolikhetslära började med frågor om spel – och används i dag för allt från väderprognoser till försäkringar.',
  g: `<p>Ett slumpförsök har olika möjliga <b>utfall</b>. En <b>händelse</b> är ett eller flera utfall. Om alla utfall är lika sannolika gäller:</p>
<p>$$P(\\text{händelse}) = \\frac{\\text{antal gynnsamma utfall}}{\\text{antal möjliga utfall}}$$</p>
<p>När man kastar en tärning är $P(\\text{sexa}) = \\frac{1}{6}$ och $P(\\text{jämnt tal}) = \\frac{3}{6} = \\frac{1}{2}$.</p>
<ul><li>Sannolikheten är alltid mellan 0 (omöjligt) och 1 (säkert). Den kan skrivas som bråk, decimaltal eller procent.</li>
<li><b>Komplementhändelsen</b> är att händelsen inte inträffar: $P(\\text{inte A}) = 1 - P(A)$.</li></ul>
<h3>Likformig och olikformig sannolikhet</h3>
<p>Vid <b>likformig</b> sannolikhet är alla utfall lika sannolika (tärning, mynt). Vid <b>olikformig</b> sannolikhet är de inte det – till exempel om ett häftstift landar på spetsen eller ryggen. Då uppskattar man sannolikheten med <b>relativ frekvens</b> från många försök:</p>
<p>$$\\text{relativ frekvens} = \\frac{\\text{antal gånger händelsen inträffade}}{\\text{antal försök}}$$</p>
<div class="tips">Blaise Pascal och Pierre de Fermat lade grunden till sannolikhetsläran 1654 när de brevväxlade om hur insatsen i ett avbrutet spel skulle delas.</div>`,
  ex: [
    { q: 'En påse har 3 röda, 5 blå och 2 gula kulor. Du drar en kula. Hur stor är sannolikheten att den är blå?', l: '$P(\\text{blå}) = \\frac{5}{10} = \\frac{1}{2} = 50\\,\\%$' },
    { q: 'Sannolikheten att det regnar i morgon är 0,3. Hur stor är sannolikheten att det inte regnar?', l: '$1 - 0{,}3 = 0{,}7$' },
    { q: 'Ett häftstift kastades 200 gånger och landade på spetsen 74 gånger. Uppskatta sannolikheten.', l: '$\\frac{74}{200} = 0{,}37$' }
  ],
  u: {
    txt: 'Kasta en tärning många gånger. Ju fler kast, desto närmare $\\frac{1}{6} \\approx 16{,}7\\,\\%$ hamnar den relativa frekvensen för varje utfall.',
    init: function (s) { s.f = [0, 0, 0, 0, 0, 0]; s.n = 0; },
    k: [{ t: 'Kasta 1', f: function (s) { s.f[R(0, 5)]++; s.n++; } }, { t: 'Kasta 10', f: function (s) { for (var i = 0; i < 10; i++) s.f[R(0, 5)]++; s.n += 10; } }, { t: 'Kasta 100', f: function (s) { for (var i = 0; i < 100; i++) s.f[R(0, 5)]++; s.n += 100; } }, { t: 'Kasta 1000', f: function (s) { for (var i = 0; i < 1000; i++) s.f[R(0, 5)]++; s.n += 1000; } }, { t: 'Nollställ', f: function (s) { s.f = [0, 0, 0, 0, 0, 0]; s.n = 0; } }],
    h: 280,
    rita: function (c, s, h) {
      var y6 = 240 - 240 * (1 / 6) / 0.4;
      for (var i = 0; i < 6; i++) { var rf = s.n ? s.f[i] / s.n : 0, x = 60 + i * 90; h.rect(x, 240 - Math.min(rf, 0.4) / 0.4 * 220, 60, Math.min(rf, 0.4) / 0.4 * 220, '#f472b6', '#be185d'); h.T(String(i + 1), x + 30, 262, { a: 'center', f: 'bold 16px system-ui' }); h.T(fmt(rf * 100, 1) + ' %', x + 30, 240 - Math.min(rf, 0.4) / 0.4 * 220 - 6, { a: 'center', f: '12px system-ui' }); }
      h.L(40, y6, 620, y6, F.bl, 2, [6, 4]); h.T('1/6', 600, y6 - 6, { c: F.bl, f: 'bold 12px system-ui' });
      h.L(40, 240, 620, 240, '#334155', 1.5);
    },
    text: function (s) { return 'Antal kast: <b>' + s.n + '</b>' + (s.n ? ' &nbsp; Antal: ' + s.f.join(', ') : ''); }
  },
  ov: [
    [function () { var r = R(1, 8), b = R(1, 8), g = R(1, 8), farg = P(['röd', 'blå', 'gul']), n = { 'röd': r, 'blå': b, 'gul': g }[farg]; return { q: 'En påse har ' + r + ' röda, ' + b + ' blå och ' + g + ' gula kulor. Du drar en kula utan att titta. Hur stor är sannolikheten att den är ' + farg + '? Svara i bråkform.', a: [n, r + b + g], typ: 'brak', l: '$P = \\frac{' + n + '}{' + (r + b + g) + '}' + (gcd(n, r + b + g) > 1 ? ' = ' + fr(n, r + b + g) : '') + '$' }; },
    function () { var t = P([['en sexa', 1], ['ett jämnt tal', 3], ['ett tal större än 4', 2], ['minst en trea', 4], ['ett primtal', 3], ['en etta eller en tvåa', 2]]); return { q: 'Du kastar en vanlig tärning. Hur stor är sannolikheten att få ' + t[0] + '? Svara i bråkform.', a: [t[1], 6], typ: 'brak', l: t[1] + ' gynnsamma av 6 möjliga: $' + fr(t[1], 6) + '$' }; },
    function () { var p = R(5, 95); return { q: 'Sannolikheten att en händelse inträffar är ' + p + ' %. Hur stor är sannolikheten att den <b>inte</b> inträffar? Svara i procent.', a: 100 - p, enh: '%', l: '$100\\,\\% - ' + p + '\\,\\% = ' + (100 - p) + '\\,\\%$' }; }],
    [function () { var n = P([50, 100, 200, 250, 400, 500]), k = R(Math.round(n * 0.2), Math.round(n * 0.7)); return { q: 'Ett häftstift kastades ' + n + ' gånger och landade på ryggen ' + k + ' gånger. Uppskatta sannolikheten att det landar på ryggen. Svara i decimalform.', a: k / n, l: 'Relativ frekvens: $\\frac{' + k + '}{' + n + '} = ' + fm(k / n) + '$' }; },
    function () { var t = P([['ett hjärter', 13], ['ett ess', 4], ['en röd kung', 2], ['ett klätt kort (knekt, dam eller kung)', 12], ['spader ess', 1]]); return { q: 'Du drar ett kort ur en vanlig kortlek med 52 kort. Hur stor är sannolikheten att få ' + t[0] + '? Svara i bråkform.', a: [t[1], 52], typ: 'brak', l: '$\\frac{' + t[1] + '}{52} = ' + fr(t[1], 52) + '$' }; },
    function () { var r = R(2, 9), b = R(2, 9); return { q: 'En påse har ' + r + ' röda och ' + b + ' blå kulor. Hur stor är sannolikheten att <b>inte</b> dra en röd kula? Svara i bråkform.', a: [b, r + b], typ: 'brak', l: '$1 - \\frac{' + r + '}{' + (r + b) + '} = ' + fr(b, r + b) + '$' }; }],
    [function () { var n = P([60, 120, 300, 600, 1200]); return { q: 'Du kastar en tärning ' + n + ' gånger. Ungefär hur många sexor kan du förvänta dig?', a: n / 6, l: '$\\frac{1}{6}\\cdot ' + n + ' = ' + n / 6 + '$' }; },
    function () { var r = R(2, 6), x = R(2, 12); var b = x; var tot = r + b; return { q: 'En påse innehåller ' + r + ' röda kulor och några blå. Sannolikheten att dra en röd är $' + fr(r, tot) + '$. Hur många blå kulor finns det?', a: b, l: 'Totalt finns $' + tot + '$ kulor (eftersom $' + fr(r, tot) + ' = \\frac{' + r + '}{' + tot + '}$), alltså $' + tot + ' - ' + r + ' = ' + b + '$ blå.', t: 'Förläng bråket så att täljaren blir ' + r + '.' }; },
    function () { var t = P([['Om man har fått krona fem gånger i rad är chansen större att få klave nästa gång.', 'Falskt'], ['Sannolikheten för en händelse kan aldrig vara större än 1.', 'Sant'], ['Om P(A) = 0,4 så är P(inte A) = 0,6.', 'Sant'], ['Vid olikformig sannolikhet är alla utfall lika sannolika.', 'Falskt'], ['Ju fler försök man gör, desto närmare den verkliga sannolikheten brukar den relativa frekvensen hamna.', 'Sant']]); return { q: 'Sant eller falskt? ' + t[0], alt: ['Sant', 'Falskt'], blanda: false, a: t[1], l: t[1] === 'Sant' ? 'Påståendet stämmer.' : 'Påståendet stämmer inte. ' + (t[0].indexOf('krona') >= 0 ? 'Myntet minns inte tidigare kast – chansen är fortfarande 1/2.' : '') }; }]
  ],
  f: ['$P = \\frac{\\text{gynnsamma}}{\\text{möjliga}}$', '$0 \\le P \\le 1$', '$P(\\text{inte A}) = 1 - P(A)$', 'Relativ frekvens = antal / antal försök'],
  o: { 'sannolikhet': 'Ett mått på hur troligt något är, mellan 0 och 1.', 'utfall': 'Ett möjligt resultat av ett slumpförsök.', 'händelse': 'Ett eller flera utfall.', 'komplementhändelse': 'Att en händelse inte inträffar.', 'relativ frekvens': 'Andelen gånger något inträffat i en serie försök.', 'likformig sannolikhet': 'Alla utfall är lika sannolika.' }
});

L({
  id: '5.2', t: 'Kombinatorik', ak: 8, lgr: ['S1'],
  ing: 'På hur många sätt kan man klä sig, välja en meny eller ställa sig i kö? Kombinatorik är konsten att räkna möjligheter smart.',
  g: `<h3>Multiplikationsprincipen</h3>
<p>Om ett val kan göras på $a$ sätt och ett annat val på $b$ sätt, kan båda valen göras på $a\\cdot b$ sätt.</p>
<p>3 tröjor och 4 byxor ger $3\\cdot 4 = 12$ olika klädkombinationer.</p>
<h3>Ordna i rad – permutationer</h3>
<p>På hur många sätt kan 4 personer ställa sig i en kö? Första platsen: 4 val, andra: 3, tredje: 2, fjärde: 1.</p>
<p>$$4\\cdot 3\\cdot 2\\cdot 1 = 24 = 4!$$</p>
<p>$n!$ läses "n fakultet".</p>
<h3>Med upprepning</h3>
<p>En kod med 4 siffror (0–9) där samma siffra får användas flera gånger: $10\\cdot 10\\cdot 10\\cdot 10 = 10\\,000$ koder.</p>
<h3>Välja ut – ordningen spelar ingen roll</h3>
<p>Om 5 personer skakar hand med varandra en gång: varje person skakar hand med 4, men varje handskakning räknas då två gånger: $\\frac{5\\cdot 4}{2} = 10$.</p>`,
  ex: [
    { q: 'En restaurang har 3 förrätter, 5 varmrätter och 2 efterrätter. Hur många olika trerättersmenyer finns det?', l: '$3\\cdot 5\\cdot 2 = 30$' },
    { q: 'På hur många sätt kan guld, silver och brons delas ut bland 8 löpare?', l: '$8\\cdot 7\\cdot 6 = 336$' },
    { q: 'Hur många matcher spelas om 6 lag möter varandra en gång?', l: '$\\frac{6\\cdot 5}{2} = 15$' }
  ],
  u: {
    txt: 'Hur många olika klädkombinationer finns det? Varje ruta är en kombination.',
    r: [{ id: 't', namn: 'Tröjor', min: 1, max: 5, v: 3 }, { id: 'b', namn: 'Byxor', min: 1, max: 4, v: 2 }, { id: 's', namn: 'Skor', min: 1, max: 3, v: 2 }], h: 330,
    rita: function (c, s, h) {
      var tf = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7'], bf = ['#1e3a8a', '#78716c', '#0f172a', '#92400e'], sf = ['#f97316', '#ffffff', '#64748b'];
      var n = s.t * s.b * s.s, kol = Math.min(12, n), w = 600 / kol, rad = 0;
      for (var i = 0; i < n; i++) {
        var ti = Math.floor(i / (s.b * s.s)), bi = Math.floor(i / s.s) % s.b, si = i % s.s, x = 20 + (i % kol) * w, y = 10 + Math.floor(i / kol) * 64;
        h.rect(x + 8, y, w - 22, 22, tf[ti], '#0f172a', 1); h.rect(x + 12, y + 22, w - 30, 24, bf[bi], '#0f172a', 1); h.rect(x + 8, y + 46, w - 22, 8, sf[si], '#0f172a', 1);
      }
    },
    text: function (s) { return '$' + s.t + '\\cdot ' + s.b + '\\cdot ' + s.s + ' = ' + s.t * s.b * s.s + '$ kombinationer'; }
  },
  ov: [
    [function () { var a = R(2, 6), b = R(2, 6), c = R(2, 4); return { q: 'En restaurang har ' + a + ' förrätter, ' + b + ' varmrätter och ' + c + ' efterrätter. Hur många olika trerättersmenyer kan man välja?', a: a * b * c, l: '$' + a + '\\cdot ' + b + '\\cdot ' + c + ' = ' + a * b * c + '$' }; },
    function () { var a = R(2, 8), b = R(2, 6); return { q: 'Du har ' + a + ' tröjor och ' + b + ' par byxor. Hur många olika kombinationer av en tröja och ett par byxor finns det?', a: a * b, l: '$' + a + '\\cdot ' + b + ' = ' + a * b + '$' }; }],
    [function () { var n = R(3, 7); var f = 1; for (var i = 2; i <= n; i++) f *= i; return { q: 'På hur många olika sätt kan ' + n + ' personer ställa sig i en kö?', a: f, l: '$' + n + '! = ' + Array.from({ length: n }, function (_, i) { return n - i; }).join('\\cdot ') + ' = ' + f + '$' }; },
    function () { var n = R(3, 5), b = P([2, 10]); return { q: 'En kod består av ' + n + ' tecken där varje tecken är ' + (b === 10 ? 'en siffra 0–9' : '0 eller 1') + '. Samma tecken får användas flera gånger. Hur många olika koder finns det?', a: Math.pow(b, n), l: '$' + b + '^' + n + ' = ' + fm(Math.pow(b, n)) + '$' }; },
    function () { var n = R(4, 10); return { q: 'Guld, silver och brons ska delas ut bland ' + n + ' deltagare. På hur många sätt kan det ske?', a: n * (n - 1) * (n - 2), l: '$' + n + '\\cdot ' + (n - 1) + '\\cdot ' + (n - 2) + ' = ' + n * (n - 1) * (n - 2) + '$' }; }],
    [function () { var n = R(4, 12); return { q: n + ' personer hälsar på varandra genom att skaka hand – alla skakar hand med alla en gång. Hur många handskakningar blir det?', a: n * (n - 1) / 2, l: '$\\frac{' + n + '\\cdot ' + (n - 1) + '}{2} = ' + n * (n - 1) / 2 + '$', t: 'Varje person skakar hand med ' + (n - 1) + ' andra, men då räknas varje handskakning två gånger.' }; },
    function () { var n = R(4, 8), k = 2; return { q: 'I en klass ska ' + k + ' elever av ' + n + ' väljas till elevråd (ordningen spelar ingen roll). Hur många olika par kan väljas?', a: n * (n - 1) / 2, l: '$\\frac{' + n + '\\cdot ' + (n - 1) + '}{2} = ' + n * (n - 1) / 2 + '$' }; },
    function () { var bok = R(3, 6), s = R(2, 4); return { q: 'En registreringsskylt har ' + s + ' bokstäver följda av 3 siffror. Det finns ' + (bok === 3 ? 23 : 23) + ' bokstäver att välja bland. Hur många olika skyltar finns det?', a: Math.pow(23, s) * 1000, l: '$23^' + s + '\\cdot 10^3 = ' + fm(Math.pow(23, s) * 1000) + '$' }; }]
  ],
  f: ['Multiplikationsprincipen: $a\\cdot b$ sätt', '$n! = n\\cdot(n-1)\\cdot\\ldots\\cdot 2\\cdot 1$', 'Med upprepning: $(\\text{antal val})^{\\text{antal platser}}$', 'Par utan ordning: $\\frac{n(n-1)}{2}$'],
  o: { 'kombinatorik': 'Läran om att räkna antal möjligheter.', 'multiplikationsprincipen': 'Antalet kombinationer av oberoende val är produkten av antalet möjligheter.', 'permutation': 'En ordning av föremål.', 'fakultet': 'n! = n·(n−1)·…·1.' }
});

L({
  id: '5.3', t: 'Flerstegsförsök och träddiagram', ak: 9, lgr: ['S1'],
  ing: 'Två tärningar, två dragningar, två matcher – när slumpen sker i flera steg hjälper träddiagrammet dig att hålla ordning.',
  g: `<p>Ett <b>träddiagram</b> visar alla möjliga utfall i ett försök med flera steg. På varje gren skrivs sannolikheten.</p>
<ul><li><b>Multiplicera</b> sannolikheterna längs en väg för att få sannolikheten för den vägen.</li>
<li><b>Addera</b> sannolikheterna för olika vägar som ger samma händelse.</li></ul>
<p><b>Exempel:</b> Två myntkast. $P(\\text{krona, krona}) = \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}$.</p>
<h3>Med och utan återläggning</h3>
<p>En påse har 3 röda och 2 blå kulor. Du drar två kulor.</p>
<ul><li><b>Med återläggning</b>: $P(\\text{röd, röd}) = \\frac{3}{5}\\cdot\\frac{3}{5} = \\frac{9}{25}$</li>
<li><b>Utan återläggning</b>: $P(\\text{röd, röd}) = \\frac{3}{5}\\cdot\\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$</li></ul>
<h3>Minst en</h3>
<p>Ofta är det lättast att räkna med komplementet: $P(\\text{minst en sexa på två kast}) = 1 - P(\\text{ingen sexa}) = 1 - \\frac{5}{6}\\cdot\\frac{5}{6} = \\frac{11}{36}$.</p>`,
  ex: [
    { q: 'Du kastar två tärningar. Hur stor är sannolikheten att få två sexor?', l: '$\\frac{1}{6}\\cdot\\frac{1}{6} = \\frac{1}{36}$' },
    { q: 'En påse har 4 röda och 6 gröna kulor. Du drar två utan återläggning. Sannolikheten för två gröna?', l: '$\\frac{6}{10}\\cdot\\frac{5}{9} = \\frac{30}{90} = \\frac{1}{3}$' }
  ],
  u: {
    txt: 'Träddiagram för två dragningar ur en påse. Välj antal kulor och om kulan läggs tillbaka.',
    r: [{ id: 'r', namn: 'Röda kulor', min: 1, max: 8, v: 3 }, { id: 'b', namn: 'Blå kulor', min: 1, max: 8, v: 2 }, { id: 'm', namn: 'Återläggning', min: 0, max: 1, v: 0, vis: function (v) { return v ? 'med' : 'utan'; } }], h: 320,
    rita: function (c, s, h) {
      var n = s.r + s.b, m = s.m;
      function brak(a, b) { return a + '/' + b; }
      var p1 = [[s.r, n, 'R', F.rd], [s.b, n, 'B', F.bl]];
      var y1 = [90, 230], x0 = 40, x1 = 220, x2 = 420;
      h.cir(x0, 160, 6, '#334155');
      p1.forEach(function (p, i) {
        h.L(x0, 160, x1, y1[i], p[3], 2.5); h.T(brak(p[0], p[1]), (x0 + x1) / 2 - 10, (160 + y1[i]) / 2 + (i ? 18 : -6), { f: 'bold 13px system-ui', c: p[3] });
        h.cir(x1, y1[i], 13, p[3]); h.T(p[2], x1, y1[i] + 5, { a: 'center', c: '#fff', f: 'bold 13px system-ui' });
        var rr = s.r - (m ? 0 : (i === 0 ? 1 : 0)), bb = s.b - (m ? 0 : (i === 1 ? 1 : 0)), nn = m ? n : n - 1;
        [[rr, nn, 'R', F.rd], [bb, nn, 'B', F.bl]].forEach(function (q, j) {
          var y2 = y1[i] + (j ? 38 : -38);
          h.L(x1 + 13, y1[i], x2, y2, q[3], 2); h.T(brak(q[0], q[1]), (x1 + x2) / 2, (y1[i] + y2) / 2 + (j ? 16 : -6), { f: '12px system-ui', c: q[3] });
          h.cir(x2, y2, 11, q[3]); h.T(q[2], x2, y2 + 4, { a: 'center', c: '#fff', f: 'bold 12px system-ui' });
          h.T(p[2] + q[2] + ':  ' + brak(p[0] * q[0], p[1] * q[1]) + (q[1] ? ' ≈ ' + fmt(p[0] * q[0] / (p[1] * q[1]) * 100, 1) + ' %' : ''), x2 + 22, y2 + 5, { f: '13px system-ui' });
        });
      });
    },
    text: function (s) { var n = s.r + s.b, a = s.m ? s.r * s.r : s.r * (s.r - 1), d = s.m ? n * n : n * (n - 1); return 'P(två röda) $= \\frac{' + s.r + '}{' + n + '}\\cdot\\frac{' + (s.m ? s.r : s.r - 1) + '}{' + (s.m ? n : n - 1) + '} = ' + fr(a, d) + '$'; }
  },
  ov: [
    [function () { var t = P([['två krona när du singlar slant två gånger', 1, 4], ['två sexor med två tärningar', 1, 36], ['krona och sedan en sexa (slant och sedan tärning)', 1, 12], ['tre krona i rad med ett mynt', 1, 8]]); return { q: 'Hur stor är sannolikheten att få ' + t[0] + '? Svara i bråkform.', a: [t[1], t[2]], typ: 'brak', l: 'Multiplicera längs vägen: $' + fr(t[1], t[2]) + '$' }; },
    function () { var a = P([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), b = P([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.9]); return { q: 'Sannolikheten att Lag A vinner sin match är ' + fmt(a) + ' och att Lag B vinner sin (en annan match) är ' + fmt(b) + '. Hur stor är sannolikheten att båda vinner? Svara i decimalform.', a: rund(a * b, 4), l: '$' + fm(a) + '\\cdot ' + fm(b) + ' = ' + fm(a * b) + '$' }; }],
    [function () { var r = R(2, 6), b = R(2, 6), n = r + b; return { q: 'En påse har ' + r + ' röda och ' + b + ' blå kulor. Du drar en kula, lägger tillbaka den och drar igen. Hur stor är sannolikheten att båda är röda? Svara i bråkform.', a: [r * r, n * n], typ: 'brak', l: '$\\frac{' + r + '}{' + n + '}\\cdot\\frac{' + r + '}{' + n + '} = ' + fr(r * r, n * n) + '$' }; },
    function () { var t = R(2, 4), n = 6; return { q: 'Du kastar en tärning ' + t + ' gånger. Hur stor är sannolikheten att aldrig få en sexa? Avrunda till tre decimaler.', a: rund(Math.pow(5 / 6, t), 3), tol: 0.0011, l: '$\\left(\\frac{5}{6}\\right)^' + t + ' \\approx ' + fm(rund(Math.pow(5 / 6, t), 3)) + '$' }; }],
    [function () { var r = R(2, 6), b = R(2, 6), n = r + b; return { q: 'En påse har ' + r + ' röda och ' + b + ' blå kulor. Du drar två kulor <b>utan</b> återläggning. Hur stor är sannolikheten att båda är blå? Svara i bråkform.', a: [b * (b - 1), n * (n - 1)], typ: 'brak', l: '$\\frac{' + b + '}{' + n + '}\\cdot\\frac{' + (b - 1) + '}{' + (n - 1) + '} = ' + fr(b * (b - 1), n * (n - 1)) + '$', t: 'Efter första dragningen finns en kula mindre – både av den färgen och totalt.' }; },
    function () { var t = R(2, 3); var p = 1 - Math.pow(5 / 6, t); return { q: 'Du kastar en tärning ' + t + ' gånger. Hur stor är sannolikheten att få <b>minst en</b> sexa? Svara i bråkform.', a: [Math.pow(6, t) - Math.pow(5, t), Math.pow(6, t)], typ: 'brak', l: '$1 - \\left(\\frac{5}{6}\\right)^' + t + ' = ' + fr(Math.pow(6, t) - Math.pow(5, t), Math.pow(6, t)) + '$', t: 'Räkna med komplementet: 1 − P(ingen sexa).' }; },
    function () { var r = R(2, 5), b = R(2, 5), n = r + b; return { q: 'En påse har ' + r + ' röda och ' + b + ' blå kulor. Du drar två kulor utan återläggning. Hur stor är sannolikheten att få <b>en av varje färg</b>? Svara i bråkform.', a: [2 * r * b, n * (n - 1)], typ: 'brak', l: 'RB: $\\frac{' + r + '}{' + n + '}\\cdot\\frac{' + b + '}{' + (n - 1) + '}$, BR: $\\frac{' + b + '}{' + n + '}\\cdot\\frac{' + r + '}{' + (n - 1) + '}$. Summa: $' + fr(2 * r * b, n * (n - 1)) + '$', t: 'Två vägar ger en av varje: röd–blå och blå–röd. Addera dem.' }; }]
  ],
  f: ['Multiplicera längs en väg i träddiagrammet', 'Addera sannolikheterna för olika vägar', 'Utan återläggning: både täljare och nämnare kan ändras', '$P(\\text{minst en}) = 1 - P(\\text{ingen})$'],
  o: { 'träddiagram': 'Diagram som visar alla utfall i ett flerstegsförsök.', 'flerstegsförsök': 'Slumpförsök i flera steg.', 'återläggning': 'Att lägga tillbaka det man dragit innan nästa dragning.', 'oberoende händelser': 'Händelser där den ena inte påverkar den andra.' }
});

L({
  id: '5.4', t: 'Lägesmått', ak: 7, lgr: ['S2'],
  ing: 'Vad är ett typiskt värde? Medelvärde, median och typvärde svarar på frågan – men ibland ger de helt olika svar.',
  g: `<p>Lägesmått beskriver var mitten eller det typiska värdet i ett datamaterial finns.</p>
<ul><li><b>Medelvärde</b>: summan av alla värden delat med antalet värden.</li>
<li><b>Median</b>: det mittersta värdet när värdena är sorterade i storleksordning. Om antalet är jämnt tar man medelvärdet av de två mittersta.</li>
<li><b>Typvärde</b>: det värde som förekommer flest gånger.</li></ul>
<p><b>Exempel:</b> 3, 5, 5, 7, 10</p>
<p>Medelvärde $= \\frac{3 + 5 + 5 + 7 + 10}{5} = 6$, median $= 5$, typvärde $= 5$.</p>
<h3>Vilket mått passar bäst?</h3>
<p>Medelvärdet påverkas mycket av <b>extremvärden</b>. Om en person i ett rum med fem personer som tjänar 30 000 kr i månaden tjänar 1 000 000 kr blir medellönen över 190 000 kr – men medianen är fortfarande 30 000 kr. Därför används ofta medianen för löner och huspriser.</p>`,
  ex: [
    { q: 'Bestäm medelvärde och median för 4, 8, 6, 2, 10, 6.', l: 'Summa 36, medelvärde $36/6 = 6$. Sorterat: 2, 4, 6, 6, 8, 10 – median $(6 + 6)/2 = 6$.' },
    { q: 'Medelvärdet av fyra prov är 15 poäng. Vad måste femte provet ge för att medelvärdet ska bli 16?', l: 'Fem prov med medel 16 ger summa 80. Hittills 60. Femte provet: 20 poäng.' }
  ],
  u: {
    txt: 'Fem värden visas som prickar. Dra i reglaget för det sista värdet och se hur medelvärdet (blått) påverkas mycket mer än medianen (orange).',
    r: [{ id: 'x', namn: 'Sista värdet', min: 0, max: 100, v: 12 }], h: 180,
    rita: function (c, s, h) {
      var d = [4, 6, 7, 9, s.x], X = h.tallinje(0, 100, 120, 10, 30), m = medel(d), md = median(d);
      d.forEach(function (v, i) { h.cir(X(v), 100 - (d.slice(0, i).filter(function (w) { return w === v; }).length) * 14, 7, i === 4 ? F.rd : '#334155'); });
      h.L(X(m), 40, X(m), 120, F.bl, 3); h.T('medel ' + fmt(m, 1), X(m) + 4, 36, { c: F.bl, f: 'bold 13px system-ui' });
      h.L(X(md), 55, X(md), 120, F.or, 3, [6, 4]); h.T('median ' + fmt(md), X(md) + 4, 60, { c: F.or, f: 'bold 13px system-ui' });
    },
    text: function (s) { var d = [4, 6, 7, 9, s.x]; return 'Värden: ' + lista(d.slice().sort(function (a, b) { return a - b; })) + ' &nbsp; Medelvärde: <b>' + fmt(medel(d), 2) + '</b> &nbsp; Median: <b>' + fmt(median(d)) + '</b>'; }
  },
  ov: [
    [function () { var n = R(4, 7), d = []; for (var i = 0; i < n; i++) d.push(R(1, 20)); var s = d.reduce(function (a, b) { return a + b; }, 0); while (s % n) { d[0]++; s++; } return { q: 'Beräkna medelvärdet av ' + lista(d) + '.', a: s / n, l: 'Summa $' + s + '$, antal $' + n + '$: $' + s + '/' + n + ' = ' + s / n + '$' }; },
    function () { var n = P([5, 7, 9]), d = []; for (var i = 0; i < n; i++) d.push(R(1, 30)); return { q: 'Bestäm medianen av ' + lista(d) + '.', a: median(d), l: 'Sorterat: ' + lista(d.slice().sort(function (a, b) { return a - b; })) + '. Mittersta värdet: ' + median(d) + '.', t: 'Sortera först i storleksordning.' }; },
    function () { var t = R(2, 9), d = [t, t, t]; for (var i = 0; i < 4; i++) { var v; do { v = R(1, 12); } while (v === t || d.filter(function (w) { return w === v; }).length >= 2); d.push(v); } d = SH(d); return { q: 'Bestäm typvärdet av ' + lista(d) + '.', a: t, l: t + ' förekommer flest gånger (3 gånger).' }; }],
    [function () { var n = P([4, 6, 8]), d = []; for (var i = 0; i < n; i++) d.push(R(1, 30)); return { q: 'Bestäm medianen av ' + lista(d) + '.', a: median(d), l: 'Sorterat: ' + lista(d.slice().sort(function (a, b) { return a - b; })) + '. Medelvärdet av de två mittersta: ' + fmt(median(d)) + '.', t: 'Jämnt antal värden – ta medelvärdet av de två mittersta.' }; },
    function () { var lon = R(25, 35) * 1000, n = R(4, 6), hog = P([200000, 500000, 1000000]); var d = []; for (var i = 0; i < n; i++) d.push(lon + R(-3, 3) * 1000); d.push(hog); return { q: 'Månadslönerna på ett litet företag är (i kr): ' + lista(d) + '. Vilket lägesmått ger den bästa bilden av en typisk lön?', alt: ['medelvärdet', 'medianen'], blanda: false, a: 'medianen', l: 'Medelvärdet (' + fmt(Math.round(medel(d))) + ' kr) dras upp av det höga extremvärdet. Medianen (' + fmt(median(d)) + ' kr) påverkas inte.' }; }],
    [function () { var n = R(3, 6), m = R(10, 20), mal = m + R(1, 3); var sak = (n + 1) * mal - n * m; return { q: 'Medelvärdet av ' + n + ' prov är ' + m + ' poäng. Hur många poäng måste nästa prov ge för att medelvärdet ska bli ' + mal + '?', a: sak, enh: 'poäng', l: 'Summan nu: $' + n + '\\cdot ' + m + ' = ' + n * m + '$. Behövd summa: $' + (n + 1) + '\\cdot ' + mal + ' = ' + (n + 1) * mal + '$. Nästa prov: $' + sak + '$ poäng.' }; },
    function () { var d = [R(1, 5), R(5, 9), R(9, 13), R(13, 17)], x = R(1, 20); var m = medel(d.concat([x])); while (!Number.isInteger(m * 4) ) { x++; m = medel(d.concat([x])); } return { q: 'Fem tal har medelvärdet ' + fmt(m) + '. Fyra av talen är ' + lista(d) + '. Vilket är det femte talet?', a: x, l: 'Summan av fem tal: $5\\cdot ' + fm(m) + ' = ' + fm(5 * m) + '$. Femte talet: $' + fm(5 * m) + ' - ' + d.reduce(function (a, b) { return a + b; }) + ' = ' + x + '$' }; }]
  ],
  f: ['Medelvärde = summan / antalet', 'Median = mittersta värdet i sorterad ordning', 'Typvärde = vanligaste värdet', 'Medianen påverkas lite av extremvärden'],
  o: { 'medelvärde': 'Summan av värdena delat med antalet.', 'median': 'Det mittersta värdet när värdena sorterats.', 'typvärde': 'Det vanligaste värdet.', 'extremvärde': 'Ett värde som är mycket större eller mindre än de andra.', 'lägesmått': 'Mått som beskriver ett typiskt värde.' }
});

L({
  id: '5.5', t: 'Spridningsmått och diagram', ak: 8, lgr: ['S2'], m: 'nightingale',
  ing: 'Två klasser kan ha samma medelvärde men helt olika resultat. Spridningsmått och bra diagram visar hela bilden.',
  g: `<h3>Spridningsmått</h3>
<ul><li><b>Variationsbredd</b>: största värdet minus minsta värdet.</li>
<li><b>Kvartiler</b>: delar det sorterade materialet i fyra lika stora delar. Nedre kvartilen ($Q_1$) är medianen av den nedre halvan och övre kvartilen ($Q_3$) medianen av den övre halvan.</li>
<li><b>Kvartilavstånd</b>: $Q_3 - Q_1$. Det visar hur utspridd den mittersta hälften är.</li></ul>
<p>Ett <b>lådagram</b> visar minsta värde, $Q_1$, median, $Q_3$ och största värde.</p>
<h3>Tabeller och diagram</h3>
<ul><li><b>Frekvenstabell</b>: hur många gånger varje värde förekommer. <b>Relativ frekvens</b> = frekvens/totalt.</li>
<li><b>Stapeldiagram</b>: jämföra kategorier.</li>
<li><b>Linjediagram</b>: visa förändring över tid.</li>
<li><b>Cirkeldiagram</b>: visa andelar av en helhet. En andel $p$ motsvarar vinkeln $p\\cdot 360°$.</li>
<li><b>Histogram</b>: fördelning av mätvärden i klasser.</li></ul>
<div class="tips">Florence Nightingale använde egna diagram på 1850-talet för att visa att fler soldater dog av sjukdomar än av stridsskador – och fick på så sätt politiker att förbättra hygienen på sjukhusen.</div>`,
  ex: [
    { q: 'Bestäm variationsbredd, median och kvartiler för 2, 4, 5, 7, 8, 9, 12, 15.', l: 'Variationsbredd $15 - 2 = 13$. Median $(7 + 8)/2 = 7{,}5$. $Q_1$ = medianen av 2, 4, 5, 7 = 4,5. $Q_3$ = medianen av 8, 9, 12, 15 = 10,5.' },
    { q: 'I en klass på 25 elever åker 10 buss. Hur stor vinkel får bussektorn i ett cirkeldiagram?', l: '$\\frac{10}{25}\\cdot 360° = 144°$' }
  ],
  u: {
    txt: 'Samma data i tre diagramtyper. Ändra antalet elever som väljer varje fritidsaktivitet och byt diagramtyp.',
    r: [{ id: 'a', namn: 'Idrott', min: 0, max: 20, v: 12 }, { id: 'b', namn: 'Musik', min: 0, max: 20, v: 7 }, { id: 'c', namn: 'Spel', min: 0, max: 20, v: 9 }, { id: 'd', namn: 'Läsning', min: 0, max: 20, v: 4 }, { id: 't', namn: 'Diagram', min: 0, max: 2, v: 0, vis: function (v) { return ['stapeldiagram', 'cirkeldiagram', 'relativ frekvens (%)'][v]; } }], h: 300,
    rita: function (c, s, h) {
      var v = [s.a, s.b, s.c, s.d], n = ['Idrott', 'Musik', 'Spel', 'Läsning'], col = ['#ec4899', '#3b82f6', '#22c55e', '#f59e0b'], tot = v[0] + v[1] + v[2] + v[3] || 1;
      if (s.t === 1) {
        var a = -Math.PI / 2;
        v.forEach(function (x, i) { var b = a + x / tot * 2 * Math.PI; h.bage(200, 150, 125, a, b, col[i], '#fff'); a = b; });
        v.forEach(function (x, i) { h.rect(380, 70 + i * 34, 18, 18, col[i]); h.T(n[i] + ': ' + fmt(x / tot * 360, 1) + '°', 406, 84 + i * 34, { f: '14px system-ui' }); });
      } else {
        var mx = s.t === 2 ? 1 : 20;
        v.forEach(function (x, i) { var val = s.t === 2 ? x / tot : x, hh = val / mx * 220, X = 80 + i * 130; h.rect(X, 250 - hh, 80, hh, col[i]); h.T(n[i], X + 40, 272, { a: 'center', f: '14px system-ui' }); h.T(s.t === 2 ? fmt(val * 100, 1) + ' %' : String(x), X + 40, 244 - hh, { a: 'center', f: 'bold 13px system-ui' }); });
        h.L(60, 250, 620, 250, '#334155', 1.5);
      }
    },
    text: function (s) { var tot = s.a + s.b + s.c + s.d; return 'Totalt ' + tot + ' elever. Typvärde (vanligast): <b>' + ['Idrott', 'Musik', 'Spel', 'Läsning'][[s.a, s.b, s.c, s.d].indexOf(Math.max(s.a, s.b, s.c, s.d))] + '</b>'; }
  },
  ov: [
    [function () { var d = []; for (var i = 0; i < R(6, 10); i++) d.push(R(1, 50)); return { q: 'Bestäm variationsbredden för ' + lista(d) + '.', a: Math.max.apply(null, d) - Math.min.apply(null, d), l: '$' + Math.max.apply(null, d) + ' - ' + Math.min.apply(null, d) + ' = ' + (Math.max.apply(null, d) - Math.min.apply(null, d)) + '$' }; },
    function () { var tot = P([20, 25, 40, 50]), k = R(2, tot - 2); return { q: 'I en undersökning med ' + tot + ' svar valde ' + k + ' alternativ A. Vad är den relativa frekvensen i procent?', a: k / tot * 100, enh: '%', l: '$\\frac{' + k + '}{' + tot + '} = ' + fm(k / tot) + ' = ' + fm(k / tot * 100) + '\\,\\%$' }; },
    function () { var t = P([['hur temperaturen förändras under en vecka', 'linjediagram'], ['hur stor andel av budgeten som går till olika saker', 'cirkeldiagram'], ['antal elever i olika klasser', 'stapeldiagram'], ['hur aktiekursen förändrats under ett år', 'linjediagram'], ['hur stor andel av rösterna olika partier fick', 'cirkeldiagram']]); return { q: 'Vilken diagramtyp passar bäst för att visa ' + t[0] + '?', alt: ['stapeldiagram', 'linjediagram', 'cirkeldiagram'], blanda: false, a: t[1], l: 'Linjediagram för förändring över tid, cirkeldiagram för andelar av en helhet, stapeldiagram för att jämföra kategorier.' }; }],
    [function () { var tot = P([20, 24, 30, 36, 40, 60]), k = R(1, tot - 1); return { q: 'Av ' + tot + ' elever cyklar ' + k + ' till skolan. Hur stor vinkel ska cykelsektorn ha i ett cirkeldiagram? Avrunda till heltal.', a: Math.round(k / tot * 360), tol: 0.51, enh: '°', l: '$\\frac{' + k + '}{' + tot + '}\\cdot 360° = ' + fm(k / tot * 360, 2) + '° \\approx ' + Math.round(k / tot * 360) + '°$' }; },
    function () { var d = []; for (var i = 0; i < 8; i++) d.push(R(1, 40)); d.sort(function (a, b) { return a - b; }); var q1 = median(d.slice(0, 4)), q3 = median(d.slice(4)); return { q: 'Bestäm nedre och övre kvartilen för de åtta värdena ' + lista(d) + '.', a: [q1, q3], f: ['Q_1', 'Q_3'], l: 'Nedre halvan ' + lista(d.slice(0, 4)) + ' ger $Q_1 = ' + fm(q1) + '$. Övre halvan ' + lista(d.slice(4)) + ' ger $Q_3 = ' + fm(q3) + '$.' }; }],
    [function () { var n = P([8, 10, 12]), d = []; for (var i = 0; i < n; i++) d.push(R(1, 40)); d.sort(function (a, b) { return a - b; }); var q1 = median(d.slice(0, n / 2)), q3 = median(d.slice(n / 2)); return { q: 'Bestäm kvartilavståndet för ' + lista(d) + '.', a: q3 - q1, l: '$Q_1 = ' + fm(q1) + '$, $Q_3 = ' + fm(q3) + '$. Kvartilavstånd: $' + fm(q3 - q1) + '$' }; },
    function () { var a = R(10, 14), d1 = [a - 1, a, a, a + 1, a], d2 = [a - 6, a - 2, a, a + 3, a + 5]; return { q: 'Klass A fick provresultaten ' + lista(d1) + ' och klass B fick ' + lista(d2) + '. Vad stämmer?', alt: ['Klasserna har samma median men B har större spridning.', 'Klass A har större spridning.', 'Klass B har högre median.', 'Klasserna har samma spridning.'], a: 'Klasserna har samma median men B har större spridning.', l: 'Båda har medianen ' + a + '. Variationsbredd: A = 2, B = 11.' }; }]
  ],
  f: ['Variationsbredd = största − minsta', 'Kvartilavstånd = $Q_3 - Q_1$', 'Cirkeldiagram: vinkel = andel · 360°', 'Relativ frekvens = frekvens / totalt'],
  o: { 'variationsbredd': 'Skillnaden mellan största och minsta värdet.', 'kvartil': 'Värden som delar sorterad data i fyra lika delar.', 'kvartilavstånd': 'Skillnaden mellan övre och nedre kvartilen.', 'lådagram': 'Diagram som visar min, kvartiler, median och max.', 'frekvens': 'Hur många gånger ett värde förekommer.', 'histogram': 'Stapeldiagram för mätvärden indelade i klasser.' }
});

L({
  id: '5.6', t: 'Risker, chanser och vilseledande statistik', ak: 9, lgr: ['S3', 'S2'],
  ing: 'Statistik kan användas för att informera – och för att lura. Här tränar du på att granska siffror och diagram kritiskt.',
  g: `<h3>Absolut och relativ risk</h3>
<p>"Risken fördubblas!" låter farligt. Men om risken går från 1 på 10 000 till 2 på 10 000 är ökningen bara 1 på 10 000 – 0,01 <b>procentenheter</b>. Fråga alltid: <i>från vad till vad?</i></p>
<h3>Förväntat värde</h3>
<p>I ett lotteri med 1 000 lotter à 20 kr finns en vinst på 5 000 kr och tio vinster på 500 kr. Den sammanlagda vinsten är 10 000 kr, alltså $\\frac{10\\,000}{1\\,000} = 10$ kr per lott. Varje lott ger i genomsnitt en <b>förlust</b> på 10 kr.</p>
<h3>Vilseledande diagram</h3>
<ul><li>En <b>y-axel som inte börjar på 0</b> kan få små skillnader att se enorma ut.</li>
<li>Bilder och tredimensionella diagram kan förvränga storlekar.</li></ul>
<h3>Urval och samband</h3>
<ul><li>Ett <b>urval</b> måste vara representativt. Att fråga bara de som är på ett gym om motionsvanor ger en snedvriden bild.</li>
<li><b>Korrelation är inte kausalitet</b>: att två saker samvarierar betyder inte att den ena orsakar den andra. Glassförsäljning och drunkningsolyckor ökar båda på sommaren – på grund av värmen.</li></ul>`,
  ex: [
    { q: 'Risken för en biverkning ökar från 2 på 1 000 till 3 på 1 000. Hur många procent ökar risken? Hur många procentenheter?', l: 'Relativt: $\\frac{1}{2} = 50\\,\\%$. Absolut: från 0,2 % till 0,3 %, alltså 0,1 procentenheter.' },
    { q: 'Ett diagram visar en stapel på 52 och en på 54, men y-axeln börjar på 50. Vad är problemet?', l: 'Den ena stapeln ser dubbelt så hög ut, men skillnaden är bara knappt 4 %.' }
  ],
  u: {
    txt: 'Två företags vinster: 52 och 56 miljoner kr. Ändra var y-axeln börjar – och se hur skillnaden ser ut att växa.',
    r: [{ id: 'y0', namn: 'y-axeln börjar på', min: 0, max: 50, v: 0 }], h: 300,
    rita: function (c, s, h) {
      var v = [52, 56], top = 60, sk = 240 / (top - s.y0);
      v.forEach(function (x, i) { var hh = (x - s.y0) * sk, X = 160 + i * 200; h.rect(X, 260 - hh, 110, hh, i ? '#f97316' : '#3b82f6'); h.T(x + ' mkr', X + 55, 252 - hh, { a: 'center', f: 'bold 15px system-ui' }); h.T(i ? 'Företag B' : 'Företag A', X + 55, 282, { a: 'center' }); });
      h.L(100, 20, 100, 260, '#334155', 2); h.L(100, 260, 560, 260, '#334155', 2);
      for (var y = s.y0; y <= top; y += Math.max(1, Math.round((top - s.y0) / 6))) { h.T(String(y), 92, 264 - (y - s.y0) * sk, { a: 'right', f: '12px system-ui', c: '#64748b' }); }
      if (s.y0 > 0) h.T('⚠ y-axeln börjar inte på 0!', 330, 30, { a: 'center', f: 'bold 15px system-ui', c: F.rd });
    },
    text: function (s) { var ratio = (56 - s.y0) / (52 - s.y0); return 'Stapel B ser ut att vara <b>' + fmt(ratio, 2) + '</b> gånger så hög som A. I verkligheten är B bara $56/52 \\approx 1{,}08$ gånger större (8 % mer).'; }
  },
  ov: [
    [function () { var a = R(1, 5), b = a + R(1, 4), n = P([1000, 10000]); return { q: 'Risken för en ovanlig sjukdom ökar från ' + a + ' på ' + fmt(n) + ' till ' + b + ' på ' + fmt(n) + '. Hur många <b>procent</b> ökade risken?', a: (b - a) / a * 100, enh: '%', l: '$\\frac{' + (b - a) + '}{' + a + '} = ' + fm((b - a) / a * 100) + '\\,\\%$ (relativ ökning). Den absoluta ökningen är bara ' + (b - a) + ' på ' + fmt(n) + '.' }; },
    function () { var t = P([['En undersökning om skärmtid gjordes genom att bara fråga elever i en gamingklubb.', 'Urvalet är inte representativt.'], ['Ett diagram har en y-axel som börjar på 95 i stället för 0.', 'Skillnaderna ser större ut än de är.'], ['Städer med fler brandmän har fler bränder. Alltså orsakar brandmän bränder.', 'Korrelation är inte kausalitet.']]); return { q: 'Vad är problemet? ' + t[0], alt: ['Urvalet är inte representativt.', 'Skillnaderna ser större ut än de är.', 'Korrelation är inte kausalitet.'], blanda: false, a: t[1], l: t[1] }; }],
    [function () { var n = P([500, 1000, 2000]), pris = P([10, 20, 25, 50]), v = Math.round(n * pris * P([0.4, 0.5, 0.6]) / 100) * 100; return { q: 'Ett lotteri har ' + fmt(n) + ' lotter som kostar ' + pris + ' kr styck. Den sammanlagda vinstsumman är ' + fmt(v) + ' kr. Hur mycket vinner man i genomsnitt per lott (före lottens pris dras av)?', a: v / n, enh: 'kr', l: '$\\frac{' + fm(v) + '}{' + fm(n) + '} = ' + fm(v / n) + '$ kr. Eftersom lotten kostar ' + pris + ' kr förlorar man i genomsnitt ' + fmt(pris - v / n) + ' kr.' }; },
    function () { var a = R(2, 6) / 10, b = rund(a * 2, 2); return { q: 'En tidning skriver "Risken fördubblas!" Risken ökar från ' + fmt(a) + ' % till ' + fmt(b) + ' %. Hur många procentenheter ökade risken?', a: rund(b - a, 4), enh: 'procentenheter', l: '$' + fm(b) + ' - ' + fm(a) + ' = ' + fm(b - a) + '$ procentenheter' }; }],
    [function () { var p = P([0.1, 0.2, 0.25, 0.4]), v = P([50, 100, 200]), ins = P([20, 30, 50]); var e = p * v - ins; return { q: 'I ett spel satsar du ' + ins + ' kr. Med sannolikheten ' + fmt(p) + ' vinner du ' + v + ' kr (annars ingenting). Vad är det förväntade resultatet per spel? (Svara med minus om det är en förlust.)', a: rund(e, 4), enh: 'kr', l: 'Förväntad vinst: $' + fm(p) + '\\cdot ' + v + ' = ' + fm(p * v) + '$ kr. Minus insatsen: $' + fm(p * v) + ' - ' + ins + ' = ' + fm(e) + '$ kr' }; },
    function () { var a = R(50, 80), b = a + R(1, 4), y0 = a - R(2, 5); var r = (b - y0) / (a - y0); return { q: 'I ett diagram börjar y-axeln på ' + y0 + '. Stapel A visar ' + a + ' och stapel B visar ' + b + '. Hur många gånger högre ser stapel B ut än stapel A? Avrunda till en decimal.', a: rund(r, 1), tol: 0.051, l: 'Synlig höjd: $' + (b - y0) + '$ mot $' + (a - y0) + '$, alltså $' + fm(rund(r, 2)) + '$ gånger – fast B bara är $' + fm(b / a, 3) + '$ gånger större.' }; }]
  ],
  f: ['Relativ förändring (procent) ≠ absolut förändring (procentenheter)', 'Förväntat värde = sannolikhet · vinst (summerat över utfallen)', 'Korrelation är inte kausalitet', 'Granska alltid y-axeln och urvalet'],
  o: { 'absolut risk': 'Den faktiska sannolikheten, t.ex. 2 på 10 000.', 'relativ risk': 'Hur många gånger större en risk är jämfört med en annan.', 'urval': 'Den grupp som faktiskt undersöks.', 'representativt urval': 'Ett urval som liknar hela gruppen man vill uttala sig om.', 'korrelation': 'Samvariation mellan två storheter.', 'kausalitet': 'Orsakssamband – att det ena orsakar det andra.', 'förväntat värde': 'Genomsnittligt resultat om ett slumpförsök upprepas många gånger.' }
});

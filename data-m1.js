/* Modul 1 – Tal och beräkningar */
function rom(n) {
  var v = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], s = '';
  v.forEach(function (p) { while (n >= p[0]) { s += p[1]; n -= p[0]; } });
  return s;
}
function bin(n) { return n.toString(2); }

L({
  id: '1.1', t: 'Talsystem och talens historia', ak: 7, lgr: ['T1', 'T2'], m: 'fibonacci',
  ing: 'Siffrorna 0–9 som vi använder varje dag har en lång historia. Här lär du dig hur positionssystem fungerar – och att det går att räkna med andra baser än 10.',
  g: `<p>I vårt <b>tiosystem</b> (decimala talsystemet) använder vi tio siffror: 0, 1, 2, …, 9. Det är ett <b>positionssystem</b>: en siffras värde beror på var i talet den står.</p>
<p>I talet 3 452 betyder 3 tre tusental, 4 fyra hundratal, 5 fem tiotal och 2 två ental:</p>
<p>$$3\\,452 = 3\\cdot 1000 + 4\\cdot 100 + 5\\cdot 10 + 2\\cdot 1$$</p>
<h3>En kort historia</h3>
<ul>
<li><b>Babylonierna</b> (ca 2000 f.Kr.) räknade med basen 60. Därför har en timme 60 minuter och en minut 60 sekunder.</li>
<li><b>Romarna</b> skrev I, V, X, L, C, D och M. Det är inget positionssystem – man lägger ihop symbolernas värden (och drar ifrån när en mindre symbol står före en större, som i IV = 4).</li>
<li>I <b>Indien</b> utvecklades siffrorna 1–9 och nollan som ett eget tal. <b>Brahmagupta</b> skrev år 628 ner regler för att räkna med noll och negativa tal.</li>
<li>Via arabiska matematiker som <b>al-Khwarizmi</b> kom siffrorna till Europa, där <b>Fibonacci</b> spred dem i boken <i>Liber Abaci</i> år 1202. Därför kallas de ofta <i>arabiska siffror</i>.</li>
</ul>
<h3>Andra baser</h3>
<p>Datorer använder det <b>binära talsystemet</b> (basen 2) med bara siffrorna 0 och 1. Positionerna är värda 1, 2, 4, 8, 16, … i stället för 1, 10, 100, …</p>
<p>$$1011_2 = 1\\cdot 8 + 0\\cdot 4 + 1\\cdot 2 + 1\\cdot 1 = 11$$</p>
<div class="tips">Den lilla tvåan i $1011_2$ visar vilken bas talet är skrivet i.</div>`,
  ex: [
    { q: 'Vilket värde har siffran 7 i talet 27 340?', l: 'Siffran 7 står på tusentalsplatsen, så värdet är $7\\cdot 1000 = 7\\,000$.' },
    { q: 'Skriv talet 13 i det binära talsystemet.', l: '$13 = 8 + 4 + 1 = 1\\cdot 8 + 1\\cdot 4 + 0\\cdot 2 + 1\\cdot 1$, alltså $13 = 1101_2$.' },
    { q: 'Vilket tal är MCMXCIV?', l: 'M = 1000, CM = 900, XC = 90, IV = 4. Summan blir 1994.' }
  ],
  u: {
    txt: 'Dra i reglaget och se samma tal i tiosystemet, i det binära talsystemet och med romerska siffror. Lampor som lyser betyder 1.',
    r: [{ id: 'n', namn: 'Tal', min: 1, max: 511, v: 13 }], h: 190,
    rita: function (c, s, h) {
      var n = s.n, w = 62;
      for (var i = 0; i < 9; i++) {
        var p = 8 - i, val = Math.pow(2, p), pa = (n >> p) & 1, x = 30 + i * (w + 3);
        h.rect(x, 50, w, 62, pa ? '#fde047' : '#f1f5f9', pa ? '#ca8a04' : '#cbd5e1', 2);
        h.T(pa ? '1' : '0', x + w / 2, 92, { a: 'center', f: 'bold 26px system-ui', c: pa ? '#713f12' : '#94a3b8' });
        h.T(String(val), x + w / 2, 135, { a: 'center', f: '13px system-ui', c: '#475569' });
        h.T('2^' + p, x + w / 2, 40, { a: 'center', f: '12px system-ui', c: '#94a3b8' });
      }
      h.T('Platsvärde:', 30, 160, { f: '12px system-ui', c: '#64748b' });
    },
    text: function (s) {
      var n = s.n, d = String(n).split(''), del = [];
      d.forEach(function (x, i) { var p = d.length - 1 - i; if (x !== '0') del.push(x + '\\cdot ' + Math.pow(10, p)); });
      var b = [], k;
      for (k = 8; k >= 0; k--) if ((n >> k) & 1) b.push(Math.pow(2, k));
      return '<b>Tiosystemet:</b> $' + n + ' = ' + del.join(' + ') + '$<br><b>Binärt:</b> $' + bin(n) + '_2 = ' + b.join(' + ') + ' = ' + n + '$<br><b>Romerska siffror:</b> ' + rom(n);
    }
  },
  ov: [
    [function () {
      var n, s, k;
      do { n = R(1000, 99999); s = String(n); k = R(0, s.length - 1); } while (s[k] === '0' || s.split(s[k]).length !== 2);
      var p = s.length - 1 - k, v = (+s[k]) * Math.pow(10, p);
      return { q: 'Vilket värde har siffran <b>' + s[k] + '</b> i talet ' + fmt(n) + '?', a: v, l: 'Siffran står på positionen för $' + fm(Math.pow(10, p)) + '$ och har värdet $' + s[k] + '\\cdot ' + fm(Math.pow(10, p)) + ' = ' + fm(v) + '$.', t: 'Räkna positionerna från höger: ental, tiotal, hundratal, tusental …' };
    }, function () {
      var n = R(4, 2030);
      return { q: 'Vilket tal står de romerska siffrorna <b>' + rom(n) + '</b> för?', a: n, l: rom(n) + ' = ' + n + '.', t: 'I=1, V=5, X=10, L=50, C=100, D=500, M=1000. En mindre symbol före en större dras ifrån.' };
    }, function () {
      var a = R(1, 9), b = R(0, 9), c = R(0, 9), n = a * 100 + b * 10 + c;
      return { q: 'Skriv talet $' + a + '\\cdot 100 + ' + b + '\\cdot 10 + ' + c + '\\cdot 1$ med siffror.', a: n, l: 'Hundratal ' + a + ', tiotal ' + b + ', ental ' + c + ' ger ' + n + '.' };
    }],
    [function () {
      var n = R(5, 63), b = [];
      for (var k = 5; k >= 0; k--) if ((n >> k) & 1) b.push(Math.pow(2, k));
      return { q: 'Talet $' + bin(n) + '_2$ är skrivet i det binära talsystemet. Vilket tal är det i tiosystemet?', a: n, l: '$' + bin(n) + '_2 = ' + b.join(' + ') + ' = ' + n + '$', t: 'Positionerna är värda 1, 2, 4, 8, 16, 32 – räknat från höger.' };
    }, function () {
      var n = R(5, 40);
      return { q: 'Skriv talet ' + n + ' i det binära talsystemet.', a: bin(n), typ: 'text', l: n + ' = ' + bin(n).split('').map(function (x, i, arr) { return x === '1' ? Math.pow(2, arr.length - 1 - i) : null; }).filter(Boolean).join(' + ') + ', alltså $' + bin(n) + '_2$.', t: 'Leta upp den största tvåpotensen (1, 2, 4, 8, 16, 32) som får plats och fortsätt med resten.', ph: 't.ex. 1011' };
    }],
    [function () {
      var a = R(1, 4), b = R(0, 4), c = R(0, 4), v = a * 25 + b * 5 + c;
      return { q: 'I femsystemet (basen 5) är positionerna värda 1, 5 och 25. Vilket tal i tiosystemet är $' + a + b + c + '_5$?', a: v, l: '$' + a + '\\cdot 25 + ' + b + '\\cdot 5 + ' + c + '\\cdot 1 = ' + v + '$', t: 'Gör som med binära tal, men med platsvärdena 25, 5 och 1.' };
    }, function () {
      var t = R(1, 5), m = R(1, 59), s = R(1, 59), v = t * 3600 + m * 60 + s;
      return { q: 'Babylonierna räknade med basen 60 – det gör vi fortfarande med tid. Hur många sekunder är ' + t + ' h ' + m + ' min ' + s + ' s?', a: v, enh: 's', l: '$' + t + '\\cdot 3600 + ' + m + '\\cdot 60 + ' + s + ' = ' + fm(v) + '$ sekunder.', t: '1 h = 60 min = 3 600 s.' };
    }, function () {
      var k = R(4, 10), v = Math.pow(2, k) - 1;
      return { q: 'Vilket är det största tal man kan skriva med ' + k + ' binära siffror?', a: v, l: 'Alla ' + k + ' siffror är 1: $2^{' + k + '} - 1 = ' + v + '$.', t: 'Prova med få siffror först: med 3 siffror är 111₂ = 7 = 8 − 1.' };
    }]
  ],
  f: ['Positionssystem: $3\\,452 = 3\\cdot 1000 + 4\\cdot 100 + 5\\cdot 10 + 2\\cdot 1$', 'Binärt: platsvärdena är $1, 2, 4, 8, 16, \\dots$', 'Romerska siffror: I=1, V=5, X=10, L=50, C=100, D=500, M=1000'],
  o: { 'positionssystem': 'Talsystem där en siffras värde beror på dess plats i talet.', 'bas': 'Antalet siffror ett positionssystem använder, t.ex. 10 i tiosystemet och 2 i det binära.', 'binärt talsystem': 'Talsystem med basen 2 och siffrorna 0 och 1.', 'siffra': 'Ett tecken (0–9) som används för att skriva tal.' }
});

L({
  id: '1.2', t: 'Negativa tal', ak: 7, lgr: ['T1', 'T3'], m: 'brahmagupta',
  ing: 'Temperaturer under noll, skulder och våningar under marken – negativa tal finns överallt. Här lär du dig räkna säkert med dem.',
  g: `<p>På tallinjen ligger de <b>negativa talen</b> till vänster om 0. Ju längre till vänster, desto mindre är talet: $-8 < -3$.</p>
<h3>Addition och subtraktion</h3>
<ul><li>Att <b>addera</b> ett positivt tal betyder att gå åt höger: $-3 + 5 = 2$.</li>
<li>Att <b>subtrahera</b> ett positivt tal betyder att gå åt vänster: $2 - 6 = -4$.</li>
<li>Att subtrahera ett <b>negativt</b> tal är samma sak som att addera: $5 - (-3) = 5 + 3 = 8$.</li>
<li>Att addera ett negativt tal är samma sak som att subtrahera: $4 + (-7) = 4 - 7 = -3$.</li></ul>
<div class="tips">Tänk som Brahmagupta: positiva tal är <i>tillgångar</i> och negativa tal är <i>skulder</i>. Att ta bort en skuld gör dig rikare!</div>
<h3>Multiplikation och division</h3>
<p>Samma tecken ger positivt svar, olika tecken ger negativt svar:</p>
<p>$$(+)\\cdot(+) = +\\quad (-)\\cdot(-) = +\\quad (+)\\cdot(-) = -\\quad (-)\\cdot(+) = -$$</p>
<p>Exempel: $(-4)\\cdot(-5) = 20$ och $(-24)/6 = -4$.</p>`,
  ex: [
    { q: 'Termometern visar −6 °C. Temperaturen stiger med 9 grader. Vad visar termometern nu?', l: '$-6 + 9 = 3$. Termometern visar 3 °C.' },
    { q: 'Beräkna $-7 - (-10)$.', l: '$-7 - (-10) = -7 + 10 = 3$' },
    { q: 'Beräkna $(-3)\\cdot 4 \\cdot (-2)$.', l: '$(-3)\\cdot 4 = -12$ och $-12\\cdot(-2) = 24$.' }
  ],
  u: {
    txt: 'Välj två tal och ett räknesätt. Pilarna visar hur man rör sig på tallinjen.',
    r: [{ id: 'a', namn: 'Första talet a', min: -10, max: 10, v: -3 }, { id: 'b', namn: 'Andra talet b', min: -10, max: 10, v: 5 }, { id: 'op', namn: 'Räknesätt', min: 0, max: 1, v: 0, vis: function (v) { return v ? 'subtraktion (a − b)' : 'addition (a + b)'; } }],
    h: 170,
    rita: function (c, s, h) {
      var X = h.tallinje(-20, 20, 120, 2, 20), res = s.op ? s.a - s.b : s.a + s.b, steg = s.op ? -s.b : s.b;
      h.pil(X(0), 70, X(s.a), 70, F.bl, 3); h.T('a = ' + fmt(s.a), X(s.a), 60, { a: 'center', c: F.bl, f: 'bold 13px system-ui' });
      if (steg !== 0) h.pil(X(s.a), 95, X(res), 95, F.or, 3);
      h.cir(X(res), 120, 7, F.rd); h.T(fmt(res), X(res), 152, { a: 'center', c: F.rd, f: 'bold 15px system-ui' });
    },
    text: function (s) {
      if (s.op) return '$' + pn(s.a) + ' - ' + pn(s.b) + (s.b < 0 ? ' = ' + pn(s.a) + ' + ' + fm(-s.b) : '') + ' = ' + fm(s.a - s.b) + '$' + (s.b < 0 ? ' &nbsp;– att dra bort ett negativt tal blir ett steg åt <b>höger</b>!' : '');
      return '$' + pn(s.a) + ' + ' + pn(s.b) + ' = ' + fm(s.a + s.b) + '$';
    }
  },
  ov: [
    [function () { var a = RN(-15, 15), b = RN(-15, 15); return { q: 'Beräkna $' + pn(a) + ' + ' + pn(b) + '$', a: a + b, l: '$' + pn(a) + ' + ' + pn(b) + ' = ' + fm(a + b) + '$', t: 'Börja på ' + a + ' på tallinjen och gå ' + Math.abs(b) + ' steg ' + (b > 0 ? 'åt höger' : 'åt vänster') + '.' }; },
    function () { var a = R(-12, 12), b = R(1, 15); return { q: 'Beräkna $' + fm(a) + ' - ' + b + '$', a: a - b, l: '$' + fm(a) + ' - ' + b + ' = ' + fm(a - b) + '$', t: 'Gå ' + b + ' steg åt vänster från ' + a + '.' }; },
    function () { var t = R(-12, 4), d = R(3, 12), upp = Math.random() < 0.5; var v = upp ? t + d : t - d; return { q: 'Termometern visar ' + fmt(t) + ' °C. Temperaturen ' + (upp ? 'stiger' : 'sjunker') + ' med ' + d + ' grader. Vad visar termometern sedan?', a: v, enh: '°C', l: '$' + fm(t) + (upp ? ' + ' : ' - ') + d + ' = ' + fm(v) + '$' }; }],
    [function () { var a = R(-12, 12), b = R(-12, -1); return { q: 'Beräkna $' + fm(a) + ' - ' + pn(b) + '$', a: a - b, l: '$' + fm(a) + ' - ' + pn(b) + ' = ' + fm(a) + ' + ' + (-b) + ' = ' + fm(a - b) + '$', t: 'Minus ett negativt tal blir plus.' }; },
    function () { var a = RN(-9, 9), b = RN(-9, 9); return { q: 'Beräkna $' + pn(a) + '\\cdot ' + pn(b) + '$', a: a * b, l: (a * b > 0 ? 'Samma tecken ger positivt svar: ' : 'Olika tecken ger negativt svar: ') + '$' + fm(a * b) + '$', t: 'Samma tecken → plus. Olika tecken → minus.' }; },
    function () { var b = RN(-9, 9), q = RN(-9, 9), a = b * q; return { q: 'Beräkna $' + fm(a) + ' / ' + pn(b) + '$', a: q, l: '$' + fm(a) + ' / ' + pn(b) + ' = ' + fm(q) + '$ eftersom $' + pn(b) + '\\cdot ' + pn(q) + ' = ' + fm(a) + '$.', t: 'Samma teckenregler som vid multiplikation.' }; }],
    [function () { var a = RN(-6, 6), b = RN(-6, 6), c = RN(-6, 6), d = RN(-6, 6); var v = a * b - c * d; return { q: 'Beräkna $' + pn(a) + '\\cdot ' + pn(b) + ' - ' + pn(c) + '\\cdot ' + pn(d) + '$', a: v, l: '$' + fm(a * b) + ' - ' + pn(c * d) + ' = ' + fm(v) + '$', t: 'Räkna multiplikationerna först.' }; },
    function () { var h = R(2, 9), d = R(1, 4), k = R(3, 12); var v = h - k; return { q: 'En hiss startar på våning ' + h + '. Den åker ' + k + ' våningar ned och sedan ' + d + ' våningar upp. På vilken våning är hissen nu? (Våning 0 är entréplan och källarvåningar är negativa.)', a: h - k + d, l: '$' + h + ' - ' + k + ' + ' + d + ' = ' + fm(h - k + d) + '$' }; },
    function () { var a = R(2, 5), n = R(2, 4); var v = Math.pow(-a, n); return { q: 'Beräkna $(-' + a + ')^' + n + '$', a: v, l: '$(-' + a + ')^' + n + ' = ' + Array(n).fill('(-' + a + ')').join('\\cdot ') + ' = ' + fm(v) + '$', t: 'Ett jämnt antal minustecken ger positivt svar.' }; }]
  ],
  f: ['$a - (-b) = a + b$', '$a + (-b) = a - b$', 'Samma tecken: $(-)\\cdot(-) = +$. Olika tecken: $(+)\\cdot(-) = -$'],
  o: { 'negativt tal': 'Ett tal som är mindre än noll, t.ex. −4.', 'tallinje': 'En linje där talen är utsatta i ordning med lika avstånd.', 'motsatt tal': 'Talet med samma avstånd till 0 men på andra sidan, t.ex. är −5 motsatt tal till 5.' }
});

L({
  id: '1.3', t: 'Prioriteringsregler, överslag och huvudräkning', ak: 7, lgr: ['T4'],
  ing: 'I vilken ordning ska man räkna? Och hur vet man om svaret är rimligt? Här tränar du räkneordning och smarta uppskattningar.',
  g: `<p>När ett uttryck innehåller flera räknesätt räknar man i den här ordningen – <b>prioriteringsreglerna</b>:</p>
<ol><li><b>Parenteser</b></li><li><b>Potenser</b></li><li><b>Multiplikation och division</b> (från vänster till höger)</li><li><b>Addition och subtraktion</b> (från vänster till höger)</li></ol>
<p>$$5 + 3\\cdot 4 = 5 + 12 = 17 \\qquad (5+3)\\cdot 4 = 8\\cdot 4 = 32$$</p>
<h3>Överslagsräkning</h3>
<p>Ett <b>överslag</b> är en snabb uppskattning med avrundade tal. Den används för att kontrollera att ett svar är <b>rimligt</b>.</p>
<p>$$48{,}7\\cdot 19{,}6 \\approx 50\\cdot 20 = 1000$$</p>
<h3>Huvudräkningsknep</h3>
<ul><li>Dela upp: $7\\cdot 36 = 7\\cdot 30 + 7\\cdot 6 = 210 + 42 = 252$</li>
<li>Kompensera: $398 + 47 = 400 + 47 - 2 = 445$</li>
<li>Byt ordning: $4\\cdot 17\\cdot 25 = 4\\cdot 25\\cdot 17 = 100\\cdot 17 = 1700$</li></ul>`,
  ex: [
    { q: 'Beräkna $20 - 12 / 4 + 2\\cdot 3$', l: 'Division och multiplikation först: $12/4 = 3$ och $2\\cdot 3 = 6$. Sedan $20 - 3 + 6 = 23$.' },
    { q: 'Beräkna $3\\cdot(8 - 2)^2$', l: 'Parentes: $8-2 = 6$. Potens: $6^2 = 36$. Multiplikation: $3\\cdot 36 = 108$.' },
    { q: 'En vara kostar 38,90 kr. Ungefär hur mycket kostar 21 stycken?', l: 'Överslag: $40\\cdot 20 = 800$ kr. (Exakt: $816{,}90$ kr.)' }
  ],
  u: {
    txt: 'Tryck på <b>Nästa steg</b> för att se i vilken ordning uttrycket räknas ut. Tryck på <b>Nytt uttryck</b> för att få ett nytt.',
    init: function (s) { s.i = 0; s.steg = 0; },
    k: [{ t: 'Nästa steg ▶', f: function (s) { s.steg++; } }, { t: 'Nytt uttryck ↻', f: function (s) { s.i = (s.i + 1) % 5; s.steg = 0; } }],
    text: function (s) {
      var U = [
        ['5 + 3\\cdot 4', ['5 + 12', '17'], ['multiplikation', 'addition']],
        ['(6 + 2)\\cdot 5 - 4', ['8\\cdot 5 - 4', '40 - 4', '36'], ['parentes', 'multiplikation', 'subtraktion']],
        ['18 / 3 + 2\\cdot 3^2', ['18/3 + 2\\cdot 9', '6 + 18', '24'], ['potens', 'division och multiplikation', 'addition']],
        ['40 - (3 + 2)^2', ['40 - 5^2', '40 - 25', '15'], ['parentes', 'potens', 'subtraktion']],
        ['2\\cdot(9 - 3\\cdot 2) + 1', ['2\\cdot(9 - 6) + 1', '2\\cdot 3 + 1', '6 + 1', '7'], ['multiplikation i parentesen', 'parentes', 'multiplikation', 'addition']]
      ][s.i];
      var n = Math.min(s.steg, U[1].length), h = '<p style="font-size:1.25rem">$' + U[0] + '$</p>';
      for (var j = 0; j < n; j++) h += '<p style="font-size:1.2rem">$= ' + U[1][j] + '$ &nbsp;<small style="color:#64748b">(' + U[2][j] + ')</small></p>';
      if (n === U[1].length) h += '<p style="color:#16a34a"><b>Klart!</b></p>';
      return h;
    }
  },
  ov: [
    [function () { var a = R(2, 20), b = R(2, 9), c = R(2, 9); return { q: 'Beräkna $' + a + ' + ' + b + '\\cdot ' + c + '$', a: a + b * c, l: 'Multiplikation först: $' + b + '\\cdot ' + c + ' = ' + b * c + '$. Sedan $' + a + ' + ' + b * c + ' = ' + (a + b * c) + '$.', t: 'Multiplikation före addition.' }; },
    function () { var a = R(2, 12), b = R(2, 9), c = R(2, 9); return { q: 'Beräkna $(' + a + ' + ' + b + ')\\cdot ' + c + '$', a: (a + b) * c, l: 'Parentesen först: $' + (a + b) + '\\cdot ' + c + ' = ' + (a + b) * c + '$.' }; },
    function () { var c = R(2, 9), q = R(2, 9), b = c * q, a = R(q + 1, 40); return { q: 'Beräkna $' + a + ' - ' + b + '/' + c + '$', a: a - q, l: 'Division först: $' + b + '/' + c + ' = ' + q + '$. Sedan $' + a + ' - ' + q + ' = ' + (a - q) + '$.' }; }],
    [function () { var a = R(10, 40), b = R(2, 6), c = R(2, 6), e = R(2, 6), d = e * R(2, 6); var v = a - b * c + d / e; return { q: 'Beräkna $' + a + ' - ' + b + '\\cdot ' + c + ' + ' + d + '/' + e + '$', a: v, l: '$' + a + ' - ' + b * c + ' + ' + d / e + ' = ' + v + '$' }; },
    function () { var a = R(2, 5), b = R(5, 9), c = R(1, 4); var v = a * Math.pow(b - c, 2); return { q: 'Beräkna $' + a + '\\cdot(' + b + ' - ' + c + ')^2$', a: v, l: 'Parentes: $' + (b - c) + '$. Potens: $' + Math.pow(b - c, 2) + '$. Multiplikation: $' + v + '$.', t: 'Parentes → potens → multiplikation.' }; },
    function () { var a = R(3, 9), b = R(11, 49); var v = a * b; return { q: 'Räkna i huvudet genom att dela upp: $' + a + '\\cdot ' + b + '$', a: v, l: '$' + a + '\\cdot ' + (b - b % 10) + ' + ' + a + '\\cdot ' + b % 10 + ' = ' + a * (b - b % 10) + ' + ' + a * (b % 10) + ' = ' + v + '$' }; }],
    [function () { var a = R(21, 89) + R(1, 9) / 10, b = R(11, 49) + R(1, 9) / 10, ex = a * b, ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10; return { q: 'Gör ett överslag: $' + fm(a) + '\\cdot ' + fm(b) + ' \\approx$ ?', a: ra * rb, tol: Math.max(Math.abs(ex - ra * rb), ex * 0.12) + 1, l: 'Avrunda till hela tiotal: $' + ra + '\\cdot ' + rb + ' = ' + fm(ra * rb) + '$. (Exakt svar: $' + fm(ex, 2) + '$.)', t: 'Avrunda båda talen till närmaste tiotal och multiplicera.' }; },
    function () { var t = SH([2, 3, 4, 5]).slice(0, 3), a = t[0] * 2 + 4, alts = [[a + ' + ' + t[1] + '\\cdot ' + t[2], a + t[1] * t[2]], ['(' + a + ' + ' + t[1] + ')\\cdot ' + t[2], (a + t[1]) * t[2]], [a + '\\cdot ' + t[1] + ' + ' + t[2], a * t[1] + t[2]], [a + '\\cdot(' + t[1] + ' + ' + t[2] + ')', a * (t[1] + t[2])]]; var r = P(alts); var vals = alts.map(function (x) { return x[1]; }); if (vals.filter(function (v) { return v === r[1]; }).length > 1) r = alts[0]; return { q: 'Vilket uttryck har värdet ' + r[1] + '?', alt: alts.filter(function (x, i, arr) { return x === r || vals.indexOf(x[1]) === i && x[1] !== r[1]; }).map(function (x) { return '$' + x[0] + '$'; }), a: '$' + r[0] + '$', l: '$' + r[0] + ' = ' + r[1] + '$' }; },
    function () { var a = R(4, 9), b = R(2, 3), c = R(2, 4), d = R(1, 5); var v = Math.pow(a - b, 2) - c * (a + d); return { q: 'Beräkna $(' + a + ' - ' + b + ')^2 - ' + c + '(' + a + ' + ' + d + ')$', a: v, l: '$' + Math.pow(a - b, 2) + ' - ' + c + '\\cdot ' + (a + d) + ' = ' + Math.pow(a - b, 2) + ' - ' + c * (a + d) + ' = ' + v + '$', t: 'Ett tal direkt framför en parentes betyder multiplikation.' }; }]
  ],
  f: ['Räkneordning: parenteser → potenser → multiplikation/division → addition/subtraktion', 'Överslag: avrunda och räkna snabbt för att kontrollera rimligheten'],
  o: { 'prioriteringsregler': 'Regler för i vilken ordning räknesätten utförs.', 'överslag': 'En snabb uppskattning av ett svar med avrundade tal.', 'rimlighet': 'Att bedöma om ett svar är troligt, t.ex. med hjälp av ett överslag.', 'uttryck': 'En kombination av tal, variabler och räknetecken, t.ex. 3 + 4·2.' }
});

L({
  id: '1.4', t: 'Bråk', ak: 7, lgr: ['T3'],
  ing: 'Bråk beskriver delar av en helhet. Här lär du dig förkorta, förlänga och räkna med alla fyra räknesätten.',
  g: `<p>I bråket $\\frac{3}{4}$ är 3 <b>täljaren</b> och 4 <b>nämnaren</b>. Nämnaren talar om hur många delar det hela är uppdelat i.</p>
<h3>Förlänga och förkorta</h3>
<p>Man får multiplicera eller dividera täljare och nämnare med samma tal utan att bråkets värde ändras:</p>
<p>$$\\frac{2}{3} = \\frac{2\\cdot 4}{3\\cdot 4} = \\frac{8}{12} \\qquad \\frac{18}{24} = \\frac{18/6}{24/6} = \\frac{3}{4}$$</p>
<h3>Addition och subtraktion</h3>
<p>Gör bråken liknämniga (samma nämnare) först:</p>
<p>$$\\frac{1}{4} + \\frac{2}{3} = \\frac{3}{12} + \\frac{8}{12} = \\frac{11}{12}$$</p>
<h3>Multiplikation och division</h3>
<p>Multiplicera täljare med täljare och nämnare med nämnare. Vid division multiplicerar man med det <b>inverterade</b> bråket:</p>
<p>$$\\frac{2}{3}\\cdot\\frac{3}{5} = \\frac{6}{15} = \\frac{2}{5} \\qquad \\frac{3}{4} / \\frac{1}{2} = \\frac{3}{4}\\cdot\\frac{2}{1} = \\frac{6}{4} = \\frac{3}{2} = 1\\tfrac{1}{2}$$</p>
<h3>Bråkdel av ett tal</h3>
<p>$$\\frac{3}{5} \\text{ av } 40 = \\frac{40}{5}\\cdot 3 = 8\\cdot 3 = 24$$</p>`,
  ex: [
    { q: 'Förkorta $\\frac{24}{36}$ så långt det går.', l: 'Största gemensamma delaren är 12: $\\frac{24}{36} = \\frac{2}{3}$.' },
    { q: 'Beräkna $\\frac{5}{6} - \\frac{1}{4}$.', l: 'Minsta gemensamma nämnare är 12: $\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$.' },
    { q: 'Beräkna $2\\tfrac{1}{2}\\cdot\\frac{2}{5}$.', l: '$2\\tfrac{1}{2} = \\frac{5}{2}$, så $\\frac{5}{2}\\cdot\\frac{2}{5} = \\frac{10}{10} = 1$.' }
  ],
  u: {
    txt: 'Välj två bråk. Staplarna visar dem – och summan när bråken har gjorts liknämniga.',
    r: [{ id: 'a', namn: 'Täljare a', min: 1, max: 9, v: 1 }, { id: 'b', namn: 'Nämnare b', min: 2, max: 10, v: 4 }, { id: 'c', namn: 'Täljare c', min: 1, max: 9, v: 2 }, { id: 'd', namn: 'Nämnare d', min: 2, max: 10, v: 3 }],
    h: 250,
    rita: function (c, s, h) {
      var W = 560, x0 = 50, n = lcm(s.b, s.d);
      function stapel(y, tal, nam, fargen, lbl) {
        h.T(lbl, 10, y + 26, { f: 'bold 15px system-ui' });
        for (var i = 0; i < Math.max(nam, Math.ceil(tal / nam) * nam); i++) {
          var hel = Math.floor(i / nam), w = W / nam, x = x0 + (i % nam) * w + hel * 0;
          if (hel > 0) continue;
          h.rect(x, y, w, 40, i < tal ? fargen : '#fff', '#94a3b8');
        }
      }
      stapel(10, s.a, s.b, '#93c5fd', fr(s.a, s.b).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2'));
      stapel(70, s.c, s.d, '#fdba74', fr(s.c, s.d).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2'));
      var a1 = s.a * n / s.b, c1 = s.c * n / s.d, w = W / n;
      h.T('Summa', 0, 156, { f: 'bold 13px system-ui' });
      for (var k = 0; k < Math.max(n, a1 + c1); k++) {
        var rad = Math.floor(k / n), x = x0 + (k % n) * w, y = 130 + rad * 50;
        h.rect(x, y, w, 40, k < a1 ? '#93c5fd' : k < a1 + c1 ? '#fdba74' : '#fff', '#94a3b8');
      }
    },
    text: function (s) {
      var n = lcm(s.b, s.d), a1 = s.a * n / s.b, c1 = s.c * n / s.d;
      return '$\\frac{' + s.a + '}{' + s.b + '} + \\frac{' + s.c + '}{' + s.d + '} = \\frac{' + a1 + '}{' + n + '} + \\frac{' + c1 + '}{' + n + '} = \\frac{' + (a1 + c1) + '}{' + n + '}' + (gcd(a1 + c1, n) > 1 ? ' = ' + fr(a1 + c1, n) : '') + '$';
    }
  },
  ov: [
    [function () { var b = R(2, 9), a = R(1, b - 1), k = R(2, 6); while (gcd(a, b) > 1) { a = R(1, b - 1); } return { q: 'Förkorta $\\frac{' + a * k + '}{' + b * k + '}$ så långt det går.', a: [a, b], typ: 'brak', l: 'Dividera täljare och nämnare med ' + k + ': $' + fr(a, b) + '$', t: 'Vilket tal går att dividera både täljaren och nämnaren med?' }; },
    function () { var b = P([2, 3, 4, 5, 6, 8, 10]), a = R(1, b - 1), k = R(2, 12), tot = b * k; return { q: 'Beräkna $\\frac{' + a + '}{' + b + '}$ av ' + tot + '.', a: a * k, l: '$' + tot + '/' + b + ' = ' + k + '$ och $' + k + '\\cdot ' + a + ' = ' + a * k + '$', t: 'Dela först med nämnaren och multiplicera sedan med täljaren.' }; },
    function () { var b = R(3, 12), a = R(1, b - 2), c = R(1, b - a - 1); return { q: 'Beräkna $\\frac{' + a + '}{' + b + '} + \\frac{' + c + '}{' + b + '}$', a: [a + c, b], typ: 'brak', l: 'Samma nämnare – addera täljarna: $\\frac{' + (a + c) + '}{' + b + '}' + (gcd(a + c, b) > 1 ? ' = ' + fr(a + c, b) : '') + '$' }; }],
    [function () { var b = R(2, 6), d = R(2, 6); while (d === b) d = R(2, 6); var a = R(1, b - 1), c = R(1, d - 1), op = P([1, -1]); var n = a * d + op * c * b, m = b * d; return { q: 'Beräkna $\\frac{' + a + '}{' + b + '} ' + (op > 0 ? '+' : '-') + ' \\frac{' + c + '}{' + d + '}$ och svara i enklaste form.', a: [n, m], typ: 'brak', l: '$\\frac{' + a * d + '}{' + m + '} ' + (op > 0 ? '+' : '-') + ' \\frac{' + c * b + '}{' + m + '} = \\frac{' + n + '}{' + m + '}' + (gcd(n, m) > 1 ? ' = ' + fr(n, m) : '') + '$', t: 'Gör bråken liknämniga. Prova nämnaren ' + b + '·' + d + ' = ' + m + '.' }; },
    function () { var a = R(1, 7), b = R(2, 9), c = R(1, 7), d = R(2, 9); return { q: 'Beräkna $\\frac{' + a + '}{' + b + '}\\cdot\\frac{' + c + '}{' + d + '}$ och förkorta svaret.', a: [a * c, b * d], typ: 'brak', l: '$\\frac{' + a * c + '}{' + b * d + '}' + (gcd(a * c, b * d) > 1 ? ' = ' + fr(a * c, b * d) : '') + '$', t: 'Täljare gånger täljare, nämnare gånger nämnare.' }; }],
    [function () { var a = R(1, 7), b = R(2, 9), c = R(1, 7), d = R(2, 9); return { q: 'Beräkna $\\frac{' + a + '}{' + b + '} / \\frac{' + c + '}{' + d + '}$ och svara i enklaste form.', a: [a * d, b * c], typ: 'brak', l: '$\\frac{' + a + '}{' + b + '}\\cdot\\frac{' + d + '}{' + c + '} = \\frac{' + a * d + '}{' + b * c + '}' + (gcd(a * d, b * c) > 1 ? ' = ' + fr(a * d, b * c) : '') + '$', t: 'Dividera med ett bråk = multiplicera med det inverterade bråket.' }; },
    function () { var h = R(1, 3), b = P([2, 3, 4, 5]), a = R(1, b - 1), c = R(1, 5), d = P([2, 3, 4, 6]); var t1 = h * b + a; return { q: 'Beräkna $' + h + '\\tfrac{' + a + '}{' + b + '}\\cdot\\frac{' + c + '}{' + d + '}$ och svara i enklaste form.', a: [t1 * c, b * d], typ: 'brak', l: '$' + h + '\\tfrac{' + a + '}{' + b + '} = \\frac{' + t1 + '}{' + b + '}$, så $\\frac{' + t1 + '}{' + b + '}\\cdot\\frac{' + c + '}{' + d + '} = ' + fr(t1 * c, b * d) + '$', t: 'Skriv om blandad form till ett bråk först.' }; },
    function () { var tot = P([24, 30, 36, 40, 48, 60]), b1 = P([2, 3, 4, 5, 6].filter(function (x) { return tot % x === 0; })), b2 = P([3, 4, 5, 6].filter(function (x) { return tot % x === 0 && x !== b1; })); var k1 = tot / b1, k2 = tot / b2, rest = tot - k1 - k2; return { q: 'I en klass med ' + tot + ' elever cyklar $\\frac{1}{' + b1 + '}$ till skolan och $\\frac{1}{' + b2 + '}$ åker buss. Resten går. Hur många elever går?', a: rest, l: 'Cyklar: $' + tot + '/' + b1 + ' = ' + k1 + '$. Buss: $' + tot + '/' + b2 + ' = ' + k2 + '$. Går: $' + tot + ' - ' + k1 + ' - ' + k2 + ' = ' + rest + '$.' }; }]
  ],
  f: ['Förlänga/förkorta: $\\frac{a}{b} = \\frac{a\\cdot k}{b\\cdot k}$', '$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$', '$\\frac{a}{b}\\cdot\\frac{c}{d} = \\frac{ac}{bd}$', '$\\frac{a}{b} / \\frac{c}{d} = \\frac{a}{b}\\cdot\\frac{d}{c}$'],
  o: { 'täljare': 'Talet ovanför bråkstrecket.', 'nämnare': 'Talet under bråkstrecket; anger hur många delar det hela delas i.', 'liknämniga bråk': 'Bråk med samma nämnare.', 'blandad form': 'Ett heltal och ett bråk, t.ex. 2 ½.', 'förkorta': 'Dividera täljare och nämnare med samma tal.', 'förlänga': 'Multiplicera täljare och nämnare med samma tal.' }
});

L({
  id: '1.5', t: 'Decimaltal, avrundning och rimlighet', ak: 7, lgr: ['T3', 'T4'],
  ing: 'Decimaltal används för pengar, mått och tider. Här tränar du räkning med decimaltal, avrundning och kopplingen mellan bråk, decimaltal och procent.',
  g: `<p>Efter decimaltecknet kommer <b>tiondelar</b>, <b>hundradelar</b> och <b>tusendelar</b>. I talet 4,375 är 3 tiondelar, 7 hundradelar och 5 tusendelar.</p>
<h3>Avrundning</h3>
<p>Titta på siffran efter den plats du avrundar till: 0–4 avrundas nedåt och 5–9 uppåt.</p>
<p>$$4{,}375 \\approx 4{,}4 \\text{ (en decimal)} \\qquad 4{,}375 \\approx 4{,}38 \\text{ (två decimaler)}$$</p>
<h3>Multiplikation och division med 10, 100, 1000</h3>
<p>Multiplikation med 10 flyttar alla siffror ett steg åt vänster (talet blir 10 gånger större): $3{,}45\\cdot 100 = 345$. Division med 10 gör tvärtom: $3{,}45/10 = 0{,}345$.</p>
<h3>Multiplikation och division med decimaltal</h3>
<p>$0{,}3\\cdot 0{,}2 = 0{,}06$ – räkna $3\\cdot 2 = 6$ och räkna antalet decimaler (1 + 1 = 2). Vid division kan man förlänga: $4{,}8/0{,}2 = 48/2 = 24$.</p>
<div class="obs">Att multiplicera med ett tal mindre än 1 gör svaret <b>mindre</b>. Att dividera med ett tal mindre än 1 gör svaret <b>större</b>!</div>
<h3>Bråk, decimaltal och procent</h3>
<p>$$\\frac{3}{4} = 0{,}75 = 75\\,\\% \\qquad \\frac{1}{5} = 0{,}2 = 20\\,\\% \\qquad \\frac{1}{3} \\approx 0{,}333 \\approx 33{,}3\\,\\%$$</p>`,
  ex: [
    { q: 'Avrunda 12,648 till en decimal.', l: 'Siffran efter tiondelen är 4 → avrunda nedåt: $12{,}6$.' },
    { q: 'Beräkna $0{,}4\\cdot 0{,}07$.', l: '$4\\cdot 7 = 28$ och antalet decimaler är $1 + 2 = 3$: $0{,}028$.' },
    { q: 'Skriv $\\frac{3}{8}$ som decimaltal och i procent.', l: '$3/8 = 0{,}375 = 37{,}5\\,\\%$' }
  ],
  u: {
    txt: 'Välj ett tal och hur många decimaler du vill avrunda till. Tallinjen zoomar in kring talet.',
    r: [{ id: 'x', namn: 'Tal', min: 0, max: 10, steg: 0.001, v: 4.375, vis: function (v) { return fmt(v, 3); } }, { id: 'd', namn: 'Antal decimaler', min: 0, max: 2, v: 1 }],
    h: 160,
    rita: function (c, s, h) {
      var st = Math.pow(10, -s.d), a = Math.floor(s.x / st) * st, b = a + st, X = function (v) { return 40 + (v - a) / (b - a) * 560; };
      h.L(30, 90, 610, 90, '#334155', 2);
      for (var i = 0; i <= 10; i++) { var v = a + i * st / 10; h.L(X(v), 90 - (i % 5 ? 5 : 10), X(v), 90 + (i % 5 ? 5 : 10), '#334155', 1.5); }
      h.T(fmt(a, 3), X(a), 125, { a: 'center', f: 'bold 14px system-ui' }); h.T(fmt(b, 3), X(b), 125, { a: 'center', f: 'bold 14px system-ui' });
      h.T(fmt(a + st / 2, 4), X(a + st / 2), 125, { a: 'center', f: '12px system-ui', c: '#94a3b8' });
      var r = rund(s.x, s.d);
      h.cir(X(s.x), 90, 7, F.rd); h.T(fmt(s.x, 3), X(s.x), 60, { a: 'center', c: F.rd, f: 'bold 14px system-ui' });
      h.pil(X(s.x), 75, X(r), 75, F.gr, 2.5);
    },
    text: function (s) { var r = rund(s.x, s.d); return '$' + fm(s.x, 3) + ' \\approx ' + fm(r, s.d) + '$ – talet ligger närmast ' + fmt(r, s.d) + '. Mittpunkten (gränsen) är ' + fmt(Math.floor(s.x * Math.pow(10, s.d)) / Math.pow(10, s.d) + 0.5 * Math.pow(10, -s.d), 4) + '.'; }
  },
  ov: [
    [function () { var x = R(1000, 99999) / 1000, d = R(0, 2); return { q: 'Avrunda ' + fmt(x, 3) + ' till ' + (d === 0 ? 'ett heltal' : d === 1 ? 'en decimal' : 'två decimaler') + '.', a: rund(x, d), tol: 1e-9, l: fmt(x, 3) + ' ≈ ' + fmt(rund(x, d), d), t: 'Titta på siffran efter den plats du avrundar till.' }; },
    function () { var x = R(1, 9999) / 100, k = P([10, 100, 1000]), mul = Math.random() < 0.5; var v = mul ? x * k : x / k; return { q: 'Beräkna $' + fm(x) + (mul ? '\\cdot ' : ' / ') + fm(k) + '$', a: rund(v, 6), l: '$' + fm(rund(v, 6)) + '$', t: (mul ? 'Talet blir ' : 'Talet blir ') + k + ' gånger ' + (mul ? 'större' : 'mindre') + '.' }; },
    function () { var p = P([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [1, 10], [3, 10], [7, 10], [1, 20]]); return { q: 'Skriv $\\frac{' + p[0] + '}{' + p[1] + '}$ som decimaltal.', a: p[0] / p[1], l: '$' + p[0] + '/' + p[1] + ' = ' + fm(p[0] / p[1]) + '$' }; }],
    [function () { var a = R(2, 9), b = R(2, 9), da = R(1, 2), db = R(1, 2); var x = a / Math.pow(10, da), y = b / Math.pow(10, db); return { q: 'Beräkna $' + fm(x) + '\\cdot ' + fm(y) + '$', a: rund(x * y, 6), l: '$' + a + '\\cdot ' + b + ' = ' + a * b + '$ och antalet decimaler är ' + (da + db) + ': $' + fm(rund(x * y, 6)) + '$', t: 'Räkna utan decimaltecken och räkna sedan antalet decimaler.' }; },
    function () { var d = P([0.2, 0.5, 0.4, 0.3, 0.05]), q = R(3, 40); var a = rund(d * q, 4); return { q: 'Beräkna $' + fm(a) + ' / ' + fm(d) + '$', a: q, l: 'Förläng så att nämnaren blir ett heltal: $' + fm(a) + '/' + fm(d) + ' = ' + fm(rund(a * (d < 0.1 ? 100 : 10), 4)) + '/' + fm(rund(d * (d < 0.1 ? 100 : 10), 4)) + ' = ' + q + '$', t: 'Multiplicera båda talen med 10 (eller 100) så att du delar med ett heltal.' }; },
    function () { var p = P([[1, 8], [3, 8], [5, 8], [3, 20], [7, 20], [9, 25], [11, 50], [7, 40]]); return { q: 'Skriv $\\frac{' + p[0] + '}{' + p[1] + '}$ i procent.', a: rund(p[0] / p[1] * 100, 4), enh: '%', l: '$' + p[0] + '/' + p[1] + ' = ' + fm(p[0] / p[1]) + ' = ' + fm(p[0] / p[1] * 100) + '\\,\\%$' }; }],
    [function () { var x = R(12, 98), k = P([0.5, 0.8, 0.25, 0.4]); var alts = ['$' + fm(x) + '\\cdot ' + fm(k) + '$', '$' + fm(x) + ' / ' + fm(k) + '$', '$' + fm(x) + ' + ' + fm(k) + '$', '$' + fm(x) + ' - ' + fm(k) + '$']; return { q: 'Vilket uttryck har det <b>största</b> värdet? (Försök utan att räkna exakt.)', alt: alts, a: alts[1], l: 'Att dividera med ett tal mindre än 1 gör svaret större: $' + fm(x) + '/' + fm(k) + ' = ' + fm(x / k) + '$.', t: 'Vad händer när man dividerar med ett tal som är mindre än 1?' }; },
    function () { var pris = R(1200, 4999) / 100, n = R(3, 9); var v = rund(pris * n, 2); return { q: 'En kilo ost kostar ' + fmt(pris, 2) + ' kr. Vad kostar ' + n + ' kilo? Svara i kronor med två decimaler.', a: v, tol: 0.006, enh: 'kr', l: '$' + fm(pris, 2) + '\\cdot ' + n + ' = ' + fm(v, 2) + '$ kr. Överslag: $' + Math.round(pris) + '\\cdot ' + n + ' \\approx ' + Math.round(pris) * n + '$ – rimligt.' }; },
    function () { var a = R(2, 9) / 10, b = R(11, 39) / 100; var v = rund(a + b, 4), alt = [fm(v), fm(rund(a + b * 10, 3)), fm(rund(a * 10 + b, 3)), fm(rund(a + b / 10, 4))]; return { q: 'Beräkna $' + fm(a) + ' + ' + fm(b) + '$', a: v, l: 'Ställ upp så att decimaltecknen hamnar under varandra: $' + fm(a, 2) + ' + ' + fm(b, 2) + ' = ' + fm(v) + '$', t: 'Tiondelar adderas med tiondelar, hundradelar med hundradelar.' }; }]
  ],
  f: ['Avrunda: 0–4 nedåt, 5–9 uppåt', '$\\frac{1}{2} = 0{,}5 = 50\\,\\%$, $\\frac{1}{4} = 0{,}25 = 25\\,\\%$, $\\frac{1}{5} = 0{,}2 = 20\\,\\%$', 'Multiplikation med ett tal mindre än 1 ger mindre svar; division ger större svar'],
  o: { 'decimaltal': 'Ett tal med decimaltecken, t.ex. 3,75.', 'tiondel': 'En av tio lika delar; första siffran efter decimaltecknet.', 'avrunda': 'Ersätta ett tal med ett närliggande enklare tal.', 'hundradel': 'En av hundra lika delar; andra siffran efter decimaltecknet.' }
});

L({
  id: '1.6', t: 'Potenser och grundpotensform', ak: 8, lgr: ['T3'],
  ing: 'Potenser är ett kort sätt att skriva upprepad multiplikation. Med grundpotensform kan man skriva både jättestora och pyttesmå tal.',
  g: `<p>En <b>potens</b> består av en <b>bas</b> och en <b>exponent</b>:</p>
<p>$$2^5 = 2\\cdot 2\\cdot 2\\cdot 2\\cdot 2 = 32$$</p>
<p>Basen är 2 och exponenten är 5. Två specialfall: $a^1 = a$ och $a^0 = 1$.</p>
<h3>Tiopotenser</h3>
<p>$$10^3 = 1000 \\qquad 10^6 = 1\\,000\\,000 \\qquad 10^{-1} = 0{,}1 \\qquad 10^{-3} = 0{,}001$$</p>
<p>Prefix som kilo ($10^3$), mega ($10^6$), milli ($10^{-3}$) och mikro ($10^{-6}$) betyder tiopotenser.</p>
<h3>Grundpotensform</h3>
<p>Ett tal i <b>grundpotensform</b> skrivs $a\\cdot 10^n$ där $1 \\le a < 10$:</p>
<p>$$45\\,000 = 4{,}5\\cdot 10^4 \\qquad 0{,}0032 = 3{,}2\\cdot 10^{-3}$$</p>
<h3>Räkna med tiopotenser</h3>
<p>$$10^a\\cdot 10^b = 10^{a+b} \\qquad \\frac{10^a}{10^b} = 10^{a-b}$$</p>
<p>Exempel: $(3\\cdot 10^4)\\cdot(2\\cdot 10^5) = 6\\cdot 10^9$.</p>
<div class="tips">På miniräknare visas grundpotensform ofta som <code>4.5E4</code>. I den här kursen skriver du <code>4,5·10^4</code> eller <code>4,5*10^4</code>.</div>`,
  ex: [
    { q: 'Beräkna $3^4$.', l: '$3\\cdot 3\\cdot 3\\cdot 3 = 81$' },
    { q: 'Skriv 7 200 000 i grundpotensform.', l: 'Flytta decimaltecknet 6 steg: $7{,}2\\cdot 10^6$.' },
    { q: 'Jordens massa är ungefär $6\\cdot 10^{24}$ kg och månens $7\\cdot 10^{22}$ kg. Hur många gånger tyngre är jorden?', l: '$\\frac{6\\cdot 10^{24}}{7\\cdot 10^{22}} = \\frac{6}{7}\\cdot 10^2 \\approx 86$ gånger.' }
  ],
  u: {
    txt: 'Ändra exponenten och se hur stort talet $10^n$ är – och vad det motsvarar.',
    r: [{ id: 'n', namn: 'Exponent n', min: -9, max: 12, v: 3 }],
    text: function (s) {
      var n = s.n, ex = { '-9': 'nano – storleken på en molekyl (meter)', '-6': 'mikro – en bakterie är några mikrometer', '-3': 'milli – en millimeter', '-2': 'centi – en centimeter', '-1': 'deci – en deciliter', '0': 'ett', '1': 'tio – fingrar', '2': 'hundra – en hektar är 100 ar', '3': 'kilo – ett kilogram är 1000 gram', '6': 'mega – en miljon', '9': 'giga – en miljard; Jordens befolkning är ca $8\\cdot 10^9$', '12': 'tera – en biljon' };
      var dec = n >= 0 ? '1' + '0'.repeat(n) : '0,' + '0'.repeat(-n - 1) + '1';
      if (n >= 0 && dec.length > 4) dec = dec.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return '<p style="font-size:1.3rem">$10^{' + n + '} = $ ' + dec + '</p>' + (ex[String(n)] ? '<p>' + ex[String(n)] + '</p>' : '') +
        '<div style="display:flex;gap:2px;flex-wrap:wrap;margin-top:6px">' + Array(Math.min(Math.abs(n), 12)).fill('<span style="background:' + (n >= 0 ? '#2563eb' : '#db2777') + ';color:#fff;border-radius:4px;padding:0 6px">' + (n >= 0 ? '·10' : '/10') + '</span>').join('') + '</div>';
    }
  },
  ov: [
    [function () { var b = R(2, 5), e = R(2, 5); if (b === 5 && e > 4) e = 4; return { q: 'Beräkna $' + b + '^' + e + '$', a: Math.pow(b, e), l: '$' + Array(e).fill(b).join('\\cdot ') + ' = ' + Math.pow(b, e) + '$', t: 'Exponenten talar om hur många gånger basen ska multipliceras med sig själv.' }; },
    function () { var n = R(-4, 7); return { q: 'Skriv $10^{' + n + '}$ som ett vanligt tal.', a: Math.pow(10, n), l: '$10^{' + n + '} = ' + fm(Math.pow(10, n), 8) + '$' }; },
    function () { var a = R(2, 8), b = R(2, 8); return { q: 'Skriv $10^{' + a + '}\\cdot 10^{' + b + '}$ som en enda tiopotens. Vad blir exponenten?', a: a + b, fore: '$10^{?}$, exponent = ', l: '$10^{' + a + '+' + b + '} = 10^{' + (a + b) + '}$', t: 'Addera exponenterna.' }; }],
    [function () { var m = R(11, 99) / 10, n = R(3, 8); var v = rund(m * Math.pow(10, n), 6); return { q: 'Skriv ' + fmt(v) + ' i grundpotensform.', a: v, typ: 'gpf', l: '$' + fm(m) + '\\cdot 10^{' + n + '}$', t: 'Flytta decimaltecknet tills du får ett tal mellan 1 och 10. Räkna antalet steg.' }; },
    function () { var m = R(11, 99) / 10, n = -R(2, 5); var v = rund(m * Math.pow(10, n), 10); return { q: 'Skriv ' + fmt(v, 10) + ' i grundpotensform.', a: v, typ: 'gpf', l: '$' + fm(m) + '\\cdot 10^{' + n + '}$', t: 'För små tal blir exponenten negativ.' }; },
    function () { var m = R(11, 99) / 10, n = R(2, 6); return { q: 'Skriv $' + fm(m) + '\\cdot 10^{' + n + '}$ som ett vanligt tal.', a: rund(m * Math.pow(10, n), 6), l: 'Flytta decimaltecknet ' + n + ' steg åt höger: ' + fmt(m * Math.pow(10, n)) + '.' }; }],
    [function () { var a = R(1, 4), b = R(2, 4), x = R(2, 6), y = R(2, 6); var v = a * b * Math.pow(10, x + y); return { q: 'Beräkna $(' + a + '\\cdot 10^{' + x + '})\\cdot(' + b + '\\cdot 10^{' + y + '})$ och svara i grundpotensform.', a: v, typ: 'gpf', l: '$' + a * b + '\\cdot 10^{' + (x + y) + '}$' + (a * b >= 10 ? ' $= ' + fm(a * b / 10) + '\\cdot 10^{' + (x + y + 1) + '}$' : ''), t: 'Multiplicera talen för sig och tiopotenserna för sig.' }; },
    function () { var a = P([6, 8, 9]), b = P([2, 3]), x = R(6, 9), y = R(2, 4); var v = a / b * Math.pow(10, x - y); return { q: 'Beräkna $\\frac{' + a + '\\cdot 10^{' + x + '}}{' + b + '\\cdot 10^{' + y + '}}$ och svara i grundpotensform.', a: v, typ: 'gpf', l: '$' + fm(a / b) + '\\cdot 10^{' + (x - y) + '}$', t: 'Dividera talen för sig och subtrahera exponenterna.' }; },
    function () {
      var pool = SH([[2, 10], [10, 2], [3, 6], [6, 3], [4, 5], [5, 4], [2, 9], [9, 2], [3, 5], [5, 3], [7, 3], [3, 7]]), val = [], sett = {};
      pool.forEach(function (x) { var v = Math.pow(x[0], x[1]); if (val.length < 4 && !sett[v]) { sett[v] = 1; val.push([x, v]); } });
      var mx = val.reduce(function (m, x) { return x[1] > m[1] ? x : m; });
      var t = function (x) { return '$' + x[0][0] + '^{' + x[0][1] + '}$'; };
      return { q: 'Vilket tal är störst?', alt: val.map(t), a: t(mx), l: val.map(function (x) { return '$' + x[0][0] + '^{' + x[0][1] + '} = ' + fm(x[1]) + '$'; }).join(', '), t: 'Räkna ut potenserna – eller jämför smart.' };
    }]
  ],
  f: ['$a^n = a\\cdot a\\cdot\\ldots\\cdot a$ ($n$ faktorer)', '$a^0 = 1$', 'Grundpotensform: $a\\cdot 10^n$ där $1 \\le a < 10$', '$10^a\\cdot 10^b = 10^{a+b}$ och $\\frac{10^a}{10^b} = 10^{a-b}$'],
  o: { 'potens': 'Ett uttryck som $a^n$, kort för upprepad multiplikation.', 'bas': 'Talet som multipliceras med sig självt i en potens.', 'exponent': 'Talet som anger hur många gånger basen multipliceras.', 'grundpotensform': 'Skrivsätt $a\\cdot 10^n$ med $1 \\le a < 10$.', 'prefix': 'Förled som kilo, milli och mega som betyder en tiopotens.' }
});

L({
  id: '1.7', t: 'Kvadratrötter och reella tal', ak: 8, lgr: ['T1'], m: 'pythagoras',
  ing: 'Kvadratroten är motsatsen till att kvadrera. Här upptäcker du också att det finns tal som inte kan skrivas som bråk.',
  g: `<p><b>Kvadratroten</b> ur ett tal $a$, $\\sqrt{a}$, är det positiva tal som multiplicerat med sig självt blir $a$:</p>
<p>$$\\sqrt{49} = 7 \\text{ eftersom } 7\\cdot 7 = 49$$</p>
<p>Tal som 1, 4, 9, 16, 25, 36, … kallas <b>kvadrattal</b>. Om en kvadrat har arean $a$ så är sidan $\\sqrt{a}$.</p>
<h3>Uppskatta kvadratrötter</h3>
<p>$\\sqrt{50}$ ligger mellan $\\sqrt{49} = 7$ och $\\sqrt{64} = 8$, nära 7. Med räknare: $\\sqrt{50} \\approx 7{,}07$.</p>
<h3>Talmängder</h3>
<ul><li><b>Naturliga tal</b>: 0, 1, 2, 3, …</li>
<li><b>Hela tal</b>: …, −2, −1, 0, 1, 2, …</li>
<li><b>Rationella tal</b>: tal som kan skrivas som bråk, t.ex. $\\frac{3}{4}$, $-2$ och $0{,}333\\ldots = \\frac{1}{3}$.</li>
<li><b>Irrationella tal</b>: tal som <i>inte</i> kan skrivas som bråk, t.ex. $\\sqrt{2}$ och $\\pi$. Decimalerna tar aldrig slut och upprepar sig aldrig.</li>
<li><b>Reella tal</b>: alla rationella och irrationella tal tillsammans – alla punkter på tallinjen.</li></ul>
<div class="tips">Enligt en gammal berättelse blev pythagoréerna chockade när de upptäckte att diagonalen i en kvadrat med sidan 1 – alltså $\\sqrt{2}$ – inte kan skrivas som ett bråk.</div>`,
  ex: [
    { q: 'Beräkna $\\sqrt{144}$.', l: '$12\\cdot 12 = 144$, så $\\sqrt{144} = 12$.' },
    { q: 'Mellan vilka två heltal ligger $\\sqrt{30}$?', l: '$5^2 = 25$ och $6^2 = 36$, så $\\sqrt{30}$ ligger mellan 5 och 6.' },
    { q: 'En kvadratisk gräsmatta har arean 200 m². Hur lång är sidan?', l: '$\\sqrt{200} \\approx 14{,}1$ m' }
  ],
  u: {
    txt: 'Dra i reglaget för arean. Sidan i kvadraten är kvadratroten ur arean.',
    r: [{ id: 'a', namn: 'Area', min: 1, max: 150, v: 50 }], h: 300,
    rita: function (c, s, h) {
      var sk = 22, sida = Math.sqrt(s.a), x0 = 30, y0 = 280;
      for (var i = 0; i <= 12; i++) { h.L(x0 + i * sk, y0, x0 + i * sk, y0 - 12 * sk, '#eef2f7', 1); h.L(x0, y0 - i * sk, x0 + 12 * sk, y0 - i * sk, '#eef2f7', 1); }
      var fl = Math.floor(sida), ce = Math.ceil(sida);
      h.rect(x0, y0 - ce * sk, ce * sk, ce * sk, null, '#cbd5e1', 1);
      h.rect(x0, y0 - sida * sk, sida * sk, sida * sk, 'rgba(37,99,235,.25)', F.bl, 2.5);
      h.rect(x0, y0 - fl * sk, fl * sk, fl * sk, null, '#94a3b8', 1.5);
      h.T('sida ≈ ' + fmt(sida, 2), x0 + 12 * sk + 20, 60, { f: 'bold 18px system-ui', c: F.bl });
      h.T('area = ' + s.a, x0 + 12 * sk + 20, 95, { f: '16px system-ui' });
      h.T(fl + '² = ' + fl * fl + '  ≤  ' + s.a + '  ≤  ' + ce * ce + ' = ' + ce + '²', x0 + 12 * sk + 20, 135, { f: '14px system-ui', c: '#475569' });
    },
    text: function (s) { var r = Math.sqrt(s.a); return Number.isInteger(r) ? '$\\sqrt{' + s.a + '} = ' + r + '$ – ' + s.a + ' är ett kvadrattal!' : '$\\sqrt{' + s.a + '} \\approx ' + fm(r, 3) + '$ – ligger mellan ' + Math.floor(r) + ' och ' + Math.ceil(r) + '.'; }
  },
  ov: [
    [function () { var n = R(2, 15); return { q: 'Beräkna $\\sqrt{' + n * n + '}$', a: n, l: '$' + n + '\\cdot ' + n + ' = ' + n * n + '$', t: 'Vilket tal gånger sig självt blir ' + n * n + '?' }; },
    function () { var n = R(2, 20); return { q: 'Beräkna $' + n + '^2$', a: n * n, l: '$' + n + '\\cdot ' + n + ' = ' + n * n + '$' }; },
    function () { var n = R(3, 12); return { q: 'En kvadrat har arean ' + n * n + ' cm². Hur lång är sidan?', a: n, enh: 'cm', l: '$\\sqrt{' + n * n + '} = ' + n + '$ cm' }; }],
    [function () { var n; do { n = R(5, 140); } while (Number.isInteger(Math.sqrt(n))); var f = Math.floor(Math.sqrt(n)); return { q: 'Mellan vilka två på varandra följande heltal ligger $\\sqrt{' + n + '}$?', a: [f, f + 1], f: ['\\text{mellan}', '\\text{och}'], typ: 'multi', l: '$' + f + '^2 = ' + f * f + '$ och $' + (f + 1) + '^2 = ' + (f + 1) * (f + 1) + '$.', t: 'Leta upp de kvadrattal som ligger närmast ' + n + '.' }; },
    function () { var t = P([['$\\sqrt{2}$', 'irrationellt'], ['$\\pi$', 'irrationellt'], ['$\\sqrt{16}$', 'rationellt'], ['$0{,}25$', 'rationellt'], ['$-\\frac{7}{3}$', 'rationellt'], ['$\\sqrt{3}$', 'irrationellt'], ['$0{,}333\\ldots$', 'rationellt']]); return { q: 'Är talet ' + t[0] + ' rationellt eller irrationellt?', alt: ['rationellt', 'irrationellt'], blanda: false, a: t[1], l: t[1] === 'rationellt' ? 'Talet kan skrivas som ett bråk.' : 'Talet kan inte skrivas som ett bråk – decimalerna tar aldrig slut och upprepas inte.' }; },
    function () { var a = P([4, 9, 16, 25, 36]), b = P([4, 9, 16, 25, 49]); return { q: 'Beräkna $\\sqrt{' + a + '} + \\sqrt{' + b + '}$', a: Math.sqrt(a) + Math.sqrt(b), l: '$' + Math.sqrt(a) + ' + ' + Math.sqrt(b) + ' = ' + (Math.sqrt(a) + Math.sqrt(b)) + '$' }; }],
    [function () { var n; do { n = R(10, 300); } while (Number.isInteger(Math.sqrt(n))); return { q: 'Uppskatta $\\sqrt{' + n + '}$ med en decimal (använd gärna räknare).', a: rund(Math.sqrt(n), 1), tol: 0.051, l: '$\\sqrt{' + n + '} \\approx ' + fm(Math.sqrt(n), 3) + ' \\approx ' + fm(rund(Math.sqrt(n), 1)) + '$' }; },
    function () { var a = P([2, 3, 5]), k = P([2, 3, 4]); return { q: 'Beräkna $\\sqrt{' + a * k * k + '}\\cdot\\sqrt{' + a + '}$ (utan räknare!).', a: a * k, l: '$\\sqrt{' + a * k * k + '}\\cdot\\sqrt{' + a + '} = \\sqrt{' + a * k * k * a + '} = ' + a * k + '$', t: 'Det gäller att $\\sqrt{a}\\cdot\\sqrt{b} = \\sqrt{a\\cdot b}$.' }; },
    function () { var a = R(3, 8); var t = [['$\\sqrt{' + (a * a + 1) + '}$', Math.sqrt(a * a + 1)], ['$' + a + '{,}1$', a + 0.1], ['$\\frac{' + (2 * a + 1) + '}{2}$', (2 * a + 1) / 2], ['$' + a + '$', a]]; var mx = t.reduce(function (m, x) { return x[1] > m[1] ? x : m; }); return { q: 'Vilket av talen är störst?', alt: t.map(function (x) { return x[0]; }), a: mx[0], l: t.map(function (x) { return x[0] + ' ≈ ' + fmt(x[1], 3); }).join(', ') }; }]
  ],
  f: ['$\\sqrt{a}\\cdot\\sqrt{a} = a$', 'Kvadrattal: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, …', '$\\sqrt{a}\\cdot\\sqrt{b} = \\sqrt{ab}$', 'Reella tal = rationella tal + irrationella tal'],
  o: { 'kvadratrot': 'Det positiva tal som multiplicerat med sig självt ger talet under rottecknet.', 'kvadrattal': 'Ett tal som är ett heltal i kvadrat, t.ex. 36 = 6².', 'rationellt tal': 'Tal som kan skrivas som ett bråk med heltal i täljare och nämnare.', 'irrationellt tal': 'Tal som inte kan skrivas som ett bråk, t.ex. √2 och π.', 'reella tal': 'Alla tal på tallinjen – rationella och irrationella.' }
});

L({
  id: '1.8', t: 'Primtal och delbarhet', ak: 7, lgr: ['T1'], m: 'euklides',
  ing: 'Primtal är talens byggstenar. Här lär du dig delbarhetsregler, primtalsfaktorisering, SGD och MGM.',
  g: `<p>Ett <b>primtal</b> är ett heltal större än 1 som bara är delbart med 1 och sig självt: 2, 3, 5, 7, 11, 13, 17, 19, 23, … Talet 1 räknas inte som primtal.</p>
<h3>Delbarhetsregler</h3>
<ul><li>Delbart med <b>2</b>: sista siffran är jämn.</li>
<li>Delbart med <b>3</b>: siffersumman är delbar med 3. (372: 3+7+2 = 12 ✓)</li>
<li>Delbart med <b>5</b>: sista siffran är 0 eller 5.</li>
<li>Delbart med <b>9</b>: siffersumman är delbar med 9.</li>
<li>Delbart med <b>10</b>: sista siffran är 0.</li></ul>
<h3>Primtalsfaktorisering</h3>
<p>Varje heltal större än 1 kan skrivas som en produkt av primtal på precis ett sätt:</p>
<p>$$60 = 2\\cdot 2\\cdot 3\\cdot 5 = 2^2\\cdot 3\\cdot 5$$</p>
<h3>SGD och MGM</h3>
<p><b>SGD</b> (största gemensamma delare) är det största tal som delar båda talen. <b>MGM</b> (minsta gemensamma multipel) är det minsta tal som båda talen delar.</p>
<p>$$12 = 2^2\\cdot 3,\\quad 18 = 2\\cdot 3^2 \\;\\Rightarrow\\; \\text{SGD} = 2\\cdot 3 = 6,\\quad \\text{MGM} = 2^2\\cdot 3^2 = 36$$</p>
<div class="tips"><b>Euklides</b> bevisade för över 2 300 år sedan att det finns oändligt många primtal. Han beskrev också en smart metod – <i>Euklides algoritm</i> – för att hitta SGD.</div>`,
  ex: [
    { q: 'Är 117 delbart med 3? Med 9?', l: 'Siffersumman är $1+1+7 = 9$. Den är delbar med både 3 och 9, så 117 är delbart med båda.' },
    { q: 'Primtalsfaktorisera 84.', l: '$84 = 2\\cdot 42 = 2\\cdot 2\\cdot 21 = 2\\cdot 2\\cdot 3\\cdot 7 = 2^2\\cdot 3\\cdot 7$' },
    { q: 'En buss går var 12:e minut och en annan var 15:e minut. Båda går kl. 8.00. När går de samtidigt nästa gång?', l: 'MGM(12, 15) = 60. De går samtidigt igen kl. 9.00.' }
  ],
  u: {
    txt: '<b>Eratosthenes såll</b>: stryk alla multipler av 2, sedan av 3, 5 och 7. De tal som blir kvar är primtal! Tryck på <b>Stryk nästa</b>.',
    init: function (s) { s.steg = 0; },
    k: [{ t: 'Stryk nästa ▶', f: function (s) { if (s.steg < 4) s.steg++; } }, { t: 'Börja om ↺', f: function (s) { s.steg = 0; } }],
    h: 330,
    rita: function (c, s, h) {
      var pr = [2, 3, 5, 7], fa = ['#bfdbfe', '#fde68a', '#fbcfe8', '#c7d2fe'], w = 58, hh = 30;
      for (var n = 1; n <= 100; n++) {
        var i = (n - 1) % 10, j = Math.floor((n - 1) / 10), x = 30 + i * w, y = 10 + j * (hh + 2), col = '#fff', stru = false;
        if (n === 1) { col = '#e5e7eb'; stru = true; }
        for (var k = 0; k < s.steg; k++) if (n !== pr[k] && n % pr[k] === 0) { col = fa[k]; stru = true; break; }
        var arP = !stru && s.steg === 4 && n > 1;
        h.rect(x, y, w - 3, hh, arP ? '#16a34a' : col, '#cbd5e1');
        h.T(String(n), x + (w - 3) / 2, y + 20, { a: 'center', f: (arP ? 'bold ' : '') + '14px system-ui', c: arP ? '#fff' : stru ? '#94a3b8' : '#0f172a' });
      }
    },
    text: function (s) { return s.steg === 0 ? 'Talet 1 är inget primtal. Tryck för att stryka multiplerna av 2.' : s.steg < 4 ? 'Strukit multipler av ' + [2, 3, 5, 7].slice(0, s.steg).join(', ') + '.' : '<b>De gröna talen är alla 25 primtal under 100.</b> Varför räcker det att stryka multipler av 2, 3, 5 och 7? Eftersom $11\\cdot 11 = 121 > 100$.'; }
  },
  ov: [
    [function () { var n = R(11, 99); var p = arPrimtal(n); return { q: 'Är ' + n + ' ett primtal?', alt: ['Ja', 'Nej'], blanda: false, a: p ? 'Ja' : 'Nej', l: p ? n + ' är bara delbart med 1 och ' + n + '.' : n + ' = ' + primfaktorer(n).join('·') + ', så det är inget primtal.', t: 'Prova att dela med 2, 3, 5 och 7.' }; },
    function () { var d = P([2, 3, 5, 9]), n = Math.random() < 0.5 ? d * R(12, 111) : d * R(12, 111) + R(1, d - 1); var ja = n % d === 0; return { q: 'Är ' + n + ' delbart med ' + d + '?', alt: ['Ja', 'Nej'], blanda: false, a: ja ? 'Ja' : 'Nej', l: (d === 3 || d === 9 ? 'Siffersumman är ' + String(n).split('').reduce(function (a, b) { return a + (+b); }, 0) + '. ' : '') + (ja ? 'Ja, ' + n + ' = ' + d + '·' + n / d + '.' : 'Nej, det blir en rest.') }; },
    function () { var a = R(2, 20), b = R(2, 20); var g = gcd(a, b); var k = R(2, 4); return { q: 'Vilket är det största talet som delar både ' + a * k + ' och ' + b * k + '?', a: gcd(a * k, b * k), l: 'SGD(' + a * k + ', ' + b * k + ') = ' + gcd(a * k, b * k), t: 'Lista delarna till det minsta talet och kontrollera vilken som är störst och delar båda.' }; }],
    [function () { var f = []; for (var i = 0; i < R(3, 5); i++) f.push(P([2, 2, 3, 3, 5, 7, 11])); var n = f.reduce(function (a, b) { return a * b; }, 1); if (n > 999) { f = [2, 3, 5]; n = 30; } f.sort(function (a, b) { return a - b; }); return { q: 'Primtalsfaktorisera ' + n + '.', a: n, typ: 'faktor', l: '$' + n + ' = ' + f.join('\\cdot ') + '$', ph: 't.ex. 2·2·3' }; },
    function () { var a = R(2, 6) * P([2, 3, 4, 6]), b = R(2, 6) * P([2, 3, 4, 6]); while (a === b) b += 2; return { q: 'Bestäm SGD(' + a + ', ' + b + ').', a: gcd(a, b), l: a + ' = ' + primfaktorer(a).join('·') + ' och ' + b + ' = ' + primfaktorer(b).join('·') + '. SGD = ' + gcd(a, b) + '.', t: 'Faktorisera båda talen och ta med de gemensamma faktorerna.' }; }],
    [function () { var a = P([4, 6, 8, 9, 10, 12, 15]), b = P([6, 8, 10, 12, 14, 18, 20]); while (a === b) b = P([6, 8, 10, 12, 14, 18, 20]); return { q: 'En buss går var ' + a + ':e minut och en annan var ' + b + ':e minut. De går samtidigt kl. 12.00. Hur många minuter dröjer det innan de går samtidigt igen?', a: lcm(a, b), enh: 'min', l: 'MGM(' + a + ', ' + b + ') = ' + lcm(a, b) + ' minuter.', t: 'Leta efter det minsta talet som finns i båda multiplikationstabellerna.' }; },
    function () { var k = P([6, 8, 9, 12, 15]), a = k * R(2, 5), b = k * R(2, 5); while (gcd(a, b) !== k) b = k * R(2, 7); return { q: 'Ett rum är ' + a + ' dm långt och ' + b + ' dm brett. Golvet ska täckas med så stora kvadratiska plattor som möjligt, utan att någon platta behöver kapas. Hur lång (i dm) ska sidan på plattorna vara?', a: k, enh: 'dm', l: 'Sidan ska dela både ' + a + ' och ' + b + ': SGD = ' + k + ' dm.' }; },
    function () { var p = P([11, 13, 17, 19, 23]), q = P([3, 7, 11, 13]); var n = p * q; return { q: 'Är ' + n + ' ett primtal?', alt: ['Ja', 'Nej'], blanda: false, a: 'Nej', l: n + ' = ' + Math.min(p, q) + '·' + Math.max(p, q) + '.', t: 'Prova att dividera med primtalen 7, 11 och 13.' }; }]
  ],
  f: ['Primtal: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, …', 'Delbar med 3 (9): siffersumman är delbar med 3 (9)', 'SGD: produkten av gemensamma primfaktorer', 'MGM: minsta tal som båda talen delar; $\\text{SGD}\\cdot\\text{MGM} = a\\cdot b$'],
  o: { 'primtal': 'Heltal större än 1 som bara är delbart med 1 och sig självt.', 'primtalsfaktorisering': 'Att skriva ett tal som en produkt av primtal.', 'SGD': 'Största gemensamma delare.', 'MGM': 'Minsta gemensamma multipel.', 'siffersumma': 'Summan av siffrorna i ett tal.', 'delare': 'Ett tal som går jämnt upp i ett annat tal.' }
});

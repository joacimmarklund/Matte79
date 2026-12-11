/* Modul 3 – Geometri */
var KROPPAR = [
  { n: 'Tetraeder (triangulär pyramid)', v: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], e: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], s: 4 },
  { n: 'Kub', v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], s: 6 },
  { n: 'Oktaeder', v: [[1.4, 0, 0], [-1.4, 0, 0], [0, 1.4, 0], [0, -1.4, 0], [0, 0, 1.4], [0, 0, -1.4]], e: [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]], s: 8 },
  { n: 'Kvadratisk pyramid', v: [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1], [0, -1.2, 0]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]], s: 5 },
  { n: 'Tresidigt prisma', v: [[-1, 1, -1], [1, 1, -1], [0, 1, 0.8], [-1, -1, -1], [1, -1, -1], [0, -1, 0.8]], e: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]], s: 5 },
  { n: 'Femsidigt prisma', v: (function () { var v = []; for (var y = -1; y <= 1; y += 2) for (var i = 0; i < 5; i++) v.push([1.2 * Math.cos(i * 2 * Math.PI / 5), y, 1.2 * Math.sin(i * 2 * Math.PI / 5)]); return v; })(), e: (function () { var e = []; for (var i = 0; i < 5; i++) { e.push([i, (i + 1) % 5]); e.push([5 + i, 5 + (i + 1) % 5]); e.push([i, i + 5]); } return e; })(), s: 7 }
];

L({
  id: '3.1', t: 'Vinklar och vinkelsummor', ak: 7, lgr: ['G1', 'G4'],
  ing: 'Vinklar finns i allt från tak till fotbollsplaner. Här lär du dig vinkelsummor och samband mellan vinklar.',
  g: `<p>Vinklar mäts i <b>grader</b> (°). Ett helt varv är 360°.</p>
<table class="tab"><tr><th>Vinkeltyp</th><th>Storlek</th></tr><tr><td>Spetsig vinkel</td><td>mindre än 90°</td></tr><tr><td>Rät vinkel</td><td>90°</td></tr><tr><td>Trubbig vinkel</td><td>mellan 90° och 180°</td></tr><tr><td>Rak vinkel</td><td>180°</td></tr></table>
<h3>Vinklar vid linjer</h3>
<ul><li><b>Sidovinklar</b> ligger bredvid varandra på en rät linje. Summan är 180°.</li>
<li><b>Vertikalvinklar</b> ligger mitt emot varandra när två linjer korsar varandra. De är lika stora.</li></ul>
<h3>Vinkelsummor</h3>
<ul><li>I en <b>triangel</b> är vinkelsumman 180°.</li>
<li>I en <b>fyrhörning</b> är vinkelsumman 360° (den kan delas i två trianglar).</li>
<li>I en <b>n-hörning</b> är vinkelsumman $(n - 2)\\cdot 180°$.</li></ul>
<p>I en <b>regelbunden</b> n-hörning är alla vinklar lika stora: varje vinkel är $\\frac{(n-2)\\cdot 180°}{n}$.</p>`,
  ex: [
    { q: 'I en triangel är två vinklar 47° och 68°. Hur stor är den tredje?', l: '$180° - 47° - 68° = 65°$' },
    { q: 'Hur stor är varje vinkel i en regelbunden sexhörning?', l: 'Vinkelsumman är $(6-2)\\cdot 180° = 720°$, så varje vinkel är $720°/6 = 120°$.' },
    { q: 'En sidovinkel till 35° – hur stor är den?', l: '$180° - 35° = 145°$' }
  ],
  u: {
    txt: 'Ändra två av triangelns vinklar. Den tredje bestäms alltid så att summan blir 180°.',
    r: [{ id: 'A', namn: 'Vinkel A', min: 10, max: 150, v: 50, vis: function (v) { return v + '°'; } }, { id: 'B', namn: 'Vinkel B', min: 10, max: 150, v: 70, vis: function (v) { return v + '°'; } }], h: 300,
    rita: function (c, s, h) {
      var A = s.A, B = Math.min(s.B, 170 - s.A), C = 180 - A - B, rad = Math.PI / 180;
      var bas = 360, ac = bas * Math.sin(B * rad) / Math.sin(C * rad);
      var p1 = [140, 270], p2 = [140 + bas, 270], p3 = [140 + ac * Math.cos(A * rad), 270 - ac * Math.sin(A * rad)];
      var sk = Math.min(1, 240 / (270 - p3[1] + 1)); if (sk < 1) { p3 = [140 + (p3[0] - 140) * sk, 270 - (270 - p3[1]) * sk]; p2 = [140 + bas * sk, 270]; }
      h.poly([p1, p2, p3], 'rgba(13,148,136,.12)', F.tu, 3);
      h.bage(p1[0], p1[1], 30, -A * rad, 0, 'rgba(37,99,235,.35)'); h.bage(p2[0], p2[1], 30, Math.PI, Math.PI + B * rad, 'rgba(234,88,12,.35)');
      var a3 = Math.atan2(p1[1] - p3[1], p1[0] - p3[0]), b3 = Math.atan2(p2[1] - p3[1], p2[0] - p3[0]);
      h.bage(p3[0], p3[1], 30, Math.min(a3, b3), Math.max(a3, b3), 'rgba(219,39,119,.35)');
      h.T('A = ' + A + '°', p1[0] - 10, p1[1] + 22, { f: 'bold 14px system-ui', c: F.bl });
      h.T('B = ' + B + '°', p2[0] - 50, p2[1] + 22, { f: 'bold 14px system-ui', c: F.or });
      h.T('C = ' + C + '°', p3[0] + 10, p3[1] - 8, { f: 'bold 14px system-ui', c: F.ro });
    },
    text: function (s) { var B = Math.min(s.B, 170 - s.A); return '$' + s.A + '° + ' + B + '° + ' + (180 - s.A - B) + '° = 180°$' + (s.B !== B ? ' <small>(B begränsas så att C är minst 10°)</small>' : ''); }
  },
  ov: [
    [function () { var a = R(20, 100), b = R(15, 160 - a); return { q: 'I en triangel är två av vinklarna ' + a + '° och ' + b + '°. Hur stor är den tredje vinkeln?', a: 180 - a - b, enh: '°', l: '$180° - ' + a + '° - ' + b + '° = ' + (180 - a - b) + '°$' }; },
    function () { var a = R(15, 165); return { q: 'Två vinklar är sidovinklar. Den ena är ' + a + '°. Hur stor är den andra?', a: 180 - a, enh: '°', l: '$180° - ' + a + '° = ' + (180 - a) + '°$' }; },
    function () { var a = R(15, 165); var typ = a < 90 ? 'spetsig' : a === 90 ? 'rät' : 'trubbig'; return { q: 'Vilken sorts vinkel är ' + a + '°?', alt: ['spetsig', 'rät', 'trubbig'], blanda: false, a: typ, l: 'Spetsig < 90°, rät = 90°, trubbig mellan 90° och 180°.' }; }],
    [function () { var a = R(50, 120), b = R(50, 120), c = R(50, 120); var d = 360 - a - b - c; if (d < 20) { a = 80; b = 90; c = 100; d = 90; } return { q: 'I en fyrhörning är tre vinklar ' + a + '°, ' + b + '° och ' + c + '°. Hur stor är den fjärde?', a: d, enh: '°', l: '$360° - ' + a + '° - ' + b + '° - ' + c + '° = ' + d + '°$' }; },
    function () { var a = R(20, 160); return { q: 'Två linjer korsar varandra. En av vinklarna är ' + a + '°. Hur stor är vertikalvinkeln till den?', a: a, enh: '°', l: 'Vertikalvinklar är lika stora: ' + a + '°.' }; },
    function () { var top = R(20, 140); if ((180 - top) % 2) top++; return { q: 'En likbent triangel har toppvinkeln ' + top + '°. Hur stor är var och en av basvinklarna?', a: (180 - top) / 2, enh: '°', l: 'Basvinklarna är lika stora: $(180° - ' + top + '°)/2 = ' + (180 - top) / 2 + '°$' }; }],
    [function () { var n = P([5, 6, 8, 9, 10, 12]); return { q: 'Hur stor är varje vinkel i en regelbunden ' + n + '-hörning?', a: (n - 2) * 180 / n, enh: '°', l: 'Vinkelsumman: $(' + n + ' - 2)\\cdot 180° = ' + (n - 2) * 180 + '°$. Varje vinkel: $' + (n - 2) * 180 + '°/' + n + ' = ' + fm((n - 2) * 180 / n) + '°$' }; },
    function () { var n = R(5, 12); return { q: 'Vad är vinkelsumman i en ' + n + '-hörning?', a: (n - 2) * 180, enh: '°', l: '$(' + n + ' - 2)\\cdot 180° = ' + (n - 2) * 180 + '°$', t: 'En n-hörning kan delas in i n − 2 trianglar.' }; },
    function () { var x = R(15, 40); var a = 2 * x, b = x + 20; var c = 180 - a - b; if (c <= 0) { x = 30; a = 60; b = 50; c = 70; } return { q: 'Vinklarna i en triangel är $2x$, $x + 20°$ och $' + c + '°$. Hur stor är $x$?', a: x, enh: '°', l: '$2x + x + 20° + ' + c + '° = 180°$ ger $3x = ' + (160 - c) + '°$ och $x = ' + x + '°$.' }; }]
  ],
  f: ['Triangel: $A + B + C = 180°$', 'Fyrhörning: vinkelsumma $360°$', 'n-hörning: vinkelsumma $(n - 2)\\cdot 180°$', 'Sidovinklar: summa $180°$. Vertikalvinklar: lika stora'],
  o: { 'spetsig vinkel': 'Vinkel mindre än 90°.', 'trubbig vinkel': 'Vinkel mellan 90° och 180°.', 'rät vinkel': 'Vinkel som är exakt 90°.', 'sidovinklar': 'Två vinklar bredvid varandra på en rät linje; summan är 180°.', 'vertikalvinklar': 'Motstående vinklar när två linjer korsas; de är lika stora.', 'regelbunden månghörning': 'Månghörning där alla sidor och vinklar är lika stora.' }
});

L({
  id: '3.2', t: 'Geometriska objekt och kroppar', ak: 7, lgr: ['G1'], m: 'euler',
  ing: 'Trianglar, fyrhörningar, cirklar och tredimensionella kroppar – här lär du dig namnen och egenskaperna, och en överraskande formel av Euler.',
  g: `<h3>Månghörningar</h3>
<ul><li><b>Trianglar</b>: liksidig (alla sidor lika), likbent (två sidor lika), rätvinklig (en vinkel 90°).</li>
<li><b>Fyrhörningar</b>: kvadrat, rektangel, romb (alla sidor lika), parallellogram (motstående sidor parallella), parallelltrapets (ett par parallella sidor).</li></ul>
<h3>Cirkeln</h3>
<p>Cirkelns <b>medelpunkt</b>, <b>radie</b> $r$ (från medelpunkten till randen) och <b>diameter</b> $d = 2r$.</p>
<h3>Kroppar</h3>
<p>Tredimensionella figurer kallas <b>kroppar</b>: kub, rätblock, prisma, pyramid, cylinder, kon och klot. En kropp med plana sidor har <b>hörn</b>, <b>kanter</b> och <b>sidoytor</b>.</p>
<h3>Eulers polyederformel</h3>
<p>För varje kropp med plana sidoytor (utan hål) gäller:</p>
<p>$$H - K + S = 2$$</p>
<p>där $H$ är antalet hörn, $K$ antalet kanter och $S$ antalet sidoytor. För en kub: $8 - 12 + 6 = 2$.</p>`,
  ex: [
    { q: 'Hur många hörn, kanter och sidoytor har ett rätblock?', l: '8 hörn, 12 kanter och 6 sidoytor. Kontroll: $8 - 12 + 6 = 2$ ✓' },
    { q: 'En kropp har 6 hörn och 5 sidoytor. Hur många kanter har den?', l: '$6 - K + 5 = 2$ ger $K = 9$ (det är ett tresidigt prisma).' }
  ],
  u: {
    txt: 'Välj en kropp och vrid den. Räkna hörn, kanter och sidoytor – och kontrollera Eulers formel.',
    r: [{ id: 'k', namn: 'Kropp', min: 0, max: KROPPAR.length - 1, v: 1, vis: function (v) { return KROPPAR[v].n; } }, { id: 'v', namn: 'Vrid', min: 0, max: 360, v: 30, vis: function (v) { return v + '°'; } }, { id: 'l', namn: 'Luta', min: -60, max: 60, v: 20, vis: function (v) { return v + '°'; } }], h: 320,
    rita: function (c, s, h) {
      var K = KROPPAR[s.k], a = s.v * Math.PI / 180, b = s.l * Math.PI / 180;
      var p = K.v.map(function (q) { var x = q[0] * Math.cos(a) + q[2] * Math.sin(a), z = -q[0] * Math.sin(a) + q[2] * Math.cos(a), y = q[1] * Math.cos(b) - z * Math.sin(b), z2 = q[1] * Math.sin(b) + z * Math.cos(b); return [320 + x * 95, 160 + y * 95, z2]; });
      K.e.forEach(function (e) { var A = p[e[0]], B = p[e[1]]; h.L(A[0], A[1], B[0], B[1], (A[2] + B[2]) / 2 > 0 ? '#94a3b8' : F.tu, 3, (A[2] + B[2]) / 2 > 0 ? [6, 5] : null); });
      p.forEach(function (q) { h.cir(q[0], q[1], 6, F.rd); });
    },
    text: function (s) { var K = KROPPAR[s.k], H = K.v.length, E = K.e.length; return '<b>' + K.n + ':</b> $H = ' + H + '$, $K = ' + E + '$, $S = ' + K.s + '$ &nbsp; → &nbsp; $H - K + S = ' + H + ' - ' + E + ' + ' + K.s + ' = ' + (H - E + K.s) + '$'; }
  },
  ov: [
    [function () { var t = P([['en kub', 8, 12, 6], ['ett rätblock', 8, 12, 6], ['en tetraeder (triangulär pyramid)', 4, 6, 4], ['en kvadratisk pyramid', 5, 8, 5], ['ett tresidigt prisma', 6, 9, 5]]), v = R(0, 2); var ord = ['hörn', 'kanter', 'sidoytor'][v]; return { q: 'Hur många ' + ord + ' har ' + t[0] + '?', a: t[1 + v], l: t[0].charAt(0).toUpperCase() + t[0].slice(1) + ' har ' + t[1] + ' hörn, ' + t[2] + ' kanter och ' + t[3] + ' sidoytor.' }; },
    function () { var t = P([['Alla fyra sidor är lika långa och alla vinklar är räta.', 'kvadrat'], ['Motstående sidor är parallella och lika långa, men vinklarna är inte räta.', 'parallellogram'], ['Alla sidor är lika långa, men vinklarna behöver inte vara räta.', 'romb'], ['Bara ett par sidor är parallella.', 'parallelltrapets'], ['Alla vinklar är räta men sidorna är olika långa.', 'rektangel']]); return { q: 'Vilken fyrhörning beskrivs? ' + t[0], alt: ['kvadrat', 'rektangel', 'romb', 'parallellogram', 'parallelltrapets'], a: t[1], l: 'Det är en ' + t[1] + '.' }; },
    function () { var r = R(2, 30); return Math.random() < 0.5 ? { q: 'En cirkel har radien ' + r + ' cm. Hur lång är diametern?', a: 2 * r, enh: 'cm', l: '$d = 2r = ' + 2 * r + '$ cm' } : { q: 'En cirkel har diametern ' + 2 * r + ' cm. Hur lång är radien?', a: r, enh: 'cm', l: '$r = d/2 = ' + r + '$ cm' }; }],
    [function () { var t = P([[8, 12, 6], [4, 6, 4], [5, 8, 5], [6, 9, 5], [6, 12, 8], [10, 15, 7], [12, 18, 8], [7, 12, 7]]); var v = R(0, 2), q, a; if (v === 0) { q = 'En kropp har ' + t[1] + ' kanter och ' + t[2] + ' sidoytor. Hur många hörn har den?'; a = t[0]; } else if (v === 1) { q = 'En kropp har ' + t[0] + ' hörn och ' + t[2] + ' sidoytor. Hur många kanter har den?'; a = t[1]; } else { q = 'En kropp har ' + t[0] + ' hörn och ' + t[1] + ' kanter. Hur många sidoytor har den?'; a = t[2]; } return { q: q + ' Använd Eulers formel.', a: a, l: '$H - K + S = 2$ med $H = ' + t[0] + '$, $K = ' + t[1] + '$, $S = ' + t[2] + '$.', t: '$H - K + S = 2$' }; },
    function () { var t = P([['Ett klot', 'har inga kanter eller hörn'], ['En cylinder', 'har två cirkelformade basytor'], ['En kon', 'har en cirkelformad basyta och en spets'], ['En pyramid', 'har en månghörning som bas och trianglar som sidoytor']]); var alla = ['har inga kanter eller hörn', 'har två cirkelformade basytor', 'har en cirkelformad basyta och en spets', 'har en månghörning som bas och trianglar som sidoytor']; return { q: 'Vilket påstående stämmer? ' + t[0] + ' …', alt: alla, a: t[1], l: t[0] + ' ' + t[1] + '.' }; }],
    [function () { var n = R(5, 12), v = R(0, 2); var H = 2 * n, K = 3 * n, S = n + 2; return { q: 'Ett prisma har en ' + n + '-hörning som basyta. Hur många ' + ['hörn', 'kanter', 'sidoytor'][v] + ' har prismat?', a: [H, K, S][v], l: 'Ett prisma med n-hörnig bas har $2n = ' + H + '$ hörn, $3n = ' + K + '$ kanter och $n + 2 = ' + S + '$ sidoytor.', t: 'Prismat har två baser (topp och botten) och en rektangel för varje sida i basen.' }; },
    function () { var n = R(5, 12), v = R(0, 2); var H = n + 1, K = 2 * n, S = n + 1; return { q: 'En pyramid har en ' + n + '-hörning som basyta. Hur många ' + ['hörn', 'kanter', 'sidoytor'][v] + ' har pyramiden?', a: [H, K, S][v], l: 'En pyramid med n-hörnig bas har $n + 1 = ' + H + '$ hörn, $2n = ' + K + '$ kanter och $n + 1 = ' + S + '$ sidoytor.' }; }]
  ],
  f: ['Eulers polyederformel: $H - K + S = 2$', 'Diameter: $d = 2r$', 'Prisma med n-hörnig bas: $2n$ hörn, $3n$ kanter, $n + 2$ sidoytor'],
  o: { 'kropp': 'En tredimensionell geometrisk figur.', 'prisma': 'Kropp med två likadana parallella baser och rektanglar som sidor.', 'pyramid': 'Kropp med en månghörning som bas och trianglar som möts i en spets.', 'polyeder': 'Kropp som bara har plana sidoytor.', 'radie': 'Avståndet från cirkelns medelpunkt till randen.', 'diameter': 'En sträcka genom medelpunkten från rand till rand; $d = 2r$.', 'romb': 'Fyrhörning där alla sidor är lika långa.', 'parallelltrapets': 'Fyrhörning med exakt ett par parallella sidor.' }
});

L({
  id: '3.3', t: 'Omkrets och area', ak: 7, lgr: ['G3'],
  ing: 'Hur mycket staket behövs? Hur mycket golvyta? Här tränar du omkrets och area för olika figurer – och byten mellan enheter.',
  g: `<p><b>Omkrets</b> är längden runt en figur. <b>Area</b> är hur stor yta figuren täcker och mäts i kvadratenheter, t.ex. cm² och m².</p>
<table class="tab"><tr><th>Figur</th><th>Area</th></tr>
<tr><td>Rektangel</td><td>$A = b\\cdot h$</td></tr>
<tr><td>Parallellogram</td><td>$A = b\\cdot h$</td></tr>
<tr><td>Triangel</td><td>$A = \\frac{b\\cdot h}{2}$</td></tr>
<tr><td>Parallelltrapets</td><td>$A = \\frac{(a + b)\\cdot h}{2}$</td></tr></table>
<p>Höjden $h$ mäts alltid <b>vinkelrätt</b> mot basen.</p>
<h3>Sammansatta figurer</h3>
<p>Dela upp figuren i rektanglar och trianglar, räkna varje del och lägg ihop.</p>
<h3>Areaenheter</h3>
<p>En kvadrat med sidan 1 m innehåller $100\\cdot 100 = 10\\,000$ kvadrater med sidan 1 cm:</p>
<p>$$1 \\text{ m}^2 = 100 \\text{ dm}^2 = 10\\,000 \\text{ cm}^2 \\qquad 1 \\text{ cm}^2 = 100 \\text{ mm}^2$$</p>
<div class="obs">Varje steg i längdenhet är 10 gånger – men varje steg i areaenhet är <b>100</b> gånger!</div>`,
  ex: [
    { q: 'En triangel har basen 12 cm och höjden 7 cm. Beräkna arean.', l: '$A = \\frac{12\\cdot 7}{2} = 42$ cm²' },
    { q: 'En parallelltrapets har de parallella sidorna 6 cm och 10 cm och höjden 4 cm. Beräkna arean.', l: '$A = \\frac{(6 + 10)\\cdot 4}{2} = 32$ cm²' },
    { q: 'Hur många cm² är 3,5 m²?', l: '$3{,}5\\cdot 10\\,000 = 35\\,000$ cm²' }
  ],
  u: {
    txt: 'Välj figur och ändra mått. Lägg märke till att parallellogrammet har samma area som rektangeln med samma bas och höjd!',
    r: [{ id: 't', namn: 'Figur', min: 0, max: 3, v: 0, vis: function (v) { return ['rektangel', 'parallellogram', 'triangel', 'parallelltrapets'][v]; } }, { id: 'b', namn: 'Bas b', min: 2, max: 14, v: 8 }, { id: 'h', namn: 'Höjd h', min: 1, max: 8, v: 5 }, { id: 'a', namn: 'Översida a (trapets)', min: 1, max: 12, v: 4 }], h: 300,
    rita: function (c, s, h) {
      var k = 30, x0 = 60, y0 = 270, b = s.b * k, hh = s.h * k, sk = 2 * k, pts;
      for (var i = 0; i <= 18; i++) h.L(x0 + i * k - 30, 20, x0 + i * k - 30, y0, '#f1f5f9', 1);
      for (var j = 0; j <= 8; j++) h.L(30, y0 - j * k, 600, y0 - j * k, '#f1f5f9', 1);
      if (s.t === 0) pts = [[x0, y0], [x0 + b, y0], [x0 + b, y0 - hh], [x0, y0 - hh]];
      else if (s.t === 1) pts = [[x0, y0], [x0 + b, y0], [x0 + b + sk, y0 - hh], [x0 + sk, y0 - hh]];
      else if (s.t === 2) pts = [[x0, y0], [x0 + b, y0], [x0 + sk, y0 - hh]];
      else { var a = Math.min(s.a, s.b) * k; pts = [[x0, y0], [x0 + b, y0], [x0 + (b - a) / 2 + a, y0 - hh], [x0 + (b - a) / 2, y0 - hh]]; }
      h.poly(pts, 'rgba(13,148,136,.2)', F.tu, 3);
      var hx = s.t === 0 ? x0 : x0 + sk;
      h.L(hx, y0, hx, y0 - hh, F.rd, 2, [6, 4]);
      h.T('h = ' + s.h, hx + 6, y0 - hh / 2, { c: F.rd, f: 'bold 14px system-ui' });
      h.T('b = ' + s.b, x0 + b / 2, y0 + 20, { a: 'center', f: 'bold 14px system-ui' });
    },
    text: function (s) {
      var a = Math.min(s.a, s.b);
      return ['$A = b\\cdot h = ' + s.b + '\\cdot ' + s.h + ' = ' + s.b * s.h + '$ areaenheter',
        '$A = b\\cdot h = ' + s.b + '\\cdot ' + s.h + ' = ' + s.b * s.h + '$ areaenheter',
        '$A = \\frac{b\\cdot h}{2} = \\frac{' + s.b + '\\cdot ' + s.h + '}{2} = ' + fm(s.b * s.h / 2) + '$ areaenheter',
        '$A = \\frac{(a + b)\\cdot h}{2} = \\frac{(' + a + ' + ' + s.b + ')\\cdot ' + s.h + '}{2} = ' + fm((a + s.b) * s.h / 2) + '$ areaenheter'][s.t];
    }
  },
  ov: [
    [function () { var b = R(3, 20), hh = R(2, 15); return Math.random() < 0.5 ? { q: 'En rektangel är ' + b + ' cm lång och ' + hh + ' cm bred. Beräkna arean.', a: b * hh, enh: 'cm²', l: '$' + b + '\\cdot ' + hh + ' = ' + b * hh + '$ cm²' } : { q: 'En rektangel är ' + b + ' cm lång och ' + hh + ' cm bred. Beräkna omkretsen.', a: 2 * (b + hh), enh: 'cm', l: '$2\\cdot ' + b + ' + 2\\cdot ' + hh + ' = ' + 2 * (b + hh) + '$ cm' }; },
    function () { var b = R(3, 20), hh = R(2, 15); return { q: 'En triangel har basen ' + b + ' cm och höjden ' + hh + ' cm. Beräkna arean.', a: b * hh / 2, enh: 'cm²', l: '$\\frac{' + b + '\\cdot ' + hh + '}{2} = ' + fm(b * hh / 2) + '$ cm²' }; },
    function () { var b = R(3, 20), hh = R(2, 15); return { q: 'Ett parallellogram har basen ' + b + ' m och höjden ' + hh + ' m. Beräkna arean.', a: b * hh, enh: 'm²', l: '$' + b + '\\cdot ' + hh + ' = ' + b * hh + '$ m²' }; }],
    [function () { var a = R(2, 10), b = R(a + 1, 16), hh = R(2, 10); return { q: 'En parallelltrapets har de parallella sidorna ' + a + ' cm och ' + b + ' cm. Höjden är ' + hh + ' cm. Beräkna arean.', a: (a + b) * hh / 2, enh: 'cm²', l: '$\\frac{(' + a + ' + ' + b + ')\\cdot ' + hh + '}{2} = ' + fm((a + b) * hh / 2) + '$ cm²' }; },
    function () { var x = R(2, 90) / 10, v = R(0, 2); var t = [['m²', 'cm²', 10000], ['m²', 'dm²', 100], ['dm²', 'cm²', 100]][v]; return Math.random() < 0.5 ? { q: 'Hur många ' + t[1] + ' är ' + fmt(x) + ' ' + t[0] + '?', a: rund(x * t[2], 6), enh: t[1], l: '$' + fm(x) + '\\cdot ' + fm(t[2]) + ' = ' + fm(x * t[2]) + '$ ' + t[1] } : { q: 'Hur många ' + t[0] + ' är ' + fmt(x * t[2]) + ' ' + t[1] + '?', a: x, enh: t[0], l: '$' + fm(x * t[2]) + '/' + fm(t[2]) + ' = ' + fm(x) + '$ ' + t[0] }; }],
    [function () { var b = R(4, 12), hh = R(3, 8), th = R(2, 6); var A = b * hh + b * th / 2; return { q: 'Ett hus gavel består av en rektangel som är ' + b + ' m bred och ' + hh + ' m hög, med en triangel ovanpå som är ' + th + ' m hög. Hur stor är gavelns area?', a: A, enh: 'm²', l: 'Rektangel: $' + b + '\\cdot ' + hh + ' = ' + b * hh + '$. Triangel: $\\frac{' + b + '\\cdot ' + th + '}{2} = ' + fm(b * th / 2) + '$. Totalt: $' + fm(A) + '$ m²' }; },
    function () { var b = R(3, 15), hh = R(2, 12); return { q: 'En triangel har arean ' + fmt(b * hh / 2) + ' cm² och basen ' + b + ' cm. Hur hög är den?', a: hh, enh: 'cm', l: '$h = \\frac{2A}{b} = \\frac{2\\cdot ' + fm(b * hh / 2) + '}{' + b + '} = ' + hh + '$ cm' }; },
    function () { var l = R(4, 12), b = R(3, 8), k = P([0.25, 0.5]); var n = l * b / (k * k); return { q: 'Ett golv är ' + l + ' m långt och ' + b + ' m brett. Det ska läggas med kvadratiska plattor med sidan ' + fmt(k * 100) + ' cm. Hur många plattor behövs?', a: n, enh: 'st', l: 'Golvet: $' + l * b + '$ m². En platta: $' + fm(k) + '^2 = ' + fm(k * k) + '$ m². Antal: $' + l * b + '/' + fm(k * k) + ' = ' + n + '$' }; }]
  ],
  f: ['Rektangel och parallellogram: $A = b\\cdot h$', 'Triangel: $A = \\frac{b\\cdot h}{2}$', 'Parallelltrapets: $A = \\frac{(a + b)\\cdot h}{2}$', '$1 \\text{ m}^2 = 100 \\text{ dm}^2 = 10\\,000 \\text{ cm}^2$'],
  o: { 'omkrets': 'Längden runt en figur.', 'area': 'Storleken på en yta, mäts i kvadratenheter.', 'höjd': 'Det vinkelräta avståndet från basen till motstående hörn eller sida.', 'bas': 'Den sida som höjden mäts mot.' }
});

L({
  id: '3.4', t: 'Cirkeln och π', ak: 8, lgr: ['G3', 'T1'], m: 'arkimedes',
  ing: 'Varje cirkels omkrets är drygt tre gånger diametern. Talet π har fascinerat matematiker i tusentals år.',
  g: `<p>För alla cirklar gäller att omkretsen delat med diametern är samma tal – <b>π</b> (pi):</p>
<p>$$\\pi = \\frac{O}{d} \\approx 3{,}14159\\ldots$$</p>
<h3>Formler</h3>
<p>$$O = \\pi\\cdot d = 2\\pi r \\qquad A = \\pi r^2$$</p>
<h3>Arkimedes metod</h3>
<p>Omkring år 250 f.Kr. ritade Arkimedes månghörningar inuti och utanpå en cirkel. Cirkelns omkrets måste ligga mellan månghörningarnas omkretsar. Med 96-hörningar visade han att</p>
<p>$$3\\tfrac{10}{71} < \\pi < 3\\tfrac{1}{7}$$</p>
<h3>Cirkelsektor</h3>
<p>En <b>cirkelsektor</b> är en "tårtbit" av en cirkel. Med medelpunktsvinkeln $v$ är arean $\\frac{v}{360°}\\cdot\\pi r^2$ och bågens längd $\\frac{v}{360°}\\cdot 2\\pi r$.</p>
<div class="tips">Använd π-knappen på räknaren. Om du räknar med $\\pi \\approx 3{,}14$ blir svaret lite mindre exakt.</div>`,
  ex: [
    { q: 'En cirkel har radien 5 cm. Beräkna omkrets och area.', l: '$O = 2\\pi\\cdot 5 \\approx 31{,}4$ cm och $A = \\pi\\cdot 5^2 \\approx 78{,}5$ cm²' },
    { q: 'Ett hjul har omkretsen 2 m. Hur stor är diametern?', l: '$d = \\frac{O}{\\pi} = \\frac{2}{\\pi} \\approx 0{,}64$ m' },
    { q: 'Beräkna arean av en kvartscirkel med radien 4 cm.', l: '$\\frac{1}{4}\\cdot\\pi\\cdot 4^2 = 4\\pi \\approx 12{,}6$ cm²' }
  ],
  u: {
    txt: 'Arkimedes metod: cirkeln (radie 1) ligger mellan en inskriven och en omskriven månghörning. Öka antalet hörn och se hur π fångas in.',
    r: [{ id: 'n', namn: 'Antal hörn n', min: 3, max: 96, v: 6 }], h: 330,
    rita: function (c, s, h) {
      var cx = 170, cy = 165, r = 140, n = s.n, R2 = r / Math.cos(Math.PI / n), i, ut = [], inn = [];
      for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n - Math.PI / 2; inn.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); var b = a + Math.PI / n; ut.push([cx + R2 * Math.cos(b), cy + R2 * Math.sin(b)]); }
      h.poly(ut, 'rgba(234,88,12,.08)', F.or, 2); h.cir(cx, cy, r, null, F.mork, 2.5); h.poly(inn, 'rgba(37,99,235,.10)', F.bl, 2);
      var lo = n * Math.sin(Math.PI / n), hi = n * Math.tan(Math.PI / n);
      h.T('Inskriven:', 360, 90, { c: F.bl, f: 'bold 15px system-ui' }); h.T(fmt(lo, 5) + ' < π', 360, 115, { f: '15px system-ui' });
      h.T('Omskriven:', 360, 160, { c: F.or, f: 'bold 15px system-ui' }); h.T('π < ' + fmt(hi, 5), 360, 185, { f: '15px system-ui' });
      h.T('π = 3,14159…', 360, 240, { f: 'bold 16px system-ui' });
    },
    text: function (s) { var lo = s.n * Math.sin(Math.PI / s.n), hi = s.n * Math.tan(Math.PI / s.n); return 'Med ' + s.n + ' hörn: $' + fm(lo, 5) + ' < \\pi < ' + fm(hi, 5) + '$. Skillnaden är $' + fm(hi - lo, 5) + '$.'; }
  },
  ov: [
    [function () { var d = R(2, 40); return { q: 'En cirkel har diametern ' + d + ' cm. Beräkna omkretsen. Avrunda till en decimal.', a: rund(Math.PI * d, 1), tol: 0.11, enh: 'cm', l: '$O = \\pi\\cdot ' + d + ' \\approx ' + fm(rund(Math.PI * d, 1)) + '$ cm', t: '$O = \\pi\\cdot d$' }; },
    function () { var r = R(2, 20); return { q: 'En cirkel har radien ' + r + ' cm. Beräkna omkretsen. Avrunda till en decimal.', a: rund(2 * Math.PI * r, 1), tol: 0.11, enh: 'cm', l: '$O = 2\\pi\\cdot ' + r + ' \\approx ' + fm(rund(2 * Math.PI * r, 1)) + '$ cm' }; }],
    [function () { var r = R(2, 15); return { q: 'En cirkel har radien ' + r + ' cm. Beräkna arean. Avrunda till heltal.', a: Math.round(Math.PI * r * r), tol: 1.01, enh: 'cm²', l: '$A = \\pi\\cdot ' + r + '^2 \\approx ' + Math.round(Math.PI * r * r) + '$ cm²', t: '$A = \\pi r^2$ – kvadrera radien först.' }; },
    function () { var d = R(4, 30); return { q: 'En rund matta har diametern ' + d + ' dm. Hur stor är dess area? Avrunda till heltal.', a: Math.round(Math.PI * d * d / 4), tol: 1.01, enh: 'dm²', l: 'Radien är $' + fm(d / 2) + '$ dm: $A = \\pi\\cdot ' + fm(d / 2) + '^2 \\approx ' + Math.round(Math.PI * d * d / 4) + '$ dm²', t: 'Arean räknas med radien – inte diametern.' }; },
    function () { var O = R(10, 200); return { q: 'En cirkel har omkretsen ' + O + ' cm. Hur stor är diametern? Avrunda till en decimal.', a: rund(O / Math.PI, 1), tol: 0.11, enh: 'cm', l: '$d = \\frac{O}{\\pi} = \\frac{' + O + '}{\\pi} \\approx ' + fm(rund(O / Math.PI, 1)) + '$ cm' }; }],
    [function () { var r = R(3, 12), v = P([30, 45, 60, 90, 120, 135, 270]); return { q: 'En cirkelsektor har radien ' + r + ' cm och medelpunktsvinkeln ' + v + '°. Beräkna arean. Avrunda till en decimal.', a: rund(v / 360 * Math.PI * r * r, 1), tol: 0.11, enh: 'cm²', l: '$\\frac{' + v + '}{360}\\cdot\\pi\\cdot ' + r + '^2 \\approx ' + fm(rund(v / 360 * Math.PI * r * r, 1)) + '$ cm²' }; },
    function () { var d = R(4, 20); var O = Math.PI * d / 2 + d; return { q: 'En figur är en halvcirkel med diametern ' + d + ' cm. Hur lång är hela figurens omkrets (bågen plus diametern)? Avrunda till en decimal.', a: rund(O, 1), tol: 0.11, enh: 'cm', l: 'Bågen: $\\frac{\\pi\\cdot ' + d + '}{2} \\approx ' + fm(Math.PI * d / 2, 2) + '$. Plus diametern ' + d + ': $\\approx ' + fm(rund(O, 1)) + '$ cm' }; },
    function () { var d = P([50, 60, 65, 70]), km = R(1, 5); var varv = Math.round(km * 100000 / (Math.PI * d)); return { q: 'Ett cykelhjul har diametern ' + d + ' cm. Ungefär hur många varv snurrar hjulet på ' + km + ' km? Avrunda till hundratal.', a: Math.round(varv / 100) * 100, tol: 101, l: 'Ett varv: $\\pi\\cdot ' + d + ' \\approx ' + fm(Math.PI * d, 1) + '$ cm. ' + km + ' km = ' + fm(km * 100000) + ' cm. Antal varv: $\\approx ' + fm(varv) + '$, alltså ungefär ' + fmt(Math.round(varv / 100) * 100) + '.' }; }]
  ],
  f: ['$O = \\pi d = 2\\pi r$', '$A = \\pi r^2$', 'Cirkelsektor: $A = \\frac{v}{360°}\\pi r^2$, bågen $= \\frac{v}{360°}\\cdot 2\\pi r$', '$\\pi \\approx 3{,}14159$'],
  o: { 'π (pi)': 'Förhållandet mellan cirkelns omkrets och diameter, ungefär 3,14.', 'cirkelsektor': 'Del av en cirkel mellan två radier – en "tårtbit".', 'medelpunktsvinkel': 'Vinkeln mellan två radier i en cirkel.', 'cirkelbåge': 'En del av cirkelns rand.' }
});

L({
  id: '3.5', t: 'Volym, begränsningsarea och enheter', ak: 8, lgr: ['G3'],
  ing: 'Hur mycket ryms i en låda, en burk eller en pool? Här lär du dig volymformler, begränsningsarea och volymenheter som liter.',
  g: `<p><b>Volym</b> är hur mycket en kropp rymmer, mätt i kubikenheter som cm³ och m³ – eller i liter.</p>
<table class="tab"><tr><th>Kropp</th><th>Volym</th></tr>
<tr><td>Rätblock</td><td>$V = l\\cdot b\\cdot h$</td></tr>
<tr><td>Prisma och cylinder</td><td>$V = B\\cdot h$ (basytans area · höjden)</td></tr>
<tr><td>Cylinder</td><td>$V = \\pi r^2\\cdot h$</td></tr>
<tr><td>Pyramid och kon</td><td>$V = \\frac{B\\cdot h}{3}$</td></tr>
<tr><td>Klot</td><td>$V = \\frac{4\\pi r^3}{3}$</td></tr></table>
<h3>Volymenheter</h3>
<p>$$1 \\text{ dm}^3 = 1 \\text{ liter} \\qquad 1 \\text{ cm}^3 = 1 \\text{ ml} \\qquad 1 \\text{ m}^3 = 1000 \\text{ liter}$$</p>
<p>Varje steg i volymenhet är <b>1000</b> gånger: $1 \\text{ dm}^3 = 1000 \\text{ cm}^3$.</p>
<h3>Begränsningsarea</h3>
<p>Begränsningsarean är den sammanlagda arean av alla ytor som begränsar kroppen – till exempel hur mycket papper som behövs för att slå in ett paket. Ett rätblock har sex rektanglar: $2lb + 2lh + 2bh$.</p>`,
  ex: [
    { q: 'Ett akvarium är 60 cm långt, 30 cm brett och 40 cm högt. Hur många liter rymmer det?', l: '$V = 60\\cdot 30\\cdot 40 = 72\\,000$ cm³ = 72 dm³ = 72 liter.' },
    { q: 'En konservburk är en cylinder med radien 4 cm och höjden 11 cm. Beräkna volymen.', l: '$V = \\pi\\cdot 4^2\\cdot 11 \\approx 553$ cm³, alltså cirka 5,5 dl.' },
    { q: 'En kon har radien 3 cm och höjden 10 cm. Beräkna volymen.', l: '$V = \\frac{\\pi\\cdot 3^2\\cdot 10}{3} = 30\\pi \\approx 94$ cm³' }
  ],
  u: {
    txt: 'Ändra måtten på rätblocket. Varje liten kub är 1 cm³.',
    r: [{ id: 'l', namn: 'Längd l (cm)', min: 1, max: 8, v: 5 }, { id: 'b', namn: 'Bredd b (cm)', min: 1, max: 5, v: 3 }, { id: 'h', namn: 'Höjd h (cm)', min: 1, max: 5, v: 2 }], h: 300,
    rita: function (c, s, h) {
      var k = 34, dx = 0.55 * k, dy = 0.4 * k, x0 = 80, y0 = 270;
      function P3(x, y, z) { return [x0 + x * k + z * dx, y0 - y * k - z * dy]; }
      var i, j;
      for (j = 0; j < s.h; j++) for (i = 0; i < s.l; i++) { var a = P3(i, j, 0), b = P3(i + 1, j + 1, 0); h.rect(a[0], b[1], k, k, j % 2 === i % 2 ? '#99f6e4' : '#5eead4', '#0f766e', 1); }
      for (j = 0; j < s.h; j++) for (var z = 0; z < s.b; z++) { var p = [P3(s.l, j, z), P3(s.l, j, z + 1), P3(s.l, j + 1, z + 1), P3(s.l, j + 1, z)]; h.poly(p, '#2dd4bf', '#0f766e', 1); }
      for (i = 0; i < s.l; i++) for (var z2 = 0; z2 < s.b; z2++) { var q = [P3(i, s.h, z2), P3(i + 1, s.h, z2), P3(i + 1, s.h, z2 + 1), P3(i, s.h, z2 + 1)]; h.poly(q, '#ccfbf1', '#0f766e', 1); }
    },
    text: function (s) { var V = s.l * s.b * s.h, B = 2 * (s.l * s.b + s.l * s.h + s.b * s.h); return '$V = ' + s.l + '\\cdot ' + s.b + '\\cdot ' + s.h + ' = ' + V + '$ cm³ &nbsp;|&nbsp; Begränsningsarea: $2(' + s.l * s.b + ' + ' + s.l * s.h + ' + ' + s.b * s.h + ') = ' + B + '$ cm²'; }
  },
  ov: [
    [function () { var l = R(2, 15), b = R(2, 10), hh = R(2, 10); return { q: 'Ett rätblock har måtten ' + l + ' cm, ' + b + ' cm och ' + hh + ' cm. Beräkna volymen.', a: l * b * hh, enh: 'cm³', l: '$' + l + '\\cdot ' + b + '\\cdot ' + hh + ' = ' + l * b * hh + '$ cm³' }; },
    function () { var v = P([[R(2, 9), 'dm³', 'liter', 1], [R(2, 9) * 100, 'cm³', 'dl', 0.01], [R(1, 5), 'm³', 'liter', 1000], [R(2, 9) * 1000, 'cm³', 'liter', 0.001], [R(2, 9) * 100, 'ml', 'cm³', 1]]); return { q: 'Hur många ' + v[2] + ' är ' + fmt(v[0]) + ' ' + v[1] + '?', a: rund(v[0] * v[3], 6), enh: v[2], l: fmt(v[0]) + ' ' + v[1] + ' = ' + fmt(v[0] * v[3]) + ' ' + v[2] + '. (1 dm³ = 1 liter = 10 dl, 1 cm³ = 1 ml, 1 m³ = 1000 liter)' }; },
    function () { var s = R(2, 10); return { q: 'En kub har sidan ' + s + ' cm. Beräkna volymen.', a: s * s * s, enh: 'cm³', l: '$' + s + '^3 = ' + s * s * s + '$ cm³' }; }],
    [function () { var r = R(2, 10), hh = R(3, 20); return { q: 'En cylinder har radien ' + r + ' cm och höjden ' + hh + ' cm. Beräkna volymen. Avrunda till heltal.', a: Math.round(Math.PI * r * r * hh), tol: 1.01, enh: 'cm³', l: '$\\pi\\cdot ' + r + '^2\\cdot ' + hh + ' \\approx ' + Math.round(Math.PI * r * r * hh) + '$ cm³' }; },
    function () { var l = R(2, 12), b = R(2, 8), hh = R(2, 8); var B = 2 * (l * b + l * hh + b * hh); return { q: 'Ett paket har formen av ett rätblock med måtten ' + l + ' dm, ' + b + ' dm och ' + hh + ' dm. Hur stor är begränsningsarean?', a: B, enh: 'dm²', l: '$2(' + l + '\\cdot ' + b + ' + ' + l + '\\cdot ' + hh + ' + ' + b + '\\cdot ' + hh + ') = ' + B + '$ dm²' }; },
    function () { var l = R(4, 10) * 10, b = R(2, 5) * 10, hh = R(2, 6) * 10; return { q: 'Ett akvarium är ' + l + ' cm långt, ' + b + ' cm brett och ' + hh + ' cm högt. Hur många liter rymmer det?', a: l * b * hh / 1000, enh: 'liter', l: '$' + l + '\\cdot ' + b + '\\cdot ' + hh + ' = ' + fm(l * b * hh) + '$ cm³ $= ' + fm(l * b * hh / 1000) + '$ dm³ = ' + fmt(l * b * hh / 1000) + ' liter' }; }],
    [function () { var r = R(2, 9), hh = R(3, 15), typ = P(['kon', 'pyramid']); if (typ === 'kon') return { q: 'En kon har radien ' + r + ' cm och höjden ' + hh + ' cm. Beräkna volymen. Avrunda till heltal.', a: Math.round(Math.PI * r * r * hh / 3), tol: 1.01, enh: 'cm³', l: '$\\frac{\\pi\\cdot ' + r + '^2\\cdot ' + hh + '}{3} \\approx ' + Math.round(Math.PI * r * r * hh / 3) + '$ cm³' }; return { q: 'En pyramid har en kvadratisk bas med sidan ' + r + ' cm och höjden ' + hh + ' cm. Beräkna volymen.', a: rund(r * r * hh / 3, 1), tol: 0.06, enh: 'cm³', l: '$\\frac{' + r + '^2\\cdot ' + hh + '}{3} = ' + fm(rund(r * r * hh / 3, 2)) + '$ cm³' }; },
    function () { var r = R(2, 12); return { q: 'Ett klot har radien ' + r + ' cm. Beräkna volymen. Avrunda till heltal.', a: Math.round(4 * Math.PI * r * r * r / 3), tol: 1.01, enh: 'cm³', l: '$\\frac{4\\pi\\cdot ' + r + '^3}{3} \\approx ' + Math.round(4 * Math.PI * r * r * r / 3) + '$ cm³' }; },
    function () { var d = R(10, 30) / 10, hh = R(10, 25) / 10; var V = Math.PI * d * d / 4 * hh * 1000; return { q: 'En cylinderformad regnvattentunna har diametern ' + fmt(d) + ' m och höjden ' + fmt(hh) + ' m. Hur många liter rymmer den? Avrunda till tiotal liter.', a: Math.round(V / 10) * 10, tol: 10.1, enh: 'liter', l: 'Radie $' + fm(d / 2) + '$ m. $V = \\pi\\cdot ' + fm(d / 2) + '^2\\cdot ' + fm(hh) + ' \\approx ' + fm(V / 1000, 3) + '$ m³ $\\approx ' + fm(Math.round(V / 10) * 10) + '$ liter.' }; }]
  ],
  f: ['Rätblock: $V = l\\cdot b\\cdot h$', 'Prisma/cylinder: $V = B\\cdot h$, cylinder $V = \\pi r^2 h$', 'Pyramid/kon: $V = \\frac{B\\cdot h}{3}$', 'Klot: $V = \\frac{4\\pi r^3}{3}$', '$1 \\text{ dm}^3 = 1$ liter, $1 \\text{ cm}^3 = 1$ ml, $1 \\text{ m}^3 = 1000$ liter'],
  o: { 'volym': 'Hur mycket en kropp rymmer; mäts i kubikenheter eller liter.', 'begränsningsarea': 'Den sammanlagda arean av alla ytor som omger en kropp.', 'basyta': 'Den yta en kropp "står på", t.ex. cirkeln i en cylinder.', 'liter': 'Volymenhet; 1 liter = 1 dm³.' }
});

L({
  id: '3.6', t: 'Skala, likformighet och kongruens', ak: 8, lgr: ['G2'],
  ing: 'Kartor, ritningar och modeller använder skala. Här lär du dig skala, likformiga och kongruenta figurer – och hur area och volym förändras.',
  g: `<h3>Skala</h3>
<p><b>Skala</b> anger förhållandet mellan längden på bilden och längden i verkligheten:</p>
<p>$$\\text{skala} = \\text{bild} : \\text{verklighet}$$</p>
<ul><li>Skala 1:50 000 betyder att 1 cm på kartan är 50 000 cm = 500 m i verkligheten (<b>förminskning</b>).</li>
<li>Skala 5:1 betyder att bilden är 5 gånger större än verkligheten (<b>förstoring</b>).</li></ul>
<h3>Likformighet</h3>
<p>Två figurer är <b>likformiga</b> om de har samma form: motsvarande vinklar är lika stora och motsvarande sidor har samma förhållande (längdskala).</p>
<h3>Kongruens</h3>
<p>Två figurer är <b>kongruenta</b> om de är exakt lika stora och har samma form – de kan läggas exakt på varandra.</p>
<h3>Area- och volymskala</h3>
<p>Om längdskalan är $k$ så blir areaskalan $k^2$ och volymskalan $k^3$. Dubblar man alla längder blir arean 4 gånger större och volymen 8 gånger större!</p>`,
  ex: [
    { q: 'På en karta i skala 1:25 000 är avståndet mellan två hus 6 cm. Hur långt är det i verkligheten?', l: '$6\\cdot 25\\,000 = 150\\,000$ cm = 1 500 m = 1,5 km' },
    { q: 'Två likformiga trianglar har sidorna 3, 4, 5 cm och 6, 8, x cm. Bestäm x.', l: 'Längdskalan är $6/3 = 2$, så $x = 2\\cdot 5 = 10$ cm.' },
    { q: 'En modell av en bil är byggd i skala 1:20. Hur många gånger större är bilens lackyta i verkligheten?', l: 'Areaskalan är $20^2 = 400$. Verklighetens yta är 400 gånger större.' }
  ],
  u: {
    txt: 'Den blå triangeln förstoras eller förminskas med längdskalan $k$. Jämför hur sidor och area förändras.',
    r: [{ id: 'k', namn: 'Längdskala k', min: 0.5, max: 3, steg: 0.25, v: 2 }], h: 300,
    rita: function (c, s, h) {
      var o = [[40, 280], [130, 280], [40, 220]];
      h.poly(o, 'rgba(37,99,235,.25)', F.bl, 2.5);
      var x0 = 220, k = s.k;
      h.poly([[x0, 280], [x0 + 90 * k, 280], [x0, 280 - 60 * k]], 'rgba(234,88,12,.2)', F.or, 2.5);
      h.T('3', 85, 296, { a: 'center' }); h.T('2', 28, 254, { a: 'center' });
      h.T(fmt(3 * k), x0 + 45 * k, 296, { a: 'center', c: F.or }); h.T(fmt(2 * k), x0 - 14, 280 - 30 * k, { a: 'center', c: F.or });
    },
    text: function (s) { return 'Sidorna blir $' + fm(s.k) + '$ gånger så långa. Arean: $3$ → $' + fm(3 * s.k * s.k) + '$ areaenheter, alltså $k^2 = ' + fm(s.k * s.k) + '$ gånger så stor.'; }
  },
  ov: [
    [function () { var sk = P([10000, 20000, 25000, 50000, 100000]), cm = R(2, 15); var m = cm * sk / 100; return { q: 'På en karta i skala 1:' + fmt(sk) + ' är avståndet ' + cm + ' cm. Hur långt är det i verkligheten? Svara i meter.', a: m, enh: 'm', l: '$' + cm + '\\cdot ' + fm(sk) + ' = ' + fm(cm * sk) + '$ cm $= ' + fm(m) + '$ m' }; },
    function () { var sk = P([2, 5, 10]), mm = R(2, 9); return { q: 'En insekt är avbildad i skala ' + sk + ':1. På bilden är den ' + mm * sk + ' mm lång. Hur lång är den i verkligheten?', a: mm, enh: 'mm', l: '$' + mm * sk + '/' + sk + ' = ' + mm + '$ mm' }; },
    function () { var b = R(2, 9), v = b * P([10, 20, 50, 100]); return { q: 'En ritning visar ett bord som är ' + b + ' cm långt. I verkligheten är bordet ' + v + ' cm. Vilken skala har ritningen? Svara med talet x i skalan 1:x.', a: v / b, fore: '1 : ', l: '$' + b + ' : ' + v + ' = 1 : ' + v / b + '$' }; }],
    [function () { var a = R(2, 8), b = R(2, 8), k = P([2, 3, 1.5, 2.5]); return { q: 'Två likformiga rektanglar: den lilla har sidorna ' + a + ' cm och ' + b + ' cm. Den stora har den kortare av motsvarande sidor ' + fmt(Math.min(a, b) * k) + ' cm. Hur lång är den stora rektangelns längre sida?', a: rund(Math.max(a, b) * k, 4), enh: 'cm', l: 'Längdskala $' + fm(k) + '$: $' + Math.max(a, b) + '\\cdot ' + fm(k) + ' = ' + fm(Math.max(a, b) * k) + '$ cm' }; },
    function () { var x = R(2, 6), k = R(2, 4); var y = R(3, 9); return { q: 'Triangel ABC är likformig med triangel DEF. AB = ' + x + ' cm, BC = ' + y + ' cm och DE = ' + x * k + ' cm. Hur lång är EF?', a: y * k, enh: 'cm', l: 'Skalan är $' + x * k + '/' + x + ' = ' + k + '$, så $EF = ' + k + '\\cdot ' + y + ' = ' + y * k + '$ cm' }; }],
    [function () { var k = R(2, 5), A = R(2, 20); return { q: 'En figur förstoras så att alla längder blir ' + k + ' gånger så långa. Originalet har arean ' + A + ' cm². Hur stor är den förstorade figurens area?', a: A * k * k, enh: 'cm²', l: 'Areaskalan är $' + k + '^2 = ' + k * k + '$: $' + A + '\\cdot ' + k * k + ' = ' + A * k * k + '$ cm²' }; },
    function () { var k = R(2, 4), V = R(1, 9) * 10; return { q: 'En modell av en byggnad är byggd i skala 1:' + k + '0. Modellen har volymen ' + V + ' dm³. Hur stor är den verkliga byggnadens volym i m³? (1 m³ = 1 000 dm³)', a: V * Math.pow(k * 10, 3) / 1000, enh: 'm³', l: 'Volymskalan är $' + k * 10 + '^3 = ' + fm(Math.pow(k * 10, 3)) + '$: $' + V + '\\cdot ' + fm(Math.pow(k * 10, 3)) + ' = ' + fm(V * Math.pow(k * 10, 3)) + '$ dm³ $= ' + fm(V * Math.pow(k * 10, 3) / 1000) + '$ m³' }; },
    function () { var t = P([['två trianglar med samma vinklar men olika storlek', 'likformiga'], ['två trianglar där alla sidor är lika långa som motsvarande sidor i den andra', 'kongruenta (och likformiga)'], ['en kvadrat med sidan 2 cm och en rektangel med sidorna 2 cm och 4 cm', 'varken likformiga eller kongruenta']]); return { q: 'Vad gäller för ' + t[0] + '?', alt: ['likformiga', 'kongruenta (och likformiga)', 'varken likformiga eller kongruenta'], blanda: false, a: t[1], l: 'Likformiga = samma form. Kongruenta = samma form och samma storlek.' }; }]
  ],
  f: ['Skala = bild : verklighet', 'Längdskala $k$ ⇒ areaskala $k^2$ och volymskala $k^3$', 'Likformiga: lika vinklar och proportionella sidor', 'Kongruenta: samma form och storlek'],
  o: { 'skala': 'Förhållandet mellan en längd på en bild och motsvarande längd i verkligheten.', 'likformiga figurer': 'Figurer med samma form men möjligen olika storlek.', 'kongruenta figurer': 'Figurer med samma form och storlek.', 'areaskala': 'Förhållandet mellan areor; kvadraten på längdskalan.' }
});

L({
  id: '3.7', t: 'Pythagoras sats', ak: 9, lgr: ['G4'], m: 'pythagoras',
  ing: 'En av matematikens mest kända satser. Med den kan du räkna ut avstånd du inte kan mäta direkt.',
  g: `<p>I en <b>rätvinklig triangel</b> kallas de två sidor som bildar den räta vinkeln för <b>kateter</b> ($a$ och $b$). Den längsta sidan, mitt emot den räta vinkeln, är <b>hypotenusan</b> ($c$).</p>
<p><b>Pythagoras sats:</b></p>
<p>$$a^2 + b^2 = c^2$$</p>
<p>Kvadraterna på kateterna har tillsammans lika stor area som kvadraten på hypotenusan.</p>
<h3>Räkna ut hypotenusan</h3>
<p>$a = 6$, $b = 8$: $c^2 = 36 + 64 = 100$, så $c = \\sqrt{100} = 10$.</p>
<h3>Räkna ut en katet</h3>
<p>$c = 13$, $a = 5$: $b^2 = 169 - 25 = 144$, så $b = 12$.</p>
<h3>Omvändningen</h3>
<p>Om $a^2 + b^2 = c^2$ för en triangels sidor, så är triangeln rätvinklig. Hantverkare använder "3-4-5-metoden" för att få räta hörn.</p>
<div class="tips">Satsen var känd i Babylonien långt innan Pythagoras (500-talet f.Kr.), men hans skola tillskrivs ofta det första beviset.</div>`,
  ex: [
    { q: 'En rektangulär tv-skärm är 80 cm bred och 45 cm hög. Hur lång är diagonalen?', l: '$c = \\sqrt{80^2 + 45^2} = \\sqrt{8425} \\approx 91{,}8$ cm' },
    { q: 'En 5 m lång stege står mot en vägg med foten 1,4 m från väggen. Hur högt når den?', l: '$h = \\sqrt{5^2 - 1{,}4^2} = \\sqrt{23{,}04} = 4{,}8$ m' },
    { q: 'Är en triangel med sidorna 7, 24 och 25 rätvinklig?', l: '$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. Ja!' }
  ],
  u: {
    txt: 'Ändra kateterna. Kvadraterna på sidorna visar att $a^2 + b^2 = c^2$.',
    r: [{ id: 'a', namn: 'Katet a', min: 1, max: 6, steg: 0.5, v: 3 }, { id: 'b', namn: 'Katet b', min: 1, max: 6, steg: 0.5, v: 4 }], h: 360,
    rita: function (c, s, h) {
      var k = 26, ox = 250, oy = 200, A = [ox, oy], B = [ox + s.b * k, oy], C = [ox, oy - s.a * k];
      h.poly([A, B, [B[0], B[1] + s.b * k], [A[0], A[1] + s.b * k]], 'rgba(234,88,12,.25)', F.or, 2);
      h.poly([A, C, [C[0] - s.a * k, C[1]], [A[0] - s.a * k, A[1]]], 'rgba(37,99,235,.25)', F.bl, 2);
      var dx = B[0] - C[0], dy = B[1] - C[1];
      h.poly([C, B, [B[0] + dy, B[1] - dx], [C[0] + dy, C[1] - dx]], 'rgba(22,163,74,.25)', F.gr, 2);
      h.poly([A, B, C], '#fff', F.mork, 3);
      h.rect(A[0], A[1] - 12, 12, 12, null, F.mork, 1.5);
      h.T('a² = ' + fmt(s.a * s.a), A[0] - s.a * k / 2, A[1] - s.a * k / 2, { a: 'center', c: '#1e3a8a', f: 'bold 13px system-ui' });
      h.T('b² = ' + fmt(s.b * s.b), A[0] + s.b * k / 2, A[1] + s.b * k / 2 + 4, { a: 'center', c: '#7c2d12', f: 'bold 13px system-ui' });
      h.T('c² = ' + fmt(s.a * s.a + s.b * s.b), (C[0] + B[0] + dy) / 2, (C[1] + B[1] - dx) / 2, { a: 'center', c: '#14532d', f: 'bold 13px system-ui' });
    },
    text: function (s) { var c2 = s.a * s.a + s.b * s.b, c = Math.sqrt(c2); return '$' + fm(s.a) + '^2 + ' + fm(s.b) + '^2 = ' + fm(s.a * s.a) + ' + ' + fm(s.b * s.b) + ' = ' + fm(c2) + '$, så $c = \\sqrt{' + fm(c2) + '} ' + (Number.isInteger(c) ? '= ' : '\\approx ') + fm(c, 3) + '$'; }
  },
  ov: [
    [function () { var t = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29]]); return { q: 'En rätvinklig triangel har kateterna ' + t[0] + ' cm och ' + t[1] + ' cm. Hur lång är hypotenusan?', a: t[2], enh: 'cm', l: '$c = \\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = \\sqrt{' + t[2] * t[2] + '} = ' + t[2] + '$ cm', t: '$c^2 = a^2 + b^2$' }; },
    function () { var t = P(['hypotenusan', 'en katet']); var alts = ['den längsta sidan, mitt emot den räta vinkeln', 'en av de två sidor som bildar den räta vinkeln']; return { q: 'Vad är ' + t + ' i en rätvinklig triangel?', alt: alts, a: t === 'hypotenusan' ? alts[0] : alts[1], l: 'Hypotenusan ligger mitt emot den räta vinkeln. Kateterna bildar den räta vinkeln.' }; }],
    [function () { var t = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [9, 40, 41]]); return { q: 'En rätvinklig triangel har hypotenusan ' + t[2] + ' cm och en katet ' + t[0] + ' cm. Hur lång är den andra kateten?', a: t[1], enh: 'cm', l: '$b = \\sqrt{' + t[2] + '^2 - ' + t[0] + '^2} = \\sqrt{' + t[1] * t[1] + '} = ' + t[1] + '$ cm', t: 'När du söker en katet: subtrahera.' }; },
    function () { var a = R(2, 12), b = R(2, 12); var c = Math.sqrt(a * a + b * b); return { q: 'En rätvinklig triangel har kateterna ' + a + ' cm och ' + b + ' cm. Hur lång är hypotenusan? Avrunda till en decimal.', a: rund(c, 1), tol: 0.051, enh: 'cm', l: '$c = \\sqrt{' + (a * a + b * b) + '} \\approx ' + fm(rund(c, 1)) + '$ cm' }; }],
    [function () { var l = R(30, 60) / 10, f = R(8, 15) / 10; var hh = Math.sqrt(l * l - f * f); return { q: 'En ' + fmt(l) + ' m lång stege står lutad mot en vägg. Stegens fot står ' + fmt(f) + ' m från väggen. Hur högt upp på väggen når stegen? Avrunda till en decimal.', a: rund(hh, 1), tol: 0.051, enh: 'm', l: '$h = \\sqrt{' + fm(l) + '^2 - ' + fm(f) + '^2} \\approx ' + fm(rund(hh, 1)) + '$ m' }; },
    function () { var t = P([[5, 12, 13, true], [6, 8, 10, true], [5, 6, 8, false], [7, 24, 25, true], [8, 9, 12, false], [9, 12, 16, false], [12, 35, 37, true]]); return { q: 'En triangel har sidorna ' + t[0] + ', ' + t[1] + ' och ' + t[2] + ' cm. Är den rätvinklig?', alt: ['Ja', 'Nej'], blanda: false, a: t[3] ? 'Ja' : 'Nej', l: '$' + t[0] + '^2 + ' + t[1] + '^2 = ' + (t[0] * t[0] + t[1] * t[1]) + '$ och $' + t[2] + '^2 = ' + t[2] * t[2] + '$. ' + (t[3] ? 'Lika – rätvinklig.' : 'Inte lika – inte rätvinklig.') }; },
    function () { var l = R(3, 8), b = R(2, 6), hh = R(2, 6); var d = Math.sqrt(l * l + b * b + hh * hh); return { q: 'En låda är ' + l + ' dm lång, ' + b + ' dm bred och ' + hh + ' dm hög. Hur lång är den längsta pinne som får plats i lådan (rymddiagonalen)? Avrunda till en decimal.', a: rund(d, 1), tol: 0.051, enh: 'dm', l: 'Bottendiagonal: $\\sqrt{' + l + '^2 + ' + b + '^2}$. Rymddiagonal: $\\sqrt{' + l + '^2 + ' + b + '^2 + ' + hh + '^2} = \\sqrt{' + (l * l + b * b + hh * hh) + '} \\approx ' + fm(rund(d, 1)) + '$ dm', t: 'Använd Pythagoras två gånger: först för bottens diagonal, sedan med höjden.' }; }]
  ],
  f: ['Pythagoras sats: $a^2 + b^2 = c^2$', 'Hypotenusa: $c = \\sqrt{a^2 + b^2}$', 'Katet: $b = \\sqrt{c^2 - a^2}$', 'Pythagoreiska tripplar: 3-4-5, 5-12-13, 8-15-17'],
  o: { 'katet': 'En av de två kortare sidorna i en rätvinklig triangel; de bildar den räta vinkeln.', 'hypotenusa': 'Den längsta sidan i en rätvinklig triangel, mitt emot den räta vinkeln.', 'sats': 'Ett matematiskt påstående som har bevisats.', 'omvändning': 'En sats där förutsättning och slutsats har bytt plats.' }
});

L({
  id: '3.8', t: 'Symmetri, konstruktion och geometrisk argumentation', ak: 9, lgr: ['G2', 'G4'], m: 'kovalevskaja',
  ing: 'Symmetri finns i snöflingor, logotyper och arkitektur. Här möter du också geometriska konstruktioner och lär dig att argumentera för varför något alltid gäller.',
  g: `<h3>Symmetri</h3>
<ul><li><b>Spegelsymmetri</b>: figuren kan delas av en <b>symmetrilinje</b> så att halvorna är spegelbilder.</li>
<li><b>Rotationssymmetri</b>: figuren ser likadan ut efter en vridning mindre än ett helt varv. En figur som ser likadan ut $n$ gånger under ett varv har rotationssymmetri av <b>ordning</b> $n$; minsta vridningsvinkel är $\\frac{360°}{n}$.</li>
<li>En regelbunden n-hörning har $n$ symmetrilinjer och rotationssymmetri av ordning $n$.</li></ul>
<h3>Konstruktion med passare och linjal</h3>
<ul><li><b>Mittpunktsnormal</b>: rita cirkelbågar med samma radie från sträckans båda ändar. Linjen genom bågarnas skärningspunkter delar sträckan mitt itu under rät vinkel.</li>
<li><b>Bisektris</b> delar en vinkel i två lika stora delar.</li>
<li><b>60°-vinkel</b>: en liksidig triangel kan konstrueras med passaren inställd på sidans längd.</li></ul>
<h3>Geometrisk argumentation – varför är vinkelsumman 180°?</h3>
<p>Dra en linje genom triangelns topp, parallell med basen. Vid parallella linjer är <b>alternatvinklar</b> lika stora. Triangelns tre vinklar bildar då tillsammans en rak vinkel längs den nya linjen – alltså 180°. Det gäller för <i>alla</i> trianglar, inte bara de vi har mätt.</p>
<h3>Yttervinkelsatsen</h3>
<p>En <b>yttervinkel</b> till en triangel är lika stor som summan av de två motstående inre vinklarna.</p>`,
  ex: [
    { q: 'Hur många symmetrilinjer har en regelbunden femhörning?', l: '5 symmetrilinjer.' },
    { q: 'En stjärna har rotationssymmetri av ordning 8. Hur stor är minsta vridningsvinkel?', l: '$360°/8 = 45°$' },
    { q: 'I en triangel är två inre vinklar 50° och 70°. Hur stor är yttervinkeln vid det tredje hörnet?', l: 'Yttervinkelsatsen: $50° + 70° = 120°$. (Kontroll: inre vinkel $60°$, $180° - 60° = 120°$.)' }
  ],
  u: {
    txt: 'Välj antal uddar och vrid figuren. När den ser exakt likadan ut igen lyser den grönt – det är rotationssymmetri!',
    r: [{ id: 'n', namn: 'Antal uddar n', min: 3, max: 12, v: 5 }, { id: 'v', namn: 'Vridning', min: 0, max: 360, v: 0, vis: function (v) { return v + '°'; } }], h: 320,
    rita: function (c, s, h) {
      var cx = 200, cy = 160, n = s.n, rot = s.v * Math.PI / 180, pts = [], spok = [];
      for (var i = 0; i < 2 * n; i++) { var a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? 55 : 130; spok.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); pts.push([cx + r * Math.cos(a + rot), cy + r * Math.sin(a + rot)]); }
      h.poly(spok, null, '#cbd5e1', 2);
      var match = Math.abs((s.v % (360 / n) + 360 / n) % (360 / n)) < 0.5 || Math.abs((s.v % (360 / n)) - 360 / n) < 0.5;
      h.poly(pts, match ? 'rgba(22,163,74,.35)' : 'rgba(124,58,237,.25)', match ? F.gr : F.li, 3);
      h.cir(pts[0][0], pts[0][1], 7, F.rd);
      h.T('Ordning: ' + n, 380, 110, { f: 'bold 16px system-ui' });
      h.T('Minsta vridning: ' + fmt(360 / n, 2) + '°', 380, 140, { f: '15px system-ui' });
      h.T('Symmetrilinjer: ' + n, 380, 170, { f: '15px system-ui' });
      if (match) h.T('Ser likadan ut! ✓', 380, 220, { f: 'bold 16px system-ui', c: F.gr });
    },
    text: function (s) { return 'Den röda pricken visar att figuren faktiskt har vridits. Prova vridningarna $' + [1, 2, 3].map(function (k) { return fm(k * 360 / s.n, 2) + '°'; }).join('$, $') + '$ …'; }
  },
  ov: [
    [function () { var n = R(3, 12); var namn = { 3: 'liksidig triangel', 4: 'kvadrat', 5: 'regelbunden femhörning', 6: 'regelbunden sexhörning', 7: 'regelbunden sjuhörning', 8: 'regelbunden åttahörning', 9: 'regelbunden niohörning', 10: 'regelbunden tiohörning', 11: 'regelbunden elvahörning', 12: 'regelbunden tolvhörning' }[n]; return { q: 'Hur många symmetrilinjer har en ' + namn + '?', a: n, l: 'En regelbunden n-hörning har n symmetrilinjer: ' + n + '.' }; },
    function () { var t = P([['A', 1], ['H', 2], ['X', 2], ['O', 2], ['B', 1], ['E', 1], ['F', 0], ['S', 0], ['M', 1], ['N', 0], ['T', 1], ['Z', 0]]); return { q: 'Hur många symmetrilinjer har versalen <b style="font-family:Arial,sans-serif;font-size:1.4em">' + t[0] + '</b> (skriven i ett enkelt typsnitt som Arial)?', a: t[1], l: t[0] + ' har ' + t[1] + ' symmetrilinje' + (t[1] === 1 ? '' : 'r') + '.' + (t[0] === 'O' ? ' (En perfekt cirkel har oändligt många, men bokstaven O är ofta lite avlång.)' : '') }; }],
    [function () { var n = P([3, 4, 5, 6, 8, 9, 10, 12]); return { q: 'En figur har rotationssymmetri av ordning ' + n + '. Hur stor är den minsta vridningsvinkeln?', a: 360 / n, enh: '°', l: '$360°/' + n + ' = ' + fm(360 / n) + '°$' }; },
    function () { var a = R(25, 80), b = R(25, 80); return { q: 'I en triangel är två inre vinklar ' + a + '° och ' + b + '°. Hur stor är yttervinkeln vid det tredje hörnet?', a: a + b, enh: '°', l: 'Yttervinkelsatsen: $' + a + '° + ' + b + '° = ' + (a + b) + '°$', t: 'Yttervinkeln är sidovinkel till den tredje inre vinkeln.' }; }],
    [function () { var v = R(30, 75), w = R(30, 75); return { q: 'Två parallella linjer skärs av en tredje linje. En av vinklarna vid den övre skärningspunkten är ' + v + '°. Hur stor är alternatvinkeln vid den undre skärningspunkten?', a: v, enh: '°', l: 'Alternatvinklar vid parallella linjer är lika stora: ' + v + '°.' }; },
    function () { var t = P([['Vinkelsumman i en triangel är 180° – det har vi kontrollerat genom att mäta i 50 trianglar. Räcker det som bevis?', 'Nej – mätningar har alltid små fel och täcker inte alla trianglar. Det behövs ett logiskt resonemang som gäller alla trianglar.', ['Ja – 50 mätningar räcker alltid som bevis.', 'Ja – om alla 50 mätningar blev exakt 180°.', 'Nej – man måste mäta minst 1 000 trianglar.']], ['Varför är vinkelsumman i en fyrhörning 360°?', 'En diagonal delar fyrhörningen i två trianglar: 2·180° = 360°.', ['Eftersom alla fyrhörningar är rektanglar.', 'För att 360 är delbart med 4.', 'För att en fyrhörning har fyra räta vinklar.']]]); return { q: t[0], alt: [t[1]].concat(t[2]), a: t[1], l: t[1] }; },
    function () { var a = R(20, 70); var y = 180 - 2 * a; return { q: 'En likbent triangel har en yttervinkel på ' + (180 - a) + '° vid ett av bashörnen. Hur stor är toppvinkeln?', a: y, enh: '°', l: 'Basvinkeln: $180° - ' + (180 - a) + '° = ' + a + '°$. Båda basvinklarna är ' + a + '°, så toppvinkeln är $180° - 2\\cdot ' + a + '° = ' + y + '°$.' }; }]
  ],
  f: ['Regelbunden n-hörning: $n$ symmetrilinjer, rotationssymmetri av ordning $n$', 'Minsta vridningsvinkel: $\\frac{360°}{n}$', 'Alternatvinklar vid parallella linjer är lika stora', 'Yttervinkelsatsen: yttervinkel = summan av de två motstående inre vinklarna'],
  o: { 'spegelsymmetri': 'En figur kan delas av en linje i två spegelbilder.', 'rotationssymmetri': 'En figur ser likadan ut efter en vridning mindre än ett varv.', 'symmetrilinje': 'Linje som delar en figur i två spegelbilder.', 'mittpunktsnormal': 'Linje som delar en sträcka mitt itu och är vinkelrät mot den.', 'bisektris': 'Linje som delar en vinkel i två lika stora delar.', 'alternatvinklar': 'Vinklar på var sin sida om en linje som skär två parallella linjer; de är lika stora.', 'yttervinkel': 'Vinkeln mellan en sida i en figur och förlängningen av sidan bredvid.', 'bevis': 'Ett logiskt resonemang som visar att något alltid gäller.' }
});

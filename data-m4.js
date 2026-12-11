/* Modul 4 – Samband och förändring */
L({
  id: '4.1', t: 'Procent och procentenheter', ak: 7, lgr: ['F1', 'T3'],
  ing: 'Rea, räntor, val och statistik – procent finns överallt. Här tränar du de tre grundfrågorna och skillnaden mellan procent och procentenheter.',
  g: `<p><b>Procent</b> betyder hundradelar: $1\\,\\% = \\frac{1}{100} = 0{,}01$. <b>Promille</b> betyder tusendelar: 1 ‰ = 0,001.</p>
<p>Alla procentproblem handlar om tre storheter: <b>delen</b>, <b>andelen</b> och <b>det hela</b>.</p>
<p>$$\\text{andelen} = \\frac{\\text{delen}}{\\text{det hela}} \\qquad \\text{delen} = \\text{andelen}\\cdot\\text{det hela} \\qquad \\text{det hela} = \\frac{\\text{delen}}{\\text{andelen}}$$</p>
<ul><li>Hur mycket är 30 % av 250? $0{,}30\\cdot 250 = 75$</li>
<li>Hur många procent är 18 av 72? $\\frac{18}{72} = 0{,}25 = 25\\,\\%$</li>
<li>15 % är 60 kr. Hur mycket är det hela? $\\frac{60}{0{,}15} = 400$ kr</li></ul>
<h3>Procentenheter</h3>
<p>Om ett parti går från 20 % till 25 % har det ökat med <b>5 procentenheter</b> – men med <b>25 procent</b>, eftersom $\\frac{5}{20} = 0{,}25$.</p>
<div class="obs">Procentenheter är skillnaden mellan två procentsatser. Procent beskriver en relativ förändring.</div>`,
  ex: [
    { q: 'En jacka kostar 1 200 kr och säljs med 35 % rabatt. Hur stor är rabatten?', l: '$0{,}35\\cdot 1200 = 420$ kr' },
    { q: 'I en klass på 28 elever har 7 glasögon. Hur många procent är det?', l: '$7/28 = 0{,}25 = 25\\,\\%$' },
    { q: 'Räntan ökade från 2 % till 3 %. Hur många procentenheter och hur många procent ökade den?', l: '1 procentenhet. I procent: $1/2 = 0{,}5 = 50\\,\\%$.' }
  ],
  u: {
    txt: 'Varje ruta är 1 % av helheten. Välj procentsats och helhet.',
    r: [{ id: 'p', namn: 'Procent', min: 0, max: 100, v: 35, vis: function (v) { return v + ' %'; } }, { id: 'h', namn: 'Det hela', min: 0, max: 2000, steg: 50, v: 1200 }], h: 300,
    rita: function (c, s, h) {
      var k = 27;
      for (var i = 0; i < 100; i++) { var x = 30 + (i % 10) * k, y = 15 + Math.floor(i / 10) * k; h.rect(x, y, k - 3, k - 3, i < s.p ? '#fb923c' : '#f1f5f9', i < s.p ? '#c2410c' : '#e2e8f0', 1); }
      h.T(s.p + ' % av ' + fmt(s.h), 340, 110, { f: 'bold 18px system-ui' });
      h.T('= ' + fmt(s.p / 100) + ' · ' + fmt(s.h), 340, 145, { f: '16px system-ui', c: '#475569' });
      h.T('= ' + fmt(s.p / 100 * s.h), 340, 180, { f: 'bold 22px system-ui', c: F.or });
    },
    text: function (s) { return 'Som bråk: $\\frac{' + s.p + '}{100}' + (gcd(s.p, 100) > 1 && s.p ? ' = ' + fr(s.p, 100) : '') + '$ &nbsp; Som decimaltal: $' + fm(s.p / 100) + '$'; }
  },
  ov: [
    [function () { var p = P([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), h = R(2, 40) * 20; return { q: 'Hur mycket är ' + p + ' % av ' + fmt(h) + ' kr?', a: p * h / 100, enh: 'kr', l: '$' + fm(p / 100) + '\\cdot ' + fm(h) + ' = ' + fm(p * h / 100) + '$ kr', t: 'Gör om procenten till decimaltal och multiplicera.' }; },
    function () { var h = P([20, 25, 40, 50, 80, 200]), p = P([5, 10, 20, 25, 30, 40, 60, 75]); var d = h * p / 100; if (!Number.isInteger(d)) { h = 200; d = 2 * p; } return { q: d + ' av ' + h + ' elever går på en fritidsaktivitet. Hur många procent är det?', a: p, enh: '%', l: '$\\frac{' + d + '}{' + h + '} = ' + fm(p / 100) + ' = ' + p + '\\,\\%$', t: 'Andelen = delen / det hela.' }; },
    function () { var x = R(1, 99) / 100; return { q: 'Skriv ' + fmt(x) + ' i procent.', a: rund(x * 100, 4), enh: '%', l: fmt(x) + ' = ' + fmt(x * 100) + ' %' }; }],
    [function () { var p = P([5, 8, 12, 15, 20, 25, 30]), hel = R(4, 40) * 25; var d = rund(p * hel / 100, 2); return { q: p + ' % av en summa är ' + fmt(d) + ' kr. Hur stor är hela summan?', a: hel, enh: 'kr', l: '$\\frac{' + fm(d) + '}{' + fm(p / 100) + '} = ' + fm(hel) + '$ kr', t: 'Det hela = delen / andelen.' }; },
    function () { var pm = R(2, 9), h = R(2, 20) * 1000; return { q: 'Hur mycket är ' + pm + ' ‰ (promille) av ' + fmt(h) + '?', a: pm * h / 1000, l: '$' + fm(pm / 1000) + '\\cdot ' + fm(h) + ' = ' + fm(pm * h / 1000) + '$', t: 'Promille betyder tusendelar.' }; },
    function () { var a = R(15, 40), b = R(41, 80); return { q: 'I en undersökning svarade ' + a + ' av ' + b + ' personer ja. Hur många procent svarade ja? Avrunda till en decimal.', a: rund(a / b * 100, 1), tol: 0.051, enh: '%', l: '$\\frac{' + a + '}{' + b + '} \\approx ' + fm(a / b, 4) + ' \\approx ' + fm(rund(a / b * 100, 1)) + '\\,\\%$' }; }],
    [function () { var a = P([2, 4, 5, 8, 10, 20]), d = P([1, 2, 3, 4, 5]); var b = a + d; return { q: 'Ett partis stöd ökade från ' + a + ' % till ' + b + ' %. Hur många <b>procent</b> ökade stödet?', a: d / a * 100, enh: '%', l: 'Ökningen är ' + d + ' procentenheter. I procent: $\\frac{' + d + '}{' + a + '} = ' + fm(d / a * 100) + '\\,\\%$', t: 'Jämför ökningen med det ursprungliga värdet.' }; },
    function () { var a = R(10, 40), b = R(a + 2, a + 15); return { q: 'Arbetslösheten ökade från ' + a + ' % till ' + b + ' %. Hur många <b>procentenheter</b> ökade den?', a: b - a, enh: 'procentenheter', l: '$' + b + ' - ' + a + ' = ' + (b - a) + '$ procentenheter' }; },
    function () { var p1 = P([20, 25, 40]), p2 = P([10, 20, 25]), tot = R(4, 20) * 20; var a = tot * p1 / 100, rest = tot - a, b = rest * p2 / 100; return { q: 'En skola har ' + tot + ' elever. ' + p1 + ' % går i åk 9. Av de övriga är ' + p2 + ' % med i skolkören. Hur många elever är med i kören?', a: b, l: 'Åk 9: $' + fm(p1 / 100) + '\\cdot ' + tot + ' = ' + a + '$. Övriga: $' + rest + '$. Kör: $' + fm(p2 / 100) + '\\cdot ' + rest + ' = ' + fm(b) + '$' }; }]
  ],
  f: ['$\\text{andelen} = \\frac{\\text{delen}}{\\text{det hela}}$', '$\\text{delen} = \\text{andelen}\\cdot\\text{det hela}$', '$\\text{det hela} = \\frac{\\text{delen}}{\\text{andelen}}$', '$1\\,\\% = 0{,}01$ och 1 ‰ = 0,001'],
  o: { 'procent': 'Hundradelar; 1 % = 0,01.', 'promille': 'Tusendelar; 1 ‰ = 0,001.', 'procentenhet': 'Skillnaden mellan två procentsatser.', 'andel': 'Hur stor del något är av det hela, ofta i procent.' }
});

L({
  id: '4.2', t: 'Förändringsfaktor, ränta, lån och sparande', ak: 8, lgr: ['F1'],
  ing: 'Hur mycket växer pengar på ett sparkonto? Vad kostar ett lån? Förändringsfaktorn gör beräkningarna enkla.',
  g: `<h3>Förändringsfaktor</h3>
<p>Om något <b>ökar</b> med $p$ % multipliceras det med förändringsfaktorn $1 + \\frac{p}{100}$. Om det <b>minskar</b> med $p$ % multipliceras det med $1 - \\frac{p}{100}$.</p>
<ul><li>Ökning med 12 %: förändringsfaktor 1,12</li><li>Minskning med 30 %: förändringsfaktor 0,70</li></ul>
<p>Flera förändringar efter varandra: multiplicera faktorerna. $+10\\,\\%$ och sedan $-10\\,\\%$ ger $1{,}10\\cdot 0{,}90 = 0{,}99$ – alltså 1 % lägre än från början!</p>
<h3>Ränta på ränta</h3>
<p>Om du sätter in $K$ kr med årsräntan $p$ % och låter pengarna stå i $n$ år:</p>
<p>$$\\text{Värde} = K\\cdot\\left(1 + \\tfrac{p}{100}\\right)^n$$</p>
<h3>Lån</h3>
<p>När man lånar betalar man <b>ränta</b> (kostnaden för lånet) och <b>amortering</b> (avbetalning på skulden). Räntan beräknas på den skuld som är kvar.</p>
<div class="obs">Snabblån och kreditkort kan ha mycket höga räntor. 30 % i årsränta betyder att en skuld på 10 000 kr växer till 13 000 kr på ett år om man inte betalar.</div>`,
  ex: [
    { q: 'En tröja kostar 400 kr. Priset sänks med 25 %. Vad blir det nya priset?', l: '$400\\cdot 0{,}75 = 300$ kr' },
    { q: 'Du sätter in 5 000 kr på ett konto med 3 % ränta per år. Hur mycket finns det efter 4 år?', l: '$5000\\cdot 1{,}03^4 \\approx 5\\,627{,}54$ kr' },
    { q: 'Ett lån på 20 000 kr har 6 % årsränta. Hur mycket är räntan första året?', l: '$0{,}06\\cdot 20\\,000 = 1\\,200$ kr' }
  ],
  u: {
    txt: 'Jämför ränta på ränta (blå) med om räntan bara räknas på startbeloppet (grå).',
    r: [{ id: 'K', namn: 'Startbelopp (kr)', min: 1000, max: 20000, steg: 1000, v: 10000 }, { id: 'p', namn: 'Årsränta', min: 1, max: 15, v: 5, vis: function (v) { return v + ' %'; } }, { id: 'n', namn: 'Antal år', min: 1, max: 30, v: 15 }], h: 300,
    rita: function (c, s, h) {
      var max = s.K * Math.pow(1 + s.p / 100, s.n), w = 560 / s.n;
      for (var i = 1; i <= s.n; i++) {
        var v = s.K * Math.pow(1 + s.p / 100, i), e = s.K * (1 + s.p / 100 * i), x = 50 + (i - 1) * w;
        h.rect(x, 270 - v / max * 240, w * 0.45, v / max * 240, '#60a5fa');
        h.rect(x + w * 0.45, 270 - e / max * 240, w * 0.45, e / max * 240, '#cbd5e1');
        if (s.n <= 15 || i % 5 === 0) h.T(String(i), x + w * 0.45, 288, { a: 'center', f: '11px system-ui', c: '#64748b' });
      }
      h.L(45, 270, 615, 270, '#334155', 1.5);
      h.T(fmt(Math.round(max)) + ' kr', 50, 20, { f: 'bold 14px system-ui', c: F.bl });
    },
    text: function (s) { var v = s.K * Math.pow(1 + s.p / 100, s.n), e = s.K * (1 + s.p / 100 * s.n); return 'Ränta på ränta: $' + fm(s.K) + '\\cdot ' + fm(1 + s.p / 100) + '^{' + s.n + '} \\approx ' + fm(Math.round(v)) + '$ kr. &nbsp; Utan ränta på ränta: ' + fmt(Math.round(e)) + ' kr. &nbsp; Skillnad: <b>' + fmt(Math.round(v - e)) + ' kr</b>'; }
  },
  ov: [
    [function () { var p = R(1, 60), upp = Math.random() < 0.5; return { q: 'Vilken förändringsfaktor motsvarar en ' + (upp ? 'ökning' : 'minskning') + ' med ' + p + ' %?', a: rund(upp ? 1 + p / 100 : 1 - p / 100, 4), l: '$1 ' + (upp ? '+' : '-') + ' ' + fm(p / 100) + ' = ' + fm(upp ? 1 + p / 100 : 1 - p / 100) + '$' }; },
    function () { var pr = R(2, 40) * 50, p = P([10, 15, 20, 25, 30, 40, 50]); return { q: 'En vara kostar ' + fmt(pr) + ' kr. Priset sänks med ' + p + ' %. Vad blir det nya priset?', a: pr * (1 - p / 100), enh: 'kr', l: '$' + fm(pr) + '\\cdot ' + fm(1 - p / 100) + ' = ' + fm(pr * (1 - p / 100)) + '$ kr' }; },
    function () { var pr = R(2, 40) * 50, p = P([5, 10, 12, 20, 25]); return { q: 'En vara kostar ' + fmt(pr) + ' kr. Priset höjs med ' + p + ' %. Vad blir det nya priset?', a: rund(pr * (1 + p / 100), 2), enh: 'kr', l: '$' + fm(pr) + '\\cdot ' + fm(1 + p / 100) + ' = ' + fm(pr * (1 + p / 100)) + '$ kr' }; }],
    [function () { var a = P([10, 20, 25, 50]), b = P([10, 20, 25]); var f = (1 + a / 100) * (1 - b / 100); return { q: 'Ett pris höjs först med ' + a + ' % och sänks sedan med ' + b + ' %. Med hur många procent har priset förändrats totalt? (Svara med minus om det har sjunkit.)', a: rund((f - 1) * 100, 4), enh: '%', l: '$' + fm(1 + a / 100) + '\\cdot ' + fm(1 - b / 100) + ' = ' + fm(f) + '$, alltså en förändring med $' + fm((f - 1) * 100) + '\\,\\%$.' }; },
    function () { var L2 = R(2, 30) * 5000, p = R(2, 9); return { q: 'Ett lån på ' + fmt(L2) + ' kr har ' + p + ' % årsränta. Hur mycket ränta blir det första året?', a: L2 * p / 100, enh: 'kr', l: '$' + fm(p / 100) + '\\cdot ' + fm(L2) + ' = ' + fm(L2 * p / 100) + '$ kr' }; },
    function () { var g = R(50, 400), n = R(51, 900); while (n === g) n++; var p = (n - g) / g * 100; return { q: 'Priset på en vara ändrades från ' + g + ' kr till ' + n + ' kr. Hur många procent var förändringen? Avrunda till en decimal. (Svara med minus vid minskning.)', a: rund(p, 1), tol: 0.051, enh: '%', l: '$\\frac{' + n + '}{' + g + '} \\approx ' + fm(n / g, 4) + '$, förändring $\\approx ' + fm(rund(p, 1)) + '\\,\\%$' }; }],
    [function () { var K = R(1, 20) * 1000, p = R(2, 8), n = R(3, 15); var v = K * Math.pow(1 + p / 100, n); return { q: 'Du sätter in ' + fmt(K) + ' kr på ett konto med ' + p + ' % ränta per år. Hur mycket finns på kontot efter ' + n + ' år? Avrunda till hela kronor.', a: Math.round(v), tol: 1.01, enh: 'kr', l: '$' + fm(K) + '\\cdot ' + fm(1 + p / 100) + '^{' + n + '} \\approx ' + fm(Math.round(v)) + '$ kr' }; },
    function () { var L2 = R(2, 10) * 10000, a = R(1, 5) * 1000, p = R(3, 9); var r1 = L2 * p / 100, r2 = (L2 - a) * p / 100; return { q: 'Du lånar ' + fmt(L2) + ' kr med ' + p + ' % årsränta och amorterar ' + fmt(a) + ' kr i slutet av varje år. Hur mycket ränta betalar du sammanlagt för de två första åren?', a: r1 + r2, enh: 'kr', l: 'År 1: $' + fm(p / 100) + '\\cdot ' + fm(L2) + ' = ' + fm(r1) + '$. År 2 är skulden ' + fmt(L2 - a) + ' kr: $' + fm(r2) + '$. Totalt $' + fm(r1 + r2) + '$ kr.' }; },
    function () { var ny = R(80, 400) * 10, p = P([20, 25, 30, 40]); var gam = ny / (1 - p / 100); if (!Number.isInteger(gam)) { ny = 600; p = 25; gam = 800; } return { q: 'Efter en rabatt på ' + p + ' % kostar en cykel ' + fmt(ny) + ' kr. Vad kostade den före rabatten?', a: gam, enh: 'kr', l: '$x\\cdot ' + fm(1 - p / 100) + ' = ' + fm(ny) + '$ ger $x = ' + fm(gam) + '$ kr' }; }]
  ],
  f: ['Ökning med $p$ %: faktor $1 + \\frac{p}{100}$. Minskning: $1 - \\frac{p}{100}$', 'Nytt värde = gammalt värde · förändringsfaktor', 'Ränta på ränta: $K\\cdot\\left(1 + \\frac{p}{100}\\right)^n$'],
  o: { 'förändringsfaktor': 'Talet man multiplicerar med vid en procentuell förändring.', 'ränta': 'Avgift för att låna pengar eller ersättning för att spara.', 'amortering': 'Avbetalning på ett lån.', 'ränta på ränta': 'Räntan läggs till kapitalet och ger själv ränta året därpå.' }
});

L({
  id: '4.3', t: 'Proportionalitet', ak: 8, lgr: ['F2', 'F3'],
  ing: 'Dubbelt så mycket godis kostar dubbelt så mycket – det är proportionalitet. Men ibland blir det tvärtom.',
  g: `<p>Två storheter är <b>proportionella</b> om den ena är en konstant gånger den andra:</p>
<p>$$y = k\\cdot x$$</p>
<p>Talet $k$ kallas <b>proportionalitetskonstant</b>. Om $x$ fördubblas så fördubblas också $y$. Grafen är en rät linje genom <b>origo</b>.</p>
<p><b>Exempel:</b> Godis kostar 12 kr/hg. Priset $y = 12x$ där $x$ är antal hg.</p>
<h3>Känna igen proportionalitet i en tabell</h3>
<p>Kvoten $\\frac{y}{x}$ är densamma för alla par: </p>
<table class="tab"><tr><th>x</th><td>2</td><td>5</td><td>8</td></tr><tr><th>y</th><td>6</td><td>15</td><td>24</td></tr></table>
<p>$\\frac{6}{2} = \\frac{15}{5} = \\frac{24}{8} = 3$, så $y = 3x$.</p>
<h3>Omvänd proportionalitet</h3>
<p>Om produkten är konstant, $x\\cdot y = k$, är storheterna <b>omvänt proportionella</b>. Dubbelt så många arbetare blir klara på halva tiden.</p>`,
  ex: [
    { q: '5 kg potatis kostar 45 kr. Vad kostar 8 kg?', l: 'Pris per kg: $45/5 = 9$ kr. $8\\cdot 9 = 72$ kr.' },
    { q: '4 personer målar ett staket på 6 timmar. Hur lång tid tar det för 3 personer?', l: 'Totalt arbete $4\\cdot 6 = 24$ persontimmar. $24/3 = 8$ timmar.' }
  ],
  u: {
    txt: 'Välj proportionalitet ($y = kx$) eller omvänd proportionalitet ($y = k/x$) och ändra $k$.',
    r: [{ id: 'typ', namn: 'Typ', min: 0, max: 1, v: 0, vis: function (v) { return v ? 'omvänd: y = k/x' : 'proportionell: y = kx'; } }, { id: 'k', namn: 'k', min: 0.5, max: 12, steg: 0.5, v: 3 }], h: 300,
    rita: function (c, s, h) {
      h.vy(-0.5, 10, -1, 25); h.rut(1, 5);
      var f = s.typ ? function (x) { return x > 0.05 ? s.k / x : NaN; } : function (x) { return s.k * x; };
      h.fn(f, s.typ ? F.li : F.bl, 3, 0.05, 10);
      [1, 2, 4, 8].forEach(function (x) { h.pk(x, f(x), F.rd); });
    },
    text: function (s) {
      var xs = [1, 2, 4, 8], f = s.typ ? function (x) { return s.k / x; } : function (x) { return s.k * x; };
      return '<table class="tab" style="max-width:420px"><tr><th>x</th>' + xs.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr><tr><th>y</th>' + xs.map(function (x) { return '<td>' + fmt(f(x), 3) + '</td>'; }).join('') + '</tr><tr><th>' + (s.typ ? 'x·y' : 'y/x') + '</th>' + xs.map(function (x) { return '<td>' + fmt(s.typ ? x * f(x) : f(x) / x, 3) + '</td>'; }).join('') + '</tr></table>' + (s.typ ? 'När x dubblas halveras y.' : 'När x dubblas dubblas y.');
    }
  },
  ov: [
    [function () { var n = R(2, 8), pr = R(5, 40), m = R(2, 15); while (m === n) m++; return { q: n + ' kg äpplen kostar ' + n * pr + ' kr. Vad kostar ' + m + ' kg?', a: m * pr, enh: 'kr', l: 'Pris per kg: $' + n * pr + '/' + n + ' = ' + pr + '$ kr. $' + m + '\\cdot ' + pr + ' = ' + m * pr + '$ kr' }; },
    function () { var k = R(2, 9), xs = SH([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort(function (a, b) { return a - b; }); return { q: 'Storheterna $x$ och $y$ är proportionella. Tabellen visar några värden: $x = ' + xs[0] + '$ ger $y = ' + k * xs[0] + '$, och $x = ' + xs[1] + '$ ger $y = ' + k * xs[1] + '$. Vad är $y$ när $x = ' + xs[2] + '$?', a: k * xs[2], l: '$k = ' + k + '$, så $y = ' + k + '\\cdot ' + xs[2] + ' = ' + k * xs[2] + '$' }; }],
    [function () { var k = R(2, 9), xs = [R(1, 4), R(5, 8), R(9, 12)], prop = Math.random() < 0.5; var ys = xs.map(function (x) { return k * x; }); if (!prop) ys[2] += P([1, 2, -1, 3]); return { q: 'Är $x$ och $y$ proportionella?<br><table class="tab" style="max-width:300px"><tr><th>x</th>' + xs.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr><tr><th>y</th>' + ys.map(function (y) { return '<td>' + y + '</td>'; }).join('') + '</tr></table>', alt: ['Ja', 'Nej'], blanda: false, a: prop ? 'Ja' : 'Nej', l: 'Kvoterna $y/x$: ' + xs.map(function (x, i) { return fmt(ys[i] / x, 3); }).join(', ') + '. ' + (prop ? 'Alla lika – proportionella.' : 'Inte alla lika – inte proportionella.') }; },
    function () { var k = P([1.5, 2.5, 4, 6, 12, 15, 25]), x = R(2, 9); return { q: 'En linje går genom origo och punkten (' + x + ', ' + fmt(k * x) + '). Bestäm proportionalitetskonstanten $k$ i $y = kx$.', a: k, l: '$k = \\frac{' + fm(k * x) + '}{' + x + '} = ' + fm(k) + '$' }; },
    function () { var bensin = R(5, 8) / 100, km = R(2, 9) * 50; return { q: 'En bil drar ' + fmt(bensin * 10) + ' liter bensin per mil. Hur många liter går åt på ' + km + ' km?', a: rund(bensin * km, 4), enh: 'liter', l: km + ' km = ' + km / 10 + ' mil. $' + fm(km / 10) + '\\cdot ' + fm(bensin * 10) + ' = ' + fm(bensin * km) + '$ liter' }; }],
    [function () { var p, t, q, del; do { p = R(2, 6); t = R(3, 12); del = []; for (var d = 2; d <= 12; d++) if (d !== p && (p * t) % d === 0) del.push(d); } while (!del.length); q = P(del); return { q: p + ' personer behöver ' + t + ' timmar för att måla ett staket. Hur lång tid tar det för ' + q + ' personer (om alla jobbar lika snabbt)?', a: p * t / q, enh: 'h', l: 'Arbetet är $' + p + '\\cdot ' + t + ' = ' + p * t + '$ persontimmar. $' + p * t + '/' + q + ' = ' + fm(p * t / q) + '$ h', t: 'Fler personer → kortare tid. Det är omvänd proportionalitet.' }; },
    function () { var v = R(4, 12) * 10, t = R(2, 6), v2 = v * t; var nv = P([40, 50, 60, 80, 100, 120].filter(function (x) { return v2 % x === 0 && x !== v; })) || 2 * v; return { q: 'En resa tar ' + t + ' timmar i hastigheten ' + v + ' km/h. Hur lång tid tar samma resa i ' + nv + ' km/h?', a: v * t / nv, enh: 'h', l: 'Sträckan är $' + v * t + '$ km. $' + v * t + '/' + nv + ' = ' + fm(v * t / nv) + '$ h' }; },
    function () { var t = P([['antalet köpta biljetter och totalpriset', 'proportionella'], ['antalet personer som delar en pizza och storleken på varje bit', 'omvänt proportionella'], ['en persons ålder och längd', 'varken eller'], ['hastighet och restid för en bestämd sträcka', 'omvänt proportionella'], ['antal liter bensin och priset du betalar', 'proportionella']]); return { q: 'Vilket samband finns mellan ' + t[0] + '?', alt: ['proportionella', 'omvänt proportionella', 'varken eller'], blanda: false, a: t[1], l: 'Svaret är: ' + t[1] + '.' }; }]
  ],
  f: ['Proportionalitet: $y = kx$, grafen är en rät linje genom origo', '$k = \\frac{y}{x}$ är samma för alla par', 'Omvänd proportionalitet: $x\\cdot y = k$'],
  o: { 'proportionalitet': 'Samband $y = kx$: dubbla x ger dubbla y.', 'proportionalitetskonstant': 'Talet k i y = kx.', 'omvänd proportionalitet': 'Samband där produkten x·y är konstant.', 'origo': 'Punkten (0, 0) där axlarna skär varandra.' }
});

L({
  id: '4.4', t: 'Koordinatsystem och grafer', ak: 7, lgr: ['F3'], m: 'descartes',
  ing: 'René Descartes idé att beskriva punkter med tal förändrade matematiken. Här lär du dig koordinatsystemet och att läsa grafer.',
  g: `<p>Ett <b>koordinatsystem</b> har en vågrät <b>x-axel</b> och en lodrät <b>y-axel</b> som skär varandra i <b>origo</b> (0, 0).</p>
<p>En punkt beskrivs med sina <b>koordinater</b> $(x, y)$: först hur långt åt höger (eller vänster), sedan hur långt uppåt (eller nedåt). Punkten $(3, -2)$ ligger 3 steg till höger och 2 steg ned.</p>
<p>Axlarna delar planet i fyra <b>kvadranter</b>, numrerade moturs:</p>
<ul><li>Kvadrant 1: $x > 0$, $y > 0$</li><li>Kvadrant 2: $x < 0$, $y > 0$</li><li>Kvadrant 3: $x < 0$, $y < 0$</li><li>Kvadrant 4: $x > 0$, $y < 0$</li></ul>
<h3>Mittpunkt och avstånd</h3>
<p>Mittpunkten mellan $(x_1, y_1)$ och $(x_2, y_2)$ är $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$. Avståndet räknas med Pythagoras sats: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.</p>
<h3>Läsa grafer</h3>
<p>En graf visar hur något förändras. I en graf för sträcka mot tid betyder en brant linje hög hastighet och en vågrät linje att man står still.</p>`,
  ex: [
    { q: 'I vilken kvadrant ligger punkten $(-4, 7)$?', l: '$x$ negativt och $y$ positivt: kvadrant 2.' },
    { q: 'Bestäm mittpunkten mellan $(2, 5)$ och $(8, -1)$.', l: '$\\left(\\frac{2+8}{2}, \\frac{5 + (-1)}{2}\\right) = (5, 2)$' },
    { q: 'Hur långt är det mellan $(1, 2)$ och $(4, 6)$?', l: '$\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$' }
  ],
  u: {
    txt: 'Flytta punkten P. Den gröna punkten är P speglad i x-axeln och den orange är P speglad i y-axeln.',
    r: [{ id: 'x', namn: 'x', min: -8, max: 8, v: 3 }, { id: 'y', namn: 'y', min: -6, max: 6, v: 2 }], h: 340,
    rita: function (c, s, h) {
      h.vy(-9, 9, -7, 7); h.rut(1, 1);
      h.T('1', h.X(5), h.Y(5), { f: 'bold 22px system-ui', c: '#cbd5e1', a: 'center' }); h.T('2', h.X(-5), h.Y(5), { f: 'bold 22px system-ui', c: '#cbd5e1', a: 'center' });
      h.T('3', h.X(-5), h.Y(-5), { f: 'bold 22px system-ui', c: '#cbd5e1', a: 'center' }); h.T('4', h.X(5), h.Y(-5), { f: 'bold 22px system-ui', c: '#cbd5e1', a: 'center' });
      h.lin(s.x, 0, s.x, s.y, F.gra, 1, [4, 4]); h.lin(0, s.y, s.x, s.y, F.gra, 1, [4, 4]);
      h.pk(s.x, -s.y, F.gr, "P'"); h.pk(-s.x, s.y, F.or, "P''");
      h.pk(s.x, s.y, F.rd, 'P(' + s.x + ', ' + s.y + ')', 7);
    },
    text: function (s) { var q = s.x > 0 && s.y > 0 ? 1 : s.x < 0 && s.y > 0 ? 2 : s.x < 0 && s.y < 0 ? 3 : s.x > 0 && s.y < 0 ? 4 : 0; return 'P = $(' + s.x + ', ' + s.y + ')$ ' + (q ? 'ligger i kvadrant ' + q : 'ligger på en axel') + '. &nbsp; Spegling i x-axeln: $(' + s.x + ', ' + (-s.y) + ')$. &nbsp; Spegling i y-axeln: $(' + (-s.x) + ', ' + s.y + ')$.'; }
  },
  ov: [
    [function () { var x = RN(-9, 9), y = RN(-9, 9); return { q: 'Du startar i origo, går ' + Math.abs(x) + ' steg ' + (x > 0 ? 'åt höger' : 'åt vänster') + ' och ' + Math.abs(y) + ' steg ' + (y > 0 ? 'uppåt' : 'nedåt') + '. Vilka koordinater har punkten?', a: [x, y], f: ['x', 'y'], l: '$(' + x + ', ' + y + ')$' }; },
    function () { var x = RN(-9, 9), y = RN(-9, 9); var q = x > 0 && y > 0 ? '1' : x < 0 && y > 0 ? '2' : x < 0 ? '3' : '4'; return { q: 'I vilken kvadrant ligger punkten $(' + x + ', ' + y + ')$?', alt: ['1', '2', '3', '4'], blanda: false, a: q, l: 'x är ' + (x > 0 ? 'positivt' : 'negativt') + ' och y är ' + (y > 0 ? 'positivt' : 'negativt') + ': kvadrant ' + q + '.' }; }],
    [function () { var a = R(-8, 8), b = R(-8, 8), c = R(-8, 8), d = R(-8, 8); if ((a + c) % 2) c++; if ((b + d) % 2) d++; return { q: 'Bestäm mittpunkten mellan $(' + a + ', ' + b + ')$ och $(' + c + ', ' + d + ')$.', a: [(a + c) / 2, (b + d) / 2], f: ['x', 'y'], l: '$\\left(\\frac{' + a + ' + ' + pn(c) + '}{2}, \\frac{' + b + ' + ' + pn(d) + '}{2}\\right) = (' + (a + c) / 2 + ', ' + (b + d) / 2 + ')$' }; },
    function () { var x = RN(-8, 8), y = RN(-8, 8), ax = P(['x', 'y']); return { q: 'Punkten $(' + x + ', ' + y + ')$ speglas i ' + ax + '-axeln. Vilka koordinater får den nya punkten?', a: ax === 'x' ? [x, -y] : [-x, y], f: ['x', 'y'], l: ax === 'x' ? 'Spegling i x-axeln byter tecken på y: $(' + x + ', ' + (-y) + ')$' : 'Spegling i y-axeln byter tecken på x: $(' + (-x) + ', ' + y + ')$' }; }],
    [function () { var t = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]), a = R(-5, 5), b = R(-5, 5); var sx = P([1, -1]), sy = P([1, -1]); return { q: 'Hur långt är det mellan punkterna $(' + a + ', ' + b + ')$ och $(' + (a + sx * t[0]) + ', ' + (b + sy * t[1]) + ')$?', a: t[2], l: '$\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = \\sqrt{' + t[2] * t[2] + '} = ' + t[2] + '$', t: 'Rita en rätvinklig triangel och använd Pythagoras sats.' }; },
    function () { var t1 = R(10, 30), s1 = R(2, 6), t2 = R(10, 30), s2 = R(1, 5); return { q: 'Ella cyklar ' + s1 + ' km på ' + t1 + ' minuter, vilar en stund och cyklar sedan ' + s2 + ' km på ' + t2 + ' minuter. I en graf över sträcka mot tid – vilken del är brantast?', alt: ['första cykelturen', 'vilan', 'andra cykelturen'], blanda: false, a: s1 / t1 > s2 / t2 ? 'första cykelturen' : s1 / t1 < s2 / t2 ? 'andra cykelturen' : 'första cykelturen', l: 'Hastighet: ' + fmt(s1 / t1 * 60, 1) + ' km/h respektive ' + fmt(s2 / t2 * 60, 1) + ' km/h. Högst hastighet = brantast. Vilan är vågrät.' }; }]
  ],
  f: ['Punkt: $(x, y)$', 'Mittpunkt: $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$', 'Avstånd: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$'],
  o: { 'koordinatsystem': 'Två vinkelräta tallinjer (axlar) för att ange punkters läge.', 'koordinater': 'Talparet (x, y) som anger en punkts läge.', 'kvadrant': 'En av de fyra delar som axlarna delar planet i.', 'x-axel': 'Den vågräta axeln.', 'y-axel': 'Den lodräta axeln.' }
});

L({
  id: '4.5', t: 'Funktionsbegreppet', ak: 8, lgr: ['F3'],
  ing: 'En funktion är som en maskin: du stoppar in ett tal och får ut exakt ett tal. Här lär du dig beskriva funktioner med tabell, graf, formel och ord.',
  g: `<p>En <b>funktion</b> är ett samband där varje värde på $x$ ger <b>exakt ett</b> värde på $y$.</p>
<p>Funktioner kan beskrivas på fyra sätt:</p>
<ul><li><b>I ord:</b> "Priset är 15 kr per kg."</li><li><b>Med formel:</b> $y = 15x$</li><li><b>Med tabell:</b> x = 1, 2, 3 ger y = 15, 30, 45</li><li><b>Med graf</b> i ett koordinatsystem.</li></ul>
<h3>Funktionsbeteckning</h3>
<p>Man skriver ofta $f(x)$ i stället för $y$. Om $f(x) = 3x - 2$ så är</p>
<p>$$f(4) = 3\\cdot 4 - 2 = 10$$</p>
<p>$f(4)$ läses "f av 4" och betyder funktionens värde när $x = 4$.</p>
<h3>Vad är inte en funktion?</h3>
<p>Om något $x$-värde ger två olika $y$-värden är det ingen funktion. En lodrät linje genom grafen får bara skära den en gång.</p>`,
  ex: [
    { q: '$f(x) = x^2 - 3$. Beräkna $f(5)$ och $f(-2)$.', l: '$f(5) = 25 - 3 = 22$ och $f(-2) = 4 - 3 = 1$.' },
    { q: 'En tabell: x = 0, 1, 2, 3 ger y = 4, 7, 10, 13. Skriv en formel.', l: 'y ökar med 3 varje gång och är 4 när x = 0: $y = 3x + 4$.' }
  ],
  u: {
    txt: 'Funktionsmaskinen: välj funktion och värde på x. Punkten visar $(x, f(x))$ på grafen.',
    r: [{ id: 'f', namn: 'Funktion', min: 0, max: 4, v: 0, vis: function (v) { return ['f(x) = 2x + 1', 'f(x) = −x + 3', 'f(x) = x²', 'f(x) = x² − 4', 'f(x) = 2ˣ'][v]; } }, { id: 'x', namn: 'x', min: -4, max: 4, steg: 0.5, v: 2 }], h: 320,
    rita: function (c, s, h) {
      var F2 = [function (x) { return 2 * x + 1; }, function (x) { return -x + 3; }, function (x) { return x * x; }, function (x) { return x * x - 4; }, function (x) { return Math.pow(2, x); }][s.f];
      h.vy(-5, 5, -6, 17); h.rut(1, 2); h.fn(F2, F.bl, 3);
      var y = F2(s.x); h.lin(s.x, 0, s.x, y, F.or, 1.5, [5, 4]); h.lin(0, y, s.x, y, F.or, 1.5, [5, 4]); h.pk(s.x, y, F.rd, '(' + fmt(s.x) + '; ' + fmt(y, 3) + ')');
    },
    text: function (s) { var e = ['2x + 1', '-x + 3', 'x^2', 'x^2 - 4', '2^x'][s.f], F2 = [function (x) { return 2 * x + 1; }, function (x) { return -x + 3; }, function (x) { return x * x; }, function (x) { return x * x - 4; }, function (x) { return Math.pow(2, x); }][s.f]; return 'In: $x = ' + fm(s.x) + '$ &nbsp; ⟶ &nbsp; $f(x) = ' + e + '$ &nbsp; ⟶ &nbsp; Ut: $f(' + fm(s.x) + ') = ' + fm(F2(s.x), 4) + '$'; }
  },
  ov: [
    [function () { var a = RN(-5, 6), b = RN(-9, 9), x = R(-5, 6); return { q: '$f(x) = ' + lin(a, b) + '$. Beräkna $f(' + x + ')$.', a: a * x + b, l: '$f(' + x + ') = ' + a + '\\cdot ' + pn(x) + (b >= 0 ? ' + ' + b : ' - ' + (-b)) + ' = ' + (a * x + b) + '$' }; },
    function () { var k = R(5, 30); return { q: 'Ost kostar ' + k + ' kr per hg. Vilken formel beskriver priset $y$ kr för $x$ hg?', alt: ['$y = ' + k + 'x$', '$y = x + ' + k + '$', '$y = \\frac{x}{' + k + '}$', '$y = ' + k + '$'], a: '$y = ' + k + 'x$', l: 'Priset är ' + k + ' gånger antalet hg: $y = ' + k + 'x$.' }; }],
    [function () { var a = RN(-4, 5), b = R(-6, 9); var xs = [0, 1, 2, 3]; return { q: 'En funktion har tabellen <br><table class="tab" style="max-width:320px"><tr><th>x</th>' + xs.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr><tr><th>y</th>' + xs.map(function (x) { return '<td>' + (a * x + b) + '</td>'; }).join('') + '</tr></table>Skriv en formel för $y$.', a: lin(a, b), typ: 'uttr', l: 'y ändras med ' + a + ' per steg och är ' + b + ' när x = 0: $y = ' + lin(a, b) + '$', t: 'Hur mycket ändras y när x ökar med 1? Vad är y när x = 0?' }; },
    function () { var a = R(2, 6), b = RN(-9, 9), x = R(-4, 8); var y = a * x + b; return { q: '$f(x) = ' + lin(a, b) + '$. För vilket värde på $x$ är $f(x) = ' + y + '$?', a: x, fore: '$x = $', l: '$' + lin(a, b) + ' = ' + y + '$ ger $x = ' + x + '$' }; },
    function () { var x = R(-4, 4); return { q: '$f(x) = x^2 + 2x$. Beräkna $f(' + x + ')$.', a: x * x + 2 * x, l: '$' + pn(x) + '^2 + 2\\cdot ' + pn(x) + ' = ' + x * x + ' + ' + pn(2 * x) + ' = ' + (x * x + 2 * x) + '$' }; }],
    [function () { var t = P([['$(1, 2), (2, 4), (3, 6), (4, 8)$', 'Ja'], ['$(1, 3), (2, 5), (1, 7), (4, 9)$', 'Nej'], ['$(-1, 1), (0, 0), (1, 1), (2, 4)$', 'Ja'], ['$(2, 1), (2, 2), (3, 3), (4, 4)$', 'Nej'], ['$(0, 5), (1, 5), (2, 5), (3, 5)$', 'Ja']]); return { q: 'Beskriver punkterna ' + t[0] + ' en funktion?', alt: ['Ja', 'Nej'], blanda: false, a: t[1], l: t[1] === 'Ja' ? 'Varje x-värde förekommer bara en gång.' : 'Samma x-värde ger två olika y-värden – det är ingen funktion.', t: 'Finns det något x-värde som har två olika y-värden?' }; },
    function () { var a = R(1, 3), x = R(-3, 4), b = R(-5, 5); return { q: '$f(x) = ' + (a === 1 ? '' : a) + 'x^2 ' + (b >= 0 ? '+ ' + b : '- ' + (-b)) + 'x$. Beräkna $f(' + x + ')$.', a: a * x * x + b * x, l: '$' + (a === 1 ? '' : a + '\\cdot ') + pn(x) + '^2 ' + (b >= 0 ? '+ ' : '- ') + Math.abs(b) + '\\cdot ' + pn(x) + ' = ' + (a * x * x + b * x) + '$' }; },
    function () { var g = R(20, 60), k = R(2, 6) * 5, n = R(3, 12); return { q: 'Kostnaden för att hyra en kanot är $K(t) = ' + g + ' + ' + k + 't$ kr, där $t$ är antal timmar. Vad betyder $K(' + n + ') = ' + (g + k * n) + '$?', alt: ['Att hyra kanoten i ' + n + ' timmar kostar ' + (g + k * n) + ' kr.', 'Att hyra kanoten i ' + (g + k * n) + ' timmar kostar ' + n + ' kr.', 'Kanoten kostar ' + n + ' kr per timme.', 'Grundavgiften är ' + (g + k * n) + ' kr.'], a: 'Att hyra kanoten i ' + n + ' timmar kostar ' + (g + k * n) + ' kr.', l: '$K(' + n + ')$ är kostnaden när $t = ' + n + '$ timmar.' }; }]
  ],
  f: ['En funktion ger exakt ett $y$ för varje $x$', '$f(4)$ = funktionens värde när $x = 4$', 'Beskriv med ord, formel, tabell eller graf'],
  o: { 'funktion': 'Samband där varje x-värde ger exakt ett y-värde.', 'f(x)': 'Funktionsvärdet för x.', 'graf': 'Bild av en funktion i ett koordinatsystem.', 'värdetabell': 'Tabell med x-värden och motsvarande funktionsvärden.' }
});

L({
  id: '4.6', t: 'Linjära funktioner – y = kx + m', ak: 9, lgr: ['F3'],
  ing: 'Linjära funktioner har räta linjer som grafer. Med k och m kan du läsa av hur linjen lutar och var den börjar.',
  g: `<p>En <b>linjär funktion</b> kan skrivas</p>
<p>$$y = kx + m$$</p>
<ul><li>$k$ är <b>riktningskoefficienten</b> – hur mycket $y$ ändras när $x$ ökar med 1. Positivt $k$: linjen lutar uppåt. Negativt $k$: nedåt.</li>
<li>$m$ är där linjen skär <b>y-axeln</b> (värdet när $x = 0$).</li></ul>
<h3>Bestämma k från två punkter</h3>
<p>$$k = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}$$</p>
<p>Genom $(1, 3)$ och $(4, 9)$: $k = \\frac{9 - 3}{4 - 1} = 2$. Sätt in en punkt: $3 = 2\\cdot 1 + m$, så $m = 1$ och $y = 2x + 1$.</p>
<h3>Parallella linjer</h3>
<p>Linjer med samma $k$ är parallella.</p>
<h3>Nollställe</h3>
<p>Där linjen skär x-axeln är $y = 0$. För $y = 2x - 6$: $2x - 6 = 0$ ger $x = 3$.</p>`,
  ex: [
    { q: 'Ange $k$ och $m$ för $y = -3x + 5$.', l: '$k = -3$ och $m = 5$. Linjen lutar nedåt och skär y-axeln i 5.' },
    { q: 'Bestäm ekvationen för linjen genom $(0, -2)$ och $(3, 4)$.', l: '$k = \\frac{4 - (-2)}{3 - 0} = 2$ och $m = -2$: $y = 2x - 2$.' },
    { q: 'Ett abonnemang kostar 99 kr/mån plus 0,50 kr per sms. Skriv en funktion för kostnaden.', l: '$y = 0{,}5x + 99$, där $x$ är antal sms.' }
  ],
  u: {
    txt: 'Ändra $k$ och $m$. Den orange trappan visar lutningen: 1 steg åt höger ger $k$ steg upp (eller ned).',
    r: [{ id: 'k', namn: 'k', min: -4, max: 4, steg: 0.5, v: 2 }, { id: 'm', namn: 'm', min: -6, max: 6, v: 1 }], h: 340,
    rita: function (c, s, h) {
      h.vy(-8, 8, -8, 8); h.rut(1, 1);
      h.fn(function (x) { return s.k * x + s.m; }, F.bl, 3);
      h.lin(0, s.m, 1, s.m, F.or, 3); h.lin(1, s.m, 1, s.m + s.k, F.or, 3);
      h.T('1', h.X(0.5), h.Y(s.m) + (s.k >= 0 ? 16 : -6), { a: 'center', c: F.or, f: 'bold 13px system-ui' });
      h.T('k = ' + fmt(s.k), h.X(1) + 6, h.Y(s.m + s.k / 2), { c: F.or, f: 'bold 13px system-ui' });
      h.pk(0, s.m, F.rd, 'm = ' + s.m);
      if (s.k !== 0) { var x0 = -s.m / s.k; if (Math.abs(x0) < 8) h.pk(x0, 0, F.gr); }
    },
    text: function (s) { return '$y = ' + lin(s.k, s.m).replace(/\./g, '{,}') + '$' + (s.k !== 0 ? ' &nbsp; Nollställe: $x = ' + fm(-s.m / s.k, 3) + '$' : ' &nbsp; (vågrät linje)'); }
  },
  ov: [
    [function () { var k = RN(-6, 6), m = RN(-9, 9); return { q: 'Ange $k$ och $m$ för linjen $y = ' + lin(k, m) + '$.', a: [k, m], f: ['k', 'm'], l: '$k = ' + k + '$ och $m = ' + m + '$' }; },
    function () { var k = RN(-5, 5), m = R(-9, 9), x = R(-5, 6); return { q: 'Linjen $y = ' + lin(k, m) + '$. Vad är $y$ när $x = ' + x + '$?', a: k * x + m, l: '$y = ' + k + '\\cdot ' + pn(x) + (m >= 0 ? ' + ' + m : ' - ' + (-m)) + ' = ' + (k * x + m) + '$' }; },
    function () { var k = RN(-4, 4); return { q: 'Lutar linjen $y = ' + lin(k, R(-5, 5)) + '$ uppåt eller nedåt (från vänster till höger)?', alt: ['uppåt', 'nedåt'], blanda: false, a: k > 0 ? 'uppåt' : 'nedåt', l: '$k = ' + k + '$ är ' + (k > 0 ? 'positivt – uppåt.' : 'negativt – nedåt.') }; }],
    [function () { var x1 = R(-5, 3), x2 = x1 + R(1, 5), k = RN(-4, 4), m = R(-5, 5); return { q: 'Bestäm riktningskoefficienten $k$ för linjen genom $(' + x1 + ', ' + (k * x1 + m) + ')$ och $(' + x2 + ', ' + (k * x2 + m) + ')$.', a: k, l: '$k = \\frac{' + (k * x2 + m) + ' - ' + pn(k * x1 + m) + '}{' + x2 + ' - ' + pn(x1) + '} = \\frac{' + k * (x2 - x1) + '}{' + (x2 - x1) + '} = ' + k + '$', t: '$k = \\frac{y_2 - y_1}{x_2 - x_1}$' }; },
    function () { var k = RN(-4, 4), m = RN(-6, 6), x1 = R(-3, 0), x2 = R(1, 4); return { q: 'Bestäm ekvationen för linjen genom $(' + x1 + ', ' + (k * x1 + m) + ')$ och $(' + x2 + ', ' + (k * x2 + m) + ')$. Skriv på formen $kx + m$.', a: lin(k, m), typ: 'uttr', fore: '$y = $', l: '$k = ' + k + '$. Sätt in en punkt för att få $m = ' + m + '$: $y = ' + lin(k, m) + '$' }; }],
    [function () { var k = RN(-5, 5), x0 = R(-6, 6); var m = -k * x0; return { q: 'Var skär linjen $y = ' + lin(k, m) + '$ x-axeln? Ange x-värdet.', a: x0, fore: '$x = $', l: '$' + lin(k, m) + ' = 0$ ger $x = ' + x0 + '$', t: 'På x-axeln är y = 0.' }; },
    function () { var k = RN(-4, 4), m = R(-5, 5), px = R(-4, 4), py = R(-6, 6); return { q: 'Bestäm ekvationen för den linje som är parallell med $y = ' + lin(k, m) + '$ och går genom punkten $(' + px + ', ' + py + ')$. Skriv på formen $kx + m$.', a: lin(k, py - k * px), typ: 'uttr', fore: '$y = $', l: 'Samma $k = ' + k + '$. $' + py + ' = ' + k + '\\cdot ' + pn(px) + ' + m$ ger $m = ' + (py - k * px) + '$: $y = ' + lin(k, py - k * px) + '$' }; },
    function () { var g = R(5, 20) * 10, k = P([0.5, 1, 1.5, 2, 2.5]), n = R(10, 80); return { q: 'Ett abonnemang kostar ' + g + ' kr per månad plus ' + fmt(k) + ' kr per minut. Hur många minuter har man ringt om räkningen blev ' + fmt(g + k * n) + ' kr?', a: n, enh: 'min', l: '$' + fm(k) + 'x + ' + g + ' = ' + fm(g + k * n) + '$ ger $x = ' + n + '$' }; }]
  ],
  f: ['$y = kx + m$', '$k = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}$', '$m$ = skärning med y-axeln', 'Parallella linjer har samma $k$'],
  o: { 'linjär funktion': 'Funktion vars graf är en rät linje: y = kx + m.', 'riktningskoefficient': 'Talet k som anger linjens lutning.', 'nollställe': 'x-värde där funktionen är 0; där grafen skär x-axeln.', 'Δ (delta)': 'Betyder förändring, t.ex. Δy = förändringen i y.' }
});

L({
  id: '4.7', t: 'Icke-linjära funktioner', ak: 9, lgr: ['F3'],
  ing: 'Inte allt växer i rak linje. Här möter du andragradsfunktioner (paraboler) och exponentialfunktioner (snabb tillväxt).',
  g: `<h3>Andragradsfunktioner</h3>
<p>$y = x^2$ har en graf som kallas <b>parabel</b>. Den har en lägsta punkt, <b>minimipunkten</b>, och är symmetrisk kring en lodrät linje.</p>
<p>$y = x^2 + c$ är samma parabel flyttad $c$ steg upp. $y = ax^2$ med $a < 0$ ger en parabel som öppnar sig nedåt.</p>
<h3>Exponentialfunktioner</h3>
<p>När något förändras med <b>samma procent</b> varje gång blir det en exponentialfunktion:</p>
<p>$$y = C\\cdot a^x$$</p>
<p>$C$ är startvärdet och $a$ förändringsfaktorn. En stad med 20 000 invånare som växer med 3 % per år har efter $x$ år $y = 20\\,000\\cdot 1{,}03^x$ invånare.</p>
<h3>Linjärt eller exponentiellt?</h3>
<ul><li><b>Linjärt</b>: ökar med lika <i>mycket</i> varje steg (+5, +5, +5 …).</li>
<li><b>Exponentiellt</b>: ökar med lika <i>många procent</i> varje steg (·2, ·2, ·2 …).</li></ul>
<div class="tips">Exponentiell tillväxt börjar långsamt men blir till slut enormt snabb. Därför är t.ex. smittspridning och ränta på ränta så kraftfulla.</div>`,
  ex: [
    { q: 'Beräkna $y = x^2 - 4$ för $x = -3$, $0$ och $3$.', l: '$5$, $-4$ och $5$. Minimipunkten är $(0, -4)$.' },
    { q: 'En bakteriekultur fördubblas varje timme. Från början finns 100 bakterier. Hur många finns efter 6 timmar?', l: '$100\\cdot 2^6 = 6\\,400$' }
  ],
  u: {
    txt: 'Jämför linjär (grå), andragrads (lila) och exponentiell (blå) tillväxt.',
    r: [{ id: 'a', namn: 'Förändringsfaktor a i y = 2·aˣ', min: 1.1, max: 2.5, steg: 0.1, v: 1.5 }, { id: 'c', namn: 'Konstant c i y = x² + c', min: -5, max: 5, v: 0 }], h: 330,
    rita: function (c, s, h) {
      h.vy(-5, 9, -6, 30); h.rut(1, 5);
      h.fn(function (x) { return 3 * x + 2; }, '#94a3b8', 2.5);
      h.fn(function (x) { return x * x + s.c; }, F.li, 3);
      h.fn(function (x) { return 2 * Math.pow(s.a, x); }, F.bl, 3);
      h.pk(0, s.c, F.li);
    },
    text: function (s) { return '<span style="color:#64748b">Linjär: $y = 3x + 2$</span> &nbsp; <span style="color:#7c3aed">Parabel: $y = x^2 ' + (s.c >= 0 ? '+ ' + s.c : '- ' + (-s.c)) + '$ (minimipunkt $(0, ' + s.c + ')$)</span> &nbsp; <span style="color:#2563eb">Exponentiell: $y = 2\\cdot ' + fm(s.a) + '^x$</span>'; }
  },
  ov: [
    [function () { var x = R(-5, 5), c = R(-6, 6); return { q: 'Beräkna $y = x^2 ' + (c >= 0 ? '+ ' + c : '- ' + (-c)) + '$ när $x = ' + x + '$.', a: x * x + c, l: '$' + pn(x) + '^2 ' + (c >= 0 ? '+ ' + c : '- ' + (-c)) + ' = ' + (x * x + c) + '$' }; },
    function () { var C = P([10, 50, 100, 200]), n = R(2, 6); return { q: 'En population fördubblas varje år och är från början ' + C + '. Hur stor är den efter ' + n + ' år?', a: C * Math.pow(2, n), l: '$' + C + '\\cdot 2^{' + n + '} = ' + fm(C * Math.pow(2, n)) + '$' }; }],
    [function () { var lin1 = Math.random() < 0.5, s = R(2, 10), d = R(2, 9), f = P([2, 3]); var t = lin1 ? [s, s + d, s + 2 * d, s + 3 * d] : [s, s * f, s * f * f, s * f * f * f]; return { q: 'Talföljden ' + t.join(', ') + ', … – växer den linjärt eller exponentiellt?', alt: ['linjärt', 'exponentiellt'], blanda: false, a: lin1 ? 'linjärt' : 'exponentiellt', l: lin1 ? 'Den ökar med ' + d + ' varje steg – linjärt.' : 'Den multipliceras med ' + f + ' varje steg – exponentiellt.' }; },
    function () { var C = R(5, 50) * 1000, p = R(2, 8), n = R(2, 5); var v = C * Math.pow(1 + p / 100, n); return { q: 'En stad har ' + fmt(C) + ' invånare och växer med ' + p + ' % per år. Hur många invånare har den efter ' + n + ' år? Avrunda till heltal.', a: Math.round(v), tol: 1.01, l: '$' + fm(C) + '\\cdot ' + fm(1 + p / 100) + '^{' + n + '} \\approx ' + fm(Math.round(v)) + '$' }; },
    function () { var c = RN(-9, 9); return { q: 'Vilka koordinater har minimipunkten för $y = x^2 ' + (c >= 0 ? '+ ' + c : '- ' + (-c)) + '$?', a: [0, c], f: ['x', 'y'], l: 'Minsta värdet fås när $x = 0$: $(0, ' + c + ')$' }; }],
    [function () { var g = P([500, 1000, 2000, 5000]); var n = Math.ceil(Math.log(g) / Math.log(2)); return { q: 'Ett vattenliljeblad fördubblar sin area varje dag. Den första dagen är arean 1 dm². Efter hur många dagar är arean för första gången större än ' + g + ' dm²? (Dag 0 = 1 dm²)', a: n, enh: 'dagar', l: '$2^{' + (n - 1) + '} = ' + Math.pow(2, n - 1) + '$ och $2^{' + n + '} = ' + Math.pow(2, n) + '$. Svar: efter ' + n + ' dagar.', t: 'Räkna 2, 4, 8, 16, … tills du passerar ' + g + '.' }; },
    function () { var a = R(1, 6); return { q: 'Var skär parabeln $y = x^2 - ' + a * a + '$ x-axeln? Ange det positiva x-värdet.', a: a, fore: '$x = $', l: '$x^2 - ' + a * a + ' = 0$ ger $x^2 = ' + a * a + '$, $x = \\pm ' + a + '$' }; },
    function () { var C = P([10000, 20000, 50000]), p = P([10, 15, 20]), n = R(2, 5); var v = C * Math.pow(1 - p / 100, n); return { q: 'En bil kostar ' + fmt(C) + ' kr och minskar i värde med ' + p + ' % per år. Vad är den värd efter ' + n + ' år? Avrunda till heltal.', a: Math.round(v), tol: 1.01, enh: 'kr', l: '$' + fm(C) + '\\cdot ' + fm(1 - p / 100) + '^{' + n + '} \\approx ' + fm(Math.round(v)) + '$ kr' }; }]
  ],
  f: ['Andragradsfunktion: $y = ax^2 + c$, grafen är en parabel', 'Exponentialfunktion: $y = C\\cdot a^x$', 'Linjärt: lika mycket per steg. Exponentiellt: lika många procent per steg'],
  o: { 'parabel': 'Grafen till en andragradsfunktion.', 'minimipunkt': 'Den lägsta punkten på en graf.', 'exponentialfunktion': 'Funktion av typen y = C·aˣ.', 'exponentiell tillväxt': 'Tillväxt med samma procent per tidsenhet.' }
});

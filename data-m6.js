/* Modul 6 – Problemlösning och modellering */
L({
  id: '6.1', t: 'Strategier för problemlösning', ak: 7, lgr: ['P1'],
  ing: 'Ett problem är en uppgift där du inte direkt vet hur du ska göra. Med rätt strategier kan du ta dig an nästan vad som helst.',
  g: `<p>Matematikern George Pólya beskrev problemlösning i fyra steg:</p>
<ol><li><b>Förstå problemet.</b> Vad vet du? Vad ska du ta reda på? Rita gärna.</li>
<li><b>Gör upp en plan.</b> Välj en strategi.</li>
<li><b>Genomför planen.</b> Räkna noggrant.</li>
<li><b>Se tillbaka.</b> Är svaret rimligt? Svarar det på frågan? Finns det ett smartare sätt?</li></ol>
<h3>Användbara strategier</h3>
<ul><li><b>Rita en bild</b> eller ett diagram.</li>
<li><b>Gissa och pröva</b> – och förbättra gissningen systematiskt.</li>
<li><b>Gör en tabell</b> och leta efter <b>mönster</b>.</li>
<li><b>Arbeta baklänges</b> från slutet.</li>
<li><b>Förenkla</b> – lös ett mindre problem först.</li>
<li><b>Ställ upp en ekvation.</b></li></ul>
<p><b>Exempel (gissa och pröva):</b> På en bondgård finns höns och kaniner. Tillsammans har de 10 huvuden och 28 ben. Om alla 10 vore höns: 20 ben. Varje kanin i stället för en höna ger 2 ben till. Vi behöver 8 ben till → 4 kaniner och 6 höns.</p>`,
  ex: [
    { q: 'Jag tänker på ett tal. Jag dubblar det, drar bort 5 och delar med 3. Då får jag 7. Vilket tal tänkte jag på?', l: 'Arbeta baklänges: $7\\cdot 3 = 21$, $21 + 5 = 26$, $26/2 = 13$.' },
    { q: 'Vad är summan av de 20 första udda talen?', l: 'Mönster: $1 = 1$, $1 + 3 = 4$, $1 + 3 + 5 = 9$ … Summan av de $n$ första udda talen är $n^2$. Svar: $20^2 = 400$.' }
  ],
  u: {
    txt: 'Höns och kaniner: gissa hur många kaniner det är. Antalet ben räknas ut direkt – förbättra gissningen tills det stämmer!',
    init: function (s) { s.H = 12; s.B = 34; },
    r: [{ id: 'k', namn: 'Din gissning: antal kaniner', min: 0, max: 12, v: 3 }],
    k: [{ t: 'Nytt problem ↻', f: function (s) { s.H = R(8, 16); s.B = 2 * s.H + 2 * R(1, s.H - 1); s.k = 0; } }], h: 150,
    rita: function (c, s, h) {
      for (var i = 0; i < s.H; i++) { var x = 30 + i * 38, kanin = i < s.k; h.cir(x + 14, 60, 14, kanin ? '#d6d3d1' : '#fde68a', '#78716c'); h.T(kanin ? '🐇' : '🐔', x + 14, 66, { a: 'center', f: '16px system-ui' }); h.T(kanin ? '4' : '2', x + 14, 100, { a: 'center', f: '12px system-ui', c: '#64748b' }); }
    },
    text: function (s) { var k = Math.min(s.k, s.H), ben = 4 * k + 2 * (s.H - k); return 'Problem: <b>' + s.H + ' huvuden och ' + s.B + ' ben.</b><br>Din gissning: ' + k + ' kaniner och ' + (s.H - k) + ' höns ger $4\\cdot ' + k + ' + 2\\cdot ' + (s.H - k) + ' = ' + ben + '$ ben. ' + (ben === s.B ? '<b style="color:#16a34a">Rätt! 🎉</b>' : ben < s.B ? 'För få ben – fler kaniner!' : 'För många ben – färre kaniner!'); }
  },
  ov: [
    [function () { var H = R(6, 15), k = R(1, H - 1); var B = 4 * k + 2 * (H - k); return { q: 'På en bondgård finns höns och kaniner. De har sammanlagt ' + H + ' huvuden och ' + B + ' ben. Hur många kaniner finns det?', a: k, l: 'Om alla vore höns: $' + 2 * H + '$ ben. Det saknas $' + (B - 2 * H) + '$ ben och varje kanin ger 2 extra: $' + (B - 2 * H) + '/2 = ' + k + '$ kaniner.', t: 'Gissa och pröva – eller tänk att alla är höns först.' }; },
    function () { var x = R(3, 20), a = R(2, 5), b = R(1, 9); var y = a * x + b; return { q: 'Jag tänker på ett tal. Jag multiplicerar det med ' + a + ' och lägger till ' + b + '. Då får jag ' + y + '. Vilket tal tänker jag på?', a: x, l: 'Arbeta baklänges: $' + y + ' - ' + b + ' = ' + (y - b) + '$ och $' + (y - b) + '/' + a + ' = ' + x + '$.', t: 'Gör räkneoperationerna baklänges och i omvänd ordning.' }; }],
    [function () { var n = R(5, 30); return { q: 'Vad är summan av de ' + n + ' första udda talen ($1 + 3 + 5 + \\ldots$)?', a: n * n, l: 'Mönstret: 1, 4, 9, 16, … – summan av de n första udda talen är $n^2 = ' + n * n + '$.', t: 'Räkna ut summan för 1, 2, 3 och 4 udda tal. Ser du ett mönster?' }; },
    function () { var start = R(20, 80), a = R(2, 9), b = R(2, 4), c = R(3, 12); var slut = (start - a) * b + c; return { q: 'Sara hade några kronor. Hon köpte en glass för ' + a + ' kr. Sedan fick hon ' + b + ' gånger så mycket pengar som hon hade kvar av mormor. Till sist hittade hon ' + c + ' kr. Nu har hon ' + slut + ' kr. Hur mycket hade hon från början?', a: start, enh: 'kr', l: 'Baklänges: $' + slut + ' - ' + c + ' = ' + (slut - c) + '$, $' + (slut - c) + '/' + b + ' = ' + (start - a) + '$, $' + (start - a) + ' + ' + a + ' = ' + start + '$ kr.' }; }],
    [function () { var n = R(3, 6); var s = 0; for (var i = 1; i <= n; i++) s += i * i; return { q: 'Hur många kvadrater (av alla storlekar) finns det i ett rutnät med ' + n + ' × ' + n + ' rutor?', a: s, l: 'Storlek 1×1: $' + n * n + '$, 2×2: $' + (n - 1) * (n - 1) + '$, … , ' + n + '×' + n + ': 1. Summa: $' + Array.from({ length: n }, function (_, i) { return (n - i) * (n - i); }).join(' + ') + ' = ' + s + '$', t: 'Förenkla: börja med ett 2×2-rutnät och räkna kvadrater av varje storlek.' }; },
    function () { var b = R(5, 30) * 2, c = R(2, 6) * 5; var tot = 2 * b + b + b + c; return { q: 'Tre kompisar delar på ' + tot + ' kr. Alva får dubbelt så mycket som Bo, och Cleo får ' + c + ' kr mer än Bo. Hur mycket får Alva?', a: 2 * b, enh: 'kr', l: 'Bo får $x$, Alva $2x$ och Cleo $x + ' + c + '$: $4x + ' + c + ' = ' + tot + '$ ger $x = ' + b + '$. Alva får ' + 2 * b + ' kr.', t: 'Låt Bos del vara x och uttryck de andras delar med x.' }; }]
  ],
  f: ['Pólyas fyra steg: förstå – planera – genomför – se tillbaka', 'Strategier: rita, gissa och pröva, tabell och mönster, baklänges, förenkla, ekvation'],
  o: { 'problem': 'En uppgift där lösningsmetoden inte är given på förhand.', 'strategi': 'Ett tillvägagångssätt för att lösa ett problem.', 'gissa och pröva': 'Att pröva ett svar och systematiskt förbättra det.', 'arbeta baklänges': 'Att börja från slutet och göra operationerna i omvänd ordning.' }
});

L({
  id: '6.2', t: 'Matematisk modellering', ak: 9, lgr: ['P2', 'F3'],
  ing: 'En matematisk modell är en förenklad beskrivning av verkligheten. Med en bra modell kan du fatta smartare beslut.',
  g: `<p><b>Modelleringscykeln</b>:</p>
<ol><li><b>Verklig situation</b> – vilken fråga vill vi besvara?</li>
<li><b>Förenkla</b> – vilka antaganden gör vi? Vad bortser vi från?</li>
<li><b>Matematisk modell</b> – en formel, ekvation, tabell eller graf.</li>
<li><b>Lös</b> problemet i modellen.</li>
<li><b>Tolka</b> svaret i den verkliga situationen.</li>
<li><b>Värdera</b> – är svaret rimligt? Behöver modellen förbättras?</li></ol>
<h3>Exempel: Vilket abonnemang?</h3>
<p>Abonnemang A: 0 kr/mån + 1,50 kr per minut. Abonnemang B: 120 kr/mån + 0,30 kr per minut. Modell: $A = 1{,}5x$ och $B = 120 + 0{,}3x$. Lika dyrt när $1{,}5x = 120 + 0{,}3x$, alltså $x = 100$ minuter. Ringer man mer än 100 minuter är B billigare.</p>
<p><b>Värdera:</b> Modellen bortser från sms, surf och bindningstid. Är det rimligt?</p>
<h3>Exempel: Måla ett rum</h3>
<p>Väggarna är 2,5 m höga och rummet är 4 × 5 m. Väggyta: $2\\cdot(4 + 5)\\cdot 2{,}5 = 45$ m². Dra bort fönster och dörr, t.ex. 4 m²: 41 m². Om 1 liter färg räcker till 8 m² och man målar två gånger: $\\frac{2\\cdot 41}{8} \\approx 10{,}3$ liter → köp 11 liter (eller färgburkar som räcker).</p>`,
  ex: [
    { q: 'Ett gym kostar 300 kr/mån. Ett annat kostar 80 kr per besök. Vid hur många besök i månaden lönar sig månadskortet?', l: '$80x > 300$ ger $x > 3{,}75$. Från 4 besök per månad lönar sig månadskortet.' },
    { q: 'Vilka antaganden görs om man räknar att en resa på 300 km tar 3 h i 100 km/h?', l: 'Att man håller exakt 100 km/h hela tiden – inga pauser, köer eller sänkta hastigheter.' }
  ],
  u: {
    txt: 'Två kostnadsmodeller: $A = a_1 + k_1x$ och $B = a_2 + k_2x$. Var korsar de varandra? Där är de lika dyra.',
    r: [{ id: 'a1', namn: 'A: fast avgift (kr)', min: 0, max: 300, steg: 10, v: 0 }, { id: 'k1', namn: 'A: kr per enhet', min: 0.1, max: 3, steg: 0.1, v: 1.5 }, { id: 'a2', namn: 'B: fast avgift (kr)', min: 0, max: 300, steg: 10, v: 120 }, { id: 'k2', namn: 'B: kr per enhet', min: 0.1, max: 3, steg: 0.1, v: 0.3 }], h: 320,
    rita: function (c, s, h) {
      h.vy(-10, 250, -30, 450); h.rut(25, 50);
      h.fn(function (x) { return s.a1 + s.k1 * x; }, F.bl, 3, 0); h.fn(function (x) { return s.a2 + s.k2 * x; }, F.or, 3, 0);
      if (Math.abs(s.k1 - s.k2) > 1e-9) { var x = (s.a2 - s.a1) / (s.k1 - s.k2); if (x > 0 && x < 250) h.pk(x, s.a1 + s.k1 * x, F.rd, 'x ≈ ' + fmt(x, 1)); }
      h.T('A', h.X(240), h.Y(s.a1 + s.k1 * 240) - 6, { c: F.bl, f: 'bold 15px system-ui' }); h.T('B', h.X(240), h.Y(s.a2 + s.k2 * 240) - 6, { c: F.or, f: 'bold 15px system-ui' });
    },
    text: function (s) { if (Math.abs(s.k1 - s.k2) < 1e-9) return 'Samma rörliga kostnad – den med lägst fast avgift är alltid billigast.'; var x = (s.a2 - s.a1) / (s.k1 - s.k2); if (x <= 0) return 'Linjerna korsas inte för positiva x – ett av alternativen är alltid billigast.'; return 'Lika dyrt vid $x \\approx ' + fm(x, 1) + '$ enheter (kostnad $\\approx ' + fm(s.a1 + s.k1 * x, 0) + '$ kr). ' + (s.k1 > s.k2 ? 'A' : 'B') + ' är billigast för mindre användning.'; }
  },
  ov: [
    [function () { var g = R(5, 20) * 10, k = P([0.5, 1, 1.5, 2]), n = R(20, 200); return { q: 'Ett abonnemang kostar ' + g + ' kr/mån plus ' + fmt(k) + ' kr per minut. Vad kostar en månad med ' + n + ' minuters samtal?', a: g + k * n, enh: 'kr', l: '$' + g + ' + ' + fm(k) + '\\cdot ' + n + ' = ' + fm(g + k * n) + '$ kr' }; },
    function () { var t = P([['Hur lång tid tar en bilresa på 240 km?', 'att bilen håller samma hastighet hela vägen'], ['Hur mycket kostar maten för en klassresa?', 'att alla elever äter lika mycket'], ['Hur många människor får plats på en fotbollsplan?', 'att varje person tar lika stor plats']]); var alla = ['att bilen håller samma hastighet hela vägen', 'att alla elever äter lika mycket', 'att varje person tar lika stor plats']; return { q: 'Vilket antagande är rimligt att göra i modellen för frågan: <i>' + t[0] + '</i>', alt: alla, blanda: false, a: t[1], l: 'En modell förenklar verkligheten: ' + t[1] + '.' }; }],
    [function () { var a = R(1, 3) * 50, k1 = R(15, 25), k2 = R(k1 + 10, k1 + 40); var x = a / (k2 - k1); return { q: 'Ett gym kostar ' + a + ' kr i månaden plus ' + k1 + ' kr per besök. Ett annat gym har ingen månadsavgift men kostar ' + k2 + ' kr per besök. Vid hur många besök i månaden kostar de lika mycket? Avrunda till en decimal.', a: rund(x, 1), tol: 0.051, enh: 'besök', l: '$' + a + ' + ' + k1 + 'x = ' + k2 + 'x$ ger $x = \\frac{' + a + '}{' + (k2 - k1) + '} \\approx ' + fm(rund(x, 1)) + '$' }; },
    function () { var l = R(3, 6), b = R(3, 5), hh = 2.5, oppn = R(3, 6); var yta = 2 * (l + b) * hh - oppn; return { q: 'Ett rum är ' + l + ' m långt, ' + b + ' m brett och 2,5 m högt. Fönster och dörr upptar ' + oppn + ' m². Hur många m² vägg ska målas?', a: yta, enh: 'm²', l: '$2\\cdot(' + l + ' + ' + b + ')\\cdot 2{,}5 - ' + oppn + ' = ' + fm(yta) + '$ m²' }; }],
    [function () { var l = R(3, 6), b = R(3, 5), oppn = R(3, 6), tack = P([6, 8, 10]); var yta = 2 * (l + b) * 2.5 - oppn, liter = 2 * yta / tack; return { q: 'Väggarna i ett rum (' + l + ' × ' + b + ' m, höjd 2,5 m) ska målas två gånger. Fönster och dörr är ' + oppn + ' m². En liter färg räcker till ' + tack + ' m². Hur många hela liter färg måste man minst köpa?', a: Math.ceil(liter - 1e-9), enh: 'liter', l: 'Väggyta: $' + fm(yta) + '$ m². Två lager: $' + fm(2 * yta) + '$ m². $' + fm(2 * yta) + '/' + tack + ' \\approx ' + fm(liter, 2) + '$ liter → ' + Math.ceil(liter - 1e-9) + ' liter.', t: 'Avrunda alltid uppåt när det gäller hur mycket man måste köpa.' }; },
    function () { var n = R(20, 30), plats = P([4, 5, 7, 8, 9]), bilar = Math.ceil(n / plats); return { q: n + ' elever och 2 lärare ska åka bil till ett läger. Varje bil har plats för ' + plats + ' personer inklusive föraren. Hur många bilar behövs?', a: Math.ceil((n + 2) / plats), enh: 'bilar', l: '$' + (n + 2) + '/' + plats + ' \\approx ' + fm((n + 2) / plats, 2) + '$ → ' + Math.ceil((n + 2) / plats) + ' bilar (avrunda uppåt).' }; }]
  ],
  f: ['Modelleringscykeln: verklighet → förenkla → modell → lös → tolka → värdera', 'Avrunda uppåt när det gäller hur mycket man behöver köpa'],
  o: { 'matematisk modell': 'En förenklad matematisk beskrivning av en verklig situation.', 'antagande': 'Något man förutsätter för att kunna göra en modell.', 'modellering': 'Att skapa, använda och värdera matematiska modeller.' }
});

L({
  id: '6.3', t: 'Fermiproblem – smarta uppskattningar', ak: 8, lgr: ['P1', 'P2', 'T4'],
  ing: 'Hur många pianostämmare finns i Stockholm? Fermiproblem lär dig att uppskatta svar på frågor som verkar omöjliga.',
  g: `<p>Fysikern Enrico Fermi var känd för att kunna göra snabba, rimliga uppskattningar. Ett <b>Fermiproblem</b> löser man genom att:</p>
<ol><li><b>Dela upp</b> frågan i mindre delar som är lättare att uppskatta.</li>
<li>Göra <b>rimliga antaganden</b> och skriva ner dem.</li>
<li><b>Räkna</b> med enkla, avrundade tal.</li>
<li>Bedöma <b>storleksordningen</b> – är svaret ungefär 100, 10 000 eller 1 000 000?</li></ol>
<h3>Exempel: Hur många gånger slår ett hjärta under ett liv?</h3>
<ul><li>Ungefär 70 slag per minut.</li><li>Per dygn: $70\\cdot 60\\cdot 24 \\approx 100\\,000$.</li><li>Per år: $100\\,000\\cdot 365 \\approx 3{,}7\\cdot 10^7$.</li><li>Under 80 år: $\\approx 3\\cdot 10^9$ – omkring tre miljarder slag.</li></ul>
<div class="tips">Målet är inte ett exakt svar utan rätt <b>storleksordning</b>. Om två personer kommer fram till 2 miljarder och 4 miljarder har båda gjort ett bra jobb!</div>`,
  ex: [
    { q: 'Ungefär hur många sekunder har du levt om du är 14 år?', l: '$14\\cdot 365\\cdot 24\\cdot 3600 \\approx 4{,}4\\cdot 10^8$ sekunder – nästan en halv miljard.' },
    { q: 'Hur många liter vatten använder en familj på fyra personer till duschar på ett år, om var och en duschar 7 minuter om dagen och duschen ger 10 liter per minut?', l: '$4\\cdot 7\\cdot 10\\cdot 365 = 102\\,200$ liter, ungefär 100 000 liter.' }
  ],
  u: {
    txt: 'Hur mycket vatten går åt till duschar i hela Sverige på ett år? Ändra antagandena och se hur svaret påverkas.',
    r: [{ id: 'inv', namn: 'Invånare (miljoner)', min: 8, max: 12, steg: 0.5, v: 10.5 }, { id: 'ggr', namn: 'Duschar per vecka', min: 1, max: 14, v: 6 }, { id: 'min', namn: 'Minuter per dusch', min: 2, max: 20, v: 7 }, { id: 'lpm', namn: 'Liter per minut', min: 6, max: 15, v: 10 }],
    text: function (s) { var v = s.inv * 1e6 * s.ggr * 52 * s.min * s.lpm, e = Math.floor(Math.log10(v)); return '$' + fm(s.inv) + '\\cdot 10^6 \\cdot ' + s.ggr + '\\cdot 52 \\cdot ' + s.min + '\\cdot ' + s.lpm + ' \\approx ' + fm(v / Math.pow(10, e), 1) + '\\cdot 10^{' + e + '}$ liter per år.<br>Det är ungefär <b>' + fmt(v / 1e9, 1) + ' miljarder liter</b> – eller ' + fmt(v / 1000 / 1e6, 2) + ' miljoner m³.'; }
  },
  ov: [
    [function () { var a = R(12, 16); var v = a * 365 * 24; return { q: 'Ungefär hur många timmar har en ' + a + '-åring levt? (Räkna med 365 dagar per år.)', a: v, tolf: 1.15, enh: 'h', l: '$' + a + '\\cdot 365\\cdot 24 = ' + fm(v) + '$ timmar' }; },
    function () { var n = R(20, 30), min = R(5, 15), dag = 180; var v = n * min * dag; return { q: 'En klass har ' + n + ' elever. Varje elev ägnar ungefär ' + min + ' minuter om dagen åt att leta efter saker. Hur många minuter blir det sammanlagt under ett läsår med ' + dag + ' skoldagar?', a: v, enh: 'min', l: '$' + n + '\\cdot ' + min + '\\cdot ' + dag + ' = ' + fm(v) + '$ minuter' }; }],
    [function () { var p = R(3, 5), d = R(5, 10), l = P([8, 10, 12]); var v = p * d * l * 365; return { q: 'En familj på ' + p + ' personer duschar ' + d + ' minuter var per dag och duschen ger ' + l + ' liter per minut. Ungefär hur många liter blir det på ett år?', a: v, tolf: 1.1, enh: 'liter', l: '$' + p + '\\cdot ' + d + '\\cdot ' + l + '\\cdot 365 = ' + fm(v) + '$ liter' }; },
    function () { var bpm = R(60, 80); var v = bpm * 60 * 24; return { q: 'Ett hjärta slår ' + bpm + ' slag per minut. Ungefär hur många slag blir det på ett dygn?', a: v, tolf: 1.1, l: '$' + bpm + '\\cdot 60\\cdot 24 = ' + fm(v) + '$ slag' }; }],
    [function () { return { q: 'Uppskatta: ungefär hur många gånger slår ett människohjärta under ett 80 år långt liv? (Svar inom en faktor 3 från ca 3 miljarder godkänns. Skriv t.ex. 3·10^9.)', a: 3e9, tolf: 3, l: '$70\\cdot 60\\cdot 24\\cdot 365\\cdot 80 \\approx 3\\cdot 10^9$ slag' }; },
    function () { return { q: 'Uppskatta: ungefär hur många år är 1 miljard sekunder? (Svar inom en faktor 2 godkänns.)', a: 1e9 / (365 * 24 * 3600), tolf: 2, enh: 'år', l: '$\\frac{10^9}{365\\cdot 24\\cdot 3600} \\approx 32$ år' }; },
    function () { var t = R(5, 9), s = R(20, 40); return { q: 'Uppskatta: Om alla ' + t + ' miljoner svenskar över 15 år tar ' + s + ' steg i en trappa varje dag – hur många steg blir det på ett år? Svara i grundpotensform eller som vanligt tal. (Svar inom en faktor 1,5 godkänns.)', a: t * 1e6 * s * 365, tolf: 1.5, l: '$' + t + '\\cdot 10^6\\cdot ' + s + '\\cdot 365 \\approx ' + fm(t * s * 365 / 1000, 1) + '\\cdot 10^9$ steg' }; }]
  ],
  f: ['Dela upp problemet i delar du kan uppskatta', 'Skriv ner dina antaganden', 'Sikta på rätt storleksordning – inte ett exakt svar'],
  o: { 'Fermiproblem': 'Uppskattningsproblem som löses med rimliga antaganden och enkla beräkningar.', 'storleksordning': 'Ungefär hur stort ett tal är, ofta angivet som en tiopotens.', 'uppskattning': 'Ett ungefärligt värde som bygger på rimliga antaganden.' }
});

L({
  id: '6.4', t: 'Blandade problem och projekt', ak: 9, lgr: ['P1', 'P2'],
  ing: 'Här kombinerar du allt du lärt dig. Problemen kräver flera steg och olika delar av matematiken – precis som i verkligheten.',
  g: `<h3>Så redovisar du en lösning</h3>
<ul><li>Skriv vad du antar och vad bokstäverna betyder.</li>
<li>Visa beräkningarna så att någon annan kan följa dem.</li>
<li>Svara med <b>enhet</b> och i en hel mening.</li>
<li>Kommentera rimligheten.</li></ul>
<h3>Projekt: Planera en klassresa</h3>
<p>Klassen ska åka på en tvådagarsresa. Använd laborationen nedan för att bygga en budget:</p>
<ul><li>Bussen kostar ett fast pris som delas av alla.</li>
<li>Boendet kostar per person och natt.</li>
<li>Mat och aktiviteter kostar per person.</li></ul>
<p>Frågor att utreda: Vad kostar resan per elev? Hur många elever måste följa med för att priset ska bli under en viss gräns? Hur mycket måste klassen tjäna in på en kakförsäljning för att halvera kostnaden?</p>
<div class="tips">Fundera på: vilka kostnader är <b>fasta</b> (lika oavsett antal) och vilka är <b>rörliga</b> (per person)? Fasta kostnader blir billigare per person ju fler som åker.</div>`,
  ex: [
    { q: 'En buss kostar 9 000 kr. Boende kostar 350 kr per person. Vad kostar resan per elev om 25 elever åker?', l: '$\\frac{9000}{25} + 350 = 360 + 350 = 710$ kr per elev.' },
    { q: 'Hur många elever måste åka för att priset per elev ska bli under 650 kr?', l: '$\\frac{9000}{x} + 350 < 650$ ger $\\frac{9000}{x} < 300$, $x > 30$. Minst 31 elever.' }
  ],
  u: {
    txt: 'Klassresebudgeten. Ändra antal elever och kostnaderna – grafen visar kostnaden per elev för olika antal elever.',
    r: [{ id: 'n', namn: 'Antal elever', min: 10, max: 60, v: 25 }, { id: 'buss', namn: 'Buss (fast, kr)', min: 3000, max: 15000, steg: 500, v: 9000 }, { id: 'bo', namn: 'Boende per natt och person', min: 100, max: 600, steg: 25, v: 300 }, { id: 'mat', namn: 'Mat och aktiviteter per person', min: 100, max: 800, steg: 50, v: 400 }], h: 300,
    rita: function (c, s, h) {
      var f = function (x) { return s.buss / x + s.bo * 2 + s.mat; };
      h.vy(0, 65, 0, Math.max(2000, f(10) * 1.1)); h.rut(5, 250);
      h.fn(f, F.gr, 3, 5, 65); h.pk(s.n, f(s.n), F.rd, fmt(Math.round(f(s.n))) + ' kr');
    },
    text: function (s) { var p = s.buss / s.n + 2 * s.bo + s.mat; return 'Per elev: $\\frac{' + fm(s.buss) + '}{' + s.n + '} + 2\\cdot ' + s.bo + ' + ' + s.mat + ' \\approx ' + fm(Math.round(p)) + '$ kr. &nbsp; Hela klassen: ' + fmt(Math.round(p * s.n)) + ' kr.'; }
  },
  ov: [
    [function () { var buss = R(6, 12) * 1000, n = P([20, 24, 25, 30]), bo = R(4, 8) * 50; var p = buss / n + bo; return { q: 'En buss kostar ' + fmt(buss) + ' kr och delas lika av ' + n + ' elever. Boendet kostar ' + bo + ' kr per elev. Vad kostar resan per elev?', a: rund(p, 2), enh: 'kr', l: '$\\frac{' + fm(buss) + '}{' + n + '} + ' + bo + ' = ' + fm(p, 2) + '$ kr' }; },
    function () { var l = R(20, 50), b = R(10, 30), pris = R(2, 6) * 10; return { q: 'En rektangulär trädgård är ' + l + ' m lång och ' + b + ' m bred. Gräsfrö kostar ' + pris + ' kr per 10 m². Vad kostar det att så hela trädgården?', a: l * b / 10 * pris, enh: 'kr', l: 'Area $' + l * b + '$ m². $\\frac{' + l * b + '}{10}\\cdot ' + pris + ' = ' + fm(l * b / 10 * pris) + '$ kr' }; }],
    [function () { var buss = R(6, 12) * 1000, bo = R(3, 7) * 50, max = bo + R(2, 6) * 50; var x = Math.floor(buss / (max - bo)) + 1; return { q: 'En buss kostar ' + fmt(buss) + ' kr och delas lika. Boendet kostar ' + bo + ' kr per elev. Hur många elever måste minst åka för att priset per elev ska bli <b>under</b> ' + max + ' kr?', a: x, enh: 'elever', l: '$\\frac{' + fm(buss) + '}{x} + ' + bo + ' < ' + max + '$ ger $x > ' + fm(buss / (max - bo), 2) + '$. Minst ' + x + ' elever.' }; },
    function () { var pris = R(80, 200), p = P([20, 25, 30]), skatt = 25; var rabatt = pris * (1 - p / 100); return { q: 'En tröja kostar ' + pris + ' kr. Den säljs med ' + p + ' % rabatt, och du har dessutom ett presentkort på 50 kr. Hur mycket betalar du?', a: rund(rabatt - 50, 2), enh: 'kr', l: '$' + pris + '\\cdot ' + fm(1 - p / 100) + ' - 50 = ' + fm(rabatt - 50) + '$ kr' }; }],
    [function () { var d = R(4, 10), v = R(3, 6) * 10; var t = d / v * 60; var r = R(10, 25), d2 = d * 2; return { q: 'Amir cyklar ' + d + ' km till skolan med medelhastigheten ' + (v / 2) + ' km/h. Hur många minuter tar det?', a: d / (v / 2) * 60, enh: 'min', l: '$t = \\frac{' + d + '}{' + v / 2 + '}$ h $= ' + fm(d / (v / 2) * 60) + '$ min' }; },
    function () { var r = R(3, 8), hh = R(10, 20), glas = P([2, 2.5, 3]); var V = Math.PI * r * r * hh / 1000; var n = Math.floor(V / (glas / 10)); return { q: 'En cylinderformad kanna har radien ' + r + ' cm och höjden ' + hh + ' cm. Hur många hela glas på ' + fmt(glas) + ' dl kan man fylla från en full kanna?', a: n, enh: 'glas', l: 'Volym: $\\pi\\cdot ' + r + '^2\\cdot ' + hh + ' \\approx ' + fm(V * 1000, 0) + '$ cm³ $\\approx ' + fm(V * 10, 2) + '$ dl. $' + fm(V * 10, 2) + '/' + fm(glas) + ' \\approx ' + fm(V * 10 / glas, 2) + '$ → ' + n + ' hela glas.' }; },
    function () { var a = R(2, 5), x = R(3, 9); var sidor = [a * x, a * x + x, a * x + 2 * x]; return { q: 'En triangel har omkretsen ' + (sidor[0] + sidor[1] + sidor[2]) + ' cm. Den mellersta sidan är ' + x + ' cm längre än den kortaste, och den längsta är ' + x + ' cm längre än den mellersta. Hur lång är den kortaste sidan?', a: sidor[0], enh: 'cm', l: '$y + (y + ' + x + ') + (y + ' + 2 * x + ') = ' + (sidor[0] + sidor[1] + sidor[2]) + '$ ger $3y = ' + 3 * sidor[0] + '$ och $y = ' + sidor[0] + '$ cm.' }; }]
  ],
  f: ['Redovisa: antaganden, beräkningar, svar med enhet, rimlighet', 'Fasta kostnader delas av alla; rörliga kostnader betalas per person'],
  o: { 'fast kostnad': 'En kostnad som är lika stor oavsett antal.', 'rörlig kostnad': 'En kostnad som beror på antal, t.ex. per person.', 'budget': 'En plan över inkomster och utgifter.' }
});

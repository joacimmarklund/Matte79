/* Modul 2 – Algebra */
L({
  id: '2.1', t: 'Variabler och uttryck', ak: 7, lgr: ['A1'],
  ing: 'I algebra använder vi bokstäver för tal som kan variera. Det gör det möjligt att beskriva mönster och samband kort och exakt.',
  g: `<p>En <b>variabel</b> är en bokstav som står för ett tal som kan variera, till exempel $x$. Ett <b>algebraiskt uttryck</b> innehåller tal, variabler och räknetecken, till exempel $3x + 2$.</p>
<ul><li>$3x$ betyder $3\\cdot x$ – multiplikationstecknet brukar inte skrivas ut.</li>
<li>$\\frac{x}{2}$ betyder $x$ delat med 2.</li>
<li>$x^2$ betyder $x\\cdot x$.</li></ul>
<h3>Värdet av ett uttryck</h3>
<p>Om $x = 4$ så är $3x + 2 = 3\\cdot 4 + 2 = 14$. Man <b>sätter in</b> (substituerar) värdet på variabeln.</p>
<h3>Från ord till uttryck</h3>
<table class="tab"><tr><th>I ord</th><th>Uttryck</th></tr>
<tr><td>5 mer än $x$</td><td>$x + 5$</td></tr><tr><td>3 mindre än $x$</td><td>$x - 3$</td></tr>
<tr><td>dubbelt så mycket som $x$</td><td>$2x$</td></tr><tr><td>hälften av $x$</td><td>$\\frac{x}{2}$</td></tr></table>
<h3>Mönster</h3>
<p>Algebra är perfekt för att beskriva mönster. Bygger man kvadrater i en rad av tändstickor behövs 4 stickor för den första och 3 nya för varje ny kvadrat. Figur $n$ har därför $3n + 1$ stickor.</p>`,
  ex: [
    { q: 'Beräkna värdet av $5x - 7$ när $x = 3$.', l: '$5\\cdot 3 - 7 = 15 - 7 = 8$' },
    { q: 'Ett gymkort kostar 200 kr i startavgift och 50 kr per besök. Skriv ett uttryck för kostnaden för $x$ besök.', l: '$200 + 50x$ kronor.' },
    { q: 'Beräkna $a^2 + 2b$ om $a = -3$ och $b = 4$.', l: '$(-3)^2 + 2\\cdot 4 = 9 + 8 = 17$' }
  ],
  u: {
    txt: 'Kvadrater byggda av tändstickor. Ändra figurnumret och se hur antalet stickor växer: $3n + 1$.',
    r: [{ id: 'n', namn: 'Figur n', min: 1, max: 10, v: 3 }], h: 170,
    rita: function (c, s, h) {
      var w = Math.min(55, 580 / s.n), x0 = 30, y0 = 40;
      for (var i = 0; i < s.n; i++) {
        var x = x0 + i * w, ny = i === 0 ? '#ea580c' : '#2563eb';
        if (i === 0) h.L(x, y0, x, y0 + w, ny, 5);
        h.L(x, y0, x + w, y0, ny, 5); h.L(x, y0 + w, x + w, y0 + w, ny, 5); h.L(x + w, y0, x + w, y0 + w, ny, 5);
        h.cir(x + w, y0, 3.5, '#dc2626'); h.cir(x + w, y0 + w, 3.5, '#dc2626');
      }
      h.cir(x0, y0, 3.5, '#dc2626'); h.cir(x0, y0 + w, 3.5, '#dc2626');
      h.T('Orange: första kvadraten (4 stickor). Blå: 3 nya stickor per ny kvadrat.', 30, 160, { f: '13px system-ui', c: '#475569' });
    },
    text: function (s) { return 'Figur ' + s.n + ': $3\\cdot ' + s.n + ' + 1 = ' + (3 * s.n + 1) + '$ stickor.'; }
  },
  ov: [
    [function () { var a = RN(2, 9), b = RN(-9, 9), x = R(-5, 8); return { q: 'Beräkna värdet av $' + lin(a, b) + '$ när $x = ' + fm(x) + '$.', a: a * x + b, l: '$' + a + '\\cdot ' + pn(x) + (b >= 0 ? ' + ' + b : ' - ' + (-b)) + ' = ' + fm(a * x + b) + '$', t: 'Byt ut x mot ' + x + '. Kom ihåg att ' + a + 'x betyder ' + a + '·x.' }; },
    function () { var t = P([['5 mer än $x$', 'x+5'], ['7 mindre än $x$', 'x-7'], ['tre gånger $x$', '3x'], ['hälften av $x$', 'x/2'], ['$x$ multiplicerat med sig självt', 'x^2'], ['4 mer än dubbla $x$', '2x+4']]); return { q: 'Skriv som ett uttryck: ' + t[0], a: t[1], typ: 'uttr', l: '$' + t[1].replace('x/2', '\\frac{x}{2}') + '$' }; },
    function () { var a = R(2, 6), b = R(1, 9), n = R(5, 30); return { q: 'Ett mönster har $' + a + 'n + ' + b + '$ prickar i figur $n$. Hur många prickar har figur ' + n + '?', a: a * n + b, l: '$' + a + '\\cdot ' + n + ' + ' + b + ' = ' + (a * n + b) + '$' }; }],
    [function () { var s = R(50, 300), k = R(10, 60), ord = P(['ett gymkort', 'en hyrcykel', 'ett mobilabonnemang']); var enh = { 'ett gymkort': 'besök', 'en hyrcykel': 'timme', 'ett mobilabonnemang': 'GB' }[ord]; return { q: 'Det kostar ' + s + ' kr i grundavgift och ' + k + ' kr per ' + enh + ' för ' + ord + '. Skriv ett uttryck för kostnaden när man använder $x$ ' + (enh === 'timme' ? 'timmar' : enh) + '.', a: s + '+' + k + 'x', typ: 'uttr', l: '$' + s + ' + ' + k + 'x$ kronor', t: 'Grundavgiften betalas en gång. Den andra delen beror på x.' }; },
    function () { var a = RN(-5, 5), b = RN(-5, 5); var v = a * a + 2 * b, w = a * b - b; return P([{ q: 'Beräkna $a^2 + 2b$ om $a = ' + fm(a) + '$ och $b = ' + fm(b) + '$.', a: v, l: '$' + pn(a) + '^2 + 2\\cdot ' + pn(b) + ' = ' + a * a + ' + ' + pn(2 * b) + ' = ' + fm(v) + '$' }, { q: 'Beräkna $ab - b$ om $a = ' + fm(a) + '$ och $b = ' + fm(b) + '$.', a: w, l: '$' + pn(a) + '\\cdot ' + pn(b) + ' - ' + pn(b) + ' = ' + fm(w) + '$' }]); },
    function () { var x = R(8, 15); var alder = P(['Lisa', 'Omar', 'Elsa', 'Noah']); return { q: alder + ' är $x$ år. Mamma är 3 gånger så gammal som ' + alder + ' plus 4 år. Skriv ett uttryck för mammans ålder.', a: '3x+4', typ: 'uttr', l: '$3x + 4$' }; }],
    [function () { var a = R(2, 6), b = R(1, 8); var t = [1, 2, 3].map(function (n) { return a * n + b; }); return { q: 'I ett mönster har figur 1, 2 och 3 ' + t.join(', ') + ' plattor. Skriv ett uttryck för antalet plattor i figur $n$.', a: a + 'n+' + b, typ: 'uttr', l: 'Ökningen är ' + a + ' per figur. Figur 1 har ' + t[0] + ' = ' + a + '·1 + ' + b + ', så uttrycket är $' + a + 'n + ' + b + '$.', t: 'Hur mycket ökar antalet varje gång? Det talet står framför n.' }; },
    function () { var a = R(2, 6), b = R(1, 8), m = R(40, 120); var n = Math.floor((m - b) / a); return { q: 'Figur $n$ i ett mönster består av $' + a + 'n + ' + b + '$ kulor. Vilket är det största figurnummer man kan bygga med ' + m + ' kulor?', a: n, l: '$' + a + 'n + ' + b + ' \\le ' + m + '$ ger $n \\le ' + fm((m - b) / a, 2) + '$, alltså figur ' + n + '.', t: 'Prova dig fram eller lös $' + a + 'n + ' + b + ' = ' + m + '$.' }; },
    function () { var b = R(3, 9), h = R(2, 7); return { q: 'En rektangel har sidorna $x$ och $x + ' + b + '$. Skriv ett uttryck för omkretsen och förenkla det.', a: '4x+' + 2 * b, typ: 'uttr', forenkla: true, l: '$x + (x+' + b + ') + x + (x+' + b + ') = 4x + ' + 2 * b + '$' }; }]
  ],
  f: ['$3x$ betyder $3\\cdot x$', 'Sätt in värdet: om $x = 4$ är $3x + 2 = 14$', 'Mönster som ökar lika mycket varje gång: $kn + m$'],
  o: { 'variabel': 'En bokstav som står för ett tal som kan variera.', 'algebraiskt uttryck': 'Ett uttryck med tal, variabler och räknetecken, t.ex. 3x + 2.', 'substituera': 'Att sätta in ett tal i stället för en variabel.', 'term': 'En del av ett uttryck som skiljs från andra med + eller −.' }
});

L({
  id: '2.2', t: 'Förenkla uttryck och parenteser', ak: 8, lgr: ['A1'],
  ing: 'Att förenkla gör uttryck kortare och lättare att räkna med. Här lär du dig samla termer och hantera parenteser.',
  g: `<h3>Samla termer av samma slag</h3>
<p>Termer med samma variabel kan läggas ihop: $5x + 3x = 8x$ och $4x + 7 - x + 2 = 3x + 9$. Men $3x + 2$ kan inte förenklas mer – $3x$ och $2$ är olika slags termer.</p>
<h3>Multiplicera in i parentes</h3>
<p>Talet framför parentesen multipliceras med <b>varje</b> term i parentesen:</p>
<p>$$4(x + 3) = 4x + 12 \\qquad -2(x - 5) = -2x + 10$$</p>
<h3>Minustecken framför parentes</h3>
<p>Ett minustecken framför en parentes ändrar tecknet på alla termer i parentesen:</p>
<p>$$7x - (2x - 3) = 7x - 2x + 3 = 5x + 3$$</p>
<h3>Faktorisera</h3>
<p>Att <b>faktorisera</b> är motsatsen – att bryta ut en gemensam faktor: $6x + 9 = 3(2x + 3)$.</p>
<div class="tips">Kontrollera en förenkling genom att sätta in ett tal, t.ex. $x = 1$, i både det gamla och det nya uttrycket. Värdena ska bli lika.</div>`,
  ex: [
    { q: 'Förenkla $6a + 4 - 2a - 9$.', l: '$6a - 2a = 4a$ och $4 - 9 = -5$, så $4a - 5$.' },
    { q: 'Förenkla $3(2x + 1) - 2(x - 4)$.', l: '$6x + 3 - 2x + 8 = 4x + 11$' },
    { q: 'Faktorisera $10x - 15$.', l: 'Båda termerna är delbara med 5: $5(2x - 3)$.' }
  ],
  u: {
    txt: 'Areamodellen visar varför $a(x + b) = ax + ab$. Den blå delen är $a\\cdot x$ och den orange delen är $a\\cdot b$.',
    r: [{ id: 'a', namn: 'a (höjd)', min: 1, max: 6, v: 3 }, { id: 'x', namn: 'x (bredd)', min: 1, max: 10, v: 5 }, { id: 'b', namn: 'b', min: 1, max: 6, v: 2 }], h: 260,
    rita: function (c, s, h) {
      var k = 33, x0 = 40, y0 = 30;
      h.rect(x0, y0, s.x * k, s.a * k, '#bfdbfe', F.bl, 2.5); h.rect(x0 + s.x * k, y0, s.b * k, s.a * k, '#fed7aa', F.or, 2.5);
      for (var i = 0; i <= s.x + s.b; i++) h.L(x0 + i * k, y0, x0 + i * k, y0 + s.a * k, 'rgba(0,0,0,.08)', 1);
      for (var j = 0; j <= s.a; j++) h.L(x0, y0 + j * k, x0 + (s.x + s.b) * k, y0 + j * k, 'rgba(0,0,0,.08)', 1);
      h.T('x = ' + s.x, x0 + s.x * k / 2, y0 + s.a * k + 22, { a: 'center', c: F.bl, f: 'bold 14px system-ui' });
      h.T('b = ' + s.b, x0 + s.x * k + s.b * k / 2, y0 + s.a * k + 22, { a: 'center', c: F.or, f: 'bold 14px system-ui' });
      h.T('a = ' + s.a, x0 - 8, y0 + s.a * k / 2, { a: 'right', f: 'bold 14px system-ui' });
      h.T('ax = ' + s.a * s.x, x0 + s.x * k / 2, y0 + s.a * k / 2 + 5, { a: 'center', f: 'bold 15px system-ui', c: '#1e3a8a' });
      h.T('ab = ' + s.a * s.b, x0 + s.x * k + s.b * k / 2, y0 + s.a * k / 2 + 5, { a: 'center', f: 'bold 15px system-ui', c: '#7c2d12' });
    },
    text: function (s) { return '$' + s.a + '(x + ' + s.b + ') = ' + s.a + 'x + ' + s.a * s.b + '$. &nbsp; Med $x = ' + s.x + '$: $' + s.a + '\\cdot ' + (s.x + s.b) + ' = ' + s.a * s.x + ' + ' + s.a * s.b + ' = ' + s.a * (s.x + s.b) + '$'; }
  },
  ov: [
    [function () { var a = R(2, 9), b = R(2, 9), c = R(1, 5); var v = a + b - c; return { q: 'Förenkla $' + a + 'x + ' + b + 'x - ' + c + 'x$', a: v + 'x', typ: 'uttr', forenkla: true, l: '$(' + a + ' + ' + b + ' - ' + c + ')x = ' + ko(v, 'x', true) + '$' }; },
    function () { var a = R(2, 9), b = RN(-9, 9); return { q: 'Multiplicera in: $' + a + '(x ' + (b > 0 ? '+ ' + b : '- ' + (-b)) + ')$', a: lin(a, a * b), typ: 'uttr', forenkla: true, l: '$' + a + '\\cdot x ' + (b > 0 ? '+' : '-') + ' ' + a + '\\cdot ' + Math.abs(b) + ' = ' + lin(a, a * b) + '$', t: 'Multiplicera ' + a + ' med båda termerna i parentesen.' }; },
    function () { var a = R(2, 9), b = R(1, 9), c = R(1, 9), d = R(1, 9); return { q: 'Förenkla $' + a + 'x + ' + b + ' + ' + c + 'x - ' + d + '$', a: lin(a + c, b - d), typ: 'uttr', forenkla: true, l: '$' + lin(a + c, b - d) + '$', t: 'Samla x-termerna för sig och talen för sig.' }; }],
    [function () { var a = R(4, 9), b = R(1, a - 1), c = RN(-9, 9); return { q: 'Förenkla $' + a + 'x - (' + lin(b, c) + ')$', a: lin(a - b, -c), typ: 'uttr', forenkla: true, l: '$' + a + 'x ' + ko(-b, 'x') + (c > 0 ? ' - ' + c : ' + ' + (-c)) + ' = ' + lin(a - b, -c) + '$', t: 'Minus framför parentesen byter tecken på alla termer i parentesen.' }; },
    function () { var a = R(2, 5), b = RN(-6, 6), c = R(2, 5), d = RN(-6, 6); var k = a - c, m = a * b - c * d; return { q: 'Förenkla $' + a + '(' + lin(1, b) + ') - ' + c + '(' + lin(1, d) + ')$', a: lin(k, m), typ: 'uttr', forenkla: true, l: '$' + lin(a, a * b) + ' ' + (c > 0 ? '-' : '+') + ' ' + c + 'x ' + (c * d > 0 ? '- ' + c * d : '+ ' + (-c * d)) + ' = ' + lin(k, m) + '$' }; }],
    [function () { var g = R(2, 6), a = R(1, 5), b = RN(-7, 7); while (gcd(a, Math.abs(b)) !== 1) b = RN(-7, 7); return { q: 'Faktorisera $' + lin(g * a, g * b) + '$ så långt det går.', a: g + '(' + lin(a, b) + ')', typ: 'uttr', faktor: true, l: '$' + g + '(' + lin(a, b) + ')$', t: 'Vilket är det största tal som både ' + g * a + ' och ' + Math.abs(g * b) + ' är delbara med?' }; },
    function () { var a = R(2, 5), b = R(1, 6); return { q: 'Förenkla $x(x + ' + a + ') - ' + b + 'x$', a: 'x^2+' + (a - b) + 'x', typ: 'uttr', forenkla: true, l: '$x^2 + ' + a + 'x - ' + b + 'x = x^2 ' + (a - b >= 0 ? '+ ' : '- ') + Math.abs(a - b) + 'x$', t: 'x·x = x²' }; },
    function () { var a = R(2, 4), b = R(2, 6); var k = 2 * a + 2 * b; return { q: 'En rektangel har längden $' + a + 'x + 3$ och bredden $' + b + 'x - 1$. Skriv ett förenklat uttryck för omkretsen.', a: k + 'x+4', typ: 'uttr', forenkla: true, l: '$2(' + a + 'x + 3) + 2(' + b + 'x - 1) = ' + 2 * a + 'x + 6 + ' + 2 * b + 'x - 2 = ' + k + 'x + 4$' }; }]
  ],
  f: ['Samla lika termer: $5x + 3x = 8x$', '$a(b + c) = ab + ac$', '$-(a - b) = -a + b$', 'Faktorisera: $6x + 9 = 3(2x + 3)$'],
  o: { 'förenkla': 'Skriva ett uttryck kortare utan att ändra dess värde.', 'faktorisera': 'Skriva ett uttryck som en produkt, t.ex. bryta ut en gemensam faktor.', 'koefficient': 'Talet framför variabeln, t.ex. 5 i 5x.', 'konstantterm': 'En term utan variabel, t.ex. 7 i 3x + 7.' }
});

L({
  id: '2.3', t: 'Formler', ak: 8, lgr: ['A1'],
  ing: 'Formler beskriver samband i vardagen och i naturvetenskapen. Här sätter du in värden i formler och skriver om dem.',
  g: `<p>En <b>formel</b> beskriver ett samband mellan storheter. Exempel:</p>
<ul><li>Sträcka = hastighet · tid: $s = v\\cdot t$</li>
<li>Triangelns area: $A = \\frac{b\\cdot h}{2}$</li>
<li>Från grader Fahrenheit till Celsius: $C = \\frac{F - 32}{1{,}8}$</li></ul>
<h3>Sätta in värden</h3>
<p>Om $v = 80$ km/h och $t = 2{,}5$ h blir $s = 80\\cdot 2{,}5 = 200$ km.</p>
<h3>Lösa ut en variabel</h3>
<p>Ibland vill man veta en annan storhet. Då kan man skriva om formeln – precis som när man löser en ekvation:</p>
<p>$$s = v\\cdot t \\;\\Rightarrow\\; t = \\frac{s}{v} \\qquad A = \\frac{b\\cdot h}{2} \\;\\Rightarrow\\; h = \\frac{2A}{b}$$</p>`,
  ex: [
    { q: 'En taxiresa kostar $P = 45 + 12s$ kronor där $s$ är antal kilometer. Vad kostar en resa på 8 km?', l: '$P = 45 + 12\\cdot 8 = 141$ kr' },
    { q: 'Använd $C = \\frac{F - 32}{1{,}8}$. Hur många grader Celsius är 77 °F?', l: '$C = \\frac{77 - 32}{1{,}8} = \\frac{45}{1{,}8} = 25$ °C' },
    { q: 'Lös ut $v$ ur formeln $s = v\\cdot t$.', l: 'Dela båda sidor med $t$: $v = \\frac{s}{t}$.' }
  ],
  u: {
    txt: 'Taxiformeln $P = 45 + 12s$. Ändra antalet kilometer – grafen visar priset för alla sträckor.',
    r: [{ id: 's', namn: 'Sträcka s (km)', min: 0, max: 30, v: 8 }, { id: 'k', namn: 'Pris per km', min: 5, max: 25, v: 12 }], h: 300,
    rita: function (c, s, h) {
      h.vy(-2, 32, -60, 850); h.rut(5, 100);
      h.fn(function (x) { return 45 + s.k * x; }, F.bl, 3, 0, 32);
      var p = 45 + s.k * s.s;
      h.lin(s.s, 0, s.s, p, F.or, 1.5, [5, 4]); h.lin(0, p, s.s, p, F.or, 1.5, [5, 4]);
      h.pk(s.s, p, F.rd, p + ' kr');
      h.T('km', h.X(31), h.Y(0) - 8, { a: 'right', c: '#475569' }); h.T('kr', h.X(0) + 6, 14, { c: '#475569' });
    },
    text: function (s) { return '$P = 45 + ' + s.k + '\\cdot ' + s.s + ' = ' + (45 + s.k * s.s) + '$ kr'; }
  },
  ov: [
    [function () { var v = R(4, 12) * 10, t = R(1, 8) / 2; return { q: 'Använd formeln $s = v\\cdot t$. Hur långt kör en bil som håller hastigheten ' + v + ' km/h i ' + fmt(t) + ' timmar?', a: v * t, enh: 'km', l: '$s = ' + v + '\\cdot ' + fm(t) + ' = ' + fm(v * t) + '$ km' }; },
    function () { var b = R(3, 20), hh = R(2, 16); return { q: 'Arean av en triangel är $A = \\frac{b\\cdot h}{2}$. Beräkna arean när $b = ' + b + '$ cm och $h = ' + hh + '$ cm.', a: b * hh / 2, enh: 'cm²', l: '$A = \\frac{' + b + '\\cdot ' + hh + '}{2} = ' + fm(b * hh / 2) + '$ cm²' }; },
    function () { var s = R(2, 25), k = R(10, 15), g = R(35, 55); return { q: 'En taxiresa kostar $P = ' + g + ' + ' + k + 's$ kronor där $s$ är antal km. Vad kostar en resa på ' + s + ' km?', a: g + k * s, enh: 'kr', l: '$P = ' + g + ' + ' + k + '\\cdot ' + s + ' = ' + (g + k * s) + '$ kr' }; }],
    [function () { var v = R(3, 12) * 10, t = R(2, 6); var s = v * t; return { q: 'En tåg åker ' + s + ' km på ' + t + ' timmar. Använd $s = v\\cdot t$ för att beräkna medelhastigheten.', a: v, enh: 'km/h', l: '$v = \\frac{s}{t} = \\frac{' + s + '}{' + t + '} = ' + v + '$ km/h' }; },
    function () { var C = R(-10, 40); var Fv = rund(C * 1.8 + 32, 1); return { q: 'Använd $C = \\frac{F - 32}{1{,}8}$. Hur många grader Celsius är ' + fmt(Fv) + ' °F?', a: C, enh: '°C', l: '$C = \\frac{' + fm(Fv) + ' - 32}{1{,}8} = ' + fm(C) + '$ °C' }; },
    function () { var g = R(35, 55), k = R(10, 15), s = R(3, 20); var Pp = g + k * s; return { q: 'En taxiresa kostar $P = ' + g + ' + ' + k + 's$ kronor. En resa kostade ' + Pp + ' kr. Hur lång var den?', a: s, enh: 'km', l: '$' + g + ' + ' + k + 's = ' + Pp + '$ ger $' + k + 's = ' + (Pp - g) + '$ och $s = ' + s + '$ km.' }; }],
    [function () { var t = P([['Lös ut $h$ ur $A = \\frac{b\\cdot h}{2}$.', '2a/b', 'h = \\frac{2A}{b}'], ['Lös ut $t$ ur $s = v\\cdot t$.', 's/v', 't = \\frac{s}{v}'], ['Lös ut $b$ ur $A = b\\cdot h$.', 'a/h', 'b = \\frac{A}{h}'], ['Lös ut $x$ ur $y = kx + m$.', '(y-m)/k', 'x = \\frac{y - m}{k}'], ['Lös ut $m$ ur $y = kx + m$.', 'y-kx', 'm = y - kx']]); return { q: t[0] + ' Skriv svaret som ett uttryck (t.ex. <code>s/v</code>).', a: t[1], typ: 'uttr', as: '$' + t[2] + '$', l: '$' + t[2] + '$', t: 'Gör samma sak på båda sidor, som när du löser en ekvation.' }; },
    function () { var b = R(4, 12), hh = R(3, 10); var A = b * hh / 2; return { q: 'En triangel har arean ' + fmt(A) + ' cm² och basen ' + b + ' cm. Hur hög är triangeln?', a: hh, enh: 'cm', l: '$h = \\frac{2A}{b} = \\frac{2\\cdot ' + fm(A) + '}{' + b + '} = ' + hh + '$ cm' }; },
    function () { var a = R(2, 5) * 100, b = R(15, 40); var x = R(5, 20); var y = a + b * x; return { q: 'Kostnaden för ett klassfotografi är $K = ' + a + ' + ' + b + 'n$ kr, där $n$ är antalet elever. Klassen betalade ' + y + ' kr. Hur många elever var med?', a: x, l: '$' + b + 'n = ' + y + ' - ' + a + ' = ' + (y - a) + '$, så $n = ' + x + '$.' }; }]
  ],
  f: ['$s = v\\cdot t$, $v = \\frac{s}{t}$, $t = \\frac{s}{v}$', '$C = \\frac{F - 32}{1{,}8}$', 'Lösa ut en variabel: gör samma sak på båda sidor'],
  o: { 'formel': 'Ett samband mellan storheter skrivet med variabler, t.ex. s = v·t.', 'storhet': 'Något som kan mätas, t.ex. längd, tid eller massa.', 'lösa ut': 'Skriva om en formel så att en viss variabel står ensam.' }
});

L({
  id: '2.4', t: 'Ekvationer – balansmetoden', ak: 7, lgr: ['A1', 'A2'], m: 'alkhwarizmi',
  ing: 'En ekvation är som en våg i balans. Gör du samma sak på båda sidor förblir vågen i balans – och till slut står x ensamt.',
  g: `<p>En <b>ekvation</b> innehåller ett likhetstecken och en okänd variabel, t.ex. $3x + 2 = 14$. Att <b>lösa</b> ekvationen betyder att hitta det värde på $x$ som gör båda sidor lika.</p>
<h3>Balansmetoden</h3>
<p>Tänk dig en våg. Gör samma sak på båda sidor så är vågen fortfarande i balans:</p>
<p>$$\\begin{aligned} 3x + 2 &= 14 && \\text{subtrahera 2 på båda sidor}\\\\ 3x &= 12 && \\text{dividera med 3 på båda sidor}\\\\ x &= 4 \\end{aligned}$$</p>
<h3>Kontrollera alltid</h3>
<p>Sätt in svaret: $3\\cdot 4 + 2 = 14$ ✓</p>
<h3>Fler exempel</h3>
<p>$$\\frac{x}{5} = 3 \\;\\Rightarrow\\; x = 15 \\qquad 4(x - 2) = 20 \\;\\Rightarrow\\; x - 2 = 5 \\;\\Rightarrow\\; x = 7$$</p>
<div class="tips">Ordet <i>algebra</i> kommer från al-Khwarizmis bok <i>al-jabr</i> från 800-talet. <i>Al-jabr</i> betyder ungefär "att återställa" – att flytta termer så att ekvationen hålls i balans.</div>`,
  ex: [
    { q: 'Lös ekvationen $x - 9 = 4$.', l: 'Addera 9 på båda sidor: $x = 13$.' },
    { q: 'Lös ekvationen $5x - 3 = 22$.', l: '$5x = 25$, så $x = 5$. Kontroll: $5\\cdot 5 - 3 = 22$ ✓' },
    { q: 'Lös ekvationen $\\frac{x}{4} + 1 = 6$.', l: '$\\frac{x}{4} = 5$, så $x = 20$.' }
  ],
  u: {
    txt: 'Vågen visar ekvationen. Lådorna är x och de små klossarna väger 1 vardera. Använd knapparna för att göra samma sak på båda sidor tills x står ensamt.',
    init: function (s) { s.a = R(2, 3); s.x = R(1, 4); s.b = R(1, 5); s.c = s.a * s.x + s.b; s.msg = ''; },
    k: [
      { t: '−1 kloss på båda sidor', f: function (s) { if (s.b > 0) { s.b--; s.c--; s.msg = ''; } else s.msg = 'Det finns inga klossar kvar på vänster sida.'; } },
      { t: 'Dela båda sidor', f: function (s) { if (s.b > 0) s.msg = 'Ta bort klossarna på vänster sida först!'; else if (s.a > 1) { s.c = s.c / s.a; s.a = 1; s.msg = ''; } } },
      { t: 'Ny ekvation ↻', f: function (s) { s.a = R(2, 3); s.x = R(1, 4); s.b = R(1, 5); s.c = s.a * s.x + s.b; s.msg = ''; } }
    ], h: 280,
    rita: function (c, s, h) {
      h.poly([[320, 250], [300, 275], [340, 275]], '#64748b');
      h.L(320, 250, 320, 200, '#64748b', 5); h.L(90, 200, 550, 200, '#334155', 6);
      h.L(70, 205, 250, 205, '#94a3b8', 3); h.L(390, 205, 570, 205, '#94a3b8', 3);
      var i, x = 80;
      for (i = 0; i < s.a; i++) { h.rect(x, 140, 50, 60, '#7c3aed', '#5b21b6'); h.T('x', x + 25, 178, { a: 'center', c: '#fff', f: 'bold 20px system-ui' }); x += 56; }
      for (i = 0; i < s.b; i++) { var kx = x + (i % 3) * 22, ky = 178 - Math.floor(i / 3) * 22; h.rect(kx, ky, 20, 20, '#f59e0b', '#b45309'); }
      for (i = 0; i < s.c; i++) { var cx = 400 + (i % 8) * 20, cy = 180 - Math.floor(i / 8) * 20; h.rect(cx, cy, 18, 18, '#f59e0b', '#b45309'); }
    },
    text: function (s) {
      var vl = (s.a === 1 ? 'x' : s.a + 'x') + (s.b ? ' + ' + s.b : '');
      return '<span style="font-size:1.3rem">$' + vl + ' = ' + s.c + '$</span>' + (s.a === 1 && s.b === 0 ? ' &nbsp;<b style="color:#16a34a">Löst! x = ' + s.c + '</b>' : '') + (s.msg ? '<br><span style="color:#dc2626">' + s.msg + '</span>' : '');
    }
  },
  ov: [
    [function () { var x = R(-10, 20), b = RN(-15, 15); return { q: 'Lös ekvationen $x ' + (b > 0 ? '+ ' + b : '- ' + (-b)) + ' = ' + (x + b) + '$', a: x, fore: '$x = $', l: (b > 0 ? 'Subtrahera ' + b : 'Addera ' + (-b)) + ' på båda sidor: $x = ' + x + '$', t: 'Vad ska bort från vänster sida för att x ska stå ensamt?' }; },
    function () { var x = R(-9, 12), a = RN(2, 9); return { q: 'Lös ekvationen $' + a + 'x = ' + a * x + '$', a: x, fore: '$x = $', l: 'Dividera båda sidor med ' + a + ': $x = ' + x + '$' }; },
    function () { var x = R(1, 12), a = R(2, 8); return { q: 'Lös ekvationen $\\frac{x}{' + a + '} = ' + x + '$', a: a * x, fore: '$x = $', l: 'Multiplicera båda sidor med ' + a + ': $x = ' + a * x + '$' }; }],
    [function () { var x = R(-8, 12), a = R(2, 9), b = RN(-12, 12); return { q: 'Lös ekvationen $' + lin(a, b) + ' = ' + (a * x + b) + '$', a: x, fore: '$x = $', l: '$' + a + 'x = ' + (a * x) + '$, så $x = ' + x + '$', t: 'Ta först bort konstanttermen, dividera sedan.' }; },
    function () { var x = R(1, 10) * 1, a = R(2, 6), b = RN(-8, 8); return { q: 'Lös ekvationen $\\frac{x}{' + a + '} ' + (b > 0 ? '+ ' + b : '- ' + (-b)) + ' = ' + (x + b) + '$', a: a * x, fore: '$x = $', l: '$\\frac{x}{' + a + '} = ' + x + '$, så $x = ' + a * x + '$' }; },
    function () { var x = R(1, 9), a = R(10, 20), b = R(2, 5); var c = a - b * x; return { q: 'Lös ekvationen $' + a + ' - ' + b + 'x = ' + c + '$', a: x, fore: '$x = $', l: '$-' + b + 'x = ' + (c - a) + '$, så $x = ' + x + '$', t: 'Subtrahera ' + a + ' på båda sidor. Var försiktig med minustecknet.' }; }],
    [function () { var x = R(-6, 10), a = R(2, 6), b = RN(-6, 6); return { q: 'Lös ekvationen $' + a + '(x ' + (b > 0 ? '+ ' + b : '- ' + (-b)) + ') = ' + a * (x + b) + '$', a: x, fore: '$x = $', l: 'Dividera med ' + a + ': $x ' + (b > 0 ? '+ ' + b : '- ' + (-b)) + ' = ' + (x + b) + '$, så $x = ' + x + '$' }; },
    function () { var a = R(2, 5), x = R(1, 9) + P([0.5, 0.25]), b = R(1, 9); var c = rund(a * x + b, 4); return { q: 'Lös ekvationen $' + a + 'x + ' + b + ' = ' + fm(c) + '$ och svara i decimalform.', a: x, fore: '$x = $', l: '$' + a + 'x = ' + fm(c - b) + '$, så $x = ' + fm(x) + '$' }; },
    function () { var x = R(2, 12), a = R(2, 5), b = R(1, 9); var c = a * x + b; return { q: 'Jag tänker på ett tal. Jag multiplicerar det med ' + a + ' och adderar ' + b + '. Då får jag ' + c + '. Vilket tal tänker jag på?', a: x, l: '$' + a + 'x + ' + b + ' = ' + c + '$ ger $x = ' + x + '$', t: 'Skriv en ekvation med x som det okända talet.' }; }]
  ],
  f: ['Gör samma sak på båda sidor av likhetstecknet', 'Kontrollera genom att sätta in lösningen', '$ax + b = c \\Rightarrow x = \\frac{c - b}{a}$'],
  o: { 'ekvation': 'En likhet med en okänd variabel.', 'lösning': 'Det värde på variabeln som gör ekvationen sann.', 'balansmetoden': 'Att lösa ekvationer genom att göra samma sak på båda sidor.', 'kontroll': 'Att sätta in lösningen i ekvationen och se att båda sidor blir lika.' }
});

L({
  id: '2.5', t: 'Ekvationer i problemlösning', ak: 8, lgr: ['A1', 'A2', 'P1'],
  ing: 'Ekvationer är ett kraftfullt verktyg för att lösa problem. Här tränar du ekvationer med x på båda sidor och att ställa upp egna ekvationer.',
  g: `<h3>x på båda sidor</h3>
<p>Samla alla x-termer på ena sidan och alla tal på den andra:</p>
<p>$$\\begin{aligned} 5x + 3 &= 2x + 15 && -2x\\\\ 3x + 3 &= 15 && -3\\\\ 3x &= 12 && /3\\\\ x &= 4 \\end{aligned}$$</p>
<h3>Lösa problem med ekvationer – fyra steg</h3>
<ol><li><b>Bestäm</b> vad $x$ står för.</li><li><b>Ställ upp</b> en ekvation utifrån texten.</li><li><b>Lös</b> ekvationen.</li><li><b>Svara</b> på frågan och <b>kontrollera</b> att svaret är rimligt.</li></ol>
<p><b>Exempel:</b> Tre syskon är tillsammans 33 år. Mellanbarnet är 3 år äldre än det yngsta och det äldsta är 3 år äldre än mellanbarnet. Hur gamla är de?</p>
<p>Låt det yngsta vara $x$ år. Då är de andra $x + 3$ och $x + 6$ år: $x + (x + 3) + (x + 6) = 33$ ger $3x + 9 = 33$, $x = 8$. Syskonen är 8, 11 och 14 år.</p>`,
  ex: [
    { q: 'Lös ekvationen $7x - 4 = 3x + 12$.', l: '$4x - 4 = 12$, $4x = 16$, $x = 4$.' },
    { q: 'Abonnemang A kostar 99 kr/mån + 2 kr per GB. Abonnemang B kostar 49 kr/mån + 7 kr per GB. Vid hur många GB kostar de lika mycket?', l: '$99 + 2x = 49 + 7x$ ger $50 = 5x$ och $x = 10$ GB.' }
  ],
  u: {
    txt: 'Vänster led $ax + b$ och höger led $cx + d$ ritas som två linjer. Där linjerna skär varandra är leden lika – det är ekvationens lösning!',
    r: [{ id: 'a', namn: 'a', min: -3, max: 6, v: 5 }, { id: 'b', namn: 'b', min: -10, max: 10, v: 3 }, { id: 'c', namn: 'c', min: -3, max: 6, v: 2 }, { id: 'd', namn: 'd', min: -10, max: 20, v: 15 }], h: 320,
    rita: function (c, s, h) {
      h.vy(-2, 10, -15, 45); h.rut(1, 5);
      h.fn(function (x) { return s.a * x + s.b; }, F.li, 3); h.fn(function (x) { return s.c * x + s.d; }, F.or, 3);
      if (s.a !== s.c) { var x = (s.d - s.b) / (s.c - s.a); h.lin(x, -15, x, s.a * x + s.b, F.gr, 1.5, [5, 4]); h.pk(x, s.a * x + s.b, F.gr, 'x = ' + fmt(x, 2)); }
    },
    text: function (s) {
      var e = '$' + lin(s.a, s.b) + ' = ' + lin(s.c, s.d) + '$';
      if (s.a === s.c) return e + ' – linjerna är parallella. ' + (s.b === s.d ? 'Alla x är lösningar!' : 'Ekvationen saknar lösning.');
      return e + ' &nbsp; ⇒ &nbsp; $' + lin(s.a - s.c, 0) + ' = ' + (s.d - s.b) + '$ &nbsp; ⇒ &nbsp; $x = ' + fm((s.d - s.b) / (s.a - s.c), 3) + '$';
    }
  },
  ov: [
    [function () { var x = R(-6, 10), a = R(3, 9), c = R(1, a - 1), b = RN(-10, 10); var d = a * x + b - c * x; return { q: 'Lös ekvationen $' + lin(a, b) + ' = ' + lin(c, d) + '$', a: x, fore: '$x = $', l: 'Subtrahera ' + c + 'x: $' + lin(a - c, b) + ' = ' + d + '$, så $x = ' + x + '$', t: 'Samla x-termerna på den sida där det finns flest x.' }; },
    function () { var x = R(3, 15), d = R(2, 6), syskon = P(['Två syskon', 'Två kompisar']); var s = 2 * x + d; return { q: syskon + ' har tillsammans ' + s + ' kr. Den ena har ' + d + ' kr mer än den andra. Hur mycket har den som har minst?', a: x, enh: 'kr', l: '$x + (x + ' + d + ') = ' + s + '$ ger $2x = ' + (s - d) + '$ och $x = ' + x + '$.' }; }],
    [function () { var x = R(5, 15), d = R(1, 4); var s = 3 * x + 3 * d; return { q: 'Tre syskon är tillsammans ' + s + ' år. Mellanbarnet är ' + d + ' år äldre än det yngsta och det äldsta är ' + d + ' år äldre än mellanbarnet. Hur gammalt är det äldsta syskonet?', a: x + 2 * d, enh: 'år', l: '$x + (x + ' + d + ') + (x + ' + 2 * d + ') = ' + s + '$ ger $x = ' + x + '$. Det äldsta är ' + (x + 2 * d) + ' år.', t: 'Låt det yngsta vara x år.' }; },
    function () { var x = R(-5, 8), a = R(2, 5), b = RN(-5, 5), c = R(2, 4); while (c === a) c = R(2, 4); var d = R(-5, 5); var rhs = a * (x + b) - c * x; return { q: 'Lös ekvationen $' + a + '(x ' + (b > 0 ? '+ ' + b : '- ' + (-b)) + ') = ' + lin(c, rhs) + '$', a: x, fore: '$x = $', l: '$' + lin(a, a * b) + ' = ' + lin(c, rhs) + '$ ger $' + lin(a - c, 0) + ' = ' + (rhs - a * b) + '$ och $x = ' + x + '$.' }; },
    function () { var l = R(4, 15), b = R(2, l - 1); var o = 2 * l + 2 * b, d = l - b; return { q: 'En rektangel är ' + d + ' cm längre än den är bred. Omkretsen är ' + o + ' cm. Hur bred är rektangeln?', a: b, enh: 'cm', l: 'Bredd $x$, längd $x + ' + d + '$: $2x + 2(x + ' + d + ') = ' + o + '$ ger $4x = ' + (o - 2 * d) + '$ och $x = ' + b + '$ cm.' }; }],
    [function () { var g1 = R(5, 12) * 10, k1 = R(1, 4), k2 = R(k1 + 2, k1 + 6), x = R(5, 25); var g2 = g1 + k1 * x - k2 * x; if (g2 < 0) { x = 5; g2 = g1 + k1 * x - k2 * x; } return { q: 'Abonnemang A kostar ' + g1 + ' kr/månad + ' + k1 + ' kr per GB. Abonnemang B kostar ' + g2 + ' kr/månad + ' + k2 + ' kr per GB. Vid hur många GB kostar de lika mycket?', a: x, enh: 'GB', l: '$' + g1 + ' + ' + k1 + 'x = ' + g2 + ' + ' + k2 + 'x$ ger $' + (g1 - g2) + ' = ' + (k2 - k1) + 'x$ och $x = ' + x + '$.' }; },
    function () { var m = R(30, 45), b = R(8, 14), n = R(2, 8); var k = (m + n - 2 * (b + n)); while (m + n !== 2 * (b + n) + 0 && false) { } var x = m - 2 * b; if (x <= 0) { m = 2 * b + R(2, 8); x = m - 2 * b; } return { q: 'Mamma är ' + m + ' år och barnet är ' + b + ' år. Om hur många år är mamma exakt dubbelt så gammal som barnet?', a: x, enh: 'år', l: '$' + m + ' + x = 2(' + b + ' + x)$ ger $' + m + ' + x = ' + 2 * b + ' + 2x$ och $x = ' + x + '$.', t: 'Om x år är mamma ' + m + ' + x och barnet ' + b + ' + x år.' }; },
    function () { var v = R(2, 4) * 5, x = R(4, 12); var tot = x * 2 * v + x * v; return { q: 'Biljetter till en konsert kostar ' + 2 * v + ' kr för vuxna och ' + v + ' kr för barn. Det kom lika många barn som vuxna och intäkterna blev ' + tot + ' kr. Hur många vuxna kom?', a: x, l: '$' + 2 * v + 'x + ' + v + 'x = ' + tot + '$ ger $' + 3 * v + 'x = ' + tot + '$ och $x = ' + x + '$.' }; }]
  ],
  f: ['Samla x-termer på ena sidan och tal på den andra', 'Problemlösning: bestäm x → ställ upp → lös → svara och kontrollera'],
  o: { 'led': 'Ena sidan av ett likhetstecken: vänster led och höger led.', 'ställa upp en ekvation': 'Att översätta en text till en ekvation.' }
});

L({
  id: '2.6', t: 'Olikheter', ak: 9, lgr: ['A1', 'A2'],
  ing: 'Olikheter beskriver när något är större eller mindre än något annat. De löses nästan som ekvationer – med en viktig regel.',
  g: `<table class="tab"><tr><th>Tecken</th><th>Betyder</th></tr><tr><td>$\\lt$</td><td>mindre än</td></tr><tr><td>$\\gt$</td><td>större än</td></tr><tr><td>$\\le$</td><td>mindre än eller lika med</td></tr><tr><td>$\\ge$</td><td>större än eller lika med</td></tr></table>
<p>Olikheten $x > 3$ har oändligt många lösningar: alla tal som är större än 3. På tallinjen markeras det med en öppen ring vid 3 och en pil åt höger. Vid $\\ge$ eller $\\le$ används en fylld ring.</p>
<h3>Lösa olikheter</h3>
<p>Gör som med ekvationer:</p>
<p>$$3x - 4 < 11 \\;\\Rightarrow\\; 3x < 15 \\;\\Rightarrow\\; x < 5$$</p>
<div class="obs"><b>Viktig regel:</b> om du multiplicerar eller dividerar båda sidor med ett <b>negativt</b> tal måste du <b>vända</b> olikhetstecknet!<br>$-2x > 6 \\;\\Rightarrow\\; x < -3$ (kontroll: $x = -4$ ger $8 > 6$ ✓)</div>`,
  ex: [
    { q: 'Lös olikheten $2x + 7 \\ge 15$.', l: '$2x \\ge 8$, så $x \\ge 4$.' },
    { q: 'Lös olikheten $5 - 3x > 20$.', l: '$-3x > 15$. Dividera med $-3$ och vänd tecknet: $x < -5$.' },
    { q: 'En hiss tål 630 kg. En person som väger 90 kg ska åka med lådor som väger 30 kg styck. Hur många lådor får hen ta med?', l: '$90 + 30x \\le 630$ ger $x \\le 18$. Högst 18 lådor.' }
  ],
  u: {
    txt: 'Olikheten $ax + b > c$. Ändra talen och se lösningsmängden på tallinjen. Lägg märke till vad som händer när $a$ blir negativt!',
    r: [{ id: 'a', namn: 'a', min: -5, max: 5, v: 3 }, { id: 'b', namn: 'b', min: -10, max: 10, v: -4 }, { id: 'c', namn: 'c', min: -10, max: 15, v: 11 }], h: 140,
    rita: function (c, s, h) {
      if (s.a === 0) { h.T('a får inte vara 0 här', 220, 70, { f: '16px system-ui', c: F.rd }); return; }
      var X = h.tallinje(-10, 10, 80, 1, 25), g = (s.c - s.b) / s.a, gp = Math.max(-10.5, Math.min(10.5, g));
      var hoger = s.a > 0;
      h.L(X(gp), 80, hoger ? X(10) + 10 : X(-10) - 10, 80, F.gr, 7);
      h.cir(X(gp), 80, 8, '#fff', F.gr, 3);
      h.T((hoger ? 'x > ' : 'x < ') + fmt(g, 2), X(gp), 50, { a: 'center', f: 'bold 15px system-ui', c: F.gr });
    },
    text: function (s) {
      if (s.a === 0) return '';
      var g = (s.c - s.b) / s.a;
      return '$' + lin(s.a, s.b) + ' > ' + s.c + ' \\;\\Rightarrow\\; ' + lin(s.a, 0) + ' > ' + (s.c - s.b) + ' \\;\\Rightarrow\\; x ' + (s.a > 0 ? '>' : '<') + ' ' + fm(g, 3) + '$' + (s.a < 0 ? ' &nbsp;<b style="color:#ea580c">(tecknet vändes – vi delade med ett negativt tal)</b>' : '');
    }
  },
  ov: [
    [function () { var a = R(2, 5), b = R(-5, 5), c = R(3, 15), x = R(-3, 8); var ok = a * x + b > c; return { q: 'Är $x = ' + x + '$ en lösning till olikheten $' + lin(a, b) + ' > ' + c + '$?', alt: ['Ja', 'Nej'], blanda: false, a: ok ? 'Ja' : 'Nej', l: '$' + a + '\\cdot ' + pn(x) + (b >= 0 ? ' + ' + b : ' - ' + (-b)) + ' = ' + (a * x + b) + '$, som ' + (ok ? 'är' : 'inte är') + ' större än ' + c + '.' }; },
    function () { var g = R(-6, 9), b = RN(-9, 9), op = P(['<', '>']); return { q: 'Lös olikheten $x ' + (b > 0 ? '+ ' + b : '- ' + (-b)) + ' ' + op + ' ' + (g + b) + '$', a: { op: op, v: g }, typ: 'olik', l: '$x ' + op + ' ' + g + '$' }; }],
    [function () { var g = R(-5, 8), a = R(2, 6), b = RN(-9, 9), op = P(['<', '>', '<=', '>=']); var T = { '<': '<', '>': '>', '<=': '\\le', '>=': '\\ge' }; return { q: 'Lös olikheten $' + lin(a, b) + ' ' + T[op] + ' ' + (a * g + b) + '$', a: { op: op, v: g }, typ: 'olik', l: '$' + a + 'x ' + T[op] + ' ' + a * g + '$, så $x ' + T[op] + ' ' + g + '$', t: 'Lös som en ekvation. Tecknet behålls när du delar med ett positivt tal.' }; },
    function () { var p = R(60, 100), k = P([20, 25, 30, 40]), max = R(500, 1000); var x = Math.floor((max - p) / k); return { q: 'En hiss tål ' + max + ' kg. En person som väger ' + p + ' kg ska åka med lådor som väger ' + k + ' kg styck. Hur många lådor kan hen som mest ta med?', a: x, l: '$' + p + ' + ' + k + 'x \\le ' + max + '$ ger $x \\le ' + fm((max - p) / k, 2) + '$. Högst ' + x + ' lådor.' }; }],
    [function () { var g = R(-6, 6), a = -R(2, 5), b = RN(-9, 9), op = P(['<', '>', '<=', '>=']); var T = { '<': '<', '>': '>', '<=': '\\le', '>=': '\\ge' }, V = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }; return { q: 'Lös olikheten $' + lin(a, b) + ' ' + T[op] + ' ' + (a * g + b) + '$', a: { op: V[op], v: g }, typ: 'olik', l: '$' + a + 'x ' + T[op] + ' ' + a * g + '$. Dividera med $' + a + '$ och <b>vänd tecknet</b>: $x ' + T[V[op]] + ' ' + g + '$', t: 'Du delar med ett negativt tal – vad händer då med olikhetstecknet?' }; },
    function () { var b1 = R(100, 200), k1 = R(15, 25), b2 = R(20, 60), k2 = R(k1 + 10, k1 + 25); var g = (b1 - b2) / (k2 - k1), x = Math.floor(g) + 1; return { q: 'Gym A kostar ' + b1 + ' kr i månaden plus ' + k1 + ' kr per besök. Gym B kostar ' + b2 + ' kr i månaden plus ' + k2 + ' kr per besök. Från hur många besök per månad är gym A billigare?', a: x, enh: 'besök', l: '$' + b1 + ' + ' + k1 + 'x < ' + b2 + ' + ' + k2 + 'x$ ger $x > ' + fm(g, 2) + '$. Från ' + x + ' besök.' }; }]
  ],
  f: ['$<$ mindre än, $>$ större än, $\\le$ mindre än eller lika med, $\\ge$ större än eller lika med', 'Multiplikation eller division med negativt tal: <b>vänd</b> olikhetstecknet'],
  o: { 'olikhet': 'En jämförelse med <, >, ≤ eller ≥.', 'lösningsmängd': 'Alla värden som gör en olikhet (eller ekvation) sann.' }
});

L({
  id: '2.7', t: 'Fördjupning: ekvationssystem och kvadreringsreglerna', ak: 9, fd: true, lgr: ['A1', 'A2'],
  ing: 'Den här lektionen går lite längre än vad kursplanen kräver – en bra förberedelse inför gymnasiet.',
  g: `<h3>Multiplicera parenteser</h3>
<p>Varje term i den första parentesen multipliceras med varje term i den andra:</p>
<p>$$(x + 2)(x + 5) = x^2 + 5x + 2x + 10 = x^2 + 7x + 10$$</p>
<h3>Kvadreringsreglerna och konjugatregeln</h3>
<p>$$(a + b)^2 = a^2 + 2ab + b^2$$
$$(a - b)^2 = a^2 - 2ab + b^2$$
$$(a + b)(a - b) = a^2 - b^2$$</p>
<p>Exempel: $(x + 3)^2 = x^2 + 6x + 9$ och $(x + 4)(x - 4) = x^2 - 16$.</p>
<h3>Ekvationssystem</h3>
<p>Ett <b>ekvationssystem</b> är två ekvationer med två obekanta som ska gälla samtidigt. Lösningen är skärningspunkten mellan två linjer.</p>
<p><b>Substitutionsmetoden:</b> $\\begin{cases} y = 2x + 1 \\\\ y = -x + 7 \\end{cases}$ ger $2x + 1 = -x + 7$, $x = 2$ och $y = 5$.</p>
<p><b>Additionsmetoden:</b> $\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}$. Addera ekvationerna: $2x = 14$, $x = 7$ och $y = 3$.</p>`,
  ex: [
    { q: 'Utveckla $(x - 5)^2$.', l: '$x^2 - 2\\cdot 5x + 25 = x^2 - 10x + 25$' },
    { q: 'Lös ekvationssystemet $\\begin{cases} y = 3x - 2 \\\\ y = x + 4 \\end{cases}$', l: '$3x - 2 = x + 4$ ger $x = 3$ och $y = 7$.' },
    { q: 'På en bio kostar en vuxenbiljett 120 kr och en barnbiljett 70 kr. 10 personer betalade totalt 950 kr. Hur många vuxna var det?', l: '$x + y = 10$ och $120x + 70y = 950$. Med $y = 10 - x$: $120x + 700 - 70x = 950$, $x = 5$. Fem vuxna.' }
  ],
  u: {
    txt: 'Två linjer $y = k_1x + m_1$ och $y = k_2x + m_2$. Skärningspunkten är lösningen till ekvationssystemet.',
    r: [{ id: 'k1', namn: 'k₁', min: -3, max: 3, steg: 0.5, v: 2 }, { id: 'm1', namn: 'm₁', min: -6, max: 6, v: 1 }, { id: 'k2', namn: 'k₂', min: -3, max: 3, steg: 0.5, v: -1 }, { id: 'm2', namn: 'm₂', min: -6, max: 8, v: 7 }], h: 340,
    rita: function (c, s, h) {
      h.vy(-8, 8, -8, 10); h.rut(1, 1);
      h.fn(function (x) { return s.k1 * x + s.m1; }, F.bl, 3); h.fn(function (x) { return s.k2 * x + s.m2; }, F.or, 3);
      if (s.k1 !== s.k2) { var x = (s.m2 - s.m1) / (s.k1 - s.k2); h.pk(x, s.k1 * x + s.m1, F.rd, '(' + fmt(x, 2) + '; ' + fmt(s.k1 * x + s.m1, 2) + ')'); }
    },
    text: function (s) {
      if (s.k1 === s.k2) return 'Linjerna är parallella – ' + (s.m1 === s.m2 ? 'de sammanfaller, oändligt många lösningar.' : 'systemet saknar lösning.');
      var x = (s.m2 - s.m1) / (s.k1 - s.k2);
      return '$\\begin{cases} y = ' + lin(s.k1, s.m1).replace(/\./g, '{,}') + ' \\\\ y = ' + lin(s.k2, s.m2).replace(/\./g, '{,}') + ' \\end{cases}$ &nbsp; Lösning: $x = ' + fm(x, 3) + '$, $y = ' + fm(s.k1 * x + s.m1, 3) + '$';
    }
  },
  ov: [
    [function () { var a = RN(-6, 7), plus = a > 0; return { q: 'Utveckla med kvadreringsregeln: $(x ' + (plus ? '+ ' + a : '- ' + (-a)) + ')^2$', a: 'x^2' + (2 * a > 0 ? '+' : '') + 2 * a + 'x+' + a * a, typ: 'uttr', forenkla: true, l: '$x^2 ' + (plus ? '+' : '-') + ' 2\\cdot ' + Math.abs(a) + 'x + ' + a * a + ' = x^2 ' + (plus ? '+ ' : '- ') + Math.abs(2 * a) + 'x + ' + a * a + '$', t: '$(a + b)^2 = a^2 + 2ab + b^2$' }; },
    function () { var a = R(2, 9); return { q: 'Utveckla med konjugatregeln: $(x + ' + a + ')(x - ' + a + ')$', a: 'x^2-' + a * a, typ: 'uttr', forenkla: true, l: '$x^2 - ' + a * a + '$', t: '$(a + b)(a - b) = a^2 - b^2$' }; }],
    [function () { var x = R(-4, 5), y; var k1 = RN(-3, 3), k2 = RN(-3, 3); while (k2 === k1) k2 = RN(-3, 3); var m1 = R(-5, 5); y = k1 * x + m1; var m2 = y - k2 * x; return { q: 'Lös ekvationssystemet $\\begin{cases} y = ' + lin(k1, m1) + ' \\\\ y = ' + lin(k2, m2) + ' \\end{cases}$', a: [x, y], f: ['x', 'y'], l: '$' + lin(k1, m1) + ' = ' + lin(k2, m2) + '$ ger $x = ' + x + '$ och $y = ' + y + '$.', t: 'Sätt högerleden lika med varandra.' }; },
    function () { var a = R(1, 6), b = R(1, 6); return { q: 'Utveckla och förenkla $(x + ' + a + ')(x + ' + b + ')$', a: 'x^2+' + (a + b) + 'x+' + a * b, typ: 'uttr', forenkla: true, l: '$x^2 + ' + b + 'x + ' + a + 'x + ' + a * b + ' = x^2 + ' + (a + b) + 'x + ' + a * b + '$' }; }],
    [function () { var x = R(2, 12), y = R(1, 10); return { q: 'Lös ekvationssystemet $\\begin{cases} x + y = ' + (x + y) + ' \\\\ x - y = ' + (x - y) + ' \\end{cases}$', a: [x, y], f: ['x', 'y'], l: 'Addera ekvationerna: $2x = ' + 2 * x + '$, $x = ' + x + '$. Då är $y = ' + (x + y) + ' - ' + x + ' = ' + y + '$.' }; },
    function () { var pv = R(10, 15) * 10, pb = R(5, 8) * 10, v = R(2, 8), b = R(2, 8); var n = v + b, tot = pv * v + pb * b; return { q: 'En vuxenbiljett kostar ' + pv + ' kr och en barnbiljett ' + pb + ' kr. ' + n + ' personer betalade sammanlagt ' + tot + ' kr. Hur många vuxna och hur många barn var det?', a: [v, b], f: ['\\text{vuxna}', '\\text{barn}'], l: '$x + y = ' + n + '$ och $' + pv + 'x + ' + pb + 'y = ' + tot + '$. Med $y = ' + n + ' - x$: $' + (pv - pb) + 'x = ' + (tot - pb * n) + '$, $x = ' + v + '$, $y = ' + b + '$.' }; },
    function () { var a = R(2, 5), b = R(1, 6); return { q: 'Utveckla och förenkla $(' + a + 'x - ' + b + ')^2$', a: a * a + 'x^2-' + 2 * a * b + 'x+' + b * b, typ: 'uttr', forenkla: true, l: '$' + a * a + 'x^2 - ' + 2 * a * b + 'x + ' + b * b + '$', t: '$(a - b)^2 = a^2 - 2ab + b^2$ med $a = ' + a + 'x$.' }; }]
  ],
  f: ['$(a + b)^2 = a^2 + 2ab + b^2$', '$(a - b)^2 = a^2 - 2ab + b^2$', '$(a + b)(a - b) = a^2 - b^2$', 'Ekvationssystem: lösningen är linjernas skärningspunkt'],
  o: { 'ekvationssystem': 'Två eller flera ekvationer som ska gälla samtidigt.', 'kvadreringsregel': 'Regel för att utveckla $(a \\pm b)^2$.', 'konjugatregeln': '$(a + b)(a - b) = a^2 - b^2$.', 'substitutionsmetoden': 'Lösningsmetod där man sätter in uttrycket för en variabel i den andra ekvationen.', 'additionsmetoden': 'Lösningsmetod där man adderar ekvationerna så att en variabel försvinner.' }
});

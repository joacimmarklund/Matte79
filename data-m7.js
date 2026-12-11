/* Modul 7 – Programmering och algoritmer (Python) */
function kod(s) { return '<pre class="kodvisning">' + esc(s) + '</pre>'; }

L({
  id: '7.1', t: 'Algoritmer och Python', ak: 7, lgr: ['A3'], m: 'lovelace',
  ing: 'En algoritm är en exakt instruktion i steg. Här skriver du dina första program i Python – direkt i webbläsaren.',
  g: `<p>En <b>algoritm</b> är en följd av tydliga steg som löser ett problem. Ett recept, en vägbeskrivning och Euklides metod för att hitta SGD är algoritmer. Ett <b>program</b> är en algoritm skriven så att en dator kan utföra den.</p>
<div class="tips">Ada Lovelace skrev 1843 vad som räknas som det första publicerade datorprogrammet – en algoritm för Charles Babbages analytiska maskin, som aldrig blev färdigbyggd.</div>
<h3>Python – grunderna</h3>
<table class="tab"><tr><th>Kod</th><th>Betyder</th></tr>
<tr><td><code>print(5 + 3)</code></td><td>skriver ut 8</td></tr>
<tr><td><code>a = 7</code></td><td>variabeln a får värdet 7</td></tr>
<tr><td><code>+ - * /</code></td><td>plus, minus, gånger, delat med</td></tr>
<tr><td><code>**</code></td><td>upphöjt till: <code>2**3</code> är 8</td></tr>
<tr><td><code>//</code> och <code>%</code></td><td>heltalsdivision och rest: <code>17 // 5</code> är 3, <code>17 % 5</code> är 2</td></tr>
<tr><td><code># text</code></td><td>en kommentar – ignoreras av datorn</td></tr></table>
<h3>Variabler</h3>
<p>En variabel är ett namn på ett värde. Datorn utför raderna <b>uppifrån och ned</b>:</p>
<pre class="kodvisning">bredd = 6
hojd = 4
area = bredd * hojd
print(area)       # skriver ut 24</pre>
<div class="obs">I Python skrivs decimaltal med <b>punkt</b>: <code>3.5</code>. Undvik å, ä och ö i variabelnamn.</div>`,
  ex: [
    { q: 'Vad skriver programmet ut?' + kod('x = 5\ny = x * 2 + 1\nprint(y)'), l: '$y = 5\\cdot 2 + 1 = 11$. Programmet skriver ut 11.' },
    { q: 'Vad skriver programmet ut?' + kod('a = 10\na = a + 3\nprint(a)'), l: 'Först är a = 10. Raden <code>a = a + 3</code> ger a det nya värdet 13.' }
  ],
  py: {
    kod: '# Prova att ändra talen och tryck på Kör!\nbredd = 6\nhojd = 4\narea = bredd * hojd\nprint("Arean är", area)\n\nprint(2 ** 10)\nprint(17 // 5, 17 % 5)',
    upp: [
      { t: 'Skriv ett program som räknar ut omkretsen av en rektangel. Variablerna <code>bredd</code> och <code>hojd</code> finns. Spara svaret i variabeln <code>omkrets</code>.', kod: 'bredd = 7\nhojd = 3\nomkrets = 0  # ändra här\nprint(omkrets)', test: 'assert omkrets == 2*bredd + 2*hojd, "omkrets ska vara 2*bredd + 2*hojd"' },
      { t: 'En vara kostar <code>pris</code> kr och ska säljas med 25 % rabatt. Räkna ut det nya priset och spara det i variabeln <code>nytt_pris</code>.', kod: 'pris = 480\nnytt_pris = 0  # ändra här\nprint(nytt_pris)', test: 'assert abs(nytt_pris - pris*0.75) < 1e-9, "nytt_pris ska vara 75 % av pris"' }
    ]
  },
  ov: [
    [function () { var a = R(2, 9), b = R(2, 9), op = P(['+', '-', '*']); var v = op === '+' ? a + b : op === '-' ? a - b : a * b; return { q: 'Vad skriver programmet ut?' + kod('a = ' + a + '\nb = ' + b + '\nprint(a ' + op + ' b)'), a: v, l: '$' + a + ' ' + (op === '*' ? '\\cdot' : op) + ' ' + b + ' = ' + v + '$' }; },
    function () { var x = R(2, 9), k = R(2, 5), m = R(1, 9); return { q: 'Vad skriver programmet ut?' + kod('x = ' + x + '\ny = ' + k + ' * x + ' + m + '\nprint(y)'), a: k * x + m, l: '$' + k + '\\cdot ' + x + ' + ' + m + ' = ' + (k * x + m) + '$' }; },
    function () { var b = R(2, 5), e = R(2, 4); return { q: 'Vad skriver programmet ut?' + kod('print(' + b + ' ** ' + e + ')'), a: Math.pow(b, e), l: '<code>**</code> betyder upphöjt till: $' + b + '^' + e + ' = ' + Math.pow(b, e) + '$' }; }],
    [function () { var a = R(2, 10), d = R(2, 6), n = R(2, 3); var v = a; var rader = ['a = ' + a]; for (var i = 0; i < n; i++) { rader.push('a = a + ' + d); v += d; } rader.push('print(a)'); return { q: 'Vad skriver programmet ut?' + kod(rader.join('\n')), a: v, l: 'a ökar med ' + d + ' ' + n + ' gånger: $' + a + ' + ' + n + '\\cdot ' + d + ' = ' + v + '$', t: 'Följ värdet på a rad för rad.' }; },
    function () { var a = R(13, 60), b = R(3, 9); return P([{ q: 'Vad skriver programmet ut?' + kod('print(' + a + ' // ' + b + ')'), a: Math.floor(a / b), l: '<code>//</code> är heltalsdivision: ' + a + ' / ' + b + ' = ' + fmt(a / b, 3) + ' → ' + Math.floor(a / b) }, { q: 'Vad skriver programmet ut?' + kod('print(' + a + ' % ' + b + ')'), a: a % b, l: '<code>%</code> ger resten: $' + a + ' = ' + Math.floor(a / b) + '\\cdot ' + b + ' + ' + a % b + '$' }]); }],
    [function () { var a = R(2, 9), b = R(2, 9); return { q: 'Vad skriver programmet ut?' + kod('a = ' + a + '\nb = ' + b + '\na = a + b\nb = a - b\na = a - b\nprint(a, b)'), a: [b, a], f: ['\\text{första talet}', '\\text{andra talet}'], l: 'Programmet byter plats på a och b: a blir ' + b + ' och b blir ' + a + '.', t: 'Skriv upp värdena på a och b efter varje rad.' }; },
    function () { var p = R(10, 50) * 10, r = P([10, 20, 25, 50]); return { q: 'Vad skriver programmet ut?' + kod('pris = ' + p + '\nrabatt = ' + r + '\nnytt = pris * (1 - rabatt / 100)\nprint(nytt)'), a: p * (1 - r / 100), l: '$' + p + '\\cdot ' + fm(1 - r / 100) + ' = ' + fm(p * (1 - r / 100)) + '$ (Python skriver ' + (p * (1 - r / 100)).toFixed(1) + ')' }; }]
  ],
  f: ['Algoritm = tydliga steg som löser ett problem', '<code>=</code> ger en variabel ett värde', '<code>**</code> upphöjt till, <code>//</code> heltalsdivision, <code>%</code> rest'],
  o: { 'algoritm': 'En följd av tydliga steg som löser ett problem.', 'program': 'En algoritm skriven så att en dator kan utföra den.', 'variabel (programmering)': 'Ett namn som pekar på ett värde i ett program.', 'Python': 'Ett programmeringsspråk som är vanligt i skolan och i forskning.' }
});

L({
  id: '7.2', t: 'Villkor och loopar', ak: 8, lgr: ['A3'], m: 'gauss',
  ing: 'Med villkor kan programmet fatta beslut och med loopar kan det upprepa saker tusentals gånger på ett ögonblick.',
  g: `<h3>Villkor – if, elif, else</h3>
<pre class="kodvisning">temp = -3
if temp < 0:
    print("Minusgrader!")
elif temp < 15:
    print("Kyligt")
else:
    print("Varmt")</pre>
<p>Raderna som hör till villkoret är <b>indragna</b> fyra mellanslag. Jämförelser: <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>==</code> (lika med) och <code>!=</code> (inte lika med).</p>
<h3>Loopar – for</h3>
<pre class="kodvisning">for i in range(1, 6):
    print(i, i**2)</pre>
<p><code>range(1, 6)</code> ger talen 1, 2, 3, 4, 5 (slutet är inte med!).</p>
<h3>Summera i en loop</h3>
<p>Enligt en berättelse räknade Gauss som barn ut $1 + 2 + \\ldots + 100$ på några sekunder. Datorn gör det med en loop:</p>
<pre class="kodvisning">summa = 0
for i in range(1, 101):
    summa = summa + i
print(summa)       # 5050</pre>
<h3>Loopar – while</h3>
<p>En <code>while</code>-loop fortsätter så länge ett villkor är sant:</p>
<pre class="kodvisning">pengar = 1000
ar = 0
while pengar < 2000:
    pengar = pengar * 1.05
    ar = ar + 1
print(ar)          # antal år tills pengarna fördubblats</pre>`,
  ex: [
    { q: 'Vad skriver programmet ut?' + kod('s = 0\nfor i in range(1, 5):\n    s = s + i\nprint(s)'), l: '$1 + 2 + 3 + 4 = 10$' },
    { q: 'Vad skriver programmet ut?' + kod('x = 7\nif x % 2 == 0:\n    print("jämnt")\nelse:\n    print("udda")'), l: '$7 \\% 2$ är 1, inte 0, så programmet skriver <i>udda</i>.' }
  ],
  py: {
    kod: '# Gauss summa – ändra 100 till ett annat tal!\nsumma = 0\nfor i in range(1, 101):\n    summa = summa + i\nprint("Summan är", summa)\n\n# Multiplikationstabell\nfor i in range(1, 11):\n    print(i, "* 7 =", i * 7)',
    upp: [
      { t: 'Räkna ut summan av alla <b>jämna</b> tal från 2 till 200 och spara den i variabeln <code>summa</code>.', kod: 'summa = 0\nfor i in range(1, 201):\n    pass  # ändra här: lägg till i om i är jämnt\nprint(summa)', test: 'assert summa == 10100, "summan av 2 + 4 + ... + 200 ska bli 10100"' },
      { t: 'Ett konto har 5 000 kr och växer med 4 % per år. Använd en <code>while</code>-loop för att ta reda på hur många hela år det tar innan beloppet är minst 10 000 kr. Spara antalet år i variabeln <code>ar</code>.', kod: 'belopp = 5000\nar = 0\n# skriv din while-loop här\n\nprint(ar)', test: 'assert ar == 18, "det tar 18 år – kontrollera ditt villkor och att du ökar ar med 1 varje varv"' }
    ]
  },
  ov: [
    [function () { var n = R(3, 7); var s = n * (n + 1) / 2; return { q: 'Vad skriver programmet ut?' + kod('s = 0\nfor i in range(1, ' + (n + 1) + '):\n    s = s + i\nprint(s)'), a: s, l: '$1 + 2 + \\ldots + ' + n + ' = ' + s + '$', t: 'range(1, ' + (n + 1) + ') ger talen 1 till ' + n + '.' }; },
    function () { var x = R(1, 30), g = R(5, 25); return { q: 'Vad skriver programmet ut?' + kod('x = ' + x + '\nif x > ' + g + ':\n    print(1)\nelse:\n    print(2)'), a: x > g ? 1 : 2, l: x + (x > g ? ' är större än ' : ' är inte större än ') + g + '.' }; },
    function () { var a = R(2, 6), n = R(3, 6); return { q: 'Hur många rader skriver programmet ut?' + kod('for i in range(' + a + ', ' + (a + n) + '):\n    print(i)'), a: n, l: 'range(' + a + ', ' + (a + n) + ') ger talen ' + a + ' till ' + (a + n - 1) + ' – det är ' + n + ' tal.', t: 'Det sista talet i range är inte med.' }; }],
    [function () { var n = R(3, 6); var p = 1; for (var i = 1; i <= n; i++) p *= i; return { q: 'Vad skriver programmet ut?' + kod('p = 1\nfor i in range(1, ' + (n + 1) + '):\n    p = p * i\nprint(p)'), a: p, l: '$' + n + '! = ' + p + '$' }; },
    function () { var n = R(10, 30), d = P([2, 3, 5]); var c = 0; for (var i = 1; i <= n; i++) if (i % d === 0) c++; return { q: 'Vad skriver programmet ut?' + kod('antal = 0\nfor i in range(1, ' + (n + 1) + '):\n    if i % ' + d + ' == 0:\n        antal = antal + 1\nprint(antal)'), a: c, l: 'Programmet räknar talen från 1 till ' + n + ' som är delbara med ' + d + ': ' + c + ' st.' }; }],
    [function () { var s = P([1, 2, 3]), f = 2, g = P([20, 50, 100]); var x = s, n = 0; while (x < g) { x *= f; n++; } return { q: 'Vad skriver programmet ut?' + kod('x = ' + s + '\nn = 0\nwhile x < ' + g + ':\n    x = x * 2\n    n = n + 1\nprint(n)'), a: n, l: 'x fördubblas: ' + Array.from({ length: n + 1 }, function (_, i) { return s * Math.pow(2, i); }).join(', ') + '. Det krävs ' + n + ' varv.' }; },
    function () { var n = R(4, 8); var s = 0; for (var i = 1; i <= n; i++) s += i * i; return { q: 'Vad skriver programmet ut?' + kod('s = 0\nfor i in range(1, ' + (n + 1) + '):\n    s = s + i**2\nprint(s)'), a: s, l: '$1^2 + 2^2 + \\ldots + ' + n + '^2 = ' + s + '$' }; }]
  ],
  f: ['<code>if</code> / <code>elif</code> / <code>else</code> – indrag med 4 mellanslag', '<code>for i in range(a, b)</code> ger $a, a+1, \\ldots, b-1$', '<code>while villkor:</code> upprepas så länge villkoret är sant', '<code>==</code> jämför, <code>=</code> tilldelar'],
  o: { 'villkor': 'Ett påstående som är sant eller falskt och styr vad programmet gör.', 'loop': 'En del av ett program som upprepas.', 'indrag': 'Mellanslag i början av raden som visar vilka rader som hör ihop.', 'range': 'Python-funktion som ger en följd av heltal.' }
});

L({
  id: '7.3', t: 'Lösa matteproblem med kod', ak: 9, lgr: ['A3', 'P1'], m: 'euklides',
  ing: 'Nu använder du programmering som ett verktyg: egna funktioner, primtalstest, ekvationer som löses genom att pröva och simuleringar av slump.',
  g: `<h3>Egna funktioner</h3>
<p>Med <code>def</code> kan du skapa en egen funktion – precis som $f(x)$ i matematiken:</p>
<pre class="kodvisning">def f(x):
    return 3*x + 2

print(f(4))        # 14</pre>
<h3>Primtalstest</h3>
<pre class="kodvisning">def ar_primtal(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True</pre>
<h3>Euklides algoritm</h3>
<pre class="kodvisning">def sgd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(sgd(84, 36))   # 12</pre>
<h3>Simulering</h3>
<p>Med <code>random</code> kan datorn slå tärning tusentals gånger:</p>
<pre class="kodvisning">import random
sexor = 0
for i in range(6000):
    if random.randint(1, 6) == 6:
        sexor = sexor + 1
print(sexor / 6000)   # nära 1/6</pre>`,
  ex: [
    { q: 'Vad skriver programmet ut?' + kod('def g(x):\n    return x**2 - 1\n\nprint(g(5))'), l: '$5^2 - 1 = 24$' },
    { q: 'Hur kan man med kod hitta ett heltal $x$ så att $x^2 + x = 132$?', l: 'Pröva alla x i en loop: <code>for x in range(100): if x**2 + x == 132: print(x)</code> ger 11.' }
  ],
  py: {
    kod: 'import random\n\ndef sgd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\nprint("SGD(84, 36) =", sgd(84, 36))\n\n# Simulera 6000 tärningskast\nsexor = 0\nfor i in range(6000):\n    if random.randint(1, 6) == 6:\n        sexor += 1\nprint("Andel sexor:", sexor / 6000)',
    upp: [
      { t: 'Skriv funktionen <code>ar_primtal(n)</code> som returnerar <code>True</code> om n är ett primtal och annars <code>False</code>.', kod: 'def ar_primtal(n):\n    # skriv din kod här\n    return False\n\nprint(ar_primtal(7), ar_primtal(9))', test: 'assert ar_primtal(2) and ar_primtal(13) and ar_primtal(97), "2, 13 och 97 är primtal"\nassert not ar_primtal(1) and not ar_primtal(9) and not ar_primtal(91), "1, 9 och 91 är inte primtal"' },
      { t: 'Skriv funktionen <code>f(x)</code> som returnerar $x^2 - 5x + 6$. Använd sedan en loop för att hitta alla heltal x mellan −10 och 10 där $f(x) = 0$ och spara dem i listan <code>nollor</code>.', kod: 'def f(x):\n    return 0  # ändra här\n\nnollor = []\nfor x in range(-10, 11):\n    pass  # lägg till x i listan om f(x) == 0: nollor.append(x)\nprint(nollor)', test: 'assert f(0) == 6 and f(1) == 2, "kontrollera formeln i f"\nassert sorted(nollor) == [2, 3], "nollställena ska vara 2 och 3"' },
      { t: 'Simulera 10 000 kast med två tärningar och räkna hur ofta summan blir 7. Spara andelen (ett tal mellan 0 och 1) i variabeln <code>andel</code>. (Den teoretiska sannolikheten är 1/6.)', kod: 'import random\nantal = 0\nfor i in range(10000):\n    pass  # slå två tärningar och räkna summa 7\nandel = antal / 10000\nprint(andel)', test: 'assert 0.14 < andel < 0.195, "andelen borde ligga nära 1/6 ≈ 0,167"' }
    ]
  },
  ov: [
    [function () { var k = R(2, 5), m = R(1, 9), x = R(2, 9); return { q: 'Vad skriver programmet ut?' + kod('def f(x):\n    return ' + k + '*x + ' + m + '\n\nprint(f(' + x + '))'), a: k * x + m, l: '$f(' + x + ') = ' + k + '\\cdot ' + x + ' + ' + m + ' = ' + (k * x + m) + '$' }; },
    function () { var x = R(2, 8); return { q: 'Vad skriver programmet ut?' + kod('def g(x):\n    return x**2 - 1\n\nprint(g(' + x + '))'), a: x * x - 1, l: '$' + x + '^2 - 1 = ' + (x * x - 1) + '$' }; }],
    [function () { var a = R(2, 9) * R(2, 6), b = R(2, 9) * R(2, 6); return { q: 'Vad skriver programmet ut? (Euklides algoritm)' + kod('def sgd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\nprint(sgd(' + a + ', ' + b + '))'), a: gcd(a, b), l: 'Funktionen räknar ut SGD(' + a + ', ' + b + ') = ' + gcd(a, b) + '.' }; },
    function () { var x = R(3, 15), c = x * x + x; return { q: 'Vad skriver programmet ut?' + kod('for x in range(1, 50):\n    if x**2 + x == ' + c + ':\n        print(x)'), a: x, l: 'Programmet prövar x tills $x^2 + x = ' + c + '$: $' + x + '^2 + ' + x + ' = ' + c + '$' }; }],
    [function () { var n = R(20, 50); var c = 0; for (var i = 2; i <= n; i++) if (arPrimtal(i)) c++; return { q: 'Funktionen <code>ar_primtal</code> fungerar som i genomgången. Vad skriver programmet ut?' + kod('antal = 0\nfor n in range(2, ' + (n + 1) + '):\n    if ar_primtal(n):\n        antal = antal + 1\nprint(antal)'), a: c, l: 'Det finns ' + c + ' primtal mellan 2 och ' + n + '.' }; },
    function () { return { q: 'Ett program simulerar 600 tärningskast och räknar antalet sexor. Vilket resultat är mest troligt?', alt: ['ungefär 100', 'exakt 100', 'ungefär 300', 'ungefär 60'], blanda: false, a: 'ungefär 100', l: 'Förväntat antal: $600/6 = 100$, men slumpen gör att det sällan blir exakt 100.' }; }]
  ],
  f: ['<code>def namn(x): return ...</code> skapar en funktion', 'Pröva systematiskt med en loop för att lösa ekvationer', 'Simulering: upprepa ett slumpförsök många gånger med <code>random</code>'],
  o: { 'funktion (programmering)': 'En namngiven del av ett program som kan ta emot värden och returnera ett resultat.', 'simulering': 'Att efterlikna ett slumpförsök många gånger med datorns hjälp.', 'return': 'Python-ord som skickar tillbaka ett värde från en funktion.' }
});

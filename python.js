/* python.js – kör riktig Python i webbläsaren med Pyodide (laddas först när eleven trycker på Kör). */
'use strict';
var PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
var pyInstans = null, pyLaddning = null;

function laddaPython(status) {
  if (pyInstans) return Promise.resolve(pyInstans);
  if (!pyLaddning) {
    if (status) status('⏳ Laddar Python … (första gången kan det ta 10–20 sekunder)');
    pyLaddning = new Promise(function (ok, fel) {
      var s = document.createElement('script');
      s.src = PYODIDE_URL;
      s.onload = function () {
        window.loadPyodide().then(function (py) { pyInstans = py; ok(py); }, fel);
      };
      s.onerror = function () { pyLaddning = null; fel(new Error('Kunde inte ladda Python. Kontrollera internetanslutningen.')); };
      document.head.appendChild(s);
    });
  }
  return pyLaddning;
}

function rensaPyFel(msg) {
  var rader = String(msg).trim().split('\n').filter(function (r) { return r.trim(); });
  var sista = rader[rader.length - 1] || msg;
  var radnr = null;
  for (var i = rader.length - 1; i >= 0; i--) { var m = rader[i].match(/File "<exec>", line (\d+)/); if (m) { radnr = m[1]; break; } }
  var ov = {
    'SyntaxError': 'Syntaxfel – något är felskrivet (kolon, parentes eller citattecken?)',
    'IndentationError': 'Fel indrag – kontrollera mellanslagen i början av raderna',
    'NameError': 'Okänt namn – är variabeln stavad rätt och skapad innan den används?',
    'TypeError': 'Typfel – du blandar t.ex. text och tal',
    'ZeroDivisionError': 'Division med noll',
    'AssertionError': 'Inte rätt än'
  };
  var typ = (sista.match(/^(\w+Error)/) || [])[1];
  var text = typ && ov[typ] ? ov[typ] + (sista.indexOf(':') > 0 ? ': ' + sista.slice(sista.indexOf(':') + 1).trim() : '') : sista;
  return (radnr && typ !== 'AssertionError' ? 'Rad ' + radnr + ': ' : '') + text;
}

function korPython(kod, test, status) {
  return laddaPython(status).then(function (py) {
    var ut = '';
    py.setStdout({ batched: function (s) { ut += s + '\n'; } });
    py.setStderr({ batched: function (s) { ut += s + '\n'; } });
    var g = py.globals.get('dict')();
    var res = Promise.resolve()
      .then(function () { return py.runPythonAsync(kod, { globals: g }); })
      .then(function () { return test ? py.runPythonAsync(test, { globals: g }) : null; })
      .then(function () { return { ut: ut, ok: true }; }, function (e) { return { ut: ut, ok: false, fel: rensaPyFel(e.message || e) }; });
    return res.then(function (r) { try { g.destroy(); } catch (e) { } return r; });
  });
}

function pyRedigerare(behallare, startkod, test, uppgiftsText) {
  var d = document.createElement('div');
  if (test) d.className = 'uppdrag';
  d.innerHTML = (uppgiftsText ? '<p><b>Uppdrag:</b> ' + uppgiftsText + '</p>' : '') +
    '<textarea class="kod" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>' +
    '<div><button class="knapp" type="button" data-k="kor">▶ ' + (test ? 'Kör och rätta' : 'Kör') + '</button>' +
    '<button class="knapp ljus" type="button" data-k="aterstall">Återställ koden</button></div>' +
    '<pre class="pyut">Tryck på ▶ för att köra koden.</pre>';
  behallare.appendChild(d);
  var ta = d.querySelector('textarea'), ut = d.querySelector('pre');
  ta.value = startkod;
  ta.rows = Math.max(6, startkod.split('\n').length + 2);
  ta.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      var a = ta.selectionStart, b = ta.selectionEnd;
      ta.value = ta.value.slice(0, a) + '    ' + ta.value.slice(b);
      ta.selectionStart = ta.selectionEnd = a + 4;
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); kor(); }
  });
  function status(t) { ut.className = 'pyut'; ut.textContent = t; }
  function kor() {
    status('⏳ Kör …');
    korPython(ta.value, test, status).then(function (r) {
      var text = r.ut || '';
      if (r.ok) {
        ut.className = 'pyut';
        ut.textContent = (text || '(programmet skrev inte ut något)') + (test ? '\n✅ Rätt! Uppdraget är klart.' : '');
      } else {
        ut.className = 'pyut fel';
        ut.textContent = text + (test && /Inte rätt/.test(r.fel) ? '❌ ' : '⚠️ ') + r.fel;
      }
    }, function (e) { ut.className = 'pyut fel'; ut.textContent = '⚠️ ' + e.message; });
  }
  d.querySelector('[data-k=kor]').addEventListener('click', kor);
  d.querySelector('[data-k=aterstall]').addEventListener('click', function () { ta.value = startkod; status('Koden är återställd.'); });
}

window.pyLektion = function (el, py) {
  el.innerHTML = '<p>Här kör du <b>riktig Python</b> direkt i webbläsaren. Ändra koden och tryck på <b>Kör</b> (eller Ctrl+Enter). Tab-tangenten ger fyra mellanslag.</p>';
  pyRedigerare(el, py.kod, null, null);
  if (py.upp && py.upp.length) {
    var h = document.createElement('h3'); h.textContent = 'Uppdrag'; el.appendChild(h);
    py.upp.forEach(function (u) { pyRedigerare(el, u.kod, u.test, u.t); });
    tex(el);
  }
};

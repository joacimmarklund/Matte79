/* kurs.js – motorn i kursen "Matematik åk 7–9".
   Innehåller: hjälpfunktioner, rättning, framsteg, ritverktyg, interaktiva laborationer,
   övningsmotor, prov, utskrift och sidrendering. Lektionsinnehållet ligger i data-m1.js … data-m7.js. */
'use strict';

/* ---------- Kursens struktur ---------- */
var LEKTIONER = [];
function L(o) { LEKTIONER.push(o); }

var MODULER = [
  { n: 1, t: 'Tal och beräkningar', f: '#2563eb', ikon: '🔢', b: 'Talsystem, negativa tal, bråk, decimaltal, potenser, rötter och primtal.' },
  { n: 2, t: 'Algebra', f: '#7c3aed', ikon: '🔤', b: 'Variabler, uttryck, formler, ekvationer, olikheter och ekvationssystem.' },
  { n: 3, t: 'Geometri', f: '#0d9488', ikon: '📐', b: 'Vinklar, figurer och kroppar, area, volym, skala, Pythagoras sats och symmetri.' },
  { n: 4, t: 'Samband och förändring', f: '#ea580c', ikon: '📈', b: 'Procent, ränta, proportionalitet, koordinatsystem och funktioner.' },
  { n: 5, t: 'Sannolikhet och statistik', f: '#db2777', ikon: '🎲', b: 'Sannolikhet, kombinatorik, träddiagram, lägesmått, spridning och risker.' },
  { n: 6, t: 'Problemlösning och modellering', f: '#16a34a', ikon: '🧩', b: 'Strategier, matematisk modellering, Fermiproblem och projekt.' },
  { n: 7, t: 'Programmering och algoritmer', f: '#475569', ikon: '🐍', b: 'Algoritmer och Python: variabler, villkor, loopar och funktioner.' }
];

/* Lgr22, åk 7–9 – förkortade, egna sammanfattningar av punkterna i det centrala innehållet.
   Se Skolverkets kursplan i matematik för exakta formuleringar. */
var LGR = {
  T1: ['Taluppfattning', 'De reella talen, deras egenskaper och användning'],
  T2: ['Taluppfattning', 'Talsystemens och talens historiska utveckling'],
  T3: ['Taluppfattning', 'Tal i bråk-, decimal- och procentform, potenser, grundpotensform och negativa tal'],
  T4: ['Taluppfattning', 'Beräkningsmetoder: huvudräkning, överslag, skriftliga metoder, digitala verktyg och rimlighet'],
  A1: ['Algebra', 'Variabelbegreppet, algebraiska uttryck, formler, ekvationer och olikheter'],
  A2: ['Algebra', 'Metoder för att lösa ekvationer'],
  A3: ['Algebra', 'Algoritmer och programmering för att lösa matematiska problem'],
  G1: ['Geometri', 'Geometriska objekt och deras egenskaper'],
  G2: ['Geometri', 'Avbildning och konstruktion, skala, likformighet, kongruens och symmetri'],
  G3: ['Geometri', 'Omkrets, area och volym samt enheter och enhetsbyten'],
  G4: ['Geometri', 'Geometriska satser och formler samt behovet av argumentation'],
  S1: ['Sannolikhet och statistik', 'Likformig och olikformig sannolikhet, kombinatorik och flerstegsförsök'],
  S2: ['Sannolikhet och statistik', 'Tabeller, diagram, lägesmått och spridningsmått'],
  S3: ['Sannolikhet och statistik', 'Risker och chanser samt kritisk granskning av statistik'],
  F1: ['Samband och förändring', 'Procent, förändringsfaktor, ränta och lån'],
  F2: ['Samband och förändring', 'Proportionalitet'],
  F3: ['Samband och förändring', 'Funktioner, räta linjens ekvation och grafer'],
  P1: ['Problemlösning', 'Strategier för problemlösning i vardagliga och matematiska situationer'],
  P2: ['Problemlösning', 'Matematisk modellering och att formulera frågor']
};

var HJALTAR_NAMN = {
  pythagoras: 'Pythagoras', euklides: 'Euklides', arkimedes: 'Arkimedes', hypatia: 'Hypatia',
  brahmagupta: 'Brahmagupta', alkhwarizmi: 'al-Khwarizmi', fibonacci: 'Fibonacci', descartes: 'René Descartes',
  pascal: 'Blaise Pascal', euler: 'Leonhard Euler', gauss: 'Carl Friedrich Gauss', lovelace: 'Ada Lovelace',
  nightingale: 'Florence Nightingale', kovalevskaja: 'Sofia Kovalevskaja'
};

/* ---------- Slump och formatering ---------- */
function R(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function RN(a, b) { var v; do { v = R(a, b); } while (v === 0); return v; }
function P(a) { return a[Math.floor(Math.random() * a.length)]; }
function SH(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
function rund(x, d) { var f = Math.pow(10, d); return Math.round(x * f + (x >= 0 ? 1e-9 : -1e-9)) / f; }
function arPrimtal(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
function primfaktorer(n) { var f = [], p = 2; while (n > 1) { while (n % p === 0) { f.push(p); n /= p; } p++; } return f; }
/* text: 3,5  −2  12 000 */
function fmt(x, d) {
  if (d === undefined) d = 6;
  var v = rund(x, d);
  if (Object.is(v, -0)) v = 0;
  var s = Math.abs(v) >= 1e15 ? v.toExponential(4) : String(v);
  if (/e/.test(s)) s = v.toFixed(Math.min(d, 12)).replace(/\.?0+$/, '');
  var neg = s.charAt(0) === '-'; if (neg) s = s.slice(1);
  var del = s.split('.'), i = del[0];
  if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + i + (del[1] !== undefined ? ',' + del[1] : '');
}
/* för KaTeX: 3{,}5  -2  12\,000 */
function fm(x, d) { return fmt(x, d).replace(/,/g, '{,}').replace(/−/g, '-').replace(/ /g, '\\,'); }
/* tal i parentes om negativt (för KaTeX) */
function pn(x, d) { return x < 0 ? '(' + fm(x, d) + ')' : fm(x, d); }
/* förkortat bråk för KaTeX */
function fr(a, b) {
  if (b < 0) { a = -a; b = -b; }
  var g = gcd(a, b) || 1; a /= g; b /= g;
  if (b === 1) return String(a);
  return (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{' + b + '}';
}
/* förkortat bråk som text a/b */
function frt(a, b) {
  if (b < 0) { a = -a; b = -b; }
  var g = gcd(a, b) || 1; a /= g; b /= g;
  return b === 1 ? String(a) : a + '/' + b;
}
/* koefficient framför variabel: 1x → x, -1x → -x */
function ko(k, v, forst) {
  var s;
  if (k === 0) return forst ? '0' : '';
  if (k === 1) s = v; else if (k === -1) s = '-' + v; else s = k + v;
  if (!forst && k > 0) s = '+' + s;
  return s;
}
/* linjärt uttryck kx+m som text (KaTeX-vänligt) */
function lin(k, m, v) {
  v = v || 'x';
  var s = k === 0 ? '' : ko(k, v, true);
  if (m !== 0) s += (s === '' ? String(m) : (m > 0 ? '+' + m : String(m)));
  return s === '' ? '0' : s;
}
var F = { bl: '#2563eb', rd: '#dc2626', gr: '#16a34a', or: '#ea580c', li: '#7c3aed', gra: '#64748b', ye: '#eab308', tu: '#0d9488', ro: '#db2777', mork: '#0f172a' };

/* ---------- Tolkning av svar ---------- */
function rensa(s) { return String(s).trim().replace(/−|–/g, '-').replace(/ /g, ' '); }
function parseNum(s) {
  s = rensa(s).toLowerCase();
  if (s === '') return NaN;
  s = s.replace(/^[a-zåäö]\s*=\s*/, '');
  s = s.replace(/^ca\.?\s*/, '').replace(/^≈\s*/, '');
  s = s.replace(/\s*(kr|kronor|cm²|cm2|cm³|cm3|mm²|mm2|dm²|dm2|dm³|dm3|m²|m2|m³|m3|km²|km2|km\/h|m\/s|km|cm|mm|dm|m|g|kg|hg|ton|liter|l|ml|dl|cl|st|stycken|%|‰|°|grader|procent|promille|år|dagar|dag|timmar|h|min|minuter|sekunder|s|personer|sätt|elever)\.?$/, '');
  s = s.replace(/(\d)\s+(?=\d{3}(?!\d))/g, '$1');
  s = s.trim();
  var m = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) { var hel = +m[1]; var v = Math.abs(hel) + (+m[2]) / (+m[3]); return hel < 0 ? -v : v; }
  s = s.replace(/\s+/g, '').replace(/,/g, '.');
  m = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
  if (m) return (+m[2]) === 0 ? NaN : (+m[1]) / (+m[2]);
  if (/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/.test(s)) return parseFloat(s);
  m = s.match(/^(-?\d*\.?\d+)(?:\*|·|x|×|⋅)10\^\(?(-?\d+)\)?$/);
  if (m) return (+m[1]) * Math.pow(10, +m[2]);
  m = s.match(/^10\^\(?(-?\d+)\)?$/);
  if (m) return Math.pow(10, +m[1]);
  m = s.match(/^(-?\d+)\^(\d+)$/);
  if (m) return Math.pow(+m[1], +m[2]);
  return NaN;
}
function antalDecimaler(raw) {
  var s = rensa(raw).replace(/\s+/g, '');
  var m = s.match(/[.,](\d+)/);
  return m && !/\//.test(s) ? m[1].length : 0;
}
function numLika(u, a, tol, tolf, raw) {
  if (tolf) return u > 0 && u >= a / tolf && u <= a * tolf;
  var t = tol !== undefined ? tol : 1e-9 * Math.max(1, Math.abs(a));
  if (Math.abs(u - a) <= t + 1e-12) return true;
  var d = antalDecimaler(raw || '');
  if (tol === undefined && d >= 2 && Math.abs(u - a) <= 0.5 * Math.pow(10, -d) + 1e-12) return true;
  return false;
}
/* Bråk: "3/4", "-3/4", "2", "1 1/2" → {n,d} */
function parseBrak(s) {
  s = rensa(s).replace(/,/g, '.');
  var m = s.match(/^(-?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) { var d = +m[4], n = (+m[2]) * d + (+m[3]); return { n: m[1] ? -n : n, d: d, blandad: true, fd: +m[3] }; }
  m = s.match(/^(-?)\s*(\d+)\s*\/\s*(-?\d+)$/);
  if (m) { var nn = +m[2], dd = +m[3]; if (m[1]) nn = -nn; if (dd < 0) { nn = -nn; dd = -dd; } return dd === 0 ? null : { n: nn, d: dd }; }
  m = s.match(/^(-?\d+)$/);
  if (m) return { n: +m[1], d: 1 };
  return null;
}
/* Uttryck: liten tolk med implicit multiplikation, ^ och parenteser */
function tokenisera(s) {
  s = rensa(s).toLowerCase().replace(/·|×|⋅|\*/g, '*').replace(/:/g, '/').replace(/,/g, '.').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '');
  var t = [], i = 0;
  while (i < s.length) {
    var c = s[i];
    if (/[0-9.]/.test(c)) { var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; t.push({ t: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue; }
    if (/[a-zåäö]/.test(c)) { t.push({ t: 'v', v: c }); i++; continue; }
    if ('+-*/^()'.indexOf(c) >= 0) { t.push({ t: c }); i++; continue; }
    return null;
  }
  var ut = [];
  for (var k = 0; k < t.length; k++) {
    var a = ut[ut.length - 1], b = t[k];
    if (a && (a.t === 'n' || a.t === 'v' || a.t === ')') && (b.t === 'n' || b.t === 'v' || b.t === '(')) {
      if (!(a.t === 'n' && b.t === 'n')) ut.push({ t: '*' });
    }
    ut.push(b);
  }
  return ut;
}
function parseExpr(str) {
  var t = tokenisera(str); if (!t || !t.length) return null;
  var i = 0;
  function titta() { return t[i]; }
  function expr() { var f = term(); while (titta() && (titta().t === '+' || titta().t === '-')) { var op = t[i++].t, g = term(); f = (function (f, g, op) { return function (e) { return op === '+' ? f(e) + g(e) : f(e) - g(e); }; })(f, g, op); } return f; }
  function term() { var f = unar(); while (titta() && (titta().t === '*' || titta().t === '/')) { var op = t[i++].t, g = unar(); f = (function (f, g, op) { return function (e) { return op === '*' ? f(e) * g(e) : f(e) / g(e); }; })(f, g, op); } return f; }
  function unar() { if (titta() && titta().t === '-') { i++; var f = unar(); return function (e) { return -f(e); }; } if (titta() && titta().t === '+') { i++; return unar(); } return potens(); }
  function potens() { var b = prim(); if (titta() && titta().t === '^') { i++; var ex = unar(); return function (e) { return Math.pow(b(e), ex(e)); }; } return b; }
  function prim() {
    var x = t[i++]; if (!x) throw 0;
    if (x.t === 'n') return function () { return x.v; };
    if (x.t === 'v') return function (e) { return e[x.v]; };
    if (x.t === '(') { var f = expr(); if (!titta() || titta().t !== ')') throw 0; i++; return f; }
    throw 0;
  }
  try { var f = expr(); if (i !== t.length) return null; return f; } catch (e) { return null; }
}
function antalTermer(s) {
  var t = tokenisera(s); if (!t) return 99;
  var n = 1, djup = 0;
  for (var i = 0; i < t.length; i++) {
    if (t[i].t === '(') djup++; else if (t[i].t === ')') djup--;
    else if ((t[i].t === '+' || t[i].t === '-') && djup === 0 && i > 0 && ['*', '/', '^', '('].indexOf(t[i - 1].t) < 0) n++;
  }
  return n;
}
function uttrLika(u, a) {
  var fu = parseExpr(u), fa = parseExpr(a);
  if (!fu || !fa) return null;
  var vars = 'abcdefghijklmnopqrstuvwxyzåäö'.split('');
  for (var k = 0; k < 6; k++) {
    var e = {}; vars.forEach(function (v, j) { e[v] = 0.37 + ((k * 7 + j * 3) % 11) * 0.41 - 1.9; });
    var va = fa(e), vu = fu(e);
    if (!isFinite(va)) continue;
    if (!isFinite(vu) || Math.abs(vu - va) > 1e-7 * Math.max(1, Math.abs(va))) return false;
  }
  return true;
}
function rensaUttr(s) { return rensa(s).replace(/^\s*(y|f\(x\)|[a-z])\s*=\s*/i, ''); }

/* ---------- Normalisering och rättning av en uppgift ---------- */
function normUppg(p) {
  if (!p.typ) {
    if (p.alt) p.typ = 'val';
    else if (Array.isArray(p.a)) p.typ = 'multi';
    else if (typeof p.a === 'number') p.typ = 'num';
    else p.typ = 'text';
  }
  return p;
}
function kolla(p, v) {
  var u, i;
  switch (p.typ) {
    case 'num':
      u = parseNum(v);
      if (isNaN(u)) return { ok: false, msg: 'Skriv svaret som ett tal, till exempel 12, 3,5 eller 3/4.' };
      return { ok: numLika(u, p.a, p.tol, p.tolf, v) };
    case 'multi':
      for (i = 0; i < p.a.length; i++) {
        u = parseNum(v[i]);
        if (isNaN(u)) return { ok: false, msg: 'Fyll i alla rutor med tal.' };
        if (!numLika(u, p.a[i], p.tol, p.tolf, v[i])) return { ok: false };
      }
      return { ok: true };
    case 'val':
      if (v === null || v === undefined) return { ok: false, msg: 'Välj ett alternativ.' };
      return { ok: String(v) === String(p.a) };
    case 'text':
      var n = function (s) { return rensa(s).toLowerCase().replace(/\s+/g, '').replace(/,/g, '.'); };
      return { ok: [].concat(p.a).some(function (x) { return n(x) === n(v); }) };
    case 'uttr':
      var s = rensaUttr(v);
      if (!s) return { ok: false, msg: 'Skriv ett uttryck.' };
      var lik = uttrLika(s, p.a);
      if (lik === null) return { ok: false, msg: 'Jag kan inte läsa uttrycket. Skriv till exempel 3x+2 eller 2(x-1).' };
      if (!lik) return { ok: false };
      if (p.faktor && s.indexOf('(') < 0) return { ok: false, msg: 'Rätt värde – men skriv uttrycket i faktoriserad form, med parentes.' };
      if (p.forenkla && ((s.indexOf('(') >= 0 && String(p.a).indexOf('(') < 0) || antalTermer(s) > antalTermer(p.a))) return { ok: false, msg: 'Rätt värde – men uttrycket kan förenklas mer.' };
      return { ok: true };
    case 'brak':
      var b = parseBrak(v);
      if (!b) { u = parseNum(v); if (!isNaN(u) && Math.abs(u - p.a[0] / p.a[1]) < 1e-9) return { ok: false, msg: 'Rätt värde – men svara i bråkform, till exempel 3/4.' }; return { ok: false, msg: 'Skriv svaret i bråkform, till exempel 3/4 eller 1 1/2.' }; }
      if (b.n * p.a[1] !== p.a[0] * b.d) return { ok: false };
      if (b.blandad ? gcd(b.fd, b.d) !== 1 : gcd(b.n, b.d) !== 1) return { ok: false, msg: 'Rätt värde – men förkorta så långt det går.' };
      return { ok: true };
    case 'gpf':
      var m = rensa(v).replace(/\s+/g, '').replace(/,/g, '.').match(/^(-?\d+(?:\.\d+)?)(?:\*|·|x|×|⋅)10\^\(?(-?\d+)\)?$/i);
      if (!m) { u = parseNum(v); if (!isNaN(u) && numLika(u, p.a, undefined, undefined, v)) return { ok: false, msg: 'Rätt värde – men skriv det i grundpotensform, till exempel 4,5·10^3.' }; return { ok: false, msg: 'Skriv i grundpotensform, till exempel 4,5·10^3 (använd ^ för exponenten).' }; }
      var man = +m[1], ex = +m[2];
      if (Math.abs(man) < 1 || Math.abs(man) >= 10) return { ok: false, msg: 'I grundpotensform ska talet framför 10-potensen vara minst 1 och mindre än 10.' };
      return { ok: Math.abs(man * Math.pow(10, ex) - p.a) <= 1e-9 * Math.abs(p.a) };
    case 'faktor':
      var delar = rensa(v).replace(/\s+/g, '').split(/\*|·|x|×|⋅/i), prod = 1, allaPrim = true;
      for (i = 0; i < delar.length; i++) {
        var mm = delar[i].match(/^(\d+)(?:\^(\d+))?$/);
        if (!mm) return { ok: false, msg: 'Skriv faktorerna med gångertecken, till exempel 2·2·3 eller 2^2·3.' };
        var bas = +mm[1], e = mm[2] ? +mm[2] : 1;
        if (!arPrimtal(bas)) allaPrim = false;
        prod *= Math.pow(bas, e);
      }
      if (prod !== p.a) return { ok: false };
      if (!allaPrim) return { ok: false, msg: 'Produkten stämmer, men alla faktorer måste vara primtal.' };
      return { ok: true };
    case 'olik':
      var s2 = rensa(v).replace(/\s+/g, '').replace(/≤|=</g, '<=').replace(/≥|=>/g, '>=').toLowerCase();
      var vand = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
      var m1 = s2.match(/^x(<=|>=|<|>)(.+)$/), m2 = s2.match(/^(.+?)(<=|>=|<|>)x$/), op, tal;
      if (m1) { op = m1[1]; tal = parseNum(m1[2]); } else if (m2) { op = vand[m2[2]]; tal = parseNum(m2[1]); }
      else return { ok: false, msg: 'Skriv till exempel x<5 eller x>=-2 (≥ skrivs >=).' };
      if (isNaN(tal)) return { ok: false, msg: 'Jag kan inte läsa talet i olikheten.' };
      return { ok: op === p.a.op && Math.abs(tal - p.a.v) < 1e-9 + (antalDecimaler(String(tal)) >= 2 ? 0.006 : 0) };
  }
  return { ok: false };
}
/* Svaret som text (för facit och "visa svar") */
function svarText(p) {
  switch (p.typ) {
    case 'num': return p.as || fmt(p.a) + (p.enh ? ' ' + p.enh : '');
    case 'multi': return p.as || p.f.map(function (f, i) { return f + ' = ' + fmt(p.a[i]); }).join(', ');
    case 'brak': return p.as || '$' + fr(p.a[0], p.a[1]) + '$';
    case 'uttr': return p.as || '$' + p.a.replace(/\*/g, '\\cdot ') + '$';
    case 'olik': return p.as || '$x ' + ({ '<': '<', '>': '>', '<=': '\\le', '>=': '\\ge' })[p.a.op] + ' ' + fm(p.a.v) + '$';
    case 'gpf': return p.as || fmt(p.a);
    default: return p.as || String([].concat(p.a)[0]);
  }
}
var TIPS_TYP = {
  num: 'Decimaltal skrivs med komma eller punkt. Bråk skrivs som 3/4.',
  brak: 'Svara med ett förkortat bråk, till exempel 3/4, −2/5 eller 1 1/2.',
  uttr: 'Skriv till exempel 3x+2, 2(x−1) eller x^2 (^ betyder upphöjt till).',
  gpf: 'Skriv till exempel 4,5·10^3 eller 4,5*10^3.',
  faktor: 'Skriv till exempel 2·2·3·5 eller 2^2·3·5.',
  olik: 'Skriv till exempel x<5, x>-2 eller x>=3.'
};

/* ---------- Framsteg (sparas lokalt i webbläsaren) ---------- */
var LS = 'matte79_v1';
function las() { try { var d = JSON.parse(localStorage.getItem(LS)); if (d && d.lek) return d; } catch (e) { } return { lek: {}, prov: {} }; }
function spara(d) { try { localStorage.setItem(LS, JSON.stringify(d)); } catch (e) { } }
function registrera(id, niva) { var d = las(); var l = d.lek[id] || (d.lek[id] = { r: [0, 0, 0] }); l.r[niva]++; spara(d); }
function status(id) {
  var l = las().lek[id]; if (!l) return 0;
  var r = l.r;
  if (r[0] >= 3 && r[1] >= 2) return r[2] >= 1 ? 3 : 2;
  return (r[0] + r[1] + r[2]) > 0 ? 1 : 0;
}
var STATUS_IKON = ['○', '◐', '●', '★'];
var STATUS_TEXT = ['Inte påbörjad', 'Påbörjad', 'Klar', 'Klar med utmaning'];
function sparaProv(nyckel, poang, max) {
  var d = las(); var g = d.prov[nyckel];
  if (!g || poang / max > g.p / g.m) d.prov[nyckel] = { p: poang, m: max, t: Date.now() };
  spara(d);
}

/* ---------- KaTeX ---------- */
function tex(el) {
  if (el && window.renderMathInElement) {
    try {
      window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
    } catch (e) { }
  }
}

/* ---------- Ritverktyg för laborationer ---------- */
function mkH(c, W, H) {
  var h = { c: c, W: W, H: H, x0: -10, x1: 10, y0: -10, y1: 10 };
  h.vy = function (x0, x1, y0, y1) { h.x0 = x0; h.x1 = x1; h.y0 = y0; h.y1 = y1; };
  h.X = function (x) { return (x - h.x0) / (h.x1 - h.x0) * W; };
  h.Y = function (y) { return H - (y - h.y0) / (h.y1 - h.y0) * H; };
  h.rut = function (sx, sy, etiketter) {
    sx = sx || 1; sy = sy || sx; if (etiketter === undefined) etiketter = true;
    c.save(); c.lineWidth = 1; c.strokeStyle = '#e8edf3';
    var x, y;
    for (x = Math.ceil(h.x0 / sx) * sx; x <= h.x1 + 1e-9; x += sx) { c.beginPath(); c.moveTo(h.X(x), 0); c.lineTo(h.X(x), H); c.stroke(); }
    for (y = Math.ceil(h.y0 / sy) * sy; y <= h.y1 + 1e-9; y += sy) { c.beginPath(); c.moveTo(0, h.Y(y)); c.lineTo(W, h.Y(y)); c.stroke(); }
    c.strokeStyle = '#64748b'; c.lineWidth = 1.5;
    if (h.y0 <= 0 && h.y1 >= 0) { c.beginPath(); c.moveTo(0, h.Y(0)); c.lineTo(W, h.Y(0)); c.stroke(); }
    if (h.x0 <= 0 && h.x1 >= 0) { c.beginPath(); c.moveTo(h.X(0), 0); c.lineTo(h.X(0), H); c.stroke(); }
    if (etiketter) {
      c.fillStyle = '#64748b'; c.font = '11px system-ui';
      var ay = (h.y0 <= 0 && h.y1 >= 0) ? h.Y(0) : H - 2, ax = (h.x0 <= 0 && h.x1 >= 0) ? h.X(0) : 2;
      c.textAlign = 'center'; c.textBaseline = 'top';
      for (x = Math.ceil(h.x0 / sx) * sx; x <= h.x1 + 1e-9; x += sx) if (Math.abs(x) > 1e-9) c.fillText(fmt(x, 3), h.X(x), Math.min(ay + 3, H - 13));
      c.textAlign = 'right'; c.textBaseline = 'middle';
      for (y = Math.ceil(h.y0 / sy) * sy; y <= h.y1 + 1e-9; y += sy) if (Math.abs(y) > 1e-9) c.fillText(fmt(y, 3), Math.max(ax - 4, 24), h.Y(y));
    }
    c.restore();
  };
  h.fn = function (f, col, w, xa, xb) {
    col = col || F.bl; w = w || 2.5; xa = xa === undefined ? h.x0 : xa; xb = xb === undefined ? h.x1 : xb;
    c.save(); c.beginPath(); var forst = true;
    for (var i = 0; i <= 500; i++) {
      var x = xa + (xb - xa) * i / 500, y = f(x);
      if (!isFinite(y)) { forst = true; continue; }
      var py = h.Y(y); if (py < -2000 || py > H + 2000) { forst = true; continue; }
      if (forst) c.moveTo(h.X(x), py); else c.lineTo(h.X(x), py); forst = false;
    }
    c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.restore();
  };
  h.pk = function (x, y, col, lbl, r) { h.cir(h.X(x), h.Y(y), r || 5, col || F.rd); if (lbl) h.T(lbl, h.X(x) + 8, h.Y(y) - 8, { c: col || F.rd, f: 'bold 13px system-ui' }); };
  h.lin = function (x1, y1, x2, y2, col, w, streck) { h.L(h.X(x1), h.Y(y1), h.X(x2), h.Y(y2), col, w, streck); };
  h.L = function (x1, y1, x2, y2, col, w, streck) { c.save(); c.beginPath(); if (streck) c.setLineDash(streck); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col || '#334155'; c.lineWidth = w || 2; c.stroke(); c.restore(); };
  h.T = function (t, x, y, o) { o = o || {}; c.save(); c.font = o.f || '14px system-ui'; c.fillStyle = o.c || '#0f172a'; c.textAlign = o.a || 'left'; c.textBaseline = o.b || 'alphabetic'; c.fillText(t, x, y); c.restore(); };
  h.poly = function (pts, fill, stroke, w) { c.save(); c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 2; c.stroke(); } c.restore(); };
  h.cir = function (x, y, r, fill, stroke, w) { c.save(); c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 2; c.stroke(); } c.restore(); };
  h.rect = function (x, y, w, hh, fill, stroke, lw) { c.save(); if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, hh); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.5; c.strokeRect(x, y, w, hh); } c.restore(); };
  h.pil = function (x1, y1, x2, y2, col, w) {
    col = col || '#334155'; w = w || 2.5; h.L(x1, y1, x2, y2, col, w);
    var a = Math.atan2(y2 - y1, x2 - x1), s = 9;
    h.poly([[x2, y2], [x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)], [x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)]], col);
  };
  h.bage = function (x, y, r, a0, a1, fill, stroke) { c.save(); c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a0, a1); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.5; c.stroke(); } c.restore(); };
  /* tallinje i pixelkoordinater: från a till b */
  h.tallinje = function (a, b, y, steg, marg) {
    marg = marg || 30; steg = steg || 1;
    var X = function (v) { return marg + (v - a) / (b - a) * (W - 2 * marg); };
    h.L(marg - 10, y, W - marg + 10, y, '#334155', 2);
    for (var v = a; v <= b + 1e-9; v += steg) { h.L(X(v), y - 6, X(v), y + 6, '#334155', 1.5); h.T(fmt(v, 3), X(v), y + 22, { a: 'center', f: '12px system-ui', c: '#475569' }); }
    return X;
  };
  return h;
}

/* ---------- Interaktiv laboration ---------- */
function widget(el, w) {
  var s = {};
  (w.r || []).forEach(function (r) { s[r.id] = r.v; });
  if (w.init) w.init(s);
  el.innerHTML = '';
  el.classList.add('widget');
  if (w.txt) { var ins = document.createElement('p'); ins.className = 'instr'; ins.innerHTML = w.txt; el.appendChild(ins); tex(ins); }
  var rader = [];
  if (w.r && w.r.length) {
    var box = document.createElement('div'); box.className = 'reglage'; el.appendChild(box);
    w.r.forEach(function (r) {
      var lab = document.createElement('label');
      var inp = document.createElement('input'); inp.type = 'range'; inp.min = r.min; inp.max = r.max; inp.step = r.steg || 1; inp.value = s[r.id];
      var vis = document.createElement('b');
      lab.appendChild(document.createTextNode(r.namn + ': ')); lab.appendChild(vis); lab.appendChild(inp);
      box.appendChild(lab);
      inp.addEventListener('input', function () { s[r.id] = parseFloat(inp.value); upd(); });
      rader.push({ r: r, inp: inp, vis: vis });
    });
  }
  if (w.k && w.k.length) {
    var kb = document.createElement('div'); kb.className = 'knappar'; el.appendChild(kb);
    w.k.forEach(function (k) {
      var b = document.createElement('button'); b.className = 'knapp liten'; b.type = 'button'; b.textContent = k.t;
      b.addEventListener('click', function () { k.f(s); rader.forEach(function (x) { x.inp.value = s[x.r.id]; }); upd(); });
      kb.appendChild(b);
    });
  }
  var cv, ctx, Wd = w.b || 640, Hd = w.h || 340, dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (w.rita) {
    cv = document.createElement('canvas'); cv.width = Wd * dpr; cv.height = Hd * dpr; el.appendChild(cv);
    ctx = cv.getContext('2d');
    if (w.klick) cv.addEventListener('click', function (ev) {
      var rect = cv.getBoundingClientRect();
      w.klick(s, (ev.clientX - rect.left) / rect.width * Wd, (ev.clientY - rect.top) / rect.height * Hd); upd();
    });
  }
  var ut = document.createElement('div'); ut.className = 'ut'; el.appendChild(ut);
  function upd() {
    rader.forEach(function (x) { x.vis.textContent = x.r.vis ? x.r.vis(s[x.r.id], s) : fmt(s[x.r.id]); });
    if (w.rita) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, Wd, Hd);
      try { w.rita(ctx, s, mkH(ctx, Wd, Hd)); } catch (e) { console.error(e); }
    }
    if (w.text) { try { ut.innerHTML = w.text(s); } catch (e) { console.error(e); ut.innerHTML = ''; } tex(ut); }
  }
  s._upd = upd;
  upd();
  return s;
}

/* ---------- Inmatning av svar ---------- */
function byggInmatning(p, box, vidEnter) {
  box.innerHTML = '';
  var hamta;
  if (p.typ === 'val') {
    var alt = document.createElement('div'); alt.className = 'alt'; box.appendChild(alt);
    var vald = null;
    (p.blanda === false ? p.alt : SH(p.alt)).forEach(function (a) {
      var b = document.createElement('button'); b.type = 'button'; b.innerHTML = a;
      b.addEventListener('click', function () { alt.querySelectorAll('button').forEach(function (x) { x.classList.remove('vald'); }); b.classList.add('vald'); vald = a; });
      alt.appendChild(b);
    });
    tex(alt);
    hamta = function () { return vald; };
  } else if (p.typ === 'multi') {
    var falt = p.f.map(function (f) {
      var d = document.createElement('span'); d.className = 'falt';
      var l = document.createElement('span'); l.innerHTML = f.indexOf('$') >= 0 ? f : '$' + f + '$ ='; d.appendChild(l);
      var i = document.createElement('input'); i.type = 'text'; i.autocomplete = 'off'; i.setAttribute('inputmode', 'decimal');
      i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && vidEnter) vidEnter(); });
      d.appendChild(i); box.appendChild(d); tex(l); return i;
    });
    if (p.enh) { var en = document.createElement('span'); en.textContent = p.enh; box.appendChild(en); }
    hamta = function () { return falt.map(function (i) { return i.value; }); };
  } else {
    var inp = document.createElement('input'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false;
    inp.placeholder = p.ph || (p.typ === 'num' ? 'Svar' : p.typ === 'uttr' ? 'Uttryck' : 'Svar');
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && vidEnter) vidEnter(); });
    if (p.fore) { var fo = document.createElement('span'); fo.innerHTML = p.fore; box.appendChild(fo); tex(fo); }
    box.appendChild(inp);
    if (p.enh) { var e2 = document.createElement('span'); e2.innerHTML = p.enh; box.appendChild(e2); tex(e2); }
    hamta = function () { return inp.value; };
    setTimeout(function () { try { if (box.closest('.ovning')) inp.focus({ preventScroll: true }); } catch (e) { } }, 30);
  }
  return hamta;
}

/* ---------- Övningsmotor (tre nivåer) ---------- */
var NIVANAMN = ['Nivå 1 · grund (E)', 'Nivå 2 · fördjupning (C)', 'Nivå 3 · utmaning (A)'];
function ovning(el, lek) {
  el.classList.add('ovning');
  el.innerHTML = '<div class="flikar"></div><div class="uppgift"></div><div class="svar"></div>' +
    '<div><button class="knapp" data-k="kolla" type="button">Kontrollera</button>' +
    '<button class="knapp ljus" data-k="tips" type="button">Ledtråd</button>' +
    '<button class="knapp ljus" data-k="visa" type="button">Visa lösning</button>' +
    '<button class="knapp ljus" data-k="ny" type="button">Ny uppgift ↻</button></div>' +
    '<div class="aterkoppling"></div><div class="extra"></div><div class="statistik"></div>';
  var flikar = el.querySelector('.flikar'), uEl = el.querySelector('.uppgift'), sEl = el.querySelector('.svar'),
    aEl = el.querySelector('.aterkoppling'), xEl = el.querySelector('.extra'), stEl = el.querySelector('.statistik');
  var niva = 0, p = null, hamta = null, klar = false, forsok = 0;
  NIVANAMN.forEach(function (n, i) {
    var b = document.createElement('button'); b.className = 'flik' + (i === 0 ? ' aktiv' : ''); b.type = 'button'; b.textContent = n;
    b.addEventListener('click', function () { niva = i; flikar.querySelectorAll('.flik').forEach(function (x, j) { x.classList.toggle('aktiv', j === i); }); ny(); });
    flikar.appendChild(b);
  });
  function stat() {
    var l = las().lek[lek.id], r = l ? l.r : [0, 0, 0], st = status(lek.id);
    stEl.innerHTML = 'Rätt hittills: nivå 1: <b>' + r[0] + '</b> · nivå 2: <b>' + r[1] + '</b> · nivå 3: <b>' + r[2] + '</b> &nbsp;|&nbsp; Status: ' + STATUS_IKON[st] + ' ' + STATUS_TEXT[st] +
      (st < 2 ? ' <span style="color:#64748b">(klar = 3 rätt på nivå 1 och 2 rätt på nivå 2)</span>' : '');
  }
  function ny() {
    var gens = lek.ov[niva];
    p = normUppg(P(gens)());
    klar = false; forsok = 0;
    uEl.innerHTML = p.q; tex(uEl);
    aEl.textContent = ''; aEl.className = 'aterkoppling'; xEl.innerHTML = '';
    hamta = byggInmatning(p, sEl, kontrollera);
    stat();
  }
  function kontrollera() {
    if (!p) return;
    var res = kolla(p, hamta());
    forsok++;
    if (res.ok) {
      aEl.className = 'aterkoppling ratt';
      aEl.textContent = P(['Rätt! 🎉', 'Snyggt – rätt!', 'Helt rätt! 👍', 'Rätt – bra jobbat!']);
      if (!klar) { klar = true; registrera(lek.id, niva); stat(); }
      if (p.l) { xEl.innerHTML = '<div class="losn"><b>Lösning:</b> ' + p.l + '</div>'; tex(xEl); }
    } else {
      aEl.className = 'aterkoppling fel';
      aEl.textContent = res.msg || (forsok >= 2 ? 'Inte riktigt. Prova ledtråden eller titta på lösningen.' : 'Inte riktigt – försök igen!');
    }
  }
  el.querySelector('[data-k=kolla]').addEventListener('click', kontrollera);
  el.querySelector('[data-k=ny]').addEventListener('click', ny);
  el.querySelector('[data-k=tips]').addEventListener('click', function () {
    var t = p.t || 'Läs uppgiften noga och jämför med exemplen i genomgången.';
    xEl.innerHTML = '<div class="tips"><b>Ledtråd:</b> ' + t + (TIPS_TYP[p.typ] ? '<br><small>' + TIPS_TYP[p.typ] + '</small>' : '') + '</div>'; tex(xEl);
  });
  el.querySelector('[data-k=visa]').addEventListener('click', function () {
    klar = true;
    xEl.innerHTML = '<div class="losn"><b>Svar:</b> ' + svarText(p) + (p.l ? '<br><b>Lösning:</b> ' + p.l : '') + '</div>'; tex(xEl);
  });
  ny();
}

/* ---------- Sidhuvud och sidfot ---------- */
function sidram(aktiv) {
  var l = [['index.html', 'Start'], ['kurs.html', 'Kursen'], ['formler.html', 'Formelsamling'], ['ordlista.html', 'Ordlista'], ['prov.html?typ=slutprov', 'Slutprov'], ['larare.html', 'För lärare']];
  var h = document.createElement('header'); h.className = 'topp';
  h.innerHTML = '<div class="wrap"><a class="logo" href="index.html">∑ Matematik åk 7–9</a>' +
    l.map(function (x) { return '<a href="' + x[0] + '"' + (x[1] === aktiv ? ' class="aktiv"' : '') + '>' + x[1] + '</a>'; }).join('') + '</div>';
  document.body.insertBefore(h, document.body.firstChild);
  var f = document.createElement('footer'); f.className = 'fot';
  f.innerHTML = '<div class="wrap">Interaktiv kurs i matematik för årskurs 7–9, kopplad till Lgr22. Framsteg sparas bara i den här webbläsaren. ' +
    'Formler visas med <a href="https://katex.org">KaTeX</a> och Python körs med <a href="https://pyodide.org">Pyodide</a>.</div>';
  document.body.appendChild(f);
}
function modulAv(id) { return MODULER[parseInt(String(id).split('.')[0], 10) - 1]; }
function lekAv(id) { for (var i = 0; i < LEKTIONER.length; i++) if (LEKTIONER[i].id === id) return LEKTIONER[i]; return null; }
function lgrBrickor(l) { return (l.lgr || []).map(function (k) { return '<span class="bricka" title="' + LGR[k][0] + ': ' + LGR[k][1] + '">Lgr22 ' + k + '</span>'; }).join(''); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

/* ---------- Lektionssidan ---------- */
function visaLektion() {
  sidram('Kursen');
  var id = new URLSearchParams(location.search).get('id') || '1.1';
  var l = lekAv(id) || LEKTIONER[0];
  var i = LEKTIONER.indexOf(l), m = modulAv(l.id);
  document.title = l.id + ' ' + l.t + ' – Matematik åk 7–9';
  var main = document.getElementById('innehall');
  var nr = 0;
  var h = '<div class="brod"><a href="kurs.html">Kursen</a> › <a href="kurs.html#m' + m.n + '">Modul ' + m.n + ': ' + m.t + '</a></div>' +
    '<h1>' + l.id + ' ' + l.t + '</h1>' +
    '<div><span class="bricka mod" style="background:' + m.f + '">' + m.ikon + ' ' + m.t + '</span><span class="bricka ak">Rekommenderas åk ' + l.ak + '</span>' +
    (l.fd ? '<span class="bricka fd">Fördjupning</span>' : '') + lgrBrickor(l) + '</div>';
  if (l.ing) h += '<p class="ingress">' + l.ing + '</p>';
  h += '<section class="sektion"><h2><span class="nr">' + (++nr) + '</span>Genomgång</h2>' + l.g + '</section>';
  if (l.ex && l.ex.length) {
    h += '<section class="sektion"><h2><span class="nr">' + (++nr) + '</span>Exempel</h2>' + l.ex.map(function (e, j) {
      return '<details class="ex"><summary>Exempel ' + (j + 1) + '</summary><div class="fraga">' + e.q + '</div><div class="losn">' + e.l + '</div></details>';
    }).join('') + '<p style="font-size:.9rem;color:#64748b">Försök själv först – klicka sedan för att se lösningen.</p></section>';
  }
  if (l.u) h += '<section class="sektion"><h2><span class="nr">' + (++nr) + '</span>Utforska</h2><div id="lab"></div></section>';
  if (l.py) h += '<section class="sektion"><h2><span class="nr">' + (++nr) + '</span>Programmera</h2><div id="py"></div></section>';
  h += '<section class="sektion"><h2><span class="nr">' + (++nr) + '</span>Öva</h2><p>Uppgifterna slumpas – du kan öva hur länge du vill. Välj nivå med flikarna.</p><div id="ov"></div>' +
    '<p><button class="knapp ljus liten" id="skrivut" type="button">🖨 Skriv ut ett uppgiftsblad med facit</button></p></section>';
  h += '<section class="sektion"><h2><span class="nr">' + (++nr) + '</span>Sammanfattning</h2>';
  if (l.f && l.f.length) h += '<h3>Att komma ihåg</h3><ul class="formler">' + l.f.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  if (l.o) h += '<h3>Ord och begrepp</h3><dl class="ord">' + Object.keys(l.o).map(function (k) { return '<dt>' + k + '</dt><dd>' + l.o[k] + '</dd>'; }).join('') + '</dl>';
  h += '</section>';
  if (l.m && HJALTAR_NAMN[l.m]) {
    h += '<a class="hjalte" href="index.html#' + l.m + '" style="text-decoration:none;color:inherit"><span style="font-size:2.2rem">🏛️</span><span><b>Matematikern bakom: ' + HJALTAR_NAMN[l.m] + '</b><br>' +
      '<span style="color:#475569">Läs om ' + HJALTAR_NAMN[l.m] + ' och prova den interaktiva demon på startsidan →</span></span></a>';
  }
  var fore = LEKTIONER[i - 1], nasta = LEKTIONER[i + 1];
  h += '<div class="navrad"><span>' + (fore ? '<a class="knapp ljus" href="lektion.html?id=' + fore.id + '">← ' + fore.id + ' ' + fore.t + '</a>' : '') + '</span>' +
    '<span>' + (nasta ? '<a class="knapp" href="lektion.html?id=' + nasta.id + '">' + nasta.id + ' ' + nasta.t + ' →</a>' : '<a class="knapp" href="prov.html?typ=slutprov">Till slutprovet →</a>') + '</span></div>';
  main.innerHTML = h;
  tex(main);
  if (l.u) widget(document.getElementById('lab'), l.u);
  if (l.py && window.pyLektion) window.pyLektion(document.getElementById('py'), l.py);
  ovning(document.getElementById('ov'), l);
  document.getElementById('skrivut').addEventListener('click', function () { skrivUt([l], l.id + ' ' + l.t); });
}

/* ---------- Uppgiftsblad ---------- */
function skrivUt(lekar, rubrik) {
  var upp = [];
  lekar.forEach(function (l) {
    var fordelning = lekar.length === 1 ? [0, 0, 0, 0, 1, 1, 1, 1, 2, 2] : [0, 1, 2];
    fordelning.forEach(function (n) { upp.push(normUppg(P(l.ov[n])())); });
  });
  var u = document.getElementById('utskrift');
  if (!u) { u = document.createElement('div'); u.id = 'utskrift'; document.body.appendChild(u); }
  u.innerHTML = '<h2>Uppgiftsblad: ' + esc(rubrik) + '</h2><p>Namn: ______________________ &nbsp; Datum: ____________</p><ol>' +
    upp.map(function (p) { return '<li>' + p.q + (p.typ === 'val' ? '<ul>' + p.alt.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul>' : '') + '</li>'; }).join('') +
    '</ol><div class="sidbrytning"></div><h2>Facit</h2><ol>' + upp.map(function (p) { return '<li>' + svarText(p) + (p.l ? ' <small>– ' + p.l + '</small>' : '') + '</li>'; }).join('') + '</ol>';
  tex(u);
  document.body.classList.add('skriv');
  setTimeout(function () { window.print(); setTimeout(function () { document.body.classList.remove('skriv'); }, 500); }, 300);
}

/* ---------- Kursöversikt ---------- */
function visaKurs() {
  sidram('Kursen');
  var d = las(), main = document.getElementById('moduler');
  var klara = LEKTIONER.filter(function (l) { return status(l.id) >= 2; }).length;
  document.getElementById('total').innerHTML = '<p><b>' + klara + '</b> av <b>' + LEKTIONER.length + '</b> lektioner klara</p><div class="matare"><div style="width:' + (100 * klara / LEKTIONER.length) + '%"></div></div>';
  main.innerHTML = MODULER.map(function (m) {
    var lek = LEKTIONER.filter(function (l) { return modulAv(l.id) === m; });
    var dg = d.prov['diagnos' + m.n], sj = d.prov['sjalvtest' + m.n];
    return '<div class="modul" id="m' + m.n + '"><div class="huvud" style="background:' + m.f + '"><h3>' + m.ikon + ' Modul ' + m.n + ': ' + m.t + '</h3><small>' + m.b + '</small></div><ol>' +
      lek.map(function (l) { var st = status(l.id); return '<li><a href="lektion.html?id=' + l.id + '"><span class="st" title="' + STATUS_TEXT[st] + '">' + STATUS_IKON[st] + '</span> ' + l.t + '</a> <small style="color:#94a3b8">åk ' + l.ak + (l.fd ? ' · fördjupning' : '') + '</small></li>'; }).join('') +
      '</ol><div class="fot2"><a class="knapp ljus liten" href="prov.html?typ=diagnos&m=' + m.n + '">Diagnos' + (dg ? ' (' + dg.p + '/' + dg.m + ')' : '') + '</a>' +
      '<a class="knapp liten" href="prov.html?typ=sjalvtest&m=' + m.n + '">Självtest' + (sj ? ' (' + sj.p + '/' + sj.m + ')' : '') + '</a></div></div>';
  }).join('');
  var sp = d.prov.slutprov;
  document.getElementById('slut').innerHTML = sp ? 'Ditt bästa resultat på slutprovet: <b>' + sp.p + '/' + sp.m + '</b>' : 'Du har inte gjort slutprovet än.';
  document.getElementById('nollstall').addEventListener('click', function () {
    if (confirm('Vill du nollställa alla dina framsteg i den här webbläsaren?')) { try { localStorage.removeItem(LS); } catch (e) { } location.reload(); }
  });
}

/* ---------- Prov: diagnos, självtest, slutprov ---------- */
function visaProv() {
  sidram('Slutprov');
  var q = new URLSearchParams(location.search), typ = q.get('typ') || 'slutprov', mn = parseInt(q.get('m') || '1', 10);
  var m = MODULER[mn - 1], upp = [], rubrik, ingress, nyckel;
  function lekIModul(n) { return LEKTIONER.filter(function (l) { return modulAv(l.id).n === n; }); }
  if (typ === 'diagnos') {
    rubrik = 'Diagnos – Modul ' + mn + ': ' + m.t; nyckel = 'diagnos' + mn;
    ingress = 'Gör diagnosen innan du börjar med modulen. Den visar vad du redan kan och vilka lektioner du bör lägga extra tid på.';
    lekIModul(mn).forEach(function (l) { upp.push({ l: l, p: normUppg(P(l.ov[0])()) }); });
  } else if (typ === 'sjalvtest') {
    rubrik = 'Självtest – Modul ' + mn + ': ' + m.t; nyckel = 'sjalvtest' + mn;
    ingress = 'Gör självtestet när du har arbetat med modulens lektioner. Det innehåller uppgifter på nivå 2 och några på nivå 3.';
    var lk = lekIModul(mn);
    lk.forEach(function (l) { upp.push({ l: l, p: normUppg(P(l.ov[1])()) }); });
    SH(lk).slice(0, 2).forEach(function (l) { upp.push({ l: l, p: normUppg(P(l.ov[2])()) }); });
  } else {
    typ = 'slutprov'; rubrik = 'Slutprov – hela kursen'; nyckel = 'slutprov';
    ingress = 'Slutprovet har tre uppgifter från varje modul – en på varje nivå. Uppgifterna slumpas, så du kan göra provet flera gånger.';
    MODULER.forEach(function (mm) { var lk2 = SH(lekIModul(mm.n)); [0, 1, 2].forEach(function (n, j) { var l = lk2[j % lk2.length]; upp.push({ l: l, p: normUppg(P(l.ov[n])()) }); }); });
  }
  document.title = rubrik + ' – Matematik åk 7–9';
  var main = document.getElementById('innehall');
  main.innerHTML = '<div class="brod"><a href="kurs.html">Kursen</a> › Prov</div><h1>' + rubrik + '</h1><p class="ingress">' + ingress + '</p>' +
    '<div class="ruta">Skriv dina svar och tryck på <b>Rätta provet</b> när du är klar. Du får se lösningarna efteråt.</div><div id="fragor"></div>' +
    '<p><button class="knapp gron" id="ratta" type="button">Rätta provet</button> <a class="knapp ljus" href="">Nytt prov ↻</a> <button class="knapp ljus" id="skriv" type="button">🖨 Skriv ut</button></p><div id="resultat"></div>';
  var fr = document.getElementById('fragor');
  var hamtare = upp.map(function (u, i) {
    var d = document.createElement('div'); d.className = 'provfraga';
    d.innerHTML = '<div class="nr">Uppgift ' + (i + 1) + ' · <a href="lektion.html?id=' + u.l.id + '">' + u.l.id + ' ' + u.l.t + '</a></div><div class="uppgift">' + u.p.q + '</div><div class="svar"></div><div class="extra"></div>';
    fr.appendChild(d); tex(d.querySelector('.uppgift'));
    return { d: d, h: byggInmatning(u.p, d.querySelector('.svar')) };
  });
  document.getElementById('ratta').addEventListener('click', function () {
    var poang = 0, perLek = {};
    upp.forEach(function (u, i) {
      var r = kolla(u.p, hamtare[i].h()), d = hamtare[i].d;
      d.classList.remove('ratt', 'fel'); d.classList.add(r.ok ? 'ratt' : 'fel');
      if (r.ok) poang++; else perLek[u.l.id] = u.l;
      var x = d.querySelector('.extra');
      x.innerHTML = '<div class="losn">' + (r.ok ? '✅ Rätt. ' : '❌ ') + '<b>Svar:</b> ' + svarText(u.p) + (u.p.l ? '<br>' + u.p.l : '') + '</div>'; tex(x);
    });
    sparaProv(nyckel, poang, upp.length);
    var rep = Object.keys(perLek).map(function (k) { return '<li><a href="lektion.html?id=' + k + '">' + k + ' ' + perLek[k].t + '</a></li>'; }).join('');
    var res = document.getElementById('resultat');
    res.innerHTML = '<div class="kort"><h2 style="margin-top:0">Resultat: ' + poang + ' av ' + upp.length + '</h2>' +
      (rep ? '<p>Repetera gärna:</p><ul>' + rep + '</ul>' : '<p>Alla rätt – starkt! 🌟</p>') + '<p><a href="kurs.html">Tillbaka till kursöversikten</a></p></div>';
    res.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('skriv').addEventListener('click', function () {
    var u = document.getElementById('utskrift') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'utskrift' }));
    u.innerHTML = '<h2>' + rubrik + '</h2><p>Namn: ______________________</p><ol>' + upp.map(function (x) { return '<li>' + x.p.q + (x.p.typ === 'val' ? '<ul>' + x.p.alt.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul>' : '') + '</li>'; }).join('') +
      '</ol><div class="sidbrytning"></div><h2>Facit</h2><ol>' + upp.map(function (x) { return '<li>' + svarText(x.p) + '</li>'; }).join('') + '</ol>';
    tex(u); document.body.classList.add('skriv'); setTimeout(function () { window.print(); setTimeout(function () { document.body.classList.remove('skriv'); }, 500); }, 300);
  });
}

/* ---------- Formelsamling ---------- */
function visaFormler() {
  sidram('Formelsamling');
  var main = document.getElementById('innehall');
  main.innerHTML = '<h1>Formelsamling</h1><p class="ingress">Det viktigaste från varje lektion, samlat på ett ställe. Klicka på en rubrik för att gå till lektionen.</p>' +
    MODULER.map(function (m) {
      return '<section class="sektion"><h2>' + m.ikon + ' Modul ' + m.n + ': ' + m.t + '</h2>' +
        LEKTIONER.filter(function (l) { return modulAv(l.id) === m && l.f && l.f.length; }).map(function (l) {
          return '<h3><a href="lektion.html?id=' + l.id + '">' + l.id + ' ' + l.t + '</a></h3><ul class="formler">' + l.f.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
        }).join('') + '</section>';
    }).join('') + '<p><button class="knapp ljus" onclick="window.print()" type="button">🖨 Skriv ut formelsamlingen</button></p>';
  tex(main);
}

/* ---------- Ordlista ---------- */
function visaOrdlista() {
  sidram('Ordlista');
  var ord = [];
  LEKTIONER.forEach(function (l) { if (l.o) Object.keys(l.o).forEach(function (k) { ord.push({ k: k, d: l.o[k], l: l }); }); });
  ord.sort(function (a, b) { return a.k.localeCompare(b.k, 'sv'); });
  var main = document.getElementById('innehall');
  main.innerHTML = '<h1>Ordlista</h1><p class="ingress">' + ord.length + ' matematiska ord och begrepp från kursen.</p><input class="sok" id="sok" type="search" placeholder="Sök ord …"><dl class="ord" id="lista"></dl>';
  var lista = document.getElementById('lista');
  function rita(f) {
    f = (f || '').toLowerCase();
    var bokstav = '';
    lista.innerHTML = ord.filter(function (o) { return !f || o.k.toLowerCase().indexOf(f) >= 0 || o.d.toLowerCase().indexOf(f) >= 0; }).map(function (o) {
      var b = o.k.charAt(0).toUpperCase(), rub = '';
      if (b !== bokstav) { bokstav = b; rub = '<h2 style="margin:1em 0 .2em">' + b + '</h2>'; }
      return rub + '<dt>' + o.k + '</dt><dd>' + o.d + ' <a href="lektion.html?id=' + o.l.id + '" style="font-size:.85rem">(' + o.l.id + ')</a></dd>';
    }).join('');
    tex(lista);
  }
  document.getElementById('sok').addEventListener('input', function (e) { rita(e.target.value); });
  rita('');
}

/* ---------- Lärarsida ---------- */
function visaLarare() {
  sidram('För lärare');
  var nycklar = Object.keys(LGR);
  var matris = '<div class="tabell-wrap"><table class="tab"><tr><th>Lektion</th><th>Åk</th>' + nycklar.map(function (k) { return '<th title="' + LGR[k][1] + '">' + k + '</th>'; }).join('') + '</tr>' +
    LEKTIONER.map(function (l) {
      return '<tr><td><a href="lektion.html?id=' + l.id + '">' + l.id + ' ' + l.t + '</a></td><td class="c">' + l.ak + '</td>' + nycklar.map(function (k) { return '<td class="c">' + ((l.lgr || []).indexOf(k) >= 0 ? '✓' : '') + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table></div>';
  var tackning = nycklar.map(function (k) {
    var lk = LEKTIONER.filter(function (l) { return (l.lgr || []).indexOf(k) >= 0; });
    return '<tr><td><b>' + k + '</b></td><td>' + LGR[k][0] + '</td><td>' + LGR[k][1] + '</td><td>' + lk.map(function (l) { return '<a href="lektion.html?id=' + l.id + '">' + l.id + '</a>'; }).join(', ') + '</td></tr>';
  }).join('');
  var plan = [7, 8, 9].map(function (ak) {
    return '<div class="kort"><h3 style="margin-top:0">Årskurs ' + ak + '</h3><ul>' + LEKTIONER.filter(function (l) { return l.ak === ak; }).map(function (l) { return '<li><a href="lektion.html?id=' + l.id + '">' + l.id + ' ' + l.t + '</a>' + (l.fd ? ' <span class="bricka fd">fördjupning</span>' : '') + '</li>'; }).join('') + '</ul></div>';
  }).join('');
  document.getElementById('matris').innerHTML = matris;
  document.getElementById('tackning').innerHTML = '<div class="tabell-wrap"><table class="tab"><tr><th>Kod</th><th>Område</th><th>Innehåll (förkortat)</th><th>Lektioner</th></tr>' + tackning + '</table></div>';
  document.getElementById('plan').innerHTML = plan;
  document.getElementById('antal').textContent = LEKTIONER.length;
}

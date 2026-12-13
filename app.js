/* app.js – registrerar appen (service worker) och visar en installera-knapp. */
(function () {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { }); });
  }
  var uppskjuten = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); uppskjuten = e;
    document.querySelectorAll('.installera').forEach(function (b) { b.hidden = false; });
  });
  window.installeraApp = function () {
    if (uppskjuten) { uppskjuten.prompt(); uppskjuten.userChoice.then(function () { uppskjuten = null; document.querySelectorAll('.installera').forEach(function (b) { b.hidden = true; }); }); return; }
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    alert(ios ? 'Tryck på Dela-knappen i Safari (fyrkanten med pilen) och välj "Lägg till på hemskärmen".' : 'Öppna webbläsarens meny och välj "Installera app" eller "Lägg till på startskärmen".');
  };
  var fristaende = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  document.addEventListener('DOMContentLoaded', function () {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!fristaende && ios) document.querySelectorAll('.installera').forEach(function (b) { b.hidden = false; });
  });
})();

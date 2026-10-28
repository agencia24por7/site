'use strict';
(function () {
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const MAX = 10;
  let sent = 0;
  const seen = {};
  let modulo = '';

  function enviar(payload) {
    if (sent >= MAX) return;
    const key = (payload.msg || '') + ':' + (payload.src || '') + ':' + (payload.linha || 0);
    if (seen[key]) return;
    seen[key] = true;
    sent++;
    payload.modulo = modulo || 'global';
    payload.tema = (document.documentElement.dataset || {}).tema || '';
    payload.largura = innerWidth;
    payload.url = location.href;
    payload.ua = navigator.userAgent;
    payload.ts = new Date().toISOString();

    if (LOCAL) {
      console.error('%c[24por7]%c [' + payload.modulo + '] ' + payload.msg, 'color:#8BFFA9;font-weight:bold', '', payload);
      return;
    }
    const body = JSON.stringify(payload);
    if (typeof navigator.sendBeacon === 'function') {
      navigator.sendBeacon('/erro', body);
    } else {
      fetch('/erro', { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(function () {});
    }
  }

  window.addEventListener('error', function (e) {
    enviar({
      msg: e.message || String(e),
      src: (e.filename || '').split('/').pop(),
      linha: e.lineno,
      col: e.colno,
      stack: (e.error && e.error.stack || '').slice(0, 500)
    });
  });

  window.addEventListener('unhandledrejection', function (e) {
    const reason = e.reason || {};
    enviar({
      msg: 'Unhandled: ' + (reason.message || String(reason)),
      src: '',
      linha: 0,
      col: 0,
      stack: (reason.stack || '').slice(0, 500)
    });
  });

  window.erros24 = {
    modulo: function (nome) {
      return {
        capturar: function (fn) {
          return function () {
            try { return fn.apply(this, arguments); }
            catch (err) { modulo = nome; enviar({ msg: err.message, src: '', linha: 0, col: 0, stack: (err.stack || '').slice(0, 500) }); modulo = ''; }
          };
        },
        reportar: function (err, extra) {
          modulo = nome;
          enviar({ msg: err.message || String(err), src: '', linha: 0, col: 0, stack: (err.stack || '').slice(0, 500), extra: extra });
          modulo = '';
        }
      };
    }
  };
})();

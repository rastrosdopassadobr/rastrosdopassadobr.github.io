// Liga os botões de compra ao checkout do config.js e controla as abas da amostra. Sem rastreadores.
(function () {
  var loja = window.LOJA || {};
  var link =
    typeof loja.checkout === 'string' && loja.checkout.trim() ? loja.checkout.trim() : '#checkout-pendente';

  var aviso = document.getElementById('checkout-pendente');
  var tempo;
  document.querySelectorAll('[data-comprar]').forEach(function (a) {
    a.setAttribute('href', link);
    if (link.charAt(0) !== '#') {
      a.setAttribute('rel', 'noopener');
      return;
    }
    // Vendas fechadas: mostra o aviso sem pular a página.
    a.addEventListener('click', function (e) {
      if (!aviso) return;
      e.preventDefault();
      aviso.classList.add('aberto');
      clearTimeout(tempo);
      tempo = setTimeout(function () {
        aviso.classList.remove('aberto');
      }, 7000);
    });
  });
  if (loja.preco) {
    document.querySelectorAll('[data-preco]').forEach(function (el) {
      el.textContent = loja.preco;
    });
  }
  if (loja.parcela) {
    document.querySelectorAll('[data-parcela]').forEach(function (el) {
      el.textContent = loja.parcela;
    });
  }

  // Abas da amostra: sem JavaScript, os três trechos aparecem um embaixo do outro.
  var abas = document.querySelectorAll('[role="tab"]');
  var paineis = document.querySelectorAll('[role="tabpanel"]');
  if (!abas.length) return;
  document.documentElement.classList.add('com-abas');
  function abrir(i, foco) {
    abas.forEach(function (aba, j) {
      var ativa = i === j;
      aba.setAttribute('aria-selected', String(ativa));
      aba.tabIndex = ativa ? 0 : -1;
      paineis[j].hidden = !ativa;
    });
    if (foco) abas[i].focus();
  }
  abas.forEach(function (aba, i) {
    aba.addEventListener('click', function () {
      abrir(i, false);
    });
    aba.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') abrir((i + 1) % abas.length, true);
      if (e.key === 'ArrowLeft') abrir((i - 1 + abas.length) % abas.length, true);
    });
  });
  abrir(0, false);
})();

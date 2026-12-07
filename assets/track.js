/* Lmotion - rastreamento de cliques importantes no Google Analytics (GA4) */
(function () {
  function where(el) {
    if (el.closest('.whatsapp-float, .wa-float, [class*="float"]')) return 'botao_flutuante';
    if (el.closest('header, nav')) return 'menu';
    if (el.closest('footer')) return 'rodape';
    var s = el.closest('section[id]');
    if (s) return s.id;
    var s2 = el.closest('section');
    if (s2 && s2.className) return String(s2.className).split(' ')[0];
    return 'outro';
  }

  function send(name, params) {
    if (typeof window.gtag !== 'function') return;
    params = params || {};
    params.pagina = location.pathname;
    window.gtag('event', name, params);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var texto = (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50);
    var local = where(a);

    if (/wa\.me|api\.whatsapp|whatsapp\.com/i.test(href)) {
      send('contato_whatsapp', { local: local, link_texto: texto });
    } else if (/^tel:/i.test(href)) {
      send('clique_telefone', { local: local });
    } else if (/instagram\.com/i.test(href)) {
      send('clique_instagram', { local: local });
    } else if (/tiktok\.com/i.test(href)) {
      send('clique_video_case', { local: local, link_url: href.slice(0, 100) });
    } else if (/juiz-de-fora\.html/i.test(href)) {
      send('clique_pagina_servico', { local: local, destino: href.split('/').pop() });
    } else if (/\/portal/i.test(href)) {
      send('clique_portal', { local: local });
    }
  }, true);
})();

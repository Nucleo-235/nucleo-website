/* Painel de pedido das páginas de pacote (dialog nativo + envio ao Formspree).
   Sem dependências. Se o painel não existir na página, não faz nada.
   Textos vêm do JSON #order-strings (gerado em src/_data/packages.js). */
(function () {
  'use strict';
  var dialog = document.getElementById('order-panel');
  var form = document.getElementById('order-form');
  if (!dialog || !form) return;

  var ENDPOINT = form.getAttribute('data-endpoint') || '';
  var EMAIL = form.getAttribute('data-email') || '';
  var ITEM = form.getAttribute('data-item') || '';
  var PACKAGE = form.getAttribute('data-package') || '';
  var DEFAULT_TIER = form.getAttribute('data-default-tier') || 'none';
  var strings = {};
  try { strings = JSON.parse(document.getElementById('order-strings').textContent); } catch (e) {}

  var status = form.querySelector('.form-status');
  var submitButton = form.querySelector('[type="submit"]');
  var labelEl = dialog.querySelector('[data-order-label]');
  var scheduleLink = dialog.querySelector('.order-schedule');
  var tierFields = form.querySelectorAll('[name="tier"]');
  var originalForm = form.innerHTML;

  var started = false, succeeded = false, abandonSent = false, invalidSent = false;
  var lastField = '';

  function track(n, p) { if (window.nucleoTrack) window.nucleoTrack(n, p); }

  function selectedTier() {
    for (var i = 0; i < tierFields.length; i++) {
      var f = tierFields[i];
      if (f.type === 'radio' ? f.checked : true) return f;
    }
    return tierFields[0];
  }
  function params(extra) {
    var f = selectedTier();
    var p = { form_id: 'order_panel', item_id: ITEM, tier: f ? f.value : DEFAULT_TIER };
    if (extra) for (var k in extra) p[k] = extra[k];
    return p;
  }

  function setTier(tier) {
    var found = false;
    for (var i = 0; i < tierFields.length; i++) {
      if (tierFields[i].type === 'radio') {
        tierFields[i].checked = (tierFields[i].value === tier);
        if (tierFields[i].checked) found = true;
      }
    }
    if (!found && tierFields[0] && tierFields[0].type === 'radio') {
      for (var j = 0; j < tierFields.length; j++) {
        if (tierFields[j].value === DEFAULT_TIER) { tierFields[j].checked = true; found = true; }
      }
      if (!found) tierFields[0].checked = true;
    }
    updateLabel();
  }
  function updateLabel() {
    var f = selectedTier();
    if (labelEl && f) labelEl.textContent = f.getAttribute('data-label') || '';
  }

  function setStatus(message, isError) {
    status.textContent = message;
    status.classList.toggle('error', !!isError);
  }

  function fillHidden() {
    var attr = {};
    try { attr = (window.nucleoAttribution && window.nucleoAttribution()) || {}; } catch (e) {}
    var qs = new URLSearchParams(location.search);
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    keys.forEach(function (k) {
      if (form.elements[k]) form.elements[k].value = attr[k] || qs.get(k) || '';
    });
    form.elements.landing_page.value = attr.landing_page || location.pathname;
    form.elements.referrer.value = attr.referrer || document.referrer || '';
    form.elements.lang.value = document.documentElement.lang || form.elements.lang.value;
    form.elements.page.value = location.pathname;
  }

  function fieldsFilled() {
    var n = 0;
    ['name', 'email', 'message'].forEach(function (k) {
      if (form.elements[k] && form.elements[k].value.trim()) n++;
    });
    return n;
  }
  function sendAbandon() {
    if (!started || succeeded || abandonSent) return;
    abandonSent = true;
    track('form_abandon', params({ last_field: lastField, fields_filled: fieldsFilled(), transport_type: 'beacon' }));
  }

  function openPanel(tier) {
    if (succeeded) resetForm();
    setTier(tier || DEFAULT_TIER);
    fillHidden();
    setStatus('');
    started = false; abandonSent = false; invalidSent = false; lastField = '';
    if (scheduleLink) scheduleLink.removeAttribute('data-form-started');
    dialog.showModal();
    // No celular não abre o teclado de cara: a pessoa vê primeiro o item e o preço
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var name = form.elements.name;
    if (name && !coarse) name.focus();
  }

  function resetForm() {
    form.innerHTML = originalForm;
    tierFields = form.querySelectorAll('[name="tier"]');
    status = form.querySelector('.form-status');
    submitButton = form.querySelector('[type="submit"]');
    form.removeAttribute('tabindex');
    succeeded = false;
  }

  /* Abrir: qualquer [data-order]. Sem showModal, o link navega para o formulário da home. */
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('[data-order]') : null;
    if (!link) return;
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    openPanel(link.getAttribute('data-tier'));
  });

  /* Fechar: botão, clique no fundo (Esc é nativo) */
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog || (event.target.closest && event.target.closest('[data-order-close]'))) dialog.close();
  });
  dialog.addEventListener('close', sendAbandon);
  window.addEventListener('pagehide', function () { if (dialog.open) sendAbandon(); });

  form.addEventListener('change', function (event) {
    if (event.target.name === 'tier') updateLabel();
  });

  /* Tracking de uso do formulário */
  // form_start só conta quando a pessoa digita num campo (o foco automático ao abrir e a troca de nível não contam)
  form.addEventListener('focusin', function (event) {
    var t = event.target;
    if (t && t.name && t.name !== 'tier') lastField = t.name;
  });
  function onStart(event) {
    var t = event.target;
    if (!t || !t.name || t.name === 'tier') return;
    lastField = t.name;
    if (started) return;
    started = true;
    track('form_start', params());
    if (scheduleLink) scheduleLink.setAttribute('data-form-started', '1');
  }
  form.addEventListener('input', onStart);
  form.addEventListener('invalid', function (event) {
    if (invalidSent) return;
    invalidSent = true;
    track('form_error', params({ error_type: 'validation', field: event.target.name || '' }));
  }, true);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    invalidSent = false;
    var chosen = selectedTier();
    var tier = chosen.value;
    var tierLabel = chosen.getAttribute('data-label') || '';
    track('form_submit', params());

    if (!ENDPOINT) {
      window.location.href = chosen.getAttribute('data-url') || '/';
      return;
    }

    var data = new FormData(form);
    data.append('tier_label', tierLabel);
    data.append('price', chosen.getAttribute('data-price') || '');
    data.append('_subject', (strings.subjectPrefix || 'Order') + ': ' + PACKAGE + ' – ' + tierLabel);
    data.append('_replyto', data.get('email'));
    submitButton.disabled = true;
    setStatus(strings.sending || '');

    function fail(type) {
      track('form_error', params({ error_type: type }));
      setStatus((strings.error || '').replace('{email}', EMAIL), true);
      submitButton.disabled = false;
    }

    fetch(ENDPOINT, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
      .then(function (response) {
        if (!response.ok) {
          fail(response.status >= 500 ? 'http_5xx' : 'http_4xx');
          return;
        }
        succeeded = true;
        track('generate_lead', params({
          value: Number(chosen.getAttribute('data-value')) || 0,
          currency: chosen.getAttribute('data-currency') || ''
        }));
        form.innerHTML = '';
        var msg = document.createElement('p');
        msg.className = 'form-status order-success';
        msg.setAttribute('role', 'status');
        msg.textContent = strings.success || '';
        form.appendChild(msg);
        form.setAttribute('tabindex', '-1');
        form.focus();
      })
      .catch(function () { fail('network'); });
  });
})();

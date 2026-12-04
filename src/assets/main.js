/* =========================================================
   Nucleo - comportamento da página (JavaScript puro, sem bibliotecas)
   ---------------------------------------------------------
   1. Configuração do formulário de contato (FORM_ENDPOINT)
   2. Menu (abrir/fechar)
   3. Portfolio (tela por cima da página, grade e detalhe de projeto)
   4. Navegação por links "#..." (abre portfolio/projeto ou fecha)
   5. Pessoas (carrossel, uma pessoa por vez)
   6. Botão "voltar ao topo"
   7. Formulário de contato
   8. Troca de idioma (EN/PT)
   9. Medição (eventos do Google Analytics; só enviam com consentimento, ver head.njk)
   Todas as partes ignoram elementos que não existem (o script também roda nas páginas internas).
   Os projetos chegam em assets/projects.<idioma>.js (PROJECTS e CATEGORIES), gerado
   automaticamente a partir de src/projects/*.md e src/_data/categories.json.
   Os textos que este arquivo mostra (botão "Ver projeto", mensagens do formulário...)
   chegam em I18N, escrito na própria página a partir do bloco "script" de
   src/_data/i18n/en.json e pt.json. Não há textos fixos aqui.
   ========================================================= */

// @work-strip:start (este trecho não vai para a /work/; ver README)
/* ---------- 1. Configuração do formulário ----------
   O endereço do Formspree (formEndpoint) e o e-mail de contato (email)
   ficam em src/_data/site.json e chegam aqui pelo próprio formulário
   (atributos data-endpoint e data-email). Não precisa editar este arquivo.
   Com formEndpoint vazio (""), o botão "Enviar" abre o programa de e-mail
   do visitante com a mensagem pronta para CONTACT_EMAIL. */
var contactFormElement = document.getElementById('contact-form');
var FORM_ENDPOINT = (contactFormElement && contactFormElement.getAttribute('data-endpoint')) || '';
var CONTACT_EMAIL = (contactFormElement && contactFormElement.getAttribute('data-email')) || 'contato@nucleo.house';
// @work-strip:end


(function () {
  'use strict';

  var html = document.documentElement;
  var body = document.body;
  var projects = (typeof PROJECTS !== 'undefined' && PROJECTS) || [];
  var categories = (typeof CATEGORIES !== 'undefined' && CATEGORIES) || {};
  var strings = (typeof I18N !== 'undefined' && I18N) || {};

  // Texto no idioma da página: t('sent') ou t('error', { email: '...' })
  function t(key, values) {
    var text = strings[key] || key;
    Object.keys(values || {}).forEach(function (name) {
      text = text.split('{' + name + '}').join(values[name]);
    });
    return text;
  }

  // Só deixa a página parada (sem rolar) enquanto o menu ou o portfolio estão abertos
  function updateScrollLock() {
    var locked = (menu && menu.classList.contains('shown')) || (portfolio && portfolio.classList.contains('shown'));
    html.classList.toggle('noscroll', locked);
  }


  /* ---------- 2. Menu ---------- */
  var menu = document.getElementById('menu');
  var openMenuButton = document.querySelector('.open-menu');

  function openMenu() {
    if (!menu) return;
    menu.classList.add('shown');
    menu.removeAttribute('aria-hidden');
    menu.inert = false;
    if (openMenuButton) openMenuButton.setAttribute('aria-expanded', 'true');
    updateScrollLock();
    var closeButton = menu.querySelector('.close-menu');
    if (closeButton) closeButton.focus();
  }

  function closeMenu() {
    if (!menu || !menu.classList.contains('shown')) return;
    menu.classList.remove('shown');
    menu.setAttribute('aria-hidden', 'true');
    menu.inert = true;
    if (openMenuButton) openMenuButton.setAttribute('aria-expanded', 'false');
    updateScrollLock();
  }

  if (menu) {
    menu.inert = true;
    var closeMenuButton = menu.querySelector('.close-menu');
    if (openMenuButton) openMenuButton.addEventListener('click', openMenu);
    if (closeMenuButton) closeMenuButton.addEventListener('click', closeMenu);
  }


  /* ---------- 3. Portfolio ---------- */
  var portfolio = document.getElementById('portfolio');
  var grid = portfolio && portfolio.querySelector('.portfolio-grid');
  var projectList = portfolio && portfolio.querySelector('ul.projects');
  var emptyMessage = portfolio && portfolio.querySelector('.portfolio-empty');
  var projectContainer = portfolio && portfolio.querySelector('.project-container');
  var projectHolder = portfolio && portfolio.querySelector('.project-list');
  var previousLink = portfolio && portfolio.querySelector('.move-to-previous');
  var nextLink = portfolio && portfolio.querySelector('.move-to-next');
  var arrows = portfolio && portfolio.querySelector('.project-container .actions');

  // Ícone das categorias (o mesmo desenho do site antigo; a cor vem do CSS)
  var CATEGORY_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44.08 44.08" aria-hidden="true">' +
    '<rect x="20.28" width="3.53" height="3.53"/><rect x="14.1" width="3.53" height="3.53"/><rect x="26.45" width="3.53" height="3.53"/>' +
    '<rect x="40.55" y="26.43" width="3.53" height="3.53"/><path d="M39.67,0H32.62V3.53h7.05a.89.89,0,0,1,.88.88v7h3.53v-7A4.42,4.42,0,0,0,39.67,0Z"/>' +
    '<rect x="40.55" y="14.09" width="3.53" height="3.53"/><rect x="14.1" y="40.55" width="3.53" height="3.53"/><rect x="40.55" y="20.26" width="3.53" height="3.53"/>' +
    '<rect y="26.43" width="3.53" height="3.53"/><path d="M3.53,39.67V32.6H0v7.07a4.42,4.42,0,0,0,4.41,4.41h7.05V40.55H4.41A.89.89,0,0,1,3.53,39.67Z"/>' +
    '<rect y="14.09" width="3.53" height="3.53"/><rect x="20.28" y="40.55" width="3.53" height="3.53"/>' +
    '<path d="M40.55,39.67a.89.89,0,0,1-.88.88H32.62v3.53h7.05a4.42,4.42,0,0,0,4.41-4.41V32.6H40.55Z"/><rect x="26.45" y="40.55" width="3.53" height="3.53"/>' +
    '<path d="M3.53,4.41a.89.89,0,0,1,.88-.88h7.05V0H4.41A4.42,4.42,0,0,0,0,4.41v7H3.53Z"/><rect y="20.26" width="3.53" height="3.53"/></svg>';

  // Atalho para criar elementos: el('div', 'classe', 'texto')
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function producer() {
    var span = el('span', 'producer', 'by ');
    span.appendChild(el('span', 'nucleo', 'nucleo'));
    return span;
  }

  function findProject(slug) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].slug === slug) return i;
    }
    return -1;
  }

  // Monta a grade de miniaturas uma vez, a partir de PROJECTS
  function buildGrid() {
    if (!portfolio || !projectList) return;
    projects.forEach(function (project) {
      var li = el('li', 'project project-thumb');
      var link = el('a', 'open-project item-container');
      link.href = '#' + project.slug;
      if (project.thumb) link.style.backgroundImage = 'url("' + project.thumb + '")';

      var info = el('div', 'info');
      var name = el('div', 'name');
      name.appendChild(el('strong', '', project.name));
      info.appendChild(name);
      info.appendChild(producer());
      link.appendChild(info);
      link.setAttribute('aria-label', project.name);
      li.appendChild(link);
      projectList.appendChild(li);
    });
    if (emptyMessage) emptyMessage.hidden = projects.length > 0;
  }

  // Monta o detalhe de um projeto
  function renderProject(project) {
    var item = el('article', 'project-item');

    var info = el('div', 'info');
    var name = el('div', 'name');
    name.appendChild(el('strong', 'name-value', project.name));
    info.appendChild(name);
    info.appendChild(producer());
    var summary = el('div', 'summary');
    summary.innerHTML = project.summary || '';
    info.appendChild(summary);
    // @work-strip:start (este trecho não vai para a /work/; ver README)
    if (project.link) {
      var link = el('a', 'project-link', t('viewProject'));
      link.href = project.link;
      link.target = '_blank';
      link.rel = 'noopener';
      info.appendChild(link);
    }
    // @work-strip:end
    item.appendChild(info);

    var cats = el('div', 'categories');
    var ul = el('ul');
    (project.categories || []).forEach(function (key) {
      var li = el('li', 'category_' + key);
      li.appendChild(el('span', '', categories[key] || key));
      li.insertAdjacentHTML('beforeend', CATEGORY_ICON);
      ul.appendChild(li);
    });
    cats.appendChild(ul);
    item.appendChild(cats);

    if (project.image) {
      var image = el('div', 'image');
      var img = el('img');
      img.src = project.image;
      img.alt = project.name;
      image.appendChild(img);
      item.appendChild(image);
    }
    return item;
  }

  function showPortfolio() {
    if (!portfolio) return;
    closeMenu();
    portfolio.classList.add('shown');
    portfolio.removeAttribute('aria-hidden');
    portfolio.inert = false;
    body.classList.add('portfolio-open');
    updateScrollLock();
  }

  // Abre o portfolio na grade de miniaturas
  function openPortfolio() {
    if (!portfolio || !grid || !projectContainer) return;
    showPortfolio();
    portfolio.classList.remove('viewing-project');
    body.classList.remove('viewing-project');
    projectContainer.hidden = true;
    grid.hidden = false;
    portfolio.scrollTop = 0;
  }

  // Abre o portfolio já no projeto de número "index"
  function openProject(index) {
    var project = projects[index];
    if (!portfolio || !project || !grid || !projectContainer || !projectHolder) return;
    showPortfolio();
    portfolio.classList.add('viewing-project');
    body.classList.add('viewing-project');
    grid.hidden = true;
    projectContainer.hidden = false;

    projectHolder.innerHTML = '';
    projectHolder.appendChild(renderProject(project));

    var count = projects.length;
    if (previousLink) previousLink.href = '#' + projects[(index - 1 + count) % count].slug;
    if (nextLink) nextLink.href = '#' + projects[(index + 1) % count].slug;
    if (arrows) arrows.hidden = count < 2;
    portfolio.scrollTop = 0;
  }

  function closePortfolio() {
    if (!portfolio || !portfolio.classList.contains('shown')) return;
    portfolio.classList.remove('shown', 'viewing-project');
    portfolio.setAttribute('aria-hidden', 'true');
    portfolio.inert = true;
    body.classList.remove('portfolio-open', 'viewing-project');
    updateScrollLock();
  }

  if (portfolio) portfolio.inert = true;
  buildGrid();


  /* ---------- 4. Navegação por links "#..." ----------
     #portfolio        → abre a grade
     #slug-do-projeto  → abre o projeto (se existir em PROJECTS)
     #id-de-uma-seção  → fecha o portfolio e rola até a seção
     qualquer outro #  → abre a grade (ex.: link de projeto que ainda não foi cadastrado) */
  // âncoras de seção que nunca abrem o portfolio, mesmo que o elemento ainda não exista
  var SECTION_HASHES = ['contact', 'offers', 'main'];

  function isPortfolioHash(hash) {
    if (!portfolio) return false;
    var id = decodeURIComponent((hash || '').replace(/^#/, ''));
    if (!id || SECTION_HASHES.indexOf(id) >= 0) return false;
    if (id === 'portfolio' || findProject(id) >= 0) return true;
    return !document.getElementById(id);
  }

  function route(hash) {
    var id = decodeURIComponent((hash || '').replace(/^#/, ''));
    var index = findProject(id);
    if (index >= 0) openProject(index);
    else if (isPortfolioHash(hash)) openPortfolio();
    else closePortfolio();
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var hash = link.getAttribute('href');

    // botão "fechar" do portfolio: fecha sem mexer na rolagem da página
    if (link.classList.contains('close-portfolio')) {
      event.preventDefault();
      closePortfolio();
      history.pushState(null, '', location.pathname + location.search);
      return;
    }

    closeMenu();

    if (isPortfolioHash(hash)) {
      event.preventDefault();
      if (location.hash !== hash) history.pushState(null, '', hash);
      route(hash);
    } else {
      // link para uma seção da página: fecha o portfolio e deixa o navegador rolar
      closePortfolio();
    }
  });

  // botões voltar/avançar do navegador e endereço digitado
  window.addEventListener('popstate', function () { route(location.hash); });
  window.addEventListener('hashchange', function () { route(location.hash); });

  // tecla Esc fecha menu e portfolio
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (menu && menu.classList.contains('shown')) {
      closeMenu();
      if (openMenuButton) openMenuButton.focus();
    } else if (portfolio && portfolio.classList.contains('shown')) {
      closePortfolio();
      history.pushState(null, '', location.pathname + location.search);
    }
  });

  // ao abrir a página com #portfolio ou #slug no endereço
  if (location.hash && isPortfolioHash(location.hash)) route(location.hash);


  /* ---------- 5. Pessoas (carrossel) ---------- */
  var peopleSection = document.getElementById('people');
  if (peopleSection && peopleSection.querySelectorAll('.people-list > li').length && peopleSection.querySelector('.goto-next')) (function () {
  var people = peopleSection.querySelectorAll('.people-list > li');
    var currentPerson = 0;
    var AUTOPLAY_MS = 7000; // troca sozinho a cada 7 segundos (0 = desliga)
    var autoplayTimer = null;
    var peopleVisible = false;
    var peoplePaused = false;
  
    function showPerson(index) {
      people[currentPerson].classList.remove('active');
      people[currentPerson].setAttribute('aria-hidden', 'true');
      currentPerson = (index + people.length) % people.length;
      people[currentPerson].classList.add('active');
      people[currentPerson].removeAttribute('aria-hidden');
    }
  
    people.forEach(function (li, i) {
      if (li.classList.contains('active')) currentPerson = i;
      else li.setAttribute('aria-hidden', 'true');
    });
  
    peopleSection.querySelector('.goto-next').addEventListener('click', function () {
      showPerson(currentPerson + 1);
      restartAutoplay();
    });
  
    function restartAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (AUTOPLAY_MS && peopleVisible && !peoplePaused && !reduceMotion) {
        autoplayTimer = setInterval(function () { showPerson(currentPerson + 1); }, AUTOPLAY_MS);
      }
    }
  
    // só gira quando a seção está na tela e o mouse não está em cima
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        peopleVisible = entries[0].isIntersecting;
        restartAutoplay();
      }, { threshold: 0.3 }).observe(peopleSection);
    }
    peopleSection.addEventListener('mouseenter', function () { peoplePaused = true; restartAutoplay(); });
    peopleSection.addEventListener('mouseleave', function () { peoplePaused = false; restartAutoplay(); });
    peopleSection.addEventListener('focusin', function () { peoplePaused = true; restartAutoplay(); });
    peopleSection.addEventListener('focusout', function () { peoplePaused = false; restartAutoplay(); });
  
  })();


  /* ---------- 6. Botão "voltar ao topo" ---------- */
  var backToTop = document.querySelector('.back-to-top');
  var SHOW_AFTER = 300;    // aparece depois de rolar 300px
  var FADE_AFTER = 1200;   // fica meio transparente depois de 1200px

  function updateBackToTop() {
    if (!backToTop) return;
    var y = window.pageYOffset;
    backToTop.classList.toggle('cd-is-visible', y > SHOW_AFTER);
    backToTop.classList.toggle('cd-fade-out', y > FADE_AFTER);
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();

  var backToTopLink = backToTop && backToTop.querySelector('a');
  if (backToTopLink) backToTopLink.addEventListener('click', function (event) {
    event.preventDefault();
    event.stopPropagation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // @work-strip:start (este trecho não vai para a /work/; ver README)
  /* ---------- 7. Formulário de contato ---------- */
  var form = document.getElementById('contact-form');
  if (form) (function () {
    var status = form.querySelector('.form-status');
    var submitButton = form.querySelector('[type="submit"]');

    var params = new URLSearchParams(location.search);
    var tierParam = params.get('tier') || '';
    var started = false;
    var submitted = false;
    var lastField = '';
    var invalidReported = false;

    function common() {
      var select = form.elements.project_type;
      return { form_id: 'contact_home', item_id: select ? select.value : '', tier: tierParam || 'none' };
    }
    function withCommon(extra) {
      var p = common();
      Object.keys(extra || {}).forEach(function (k) { p[k] = extra[k]; });
      return p;
    }
    function markStarted(event) {
      if (event.target && event.target.name) lastField = event.target.name;
      if (started) return;
      started = true;
      track('form_start', common());
    }
    form.addEventListener('focusin', markStarted);
    form.addEventListener('input', markStarted);

    // campos inválidos: um evento por tentativa de envio
    form.addEventListener('invalid', function (event) {
      if (invalidReported) return;
      invalidReported = true;
      track('form_error', withCommon({ error_type: 'validation', field: event.target.name }));
    }, true);

    function filledCount() {
      var n = 0;
      Array.prototype.forEach.call(form.elements, function (field) {
        if (field.name && field.type !== 'submit' && field.type !== 'hidden' && field.value) n++;
      });
      return n;
    }
    window.addEventListener('pagehide', function () {
      if (started && !submitted) {
        track('form_abandon', withCommon({ last_field: lastField, fields_filled: filledCount(), transport_type: 'beacon' }));
      }
    });

    function setStatus(message, isError) {
      status.textContent = message;
      status.classList.toggle('error', !!isError);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      invalidReported = false;
      submitted = true;
      var leadParams = common();
      track('form_submit', leadParams);
      var data = new FormData(form);

      // Texto visível da opção escolhida num select (em vez do valor interno)
      function optionLabel(name) {
        var field = form.elements[name];
        if (!field || !field.options || field.selectedIndex < 0) return data.get(name) || '';
        return field.options[field.selectedIndex].text.trim();
      }

      // Sem FORM_ENDPOINT: abre o e-mail do visitante com tudo preenchido
      if (!FORM_ENDPOINT) {
        var subject = t('mailSubject') + ' - ' + optionLabel('project_type') + ' (' + data.get('name') + ')';
        var sizeLabel = form.querySelector('label[for="contact-size"]');
        var sizeLine = data.get('company_size')
          ? (sizeLabel ? sizeLabel.textContent.trim() : 'Company size') + ': ' + optionLabel('company_size') + '\n'
          : '';
        var text =
          t('mailName') + ': ' + data.get('name') + '\n' +
          t('mailEmail') + ': ' + data.get('email') + '\n' +
          t('mailProject') + ': ' + optionLabel('project_type') + '\n' +
          sizeLine +
          t('mailBudget') + ': ' + data.get('budget') + '\n\n' +
          data.get('message');
        window.location.href = 'mailto:' + CONTACT_EMAIL +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(text);
        track('generate_lead', withCommon({ method: 'mailto' }));
        setStatus(t('mailOpened'));
        return;
      }

      // Com FORM_ENDPOINT (ex.: Formspree): envia sem sair da página
      data.append('_subject', t('mailSubject') + ' - ' + optionLabel('project_type'));
      data.append('_replyto', data.get('email'));
      if (tierParam) data.append('tier', tierParam);
      var attribution = (window.nucleoAttribution && window.nucleoAttribution()) || {};
      Object.keys(attribution).forEach(function (key) {
        if (attribution[key]) data.append(key, attribution[key]);
      });
      data.append('lang', html.lang);
      data.append('page', location.pathname);
      submitButton.disabled = true;
      setStatus(t('sending'));

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) {
            var failure = new Error('HTTP ' + response.status);
            failure.status = response.status;
            throw failure;
          }
          track('generate_lead', leadParams);
          form.reset();
          setStatus(t('sent'));
        })
        .catch(function (error) {
          submitted = false;
          track('form_error', withCommon({
            error_type: error && error.status ? (error.status >= 500 ? 'http_5xx' : 'http_4xx') : 'network'
          }));
          setStatus(t('error', { email: CONTACT_EMAIL }), true);
        })
        .then(function () {
          submitButton.disabled = false;
        });
    });

    // ?interest=crm-10-days preseleciona o tipo de projeto no formulário
    var interest = new URLSearchParams(location.search).get('interest');
    if (interest) {
      var select = form.elements.project_type;
      if (select) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].value === interest) { select.value = interest; break; }
        }
      }
    }
  })();
  // @work-strip:end


  /* ---------- 8. Troca de idioma (EN/PT) ----------
     Ao clicar no botão de idioma, leva junto o "#..." atual
     (ex.: um projeto aberto continua aberto na outra língua). */
  document.querySelectorAll('.lang-switch').forEach(function (link) {
    link.addEventListener('click', function () {
      link.href = link.getAttribute('href').split('#')[0] + location.hash;
    });
  });


  /* ---------- 9. Medição (Google Analytics 4) ----------
     track() só envia se o visitante aceitou (nucleoTrack, em head.njk).
     Links com data-track="cta|schedule|email" viram eventos; data-item, data-tier,
     data-loc e data-form-started complementam. */
  function track(name, params) {
    if (window.nucleoTrack) window.nucleoTrack(name, params);
  }

  var TRACK_EVENTS = { cta: 'cta_click', schedule: 'schedule_click', email: 'email_click' };

  document.addEventListener('click', function (event) {
    var node = event.target.closest && event.target.closest('[data-track]');
    if (!node) return;
    var kind = node.getAttribute('data-track');
    var eventName = TRACK_EVENTS[kind];
    if (!eventName) return;
    var params = {
      item_id: node.getAttribute('data-item') || '',
      tier: node.getAttribute('data-tier') || '',
      cta_location: node.getAttribute('data-loc') || '',
      form_started: node.getAttribute('data-form-started') === '1'
    };
    if (kind !== 'cta') params.transport_type = 'beacon';
    else {
      try {
        var url = new URL(node.getAttribute('href') || '', location.href);
        var interest = url.searchParams.get('interest');
        if (interest && url.hash === '#contact') params.interest_param = interest;
      } catch (e) {}
    }
    track(eventName, params);
  });
})();

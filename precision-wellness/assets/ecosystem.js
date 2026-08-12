(function () {
  'use strict';
  const data = window.PWI_DATA;
  if (!data) return;
  const rootPath = '/precision-wellness/';
  const qs = (selector, parent = document) => parent.querySelector(selector);
  const qsa = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
  const programUrl = (program) => program.id === 'performance' ? '/precision-performance/' : rootPath + 'program/?id=' + encodeURIComponent(program.id);
  const evaluationUrl = (program) => '/precision-performance/?program=' + encodeURIComponent(program.id) + '#solicitar';
  const markerById = (id) => data.geneticMarkersData.find((marker) => marker.id === id);

  function headerMarkup() {
    const programLinks = data.programsData.map((program) => `<a href="${programUrl(program)}"><span>${escapeHtml(program.name)}</span>${program.status === 'coming-soon' ? '<small>COMING SOON</small>' : ''}</a>`).join('');
    return `<header class="header"><div class="wrap nav"><a class="brand" href="/" aria-label="Cuadrado DeFi Consulting LLC"><i class="brand-mark" aria-hidden="true"></i><span><strong>CUADRADO</strong><span>DEFI CONSULTING LLC</span></span></a><button class="menu" type="button" aria-expanded="false" aria-controls="primary-nav">Menú</button><nav class="links" id="primary-nav" aria-label="Navegación principal"><a href="${rootPath}">Home</a><div class="program-menu"><button type="button" aria-expanded="false" aria-controls="program-mega">Programs <span aria-hidden="true">⌄</span></button><div class="mega" id="program-mega"><p><small>PRECISION WELLNESS INTELLIGENCE</small><strong>One baseline.<br>Multiple programs.</strong></p><div>${programLinks}</div></div></div><a href="${rootPath}pharmaceutical-services/">Pharmaceutical Services</a><a href="${rootPath}#proceso">How It Works</a><a href="${rootPath}science/">Science</a><a href="/#about">About</a><a class="nav-cta" href="/precision-performance/#solicitar">Request Evaluation</a></nav></div></header>`;
  }

  function footerMarkup() {
    return `<footer class="footer"><div class="wrap footer-grid"><div><a class="footer-brand" href="/">CUADRADO DEFI CONSULTING LLC</a><p>DATA. INTELLIGENCE. STRATEGY.</p><span>Precision Wellness Intelligence · Puerto Rico</span></div><nav aria-label="Footer"><a href="${rootPath}">Programs</a><a href="${rootPath}pharmaceutical-services/">Pharmaceutical Services</a><a href="${rootPath}science/">Science</a><a href="/precision-performance/terms.html">Terms & Conditions</a><a href="mailto:info@cuadradodeficonsulting.com">Contact</a></nav></div><div class="wrap footer-legal">© 2026 Cuadrado DeFi Consulting LLC. Educational and professional wellness services; not diagnosis or treatment.</div></footer>`;
  }

  function initShell() {
    const header = qs('#site-header');
    const footer = qs('#site-footer');
    if (header) header.innerHTML = headerMarkup();
    if (footer) footer.innerHTML = footerMarkup();
    const siteHeader = qs('.header');
    const menu = qs('.menu');
    const links = qs('.links');
    const programButton = qs('.program-menu > button');
    const programMenu = qs('.program-menu');
    const closeMenus = () => {
      links?.classList.remove('open');
      menu?.setAttribute('aria-expanded', 'false');
      programMenu?.classList.remove('open');
      programButton?.setAttribute('aria-expanded', 'false');
    };
    menu?.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    programButton?.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = programMenu.classList.toggle('open');
      programButton.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (event) => { if (!programMenu?.contains(event.target)) closeMenus(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeMenus(); programButton?.focus(); } });
    qsa('.links a').forEach((link) => link.addEventListener('click', closeMenus));
    const onScroll = () => siteHeader?.classList.toggle('scrolled', scrollY > 24);
    addEventListener('scroll', onScroll, {passive:true}); onScroll();
  }

  function programCard(program, featured = false) {
    const active = program.status === 'active';
    const coming = program.status === 'coming-soon';
    return `<article class="program ${featured ? 'featured' : ''} ${active ? 'flagship' : ''} ${coming ? 'soon' : ''} reveal"><small>PROGRAM ${escapeHtml(program.number)}${active ? ' · FLAGSHIP' : ''}</small>${coming ? '<span class="status">COMING SOON</span>' : ''}<h3>${escapeHtml(program.name)}</h3><p class="tagline">${escapeHtml(program.positioning)}</p><p>${escapeHtml(program.promise)}</p><div class="traits">${program.domains.slice(0, featured ? 6 : 4).map((domain) => `<span>${escapeHtml(domain)}</span>`).join('')}</div><div class="program-meta"><span>${program.markerIds.length ? program.markerIds.length + ' relevant markers' : 'Separate validated panel required'}</span><a class="program-link" href="${programUrl(program)}">${active ? 'Explore flagship' : coming ? 'View future service' : 'Explore program'} →</a></div></article>`;
  }

  function renderHome() {
    const featured = qs('#featured-programs');
    const grid = qs('#program-grid');
    const baseline = qs('#baseline-programs');
    if (featured) featured.innerHTML = data.programsData.filter((program) => program.featured).map((program) => programCard(program, true)).join('');
    if (grid) grid.innerHTML = data.programsData.filter((program) => !program.featured).map((program) => programCard(program)).join('');
    if (baseline) baseline.innerHTML = data.programsData.filter((program) => program.id !== 'pharmacogenomics').map((program) => `<a href="${programUrl(program)}"><small>${escapeHtml(program.number)}</small><span>${escapeHtml(program.name.replace('Precision ', ''))}</span></a>`).join('');
  }

  function markerCard(marker, showPrograms) {
    const programs = marker.programs.map((id) => data.programsData.find((program) => program.id === id)?.name.replace('Precision ', '')).filter(Boolean);
    return `<article class="marker-card" data-category="${escapeHtml(marker.category)}" data-search="${escapeHtml([marker.gene,marker.canonicalGene,marker.displayGene,marker.snp,...marker.traits,...programs].join(' ').toLowerCase())}"><div><span class="marker-gene">${escapeHtml(marker.displayGene)}</span><code>${escapeHtml(marker.snp)}</code></div><p>${escapeHtml(marker.traits.join(' · '))}</p><small>${escapeHtml(marker.category)}${marker.isAdditionalInsight ? ' · Additional insight' : ''}</small>${showPrograms ? `<div class="marker-programs">${programs.map((program) => `<span>${escapeHtml(program)}</span>`).join('')}</div>` : ''}<details><summary>Interpretation limitation</summary><p>${escapeHtml(marker.limitations)}</p></details></article>`;
  }

  function pharmaceuticalComponent() {
    return `<div class="pharm-card program-pharm"><p class="eyebrow">PHARMACEUTICAL CONSULTATION</p><h3>Medication and supplement context matters.</h3><p>Cuando corresponde, los hallazgos genéticos se interpretan junto con medicamentos, OTC, vitaminas, suplementos, cafeína, estimulantes, estilo de vida, objetivos e información de salud disponible.</p><div class="review-grid"><span>Medication review</span><span>OTC review</span><span>Supplement review</span><span>Drug–nutrient considerations</span><span>Potential duplications</span><span>Adherence & education</span><span>Safety considerations</span><span>Referral when appropriate</span></div><p class="scope-note">La revisión no constituye prescripción. Los genes nutrigenómicos actuales no se utilizan automáticamente para predecir respuesta a medicamentos.</p><a class="program-link" href="${rootPath}pharmaceutical-services/">Explore the professional service →</a></div>`;
  }

  function renderProgramPage() {
    const mount = qs('#program-page');
    if (!mount) return;
    const id = new URLSearchParams(location.search).get('id') || 'performance';
    const program = data.programsData.find((item) => item.id === id) || data.programsData[0];
    document.title = `${program.name} | Precision Wellness Intelligence`;
    const description = qs('meta[name="description"]');
    if (description) description.content = program.positioning + ' Professional interpretation and pharmaceutical consultation in Puerto Rico.';
    let canonical = qs('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = 'https://cuadradodeficonsulting.com' + rootPath + 'program/?id=' + encodeURIComponent(program.id);
    [['og:title',document.title],['og:description',description?.content || program.positioning],['og:url',canonical.href]].forEach(([property,content]) => {
      let meta = qs(`meta[property="${property}"]`);
      if (!meta) { meta = document.createElement('meta'); meta.setAttribute('property',property); document.head.appendChild(meta); }
      meta.content = content;
    });
    const markers = program.markerIds.map(markerById).filter(Boolean);
    const examples = program.examples.map(markerById).filter(Boolean);
    const coming = program.status === 'coming-soon';
    const modules = data.advancedModules.filter((module) => module.programs.includes(program.id));
    const advancedSection = modules.length ? `<section class="section"><div class="wrap">${modules.map((module) => `<div class="advanced-module"><p class="eyebrow">ADVANCED INTERPRETATION MODULE</p><h2>${escapeHtml(module.name)}</h2><p class="lead">${escapeHtml(module.type)} · ${module.markerIds.length} contextual markers</p><p>${escapeHtml(module.limitation)}</p><a class="program-link" href="${rootPath}science/?program=${encodeURIComponent(program.id)}">Explore applicable markers →</a></div>`).join('')}</div></section>` : '';
    mount.innerHTML = `<section class="program-hero"><div class="wrap"><a class="back-link" href="${rootPath}#programas">← All programs</a><p class="eyebrow">PROGRAM ${escapeHtml(program.number)}${program.status === 'active' ? ' · FLAGSHIP' : ''}</p><h1>${escapeHtml(program.name)}</h1><p class="program-positioning">${escapeHtml(program.positioning)}</p><p class="hero-copy">${escapeHtml(program.promise)}</p>${coming ? '<span class="coming-pill">COMING SOON · PROFESSIONAL SERVICE EXPANSION</span>' : `<div class="actions"><a class="btn primary" href="${evaluationUrl(program)}">Request an evaluation</a><a class="btn" href="#markers">View genetic examples</a></div>`}</div></section>
    <section class="section alt"><div class="wrap program-intro"><div><p class="eyebrow">Program promise</p><h2>${escapeHtml(program.promise)}</h2></div><div><h3>Who it’s for</h3><p class="lead">${escapeHtml(program.audience)}</p></div></div></section>
    <section class="section"><div class="wrap"><div class="section-head"><p class="eyebrow">What we evaluate</p><div><h2>Key biological<br><em>domains.</em></h2><p class="lead">Los dominios se interpretan juntos, no como conclusiones aisladas.</p></div></div><div class="domain-grid">${program.domains.map((domain,index) => `<article><small>${String(index+1).padStart(2,'0')}</small><h3>${escapeHtml(domain)}</h3></article>`).join('')}</div></div></section>
    <section class="section alt" id="markers"><div class="wrap"><div class="section-head"><p class="eyebrow">Selected genetic examples</p><div><h2>How genetics<br><em>fits the strategy.</em></h2><p class="lead">Estos ejemplos describen lo que podemos evaluar; nunca representan el genotipo, nivel de riesgo ni resultado personal de un cliente.</p></div></div>${coming ? '<div class="notice"><h3>Independent validated PGx panel required</h3><p>This future service will not be populated with the current nutrigenomic markers.</p></div>' : `<div class="marker-grid">${examples.map((item) => markerCard(item,false)).join('')}</div><div class="center-action"><button class="btn" type="button" data-open-markers>View all ${markers.length} markers</button></div>`}</div></section>
    ${advancedSection}
    <section class="section"><div class="wrap pharm">${pharmaceuticalComponent()}<div><p class="eyebrow">Nutrition & lifestyle integration</p><h2>Biology becomes useful<br><em>when context is added.</em></h2><p class="lead">Los hallazgos relevantes se consideran junto con alimentación, actividad, sueño, recuperación, hábitos, objetivos e información disponible. Los biomarcadores pueden incorporarse cuando existan y sean apropiados; la predisposición genética no sustituye su medición.</p></div></div></section>
    <section class="section alt"><div class="wrap"><div class="section-head"><p class="eyebrow">How it works</p><div><h2>One professional process.<br><em>Adapted to your goals.</em></h2></div></div><div class="journey six"><article class="step"><b>01</b><h3>ASSESS</h3><p>Goals, history, lifestyle, nutrition, medications and supplements.</p></article><article class="step"><b>02</b><h3>ANALYZE</h3><p>Relevant markers, available health data and context.</p></article><article class="step"><b>03</b><h3>INTERPRET</h3><p>Professional evidence-based interpretation.</p></article><article class="step"><b>04</b><h3>CONSULT</h3><p>Medication and supplement context.</p></article><article class="step"><b>05</b><h3>STRATEGIZE</h3><p>Personalized wellness strategy.</p></article><article class="step"><b>06</b><h3>EVOLVE</h3><p>Additional goals and programs when appropriate.</p></article></div></div></section>
    <section class="section alt"><div class="wrap"><div class="section-head"><p class="eyebrow">What you receive</p><div><h2>Professional interpretation.<br><em>Clear next steps.</em></h2></div></div><div class="deliverables">${program.deliverables.map((item,index) => `<article><small>${String(index+1).padStart(2,'0')}</small><p>${escapeHtml(item)}</p></article>`).join('')}</div></div></section>
    <section class="section"><div class="wrap evidence"><article class="notice"><h3>Scientific context</h3><p>${escapeHtml(program.limitations)}</p><p>Genetic association does not equal diagnosis. Genetic predisposition does not establish current biomarker status or destiny.</p></article><article class="notice"><h3>Professional context</h3><p>Interpretation occurs within the program’s scope and may identify issues that warrant evaluation or referral to another healthcare professional.</p><a class="program-link" href="${rootPath}science/">Explore the marker registry →</a></article></div></section>
    <section class="cta alt"><div class="wrap"><p class="eyebrow">Next step</p><h2>${coming ? 'A separate validated PGx pathway is in development.' : 'Begin with a professional evaluation.'}</h2>${coming ? `<a class="btn" href="mailto:info@cuadradodeficonsulting.com?subject=${encodeURIComponent('Precision Pharmacogenomics waitlist')}">Register interest</a>` : `<a class="btn gold" href="${evaluationUrl(program)}">Request evaluation</a>`}</div></section>`;
    if (!coming) createMarkerModal(program, markers);
  }

  function createMarkerModal(program, markers) {
    const modal = document.createElement('div');
    modal.className = 'marker-modal';
    modal.hidden = true;
    modal.innerHTML = `<div class="modal-backdrop" data-close-markers></div><section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="marker-modal-title"><header><div><p class="eyebrow">Complete marker set</p><h2 id="marker-modal-title">${escapeHtml(program.name)}</h2></div><button type="button" data-close-markers aria-label="Close marker list">×</button></header><p class="microcopy">Markers are shown for scientific transparency. No personal genotype, risk category or recommendation is displayed.</p><div class="marker-grid modal-grid">${markers.map((item) => markerCard(item,false)).join('')}</div></section>`;
    document.body.appendChild(modal);
    const opener = qs('[data-open-markers]');
    const close = () => { modal.hidden = true; document.body.classList.remove('modal-open'); opener?.focus(); };
    opener?.addEventListener('click', () => { modal.hidden = false; document.body.classList.add('modal-open'); qs('[data-close-markers]',modal)?.focus(); });
    qsa('[data-close-markers]',modal).forEach((button) => button.addEventListener('click', close));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.hidden) close(); });
  }

  function renderScience() {
    const explorer = qs('#gene-explorer');
    if (!explorer) return;
    const category = qs('#category-filter');
    const program = qs('#program-filter');
    const search = qs('#marker-search');
    [...new Set(data.geneticMarkersData.map((item) => item.category))].forEach((name) => category.insertAdjacentHTML('beforeend', `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`));
    data.programsData.filter((item) => item.markerIds.length).forEach((item) => program.insertAdjacentHTML('beforeend', `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`));
    const requestedProgram = new URLSearchParams(location.search).get('program');
    if (requestedProgram && data.programsData.some((item) => item.id === requestedProgram)) program.value = requestedProgram;
    const render = () => {
      const query = search.value.trim().toLowerCase();
      const filtered = data.geneticMarkersData.filter((item) => (!category.value || item.category === category.value) && (!program.value || item.programs.includes(program.value)) && (!query || [item.gene,item.canonicalGene,item.displayGene,item.snp,...item.traits].join(' ').toLowerCase().includes(query)));
      qs('#marker-count').textContent = `${filtered.length} of ${data.geneticMarkersData.length} authorized markers`;
      explorer.innerHTML = filtered.map((item) => markerCard(item,true)).join('') || '<p class="empty">No markers match these filters.</p>';
    };
    [category,program].forEach((field) => field.addEventListener('change',render)); search.addEventListener('input',render); render();
  }

  function initReveal() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }),{threshold:.08});
      qsa('.reveal').forEach((element) => observer.observe(element));
    } else qsa('.reveal').forEach((element) => element.classList.add('visible'));
  }

  initShell(); renderHome(); renderProgramPage(); renderScience(); initReveal();
})();

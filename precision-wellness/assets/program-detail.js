(function () {
  'use strict';

  const data = window.PWI_DATA;
  const mount = document.querySelector('#insights-page');
  const programId = document.body.dataset.program;
  if (!data || !mount || !programId) return;

  const program = data.programsData.find((item) => item.id === programId);
  if (!program) return;

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
  const evaluationUrl = `/precision-performance/?program=${encodeURIComponent(program.id)}#solicitar`;
  const primaryUrl = evaluationUrl;
  const primaryLabel = program.requiresSeparatePanel ? 'Register Interest' : 'Request Evaluation';
  const domainDescription = (name) => data.domainDescriptions?.[name] || 'A relevant area interpreted within the complete program context.';
  const decision = program.decision || {
    tension:'Generic wellness advice can leave important individual context unexplored.',
    shift:'This program organizes relevant biology, goals and professional context into one decision-ready view.',
    outcomes:['See which areas deserve attention first','Replace disconnected information with a structured strategy','Leave with clear priorities for action and follow-up']
  };

  function domainGroup(name) {
    const value = name.toLowerCase();
    if (/sleep|recovery|stress|pain|muscle damage|connective/.test(value)) return 'recovery';
    if (/nutri|vitamin|mineral|folate|choline|iron|calcium|zinc|omega|food|starch/.test(value)) return 'nutrition';
    if (/cardio|lipid|ldl|hdl|triglycer|sodium|blood|nitric|homocysteine/.test(value)) return 'cardiometabolic';
    if (/metabolic|energy|composition|glucose|insulin|weight|appetite|hunger|eating|fat response/.test(value)) return 'metabolic';
    if (/performance|exercise|strength|power|endurance|aerobic|activity|injury/.test(value)) return 'performance';
    return 'context';
  }

  function insightFilters() {
    if (program.requiresSeparatePanel) return '';
    const groups = [...new Set(program.domains.map(domainGroup))];
    return `<div class="marker-filters" role="group" aria-label="Filter private insight areas"><button type="button" class="active" data-insight-filter="all" aria-pressed="true">All areas</button>${groups.map((group) => `<button type="button" data-insight-filter="${escapeHtml(group)}" aria-pressed="false">${escapeHtml(group)}</button>`).join('')}</div><p class="filter-result" id="visible-insight-count" aria-live="polite">${program.domains.length} program domains shown</p>`;
  }

  function privateInsightMap() {
    if (program.requiresSeparatePanel) {
      return `<div class="pgx-boundary" role="note"><p class="eyebrow">CLINICAL PGx ARCHITECTURE</p><h3>Medication-specific precision through PharmD interpretation</h3><p>Precision Pharmacogenomics integrates a validated PGx panel, a current medication profile, a medication-specific evidence framework, PharmD consultation and professional coordination.</p><div class="pgx-equation"><span>Validated PGx panel</span><b>+</b><span>Medication profile</span><b>+</b><span>Evidence review</span><b>+</b><span>PharmD consultation</span><b>=</b><span>Private medication insight</span></div></div>`;
    }
    return `<div class="insight-marker-grid">${program.domains.map((name, index) => `<article class="insight-marker private-domain-card" data-insight-card data-domain-group="${escapeHtml(domainGroup(name))}"><div class="marker-top"><div><strong>${String(index + 1).padStart(2, '0')}</strong><span class="private-badge">PRIVATE ANALYSIS AREA</span></div><span>PROGRAM LENS</span></div><h4>${escapeHtml(name)}</h4><p>${escapeHtml(domainDescription(name))}</p><details><summary>What professional interpretation adds <span aria-hidden="true">+</span></summary><div><h5>Why this area matters</h5><p>This domain is integrated with the complete program, your goals and relevant clinical context to establish personalized significance.</p><h5>What your private report includes</h5><p>The applicable genes, rsIDs, source results and individualized interpretation are included after enrollment is confirmed and the appropriate intake is completed.</p></div></details></article>`).join('')}</div>`;
  }

  function sampleInsight() {
    if (program.requiresSeparatePanel) return '';
    const sampleDomain = program.domains[0] || 'Program-specific biology';
    return `<section class="detail-section sample-section" aria-labelledby="sample-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">SAMPLE INSIGHT STRUCTURE</p><h2 id="sample-title">See professional interpretation<br><em>in action.</em></h2><p>This preview shows how a private finding is transformed into clinical relevance, priority and personalized strategy.</p></div><div class="sample-insight">
      <article class="sample-explanation"><p class="sample-domain">${escapeHtml(sampleDomain)}</p><h3>A signal becomes useful when it answers a better question.</h3><div class="private-id-line"><span aria-hidden="true">PRIVATE</span><strong>Gene and rsID disclosed in your enrolled-program report</strong></div><h4>Clinical relevance</h4><p>A relevant finding helps establish areas for prioritization, monitoring and professional discussion within the selected program.</p><h4>Why professional context matters</h4><p>The source result is reviewed with goals, lifestyle, available biomarkers and other appropriate information before a strategy is developed.</p><div class="sample-tags"><span>Evidence-informed</span><span>Program-specific context</span><span>PharmD review</span></div></article>
      <aside class="sample-result" aria-label="Private report preview"><p class="eyebrow">PRIVATE REPORT PREVIEW</p><dl><div><dt>Gene</dt><dd>Revealed after enrollment</dd></div><div><dt>rsID</dt><dd>Revealed after enrollment</dd></div><div><dt>Source result</dt><dd>Added through the appropriate workflow</dd></div><div><dt>Interpretation</dt><dd>Personalized after professional review</dd></div><div><dt>Priority</dt><dd>Established from your complete context</dd></div></dl><h4>Your strategic advantage</h4><p>You receive a prioritized interpretation and next-step framework—not a disconnected list of genetic terms.</p><h4>Action priority</h4><p>Defined during professional consultation.</p></aside>
    </div></div></section>`;
  }

  function enrollmentSection() {
    const items = program.requiresSeparatePanel
      ? ['Validated medication-specific panel inventory','Medication-profile review','Evidence-based result interpretation','Pharmacist consultation and coordination','Private medication insight report']
      : ['Program-specific gene and rsID inventory','Your available source results in context','Professional interpretation by program domain','Priority matrix and personalized strategy','Consultation notes and follow-up framework'];
    const availability = program.requiresSeparatePanel
      ? 'This medication-specific pathway combines validated PGx data with a current medication profile and PharmD interpretation.'
      : 'These details are included after program enrollment is confirmed and the appropriate intake is completed. They are not published on the public website.';
    return `<section class="detail-section unlock-section" id="private-analysis" aria-labelledby="unlock-title"><div class="detail-wrap"><div class="unlock-panel"><div class="unlock-intro"><p class="eyebrow">INCLUDED WITH PROGRAM ENROLLMENT</p><span class="lock-mark" aria-hidden="true">PRIVATE</span><h2 id="unlock-title">The list is data.<br><em>The interpretation is the value.</em></h2><p>${availability}</p><a class="detail-button primary" href="${primaryUrl}">${primaryLabel}</a><small>No genetic or medical information is collected on this public page.</small></div><ol class="unlock-list">${items.map((item, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><strong>${escapeHtml(item)}</strong></li>`).join('')}</ol></div></div></section>`;
  }

  const baselineLabel = program.requiresSeparatePanel ? 'VALIDATED MEDICATION-SPECIFIC PGx PATHWAY' : 'WELLNESS GENETIC BASELINE';
  const analysisLabel = program.requiresSeparatePanel ? 'Validated medication-specific PGx analysis' : 'Private, program-specific analysis';
  const domainCards = program.domains.map((name, index) => `<article><span>${String(index + 1).padStart(2, '0')}</span><strong>${escapeHtml(name)}</strong><p>${escapeHtml(domainDescription(name))}</p><small>Included in the program lens</small></article>`).join('');
  const planModules = program.planModules.map((item, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span>${escapeHtml(item)}</li>`).join('');
  const deliverables = program.deliverables.map((item) => `<span>${escapeHtml(item)}</span>`).join('');

  mount.innerHTML = `
    <section class="detail-hero" aria-labelledby="program-title"><div class="detail-wrap"><a class="detail-back" href="/precision-wellness/#programas">← Back to all programs</a><p class="eyebrow">PROGRAM ${escapeHtml(program.number)} · EXPLORE INSIGHTS</p><h1 id="program-title">${escapeHtml(program.name)}</h1><p class="detail-headline">${escapeHtml(program.headline)}</p><p class="detail-intro">${escapeHtml(program.promise)}</p><div class="hero-metrics"><span><strong>${escapeHtml(analysisLabel)}</strong>What is analyzed</span><span><strong>${program.domains.length}</strong>Connected domains</span><span><strong>${escapeHtml(baselineLabel)}</strong>PharmD interpretation</span></div><div class="detail-actions"><a class="detail-button primary" href="${primaryUrl}">${primaryLabel}</a><a class="detail-button" href="#private-analysis">See What Enrollment Includes</a></div><p class="cta-assurance">Clear clinical scope. PharmD review. Secure intake coordinated after enrollment.</p></div></section>

    <section class="detail-section decision-section" aria-labelledby="decision-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">WHY THIS PROGRAM</p><h2 id="decision-title">Stop collecting information.<br><em>Start building direction.</em></h2><p>${escapeHtml(decision.tension)}</p></div><div class="decision-grid"><article><small>THE GAP</small><h3>More data is not always more clarity.</h3><p>${escapeHtml(decision.tension)}</p></article><article><small>THE SHIFT</small><h3>Interpret the pattern, not one isolated signal.</h3><p>${escapeHtml(decision.shift)}</p></article><article class="decision-outcomes"><small>THE VALUE</small><h3>What this program is designed to help you do</h3><ul>${decision.outcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></article></div></div></section>

    <section class="detail-section lens-section" aria-labelledby="lens-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">THE PRECISION LENS</p><h2 id="lens-title">Same person.<br><em>Better question.</em></h2><p>${program.requiresSeparatePanel ? 'Medication-specific evidence, the current medication profile and PharmD judgment establish the clinical PGx lens.' : 'Each program applies a distinct professional lens to relevant biology and context, clarifying the findings that deserve attention and action.'}</p></div><div class="lens-flow" aria-label="Precision interpretation process"><span>${escapeHtml(baselineLabel)}</span><b aria-hidden="true">↓</b><span>${program.requiresSeparatePanel ? 'MEDICATION-SPECIFIC EVIDENCE LENS' : 'PROGRAM-SPECIFIC LENS'}</span><b aria-hidden="true">↓</b><span>PRIVATE FINDINGS</span><b aria-hidden="true">↓</b><span>PHARMD INTERPRETATION</span><b aria-hidden="true">↓</b><span>PERSONALIZED STRATEGY</span></div></div></section>

    <section class="detail-section" aria-labelledby="domains-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">WHAT THIS PROGRAM EVALUATES</p><h2 id="domains-title">One program.<br><em>Multiple connected domains.</em></h2><p>These public domains show the scope of the program without disclosing its specific genes or rsIDs. Biology is interpreted as a connected system, not as isolated conclusions.</p></div><div class="domain-card-grid">${domainCards}</div>${program.prominentStatement ? `<p class="prominent-statement">${escapeHtml(program.prominentStatement)}</p>` : ''}</div></section>

    <section class="detail-section marker-section" id="marker-map" aria-labelledby="marker-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">PRIVATE INSIGHT MAP</p><h2 id="marker-title">See the architecture.<br><em>Understand the value.</em></h2><p>${program.requiresSeparatePanel ? 'A validated medication-specific panel supports the PGx interpretation and private report.' : 'Explore the program domains and the value added through PharmD interpretation. Exact genes, rsIDs and assigned findings are delivered in the private enrolled-program report.'}</p></div>${insightFilters()}<div id="marker-groups">${privateInsightMap()}</div><p class="map-note">The public overview presents program scope; the private report delivers identifiers, findings and personalized clinical priorities.</p></div></section>

    ${enrollmentSection()}

    <section class="detail-section context-section" aria-labelledby="context-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">FROM DATA TO DIRECTION</p><h2 id="context-title">Genetics is one layer.<br><em>Context completes the picture.</em></h2></div><div class="context-equation"><span>PRIVATE GENETIC FINDINGS</span><b>+</b><span>GOALS</span><b>+</b><span>LIFESTYLE</span><b>+</b><span>ANTHROPOMETRICS</span><b>+</b><span>AVAILABLE BIOMARKERS</span><b>+</b><span>MEDICATION / SUPPLEMENT CONTEXT WHEN RELEVANT</span><b>=</b><span>PERSONALIZED STRATEGY</span></div><div class="source-flow"><span>SOURCE RESULT</span><b>→</b><span>PROFESSIONAL INTERPRETATION</span><b>→</b><span>PERSONALIZED STRATEGY</span></div></div></section>

    ${sampleInsight()}

    <section class="detail-section plan-section" aria-labelledby="plan-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">PERSONALIZED PLAN</p><h2 id="plan-title">The test is the baseline.<br><em>The strategy is the product.</em></h2><p>Clients do not simply receive a genetic PDF. Relevant source information is organized into a structured professional interpretation, clear priorities and an individualized strategy.</p></div>${program.clinicalBoundary ? `<p class="clinical-boundary" role="note">${escapeHtml(program.clinicalBoundary)}</p>` : ''}<div class="plan-layout"><ol>${planModules}</ol><aside><p class="eyebrow">POTENTIAL DELIVERABLES</p><div>${deliverables}</div><p>Final scope is determined through professional review and the selected program.</p></aside></div></div></section>

    <section class="detail-section workflow-section" aria-labelledby="workflow-title"><div class="detail-wrap"><div class="section-heading"><p class="eyebrow">PROFESSIONAL WORKFLOW</p><h2 id="workflow-title">Less guessing.<br><em>More structured decisions.</em></h2></div><ol class="professional-workflow"><li><b>01</b><span>Program Enrollment</span></li><li><b>02</b><span>Professional Intake</span></li><li><b>03</b><span>Private Program Analysis</span></li><li><b>04</b><span>Professional Interpretation</span></li><li><b>05</b><span>Personalized Strategy</span></li><li><b>06</b><span>Follow-Up</span></li></ol></div></section>

    <section class="detail-closing" aria-labelledby="closing-title"><div class="detail-wrap"><p class="eyebrow">PRECISION WELLNESS INTELLIGENCE</p><h2 id="closing-title">You do not need more noise.<br><em>You need your next best decision.</em></h2><div class="closing-grid"><article><strong>Interpretation</strong><p>Understand findings relevant to the selected program.</p></article><article><strong>Context</strong><p>Connect private findings with goals, lifestyle and appropriate professional information.</p></article><article><strong>Strategy</strong><p>Translate the combined picture into an individualized plan.</p></article><article><strong>Reassessment</strong><p>Review adherence, outcomes and relevant measurements over time.</p></article></div><div class="detail-actions center"><a class="detail-button primary" href="${primaryUrl}">${primaryLabel}</a><a class="detail-button" href="/precision-wellness/#programas">Compare All Programs</a></div><p class="cta-assurance center">Start with an evaluation to confirm program fit, clinical scope and the appropriate professional pathway.</p><p class="public-firewall">This public page supports program information and scheduling. Sensitive health and genetic information is handled through an authorized secure intake channel after enrollment.</p></div></section>`;

  const filterButtons = [...document.querySelectorAll('[data-insight-filter]')];
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    const selected = button.dataset.insightFilter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    let visible = 0;
    document.querySelectorAll('[data-insight-card]').forEach((card) => {
      const show = selected === 'all' || card.dataset.domainGroup === selected;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const count = document.querySelector('#visible-insight-count');
    if (count) count.textContent = `${visible} program domain${visible === 1 ? '' : 's'} shown`;
  }));
})();

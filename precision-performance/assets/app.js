/* DCLogic is the Claude Design base class; standalone it only needs to exist. */
class DCLogic{}

class Component extends DCLogic {
  renderVals() { return {}; }

  componentDidMount() {
    const root = this.el || document;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const toHtml = (s) => String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/&lt;br\s*\/?&gt;/gi, '<br>');

    const setLang = (lang) => {
      root.querySelectorAll('[data-en]').forEach(el => {
        if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
        el.innerHTML = lang === 'en' ? toHtml(el.getAttribute('data-en')) : el.dataset.es;
      });
      root.querySelectorAll('[data-langtoggle] button').forEach(btn => {
        const on = btn.getAttribute('data-lang') === lang;
        btn.style.background = on ? 'rgba(255,255,255,.9)' : 'transparent';
        btn.style.color = on ? '#070b12' : '#9ea7b4';
        btn.style.fontWeight = on ? '700' : '600';
      });
      try { document.documentElement.lang = lang; } catch(e){}
    };
    root.querySelectorAll('[data-langtoggle] button').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
    });

    const reveals = Array.from(root.querySelectorAll('[data-reveal]')).filter(el => !el.closest('[hidden]'));
    if (!reduce && 'IntersectionObserver' in window) {
      reveals.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(26px)';
        el.style.transition = 'opacity .82s cubic-bezier(.16,1,.3,1), transform .82s cubic-bezier(.16,1,.3,1)';
        el.style.willChange = 'opacity, transform';
      });
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach(el => io.observe(el));
    }

    const hd = root.querySelector('[data-hd]');
    const onScroll = () => {
      if (!hd) return;
      const s = window.scrollY > 40;
      hd.style.background = s ? 'rgba(7,11,18,.82)' : 'rgba(7,11,18,0)';
      hd.style.backdropFilter = s ? 'blur(18px) saturate(160%)' : 'none';
      hd.style.webkitBackdropFilter = s ? 'blur(18px) saturate(160%)' : 'none';
      hd.style.borderBottomColor = s ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,0)';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const routeOverlay = document.createElement('div');
    routeOverlay.className = 'pp-route-transition';
    routeOverlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(routeOverlay);
    root.querySelectorAll('a[href="/"]').forEach(link => {
      link.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank') return;
        event.preventDefault();
        routeOverlay.classList.add('is-active');
        window.setTimeout(() => window.location.assign(link.href), reduce ? 0 : 360);
      });
    });

    const faqDock = root.querySelector('.pp-faq-dock');
    const faqDockToggle = root.querySelector('[data-faq-dock-toggle]');
    const faqDockPanel = root.querySelector('[data-faq-dock-panel]');
    const faqDockClose = root.querySelector('[data-faq-dock-close]');
    const setFaqDockOpen = (open) => {
      if (!faqDock || !faqDockToggle || !faqDockPanel) return;
      faqDock.classList.toggle('is-open', open);
      faqDockToggle.setAttribute('aria-expanded', String(open));
      faqDockPanel.setAttribute('aria-hidden', String(!open));
    };
    if (faqDock && faqDockToggle && faqDockPanel) {
      faqDockToggle.addEventListener('click', () => {
        setFaqDockOpen(faqDockToggle.getAttribute('aria-expanded') !== 'true');
      });
      if (faqDockClose) faqDockClose.addEventListener('click', () => {
        setFaqDockOpen(false);
        faqDockToggle.focus();
      });
      root.querySelectorAll('a[href="#faq"]').forEach(link => {
        link.addEventListener('click', (event) => {
          event.preventDefault();
          setFaqDockOpen(true);
        });
      });
      root.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && faqDock.classList.contains('is-open')) {
          setFaqDockOpen(false);
          faqDockToggle.focus();
        }
      });
    }

    const allFaqItems = root.querySelectorAll('[data-faq-item]');
    allFaqItems.forEach(item => {
      const q = item.querySelector('[data-faq-q]');
      const a = item.querySelector('[data-faq-a]');
      const icon = item.querySelector('[data-faq-icon]');
      q.addEventListener('click', () => {
        const open = a.style.maxHeight && a.style.maxHeight !== '0px';
        allFaqItems.forEach(other => {
          const oa = other.querySelector('[data-faq-a]');
          const oicon = other.querySelector('[data-faq-icon]');
          const oq = other.querySelector('[data-faq-q]');
          oa.style.maxHeight = '0px';
          oa.style.opacity = '0';
          oicon.textContent = '+';
          oq.setAttribute('aria-expanded', 'false');
          other.style.background = 'none';
          other.style.borderLeftColor = 'transparent';
        });
        if (!open) {
          a.style.maxHeight = a.scrollHeight + 40 + 'px';
          a.style.opacity = '1';
          icon.textContent = '−';
          q.setAttribute('aria-expanded', 'true');
          item.style.background = 'rgba(199,166,90,.045)';
          item.style.borderLeftColor = '#c7a65a';
        }
      });
    });

    root.querySelectorAll('.ppm-pathway').forEach(item => {
      item.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        root.querySelectorAll('.ppm-pathway').forEach(other => other.classList.remove('is-open'));
        if (willOpen) item.classList.add('is-open');
      });
    });

    this._initEvalModal(root);

    const pulse = Array.from(root.querySelectorAll('[data-pulse]')).find(el => !el.closest('[hidden]'));
    if (pulse) this._pulse = this._runPulse(pulse, reduce);

    const con = Array.from(root.querySelectorAll('[data-constellation]')).find(el => !el.closest('[hidden]'));
    if (con) this._con = this._runConstellation(con, reduce);

    const waves = Array.from(root.querySelectorAll('[data-biowaves]')).find(el => !el.closest('[hidden]'));
    if (waves) this._waves = this._runBioWaves(waves, reduce);

    const faintHelix = Array.from(root.querySelectorAll('[data-biowaves-faint]')).find(el => !el.closest('[hidden]'));
    if (faintHelix) this._faintHelix = this._runPulse(faintHelix, reduce);

    const faintHelix2 = Array.from(root.querySelectorAll('[data-biowaves-faint2]')).find(el => !el.closest('[hidden]'));
    if (faintHelix2) this._faintHelix2 = this._runPulse(faintHelix2, reduce);

    const autoType = location.hash === '#consulta-inicial' ? 'consulta' : location.hash === '#solicitar-entrenador' ? 'entrenador' : (location.hash === '#solicitar' || location.hash === '#solicitar-cliente') ? 'cliente' : null;
    if (autoType && this._openEvalModal) this._openEvalModal(autoType);
  }

  _runBioWaves(canvas, reduce) {
    const ctx = canvas.getContext('2d');
    let raf, t = 0, W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isMobile = () => window.innerWidth < 720;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const colors = ['rgba(199,166,90,0.5)', 'rgba(216,188,117,0.38)', 'rgba(95,143,168,0.3)'];
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const mobile = isMobile();
      const lineCount = mobile ? 2 : 3;
      const speed = (mobile ? 0.0035 : 0.006) * (reduce ? 0.15 : 1);
      const opacity = mobile ? 0.5 : 1;
      for (let i = 0; i < lineCount; i++) {
        ctx.beginPath();
        ctx.strokeStyle = colors[i % colors.length];
        ctx.globalAlpha = opacity;
        ctx.lineWidth = 1;
        const amp = H * 0.09 * (1 - i * 0.18);
        const freq = 0.006 + i * 0.0015;
        const phase = t * speed + i * 2.1;
        const baseY = H * (0.35 + i * 0.16);
        for (let x = 0; x <= W; x += 6) {
          const y = baseY + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.3 + phase * 1.4) * amp * 0.3;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      t += reduce ? 0.2 : 1;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return { stop: () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); } };
  }

  componentWillUnmount() {
    if (this._pulse) cancelAnimationFrame(this._pulse);
    if (this._con) cancelAnimationFrame(this._con);
  }

  _initEvalModal(root) {
    const EVAL_INBOX = window.CuadradoForms?.inbox || 'info@cuadradodeficonsulting.com';
    const PROGRAM_LABELS = {
      performance: 'Precision Performance™', woman: 'Precision Woman™', longevity: 'Precision Longevity™',
      metabolic: 'Precision Metabolic™', nutrients: 'Precision Nutrients™', 'sleep-recovery': 'Precision Sleep & Recovery™',
      cardiometabolic: 'Precision Cardiometabolic™', digestive: 'Precision Digestive™',
      pharmacogenomics: 'Precision Pharmacogenomics™', 'pharmaceutical-services': 'Pharmaceutical Services'
    };
    const requestedProgram = PROGRAM_LABELS[new URLSearchParams(window.location.search).get('program')] || 'Precision Performance™';

    const overlay = root.querySelector('[data-eval-overlay]');
    if (!overlay) return;
    const card = root.querySelector('[data-eval-card]');
    const step1 = root.querySelector('[data-eval-step="1"]');
    const stepDone = root.querySelector('[data-eval-step="done"]');
    const mailtoLink = root.querySelector('[data-eval-mailto]');
    const copyBtn = root.querySelector('[data-eval-copy]');
    const submitBtn = root.querySelector('[data-eval-submit]');
    const doneMessage = root.querySelector('[data-eval-done-message]');
    const emailFallback = root.querySelector('[data-eval-email-fallback]');
    const stepLabel = root.querySelector('[data-eval-step-label]');
    const title = root.querySelector('[data-eval-title]');
    const summary = root.querySelector('[data-eval-summary]');
    const trainerField = root.querySelector('[data-eval-trainer-field]');
    const typeBtns = root.querySelectorAll('[data-eval-type]');

    let formData = {};
    let selectedType = 'cliente';

    const applyType = (type) => {
      selectedType = type;
      typeBtns.forEach(b => {
        const on = b.getAttribute('data-eval-type') === type;
        b.style.background = on ? 'rgba(255,255,255,.04)' : 'transparent';
        b.style.borderColor = on ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.14)';
        b.style.color = on ? '#f4f0e8' : '#9ea7b4';
        b.style.opacity = on ? '1' : '.6';
      });
      trainerField.style.display = type === 'entrenador' ? 'flex' : 'none';
      title.textContent = type === 'entrenador' ? 'Referir a un cliente' : type === 'consulta' ? 'Consulta inicial · $150' : 'Solicitar evaluación · ' + requestedProgram;
      if (submitBtn) submitBtn.textContent = type === 'consulta' ? 'Enviar solicitud de consulta' : 'Enviar solicitud';
    };
    typeBtns.forEach(b => b.addEventListener('click', () => applyType(b.getAttribute('data-eval-type'))));
    applyType('cliente');

    const showStep = (n) => {
      if (step1) step1.style.display = n === 1 ? 'flex' : 'none';
      if (stepDone) stepDone.style.display = n === 1 ? 'none' : 'flex';
      if (stepLabel) stepLabel.textContent = n === 1 ? '01 · TUS DATOS' : '✓ LISTO';
      overlay.scrollTop = 0;
    };

    const openModal = (type) => {
      applyType(type || 'cliente');
      if (doneMessage) doneMessage.textContent = 'El equipo se pondrá en contacto contigo.';
      if (emailFallback) emailFallback.style.display = 'block';
      showStep(1);
      overlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    };
    const closeModal = () => {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    };
    this._openEvalModal = openModal;

    root.querySelectorAll('[data-open-eval]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(el.getAttribute('data-open-eval'));
      });
    });
    root.querySelector('[data-eval-close]').addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    root.querySelector('[data-eval-done]').addEventListener('click', closeModal);

    step1.addEventListener('submit', async (e) => {
      e.preventDefault();

      const clean = (v, max) => String(v == null ? '' : v)
        .replace(/[<>]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max);
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      const phoneRe = /^[+()\d\s.-]{7,24}$/;

      const raw = Object.fromEntries(new FormData(step1).entries());
      if (String(raw.website || '').trim()) return;
      const nombre = clean(raw.nombre, 80);
      const email = clean(raw.email, 120).toLowerCase();
      const telefono = clean(raw.telefono, 24);
      if (!nombre || !emailRe.test(email) || !phoneRe.test(telefono)) {
        alert('Revisa tu nombre, email y teléfono: alguno no tiene un formato válido.');
        return;
      }

      formData = {
        tipo: selectedType,
        nombre,
        email,
        telefono,
        programa: requestedProgram,
        cliente_referido: clean(raw.cliente_referido, 40),
        gimnasio: clean(raw.gimnasio, 80),
      };

      summary.replaceChildren();
      const summaryName = document.createElement('strong');
      summaryName.style.color = '#f4f0e8';
      summaryName.textContent = formData.nombre || '';
      summary.appendChild(summaryName);
      const addSummaryLine = (value) => {
        summary.appendChild(document.createElement('br'));
        summary.appendChild(document.createTextNode(value));
      };
      addSummaryLine((formData.email || '') + ' · ' + (formData.telefono || ''));
      if (selectedType === 'cliente') addSummaryLine('Programa de interés: ' + formData.programa);
      if (selectedType === 'entrenador' && formData.cliente_referido) {
        addSummaryLine('Código de referencia: ' + formData.cliente_referido);
      }
      if (formData.gimnasio) addSummaryLine(formData.gimnasio);

      const esConsulta = selectedType === 'consulta';
      if (doneMessage) doneMessage.textContent = 'Enviando tu solicitud directamente al correo corporativo…';
      if (emailFallback) emailFallback.style.display = 'none';

      const esEntrenador = selectedType === 'entrenador';
      const subject = (esConsulta
        ? 'Solicitud de consulta inicial · $150 — '
        : esEntrenador
          ? 'Referido de entrenador — '
          : 'Solicitud de evaluación · ' + formData.programa + ' — ') + formData.nombre;
      const lines = [
        esConsulta ? 'Tipo: consulta inicial · $150' : esEntrenador ? 'Tipo: entrenador refiriendo un cliente' : 'Tipo: atleta / cliente',
        'Nombre: ' + formData.nombre,
        'Email: ' + formData.email,
        'Teléfono / WhatsApp: ' + formData.telefono,
      ];
      if (!esEntrenador && !esConsulta) lines.push('Programa de interés: ' + formData.programa);
      if (esEntrenador && formData.cliente_referido) lines.push('Código de referencia: ' + formData.cliente_referido);
      if (formData.gimnasio) lines.push('Gimnasio / entrenador: ' + formData.gimnasio);
      lines.push(
        '',
        'Este mensaje es únicamente para coordinación. No contiene información genética, diagnósticos, laboratorios ni medicamentos.',
        'Enviado desde la página de Precision Performance™',
        new Date().toLocaleString('es-PR')
      );

      this._evalBody = lines.join('\n');
      const delivery = window.CuadradoForms;
      const mailtoHref = delivery
        ? delivery.mailto(subject, this._evalBody)
        : 'mailto:' + EVAL_INBOX + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(this._evalBody);

      if (mailtoLink) mailtoLink.setAttribute('href', mailtoHref);
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '.6';
        submitBtn.textContent = 'Enviando…';
      }

      try {
        if (!delivery) throw new Error('Delivery service unavailable.');
        await delivery.submit({
          name: formData.nombre,
          email: formData.email,
          _replyto: formData.email,
          phone_whatsapp: formData.telefono,
          request_type: esConsulta ? 'Initial consultation · $150' : esEntrenador ? 'Trainer referral' : 'Program evaluation',
          program: formData.programa,
          referral_code: formData.cliente_referido,
          gym_or_trainer: formData.gimnasio,
          message: this._evalBody,
          submission_channel: 'Precision Performance evaluation form',
          privacy_confirmation: 'Scheduling only; no genetic, diagnostic, laboratory or medication information.'
        }, { subject });
        if (doneMessage) doneMessage.textContent = 'Tu solicitud fue enviada directamente al correo corporativo. El equipo se pondrá en contacto contigo.';
        if (emailFallback) emailFallback.style.display = 'none';
      } catch (err) {
        if (doneMessage) doneMessage.textContent = 'No pudimos confirmar la entrega automática. Abrimos tu correo con la solicitud preparada como respaldo.';
        if (emailFallback) emailFallback.style.display = 'block';
        try { window.location.href = mailtoHref; } catch (fallbackError) {}
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          applyType(selectedType);
        }
      }

      showStep(2);
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const text = EVAL_INBOX + '\n\n' + (this._evalBody || '');
        const original = copyBtn.textContent;
        const flash = (msg) => {
          copyBtn.textContent = msg;
          setTimeout(() => { copyBtn.textContent = original; }, 2400);
        };
        const done = () => flash('Copiado ✓');
        const fail = () => {
          flash('No se pudo copiar');
          window.prompt('Copia estos datos y envíalos a ' + EVAL_INBOX, text);
        };
        const legacyCopy = () => {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          let ok = false;
          try { ok = document.execCommand('copy'); } catch (err) {}
          document.body.removeChild(ta);
          if (ok) { done(); } else { fail(); }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(legacyCopy);
        } else {
          legacyCopy();
        }
      });
    }
  }

  _runPulse(canvas, reduce) {
    const ctx = canvas.getContext('2d');
    let raf, t = 0, W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isMobile = () => window.innerWidth < 720;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const helixDefs = [
      { xFrac: 0.24, speed: 0.04, baseOpacity: 0.16, radiusFrac: 0.16, rungs: 15, blur: 0,   drift: 5,  driftSpeed: 0.04 },
      { xFrac: 0.78, speed: 0.03, baseOpacity: 0.11, radiusFrac: 0.12, rungs: 13, blur: 1.4, drift: 7,  driftSpeed: 0.025 },
      { xFrac: 0.5,  speed: 0.012, baseOpacity: 0.09, radiusFrac: 0.2,  rungs: 17, blur: 2.2, drift: 4,  driftSpeed: 0.03 },
    ];

    const drawHelix = (def, time, W, H, mobile) => {
      const cx = def.xFrac * W;
      const r = def.radiusFrac * Math.min(W, H * 1.4);
      const topY = H * 0.06, botY = H * 0.98;
      const rungCount = mobile ? Math.round(def.rungs * 0.7) : def.rungs;
      const angleSpeed = time * def.speed * 0.16;
      const driftX = Math.sin(time * def.driftSpeed * 0.05) * def.drift;
      const midYBand = H * 0.5, bandHalf = H * 0.24;

      ctx.save();
      if (def.blur) ctx.filter = 'blur(' + def.blur + 'px)';

      const strandPts = [[], []];
      for (let s = 0; s < 2; s++) {
        const phase = s === 0 ? 0 : Math.PI;
        for (let i = 0; i <= rungCount; i++) {
          const p = i / rungCount;
          const y = topY + p * (botY - topY);
          const angle = angleSpeed + p * Math.PI * 2.1 + phase;
          const x = cx + driftX + Math.cos(angle) * r;
          const depth = (Math.sin(angle) + 1) / 2;
          strandPts[s].push({ x, y, depth });
        }
      }

      for (let s = 0; s < 2; s++) {
        ctx.beginPath();
        strandPts[s].forEach((pt, i) => { if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
        ctx.strokeStyle = 'rgba(199,166,90,' + (def.baseOpacity * 1.1).toFixed(3) + ')';
        ctx.lineWidth = mobile ? 1 : 1.3;
        ctx.stroke();
      }

      for (let i = 0; i <= rungCount; i += 1) {
        const a = strandPts[0][i], b = strandPts[1][i];
        if (!a || !b) continue;
        const midDist = Math.abs(a.y - H * 0.5) / (H * 0.5);
        const fade = 1 - Math.min(midDist * 0.35, 0.55);
        const op = def.baseOpacity * (0.5 + a.depth * 0.5) * fade;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(95,143,168,' + op.toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
        const nodeOp = op * 1.6;
        [a, b].forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, mobile ? 1.1 : 1.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(216,188,117,' + Math.min(nodeOp, 0.5).toFixed(3) + ')';
          ctx.fill();
        });
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const mobile = isMobile();
      const activeHelices = mobile ? helixDefs.slice(0, 2) : helixDefs;
      activeHelices.forEach((def) => drawHelix(def, t, W, H, mobile));
      const darkX = W * 0.5, darkR = Math.max(W, H) * 0.42;
      const grad = ctx.createRadialGradient(darkX, H * 0.42, 0, darkX, H * 0.42, darkR);
      grad.addColorStop(0, 'rgba(7,11,18,0.55)');
      grad.addColorStop(1, 'rgba(7,11,18,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      if (!reduce) t += mobile ? 0.55 : 0.85;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return raf;
  }

  _runConstellation(canvas, reduce) {
    const ctx = canvas.getContext('2d');
    let raf, t = 0, W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const N = 26;
    const nodes = [];
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    for (let i = 0; i < N; i++) {
      nodes.push({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .00025, vy: (Math.random() - .5) * .00025, r: 1 + Math.random() * 2 });
    }
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(n => {
        if (!reduce) { n.x += n.vx; n.y += n.vy; }
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;
      });
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = (a.x - b.x) * W, dy = (a.y - b.y) * H;
          const d = Math.hypot(dx, dy);
          if (d < 150) {
            ctx.strokeStyle = 'rgba(199,166,90,' + (0.14 * (1 - d / 150)) + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath(); ctx.moveTo(a.x * W, a.y * H); ctx.lineTo(b.x * W, b.y * H); ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x * W, n.y * H, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(216,188,117,.5)';
        ctx.fill();
      });
      t += 0.01;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return raf;
  }
}

/* Standalone bootstrap: mount the Claude Design component and style-hover. */
(function(){
  function start(){
    /* style-hover="" is a Claude Design attribute — reimplement it directly. */
    document.querySelectorAll('[style-hover]').forEach(function(el){
      var base = el.getAttribute('style') || '';
      var hov  = el.getAttribute('style-hover') || '';
      var on  = function(){ el.setAttribute('style', base + ';' + hov); };
      var off = function(){ el.setAttribute('style', base); };
      el.addEventListener('mouseenter', on);
      el.addEventListener('mouseleave', off);
      el.addEventListener('focus', on);
      el.addEventListener('blur', off);
    });
    /* Pages not published yet — say so instead of going nowhere. */
    document.querySelectorAll('[data-pending-page]').forEach(function(a){
      a.addEventListener('click', function(e){
        e.preventDefault();
        alert('Esta pagina aun no esta publicada.');
      });
    });
    var c = new Component();
    c.el = document;
    c.componentDidMount();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

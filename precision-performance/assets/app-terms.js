/* DCLogic is the Claude Design base class; standalone it only needs to exist. */
class DCLogic{}

class Component extends DCLogic {
  renderVals() { return {}; }

  componentDidMount() {
    const root = this.el || document;

    /* ---------- language toggle (DOM-only, no re-render) ---------- */
    /* Some data-en values carry a <br>. Escape everything, then allow that one
       tag back in, so markup can never be injected through a translation. */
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

    /* ---------- print / save as PDF ---------- */
    const printBtn = root.querySelector('[data-print]');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
  }
}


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

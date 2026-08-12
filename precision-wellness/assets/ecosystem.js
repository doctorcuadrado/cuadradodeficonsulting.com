(() => {
  const root = document.documentElement;
  const header = document.querySelector('.header');
  const menu = document.querySelector('.menu');
  const links = document.querySelector('.links');
  const langButtons = document.querySelectorAll('[data-lang]');
  const translatable = document.querySelectorAll('[data-en]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setLanguage = (lang) => {
    translatable.forEach((element) => {
      if (!element.dataset.es) element.dataset.es = element.innerHTML;
      element.innerHTML = lang === 'en' ? element.dataset.en : element.dataset.es;
    });
    langButtons.forEach((button) => button.classList.toggle('active', button.dataset.lang === lang));
    root.lang = lang;
  };
  langButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  menu?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  links?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    links.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  }));
  const scroll = () => header?.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', scroll, {passive:true}); scroll();

  if (!reduce && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  } else document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
})();

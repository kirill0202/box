(() => {
  const nav = document.createElement('header');
  nav.className = 'school-nav';
  nav.innerHTML = `<a class="school-nav-brand" href="#home"><span class="school-logo-icon"><img src="assets/school/logo.jpg" alt=""></span><span class="school-logo-name">ШКОЛА БОКСА<br><span>МАКСИМА АЗИМОВА</span></span></a><button type="button" class="school-nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="school-menu"><span></span><span></span><span></span></button><nav id="school-menu" class="school-menu" aria-label="Навигация по сайту" hidden><a href="#home">Главная</a><a href="#school">О школе</a><a href="#benefits">Тренировки</a><a href="#pricing">Цены</a><a href="#reviews">Отзывы</a><a href="#questions">Вопросы</a><a href="#contacts">Контакты</a><a class="school-menu-cta" data-analytics-goal="click_registration" href="https://t.me/MAXIMUS_BOXING_COACH" target="_blank" rel="noopener noreferrer">Записаться</a></nav>`;
  document.body.append(nav);
  const button = nav.querySelector('.school-nav-toggle');
  const menu = nav.querySelector('.school-menu');
  const selectors = {home:'[data-framer-name="Hero Section"]', school:'.gym-school', benefits:'.gym-benefits', pricing:'.gym-pricing', reviews:'.gym-reviews', questions:'.gym-faq', contacts:'.framer-tYT3T'};
  function assignIds() { Object.entries(selectors).forEach(([id, selector]) => { document.querySelectorAll(selector).forEach(el => { if (!el.id && (id !== 'contacts' || el.getClientRects().length)) el.id = id; }); }); }
  function close() { menu.hidden = true; button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Открыть меню'); document.body.classList.remove('school-menu-open'); }
  button.addEventListener('click', () => { if (!menu.hidden) { close(); return; } menu.hidden = false; button.setAttribute('aria-expanded', 'true'); button.setAttribute('aria-label', 'Закрыть меню'); document.body.classList.add('school-menu-open'); });
  nav.addEventListener('click', event => { const link = event.target.closest('a[href^="#"]'); if (!link) return; event.preventDefault(); const selector = selectors[link.getAttribute('href').slice(1)]; const target = selector && [...document.querySelectorAll(selector)].find(el => el.getClientRects().length); close(); target?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'}); });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    let url;
    try { url = new URL(link.href, location.href); } catch { return; }
    if (url.origin !== location.origin || !/(?:^|\/)classes(?:\/|$)/.test(url.pathname)) return;
    event.preventDefault(); event.stopImmediatePropagation();
    close();
    document.querySelector('.gym-school')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { close(); button.focus(); } });
  assignIds(); new MutationObserver(assignIds).observe(document.body, { childList: true, subtree: true });
})();

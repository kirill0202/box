(() => {
  const prices = Array.isArray(window.BOX_PRICES) ? window.BOX_PRICES : [];
  const benefits = [
    ['ЗАНЯТИЯ С ТРЕНЕРОМ', 'Персональные тренировки и помощь в освоении техники бокса.'],
    ['ГРУППА ИЛИ ИНДИВИДУАЛЬНО', 'Выбирайте формат занятий, который подходит именно вам.'],
    ['ДЛЯ ДЕТЕЙ И ВЗРОСЛЫХ', 'В школе занимаются дети, подростки и взрослые.'],
    ['АТМОСФЕРА ШКОЛЫ', 'Тренировки в зале, где важны поддержка и развитие.']
  ];
  function insertBefore(selector, className, build) {
    const original = document.querySelector(selector);
    if (!original || original.previousElementSibling?.classList.contains(className)) return;
    const section = document.createElement('section');
    section.className = className;
    build(section);
    original.before(section);
  }
  function update() {
    insertBefore('[data-framer-name="Pricing Section"]', 'gym-pricing', (section) => {
      section.dataset.analyticsView = 'click_prices';
      section.innerHTML = '<div class="gym-pricing-heading"><p class="gym-detail-label">ТРЕНИРОВКИ</p><h2>СТОИМОСТЬ ЗАНЯТИЙ</h2><p>Выберите групповые или индивидуальные занятия боксом и уточните детали у тренера.</p></div><div class="gym-pricing-grid"></div><p class="gym-pricing-note">Актуальную стоимость уточняйте у тренера.</p>';
      const grid = section.querySelector('.gym-pricing-grid');
      prices.forEach(([title, amount, description]) => {
        const card = document.createElement('article');
        card.className = 'gym-price-card';
        const heading = document.createElement('h3'); heading.textContent = title;
        const price = document.createElement('strong'); price.textContent = amount;
        const detail = document.createElement('p'); detail.textContent = description;
        const link = document.createElement('a'); link.dataset.analyticsGoal = 'click_registration'; link.href = 'https://t.me/MAXIMUS_BOXING_COACH'; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'Записаться';
        card.append(heading, price, detail, link); grid.append(card);
      });
    });
    insertBefore('[data-framer-name="Why Us Section"]', 'gym-benefits', (section) => {
      section.innerHTML = '<p class="gym-detail-label">НАША ШКОЛА</p><h2>ПОЧЕМУ У НАС</h2><p class="gym-benefits-intro">Бокс, поддержка тренера и занятия в подходящем вам формате.</p><div class="gym-benefits-grid"></div>';
      const grid = section.querySelector('.gym-benefits-grid');
      benefits.forEach(([title, text], index) => {
        const card = document.createElement('article'); card.className = 'gym-benefit-card';
        const number = document.createElement('strong'); number.textContent = String(index + 1).padStart(2, '0');
        const heading = document.createElement('h3'); heading.textContent = title;
        const description = document.createElement('p'); description.textContent = text;
        card.append(number, heading, description); grid.append(card);
      });
    });
  }
  update();
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
})();

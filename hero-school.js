(() => {
  function setText(element, value) {
    if (element && element.textContent.trim() !== value) element.textContent = value;
  }
  function update() {
    const hero = document.querySelector('[data-framer-name="Hero Section"]');
    if (!hero) return;
    setText(hero.querySelector('[data-framer-name="Top Type"] h1'), 'ШКОЛА');
    setText(hero.querySelector('[data-framer-name="Bottom Type"] h1'), 'БОКСА');
    setText(hero.querySelector('.framer-102vlvk p'), 'МАКСИМА АЗИМОВА');
    setText(hero.querySelector('.framer-wvq326 p'), 'Тренировки по боксу для детей и взрослых в Лобне.');
    hero.querySelectorAll('[data-framer-name="Buttons"] a').forEach((link) => {
      const labels = link.querySelectorAll('p');
      const text = link.textContent.toLowerCase();
      if (text.includes('enroll') || text.includes('записаться')) {
        labels.forEach(label => setText(label, 'Записаться'));
        if (link.getAttribute('href') !== 'https://t.me/MAXIMUS_BOXING_COACH') link.href = 'https://t.me/MAXIMUS_BOXING_COACH';
        link.target = '_blank'; link.rel = 'noopener noreferrer';
      } else if (text.includes('view classes') || text.includes('о школе')) {
        labels.forEach(label => setText(label, 'О школе'));
        if (link.getAttribute('href') !== '#school') link.setAttribute('href', '#school');
      }
    });
    const school = document.querySelector('.gym-school');
    if (school && school.id !== 'school') school.id = 'school';
  }
  update();
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true, characterData: true });
})();

(() => {
  function setText(element, value) {
    if (element && element.textContent.trim() !== value) element.textContent = value;
  }
  function ensureTag(element, tagName) {
    if (!element || element.tagName.toLowerCase() === tagName) return element;
    const replacement = document.createElement(tagName);
    for (const attribute of element.attributes) replacement.setAttribute(attribute.name, attribute.value);
    replacement.replaceChildren(...element.childNodes);
    element.replaceWith(replacement);
    return replacement;
  }
  function update() {
    const hero = document.querySelector('[data-framer-name="Hero Section"]');
    if (!hero) return;
    setText(ensureTag(hero.querySelector('[data-framer-name="Top Type"] .framer-text'), 'p'), 'ШКОЛА');
    setText(ensureTag(hero.querySelector('[data-framer-name="Bottom Type"] .framer-text'), 'p'), 'БОКСА');
    setText(ensureTag(hero.querySelector('.framer-102vlvk .framer-text'), 'h1'), 'Школа бокса Максима Азимова в Лобне');
    setText(hero.querySelector('.framer-wvq326 p'), 'Групповые и индивидуальные тренировки для детей, подростков и взрослых.');
    hero.querySelectorAll('[data-framer-name="Buttons"] a').forEach((link) => {
      const labels = link.querySelectorAll('p');
      const text = link.textContent.toLowerCase();
      if (text.includes('enroll') || text.includes('записаться')) {
        link.dataset.analyticsGoal = 'click_registration';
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

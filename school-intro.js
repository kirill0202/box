(() => {
  function update() {
    const original = document.querySelector('[data-framer-name="Stats Section"] > [data-framer-name="Stats"]');
    if (!original || original.previousElementSibling?.classList.contains('gym-intro')) return;
    const section = document.createElement('div');
    section.className = 'gym-intro';
    section.innerHTML = '<p class="gym-intro-label">НАШ ПОДХОД</p><div><h2>БОКС ДЛЯ КАЖДОГО</h2><p class="gym-intro-text">В нашей школе бокса в Лобне занимаются дети, подростки и взрослые. Групповые и индивидуальные тренировки подходят как начинающим, так и тем, кто хочет развивать навыки бокса.</p><ul><li>Техника</li><li>Дисциплина</li><li>Поддержка тренера</li></ul></div>';
    original.before(section);
  }
  update();
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
})();

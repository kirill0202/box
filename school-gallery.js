(() => {
  function update() {
    const original = document.querySelector('[data-framer-name="Featured Classes Section"]');
    if (!original || original.previousElementSibling?.classList.contains('gym-school')) return;
    const section = document.createElement('section');
    section.className = 'gym-school';
    section.innerHTML = `<div class="gym-school-heading"><p class="gym-school-label">НАША ШКОЛА</p><h2>БОКС ДЛЯ ТЕХ,<br>КТО ГОТОВ РАСТИ</h2><p>Тренировки, поддержка и атмосфера, в которой хочется становиться сильнее.</p></div><div class="gym-school-gallery"><figure><img src="assets/school/trainer.webp" alt="Тренер по боксу" loading="lazy"><figcaption>ТРЕНЕР</figcaption></figure><figure><img src="assets/school/training.webp" alt="Групповая тренировка в зале" loading="lazy"><figcaption>ТРЕНИРОВКИ</figcaption></figure><figure><img src="assets/school/gym.webp" alt="В зале школы бокса" loading="lazy"><figcaption>НАШ ЗАЛ</figcaption></figure><figure><img src="assets/school/atmosphere.webp" alt="Атмосфера школы бокса" loading="lazy"><figcaption>АТМОСФЕРА</figcaption></figure></div>`;
    original.before(section);
  }
  update();
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
})();

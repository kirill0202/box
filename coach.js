(() => {
  function update() {
    const original = document.querySelector('[data-framer-name="Coach Message Section"]');
    if (!original || original.previousElementSibling?.classList.contains('gym-coach')) return;
    const section = document.createElement('section');
    section.className = 'gym-coach';
    section.innerHTML = `<p class="gym-coach-label">НАШ ТРЕНЕР</p><div class="gym-coach-layout"><div class="gym-coach-photo"><img src="assets/school/coach.png" srcset="assets/school/coach-960.png 960w, assets/school/coach-1600.png 1600w, assets/school/coach.png 2560w" sizes="(max-width: 809px) calc(100vw - 40px), (max-width: 1440px) 45vw, 600px" width="2560" height="1707" alt="Тренер по боксу Максим Азимов" loading="lazy" decoding="async"></div><div class="gym-coach-content"><h2>ТРЕНИРОВКИ С ВНИМАНИЕМ К КАЖДОМУ</h2><p>Тренер по боксу Максим Азимов проводит групповые и персональные тренировки в Лобне. На занятиях мы уделяем внимание технике и поддерживаем друг друга — независимо от возраста и уровня подготовки.</p><h3>МАКСИМ АЗИМОВ</h3><p class="gym-coach-role">Тренер школы бокса</p></div></div>`;
    original.before(section);
  }
  update();
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
})();

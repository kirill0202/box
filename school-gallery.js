(() => {
  function update() {
    const original = document.querySelector('[data-framer-name="Featured Classes Section"]');
    if (!original || original.previousElementSibling?.classList.contains('gym-school')) return;
    const section = document.createElement('section');
    section.className = 'gym-school';
    section.innerHTML = '<div class="gym-school-heading"><p class="gym-school-label">НАША ШКОЛА</p><h2>БОКС ДЛЯ ТЕХ,<br>КТО ГОТОВ РАСТИ</h2><p>Тренировки, поддержка и атмосфера, в которой хочется становиться сильнее.</p></div><div class="gym-gallery-controls"><button type="button" class="gym-gallery-prev" aria-label="Предыдущее фото">←</button><button type="button" class="gym-gallery-next" aria-label="Следующее фото">→</button></div><div class="gym-school-gallery" aria-label="Фотографии школы"></div>';
    const gallery = section.querySelector('.gym-school-gallery');
    (Array.isArray(window.BOX_GALLERY) ? window.BOX_GALLERY : []).forEach(photo => {
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = photo.src; image.alt = photo.alt || photo.title; image.loading = 'lazy'; image.decoding = 'async';
      const caption = document.createElement('figcaption'); caption.textContent = photo.title;
      figure.append(image, caption); gallery.append(figure);
    });
    const scroll = direction => {
      const card = gallery.querySelector('figure');
      if (card) gallery.scrollBy({ left: direction * (card.getBoundingClientRect().width + 8), behavior: 'smooth' });
    };
    section.querySelector('.gym-gallery-prev').addEventListener('click', () => scroll(-1));
    section.querySelector('.gym-gallery-next').addEventListener('click', () => scroll(1));
    original.before(section);
  }
  update();
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
})();

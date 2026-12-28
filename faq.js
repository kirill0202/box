(() => {
  const content = [
    ['Можно ли заниматься без опыта?', 'Да, тренировки подходят начинающим.'],
    ['С какого возраста принимают детей?', 'Возраст и подходящий формат занятий можно уточнить у тренера перед записью.'],
    ['Что необходимо для первой тренировки?', 'Перед занятием уточните у тренера, какую одежду и экипировку взять с собой.'],
    ['Сколько стоят занятия?', 'Цены указаны в разделе стоимости. Актуальные условия уточняйте у тренера.'],
    ['Можно ли заниматься индивидуально?', 'Да, в школе проходят персональные тренировки по боксу.'],
    ['Где проходят тренировки?', 'Школа бокса находится в Лобне, Московская область. Расположение и детали можно уточнить у тренера.'],
    ['Как записаться?', 'Свяжитесь с тренером через кнопку «Записаться» на сайте.']
  ];
  function update() {
    const original = document.querySelector('.framer-1vfelsl[data-framer-name="Section Wrapper"]');
    if (!original || original.previousElementSibling?.classList.contains('gym-faq')) return;
    const section = document.createElement('section');
    section.className = 'gym-faq';
    const intro = document.createElement('div');
    intro.innerHTML = '<p class="gym-faq-label">ЧАСТЫЕ ВОПРОСЫ</p><h2>ЧТО ВАЖНО ЗНАТЬ</h2><p>Ответы на вопросы перед первой тренировкой.</p>';
    const list = document.createElement('div');
    list.className = 'gym-faq-list';
    content.forEach(([question, answer]) => {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = question;
      const text = document.createElement('p');
      text.textContent = answer;
      details.append(summary, text);
      list.append(details);
    });
    section.append(intro, list);
    original.before(section);
  }
  update();
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
})();

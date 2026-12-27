(() => {
  const content = [
    ['Нужно ли записываться заранее?', 'Да, перед посещением необходима предварительная запись.'],
    ['Какие занятия проходят в клубе?', 'В клубе проходят персональные, групповые и детские занятия, а также тренировки по боксу и ОФП.'],
    ['Для кого подходят тренировки?', 'Занятия доступны детям, подросткам и взрослым.'],
    ['Есть ли персональные тренировки?', 'Да, можно заниматься с личным тренером.'],
    ['Как можно оплатить занятия?', 'Доступна оплата через СБП, банковским переводом и наличными.'],
    ['Есть ли скидки?', 'Есть акции, специальные предложения и скидки, в том числе для льготных категорий. Уточнить действующие условия можно у тренера.'],
    ['Проводятся ли соревнования?', 'Да, клуб занимается организацией и проведением соревнований.']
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

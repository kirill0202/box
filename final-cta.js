(() => {
  const labels = {
    ".framer-1m7t4cz p": "ШКОЛА БОКСА МАКСИМА АЗИМОВА",
    ".framer-dhqmlw h2": "НАЧНИ",
    ".framer-1hxfvmh h2": "ТРЕНИРОВАТЬСЯ",
    ".framer-1bm431y p": "Сделай первый шаг — запишись на тренировку.",
    ".framer-kitwwz p": "• Дети и взрослые",
    ".framer-13fykgh p": "• Групповые занятия",
    ".framer-1ni4x9p p": "• Личный тренер",
  };
  function update() {
    document.querySelectorAll("section.framer-C3xEy").forEach((section) => {
      Object.entries(labels).forEach(([selector, text]) => {
        const element = section.querySelector(selector);
        if (element && element.textContent.trim() !== text)
          element.textContent = text;
      });
      section
        .querySelectorAll('[data-framer-name="Buttons"] a')
        .forEach((link) => {
          const text = link.textContent.toLowerCase();
          let label, href;
          if (text.includes("enroll") || text.includes("записаться")) {
            label = "Записаться";
            link.dataset.analyticsGoal = "click_registration";
            href = "https://t.me/MAXIMUS_BOXING_COACH";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
          } else if (
            text.includes("view classes") ||
            text.includes("о школе")
          ) {
            label = "О школе";
            href = "#school";
          }
          if (!label) return;
          link.querySelectorAll("p").forEach((p) => {
            if (p.textContent.trim() !== label) p.textContent = label;
          });
          if (link.getAttribute("href") !== href)
            link.setAttribute("href", href);
        });
    });
  }
  update();
  new MutationObserver(update).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
})();

// Укажи номер вместо ТЕСТ, например: +7 900 123-45-67.
const gymPhone = "+7 (996) 629-89-88";

function updateGymPhone() {
  document.querySelectorAll('[data-framer-name="Contact Column"] [data-framer-name="Info"]').forEach((info) => {
    if (info.querySelector('.gym-contact-name')) return;
    const name = document.createElement('p');
    name.className = 'gym-contact-name';
    name.textContent = 'Максимов Азимов —';
    info.prepend(name);
  });
  document
    .querySelectorAll('[data-framer-name="Contact Column"] .framer-123x7rn a')
    .forEach((link) => {
      if (link.textContent !== gymPhone) link.textContent = gymPhone;
      const number = gymPhone.replace(/[^\d+]/g, "");
      if (number) {
        const href = `tel:${number}`;
        if (link.getAttribute("href") !== href) link.setAttribute("href", href);
      } else if (link.hasAttribute("href")) link.removeAttribute("href");
    });
}
updateGymPhone();
new MutationObserver(updateGymPhone).observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true,
  attributes: true,
  attributeFilter: ["href"],
});

function updateGymCopyright() {
  if (document.getElementById('school-copyright')) return;
  const copyright = document.createElement('footer');
  copyright.id = 'school-copyright';
  copyright.textContent = `© ${new Date().getFullYear()} Школа бокса Максима Азимова`;
  document.body.append(copyright);
}
updateGymCopyright();
new MutationObserver(updateGymCopyright).observe(document.body, { childList: true });

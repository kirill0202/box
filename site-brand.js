(() => {
  const title = 'Бокс в Лобне для детей и взрослых — школа Максима Азимова';
  const script = document.currentScript;
  const icon = new URL('assets/school/logo.jpg', script.src).href;
  function update() {
    if (document.title !== title) document.title = title;
    document.querySelectorAll('link[rel~="icon"]').forEach(link => {
      if (link.href !== icon) link.remove();
    });
    if (![...document.querySelectorAll('link[rel~="icon"]')].some(link => link.href === icon)) {
      const link = document.createElement('link'); link.rel = 'icon'; link.type = 'image/jpeg'; link.href = icon; document.head.append(link);
    }
  }
  update();
  new MutationObserver(update).observe(document.head, { childList: true, subtree: true, characterData: true });
})();

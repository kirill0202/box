(() => {
  const apiUrl = 'https://api.github.com/repos/kirill0202/box/contents/prices.js';
  const tokenInput = document.querySelector('#token');
  const loadButton = document.querySelector('#load');
  const editor = document.querySelector('#editor');
  const cards = document.querySelector('#cards');
  const status = document.querySelector('#status');
  const saveButton = editor.querySelector('[type="submit"]');
  let loadedSha = null;

  function setStatus(message) { status.textContent = message; }
  function headers() {
    return { Accept: 'application/vnd.github+json', Authorization: `Bearer ${tokenInput.value.trim()}`, 'X-GitHub-Api-Version': '2022-11-28' };
  }
  async function githubRequest(options = {}, url = apiUrl) {
    const response = await fetch(url, { ...options, headers: { ...headers(), ...options.headers } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 409) throw new Error('Файл изменился в GitHub. Загрузите карточки заново и повторите изменения.');
      if (response.status === 401 || response.status === 403 || response.status === 404) throw new Error('Нет доступа к файлу. Проверьте токен и право Contents: Read and write для репозитория box.');
      throw new Error(`GitHub вернул ошибку ${response.status}: ${data.message || 'попробуйте ещё раз'}`);
    }
    return data;
  }
  function decode(content) {
    const bytes = Uint8Array.from(atob(content.replace(/\s/g, '')), c => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  function encode(content) {
    const bytes = new TextEncoder().encode(content);
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }
  function addCard(values = ['', '', '']) {
    const card = document.createElement('section');
    card.className = 'card';
    const header = document.createElement('div'); header.className = 'card-header';
    const title = document.createElement('h2'); title.textContent = 'Карточка';
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove'; remove.textContent = 'Удалить';
    remove.addEventListener('click', () => card.remove());
    header.append(title, remove); card.append(header);
    ['Название', 'Цена', 'Описание'].forEach((labelText, index) => {
      const field = document.createElement('div'); field.className = 'field';
      const label = document.createElement('label'); label.textContent = labelText;
      const input = document.createElement('input'); input.type = 'text'; input.value = values[index] || ''; input.required = index < 2; input.maxLength = 200;
      label.append(input); field.append(label); card.append(field);
    });
    cards.append(card);
  }
  loadButton.addEventListener('click', async () => {
    if (!tokenInput.value.trim()) { setStatus('Введите GitHub-токен.'); return; }
    loadButton.disabled = true; setStatus('Загружаем карточки из GitHub…');
    try {
      const data = await githubRequest();
      const source = decode(data.content);
      const match = source.match(/^window\.BOX_PRICES\s*=\s*([\s\S]*);\s*$/);
      if (!match) throw new Error('Формат файла с карточками не поддерживается.');
      const prices = JSON.parse(match[1]);
      if (!Array.isArray(prices) || !prices.every(row => Array.isArray(row) && row.length === 3 && row.every(value => typeof value === 'string'))) throw new Error('Формат файла с карточками не поддерживается.');
      cards.replaceChildren(); prices.forEach(addCard); loadedSha = data.sha;
      editor.hidden = false; setStatus('Карточки загружены.');
    } catch (error) { setStatus(error.message || 'Не удалось подключиться к GitHub.'); }
    finally { loadButton.disabled = false; }
  });
  const galleryUrl = 'https://api.github.com/repos/kirill0202/box/contents/gallery-data.js';
  const galleryLoad = document.querySelector('#load-gallery');
  const galleryEditor = document.querySelector('#gallery-editor');
  const galleryCards = document.querySelector('#gallery-cards');
  const galleryFiles = document.querySelector('#gallery-files');
  const gallerySave = document.querySelector('#save-gallery');
  const galleryStatus = document.querySelector('#gallery-status');
  let gallerySha = null;
  let photos = [];
  function galleryMessage(message) { galleryStatus.textContent = message; }
  function renderGalleryEditor() {
    galleryCards.replaceChildren();
    photos.forEach(photo => {
      const card = document.createElement('div'); card.className = 'gallery-card';
      const img = document.createElement('img'); img.src = photo.preview || photo.src; img.alt = photo.title;
      const label = document.createElement('label'); label.textContent = 'Подпись к фото';
      const input = document.createElement('input'); input.type = 'text'; input.value = photo.title; input.maxLength = 100; input.required = true;
      input.addEventListener('input', () => { photo.title = input.value; img.alt = input.value; });
      label.append(input);
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove'; remove.textContent = 'Удалить';
      remove.addEventListener('click', () => { if (photo.preview) URL.revokeObjectURL(photo.preview); photos = photos.filter(item => item !== photo); renderGalleryEditor(); });
      card.append(img, label, remove); galleryCards.append(card);
    });
  }
  galleryLoad.addEventListener('click', async () => {
    if (!tokenInput.value.trim()) { galleryMessage('Введите GitHub-токен в поле выше.'); return; }
    galleryLoad.disabled = true; galleryMessage('Загружаем фотографии…');
    try {
      const data = await githubRequest({}, galleryUrl);
      const match = decode(data.content).match(/^window\.BOX_GALLERY\s*=\s*([\s\S]*);\s*$/);
      if (!match) throw new Error('Формат файла фотографий не поддерживается.');
      const loaded = JSON.parse(match[1]);
      if (!Array.isArray(loaded) || !loaded.every(p => p && typeof p.src === 'string' && /^assets\/school\/[a-zA-Z0-9._/-]+$/.test(p.src) && !p.src.includes('..') && typeof p.title === 'string')) throw new Error('Формат файла фотографий не поддерживается.');
      photos.forEach(p => { if (p.preview) URL.revokeObjectURL(p.preview); });
      photos = loaded.map(p => ({ src: p.src, title: p.title, alt: typeof p.alt === 'string' ? p.alt : p.title }));
      gallerySha = data.sha; renderGalleryEditor(); galleryEditor.hidden = false; galleryMessage('Фотографии загружены.');
    } catch (error) { galleryMessage(error.message || 'Не удалось загрузить фотографии.'); }
    finally { galleryLoad.disabled = false; }
  });
  galleryFiles.addEventListener('change', () => {
    const supported = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
    const files = Array.from(galleryFiles.files);
    if (files.some(file => !supported[file.type] || file.size > 3 * 1024 * 1024)) {
      galleryMessage('Выберите JPG, PNG или WebP размером не более 3 МБ на файл.'); galleryFiles.value = ''; return;
    }
    files.forEach(file => photos.push({ src: `assets/school/gallery-${crypto.randomUUID()}.${supported[file.type]}`, title: file.name.replace(/\.[^.]+$/, ''), alt: '', file, preview: URL.createObjectURL(file) }));
    galleryFiles.value = ''; galleryMessage('Новые фотографии добавлены. Нажмите «Сохранить фотографии».'); renderGalleryEditor();
  });
  galleryEditor.addEventListener('submit', async event => {
    event.preventDefault();
    if (!gallerySha || !tokenInput.value.trim()) { galleryMessage('Введите токен и загрузите фотографии заново.'); return; }
    if (photos.some(p => !p.title.trim())) { galleryMessage('Добавьте подпись к каждой фотографии.'); return; }
    gallerySave.disabled = true; galleryLoad.disabled = true;
    try {
      for (const [index, photo] of photos.entries()) {
        if (!photo.file) continue;
        galleryMessage(`Загружаем фото ${index + 1} из ${photos.length}…`);
        const bytes = new Uint8Array(await photo.file.arrayBuffer());
        let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte);
        const imageUrl = `https://api.github.com/repos/kirill0202/box/contents/${photo.src}`;
        await githubRequest({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: 'Добавить фотографию школы', content: btoa(binary), branch: 'main' }) }, imageUrl);
        delete photo.file;
      }
      const data = photos.map(p => ({ src: p.src, title: p.title.trim(), alt: p.alt || p.title.trim() }));
      galleryMessage('Сохраняем галерею…');
      const result = await githubRequest({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: 'Обновить фотографии школы', content: encode('window.BOX_GALLERY = ' + JSON.stringify(data, null, 2) + ';\n'), sha: gallerySha, branch: 'main' }) }, galleryUrl);
      gallerySha = result.content.sha; galleryMessage('Фотографии сохранены. Сайт обновится после публикации, обычно через несколько минут.');
    } catch (error) { galleryMessage((error.message || 'Не удалось сохранить фотографии.') + ' Уже загруженные файлы останутся в репозитории; можно повторить сохранение.'); }
    finally { gallerySave.disabled = false; galleryLoad.disabled = false; }
  });
  document.querySelector('#add').addEventListener('click', () => addCard());
  editor.addEventListener('submit', async event => {
    event.preventDefault();
    if (!loadedSha || !tokenInput.value.trim()) { setStatus('Введите токен и загрузите карточки заново.'); return; }
    const prices = Array.from(cards.querySelectorAll('.card'), card => Array.from(card.querySelectorAll('input'), input => input.value.trim()));
    if (prices.some(row => !row[0] || !row[1])) { setStatus('Заполните название и цену каждой карточки.'); return; }
    saveButton.disabled = true; loadButton.disabled = true; setStatus('Сохраняем изменения в GitHub…');
    try {
      const data = await githubRequest({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: 'Обновить стоимость занятий', content: encode('window.BOX_PRICES = ' + JSON.stringify(prices, null, 2) + ';\n'), sha: loadedSha, branch: 'main' }) });
      loadedSha = data.content.sha;
      setStatus('Сохранено в GitHub. Сайт обновится после публикации, обычно через несколько минут.');
    } catch (error) { setStatus(error.message || 'Не удалось сохранить изменения.'); }
    finally { saveButton.disabled = false; loadButton.disabled = false; }
  });
})();

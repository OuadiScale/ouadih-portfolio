(() => {
  // Datos de la galería. Una colección vacía no aparece en la web.
  const reels = [
  ];
  const accounts = [
  ];

  const show = id => {
    document.getElementById(id).hidden = false;
    document.querySelectorAll('a[href="#' + id + '"]').forEach(link => link.hidden = false);
  };
  if (accounts.length) {
    const list = document.querySelector('.account-list');
    for (const { name, url, work } of accounts) {
      const row = document.createElement('a');
      row.className = 'account reveal';
      row.href = url;
      row.target = '_blank';
      row.rel = 'noopener noreferrer';
      const handle = document.createElement('strong');
      handle.textContent = name;
      const role = document.createElement('span');
      role.textContent = work;
      row.append(handle, role);
      list.append(row);
    }
    show('cuentas');
  }
  if (!reels.length) return;

  const grid = document.querySelector('.reel-grid');
  const template = document.getElementById('reel-template');
  const dialog = document.getElementById('player');
  const video = dialog.querySelector('video');
  const title = document.getElementById('player-title');
  const error = dialog.querySelector('.player-error');
  const footer = dialog.querySelector('.player-foot');
  const [close, prev, next] = dialog.querySelectorAll('button');
  let current = 0;

  // Solo el reproductor tiene una fuente de vídeo, y únicamente mientras está abierto.
  const play = index => {
    current = (index + reels.length) % reels.length;
    const item = reels[current];
    title.textContent = item.title;
    footer.querySelector('span').textContent = (current + 1) + ' / ' + reels.length;
    error.hidden = true;
    error.querySelector('a').href = item.src;
    video.poster = item.poster;
    video.src = item.src;
    video.setAttribute('aria-label', item.title);
    if (!dialog.open) dialog.showModal();
    video.play().catch(() => {
      // Si el navegador bloquea el inicio, siguen disponibles los controles nativos.
      if (video.error) error.hidden = false;
    });
  };
  video.addEventListener('error', () => {
    if (dialog.open && video.hasAttribute('src')) error.hidden = false;
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    video.pause();
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  footer.hidden = reels.length === 1;
  prev.addEventListener('click', () => play(current - 1));
  next.addEventListener('click', () => play(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.target === video || footer.hidden) return;
    if (event.key === 'ArrowLeft') play(current - 1);
    if (event.key === 'ArrowRight') play(current + 1);
  });

  reels.forEach(({ title, details, poster, duration }, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelector('img').src = poster;
    card.querySelector('strong').textContent = title;
    card.querySelector('.reel-caption span').textContent = details;
    card.querySelector('.reel-duration').textContent = duration;
    card.setAttribute('aria-label', ['Reproducir ' + title, details, duration].filter(Boolean).join(', '));
    card.addEventListener('click', () => play(index));
    grid.append(card);
  });
  grid.parentElement.classList.toggle('solo', reels.length === 1);
  show('reels');
})();

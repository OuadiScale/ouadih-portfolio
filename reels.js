(() => {
  // Datos de la galería. Una colección vacía no aparece en la web.
  const reels = [
    { title: "Cómo ganan dinero los bancos", client: "Fran Delgado", duration: "0:39", poster: "assets/reels/fran-delgado-02.webp", src: "assets/reels/fran-delgado-02.mp4" },
    { title: "Dermapen en cabina", client: "Salomé Beauty Concept", duration: "0:34", poster: "assets/reels/salome-beauty-04.webp", src: "assets/reels/salome-beauty-04.mp4" },
    { title: "Conoce Nutrieca con Estela", client: "Nutrieca", duration: "0:28", poster: "assets/reels/nutrieca-05.webp", src: "assets/reels/nutrieca-05.mp4" },
    { title: "Depilación masculina", client: "BodyRoll", duration: "0:16", poster: "assets/reels/bodyroll-01.webp", src: "assets/reels/bodyroll-01.mp4" },
    { title: "Así es un entrenamiento", client: "Nutrieca", duration: "0:40", poster: "assets/reels/nutrieca-01.webp", src: "assets/reels/nutrieca-01.mp4" },
    { title: "Tu primera sesión de láser", client: "BodyRoll", duration: "0:46", poster: "assets/reels/bodyroll-02.webp", src: "assets/reels/bodyroll-02.mp4" },
    { title: "¿Qué harías con 20.000 €?", client: "Fran Delgado", duration: "0:52", poster: "assets/reels/fran-delgado-01.webp", src: "assets/reels/fran-delgado-01.mp4" },
    { title: "Lifting de cejas", client: "Salomé Beauty Concept", duration: "0:30", poster: "assets/reels/salome-beauty-03.webp", src: "assets/reels/salome-beauty-03.mp4" },
    { title: "Conoce BodyRoll", client: "BodyRoll", duration: "0:22", poster: "assets/reels/bodyroll-06.webp", src: "assets/reels/bodyroll-06.mp4" },
    { title: "El centro de Salomé", client: "Salomé Beauty Concept", duration: "0:44", poster: "assets/reels/salome-beauty-10.webp", src: "assets/reels/salome-beauty-10.mp4" },
    { title: "¿Oro o bitcoin?", client: "Fran Delgado", duration: "1:05", poster: "assets/reels/fran-delgado-05.webp", src: "assets/reels/fran-delgado-05.mp4" },
    { title: "La consulta de nutrición", client: "Nutrieca", duration: "1:00", poster: "assets/reels/nutrieca-02.webp", src: "assets/reels/nutrieca-02.mp4" },
    { title: "Cuidado de la piel", client: "Salomé Beauty Concept", duration: "0:22", poster: "assets/reels/salome-beauty-01.webp", src: "assets/reels/salome-beauty-01.mp4" },
    { title: "¿Comprar o alquilar?", client: "Fran Delgado", duration: "0:52", poster: "assets/reels/fran-delgado-04.webp", src: "assets/reels/fran-delgado-04.mp4" },
    { title: "Entrenar con osteoporosis", client: "Nutrieca", duration: "0:39", poster: "assets/reels/nutrieca-03.webp", src: "assets/reels/nutrieca-03.mp4" },
    { title: "El ciclo del vello y el láser", client: "BodyRoll", duration: "1:17", poster: "assets/reels/bodyroll-03.webp", src: "assets/reels/bodyroll-03.mp4" },
    { title: "Tipos de inversión", client: "Fran Delgado", duration: "0:43", poster: "assets/reels/fran-delgado-03.webp", src: "assets/reels/fran-delgado-03.mp4" },
    { title: "Limpieza facial", client: "Salomé Beauty Concept", duration: "0:36", poster: "assets/reels/salome-beauty-02.webp", src: "assets/reels/salome-beauty-02.mp4" },
    { title: "Alejandrita o diodo", client: "BodyRoll", duration: "1:03", poster: "assets/reels/bodyroll-05.webp", src: "assets/reels/bodyroll-05.mp4" },
    { title: "Ejercicios de movilidad", client: "Nutrieca", duration: "1:31", poster: "assets/reels/nutrieca-04.webp", src: "assets/reels/nutrieca-04.mp4" },
    { title: "Piernas cansadas", client: "Salomé Beauty Concept", duration: "0:26", poster: "assets/reels/salome-beauty-05.webp", src: "assets/reels/salome-beauty-05.mp4" },
    { title: "Dónde invertir en España", client: "Fran Delgado", duration: "0:36", poster: "assets/reels/fran-delgado-09.webp", src: "assets/reels/fran-delgado-09.mp4" },
    { title: "Por qué disfrutamos al comer", client: "Nutrieca", duration: "0:48", poster: "assets/reels/nutrieca-06.webp", src: "assets/reels/nutrieca-06.mp4" },
    { title: "Cuándo empezar el láser", client: "BodyRoll", duration: "0:21", poster: "assets/reels/bodyroll-04.webp", src: "assets/reels/bodyroll-04.mp4" },
    { title: "¿Estudiar una carrera?", client: "Fran Delgado", duration: "0:49", poster: "assets/reels/fran-delgado-06.webp", src: "assets/reels/fran-delgado-06.mp4" },
    { title: "Tratamiento láser", client: "Salomé Beauty Concept", duration: "0:26", poster: "assets/reels/salome-beauty-06.webp", src: "assets/reels/salome-beauty-06.mp4" },
    { title: "La deuda buena", client: "Fran Delgado", duration: "0:48", poster: "assets/reels/fran-delgado-07.webp", src: "assets/reels/fran-delgado-07.mp4" },
    { title: "Piel grasa y deshidratada", client: "Salomé Beauty Concept", duration: "0:33", poster: "assets/reels/salome-beauty-07.webp", src: "assets/reels/salome-beauty-07.mp4" },
    { title: "Inversiones en 2026", client: "Fran Delgado", duration: "1:40", poster: "assets/reels/fran-delgado-10.webp", src: "assets/reels/fran-delgado-10.mp4" },
    { title: "Depilación láser", client: "Salomé Beauty Concept", duration: "0:23", poster: "assets/reels/salome-beauty-08.webp", src: "assets/reels/salome-beauty-08.mp4" },
    { title: "Cómo repartir tu sueldo", client: "Fran Delgado", duration: "0:21", poster: "assets/reels/fran-delgado-12.webp", src: "assets/reels/fran-delgado-12.mp4" },
    { title: "La crema viral", client: "Salomé Beauty Concept", duration: "0:31", poster: "assets/reels/salome-beauty-09.webp", src: "assets/reels/salome-beauty-09.mp4" },
    { title: "Ingresos, inversión y gasto", client: "Fran Delgado", duration: "0:38", poster: "assets/reels/fran-delgado-08.webp", src: "assets/reels/fran-delgado-08.mp4" },
    { title: "Ranking de inversiones", client: "Fran Delgado", duration: "0:41", poster: "assets/reels/fran-delgado-11.webp", src: "assets/reels/fran-delgado-11.mp4" },
  ];
  const accounts = [
    { name: "@bodyrollcentroestetico", work: "BodyRoll · Edición de Reels", url: "https://www.instagram.com/bodyrollcentroestetico/" },
    { name: "@soyfrandelgado", work: "Fran Delgado · Edición de Reels", url: "https://www.instagram.com/soyfrandelgado/" },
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
  const filters = document.querySelector('.reel-filters');
  const more = document.getElementById('reel-more');
  const count = document.getElementById('reel-count');
  const batch = 8;
  let selection = reels;
  let current = 0;

  // Solo el reproductor tiene una fuente de vídeo, y únicamente mientras está abierto.
  const play = index => {
    current = (index + selection.length) % selection.length;
    const item = selection[current];
    title.textContent = item.title;
    footer.querySelector('span').textContent = (current + 1) + ' / ' + selection.length;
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
  prev.addEventListener('click', () => play(current - 1));
  next.addEventListener('click', () => play(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.target === video || footer.hidden) return;
    if (event.key === 'ArrowLeft') play(current - 1);
    if (event.key === 'ArrowRight') play(current + 1);
  });

  // Crear solo las tarjetas visibles. Las flechas recorren toda la selección.
  const appendBatch = () => {
    const start = grid.childElementCount;
    const items = selection.slice(start, start + batch);
    items.forEach(({ title, client, poster, duration }, i) => {
      const card = template.content.firstElementChild.cloneNode(true);
      card.querySelector('img').src = poster;
      card.querySelector('strong').textContent = title;
      card.querySelector('.reel-caption span').textContent = client;
      card.querySelector('.reel-duration').textContent = duration;
      card.setAttribute('aria-label', ['Reproducir ' + title, client, duration].join(', '));
      card.addEventListener('click', () => play(start + i));
      grid.append(card);
    });
    const shown = grid.childElementCount;
    count.textContent = shown + ' de ' + selection.length + ' Reels';
    more.hidden = shown === selection.length;
    return grid.children[start];
  };

  function filter(button, items) {
    for (const option of filters.children) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    selection = items;
    grid.replaceChildren();
    footer.hidden = selection.length === 1;
    grid.parentElement.classList.toggle('solo', selection.length === 1);
    appendBatch();
  }

  const clients = [...new Set(reels.map(item => item.client))].sort((a, b) => a.localeCompare(b, 'es'));
  for (const client of [null, ...clients]) {
    const button = document.createElement('button');
    const items = client ? reels.filter(item => item.client === client) : reels;
    button.type = 'button';
    button.setAttribute('aria-controls', grid.id);
    button.textContent = client || 'Todos';
    const number = document.createElement('span');
    number.textContent = items.length;
    button.append(number);
    button.addEventListener('click', () => filter(button, items));
    filters.append(button);
  }
  more.addEventListener('click', () => {
    const first = appendBatch();
    first.focus({ preventScroll: true });
    first.scrollIntoView({ block: 'nearest' });
  });
  filter(filters.firstElementChild, reels);
  show('reels');
})();

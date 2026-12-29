# Portfolio — Ouadih El Aoumari

Web estática (HTML + CSS + JS, sin build). Negro, blanco y grises, cristal y difuminados.

```
ouadih-portfolio/
├── index.html        contenido de todas las secciones
├── styles.css        estilos (variables de color y tipografía arriba del todo)
├── main.js           animaciones: entradas, manifiesto, parallax, contadores, filtro
├── reels.js          vídeos, reproductor y cuentas de clientes
├── favicon.svg
├── vercel.json
├── assets/reels/     vídeos verticales MP4 y portadas WebP
└── assets/img/
    ├── hero.webp, about.webp, og.jpg
    ├── work/*.webp   capturas de las webs y dashboards
    └── logos/*.webp  logos en blanco del logofolio
```

## Ver en local

```bash
python3 -m http.server 4321
```

Abre http://localhost:4321

## Publicar en Vercel

1. Vercel → **Add New → Project** → importa `OuadiScale/ouadih-portfolio`.
2. **Root Directory**: déjalo vacío (la web está en la raíz).
3. **Framework Preset**: `Other`. Sin comando de build ni directorio de salida.
4. Deploy.

## Cómo añadir cosas

- **Un trabajo nuevo:** copia un bloque `<a class="work …">` en la sección `#webs`, guarda la captura (1600×1000, WebP) en `assets/img/work/` y pon en `data-type` `web`, `dashboard` o los dos.
- **Logofolio:** guarda el logo en blanco con fondo transparente (WebP o PNG) en `assets/img/logos/` y duplica un `<figure class="logo-tile">` en la sección `#logofolio`.
- **Contacto:** los botones de "Hablemos" abren WhatsApp (+34 677 35 17 31) con un mensaje ya escrito. El enlace está en `index.html`, busca `wa.me`.

## Portfolio, Reels y cuentas

El enlace `/#trabajos` del CV abre el índice. La navegación a `#reels` y `#cuentas` y sus secciones se muestran únicamente cuando hay contenido en sus listas de `reels.js`. Las listas se pueden actualizar de forma independiente, en orden de aparición.

- Para un Reel, guarda el vídeo vertical (MP4 H.264, audio AAC, inicio rápido) y la portada WebP 9:16 en `assets/reels/`, o utiliza URL HTTPS directas. Añade a `reels` un objeto como `{ title: "Nombre de la pieza", client: "Nombre del cliente", duration: "0:24", poster: "assets/reels/pieza.webp", src: "assets/reels/pieza.mp4" },`. El filtro agrupa automáticamente las piezas por el nombre del cliente y la galería muestra ocho por tanda. Usa un nombre de archivo nuevo si sustituyes una versión en caché.
- Para una cuenta, añade a `accounts` un objeto como `{ name: "@cuenta", work: "Edición de Reels", url: "https://www.instagram.com/cuenta/" },`. Especifica el trabajo realizado para cada cliente.
- Prueba en móvil y escritorio. Comprueba el acceso desde `/#trabajos`, la reproducción, el cierre con Escape y los enlaces a los perfiles.

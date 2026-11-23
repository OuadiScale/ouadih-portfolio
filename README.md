# Portfolio — Ouadih El Aoumari

Web estática (HTML + CSS + JS, sin build). Negro, blanco y grises, cristal y difuminados.

```
ouadih-portfolio/
├── index.html        contenido de todas las secciones
├── styles.css        estilos (variables de color y tipografía arriba del todo)
├── main.js           animaciones: entradas, manifiesto, parallax, contadores, filtro
├── favicon.svg
├── vercel.json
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

- **Un trabajo nuevo:** copia un bloque `<a class="work …">` en la sección `#trabajos`, guarda la captura (1600×1000, WebP) en `assets/img/work/` y pon en `data-type` `web`, `dashboard` o los dos.
- **Logofolio:** guarda el logo en blanco con fondo transparente (WebP o PNG) en `assets/img/logos/` y duplica un `<figure class="logo-tile">` en la sección `#logofolio`.
- **Contacto:** los botones de "Hablemos" abren WhatsApp (+34 677 35 17 31) con un mensaje ya escrito. El enlace está en `index.html`, busca `wa.me`.

# joseluisalba.com

Sitio estático en Astro, solo en inglés desde dic 2026. Compila en GitHub Actions y sube HTML a Hostinger por FTP,
así que el plan de Hostinger da igual: el servidor solo sirve archivos.

```
push a main → Actions compila → sube dist/ por FTP a public_html
```

## Idioma

Solo inglés. Las URLs viejas de `/es/` redirigen con 301 a su par en inglés
(`public/.htaccess`).

## Escribir un post

Los posts viven en `src/content/blog/en/`. El nombre del archivo es el slug.

```yaml
---
title: "Título"
description: "Una línea. Sale en Google y en el índice."
pubDate: 2026-07-19
eyebrow: "Case"              # Case | Decision | Governance | Note
draft: false
---
```

`translationKey` es lo que une las dos versiones: genera el `hreflang` y el enlace
"Read in English / Leer en español". Si un post existe en un solo idioma, omítelo — está
permitido y el enlace apunta a la portada del otro idioma.

`eyebrow` es la etiqueta mono sobre el título. Es el **tipo** de pieza, no el tema.

## Correr en local

```bash
npm install
npm run dev     # http://localhost:4321
npm run build
```

## Deploy

Ya está en producción (`https://joseluisalba.com`). Push a `main` dispara el workflow
`.github/workflows/deploy.yml`, que compila y sube `dist/` por FTP.

Los 4 secrets (`FTP_SERVER`/`FTP_USERNAME`/`FTP_PASSWORD`/`FTP_REMOTE_DIR`) ya están
cargados en GitHub → Settings → Secrets and variables → Actions. Si hay que tocarlos de
nuevo (cuenta FTP nueva, etc.), ver **CLAUDE.md → "Deploy real a Hostinger"** — tiene el
detalle de por qué los valores no son los "obvios" (el usuario FTP del dominio viene con
chroot, así que `FTP_REMOTE_DIR` es `/`, no `/public_html/`) y cómo se diagnosticó.

## Estructura

```
src/
  content/blog/en/*.md    Posts
  i18n/ui.ts              Strings y rutas
  pages/                  Home, projects/, blog/, about, contact, rss
  layouts/                Base + Post
  styles/global.css       Tokens: fondo negro, texto claro, #FF6600
public/.htaccess          301s de /es/ hacia las páginas en inglés
```

## Diseño

Rediseño de dic 2026: estructura editorial sobre fondo negro `#0b0b0b`, texto claro y
naranja `#FF6600`. El naranja va como texto solo sobre negro, o como fondo con texto negro,
para pasar contraste. Tipografía: Newsreader (títulos y artículos), Inter (interfaz),
IBM Plex Mono (metadatos y código). Detalle en CLAUDE.md, sección Diseño.

## Pendientes

- [ ] Endpoint real del formulario en `contact.astro` (hoy es un
      `mailto:` simple)
- [ ] Post 1: reemplazar el post de ejemplo (`draft: true`) por el primero real
- [ ] `public/.htaccess`: agregar los 301 de los 8 posts viejos de WordPress
- [ ] Limpieza cosmética en el servidor: borrar `home/` y `default.php`, que quedaron de
      la migración (ver CLAUDE.md)

Detalle completo, incluida la configuración real del deploy, en `CLAUDE.md`.

# Cuadrado DEFI Consulting

Sitio web estático oficial, listo para GitHub Pages.

## Páginas

- `/` — página corporativa principal.
- `/precision-performance/` — Precision Performance.
- `/precision-performance/terms.html` — términos y condiciones.

## Probar localmente

Desde la raíz del repositorio:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000/`.

Antes de publicar, ejecuta:

```bash
python3 scripts/validate_site.py
```

## Publicar en GitHub Pages

1. Sube la rama de trabajo a GitHub.
2. Abre un Pull Request hacia `main` y espera que pase la validación.
3. Fusiona el Pull Request.
4. En GitHub, entra a **Settings → Pages** y selecciona **GitHub Actions** como fuente.
5. El workflow `Deploy website to GitHub Pages` publicará automáticamente cada cambio en `main`.
6. En **Settings → Pages → Custom domain**, confirma `cuadradodeficonsulting.com` y activa **Enforce HTTPS** cuando esté disponible.

El archivo `CNAME` conserva el dominio personalizado. `_headers` documenta las cabeceras de seguridad para plataformas que lo soportan; GitHub Pages no aplica ese archivo.

## Archivos editables

Los archivos con extensión `.dc.html` y los scripts `import_*.py` son fuentes de edición/importación. Las páginas que se publican son `index.html`, `precision-performance/index.html`, `precision-performance/terms.html` y sus recursos dentro de `precision-performance/assets/`.

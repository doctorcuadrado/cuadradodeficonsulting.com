# Cuadrado DEFI Consulting

Sitio web estático oficial, listo para GitHub Pages.

## Páginas

- `/` — página corporativa principal.
- `/precision-performance/` — Precision Performance.
- `/precision-wellness/` — plataforma Precision Wellness Intelligence y sus programas especializados.
- `/precision-wellness/programs/precision-performance/` — Explore Insights de Precision Performance.
- `/precision-wellness/programs/precision-woman/` — Explore Insights de Precision Woman.
- `/precision-wellness/programs/precision-longevity/` — Explore Insights de Precision Longevity.
- `/precision-wellness/programs/precision-metabolic/` — Explore Insights de Precision Metabolic.
- `/precision-wellness/programs/precision-nutrients/` — Explore Insights de Precision Nutrients.
- `/precision-wellness/programs/precision-sleep-recovery/` — Explore Insights de Precision Sleep & Recovery.
- `/precision-wellness/programs/precision-cardiometabolic/` — Explore Insights de Precision Cardiometabolic.
- `/precision-wellness/programs/precision-digestive/` — Explore Insights de Precision Digestive.
- `/precision-wellness/programs/precision-pharmacogenomics/` — ruta medication-specific de Precision Pharmacogenomics.
- `/precision-wellness/pharmaceutical-services/` — servicios y consulta farmacéutica profesional.
- `/precision-wellness/science/` — explorador educativo de los 77 marcadores autorizados.

## Probar localmente

Desde la raíz del repositorio:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000/`.

Antes de publicar, ejecuta:

```bash
python3 scripts/validate_site.py
python3 scripts/validate_insights.py
python3 scripts/security_audit.py
```

El registro maestro y los subconjuntos científicos se controlan desde `precision-wellness/data/platform-data.js`. El contenido compartido de Explore Insights se encuentra en `precision-wellness/assets/program-data.js`, y todas las rutas utilizan un solo renderer y stylesheet. Después de modificar el registro o los programas, regenera la documentación:

```bash
python3 scripts/generate_science_docs.py
```

## Publicar en GitHub Pages

1. Sube la rama de trabajo a GitHub.
2. Abre un Pull Request hacia `main` y espera que pase la validación.
3. Fusiona el Pull Request.
4. En GitHub, entra a **Settings → Pages** y selecciona **GitHub Actions** como fuente.
5. El workflow `Deploy website to GitHub Pages` publicará automáticamente cada cambio en `main`.
6. En **Settings → Pages → Custom domain**, confirma `cuadradodeficonsulting.com` y activa **Enforce HTTPS** cuando esté disponible.

El archivo `CNAME` conserva el dominio personalizado. `_headers` documenta las cabeceras de seguridad para plataformas que lo soportan; GitHub Pages no aplica ese archivo.

## Seguridad y frontera HIPAA

El sitio público y este repositorio no son un portal de pacientes y no pueden contener PHI/ePHI, resultados genéticos, laboratorios, medicamentos, identificadores clínicos, secretos ni archivos de clientes. El contacto público es únicamente para coordinación; el intake sensible requiere un sistema separado, autenticado y aprobado.

La carpeta `security/` contiene la arquitectura, matriz de controles, análisis inicial de riesgo, procedimientos operacionales, respuesta a incidentes, registro de BAAs y checklist de go-live. Estos documentos y pruebas crean una base alineada con HIPAA, pero no certifican cumplimiento sin la determinación legal de aplicabilidad, los controles operacionales, la configuración real y los contratos BAA.

GitHub Actions ejecuta:

- validación estructural y científica del sitio;
- auditoría automática de la frontera pública sin ePHI;
- TruffleHog para credenciales verificadas;
- CodeQL para JavaScript;
- revisión de dependencias en pull requests;
- Dependabot semanal para GitHub Actions.

Antes de activar ePHI, completa todos los elementos **GATE** en `security/IMPLEMENTATION_CHECKLIST.md`.

## Entrega de formularios

Las consultas institucionales, solicitudes de recursos y solicitudes de evaluación utilizan FormSubmit para reenviar información de contacto y coordinación a `info@cuadradodeficonsulting.com`. La primera solicitud genera un correo de activación que debe confirmarse una sola vez desde el buzón corporativo. Si el servicio no confirma la entrega, el sitio ofrece un mensaje de correo prellenado como respaldo. Estos formularios públicos no aceptan PHI, resultados genéticos, diagnósticos, laboratorios ni información de medicamentos.

## Archivos editables

Los archivos con extensión `.dc.html` y los scripts de importación/exportación son fuentes de edición. Las páginas publicadas incluyen `index.html`, `precision-wellness/index.html`, las nueve rutas bajo `precision-wellness/programs/`, `precision-performance/index.html` y sus respectivos recursos.

Para regenerar el archivo autocontenido de Precision Wellness para Claude Design:

```bash
python3 precision-wellness/export_for_claude_design.py
```

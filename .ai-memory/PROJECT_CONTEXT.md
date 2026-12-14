# Contexto del proyecto AbogadosLanding

- Memory schema: 2.0
- Updated: 2026-11-26 (Buenos Aires)
- Last agent: Codex
- Branch/HEAD: sin repositorio Git en la carpeta de trabajo.
- Evidence freshness: archivos locales y validación de recursos de VIS-20261126-001.

## Propósito

Landing de un estudio jurídico. La entrega actual aporta la dirección de arte y sus archivos. La identidad de marca, las personas, las especialidades y las credenciales quedan por confirmar.

## Ubicación del trabajo

- [Guía visual](../visual/README.md), [prompts](../visual/PROMPTS.md) y [prueba de hero](../visual/referencias/prueba-hero.jpg).
- [Estado](PROJECT_STATE.md), [tarea activa](ACTIVE_TASK.md) y [traspaso](handoffs/LATEST_HANDOFF.md).
- Recursos conceptuales generados con ImageGen. Exportación WebP con Python y Pillow 13.0. Stack y comandos del sitio por definir.

## Continuación

Implementar con contenido verificado y comprobar recorte, contraste, fuentes, carga y CTA en navegador con el contenido definitivo. Revisar el handoff antes de explorar más archivos.

## Segunda pasada · VIS-20261126-002

[Integración para Claude Code](../visual/segunda-pasada/INTEGRACION-CLAUDE.md). Se añadieron tres imágenes de oficio y un hero cinematográfico en dos codecs con poster. Los diecinueve archivos web y másteres PNG de la colección inicial se preservaron, seis másteres y trece WebP en total. Stack de la landing y material auténtico de la firma pendientes. La receta audiovisual usa NumPy, Pillow y FFmpeg.

## Implementación · WEB-20261126-003

Landing estática en `site/` (HTML/CSS/JS sin runtime). Docs: [PRODUCT](../docs/PRODUCT.md), [DESIGN](../docs/DESIGN.md), [ASSETS](../docs/ASSETS.md). Comandos: `npm run prepare-assets`, `npm run serve` (puerto 4173), `npm run qa`. Nombre «Estudio Umbral» y contactos `.example` son marcadores.

## Rediseño v2 · WEB-20261126-004

Modo Creative Showcase sobrio: escenas sticky (hero push-in, método, umbral final) con JS vanilla y fallback estático. Docs: [REDISENO-V2](../docs/REDISENO-V2.md), [REVIEW](../docs/visual-review/REVIEW.md). Assets nuevos en `visual/tercera-pasada/`.

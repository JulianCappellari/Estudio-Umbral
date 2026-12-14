# Decisions (append-only ADRs)

No decisions recorded yet.

## ADR-VIS-001 · Serie conceptual y hero estático

- Fecha: 2026-11-26.
- Estado: aceptado para esta entrega visual.
- Razón: la abertura de luz define una jerarquía clara y permite reutilizar la foto como poster. El recorte móvil dedicado conserva el gesto arquitectónico.
- Impacto: se adopta la dirección «El plano de decisión». La variante cálida y la ampliación de video quedan documentadas.
- Evidencia: [guía visual](../../visual/README.md) y [registro de sesión](../sessions/2026-11/20261126-VIS-20261126-001.md).

## ADR-VIS-002 · Movimiento progresivo y escenas del oficio

- Fecha: 2026-11-26.
- Estado: aceptado para la segunda producción visual.
- Razón: la luz y un acercamiento breve elevan el hero conservando su función tipográfica. Las imágenes de oficio introducen variedad de encuadre y una presencia humana conceptual.
- Impacto: clip nativo de escritorio con poster inicial y último fotograma en reposo. Está disponible la dirección estática de ADR-VIS-001 y se preservan sus recursos como alternativas.
- Evidencia: [guía de integración](../../visual/segunda-pasada/INTEGRACION-CLAUDE.md) y [registro](../sessions/2026-11/20261126-VIS-20261126-002.md).

## ADR-WEB-003 · Sitio estático sin runtime y revelado «ranura»

- Fecha: 2026-11-26. Estado: aceptado.
- Decisión: HTML/CSS/JS vanilla en `site/` (sin framework ni GSAP). Fuentes OFL locales subset: Source Serif 4 con peso fijo 420 y opsz 18–60 (40,6 KiB), Instrument Sans wght 400–600 (25,8 KiB). Formulario por `mailto:` sin backend.
- Revelado de imágenes con dos pseudo-elementos que se separan (`scaleX`). No usar `clip-path` en el objetivo observado ni en `img loading=lazy`: Chrome lo considera y la imagen nunca se revela/carga (verificado).
- Nombre «Estudio Umbral» y datos de contacto `.example` son marcadores hasta tener los de la firma.
- Evidencia: [DESIGN](../../docs/DESIGN.md), [REVIEW](../../docs/visual-review/REVIEW.md).

## ADR-WEB-004 · Rediseño v2 «Cruzar el umbral» con escenas sticky y JS vanilla

- Fecha: 2026-11-26. Estado: aceptado.
- Decisión: modo Creative Showcase sobrio. Tres escenas fijas (`position: sticky` dentro de contenedores de 260/420/230svh) cuyo progreso `--p` escribe main.js por `requestAnimationFrame`; sin interceptar ni suavizar el scroll. Clase `.motion` solo con JS y sin `prefers-reduced-motion`; además requieren altura mínima (560 px; método ≥ 1024×640). Apertura del hero en CSS puro con `fill-mode: backwards` (no bloquear las variables del scroll).
- Descartado: GSAP/ScrollTrigger (mapeo lineal, sin beneficio frente a ~110 KB), Lenis, WebGL, scrub del video.
- Reglas para quien continúe: no animar `opacity` del elemento LCP (`.hero__lead`); observar `.hero__stage` (no `.hero`) para el video; las capturas de página completa deben quitar `.motion`. Sigue vigente ADR-WEB-003 (sin `clip-path` en img lazy observadas; la abertura final aplica `clip-path` al contenedor y su imagen carga, verificado).
- Evidencia: [REDISENO-V2](../../docs/REDISENO-V2.md), [REVIEW](../../docs/visual-review/REVIEW.md).

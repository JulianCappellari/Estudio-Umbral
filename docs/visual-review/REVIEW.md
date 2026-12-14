# Revisión visual · rediseño v2 «Cruzar el umbral»

Tarea WEB-20261126-004 · 2026-11-26 · Chrome (playwright-core, `channel: chrome`, headless) contra `npm run serve`. Comando: `npm run qa` (con `QA_URL` si el puerto cambia). Datos crudos en [qa-report.json](qa-report.json). La revisión v1 se conserva en [antes/REVIEW.md](antes/REVIEW.md) junto con sus capturas.

## Antes / después

| | |
| --- | --- |
| Hero 1440 | [antes-despues-hero-1440.png](antes-despues-hero-1440.png) |
| Hero 390 | [antes-despues-hero-390.png](antes-despues-hero-390.png) |
| Página completa 1440 (layout estático) | [antes-despues-full-1440.png](antes-despues-full-1440.png) |

Diferencias observables: el hero pasa de 810 px (56,25 vw, con franja cal visible debajo) a pantalla completa; el titular de 86 a 117 px a 1440; aparecen tres superficies de piedra nuevas (método, umbral final, contacto) donde antes solo había cal y vidrio; el manifiesto pasa de párrafo gris de 44 px a 58 px en tinta con giro en vino; compromisos pasa de lista a cifras de 56 px en 2×2.

## Fotogramas de movimiento

| Transición | Fotogramas |
| --- | --- |
| Apertura al cargar (línea de luz → puertas → titular) | [intro-a 350 ms](intro-1440-a.png) · [intro-b 1,1 s](intro-1440-b.png) · [intro-c 2,6 s](intro-1440-c.png) |
| Push-in del hero (p = 0 · 0,35 · 0,6 · 0,85 · 1) | 1440: [000](scene-hero-1440-000.png) [035](scene-hero-1440-035.png) [060](scene-hero-1440-060.png) [085](scene-hero-1440-085.png) [100](scene-hero-1440-100.png) · 390: [000](scene-hero-390-000.png) [035](scene-hero-390-035.png) [060](scene-hero-390-060.png) [085](scene-hero-390-085.png) [100](scene-hero-390-100.png) |
| Manifiesto a contraluz (mitad de lectura) | [1440](scene-manifesto-1440-mid.png) · [390](scene-manifesto-390-mid.png) |
| Método, cuatro pasos (pasos 1–4 activos) | 1440: [005](scene-method-1440-005.png) [030](scene-method-1440-030.png) [055](scene-method-1440-055.png) [085](scene-method-1440-085.png) · 390 (lista, sin pin): [005](scene-method-390-005.png) |
| Umbral final (abertura 0 · 0,4 · 0,75 · 1) | 1440: [000](scene-threshold-1440-000.png) [040](scene-threshold-1440-040.png) [075](scene-threshold-1440-075.png) [100](scene-threshold-1440-100.png) · 390: [000](scene-threshold-390-000.png) [040](scene-threshold-390-040.png) [100](scene-threshold-390-100.png) |
| Movimiento reducido | [hero](reduced-1440-hero.png) · [página completa](reduced-1440-full.png) |

Las capturas `full-*.png` muestran el **layout estático** (sin la clase `.motion`): la captura de página completa de Chrome expande el viewport y deformaría las escenas fijas. En ellas, la cabecera y el enlace «Saltar al contenido» aparecen a mitad de página porque son elementos `position: fixed`; es un artefacto de la captura, no del sitio.

## Resultados automatizados (última corrida)

| Viewport | LCP (local, sin throttling) | CLS | axe WCAG 2.x A/AA | Overflow horizontal | Consola | Video hero |
| --- | --- | --- | --- | --- | --- | --- |
| 390 | 228 ms (`p.hero__lead`) | 0 | 0 violaciones | 0 px | limpia | no (por diseño) |
| 768 | 96 ms | 0 | 0 | 0 px | limpia | no (por diseño) |
| 1024 | 104 ms | 0 | 0 | 0 px | limpia | sí, WebM |
| 1440 | 104 ms | 0 | 0 | 0 px | limpia | sí, WebM |

Otros checks (`qa-report.json → checks`): menú móvil con Escape y retorno de foco PASS; formulario (errores vacíos y de formato, foco en el primer inválido, preselección de área, mailto y estado de éxito) PASS; foco de teclado en el CTA del hero tras avanzar la escena → vuelve a `scrollY 0` con el CTA visible PASS; movimiento reducido (sin clase `motion`, hero 900 px, método 1244 px, umbral abierto `--p: 1`, 4/4 pasos visibles, 0 revelados ocultos, sin video) PASS; sin JS (9 secciones, form `mailto:`) PASS; video abortado → poster visible PASS (los dos errores de consola de ese caso son las peticiones abortadas a propósito); imagen de la abertura final cargada con `loading=lazy` bajo `clip-path` del contenedor (naturalWidth 273/518) PASS.

## Defectos encontrados y corregidos durante la verificación

| Ronda | Defecto observado | Evidencia | Corrección |
| --- | --- | --- | --- |
| 1 | El video del hero dejó de reproducirse | `video.present: false` en 1024/1440 | El observer exigía 40 % del contenedor de la escena (2,6 pantallas); ahora observa el escenario de 100svh |
| 1 | LCP subió a ~2,1 s | `lcp_ms` 2080–2088 | Apertura más corta (puertas 300→1600 ms) y la bajada (elemento LCP) entra sin fundido de opacidad; LCP 96–228 ms |
| 1 | Móvil: «Toda decisión compleja…» sobre piedra iluminada | `scene-hero-390-035` | Frase en la zona sombreada inferior + sombra de texto |
| 1 | Móvil: a mitad de apertura los títulos pisaban la imagen | `scene-threshold-390-040` | En móvil el texto queda fijo arriba/abajo y solo se abre la abertura |
| 1 | La abertura final se completaba al 40 % del pin | `--p` 0,85 en p 0,4 | Curva smoothstep sobre el 80 % del pin |
| 2 | Formulario: etiquetas invisibles sobre el panel claro | `full-1440` (contacto) | `.form { color: var(--ink) }` (heredaba cal de la sección de piedra) |
| 2 | Estudio: la segunda imagen no se superponía | `full-1440` (estudio) | Reubicada en las columnas de la imagen principal con margen negativo |
| 2 | Retorno de foco quedaba a mitad de scroll suave | `heroFocus.scrollY 96` | `behavior: 'instant'` tras el desplazamiento de foco |
| 3 | Tablet: la bajada invadía la zona luminosa | `hero-768` | Sombra lateral más densa y columna de texto 54vw |

## Rúbrica (visual-quality-rubric.md)

**Estática**

| # | Resultado | Evidencia |
| --- | --- | --- |
| S1 Protagonista | cumple | La abertura de luz ocupa la pantalla completa y el titular a 117 px es la primera lectura (`hero-1440`) |
| S2 Composición | cumple | Plano completo ↔ editorial asimétrico ↔ tipográfico; superposición en Estudio (`full-1440`) |
| S3 Jerarquía | cumple | Titular → bajada → CTA claro; CTA repetido en el umbral final (`scene-threshold-1440-100`) |
| S4 Tipografía | cumple | Escala 117 / 64 / 58 / 56 px en serif (titular, H2, manifiesto, cifras) contra 17–19 px de cuerpo; numerales del método ~235 px |
| S5 Color y contraste | cumple | axe 0 violaciones; vino solo en acción/marca; piedra para escenas |
| S6 Alineación | cumple | Margen `--gutter` común; grilla 12 columnas |
| S7 Recursos | cumple con observación | Fotografía con acabado consistente; «Mesa compartida» sigue siendo conceptual (sin retratos reales de la firma) |
| S8 Integración | cumple | Grano común en superficies de piedra; misma paleta en foto y planos |
| S9 Identidad | cumple | La ranura recorre apertura, rail del método y abertura final |
| S10 Coherencia con el producto | cumple | El recorrido «cruzar el umbral» = de la incertidumbre a la decisión; no requiere leyenda |
| S11 Legibilidad | cumple | Texto ≥ 15 px; la luz del push-in cubre el texto solo cuando ya se desvaneció |
| S12 Ritmo | cumple | Alternancia piedra/luz/vidrio y 4 tipos de composición (`antes-despues-full-1440`) |

**Dinámica**

| # | Resultado | Evidencia |
| --- | --- | --- |
| D1 Continuidad | cumple | La luz del hero se convierte en el cal del manifiesto (`scene-hero-1440-085/100`) |
| D2 Calidad del movimiento | cumple | Curvas `cubic-bezier(.2,.7,.1,1)` y `(.65,0,.15,1)`; escalonados 80–100 ms; smoothstep en el umbral |
| D3 Interacción | cumple | Todo responde al scroll del usuario; nada se reproduce en bucle ni intercepta el scroll |
| D4 Cámara | cumple | Un solo push-in con objetivo (la abertura); paralaje lateral ≤ 7 % |
| D5 Legibilidad en transición | cumple tras corrección | Rondas 1 (móvil) |
| D6 Superposiciones | cumple tras corrección | Ronda 1 (umbral móvil) |
| D7 Estabilidad | cumple | CLS 0 en 4 viewports |
| D8 Tamaños | cumple | Escenas recompuestas en 390; método sin pin < 1024 px o < 640 px de alto |
| D9 Reduced motion | cumple | `reduced-1440-*`: layout estático completo |
| D10 Rendimiento | NOT_RUN | Sin medición de FPS ni perfil en dispositivo real; solo `transform`, `opacity`, `clip-path` y variables por frame |

## Autocrítica

1. Q1 Protagonista: sí, la abertura a pantalla completa (`hero-1440`).
2. Q2 Composición con intención: sí; cada escena cambia superficie o encuadre.
3. Q3 ¿Plantilla genérica? No: no hay tarjetas, íconos ni contadores; el recorrido depende del concepto.
4. Q4 El recurso comunica el producto: sí (prueba de pertinencia en [REDISENO-V2](../REDISENO-V2.md)).
5. Q5 ¿Algo necesita explicación? No.
6. Q6 3D/WebGL: no usado; no aportaría frente a la fotografía existente.
7. Q7 Las animaciones cuentan algo: push-in, contraluz, pasos y abertura son narrativas/cinematográficas; los revelados son decorativos y secundarios.
8. Q8 Acabado acorde al modo: sí, con la limitación de material real de la firma.
9. Q9 Defectos visibles: los encontrados se corrigieron (tabla de rondas); queda el artefacto de captura de elementos fijos en `full-*`.
10. Q10 Pedido del usuario: hero más fuerte, ritmo, tres momentos y motion sobrio con reduced-motion están implementados y capturados. Que se perciba «al nivel Apple/Lando» es un juicio que corresponde al usuario; esta revisión solo afirma lo observable.

**Criterio de salida:** 3 rondas, 0 bloqueantes abiertos. Problemas de calidad abiertos con motivo: D10 sin medición de FPS; material real de la firma pendiente.

## No verificado

Lector de pantalla real, Safari y Firefox (en especial `position: sticky` + `svh` en iOS Safari), Web Vitals en red y dispositivo móvil reales, FPS durante el scroll.

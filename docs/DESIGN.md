# Dirección artística · «El plano de decisión»

> **Vigencia (2026-11-26, WEB-20261126-004):** la paleta, la tipografía base (§5–6) y los recursos siguen vigentes. Composición, escala, estructura (§2, §4, §8, §10–11) y motion fueron reemplazados por el rediseño v2 «Cruzar el umbral»: ver [REDISENO-V2.md](REDISENO-V2.md).

Modo de experiencia: **Premium Experience** (landing institucional con objetivo de conversión). Se trata como superficie de showcase en el hero y en la gramática de revelado, sin scroll narrativo ni 3D: el producto es confianza, y el exceso de efectos la erosiona.

## 1. Concepto

**Una abertura de luz entre dos planos de piedra:** el instante en que una situación compleja empieza a leerse con claridad.

**Prueba de pertinencia.** Un estudio jurídico no vende documentos ni juicios: vende el paso de la incertidumbre a una decisión informada. La abertura («umbral») es literalmente ese paso. No serviría igual para una fintech o una consultora de software: la materia (piedra, papel de algodón, mesa de trabajo) y el ritmo pausado pertenecen al oficio jurídico.

Emociones buscadas: calma, confianza, autoridad sin distancia.

## 2. Protagonistas por escena

| Escena | Protagonista | Recurso |
| --- | --- | --- |
| Hero | La abertura de luz (derecha) + titular serif (izquierda) | Video 4,5 s / poster (Codex, segunda pasada) |
| Manifiesto | Tipografía: una frase serif a gran escala | HTML |
| Prácticas | Índice numerado editorial | HTML + «Doble lectura» 4:5 sticky |
| Método | Línea de umbral que avanza por 4 pasos | HTML/CSS + «Lectura activa» |
| Compromisos | Folio de archivo + 4 compromisos verificables | «El archivo» |
| Estudio | Gesto humano: la mano y el lápiz | «Mesa compartida» (pie «Imagen conceptual») |
| Contacto | Superficie lisa y luz de vidrio | «Luz de paso» + formulario |
| Cierre | Retorno a la piedra (tinta) | Pie de página tinta |

## 3. Lenguaje gráfico

- **La ranura (firma visual).** Una línea vertical fina de 1 px que funciona como marcador de sección («umbral»), y la misma ranura como **revelado de imágenes**: cada imagen entra abriéndose desde una franja vertical central, como dos planos de piedra que se separan. El hover de los botones repite el gesto (relleno que se abre desde el centro). Es el único gesto de entrada de medios en toda la página.
- **Numeración serif** (01–06) en tabulares para índice y método: oficio de expediente, no de app.
- **Reglas finas** mineral `#A5B2AD` como estructura; nunca cajas con sombra ni tarjetas redondeadas. Radio 0 en todo.
- **Imágenes:** fotografía material, luz lateral, sin filtros añadidos. Siempre con proporciones reservadas.

## 4. Composición y ritmo

- Grilla de 12 columnas, margen lateral `clamp(20px, 5vw, 88px)`, máx. 1440 px.
- Asimetría deliberada: 7/5 en prácticas, 5/7 invertido en compromisos, texto en columna de lectura ≤ 62 caracteres.
- Alternancia de fondos: tinta (hero) → cal (manifiesto, prácticas) → vidrio (método) → cal (compromisos, estudio) → vidrio (contacto) → tinta (pie). La página abre y cierra en piedra.
- Alternancia de formato de imagen: 16:9 → 4:5 vertical → 3:2 horizontal → 3:2 → 3:2 → 4:5. Escala de cámara: arquitectura → detalle → mano → mesa → vidrio.
- **Patrones descartados explícitamente:** grilla de 6 tarjetas con íconos para servicios; contadores de «+500 casos»; testimonios inventados; hero centrado con foto de stock de martillo o balanza; carrusel de logos.

## 5. Tipografía

| Rol | Familia | Tamaño | Peso / interlínea |
| --- | --- | --- | --- |
| Display H1 | Source Serif 4 (opsz automático) | `clamp(2.5rem, 1.15rem + 4.6vw, 5.375rem)` (40–86 px) | 420 · 1.02 · tracking −0.018em |
| H2 | Source Serif 4 | `clamp(2rem, 1.35rem + 2.1vw, 3.25rem)` (32–52 px) | 420 · 1.08 |
| Manifiesto | Source Serif 4 | `clamp(1.625rem, 1.05rem + 1.9vw, 2.75rem)` | 420 · 1.24 |
| H3 / índice | Source Serif 4 | 22–32 px | 420 · 1.2 |
| Cuerpo | Instrument Sans | 17–19 px | 400 · 1.6 |
| Eyebrow / UI | Instrument Sans | 13–15 px, versalitas simuladas con `letter-spacing: .14em` | 600 |

La serif se sirve con **peso fijo 420** y eje óptico 18–60 (40,6 KiB en lugar de 113 KiB); la jerarquía se construye con escala, no con peso. Fuentes servidas localmente en WOFF2, subset Latin + español (á é í ó ú ü ñ ¿ ¡ « » — –), `font-display: swap` con fallback métrico ajustado (Georgia / Arial con `size-adjust`) para minimizar CLS.

## 6. Color y contraste

| Token | HEX | Función | Contraste medido |
| --- | --- | --- | --- |
| `--ink` Tinta petróleo | `#10262A` | Texto, hero, pie | 13,96:1 sobre cal |
| `--lime` Cal fría | `#EFF2EE` | Fondo principal, texto inverso | — |
| `--glass` Vidrio gris | `#DAE3DF` | Fondos alternos | tinta 12,0:1 aprox. |
| `--slate` Pizarra | `#415450` | Texto secundario | 7,13:1 sobre cal |
| `--mineral` | `#A5B2AD` | Reglas decorativas solamente | 1,94:1 (no texto) |
| `--wine` Vino oxidado | `#783644` | Acento: enlaces, foco, marcas de índice, CTA secundario | 7,72:1 cal · 6,65:1 vidrio |

Momentos de acento: el vino aparece **solo** donde hay acción o marca de revisión (como el lápiz rojo en «Doble lectura»). Foco: contorno 2 px vino en superficies claras, cal en superficies tinta.

## 7. Texto – imagen – espacio – movimiento

Orden de lectura: titular → bajada → CTA → imagen. En móvil, la acción siempre antes del medio. El movimiento nunca porta información: con `prefers-reduced-motion` todo aparece en su estado final.

## 8. Nivel de motion: **medido (premium, no narrativo de scroll)**

| Movimiento | Tipo | Técnica | Fallback |
| --- | --- | --- | --- |
| Luz que baja por la abertura (hero) | Cinematográfico (pre-renderizado) | `<video>` WebM/MP4 una vez, escritorio ≥ 1024 | Poster idéntico; sin video en móvil, saveData, reduced-motion, sin JS o error |
| Entrada del titular por líneas | Decorativo | CSS keyframes (opacity + translate 12 px, 900 ms, `cubic-bezier(.2,.7,.1,1)`, escalonado 90 ms) | Estado final |
| Revelado «ranura» de imágenes | Narrativo-ligero (refuerza concepto) | Dos planos (`::before/::after` color de superficie) que se separan desde el centro, `scaleX` 1100 ms + IntersectionObserver. No se usa `clip-path` sobre la imagen: Chrome lo considera en IO y en `loading=lazy` y la imagen nunca carga | Imagen visible |
| Línea de umbral en Método | Funcional/narrativo | CSS scroll-driven (`animation-timeline: view()`) con `@supports`; sin soporte → línea completa | Línea completa |
| Cabecera sólida al scrollear | Funcional | IntersectionObserver sobre el hero | Cabecera sólida |
| Acordeón de prácticas | Funcional | `details` + `::details-content` interpolate-size donde hay soporte | Apertura instantánea |

Descartados: GSAP (CSS cubre todo lo necesario; evita 70 KB), Lenis/scroll suave (perjudica control y accesibilidad), WebGL/3D (no aporta al producto), SplitText (las líneas se marcan en HTML).

## 9. Producción

Recursos producidos por Codex (ver `visual/README.md` y `visual/segunda-pasada/INTEGRACION-CLAUDE.md`). Pipeline aplicado: **A (cinematográfica tipo Apple) en versión acotada**: un solo plano pre-renderizado + poster + fallbacks, sin secuencia por scroll. Lo que falta para la versión ideal está en [ASSETS.md](ASSETS.md).

## 10. Estructura de la landing

1. **Cabecera** — wordmark, navegación (Práctica · Método · Estudio · Contacto), CTA.
2. **Hero «El umbral»** — H1 «Claridad ante decisiones complejas.», bajada, CTA primario + enlace secundario, sede/modalidad.
3. **Manifiesto** — frase serif grande + 3 principios en columnas con reglas.
4. **Áreas de práctica** — índice 01–06 expandible + «Doble lectura» sticky.
5. **Método** — 4 pasos sobre la línea de umbral + «Lectura activa».
6. **Compromisos** — 4 compromisos de servicio verificables + «El archivo».
7. **El estudio** — relato de colaboración + «Mesa compartida» (imagen conceptual).
8. **Preguntas frecuentes** — primera consulta, honorarios, confidencialidad, modalidad.
9. **Contacto** — formulario + canales directos + «Luz de paso».
10. **Pie** — datos, aviso legal, privacidad.

## 11. Shot list (proporcional: sin scroll narrativo)

| Escena | Objetivo narrativo | Cámara / encuadre | Entrada · continuidad | Reduced-motion / sin JS |
| --- | --- | --- | --- | --- |
| Hero | «Hay salida y alguien que la ve con claridad» | Fija, acercamiento 1,8 % pre-renderizado; la luz baja por la abertura 0,3–3,7 s, reposo final | Titular por líneas (90 ms); el video sustituye al poster idéntico tras el primer fotograma | Poster fijo, texto en estado final |
| Prácticas | «Saben de lo mío» | Detalle cenital 4:5 sticky | La ranura abre la imagen; el índice crece por acordeón | Imagen visible, `details` nativo |
| Método | «Sé qué va a pasar en cada etapa» | Plano 21:9 de manos sobre papel | Ranura + línea de umbral ligada al scroll (`view()`, sin pin) | Línea completa |
| Compromisos / Estudio | «Me van a tratar con reserva y en forma directa» | Archivo 4:5 → mesa 3:2 | Ranura; textos escalonados | Estado final |
| Contacto / pie | «Dar el paso» | Vidrio iluminado 4:5 → piedra (tinta) | La ranura de luz cierra en el pie | Estado final |

Herramientas consideradas y descartadas: GSAP/ScrollTrigger/SplitText (CSS cubre los efectos con 0 KB de JS extra), Lenis (sin scroll suave forzado), WebGL/Three.js (sin valor para el producto), secuencia de imágenes por scroll (peso sin beneficio frente a un video corto).

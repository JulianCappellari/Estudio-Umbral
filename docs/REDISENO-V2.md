# Rediseño v2 · «Cruzar el umbral»

Iteración WEB-20261126-004 (Claude Code, 2026-11-26). Parte de la landing v1 «El plano de decisión» ([DESIGN.md](DESIGN.md)), conserva su sistema de color, tipografía y recursos, y la lleva de **Premium Experience** a **Creative Showcase sobrio**: escenas dirigidas, recorrido narrativo y movimiento ligado al scroll, sin 3D ni efectos ajenos al rubro.

Capturas «antes»: [`visual-review/antes/`](visual-review/antes/). Capturas «después» y rúbrica: [`visual-review/REVIEW.md`](visual-review/REVIEW.md).

---

## Fase 1 · Auditoría creativa (estado v1, sobre capturas reales)

### Qué funciona
- **Concepto y materia.** La abertura de luz entre dos planos de piedra es pertinente al oficio (paso de la incertidumbre a la decisión) y los recursos de Codex (piedra, papel de algodón, vidrio acanalado, manos) tienen un acabado fotográfico consistente.
- **Sistema base.** Paleta tinta/cal/vidrio/vino con contrastes medidos, Source Serif 4 + Instrument Sans locales, radio 0, reglas finas. Copy claro, sin promesas vacías ni testimonios inventados.
- **Calidad técnica.** axe 0 violaciones, CLS 0, formulario accesible con validación, fallbacks sin JS / sin video / reduced-motion verificados.

### Qué no funciona
- **El hero no es una escena, es un banner.** Ocupa `56.25vw` (810 px a 1440): no llega a pantalla completa y deja ver la franja cal de abajo (captura `antes/hero-1440.png`). El titular a 86 px compite con la bajada y los dos CTA; la imagen está a la derecha como ilustración, no como lugar.
- **El recorrido no está dirigido.** Todas las secciones se activan igual (fade de 16 px y la «ranura» de imágenes). No hay ningún momento en que el scroll *haga* algo distinto a mostrar el bloque siguiente.
- **Ritmo uniforme.** De manifiesto a FAQ, seis bloques repiten la misma fórmula: eyebrow + H2 a 52 px + columna de texto + imagen 3:2/4:5 en grilla 5/7 o 7/5. El fondo solo alterna entre dos grises casi iguales (cal `#EFF2EE` y vidrio `#DAE3DF`); entre el hero y el pie no hay ninguna superficie oscura.
- **Sin momentos memorables.** Ninguna sección se recuerda por sí sola; la única imagen con movimiento es el clip de 4,5 s del hero.

### Correcto pero insuficiente
- Manifiesto: buena frase, tratada como párrafo gris a 44 px. Podría ser *el* momento de lectura.
- Método: cuatro columnas de texto bajo una foto 21:9 y una línea que se dibuja. Correcto, plano.
- Compromisos: lista de definiciones; los datos más fuertes de la página («48 h», «por escrito») no tienen peso visual.
- Contacto: formulario bien hecho, pero el cierre no tiene clímax: la página termina igual que empezó cada sección.

### Qué frena el salto a premium real
1. Escala: tipografía display tímida (86 px) y hero de menos de una pantalla.
2. Ausencia de contraste tonal: falta de bloques oscuros que den respiración y dramatismo lumínico.
3. Movimiento exclusivamente decorativo (taxonomía de `creative-motion/motion-choice.md`): nada narrativo ni cinematográfico.
4. El concepto «umbral» vive solo en el hero; el resto de la página no lo recorre.

### Secciones a reconstruir casi por completo
Hero, Manifiesto, Método, Compromisos, cierre/Contacto. Se recomponen Prácticas y Estudio. Se conservan FAQ, formulario, pie y página de privacidad (ajustes de estilo).

---

## Fase 2 · Dirección

### Concepto rector
**«Cruzar el umbral».** La página es un recorrido único: se entra por la abertura de luz del hero, la luz inunda la pantalla y lo que era sombra se vuelve legible (claridad), se atraviesa el método paso a paso en un espacio de piedra, y se termina frente a una nueva abertura que se abre para dar el primer paso: la consulta.

**Prueba de pertinencia.** Lo que un estudio jurídico vende es el paso de una situación confusa a una decisión informada. Un recorrido que avanza *a través* de una abertura de luz y que vuelve legible el texto a medida que se lee expresa exactamente eso; no serviría igual para una fintech (no hay producto que mostrar) ni para una agencia (no hay espectáculo que vender): es lento, material y silencioso.

Emociones: calma → certeza → confianza para actuar.

### Sistema visual
- **Superficies con dramaturgia.** Tres tonos con función narrativa: *piedra* (tinta `#10262A`, escenas), *luz* (cal, lectura), *vidrio* (pausas). La página alterna ahora oscuro/claro con intención: Hero (piedra) → Manifiesto (luz) → Prácticas (luz) → **Método (piedra)** → Compromisos (vidrio) → Estudio (luz) → FAQ (luz) → **Umbral final + Contacto (piedra)** → Pie.
- **Grano fotográfico.** Una textura de grano monocroma producida para el proyecto (256 px, WebP) se superpone a las superficies de piedra para unificar fotografía y planos de color, como en una toma de cine.
- **La ranura** sigue siendo la firma: línea vertical de luz de 1 px. Ahora protagoniza tres escenas (apertura del hero, línea de progreso del método, abertura final).
- **Tipografía con contraste real.** Display hasta 128 px (117 px a 1440; antes 86) con tracking negativo, cifras de compromisos a 56 px, numerales del método ~235 px como objetos arquitectónicos.

### Criterio de composición
- Cada escena cambia **algo más que el texto**: encuadre, superficie, escala o relación con el scroll.
- Plano completo (hero, método, umbral final) ↔ editorial asimétrico (manifiesto, prácticas, estudio) ↔ tipográfico puro (compromisos).
- Superposición editorial en Estudio (texto que pisa el borde de la imagen) para romper la grilla 5/7 repetida.

### Estrategia de motion (vanilla JS + CSS, 0 dependencias)
| Escena | Tipo | Técnica | Reduced-motion / sin JS |
| --- | --- | --- | --- |
| Apertura del hero: una línea de luz baja por la abertura y los dos planos de piedra se separan desde ella | Cinematográfico | CSS keyframes al cargar | Imagen visible sin puertas |
| Push-in del hero: la cámara avanza hacia la abertura, el titular se retira, aparece «Toda decisión compleja tiene un umbral.» y la luz inunda la pantalla hasta el cal del manifiesto | Cinematográfico (scroll, pin sticky) | `position: sticky` + progreso de scroll → variables CSS (`transform`/`opacity`) | Hero de una pantalla, estático |
| Manifiesto a contraluz: las palabras pasan de sombra a tinta a medida que se lee | Narrativo | Palabras envueltas por JS, umbral por progreso | Texto completo en tinta |
| Método «Cuatro pasos»: escena fija, numeral monumental, rail de progreso, la foto avanza en paralaje | Narrativo (pin sticky) | Progreso → paso activo | Lista apilada sobre piedra |
| Compromisos: las reglas verticales se trazan y las cifras suben | Decorativo | IntersectionObserver | Estado final |
| Estudio: paralaje sutil de la imagen dentro de su marco | Decorativo | Progreso → `translate3d` | Imagen fija |
| Umbral final: la abertura se abre desde 2 px hasta mostrar «Luz de paso»; «El primer paso / es una conversación» se separa a ambos lados | Cinematográfico (pin sticky) | Progreso → `clip-path` del marco + `transform` | Abertura abierta, texto en su sitio |
| Cabecera: se oculta al bajar y vuelve al subir; reaparece con foco de teclado | Funcional | Dirección de scroll | Siempre visible |

Sin scrolljacking: el scroll nunca se intercepta ni se suaviza; solo se *lee* la posición. Todas las escenas fijas son `position: sticky` dentro de un contenedor más alto, por lo que anclas, teclado y lectores siguen el flujo normal del documento.

**Descartados:** GSAP/ScrollTrigger (todo el mapeo es lineal sobre `scrollY`; ~110 KB sin beneficio y CSP `script-src 'self'` obligaría a servirlo localmente), Lenis (scroll suave forzado perjudica control y accesibilidad), WebGL/Three.js (ninguna escena necesita geometría real; la fotografía ya tiene el acabado), scrub del video del hero (WebM/MP4 con keyframes espaciados produce saltos; se mantiene como clip único), cursor personalizado (gimmick ajeno al rubro), contadores animados (no hay datos verificados de la firma).

### Recursos visuales clave
| Recurso | Uso | Origen |
| --- | --- | --- |
| Paso de piedra + clip de luz | Hero (escena 1) | Existente (Codex), reencuadrado a pantalla completa |
| «Encastre» piedra-vidrio | Prácticas: «seis áreas, un mismo método» = materias que encajan | Original sin usar de Codex, exportado ahora |
| «Lectura activa» | Fondo de la escena Método | Existente |
| «El archivo» | Compromisos | Existente |
| «Mesa compartida» + «Doble lectura» | Estudio, composición superpuesta | Existentes |
| «Luz de paso» (vidrio vertical) | Umbral final: su formato vertical encaja exactamente con una abertura | Existente, ahora protagonista |
| Grano fotográfico | Superficies de piedra | **Producido** (NumPy, reproducible) |

### Momentos premium
1. **La apertura** (hero + push-in hasta la luz).
2. **Cuatro pasos** (método en escena fija sobre piedra).
3. **El umbral final** (abertura que se abre hacia el contacto).
Más un momento de lectura: **Manifiesto a contraluz**.

### Qué se mantiene y qué se reemplaza
- Se mantiene: paleta, fuentes, copy (con ajustes puntuales), formulario y su lógica, FAQ, privacidad, CSP, accesibilidad, fallbacks.
- Se reemplaza: composición del hero, tratamiento del manifiesto, layout de método, compromisos y estudio, cierre y superficie del contacto, el sistema de motion.

---

## Storyboard / shot list

| # | Escena | Objetivo narrativo | Cámara / encuadre | Tramo de scroll | Entrada → salida (continuidad) | Reduced-motion / sin JS |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | La apertura | «Hay una salida y alguien que la ve con claridad» | Plano fijo a pantalla completa; push-in ×2,5 hacia la abertura (origen 72 % / 52 %; 49 % / 42 % en móvil) | 1,6 pantallas de pin (contenedor 260svh) | Línea de luz + puertas al cargar → la luz inunda la pantalla y el cal da paso al manifiesto | Hero de 100 svh estático |
| 2 | Contraluz | «Lo complejo se vuelve legible» | Tipográfico, columna desplazada | Sin pin, 85 %→35 % del viewport | Continúa el cal de la escena 1 | Texto en tinta |
| 3 | Índice | «Saben de lo mío» | Editorial 7/5, imagen sticky | Normal | Ranura sobre «Encastre» | `details` nativo |
| 4 | Cuatro pasos | «Sé qué va a pasar en cada etapa» | Plano fijo sobre piedra; foto a la derecha con paralaje lateral | 3,2 pantallas (pin, ≥1024 px) | Corte a piedra (contraste deliberado) → vidrio | Lista apilada |
| 5 | Compromisos | «Me lo van a dar por escrito» | Tipográfico, cifras monumentales | Normal | Reglas verticales trazadas | Estado final |
| 6 | Estudio | «Hay personas, no ventanillas» | Imagen amplia + imagen secundaria superpuesta | Normal, paralaje | — | Fija |
| 7 | El umbral final | «El primer paso es fácil» | Plano fijo sobre piedra, abertura central | 1,3 pantallas de pin (230svh) | Abertura 2 px → min(34vw, 500 px), 64vw en móvil; CTA → formulario sobre piedra | Abertura abierta |

---

## Fase 3–4 · Implementación y verificación (registro)

### Skills usadas realmente y referencias leídas
| Skill | Invocada | Referencias leídas en esta tarea |
| --- | --- | --- |
| project-architect | sí (orquestadora) | `SKILL.md`, `references/routing.md` |
| premium-ux-ui | sí | `SKILL.md`, `references/creative-quality-bar.md` |
| creative-motion | sí | `SKILL.md`, `references/motion-choice.md`, `references/creative-showcase-protocol.md` |
| visual-production | sí | `SKILL.md`, `references/asset-checklist.md`, `references/asset-pipelines.md` (pipeline A, líneas 1–30) |
| quality-security | leída (no invocada como skill) | `SKILL.md`, `references/visual-quality-rubric.md` |
| project-memory-bridge | sí | `SKILL.md` |
| smart-context-efficiency | sí | `SKILL.md` |

No se releyeron en esta tarea (ya aplicadas en la v1 y sin cambios de alcance): `product-engineering`, `workflow-and-gates.md`, `security-and-autonomy.md`, `fidelity-contract.md`, `verification-gates.md`, `security-review.md`, `visual-acceptance.md`, `performance-gates.md`, `availability-and-asset-policy.md`, `gsap-advanced.md` y `webgl-3d.md` (no se usan GSAP ni WebGL).

### Decisiones
- **Modo:** Creative Showcase sobrio (el pedido dice «cinematográfica», «tipo Apple», «scroll storytelling»). Pipeline A sin secuencia de frames.
- **Motor:** JS vanilla (~200 líneas nuevas) que solo lee `scrollY` y escribe `--p`/clases por `requestAnimationFrame`; escenas con `position: sticky`. Sin dependencias nuevas.
- **Dos condiciones de activación:** clase `.motion` (JS + sin `prefers-reduced-motion`) y altura mínima de viewport (560 px; método además ≥ 1024 × 640). Fuera de ellas, cada escena es un bloque estático en su estado final.
- **Apertura del hero en CSS puro**, independiente de JS; animaciones con `fill-mode: backwards` para no bloquear las variables del scroll.
- **Copy:** el eyebrow del hero pasa a «Estudio jurídico · Buenos Aires»; se agregan dos frases nuevas: «Toda decisión compleja tiene un umbral.» (decorativa, `aria-hidden`) y el H2 «El primer paso es una conversación.». Ninguna promete resultados ni datos de la firma.
- **Servidor de desarrollo:** `Cache-Control: no-cache` para todos los recursos (antes 1 h para CSS/JS, lo que mostraba versiones viejas al iterar). No afecta al hosting real.
- **Descartado durante la ejecución:** traslado vertical de los títulos del umbral en móvil (pisaba la imagen a mitad de apertura).

### Archivos modificados
- `site/index.html`: hero, manifiesto, método, compromisos, estudio, umbral final (nuevo) y contacto.
- `site/assets/css/main.css`: tokens, hero, manifiesto, método, compromisos (`.ledger`), estudio, umbral, contacto sobre piedra, cabecera, motion.
- `site/assets/js/main.js`: motor de escenas, contraluz, cabecera, observer del video, foco de teclado.
- `site/assets/media/`: `grano-256.webp`, `practicas-encastre-480.webp`, `practicas-encastre-880.webp` (nuevos).
- `visual/tercera-pasada/exportar.py` + `web/` (nuevo), `scripts/prepare-assets.mjs`, `scripts/qa.mjs`, `scripts/serve.mjs`.
- Docs: este archivo, `visual-review/REVIEW.md`, `ASSETS.md`, `EXECUTION_EVIDENCE.json`, `DESIGN.md` (nota de vigencia).

### Pruebas ejecutadas
`npm run prepare-assets` (exit 0), `node --check` de los tres scripts, `npm run qa` (3 corridas; la última sin bloqueantes). No hay typecheck (proyecto sin TypeScript) ni tests unitarios en el repositorio: el QA de navegador es la suite existente. Detalle en [visual-review/REVIEW.md](visual-review/REVIEW.md).

### Limitaciones y pendientes
- Sin prueba en Safari iOS (riesgo principal: `sticky` + `svh` y repintado de `clip-path`), Firefox ni lector de pantalla.
- FPS durante el scroll sin medir (D10 NOT_RUN).
- La frase del push-in es decorativa y está oculta a tecnologías de asistencia; el contenido esencial no depende de ella.
- Material real de la firma (nombre, retratos, datos de contacto, confirmación de compromisos) sigue pendiente.
- Las capturas de página completa muestran el layout estático.

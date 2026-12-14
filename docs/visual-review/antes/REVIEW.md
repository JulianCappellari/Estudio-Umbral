# Revisión visual · 2026-11-26

Instrumento: `npm run qa` (playwright-core 1.x con Chrome instalado, headless, DPR 1) + axe-core. Capturas en esta carpeta; datos en `qa-report.json`. Las capturas `full-*.png` muestran la cabecera fija y el skip link a mitad de página: es un artefacto de la captura de página completa, no del sitio.

## Rondas

| Ronda | Defecto encontrado | Severidad | Corrección |
| --- | --- | --- | --- |
| 1 | `pattern` del teléfono inválido en modo `v` de Chrome (error de consola, validación rota) | Bloqueante | Clase de caracteres escapada `[\d\s\+\(\)\.\-]` |
| 1 | Imágenes con revelado «ranura» nunca aparecían: `clip-path` en el objetivo anula la intersección | Bloqueante | Recorte movido a la imagen |
| 2 | Imágenes diferidas nunca cargaban: `loading=lazy` tampoco carga una imagen con `clip-path` propio | Bloqueante | Revelado reescrito con dos planos `::before/::after` que se separan (`scaleX`) |
| 2 | Eyebrow del hero repetía «Estudio jurídico» de la cabecera | Calidad (S3) | «Asesoramiento jurídico estratégico · Buenos Aires» |
| 2 | Pie: correo cortado en dos líneas; ranura decorativa cruzaba el texto legal | Calidad (S6) | Columnas 5/3/4; ranura limitada al margen superior |
| 3 | Móvil: la línea vertical del método pisaba el texto (`ol[role=list]{padding:0}` ganaba en especificidad) | Bloqueante | Selector `.method .steps` |

Bloqueantes abiertos: **0**.

## Rúbrica estática (S1–S12)

| # | Resultado | Evidencia |
| --- | --- | --- |
| S1 Protagonista | Cumple: abertura de luz + titular serif | `hero-1440.png`, `hero-390.png` |
| S2 Composición | Cumple: asimetrías 7/5, 5/7, 21:9 y columna de lectura; nada centrado por defecto | `full-1440.png` |
| S3 Jerarquía | Cumple: H1 → bajada → CTA claro; un CTA primario por pantalla | `hero-*.png` |
| S4 Tipografía | Cumple: serif óptica 40–86 px contra sans 17–19 px | `full-1440.png` |
| S5 Color/contraste | Cumple: axe 0 violaciones en 4 viewports; vino solo en acción/marca | `qa-report.json` |
| S6 Alineación | Cumple tras ronda 2 | `full-1440.png` |
| S7 Recursos | Cumple: fotografía material de Codex, sin placeholders visibles | capturas |
| S8 Integración | Cumple: paleta del sitio derivada de las imágenes | capturas |
| S9 Identidad | Cumple: ranura como firma (marcadores, revelado, hover, logotipo, pie) | capturas |
| S10 Coherencia | Cumple: umbral = paso de la incertidumbre a la decisión (ver DESIGN.md §1) | — |
| S11 Legibilidad | Cumple: texto mínimo 13 px solo en eyebrows en versalitas; cuerpo ≥ 17 px | capturas |
| S12 Ritmo | Cumple: alterna fondo (tinta/cal/vidrio), formato (16:9, 4:5, 21:9, 3:2) y escala | `full-1440.png` |

Problemas de calidad abiertos: «El estudio» no muestra personas reales (pendiente material de la firma); nombre y datos de contacto son marcadores.

## Rúbrica dinámica (D1–D10)

| # | Resultado | Evidencia |
| --- | --- | --- |
| D1 Continuidad | Cumple: video arranca idéntico al poster (fundido 600 ms tras primer fotograma) | `hero-1440.png` → `-t-mid` → `-t-end` |
| D2 Calidad | Cumple: easings propios, escalonado 90 ms | capturas de la ranura |
| D3 Interacción | Cumple: nada depende del scroll para leerse; sin scrolljacking | — |
| D4 Cámara | Cumple: acercamiento 1,8 % pre-renderizado | fotogramas hero |
| D5 Legibilidad | Cumple: contraste del hero medido por Codex ≥ 9,46:1 en los 108 fotogramas + degradado de refuerzo | fotogramas |
| D6 Superposiciones | Cumple tras ronda 3 | `full-390.png` |
| D7 CLS | Cumple: CLS 0 en 4 viewports | `qa-report.json` |
| D8 Viewports | Cumple: video solo ≥ 1024; composiciones propias < 768 y 768–1023 | `hero-768.png`, `hero-390.png` |
| D9 Reduced motion | Cumple: sin video, 0 elementos ocultos | `qa-report.json` → `reducedMotion` |
| D10 Rendimiento | NOT_RUN para FPS; solo transform/opacity y un video de 4,5 s sin loop | — |

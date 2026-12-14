# Assets · inventario, uso y producción pendiente

## A. Recursos existentes (producidos por Codex) y su uso en la landing

Los originales quedan intactos en `visual/`. `npm run prepare-assets` copia los derivados web a `site/assets/media/` y genera las fuentes subset.

| Recurso | Archivo(s) servidos | Uso | Carga |
| --- | --- | --- | --- |
| El umbral · poster | `hero-umbral-poster-1440.webp` | Hero ≥ 1024 px y `poster` del video | `fetchpriority="high"` |
| El umbral · video | `hero-umbral-luz-1440.webm` / `.mp4` | Mejora en escritorio, una reproducción | JS tras `load`, solo si aplica |
| El umbral · 16:9 | `hero-umbral-desktop-1120/1672.webp` | Hero 768–1023 px | eager |
| El umbral · 4:5 | `hero-umbral-mobile-480/744.webp` | Hero < 768 px | eager |
| Doble lectura | `especialidades-doble-lectura-480/880.webp` | Áreas de práctica | lazy |
| Lectura activa | `trabajo-lectura-activa-640/1200.webp` | Método | lazy |
| El archivo | `credibilidad-archivo-640/1200.webp` | Compromisos | lazy |
| Mesa compartida | `equipo-mesa-compartida-640/1200.webp` | El estudio | lazy |
| Luz de paso | `contacto-luz-400/800.webp` | Contacto | lazy |
| No usados en v1 | El encastre, La conversación, Variante cálida | Alternativas documentadas | — |

## B. Recursos a producir para la versión ideal (encargo a Codex)

Mantener la dirección «El plano de decisión»: luz lateral rasante, texturas mates, paleta tinta/cal/vidrio con acento vino, sin filtros, sin logos ni texto legible inventado dentro de la imagen.

### B1. Marca — **prioridad alta**
- **Wordmark / logotipo** del nombre definitivo. SVG optimizado (SVGO), un solo color (`currentColor`), versión horizontal (alto óptico 22–28 px en cabecera) y monograma cuadrado.
- **Favicon set**: `favicon.svg` (monograma, legible a 16 px), `apple-touch-icon.png` 180×180 (fondo tinta `#10262A`), `icon-512.png` para manifest. Hoy se usa un favicon SVG provisorio (ranura vertical) generado en código.
- **Imagen Open Graph** 1200×630 JPG ≤ 120 KB: poster del umbral recortado + wordmark + titular en Source Serif 4 a la izquierda (zona de sombra). Hoy `og:image` apunta al poster sin texto.

### B2. Equipo — **prioridad alta, requiere sesión fotográfica real** (no generar con IA)
- Retratos individuales 4:5 de medio cuerpo, luz lateral amplia, cámara a la altura de los ojos, 70–85 mm equivalente, fondo mate gris mineral, vestuario sin tramas finas, retoque mínimo.
- Exportar: máster TIFF/PNG + WebP 480×600 y 960×1200, sRGB, ≤ 90 KB el mayor.
- Una foto grupal 3:2 (1200×800 y 2400×1600) en la sede, con profundidad de campo que permita leer todas las caras.

### B3. Sede — **prioridad media, fotografía real**
- 2 tomas 3:2 de la sede (acceso y sala de reuniones) con la misma luz lateral; 640/1200/1800 w WebP.

### B4. Mejoras de motion — **prioridad baja, opcional**
- **Hero vertical para tablet/móvil**: versión 4:5 del clip (864×1080, 4,5 s, 24 fps, WebM VP9 ≤ 250 KB + MP4 ≤ 450 KB) con el mismo descenso de luz; hoy móvil es estático por decisión de datos. Solo producir si las métricas muestran que el hero móvil tiene margen de LCP.
- **AVIF** de todos los WebP (calidad perceptual equivalente, −20–30 % de peso esperado) para `<source type="image/avif">`.

### B5. Credenciales — depende de la firma
- Si existen publicaciones, cátedras o rankings: listado verificable en texto. No producir sellos o insignias gráficas de terceros.

## C. Fuentes

| Familia | Archivo servido | Origen | Licencia |
| --- | --- | --- | --- |
| Source Serif 4 (peso 420, eje opsz 18–60) | `site/assets/fonts/source-serif-4-sub.woff2` | `@fontsource-variable/source-serif-4` subset con fontTools | SIL OFL 1.1 |
| Instrument Sans (variable wght 400–600) | `site/assets/fonts/instrument-sans-sub.woff2` | `@fontsource-variable/instrument-sans` subset con fontTools | SIL OFL 1.1 |

## Tercera pasada · rediseño v2 (WEB-20261126-004)

Reproducible con `python visual/tercera-pasada/exportar.py` (NumPy 2.2.4, Pillow 13.0); `npm run prepare-assets` los copia a `site/assets/media/`.

| Archivo | Uso | Origen | Peso |
| --- | --- | --- | --- |
| `grano-256.webp` | Grano fotográfico sobre superficies de piedra (hero, método, umbral) | Producido: ruido gaussiano filtrado en frecuencia (tileable sin costuras), semilla fija | 20,8 KiB |
| `practicas-encastre-480/880.webp` | Prácticas («seis áreas, un mismo método») | Original de Codex `visual/originales/practicas-encastre.png`, antes sin usar | 27,9 / 94,7 KiB |

Reasignaciones: «Doble lectura» pasa de Prácticas a Estudio (segunda toma superpuesta); «Luz de paso» pasa de Contacto a la abertura del umbral final. El clip del hero no cambia.

Pendiente para la versión ideal: hero a mayor resolución (el original mide 1672 px de ancho; en pantallas 2× se ve suave) y fotografía real del equipo.

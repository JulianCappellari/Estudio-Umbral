# Segunda pasada visual para Claude Code

**Dirección vigente:** El plano de decisión. Esta pasada pasa de la arquitectura al oficio con tres escalas: comparación de un borrador, revisión de un documento y conversación alrededor de una página. Mantiene la luz lateral y las texturas mates de la primera colección. El vino oxidado aparece en las marcas de revisión; piel, lana y madera aportan cercanía.

[Hoja de contacto](referencias/hoja-de-contacto.jpg) · [Prueba con fotogramas](referencias/hero-fotogramas.jpg) · [Dirección original](../README.md)

## Qué publicar

Los enlaces siguientes apuntan a **archivos finales**. Las rutas `web/…` son relativas a `visual/segunda-pasada/`; Claude puede copiar estos archivos al directorio público que use la landing. Pesos de archivo medidos en KiB.

| Pieza y uso | Archivos | Dimensiones | Peso |
| --- | --- | --- | --- |
| **El umbral en movimiento**. Hero de escritorio, primera opción. | [WebM / VP9](web/hero-umbral-luz-1440.webm) | 1440 × 810 | 258,7 KiB |
| **El umbral en movimiento**. Mismo plano, segunda opción. | [MP4 / H.264](web/hero-umbral-luz-1440.mp4) | 1440 × 810 | 507,9 KiB |
| **Poster del hero**. Fotograma de apertura y alternativa fija de escritorio. | [WebP](web/hero-umbral-poster-1440.webp) | 1440 × 810 | 58,9 KiB |
| **Doble lectura**. Imagen compartida para el índice de especialidades. Conservar el encuadre 4:5 y dejar las áreas en texto. | WebP [480w](web/especialidades-doble-lectura-480.webp) · [880w](web/especialidades-doble-lectura-880.webp) | 480 × 600 · 880 × 1100 | 24,7 · 105,0 KiB |
| **Lectura activa**. Imagen de detalle para explicar el trabajo jurídico o la forma de abordar un asunto. Mantener en cuadro la mano, las pestañas y la página que gira. | WebP [640w](web/trabajo-lectura-activa-640.webp) · [1200w](web/trabajo-lectura-activa-1200.webp) | 640 × 427 · 1200 × 800 | 18,6 · 45,5 KiB |
| **Mesa compartida**. Imagen conceptual junto al texto sobre colaboración y trato. Mantener la mano, la punta del lápiz y la hoja. | WebP [640w](web/equipo-mesa-compartida-640.webp) · [1200w](web/equipo-mesa-compartida-1200.webp) | 640 × 427 · 1200 × 800 | 26,5 · 86,4 KiB |

**Alternativas fijas de la primera pasada.** Para móvil están el [480 × 600 WebP, 23,7 KiB](../web/hero-umbral-mobile-480.webp) y el [744 × 930 WebP, 60,3 KiB](../web/hero-umbral-mobile-744.webp). Para un escritorio enteramente estático están el [1120 × 630 WebP, 31,5 KiB](../web/hero-umbral-desktop-1120.webp) y el [1672 × 941 WebP, 73,6 KiB](../web/hero-umbral-desktop-1672.webp). Usar el poster de 1440 px donde la imagen vaya a pasar a video en ese mismo montaje.

Los seis originales y sus trece WebP permanecen en [visual/originales](../originales/) y [visual/web](../web/). «El encastre» queda disponible como opción arquitectónica del índice. «El archivo» sigue acompañando credenciales verificadas. «La conversación» puede acompañar la presentación de la firma. «Luz de paso» preserva el cierre claro en contacto. La variante cálida conserva su rol de exploración.

## Dirección de montaje

- **Especialidades.** Recomiendo «Doble lectura» como primera opción junto al índice. Usar «El encastre» como alternativa editorial para ese mismo espacio.
- **Trabajo jurídico.** Usar «Lectura activa» en una sección de método si el estudio confirma cómo trabaja y aporta un texto específico. Si método y especialidades quedan juntos, elegir una de las dos imágenes de papel para que cada escena conserve su función.
- **Equipo.** Usar «Mesa compartida» como apoyo conceptual del relato de colaboración. Si se muestra junto al equipo, identificarla con el pie «Imagen conceptual». Las biografías requieren retratos e identidades auténticos.
- **Ritmo.** Dejar que la arquitectura abra y cierre la página. En el tramo medio, alternar composición vertical y gesto humano en horizontal. Separar las imágenes mediante contenido que tenga una función real. Mantener el mensaje, el CTA y las credenciales en texto HTML.
- **Carga y accesibilidad.** Dar prioridad solo al hero si es el LCP. Reservar las proporciones antes de cargar; para las fotos secundarias usar `srcset`, `sizes` según el ancho real y carga diferida debajo del primer pliegue. Las escenas son ilustrativas. Usar `alt=""` si solo acompañan texto equivalente; si alguna aporta un gesto relevante, describirlo de forma breve y sin atribuir identidades.

## Hero cinematográfico

Plano continuo de **4,5 segundos, 24 fps, 108 fotogramas y sin audio**. En el tramo inicial el plano coincide visualmente con el poster. La luz baja por la abertura entre 0,3 y 3,7 s y el encuadre se acerca un 1,8 %. Los últimos 0,6 s quedan en reposo. Se produjo a partir del máster existente, con iluminación localizada sobre la piedra y una aproximación digital sin cambios de perspectiva.

- **A partir de 1024 px**, mantener la toma 16:9, con el titular, la bajada y el CTA en la sombra izquierda. La zona probada abarca el **6–54 % del ancho y el 17–83 % del alto** del medio, con el encuadre completo. El contraste mínimo medido de cal fría `#EFF2EE` fue **9,46:1** en MP4 y **10,06:1** en WebM a lo largo de los 108 fotogramas de cada archivo. Si se aplica un recorte que cambie la zona visible o el copy excede la reserva, medir de nuevo sobre el montaje real.
- **El poster llega primero.** Cargar el WebM como mejora de escritorio, con MP4 como alternativa de formato. Mantener el poster hasta que haya un primer fotograma listo para pintar, con ambos medios alineados en el mismo cuadro. Usar el mismo URL para el poster fijo y el del reproductor cuando se empleen juntos. No precargar los dos videos.
- **Una reproducción, en silencio.** Activar cuando el hero sea visible, después de priorizar la imagen. Mantener el último fotograma al terminar. Si falla la reproducción, conservar el poster. Respetar movimiento reducido, ahorro de datos cuando esté disponible y navegación sin JavaScript dejando que la versión fija sea la experiencia completa. Evitar ciclos automáticos y animaciones ligadas al scroll.
- **Entre 768 y 1023 px**, usar la toma fija horizontal. Recomiendo el panel sólido separado si se necesita más ancho para el titular. **Hasta 767 px**, mantener texto y CTA sobre el panel tinta, seguidos del recorte estático 4:5 de la primera pasada. El video queda fuera de la descarga móvil.
- **QA del sitio.** Revisar 390, 768, 1024 y 1440 px con el título y CTA definitivos. Probar el primer fotograma, fallback por error, archivo realmente descargado, movimiento reducido, LCP y CLS. La prueba JPG usa copy de referencia y fuentes de respaldo.

## Referencias, fuentes y pendientes

- **Referencias de montaje:** [hoja de contacto](referencias/hoja-de-contacto.jpg), JPG de 1600 × 1540 y 356,3 KiB, y [prueba de superposición](referencias/hero-fotogramas.jpg), JPG de 1600 × 1010 y 270,5 KiB. La segunda muestra inicio, medio y cierre del MP4 final con texto simulado. Son piezas de revisión.
- **Másteres y proceso:** [Doble lectura](originales/especialidades-doble-lectura.png), PNG de 1122 × 1402 y 2661,8 KiB. [Lectura activa](originales/trabajo-lectura-activa.png), PNG de 1536 × 1024 y 1919,1 KiB. [Mesa compartida](originales/equipo-mesa-compartida.png), PNG de 1536 × 1024 y 2265,6 KiB. [Prompts usados](produccion/PROMPTS.md) y [receta de exportación](produccion/exportar.py). Ejecutar `python visual/segunda-pasada/produccion/exportar.py` desde la raíz con Pillow 13.0, NumPy 2.2.4 y FFmpeg 9.0.2 con libx264 y libvpx-vp9 en PATH. WebP con perfil sRGB; video YUV 4:2:0 con matriz BT.709, H.264 con faststart. Se usa el pipeline A de producción cinematográfica con alcance de assets. El montaje propuesto usa video nativo y una imagen fija.
- **Pendiente de material de la firma:** retratos identificables, fotografías de sus instalaciones y documentación para sustentar credenciales, clientes o resultados. Las escenas de esta entrega son ficticias y anónimas. El video producido es un movimiento digital sobre el original de ImageGen. La versión móvil es deliberadamente estática.
- **Verificado en archivo:** preservación SHA-256 de los 19 archivos de la primera colección, decodificación completa de las dos versiones del clip, formatos, dimensiones, pesos, perfil de imagen, duración, ausencia de audio, continuidad visual y legibilidad en los fotogramas representativos. Las pruebas en la landing integrada quedan pendientes.


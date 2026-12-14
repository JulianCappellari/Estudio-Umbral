# Estudio Umbral · landing

Landing estática premium para un estudio jurídico. Dirección de arte «El plano de decisión».

## Capturas

![Portada de la landing](docs/screenshots/01-hero.jpg)

### Criterio

![Criterio](docs/screenshots/02-manifiesto.jpg)

### Áreas de práctica

![Áreas de práctica](docs/screenshots/03-areas.jpg)

### Método

![Método](docs/screenshots/04-metodo.jpg)

### Compromisos

![Compromisos](docs/screenshots/05-compromisos.jpg)

### El estudio

![El estudio](docs/screenshots/06-estudio.jpg)

### Umbral final

![Umbral final](docs/screenshots/07-umbral.jpg)

### Contacto

![Contacto](docs/screenshots/08-contacto.jpg)

### Móvil

<p>
  <img src="docs/screenshots/movil-01-hero.jpg" alt="Portada en móvil" width="260">
  <img src="docs/screenshots/movil-02-areas.jpg" alt="Áreas en móvil" width="260">
  <img src="docs/screenshots/movil-03-contacto.jpg" alt="Contacto en móvil" width="260">
</p>

Las imágenes de la landing son conceptuales y los datos de contacto son marcadores. Se regeneran con `npm run screenshots` (con el servidor corriendo).

## Comandos

```powershell
npm install
npm run prepare-assets   # copia medios de visual/ a site/ y genera fuentes subset (requiere python + fonttools brotli)
npm run serve            # http://localhost:4173
npm run qa               # con el servidor corriendo: capturas, fotogramas de escenas, axe, formulario, fallbacks → docs/visual-review/ (QA_URL=... si cambia el puerto)
```

`site/` es el sitio publicable completo (sin build). Cualquier hosting estático sirve; configurar allí `Content-Security-Policy` con `frame-ancestors 'none'`, HSTS y caché larga para `assets/`.

## Documentos

- [Producto, posicionamiento, RF/RNF y stack](docs/PRODUCT.md)
- [Rediseño v2 «Cruzar el umbral»: auditoría, dirección, storyboard y registro](docs/REDISENO-V2.md)
- [Dirección artística v1 (paleta y tipografía vigentes)](docs/DESIGN.md)
- [Inventario de assets y encargo de producción pendiente](docs/ASSETS.md)
- [Revisión visual y rúbrica](docs/visual-review/REVIEW.md) · [Evidencia](docs/EXECUTION_EVIDENCE.json)

## Antes de publicar

Reemplazar los marcadores: nombre «Estudio Umbral», `consultas@estudioumbral.example`, `+54 11 0000-0000`, compromisos de servicio, aviso de privacidad (razón social, CUIT, domicilio) e imagen Open Graph. Buscar `PENDIENTE` en `site/`.

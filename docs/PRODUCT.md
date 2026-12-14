# Producto · Landing «Estudio Umbral»

> **Nombre provisorio.** «Estudio Umbral» es un nombre de trabajo derivado del concepto visual. Nombre legal, matrícula, personas, sede, teléfonos y credenciales reales de la firma están **por confirmar** y deben reemplazarse antes de publicar (ver [Pendientes de la firma](#pendientes-de-la-firma)).

## 1. Posicionamiento

Estudio jurídico boutique de Buenos Aires que asesora a **empresas, empresarios y familias con patrimonio** en decisiones de alto impacto: operaciones societarias, contratos relevantes, conflictos y planificación patrimonial. No compite por volumen ni por precio: compite por **criterio, trato directo y anticipación**.

**Frase de posicionamiento:** *Para quienes enfrentan una decisión que no admite improvisación, Estudio Umbral ordena el panorama jurídico, muestra las opciones con sus costos reales y acompaña la ejecución, con un abogado responsable de principio a fin.*

## 2. Propuesta de valor

| Necesidad del cliente | Respuesta del estudio | Cómo lo demuestra la landing |
| --- | --- | --- |
| Entender en qué situación está | Diagnóstico escrito y en lenguaje claro | Sección Método, paso 2 |
| Saber qué opciones tiene y cuánto cuesta cada una | Estrategia con alternativas, riesgos y honorarios por escrito | Método paso 3 + Compromisos |
| No ser «un expediente más» | Un abogado responsable por asunto, acceso directo | Compromisos + Estudio |
| Confidencialidad desde el primer contacto | Reserva desde la primera consulta | Compromisos + Contacto |

## 3. Audiencias

1. **Dueños y directivos de pymes y empresas familiares** (primaria): operaciones, contratos, socios, conflictos laborales/comerciales.
2. **Familias con patrimonio**: sucesiones, planificación, inmuebles.
3. **Áreas legales internas** que necesitan apoyo externo puntual.

## 4. Objetivo y conversión

- **Objetivo de negocio:** consultas iniciales calificadas.
- **Acción principal:** «Coordinar una consulta» → formulario de contacto.
- **Acciones secundarias:** explorar áreas de práctica; contacto directo por correo/teléfono.

## 5. Tono de marca

Sobrio, preciso, cálido sin ser coloquial. Voseo rioplatense en llamadas a la acción, frases cortas, verbos concretos. Sin superlativos («los mejores», «líderes»), sin promesas de resultado (prohibido por ética profesional), sin jerga innecesaria. Cada afirmación debe poder sostenerse.

## 6. Requisitos funcionales (MVP)

| ID | Requisito | Criterio de aceptación |
| --- | --- | --- |
| RF-01 | Comunicar posicionamiento en la primera pantalla | H1, bajada y CTA visibles sin scroll en 390, 768, 1024 y 1440 px |
| RF-02 | Navegación a secciones | Enlaces de ancla funcionales; menú móvil accesible (Escape, foco, `aria-expanded`) |
| RF-03 | Índice de áreas de práctica | 6 áreas expandibles con teclado (`details/summary`), contenido legible sin JS |
| RF-04 | Explicar el método | 4 pasos en orden, legibles con motion reducido |
| RF-05 | Contacto | Formulario con validación accesible (mensajes asociados por `aria-describedby`), arma un correo con los datos vía `mailto:`; **no simula envío a servidor** y lo informa en pantalla. Alternativa directa por correo y teléfono |
| RF-06 | Privacidad | Aviso de tratamiento de datos (Ley 25.326) enlazado desde el formulario |

## 7. Requisitos no funcionales

- **Accesibilidad:** WCAG 2.2 AA como objetivo: contraste ≥ 4,5:1 en texto, foco visible, objetivos táctiles ≥ 44 px, `prefers-reduced-motion`, skip link, jerarquía de encabezados.
- **Performance (presupuesto):** LCP < 2,5 s en escritorio local; CLS < 0,05; JS propio < 15 KB; sin dependencias JS en runtime; fuentes subset ≤ 2 archivos precargados; video solo en escritorio ≥ 1024 px, sin `saveData` ni motion reducido.
- **Seguridad:** sitio estático sin backend; CSP restrictiva por meta, sin terceros, sin scripts inline; datos del formulario nunca salen del navegador salvo por decisión del usuario en su cliente de correo.
- **Responsive real:** composiciones específicas en < 768, 768–1023 y ≥ 1024 px (no solo apilado).
- **Sin JS:** todo el contenido y el formulario (fallback `mailto` nativo) siguen disponibles.

## 8. Fuera de alcance (MVP) y siguiente iteración

- Backend de formulario (requiere decidir proveedor/hosting y política de retención) → V1.
- Biografías y retratos del equipo → requieren material real (ver ASSETS.md).
- Blog / publicaciones, versión en inglés, analítica (requiere consentimiento) → futuro.

## 9. Stack elegido

| Opción | Ventajas | Contras | Decisión |
| --- | --- | --- | --- |
| **HTML + CSS + JS vanilla estático** | Cero runtime, carga mínima, hosting gratuito en cualquier CDN, mantenimiento trivial | Sin componentes reutilizables | **Elegida**: una sola página, contenido estable |
| Astro | Componentes, optimización de imágenes | Dependencia y build para una página | Considerar si crece a multi-página/blog |
| Next.js | SSR, ecosistema | Sobredimensionado, runtime JS | Descartada |

Herramientas de desarrollo (no van al sitio): Fontsource (fuentes OFL), fontTools (subset), playwright-core + Chrome local y axe-core (QA). Costo recurrente: 0.

## 10. Pendientes de la firma

Nombre legal y logotipo · matrículas (CPACF u otras) · dirección de la sede · correo y teléfono reales · confirmación de las 6 áreas y sus alcances · confirmación de los compromisos de servicio (plazo de respuesta, honorarios por escrito) · valor/modalidad de la primera consulta · biografías y retratos · credenciales verificables (publicaciones, docencia, rankings) si las hay.

# Último traspaso

- De Claude Code a cualquier agente (Codex / Claude Code).
- Actualizado el 2026-11-26 (Buenos Aires). Tarea WEB-20261126-004, DONE.
- Git: sin repositorio.

## Estado
Landing v2 «Cruzar el umbral» implementada y verificada en Chrome. `site/` sigue siendo estático y publicable. Correr `npm run serve` y luego `npm run qa` (con `QA_URL=http://localhost:<puerto>/` si 4173 está ocupado). Capturas v1 preservadas en `docs/visual-review/antes/`.

## Siguiente acción
1. Probar Safari iOS (sticky + svh, `clip-path` de la abertura) y Firefox.
2. Firma: nombre, matrícula, sede, correo/teléfono, confirmación de compromisos (buscar `PENDIENTE` en `site/`).
3. Codex: hero a mayor resolución (≥ 2560 px) y fotografía real del equipo; B1 de [ASSETS](../../docs/ASSETS.md).

## Advertencias técnicas
- ADR-WEB-003: sin `clip-path` en img lazy observadas.
- ADR-WEB-004: no animar opacidad de `.hero__lead` (LCP); el video observa `.hero__stage`; las capturas fullPage quitan `.motion`.

[Registro de la sesión](../sessions/2026-11/20261126-WEB-20261126-004.md).

## GIT-20261214-001

Repositorio inicializado en `main` con remoto `https://github.com/JulianCappellari/Estudio-Umbral.git`. Capturas en `docs/screenshots/` (`npm run screenshots`). Las capturas PNG de QA quedan fuera de Git. Verificar `git log` y `git status`.

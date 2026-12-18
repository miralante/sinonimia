# Class-name rename map (Spanish -> English)

Status: applied in branch `claude/english-class-names-ba4c40`.

Suite standard (`CLAUDE.md` §B.2): technical identifiers are English, and
that includes HTML and CSS class names. This table is the reviewable record
of the rename in this repo. Each row maps one Spanish class token to its
English name. The shared glossary is used wherever it has a term; other
names were chosen here and are noted in the last column.

## What was renamed

Class names only, in these contexts:

- `class="..."` attributes in HTML, including inside JS strings and inline `<script>`/`<style>` blocks.
- CSS selectors (`.name`) in every stylesheet.
- `className` assignments and `classList.add/remove/toggle/contains/replace` arguments in JS.
- Selector strings passed to `querySelector(All)`, `closest`, `matches`, `$`, `$$`, Playwright `locator`, and `toHaveClass`.
- Test and smoke scripts (`tests/`, `scripts/`), and the class references in documentation code blocks and inline code.

## What was NOT renamed

- **HTML `id` attributes** and the id strings JS passes to `getElementById` (for example `tu-frase-campo-<id>`).
- **`data-*` attributes**, **i18n keys**, **dictionary data fields** (for example `ejemplo` in `scripts/content/corpus-candidates.js`), and **`localStorage` keys** (for example `sinonimia-juego-aciertos-<lang>`).
- **URL route segments**, including `juego` in `#/<lang>/juego`.
- **File names**, and **keyframe names** such as `acierto-pop`, `destello-progreso`, `aparecer`, `aparecer-imagen` and `fallo-shake`. These are animation names, not classes. The class `acierto-pop` is now `hit-pop`, but its keyframe keeps the old name because the brief limits the rename to classes.
- **CSS custom properties** such as `--color-tarjeta` (not classes).
- **One deliberate legacy check**: `tests/app.spec.js` still asserts `.idioma-btn` has zero matches. It is a regression guard for the retired switcher class.

## Clashes and merges

- **Merges** (the Spanish name pointed at an English class that already had the same meaning, so both now share one class): `pila`, `entradilla`, `correcta`, `idioma-btn`, `btn-jugar`, `btn-modo`, `btn-nivel`, `btn-opcion`, `titulo-celebracion`, `barra-progress`, `barra-progress-relleno`.
- **Suffix** (the glossary word was already taken): `tarjeta` -> `card-item`, because `card` is the dictionary card.
- **Two spellings, one name**: `barra-progreso` and `barra-progress` both become `progress-track`; the `-relleno` pair becomes `progress-track-fill`.

## Mapping

| Spanish class | English class | Note |
|---|---|---|
| `acierto-pop` | `hit-pop` | Glossary term (`acierto` -> `hit`). The keyframe name `acierto-pop` is an animation name, not a class, so it is not renamed. |
| `activo` | `active` | Suite glossary term. |
| `alfabeto` | `alphabet` |  |
| `alto-contraste` | `high-contrast` | Only in a regression guard in `tests/app.spec.js` that asserts the class is absent. |
| `animar-numero` | `animate-number` |  |
| `animar-relleno` | `animate-fill` |  |
| `aparecer-una-vez` | `appear-once` |  |
| `area-cifra` | `area-figure` |  |
| `aviso` | `notice` |  |
| `aviso-ruta` | `route-notice` |  |
| `barra-progreso` | `progress-track` | Both spellings of the progress track collapse into one English name. |
| `barra-progreso-relleno` | `progress-track-fill` | Both spellings of the progress track collapse into one English name. |
| `barra-progress` | `progress-track` | Merged with an existing English class that has the same meaning. |
| `barra-progress-relleno` | `progress-track-fill` | Merged with an existing English class that has the same meaning. |
| `boton-cta` | `cta-button` | `boton` -> button. |
| `boton-peligro` | `danger-button` | `boton` -> button. |
| `boton-secundario` | `secondary-button` | `boton` -> button. |
| `btn-actividad` | `btn-activity` | `boton` -> button. |
| `btn-entendido` | `btn-got-it` | `boton` -> button. |
| `btn-jugar` | `btn-play` | Merged with an existing English class that has the same meaning. |
| `btn-modo` | `btn-mode` | Merged with an existing English class that has the same meaning. |
| `btn-nivel` | `btn-level` | Merged with an existing English class that has the same meaning. |
| `btn-opcion` | `btn-option` | Merged with an existing English class that has the same meaning. |
| `btn-secundario` | `btn-secondary` | `boton` -> button. |
| `burbuja` | `bubble` | Test-only token from the shared chat smoke script; renamed for consistency. |
| `buscador` | `search` |  |
| `buscador-fila` | `search-line` | Suite glossary term. |
| `cabecera` | `header` | Suite glossary term. |
| `caja` | `box` | Glossary term (`caja` -> `box`). Test-only token. |
| `card-aprendida` | `card-learned` |  |
| `card-enlace` | `card-link` |  |
| `confirmado` | `confirmed` |  |
| `correcta` | `correct` | Merged with an existing English class that has the same meaning. |
| `dato` | `fact` | Only in legal and config CSS; no element carries it. |
| `definicion` | `definition` |  |
| `destacado` | `highlighted` |  |
| `detalle` | `detail` | `detalle` -> `detail`. |
| `detalle-cabecera` | `detail-header` | `detalle` -> `detail`. |
| `detalle-navegacion` | `detail-navigation` | `detalle` -> `detail`. |
| `detalle-navegacion-` | `detail-navigation-` | `detalle` -> `detail`. |
| `detalle-navegacion-enlace` | `detail-navigation-link` | `detalle` -> `detail`. |
| `detalle-navegacion-siguiente` | `detail-navigation-next` | `detalle` -> `detail`. |
| `ejemplo` | `example` | Suite glossary term. |
| `ellos` | `them` | Test-only token from the shared chat smoke script (`scripts/browser/ui-smoke.js`); renamed for consistency, no element in this app carries it. |
| `entradilla` | `lead` | Merged with an existing English class that has the same meaning. |
| `envoltorio` | `wrapper` |  |
| `equivale` | `equivalent` |  |
| `error-404-codigo` | `error-404-code` |  |
| `error-404-encabezado` | `error-404-heading` |  |
| `error-404-sugerencia` | `error-404-suggestion` |  |
| `eslogan` | `slogan` |  |
| `filtros` | `filters` |  |
| `filtros-etiqueta` | `filters-tag` |  |
| `flecha-externa` | `external-arrow` |  |
| `help-texto` | `help-text` |  |
| `hero-etiqueta` | `hero-tag` |  |
| `hero-stat-etiqueta` | `hero-stat-tag` |  |
| `hero-stat-numero` | `hero-stat-number` | Suite glossary term. |
| `hueco` | `gap` | Suite glossary term. |
| `idioma-btn` | `lang-btn` | Merged into `lang-btn`, the live control. The regression guard in `tests/app.spec.js` keeps the old name on purpose, so it checks that the retired class never comes back. |
| `incorrecta` | `incorrect` | Suite glossary term. |
| `indice` | `index` | Suite glossary term. |
| `juego` | `game` | Class on the game detail, `juego` -> `game`. The `juego` URL route segment is not a class and is not renamed. |
| `juego-aciertos` | `game-hits` | Game class (`juego` -> `game`). |
| `juego-mensaje` | `game-message` | Game class (`juego` -> `game`). |
| `juego-mensaje-correcto` | `game-message-correct` | Game class (`juego` -> `game`). |
| `juego-mensaje-incorrecto` | `game-message-incorrect` | Game class (`juego` -> `game`). |
| `juego-menu` | `game-menu` | Game class (`juego` -> `game`). |
| `juego-menu-desc` | `game-menu-desc` | Game class (`juego` -> `game`). |
| `juego-menu-icono` | `game-menu-icon` | Game class (`juego` -> `game`). |
| `juego-menu-option` | `game-menu-option` | Game class (`juego` -> `game`). |
| `juego-menu-titulo` | `game-menu-title` | Game class (`juego` -> `game`). |
| `juego-pista` | `game-hint` | Game class (`juego` -> `game`). |
| `juego-pista-contenido` | `game-hint-content` | Game class (`juego` -> `game`). |
| `juego-pista-frase` | `game-hint-sentence` | Game class (`juego` -> `game`). |
| `lema` | `motto` |  |
| `letter-opcion` | `letter-option` |  |
| `lista` | `list` | Suite glossary term. |
| `lista-datos` | `data-list` | Only in config CSS; no element carries it. |
| `locale-picker-nombre` | `locale-picker-name` |  |
| `locale-picker-sigla` | `locale-picker-code` |  |
| `mostrar-mas-fila` | `show-more-line` | Glossary: `fila` -> `line`. |
| `nombre` | `name` | Suite glossary term. |
| `nota` | `note` | Suite glossary term. |
| `nota-cifras` | `note-figures` |  |
| `objeto` | `object` | Glossary term (`objeto` -> `object`). Test-only token. |
| `opcion-figura` | `option-figure` |  |
| `opcion-picto` | `option-pictogram` |  |
| `page-privacidad` | `page-privacy` |  |
| `pareja-palabra` | `pair-word` |  |
| `pasos` | `steps` | Suite glossary term. |
| `picto` | `pictogram` | Suite glossary term. |
| `pie` | `footer` | `pie` (footer) -> `footer`. |
| `pie-about` | `footer-about` | `pie` (footer) -> `footer`. |
| `pie-about-app` | `footer-about` | `pie` (footer) -> `footer`. |
| `pie-creditos` | `footer-credits` | `pie` (footer) -> `footer`. |
| `pie-enlaces` | `footer-links` | `pie` (footer) -> `footer`. |
| `pie-legal` | `footer-legal` | `pie` (footer) -> `footer`. |
| `pie-mensaje` | `footer-message` | `pie` (footer) -> `footer`. |
| `pie-nota` | `footer-note` | `pie` (footer) -> `footer`. |
| `pie-proyectos` | `footer-projects` | `pie` (footer) -> `footer`. |
| `pila` | `stack` | Merged with an existing English class that has the same meaning. |
| `principio` | `principle` |  |
| `principios-grid` | `principles-grid` |  |
| `resultados-info` | `results-info` |  |
| `resumen` | `summary` | Suite glossary term. |
| `saludo` | `greeting` |  |
| `seleccionada` | `selected` | Suite glossary term. |
| `sibling-texto` | `sibling-text` |  |
| `sin-resultados` | `no-results` |  |
| `sin-resultados-consejos` | `no-results-tips` |  |
| `sin-resultados-enlaces` | `no-results-links` |  |
| `tarjeta` | `card-item` | Clash: `card` already names the dictionary card, so the suffix `-item` is used. Only dead CSS and a test selector use it. |
| `tarjeta-actividad` | `card-activity` |  |
| `tarjeta-chat` | `card-chat` |  |
| `tema-pill` | `topic-pill` |  |
| `titulo-celebracion` | `celebration-title` | Merged with an existing English class that has the same meaning. |
| `tu-frase` | `your-sentence` | The "your sentence" widget. Its `id`s (such as `tu-frase-campo-<id>`) are not classes and keep their Spanish names. |
| `tu-frase-aviso` | `your-sentence-notice` | Your-sentence widget (`tu-frase` -> `your-sentence`). |
| `tu-frase-estrellas` | `your-sentence-stars` | Your-sentence widget (`tu-frase` -> `your-sentence`). |
| `tu-frase-fila` | `your-sentence-line` | Your-sentence widget (`tu-frase` -> `your-sentence`). |
| `tu-frase-form` | `your-sentence-form` | Your-sentence widget (`tu-frase` -> `your-sentence`). |
| `tu-frase-label` | `your-sentence-label` | Your-sentence widget (`tu-frase` -> `your-sentence`). |
| `vineta` | `bullet` |  |
| `volver` | `back` | Suite glossary term. |
| `volver-portada` | `back-to-home` |  |

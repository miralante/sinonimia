# Contribuir a Sinonimia

> 🌐 **Otros idiomas:** [English](CONTRIBUTING.md)
>
> **Parte de la suite [Miralante](https://apptonomia.uk)** —
> Sinonimia es uno de los ocho proyectos hermanos (Apptonomia,
> Calculia, Ludia, Memofun, Okeymoney, Routime, Sinonimia, Teclatlon) que
> comparten el mismo flujo de trabajo, las mismas reglas de
> accesibilidad y el mismo código de conducta. Este repo publica
> **Sinonimia** en sí.

Gracias por tu interés en contribuir. Esta guía cubre el flujo de
trabajo en GitHub que seguimos en toda la suite, los roles del
proyecto y el pequeño conjunto de recetas que mantienen a cada
hermano coherente.

---

## 🔀 Flujo de trabajo en GitHub

```text
1. 🔍 Buscar o crear un issue (en español o inglés)
2. 💬 Comentar y consensuar el alcance
3. 🌿 Crear una rama (fork si no tienes acceso de push)
4. ✏️  Hacer los cambios siguiendo las recetas de abajo
5. 📤 Abrir un Pull Request (PR) referenciando el issue
6. 👀 Esperar revisión (al menos 1 de un maintainer)
7. ✅ Merge cuando hay aprobación
```

**Etiquetas de issues** (las usamos para clasificar):

| Etiqueta | Significado |
|---|---|
| `UX` | Mejora de usabilidad o experiencia |
| `contenido` | Textos, traducciones, copy de accesibilidad |
| `bug` | Error reproducible en el comportamiento |
| `tech` | Implementación técnica, refactor |
| `docs` | Cambios en la documentación |
| `good first issue` | Apto para una primera contribución |

### Convenciones de ramas

- `feat/<slug>` — nuevas funcionalidades
- `fix/<slug>` — corrección de bugs
- `docs/<slug>` — cambios solo en documentación
- `content/<slug>` — cambios solo de contenido (definiciones, ejemplos, pictogramas)
- `i18n/<código>` — traducción a un idioma (ej. `i18n/ca`, `i18n/gl`)

### Commits

- Mensaje en **inglés** (convención del repo), resumen en imperativo.
- Una cosa por commit — commits grandes se pueden pedir trocear.
- Si cierran un issue, incluir `Closes #123` al final.
- El asunto tiene 72 caracteres como máximo; el hook `commit-msg` rechaza los más largos.

Antes del primer commit, ejecuta `npm run setup:hooks`. El hook pre-commit
comprueba la regresión de edición segura con CRLF; CI ejecuta la misma prueba.

---

## 👥 Roles del proyecto

Sinonimia tiene **dos roles diferenciados** en su comunidad (a
diferencia de la mayoría de hermanos, que tienen un rol de apoyo
dedicado):

| # | Rol | Lee primero |
|---|---|---|
| 1 | 👤 **Persona usuaria** | La app — nunca este fichero. |
| 3 | 💻 **Persona constructora** (contenido o código) | Este fichero, más el `doc/es/producto.md`, el `doc/es/tecnico.md` y el `CLAUDE.md`. |

> Las decisiones puramente técnicas viven en el rol de persona
> constructora, **no porque se ignore a la persona usuaria, sino
> porque ese es el dominio de cada rol.** Las decisiones de
> producto, contenido, idioma y diseño de UI **se prueban y validan
> con la persona usuaria siempre que es posible**, y su feedback es
> la fuente principal de mejora.

---

## 📝 Qué puedes aportar

- **Añadir una nueva palabra** con definición, sinónimo, dos ejemplos
  y un pictograma (ver `doc/es/producto.md` para las reglas de lectura
  fácil).
- **Añadir un nuevo idioma** (cobertura completa o parcial).
- **Revisar la redacción** de entradas existentes (estilo de lectura
  fácil, tono, precisión).
- **Cruzar traducciones** entre idiomas con el campo `traduccion`.
- **Corrección de bugs** — cualquier cosa que se rompa en un
  navegador soportado.
- **Cabeceras de seguridad / CSP** — endurecer la política en
  `_headers`.

Para adiciones por lotes (10+ palabras nuevas de una vez) el flujo
sigue siendo el mismo; consulta
[`scripts/ingest/README.md`](scripts/ingest/README.md) para la
pipeline del maintainer.

---

## 🌐 Recetas

### Corrección de copy / palabra nueva

1. Lee `doc/es/producto.md` — no es opcional. Contiene las reglas de
   lectura fácil, la arquitectura multi-idioma y las restricciones
   innegociables de producto.
2. Busca la palabra en todo el diccionario del idioma con
   `node scripts/content/content-status.js --detalle --lang <es|en> | rg -i --fixed-strings "<palabra>"`.
   **Comprueba tanto los lemas como las listas de sinónimos**: puede estar
   registrada de cualquiera de las dos formas. No concluyas que falta porque
   no aparezca como lema. **Precaución:** el informe también muestra
   definiciones y ejemplos, y una búsqueda textual puede encontrar la palabra
   dentro de otra. Confirma que la coincidencia es la palabra completa y que
   aparece como lema o sinónimo; revisa su significado. Si aparece solo como
   sinónimo, eso no significa que ya tenga ficha propia.
3. Revisa los posibles solapamientos con las entradas de la categoría
   correspondiente: ejecuta `node scripts/content/content-status.js --detalle
   --categoria <tema> --lang <es|en>`. Revisa también las familias que propone
   `node scripts/ingest/pipeline/audit-lexical-families.js <es|en>
   --word <lema> --out <ruta.json>`. Si comparte raíz con otra entrada,
   compara su definición y uso: la raíz solo propone una revisión, no una fusión.
   Si es una variante redundante, conserva una ficha y registra las formas
   retiradas como alias en `search-alias-merges-<idioma>.json`; si nombra
   otro concepto útil, conserva su ficha.
4. Antes de incorporarla, valida obligatoriamente la palabra nueva en
   el diccionario externo de ese idioma: [RAE/DLE](https://dle.rae.es/)
   para `es` (pásale la palabra como término de búsqueda) o
   [Collins English Dictionary](https://www.collinsdictionary.com/dictionary/english)
   para `en`, pasando la palabra en la ruta
   `https://www.collinsdictionary.com/dictionary/english/<word>`.
   Confirma que el lema o una variante reconocida existe y que su
   sentido corresponde al uso propuesto. Esta comprobación es un
   requisito de admisión, no solo una fuente para redactar. Descarta
   las formas verbales conjugadas (conserva solo el infinitivo), las
   palabras inventadas o inválidas sin entrada verificable y los
   gentilicios, aunque figuren en el diccionario. Si no hay entrada,
   descarta la candidata; solo corrige y vuelve a comprobar si era una
   errata. No copies la definición externa.
5. Edita `assets/js/data.<lang>.js` y rellena los campos siguiendo la spec.
   La definición debe corresponder a la acepción verificada; corrígela
   antes de insertar si es errónea. Si no puede quedar fiel a esa
   acepción, no añadas la entrada.
6. `ejemplo.palabra` y `ejemploSinonimo.palabra` deben aparecer
   literalmente dentro de `ejemplo.texto` y `ejemploSinonimo.texto`
   (el resaltado del sitio depende de ello).
7. Comprueba el diccionario del otro idioma para localizar una voz
   equivalente clara. Si existe, enlaza ambas entradas por id con
   `traduccion` y añade el enlace recíproco si falta. Añade la voz
   equivalente solo si también cumple por sí misma los criterios de
   dificultad de ese idioma.
8. Busca primero un pictograma en OpenSymbols con
   `node scripts/content/search-pictogram.js` y las credenciales configuradas
   (`OPENSYMBOLS_SECRET` o `OPENSYMBOLS_TOKEN`). Usa ARASAAC como alternativa
   solo si OpenSymbols no tiene una imagen adecuada o no está disponible;
   respeta la licencia y actualiza los créditos si hace falta.
9. Ejecuta `node scripts/build/build-dictionary-data.js` (regenera el índice y
   los ficheros de detalle que carga el navegador), sube `VERSION` en
   `sw.js` y ejecuta `node scripts/checks/check.js` para verificar que todo
   resuelve y que nada generado está desactualizado.

### Nuevo idioma

Consulta el `doc/es/i18n.md` para el paso a paso completo (un nuevo
bloque `I18N`, un nuevo `assets/js/data.<lang>.js`, su `<script>`,
un botón). `assets/js/app.js` no necesita tocarse: ya funciona con
cualquier idioma que figure en `assets/js/dictionary-data.js`.

### Mejora de accesibilidad

Lee primero el `doc/es/spec.md` §2 — las restricciones innegociables
viven ahí (botones ≥ 64×64 px, contraste WCAG AA con AAA como
objetivo de diseño, copy en lectura fácil, feedback sin presión).
Cualquier cosa que las rompa será rechazada.

### Añadir o endurecer una cabecera de seguridad

Las cabeceras viven en `_headers`. La CSP es deliberadamente
estricta (`script-src 'self'`, sin scripts inline; JSON-LD es dato y
no necesita `unsafe-inline`). Endurecerla es bienvenido; relajarla
casi nunca lo es — abre un issue antes.

---

## ✅ Checklist antes de abrir PR

- [ ] `node scripts/checks/check.js` pasa en local.
- [ ] Si añadiste o cambiaste palabras, **todos los locales
      soportados** siguen alineados (o anotaste la brecha
      explícitamente).
- [ ] Los pictogramas están acreditados (`footerCreditsHtml` en
      `assets/js/i18n.js` menciona su banco, licencia y autoría).
- [ ] Probaste el flujo en al menos un navegador real de escritorio
      (Chrome / Firefox / Safari).
- [ ] No añadiste ninguna dependencia de runtime nueva — solo HTML /
      CSS / JS vanilla.
- [ ] No aflojaste la CSP en `_headers` sin abrir un issue.

---

## 🚫 Lo que este repositorio NO acepta

- **Relajar la CSP** (`script-src 'self'` se queda estricto).
- **Nuevas dependencias de runtime** — solo HTML / CSS / JS vanilla.
- **Añadir analítica / telemetría / llamadas a terceros.**
- **Datos personales** de cualquier tipo.
- **Bloquear contenido detrás de un juego** — ver
  `doc/es/producto.md`.
- **Una SPA, un router o un paso de build.**

---

## 📞 Comunicación

- **Issues** → canal principal para propuestas, bugs, preguntas.
- **Revisiones de Pull Request** → para revisar cambios concretos.

---

## 📜 Código de conducta

Este proyecto sigue [`CODE_OF_CONDUCT.es.md`](CODE_OF_CONDUCT.es.md).
Participar implica aceptarlo.

---

## 🙏 Gracias

Gracias por dedicar tiempo a una herramienta que ayuda a entender el
mundo un poco mejor.

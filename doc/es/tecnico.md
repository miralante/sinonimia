# Sinonimia - Arquitectura técnica

> Esta es la referencia para desarrollar y mantener el código de Sinonimia.
> Para saber qué es el producto, para quién es y qué reglas debe cumplir el
> contenido, consulta [`SPEC.md`](SPEC.md). Para añadir idiomas, consulta
> [`idiomas.md`](idiomas.md).

## 1. Política de idioma del código

- El lenguaje técnico es siempre **inglés**: identificadores, comentarios,
  documentación de ingeniería y mensajes de commit.
- El producto visible y el contenido del diccionario se escriben en el idioma
  correspondiente: español, inglés o el que se añada.
- Las claves de `I18N` son identificadores técnicos en inglés; sus valores son
  los textos traducidos.

### 1.1 Identificadores que son contratos y no deben renombrarse

**Actualización 2026-09-17**: los campos del esquema del diccionario y el
segmento de ruta `"palabra"` — antes listados aquí como excepciones
deliberadas en español — pasaron a inglés (`word`, `definition`,
`image`, `synonyms`, `searchAliases`, `example`, `exampleSynonym`, y el segmento de ruta
`word`; `situacion` se mantuvo, ver más abajo) en `assets/js/data.es.js`,
`assets/js/data.en.js`, `assets/js/app.js` y todas las herramientas de
`scripts/ingest/pipeline/` que leen o escriben esos campos.
`scripts/checks/check.js`, `scripts/content/content-status.js` y la documentación se
actualizaron para coincidir. **Enlaces antiguos**: un enlace con el idioma en el hash (`#/<idioma>/…`) abre la misma pantalla una vez, en la forma `?lang=` (`route()`). Las formas que nunca existieron en el código, como `palabra`, no se traducen.

Estos nombres en español se mantienen deliberadamente:

- El campo `situacion` del esquema del diccionario y sus nueve valores
  válidos (`tramites`, `salud`, `vida-diaria`, `finanzas`, `vivienda`,
  `trabajo`, `legal`, `tecnologia`, `seguridad`, `educacion`,
  `conocimiento`). A diferencia del resto de campos, este se mantuvo
  tal cual en el cambio del 2026-09-17.
- Atributos `id` y `class` de HTML y sus selectores CSS que siguen en
  español (p. ej. `.header`, `.filters`, `.a11y-*`), compartidos entre
  `index.html`, `assets/css/styles.css` y `assets/js/app.js`. Las clases dinámicas que
  inyecta JS (`.card`, `.detail-image`, `.game-option`, etc.) sí pasaron
  a inglés en el mismo cambio.
- Claves de `localStorage`, como `sinonimia:locale`,
  `sinonimia-aprendidas-<idioma>`, `sinonimia-juego-aciertos-<idioma>` y
  `sinonimia-mis-frases-<idioma>`.
- El segmento de ruta `"game"` del router hash. Es un token de URL, no
  texto traducible. (El segmento hermano `"palabra"` pasó a `"word"` en
  el cambio del 2026-09-17 — ver la note de arriba.)

Todo lo demás debe seguir la convención técnica en inglés. Si se cambia uno de
estos contratos, hay que actualizar todos sus consumidores en el mismo cambio.

## 2. Forma del proyecto y ejecución

Sinonimia es un sitio estático, sin frameworks, bundler, build ni dependencias
de runtime. Se puede abrir `index.html` directamente o servir el directorio
con cualquier servidor estático. Todo el estado de la aplicación vive en el
navegador.

```text
index.html          marcado de las vistas y enlaces data-i18n
assets/css/styles.css      estilos y propiedades personalizadas del tema
assets/js/i18n.js          textos de interfaz por idioma
assets/js/dictionary-manifest.js manifiesto ordenado de shards + hashes
assets/js/data.<idioma>[.<shard>].js fragmentos FUENTE del diccionario (los editan personas/ingesta; el navegador no los carga)
assets/js/dictionary-manifest.js manifiesto de los fragmentos fuente + hashes (solo herramientas)
assets/js/dict.<idioma>.idx.<n>.js  ÍNDICE ligero GENERADO (lo que necesitan list, búsqueda y juegos)
assets/js/dict.<idioma>.det.<kkk>.js fragmentos de DETALLE GENERADOS (ejemplos, alt, enlaces de traducción)
assets/js/dictionary-data.js    manifiesto de ejecución GENERADO con el ?v= de cada dict.*
assets/js/dictionary-loader.js  cargador: SinonimiaDictionary.loadIndex / loadDetail
scripts/build/build-dictionary-data.js  regenera assets/js/dict.* y assets/js/dictionary-data.js
assets/js/app.js           router, renderizado y estado de la aplicación
assets/js/prepaint.js        idioma antes del primer pintado (estándar de la suite)
img/<id>.png        pictogramas servidos localmente
scripts/checks/check.js  validación local y de CI
```

El orden de carga de los archivos de datos debe preceder a `assets/js/app.js`. No hay
runtime de servidor, endpoints ni secretos en el navegador. `OPENSYMBOLS_SECRET`
solo se usa desde el entorno de quien busca pictogramas durante la edición.

## 3. Despliegue y caché

### 3.1 Cloudflare Pages

El sitio se despliega en **Cloudflare Pages**, no en Workers:

- Pages publica el repositorio tal cual, sin compilación, bundler, Functions ni
  edge handlers.
- `_headers` define CSP, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy` y cabeceras `Cross-Origin-*`, además de la caché.
- `wrangler.toml` fija el proyecto `sinonimia` y publica `.`. El comando
  manual es `wrangler pages deploy . --project-name=sinonimia`; `wrangler
  deploy` no es el comando correcto para Pages.

### 3.2 Caché inmutable

`assets/js/dict.*`, `assets/js/data.*`, `css/*` e `img/*` tienen una caché de un año e
`immutable`. El manifiesto `assets/js/dictionary-data.js` contiene cada fichero
generado y su query `?v=` calculada a partir de los primeros diez caracteres
de SHA-256. Antes del primer pintado `assets/js/app.js` solo descarga el índice
ligero del idioma active; las frases de example de una palabra llegan en un
fragmento pequeño de detail al abrirla o jugarla, y `404.html` no carga
ningún diccionario. Si un shard del índice se acercara al límite por fichero
del proveedor, se baja `INDEX_ROWS_PER_SHARD` en
`scripts/build/build-dictionary-data.js`; no se vuelve a concentrar todo en un
único archivo.

### 3.3 Service worker (`sw.js`)

Sinonimia envía un service worker propio en la raíz del proyecto (es la
excepción reciente dentro del suite; apptonomia no envía uno, memofun y
sinonimia sí). El SW sigue la estrategia **network-first con caché de respaldo**
para el shell: el `fetch` genérico pide a la red y solo sirve desde la caché
cuando la red no responde. Los datos del diccionario y los pictogramas siguen en
caché primero porque sus URLs llevan hash y son inmutables.

**Regla de bump de `VERSION`** (`sw.js` declara `var VERSION =
"sinonimia-vN";`): bumpear `VERSION` en cada commit que toque cualquier archivo
de `FILES` o que añada un archivo nuevo que deba quedar en caché. El handler
`install` del SW compara `VERSION` con el name de la caché activa y solo
re-fetch + activa cuando difieren; un bump que no aterriza es silencioso y
las personas usuarias finales siguen viendo los archivos antiguos hasta que el
SW se desinstala.

**Contenido del diccionario y uso sin conexión.** El SW mantiene dos cachés:
el *shell* (`FILES`, atado a `VERSION`) y `sinonimia-data`, con los ficheros
generados `assets/js/dict.*` guardados por su URL con hash. Esa segunda caché **no
se borra al subir `VERSION`**: una release que no cambia el diccionario no
vuelve a descargar nada, y un lote de contenido solo descarga los ficheros
cuyo hash cambió. El SW conoce la list por `assets/js/dictionary-data.js`
(`importScripts`), que sí está en `FILES`: si cambia, se bumpea `VERSION`.
Unos segundos después del primer pintado (y nunca si el navegador pide
ahorrar datos o la conexión es 2G) la página envía
`{type: 'warm-dictionary'}` y el SW descarga, de cuatro en cuatro, todos los
fragmentos de los dos idiomas (primero el active y los índices), informa del
progreso en el footer (`#offline-status`) y al terminar elimina los ficheros de
versiones antiguas. Los pictogramas (`img/<id>.png`, unos 40 MB en total, ids
listados en `assets/js/dictionary-data.js`) tienen su propia caché `sinonimia-img`,
que tampoco borra un bump de `VERSION`. Se guardan al verse, y el conjunto
completo solo se descarga **si la persona acepta** el ofrecimiento del footer
(`#offline-images`, que indica el tamaño). La elección se recuerda en
`localStorage` (`sinonimia-offline-images`) y las visitas siguientes solo
completan lo que falte; con ahorro de datos no se ofrece. Sin
conexión, lo que aún no está guardado muestra el mensaje `offlineMissing`.
`node scripts/browser/smoke-offline.js` prueba el flujo completo en un navegador real.

**Verificación local antes de pushear.** `scripts/checks/check-version-bump.js`
falla el commit/push si un archivo listado en `FILES` cambió sin que
`VERSION` también se haya bumpeado en el mismo diff — corre
`node scripts/checks/check-version-bump.js` antes de cada push que toque
alguno de esos archivos.

Ver [`CI-CD.md`](../../CI-CD.md) §"Cache contract" para el
contrato de despliegue completo, y [`CLAUDE.md`](../../CLAUDE.md) §B.1
(ya no) — esta sección del `tecnico.md` es la fuente canónica.
## Tipografía

La interfaz usa dos tipografías autoalojadas en `assets/fonts/`:

- **Atkinson Hyperlegible** (pesos 400 y 700) — para zonas de alto contraste
  y etiquetas cortas, elegida por la desambiguación de letras que ayuda a
  personas con baja visión.
- **Nunito** (variable, rango de peso 400–900) — para cuerpo de texto y
  flujos de lectura, por el tono humanista cálido que mantiene los textos
  largos en un registro cercano.

Ambas fuentes tienen licencia SIL OFL 1.1 y se distribuyen como `.woff2` en
`assets/fonts/`. La CSS las expone a través de la variable `--font-text`, definida
en `:root` con la stack
`'Atkinson Hyperlegible', 'Nunito', "Segoe UI", Verdana, Arial, sans-serif`
y aplicada en `body` (y en la vista `about/privacidad.html`) con
`font-family: var(--font-text)`. Los bloques `@font-face` usan `font-display:
swap` para que el primer pintado no se bloquee por la carga de la fuente.

Esto coincide con el resto de la suite (Apptonomia, Calculia, Memofun,
Okeymoney, Teclatlon, Routime): cada PWA de Miralante envía las mismas dos
tipografías, autoalojadas, nunca desde una CDN.

## 4. Navegadores y accesibilidad técnica

El objetivo son Chrome, Edge y Firefox evergreen, además de Safari en macOS e
iOS/iPadOS. Safari es parte de la definición de funcionamiento, especialmente
por el uso previsto en iPad.

- No hay transpilación, polyfills ni bundler. Se usan características con
  soporte amplio: `const`/`let`, arrow functions, template literals,
  destructuring, spread, `includes`, `find`, `filter`, `map`, `Object.entries`,
  `localStorage`, `URLSearchParams` y APIs DOM.
- Antes de usar APIs más nuevas, comprobar la versión de iOS Safari que aún
  recibe actualizaciones en el entorno objetivo.
- No hay autoprefijado CSS. Añadir manualmente propiedades `-webkit-*` cuando
  una característica lo necesite.
- No hacer detección de navegador ni ramas específicas para Safari. Buscar un
  equivalente multiplataforma o documentar una limitación.
- Los controles de accesibilidad y los juegos deben funcionar con tacto,
  teclado en pantalla y teclado Bluetooth. Los atajos que intercepten
  `keydown` deben contemplar las reasignaciones de iPadOS, como `Meta` por
  `Ctrl` y `Alt+Left` por Atrás.

El tamaño de letra, el tema y el alto contraste no se implementan en la app: los
pinta el cajón de ajustes compartido (`assets/js/locale-picker.js`, el ⚙️ de la header,
igual que en las otras 7 de la suite), que escribe `data-a11y-text`,
`data-theme` y el `font-size` de `<html>` y lo guarda todo en
`sinonimia:locale:accessibility`. El alto contraste es un tercer tema
(`data-theme="contrast"`), no una clase propia: la app no debe añadir botones de
tamaño ni de contraste junto al engranaje, porque dos caminos al mismo ajuste
terminan dando dos temas distintos. Las regiones dinámicas (`#results-info`, el
notice de frase guardada y el feedback de game) usan `aria-live="polite"`. Al
navegar, el foco pasa al encabezado de la vista nueva.

La validación no ejecuta pruebas de navegador porque el repositorio no incluye
Chrome/WebDriver ni una dependencia de automatización.

## 5. Forma de una entrada

Cada elemento de `DICCIONARIOS.<idioma>` tiene esta forma:

```js
{
  id: "identificador-unico",
  word: "palabra difícil",
  image: { id: "arasaac-id", alt: "texto alternativo" },
  definition: "Explicación breve y clara.",
  synonyms: ["palabra sencilla"],
  searchAliases: ["forma derivada redundante"], // opcional; solo búsqueda
  hiddenAliases: ["sinónimo revisado"], // lo crea el generador; no se escribe a mano
  example: { word: "forma usada", text: "Frase real." },
  exampleSynonym: { word: "forma sencilla", text: "Frase equivalente." },
  situacion: "tramites",
  translation: { en: "id-equivalente" } // opcional
}
```

Reglas del esquema:

- Solo `id` debe ser único. `word` puede repetirse para representar un
  homónimo; el índice mantiene un array de entradas con el mismo name.
- `image.id` apunta a `img/<id>.png` y `image.alt` es obligatorio.
- `searchAliases` es opcional. Sus formas llevan a esta ficha, pero no se
  presentan como sinónimos ni se usan como respuestas en los juegos.
- `hiddenAliases` lo calcula `apply-hidden-aliases.js` al generar el diccionario.
  Reúne los sinónimos de `synonym-additions-<idioma>.json` que la versión de
  lectura fácil (`data.<idioma>.manual-examples.js`) deja fuera de `synonyms`.
  El buscador encuentra la ficha por ellos, pero la ficha no los muestra. Las
  palabras con ficha propia no se incluyen.
- `situacion` es una de estas once claves compartidas: `tramites`, `salud`,
  `vida-diaria`, `finanzas`, `vivienda`, `trabajo`, `legal`, `tecnologia`,
  `seguridad`, `educacion`, `conocimiento`.
- `example.word` y `exampleSynonym.word` deben ser exactamente la
  forma que aparece en su propio `text`, aunque sea una forma conjugada o
  concordada y no la header.
- `translation` es opcional (el campo se llamaba `traduccion` antes del
  cambio del 2026-09-17 — las herramientas de lote de
  `scripts/ingest/pipeline/` siguen usando `traduccion` como clave de
  autoría en los ficheros de lote y la traducen a `translation` al
  insertar, así que los lotes escritos a mano mantienen la clave en
  español). Sus claves son códigos de idioma y sus valores
  son un `id` string o un array de ids del idioma destino. Es el enlace
  autoritativo entre conceptos cuando existe; si falta, la aplicación puede
  usar el pictograma compartido como fallback.

Al editar contenido, si existe una voz equivalente en el otro idioma, ambas
entradas deben incluir los ids equivalentes en `translation`. Mantén el enlace
recíproco cuando se añade una relación nueva; usa un array en el registro que
enlace con varias entradas.

La deduplicación por sinónimos se aplica al construir y cargar el diccionario:
`scripts/ingest/pipeline/decisions/synonym-merges-<idioma>.json` conserva las
fusiones editoriales aprobadas. El proceso incorpora el motto eliminado y sus
sinónimos a `synonyms[]` de la ficha canónica y omite la ficha duplicada del
índice generado. La interfaz conserva el alias buscado como título y enlaza
con el mismo `id`. Las coincidencias de `audit-synonym-duplicates.js` son
candidatas: se confirma que expresan la misma acepción antes de añadir una
fusión. Las relaciones de sinónimos incorrectas y otras correcciones editoriales
se guardan en `synonym-corrections-<idioma>.json`.

Las formas derivadas que se omiten por redundantes usan otro flujo:
`search-alias-merges-<idioma>.json` guarda el id canónico y los ids retirados,
junto con todas las formas aprobadas para búsqueda. El constructor mueve esas
formas a `searchAliases[]`, las incluye en el índice de búsqueda y las muestra
separadas de los sinónimos en la ficha. No se usan en los juegos como respuestas
equivalentes. `audit-lexical-families.js` propone grupos por sufijo para revisión;
no modifica datos ni toma decisiones. Toda forma del registro fuente que vaya a
desaparecer (motto, alias de búsqueda y sinónimos) debe figurar explícitamente en
`forms`, evitando perder rutas de búsqueda al fusionar.

Cuando una búsqueda coincide exactamente con un alias único, la card-item y el
detail muestran la forma buscada como título y señalan el motto de la ficha
canónica. El enlace conserva el `id` canónico. Si el alias es ambiguo, se muestra
el motto de cada ficha para que la persona pueda distinguir los conceptos.

Ejecuta `node scripts/ingest/pipeline/audit-lexical-families.js es --out
<ruta.json>` (o `en`) para crear el informe revisable. Una decisión aprobada
tiene esta forma:

```json
{
  "canonical": "id-confirmar",
  "reason": "La forma derivada no aporta un concepto propio en este contexto.",
  "aliases": [{ "id": "id-confirmador", "forms": ["confirmador"] }]
}
```

El alias debe tener definición revisada y no puede colisionar con otro motto.
La list `forms` debe repetir todas las formas que desaparecerían de la ficha
retirada, incluidas las que hoy figuren como sinónimos.

Al buscar, las coincidencias exactas con el motto, un sinónimo o un alias de
búsqueda tienen prioridad
sobre las coincidencias parciales dentro de una definición u otra frase.

Ejemplo de traducción uno-a-uno y uno-a-varios:

```js
translation: { en: "pension-payment" }
translation: { en: ["pension-payment", "retirement-work"] }
```

El validador comprueba la forma, los idiomas y los ids de destino. Permite que
un id sea igual en dos idiomas si son entradas distintas en diccionarios
distintos.

## 6. Separación entre interfaz, datos y lógica

- `assets/js/i18n.js` contiene solo textos de interfaz. `translate(language, key,
  variables)` busca el idioma solicitado, recurre a español y después a la
  clave cruda, y sustituye marcadores `{name}`.
- Capas de datos del diccionario. La fuente sigue en
  `assets/js/data.<idioma>[.<shard>].js` (listada en `assets/js/dictionary-manifest.js`;
  la leen la ingesta y `scripts/content/content-status.js`), pero el navegador no la
  carga. `scripts/build/build-dictionary-data.js` genera por idioma un índice
  ligero (`assets/js/dict.<idioma>.idx.<n>.js`, filas `[id, palabra, definición,
  sinónimos, idPictograma, tema]`) y fragmentos de detail
  (`assets/js/dict.<idioma>.det.<kkk>.js`: alt, frases de example y enlaces de
  traducción ya resueltos, en el fragmento `fnv1a(id) % 128`).
  `assets/js/dictionary-loader.js` expone `SinonimiaDictionary.loadIndex(idioma)` y
  `loadDetail(idioma, entradas)`. **Tras cualquier cambio en un
  `assets/js/data.*.js` ejecuta `node scripts/build/build-dictionary-data.js` y sube
  `VERSION` en `sw.js`**; `scripts/checks/check.js` falla si lo generado está
  desactualizado. Añadir un idioma o dividir un diccionario solo cambia los
  datos y lo generado, no `assets/js/app.js` ni las páginas.
- `assets/js/app.js` es una IIFE que contiene router, renderizado, índices, juegos y
  estado. La lógica de búsqueda se encapsula en `assets/js/app-search.js` y recibe el
  estado y los índices mediante funciones. Ninguno de los dos módulos escribe
  textos de interfaz ni lee un idioma concreto: usan
  `activeDictionary = SinonimiaDictionary.entries(currentLanguage)` y `t(key)`.

## 7. Router y estado

Las rutas son hash-based y no usan History API:

```text
#/
#/word/<id>
#/game
#/game/word
#/game/frase
#/game/unir
```

`route()` valida primero el idioma y redirige al idioma inicial si falta o no
es válido. Después despacha la vista. Solo una de `#vista-lista`,
`#vista-detalle` y `#vista-juego` se muestra cada vez; cada renderizado vacía
su contenedor con `innerHTML = ""` y lo reconstruye.

Al cambiar `currentLanguage`, `buildIndexes()` reconstruye:

- `entryById`, para resolver rutas y entradas.
- `entryByName`, un mapa de name normalizado a arrays de entradas, para
  enlazar sinónimos ambiguos y elegir distractores.

El estado persistido se separa por idioma:

- descubrimientos: `sinonimia-aprendidas-<idioma>`;
- aciertos: `sinonimia-juego-aciertos-<idioma>`;
- frases propias: `sinonimia-mis-frases-<idioma>`.

## 8. Pictogramas

Las imágenes se sirven localmente y hoy proceden de
[ARASAAC](https://arasaac.org), Portal Aragonés de Comunicación Aumentativa
y Alternativa. La misma imagen conceptual puede reutilizarse en varias
entradas o idiomas mediante el mismo `imagen.id`.

ARASAAC usa licencia CC BY-NC-SA y requiere atribución. Los créditos viven en
`footerCreditsHtml` de `assets/js/i18n.js` y no se deben eliminar.

### 8.1 Búsqueda

Ejecutar:

```text
node scripts/content/search-pictogram.js "<término>" <idioma>
```

El script intenta primero OpenSymbols cuando existe `OPENSYMBOLS_SECRET` y
recurre automáticamente a la API pública de ARASAAC si no hay secreto, falla
la petición o no hay resultados. Solo list candidatos para revisión humana;
no descarga ni elige imágenes automáticamente. Nunca subir el secreto al
repositorio.

OpenSymbols agrega bancos con licencias distintas, como Sclera o Mulberry.
Si se incorpora una imagen de otro banco, hay que revisar autoría y licencia y
añadir sus créditos en `footerCreditsHtml` en el mismo cambio.

### 8.2 Sin pictograma adecuado

Antes de usar un respaldo, probar el término, sus sinónimos y sinónimos de la
definición. Para palabras abstractas sin pictograma adecuado se usa el
respaldo deliberado de `scripts/content/category-pictogram-defaults.js`:

| `situacion` | id | concepto |
|---|---:|---|
| `tramites` | 21802 | documento |
| `salud` | 2467 | médico |
| `vida-diaria` | 7024 | diccionario |
| `finanzas` | 4630 | dinero |
| `vivienda` | 2317 | casa |
| `trabajo` | 11457 | empleo |
| `legal` | 11291 | juez |
| `tecnologia` | 11459 | tecnología |
| `seguridad` | 12260 | protección |
| `educacion` | 8098 | educación |
| `conocimiento` | 2450 | libro |

No dejar una palabra abstracta con una imagen elegida por casualidad.

## 9. Gamificación en el código

La palabra del día, "sorpréndeme", el progreso, la frase propia y los juegos
se implementan en `assets/js/app.js` mediante `renderGameMenu`, `renderWordGame` y
`renderSentenceGame`. Todos leen `activeDictionary` y no tienen casos
especiales por idioma. Las reglas de producto que limitan cualquier game
nuevo están en [`SPEC.md`](SPEC.md).

Logros: el almacenamiento, la fecha de desbloqueo y la regla de que un logro nunca se quita vienen
del motor compartido `assets/js/achievements-engine.js` (`window.ApptonomiaAchievements`), copia idéntica de
`apptonomia/scripts/suite/achievements-engine.js`. `assets/js/achievements.js` conserva solo las seis reglas
de Sinonimia, el progreso que leen (`check`) y la rejilla de insignias. `assets/js/app.js` llama a
`checkAchievements` en cada evento de progreso, y `registerGameAnswer` pasa la racha de aciertos en
cada respuesta de juego. Casi todos se deducen del progreso ya guardado, así que cuentan también el
progreso anterior. La clave `sinonimia-logros` mantiene la forma `{ id: marca de tiempo }` que tenía
antes de la migración. La rejilla se muestra en `about/` ("Sobre la app"), enlazada en el footer
justo antes de "Configuración", y "Borrar mis datos" borra los logros con el resto del prefijo
`sinonimia-`.

La rejilla en `about/` la permite la política de la suite (`apptonomia/doc/es/spec.md` §2.6, punto 5,
tras la enmienda: una lista de solo lectura en la página Sobre la app). Desviación conocida: un logro
nuevo no se anuncia al conseguirlo, como pide esa política.

## 10. Validación

Ejecutar `node scripts/checks/check.js` en local y en CI
(`.github/workflows/validate.yml`). El script comprueba:

1. Sintaxis de todos los JavaScript.
2. Balance de llaves de `assets/css/styles.css`.
3. IDs únicos, categorías válidas, pictogramas existentes y campos
   `example` / `ejemploSinonimo` coherentes.
4. Forma y referencias de `traduccion`.
5. Paridad de claves de `I18N` usadas por `assets/js/app.js` y `data-i18n*` de
   `index.html`.
6. Existencia de todos los ids DOM buscados por `assets/js/app.js`.
7. Manifiesto de shards completo y hashes `?v=` correctos para cada fichero.
8. Ausencia de menciones prohibidas en `index.html`, `assets/js/i18n.js` y
   `about/privacidad.html`.

### Crecer el contenido (`scripts/content/content-status.js`)

Es un segundo script sin dependencias, separado de la validación: informa del número
de palabras por categoría (`situacion`) y por idioma, marca las categorías por debajo
del umbral de 8 palabras y, con `--detail` (acotable con `--categoria <tema>` y
`--lang <es|en>`), lista cada palabra existente con sus sinónimos, definición y
ejemplo. Así una entrada nueva no duplica un concepto ni repite un escenario
ilustrativo ya usado, sin abrir los ficheros `assets/js/data.<lang>.js` de más de un
megabyte. Es la parte de contabilidad del crecimiento del contenido: a propósito no
redacta definiciones, porque eso exige el criterio editorial descrito en el proceso de
ampliación de contenido de `doc/es/SPEC.md`, que es lo que alimenta la salida de este
script. Lee el script antes de cambiar el formato de los datos.

## 11. `about/` y rutas no enlazadas

`about/index.html` es la presentación externa del proyecto para organismos,
entidades financiadoras, periodistas y colaboradores. Explica origen,
principios, tecnología, cifras por área AIVD y formas de ayudar. Incluye el
contexto interno que el diccionario principal no debe mencionar.

`about/privacidad.html` es la página visible de privacidad. Ambas páginas usan
bloques paralelos `data-lang-block` y `about/about.js`; al añadir un idioma hay
que ampliar la whitelist, añadir cada bloque traducido y mantener los enlaces
de idioma.

Ningún enlace público apunta actualmente a `about/index.html`: se llega por
URL directa y lleva `noindex, nofollow`. La falta de enlace no convierte su
contenido en una excusa para omitir la traducción o dejarlo desactualizado.

Sinonimia no tiene service worker propio. `_headers` fija `worker-src 'none'`
y el bloque defensivo de `index.html` desregistra cualquier service worker
ajeno que haya quedado asociado al origen. Si algún día se añade soporte
offline real, hay que retirar ese kill-switch y relajar CSP en el mismo
cambio.

## 12. Patrón de la suite — cómo se construye cada app de Miralante

> 🌐 **Other language:** [English](../en/technical.md)

Esta sección es la **guía canónica y transversal** de cómo se
construye y mantiene cada app de la [suite Miralante](https://apptonomia.uk).
Es la fuente de verdad que prevalece sobre el `technical.md`
(tecnico.md) de cualquier repo cuando entran en conflicto,
porque el objetivo es mantener las siete apps hermanas
(Apptonomia, Calculia, Memofun, Okeymoney, Sinonimia, Teclatlon,
Routime) consistentes: misma forma, mismas convenciones,
mismo deploy, mismo i18n, mismo comportamiento offline.

Un cambio en esta sección es un **cambio transversal a la
suite** y debe aplicarse a todos los repos. Un cambio en
otras secciones de este archivo es específico del proyecto y
se queda ahí.

> **Fuente de verdad de las reglas de producto** en este
> repo: [`SPEC.md`](SPEC.md).
> **Fuente de verdad del i18n**: [`i18n.md`](i18n.md).
> Esta sección **no** redefine esas; codifica el patrón que
> todas comparten.

### 12.0 El patrón en un párrafo

Cada app de la suite Miralante es una **PWA estática, sin
dependencias y offline-first**, construida a partir del mismo
esqueleto mínimo:

1. Un conjunto pequeño de **páginas HTML standalone** en la
   raíz del repo (una sola actividad) o bajo `tools/<slug>/`
   (hubs multi-actividad).
2. Cada página es una **URL real y navegable** — **no hay
   routing SPA**, ni cambio de vista en la misma página, ni
   `pushState`. Cada página se recarga al entrar; la
   navegación entre páginas es un clic normal en un `<a>`.
3. Las páginas informativas (`about/`, `legal/`)
   comparten la misma forma: `index.html` + `styles.css` + par
   `strings.<locale>.js`, y se enlazan entre sí desde el footer. Los ajustes
   y el borrado de datos están en el cajón del engranaje de la header;
   no hay una página `config/`.
4. Un **service worker** (`sw.js`, network-first) cachea el
   shell (list `FILES`, `VERSION` bumped) para que la app
   funcione offline.
5. **Sin paso de build**, sin `package.json`, sin frameworks,
   sin bundlers, sin CDNs de JS. La raíz del repo es el
   output de deploy.

### 12.1 La forma de las páginas standalone

Este es el patrón que siguen todas las rutas ocultas y todas
las rutas públicas. La forma es idéntica en la suite; solo
cambian los contenidos.

#### 12.1.1 El esqueleto de cinco carpetas

Cada app expone las mismas cinco carpetas:

```
<app>/
  index.html              # Entrada pública (la actividad)
  app.js                  # Lógica
  data.js                 # Layouts sin locale + contenido por locale
  strings.es.js           # Textos UI en español (fuente de verdad)
  strings.en.js           # Textos UI en inglés
  styles.css              # Estilos específicos de la app
  assets/
    css/{tokens,base,components}.css
    fonts/                # Atkinson Hyperlegible + Nunito autohospedados
    img/                  # Icono de la app + imágenes decorativas
    assets/js/{utils,i18n,tts,storage,feedback}.js
  about/                  # Ruta oculta: presentación
    index.html
    styles.css
    strings.es.js
    strings.en.js
    index.html
    styles.css
    strings.es.js
    strings.en.js
  legal/                  # Página de protección de datos (enlazada desde el footer)
    index.html
    styles.css
    strings.es.js
    strings.en.js
  manifest.json
  sw.js
  _headers
  404.html
  robots.txt
  sitemap.xml
```

Las apps de una sola actividad (Teclatlon, Okeymoney) ponen el
`index.html` en la raíz del repo. Las apps multi-actividad
(Apptonomia, Calculia) ponen `tools/<slug>/index.html` por
actividad y un landing `site/index.html`; las cuatro carpetas
ocultas viven en la raíz del repo.

#### 12.1.2 La concha HTML de una página standalone

Cada página standalone abre con el mismo boilerplate. Abajo,
la **plantilla**; las desviaciones se indican donde apliquen.

```html
<!DOCTYPE html>
<html lang="es" data-i18n-title="pageTitle">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sinonimia — Sobre este proyecto</title>
  <!-- Hidden route: not linked from the main menu and should not be
       indexed. Aimed at anyone who wants to know what Teclatlon is:
       families, professionals, journalists, funders, contributors. -->
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="…">
  <meta name="theme-color" content="#FAF7F2">
  <link rel="stylesheet" href="../assets/css/tokens.css">
  <link rel="stylesheet" href="../assets/css/base.css">
  <link rel="stylesheet" href="../assets/css/components.css">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="../assets/css/locale-picker.css?v=sinonimia-v4aa">
</head>
<body>
  <div class="container {legal|about}">
    <header class="header-{legal|about}">
      <!-- El idioma vive dentro del cajon del engranaje, como primera fila: el componente compartido lo mueve alli. En la header solo queda el engranaje. No hay ningun boton de idioma en el HTML. -->
      <div class="suite-controls">
        <div id="locale-picker"></div>
      </div>
      <img src="../assets/img/icono.svg" alt="" width="80" height="80"
           class="logo-{legal|about}">
      <h1>…</h1>
      <p class="motto" data-i18n="tagline">…</p>
      <p class="lead" data-i18n="lead">…</p>
      <nav class="index">…opcional, solo en páginas largas…</nav>
    </header>

    <main class="stack">
      <section class="card">…</section>
    </main>

    <footer class="footer-{legal|about}">
      <a class="btn btn-secondary" href="../"
         data-i18n="footerActivities">Ir a la aplicación</a>
      <a class="btn btn-secondary" href="../legal/"
         data-i18n="footerDataProtection">Protección de datos</a>
      <a class="btn btn-secondary" href="../about/"
         data-i18n="footerAbout">Sobre este proyecto</a>
    </footer>
  </div>

  <script src="../assets/js/utils.js"></script>
  <script src="../assets/js/i18n.js"></script>
  <script src="strings.es.js"></script>
  <script src="strings.en.js"></script>
  <!-- El desplegable necesita su configuracion ANTES que el
       componente. Los dos van diferidos, y los diferidos se ejecutan
       en orden de documento, con listarlos en ese orden basta. El ?v=
       no es opcional: los .js y .css se sirven immutable un ano, sin el
       la pagina sirve la version vieja desde la cache. -->
  <script src="../assets/js/locale-picker-config.js?v=sinonimia-v4aa"></script>
  <script src="../assets/js/locale-picker.js?v=sinonimia-v4aa" defer></script>
  <script>
    /* Register the SW from this entry point so it is active for any
       later navigation, matching what the main index.html and the
       other standalone pages already do. */
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('../sw.js').catch(function () {});
    }
  </script>
</body>
</html>
```

**Notas:**

- `data-i18n-title="pageTitle"` en `<html>` permite que
  `assets/js/i18n.js` rellene `document.title` durante
  `init()`. El `<title>` hardcoded es el fallback que la
  pestaña del navegador mostraría antes de que i18n.js se
  ejecute (y el fallback de la cache del SW).
- La clase propia de la página en el wrapper
  `<div class="container …">` es bajo la que `styles.css` de
  la página scopea sus reglas (`legal-page`, `about-page`,
  `team-page`). Sin prefijos ancestro `.sp-*` (eran residuo
  de la fusión SPA, retirado en 2026-09; ver `git log`).
- El footer de `about/` y `legal/` enlaza las páginas informativas.
  Los ajustes y el borrado de datos están en el cajón del engranaje.
  La raíz de la app
  (`index.html`) **no** renderiza este footer (tiene su propio
  footer con el botón de reset y el enlace a protección de datos
  — ver §2 arriba).

#### 12.1.3 El par de strings

Cada carpeta standalone trae su propio par `strings.es.js` /
`strings.en.js`. Siguen el patrón **clave plana,
IIFE-register**; `scripts/checks/check.js` extrae el diccionario vía
`vm.createContext` con un stub `App.i18n.register` y verifica
la paridad de claves entre locales.

```javascript
/* legal/strings.es.js — texto de la página (ES). */
(function () {
  'use strict';
  App.i18n.register({
    pageTitle: 'Protección de datos',
    pageDescription: 'Teclatlon: qué datos guarda, dónde y por qué. …',
    routeNotice: 'Esta página no se enlaza desde la aplicación. …',
    tagline: 'Sin registro. Sin cookies. Sin analítica.',
    lead: 'Teclatlon no pide tus datos personales. …',
    navResponsible: 'Quién trata tus datos',
    navData: 'Qué guardamos',
    /* …más claves… */
    footerActivities: 'Ir a la aplicación',
    footerAbout: 'Sobre este proyecto',
    footerSettings: 'Ajustes'
  }, 'es');
})();
```

Las claves son planas (sin namespacing tipo
`legal.pageTitle`); la página **es** el namespace, porque el
archivo vive en su propia carpeta. Las claves comunes
(`core.back`, `core.listen`, `core.dataProtection`) ya vienen
en `assets/js/i18n.js` y no se redefinen aquí.

#### 12.1.4 La hoja de estilos standalone

Cada carpeta standalone trae su propio `styles.css`. Es **el
antiguo `assets/css/subpages.css` dividido por página**, con
los prefijos ancestro `.sp-legal` / `.sp-about` eliminados
(eran residuo de la fusión SPA). La clase wrapper de la
página (`<div class="legal-page">`, `<div class="about-page">`,
etc.) es la que usa el CSS para scope:

```css
.legal-page { max-width: 880px; }
.legal-page .header-legal { … }
.legal-page .index a { … }
.legal-page section { … }
```

**No** introduzcas nombres de clase por página que colisionen
con los componentes compartidos (`base.css` ya define
`.header`, `.motto`, `.index`, `.btn`, `.card`, `.stack`, …).
Cuando la página standalone necesite un aspecto distinto,
scopea la regla bajo la clase de la página — nunca bajo un
`.header` o `.index` genérico.

### 12.2 El núcleo compartido

Cada app de la suite trae los mismos seis ficheros bajo
`assets/js/`, en el mismo orden de carga, con la misma forma
exportada. Adelgazar está permitido; **añadir** funcionalidad
de vuelta está prohibido a menos que sirva a una necesidad
concreta (las notas de adelgazamiento en §2.1 arriba son la
justificación canónica).

| Módulo | Superficie | Requerido por |
|---|---|---|
| `utils.js` | `App.utils.shuffle / $ / $$ / reducedMotion / wakeLock` | cada página |
| `i18n.js` | `App.i18n.{locale, setLocale, lang, register, t, pick, apply, SUPPORTED, DEFAULT_LOCALE, LABEL, FLAG}` | cada página |
| `tts.js` | `App.tts.speak` | solo páginas que leen en voz alta (la mayoría) |
| `storage.js` | `App.storage.{get, set, remove}` | páginas que leen o escriben `localStorage`, incluido el cajón de ajustes de la header |
| `feedback.js` | `App.feedback.{success, encourage, celebrate}` | solo el `app.js` de la actividad |

El orden de carga es `utils.js → i18n.js → tts.js → storage.js →
feedback.js → strings.<locale>.js → data.js → app.js`. `i18n.js`
debe cargar **antes** que `tts.js` y `feedback.js`, que leen
el idioma active.

Tanto `strings.es.js` como `strings.en.js` cargan siempre (no
están gateados por `locale`); `App.i18n.locale()` decide cuál
está active. El locale se elige primero de
`localStorage['teclatlon:locale']`, luego de `navigator.language`
(fallback `'es'`).

### 12.3 El contrato de la PWA

El service worker es **network-first, cache-fallback**,
declarado en `sw.js` y commiteado junto a `manifest.json`. El
contrato:

```javascript
var VERSION = 'teclatlon-vN';
var FILES = [
  './index.html',
  './404.html',
  './manifest.json',
  './app.js',
  './data.js',
  './strings.es.js',
  './strings.en.js',
  './styles.css',
  /* una entrada por fichero del shell, incluyendo cada
     index.html / styles.css / par strings.<locale>.js de las
     páginas standalone */
  './legal/index.html',
  './legal/styles.css',
  './legal/strings.es.js',
  './legal/strings.en.js',
  /* …about/ igual… */
  './assets/css/tokens.css',
  './assets/css/base.css',
  './assets/css/components.css',
  './assets/fonts/…woff2',
  './assets/js/utils.js',
  './assets/js/i18n.js',
  './assets/js/tts.js',
  './assets/js/storage.js',
  './assets/js/feedback.js',
  './assets/img/icono.svg'
];
```

Dos reglas gobiernan cambios en `FILES`:

1. **Fichero nuevo → añadirlo a `FILES`.** El handler
   `install` mete cada fichero individualmente (nunca
   `cache.addAll`, que aborta en el primer fallo y rompe la
   cache para todos).
2. **Cualquier cambio en un fichero cacheado → bumpear
   `VERSION`** (`'teclatlon-vN'` → `'teclatlon-vN+1'`). Sin el
   bump, un usuario offline queda atascado en la versión
   vieja para siempre, porque el handler `activate` solo
   purga caches con un name distinto.

`scripts/checks/check-version-bump.js` aplica (2): hace
`git show HEAD:sw.js` para ver qué `VERSION` había en el
último commit, lo compara contra el `VERSION` actual, y
verifica que `FILES` y el diff contra HEAD coincidan. Si no
coinciden, el script falla y el job `cache-bump` de CI
también falla.

Cada página standalone también ejecuta
`navigator.serviceWorker.register('../sw.js')` desde su
script inline, así una visita directa a `/legal/`,
`/about/` prima el SW para la raíz de la SPA del
mismo modo que hace `index.html`.

### 12.4 Invariantes de i18n

Estas son no negociables en toda la suite. Un cambio de
locale está incompleto hasta que **todos** los ficheros de
esta list estén actualizados:

1. `assets/js/i18n.js#SUPPORTED` y `#DEFAULT_LOCALE`.
2. `assets/js/i18n.js#BCP47` (para selección de voz en
   `speechSynthesis`).
3. El detector pre-paint en `index.html` (el `<script>`
   inline que elige el locale antes del primer paint — ver
   §2.5 arriba).
4. `strings.<locale>.js` y cada par `strings.<locale>.js`
   por carpeta (`legal/`, `about/`).
5. `data.js`: cada array dividido por locale
   (`DATA.lessons.<locale>`, `DATA.words.<locale>`,
   `DATA.templates.<locale>`, `DATA.numpadSteps.<locale>`).
6. `sw.js`: añadir los nuevos `strings.<locale>.js` a
   `FILES` y bumpear `VERSION`.
7. `scripts/checks/check.js`: la verificación de paridad funciona
   en N locales sin cambios de código (los coge todos vía
   `fs.readdirSync`); confirmar que el script sigue pasando
   tras añadir el locale.

La receta paso a paso completa (con código de example) está
en [`i18n.md`](i18n.md).

### 12.5 Lo que está **prohibido** (en toda la suite)

Estos son antipatrones observados en algún momento y
retirados explícitamente; el historial de commits es la fuente
de verdad de cada retirada. La regla es: "si te ves tentado
de usar uno de estos, para y vuelve a leer esta sección".

- **Sin SPA / sin `pushState` / sin secciones `view-*`.**
  Cada página es su propia URL. No fusionar `legal/`,
  `about/` dentro de `index.html` como secciones
  ocultas, ni siquiera con un redirect shim. Se intentó en
  2026-09 (`spa: merge`) y se revirtió en la misma release;
  ver `git log` para las lecciones aprendidas. La
  navegación entre páginas debe ser siempre un clic real en
  un `<a>`, y cada ruta oculta debe estar a un clic de
  cualquier otra vía el footer compartido.
- **Sin `App.goLegal` / `App.goAbout` / `view-legal` /
  `view-about` / `sp-legal` / `sp-about` / `sp-idioma` /
  `subpages.css`.** Todos pertenecen al modelo de fusión
  SPA retirado.
- **Sin `_redirects` SPA catch-all.** Cloudflare lo
  rechaza como loop; documentado en `CI-CD.md` y en
  la receta de deploy.
- **Sin flash de `data-app-blocked="mobile"`.** El script
  pre-paint es un único `<script>` inline en `<head>`; no
  lo dividas en un `.js` aparte (CSP `script-src 'self'`
  lo permitiría, pero la garantía de timing síncrono solo
  se cumple con scripts inline en la cabeza).
- **Sin `package.json`, sin `node_modules`.** El repo es
  el output de build. Un package manifest forzaría a
  Cloudflare a ejecutar `npm install` en cada build,
  sobrepasando el límite de 25 MiB de assets.
- **Sin CDNs de JS.** Todas las fuentes, iconos y JS
  vienen en `assets/`.
- **Sin imports de ES modules** (`<script type="module">`).
  La app debe funcionar desde `file://` para uso offline;
  los ES modules rompen eso.
- **Sin base de datos en tiempo real, sin login, sin
  cookies, sin analítica.** La persistencia es solo
  `localStorage`.
- **Sin teclado en pantalla táctil** en apps que apuntan
  al teclado físico del ordenador (Teclatlon, importes
  tipeados de Okeymoney, palabras tipeadas de Sinonimia).
  El teclado en pantalla es solo decorativo.

### 12.6 Checklist de validación

Ejecutar esto en cada PR que toque cualquiera de los
ficheros de superficie (`*.html`, `*.js`, `*.css`, `sw.js`,
`manifest.json`, `data.js`):

```bash
node scripts/checks/check.js           # debe reportar OK (N checks, sin fallos)
node scripts/checks/check-version-bump.js   # debe pasar
```

Después abrir las páginas afectadas en un navegador en
`http://localhost:<puerto>/<ruta>` y recorrer el smoke
manual:

- `index.html` arranca en la pantalla de name o en el menú
  según el estado guardado; el roundtrip de `localStorage`
  funciona; el botón "🗑️ Borrar mi progreso" resetea tanto
  los datos como la UI.
- `/legal/` carga con el h1, motto y footer localizados; el
  selector de idioma cambia `lang`, `document.title` y cada
  texto `data-i18n` sin parpadeo de valores antiguos.
- `/about/` igual; el footer de las páginas informativas enlaza
  `/about/` y `/legal/` sin recargas antes de que el SW se prime.
- El cajón del engranaje abre y funciona su control de borrado de datos.
- Refrescar una vez tras la primera carga y verificar que
  `navigator.serviceWorker.controller` no es null.

Si algo falla, el cambio no encaja con el patrón de la suite
y debe revisarse antes de aterrizarlo.

### 12.7 Diferencias entre repos (lo que esta sección **no** cubre)

Cada app es una variante de una sola actividad del patrón de
arriba. Las diferencias por app — qué se comparte con la
suite, qué se adelgaza, y qué es intencionalmente distinto —
se documentan en el `tecnico.md` § "Other apps of the suite:
real differences" (la "diferencia específica del proyecto")
de cada repo. Usa esa sección para decidir si una
desviación en un repo es intencional antes de copiarla a
otro.

Esta sección canónica vive en el `tecnico.md` /
`technical.md` de **todos los repos** de la suite, mantenida
en sincronía. Si la cambias en un repo, espejéala en los
demás en el mismo PR.

### 12.8 Ver también

- §2 arriba — Recetas y contratos específicos de Teclatlon
  que se construyen sobre este patrón.
- [`i18n.md`](i18n.md) — Cómo añadir un idioma manteniendo
  las invariantes de i18n intactas.
- [`CI-CD.md`](../../CI-CD.md) — Contratos de
  deploy y SW/headers a nivel de Cloudflare Workers.
- [`SPEC.md`](SPEC.md) §"Mandatory rule" — Las invariantes
  de accesibilidad y "ninguna mención clínica" que cada
  página debe respetar.

---

# Sinonimia - Arquitectura técnica

> Esta es la referencia para desarrollar y mantener el código de Sinonimia.
> Para saber qué es el producto, para quién es y qué reglas debe cumplir el
> contenido, consulta [`producto.md`](producto.md). Para añadir idiomas, consulta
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

### 3.1 Alojamiento

Está en [`CI-CD.md`](../../CI-CD.md): cómo se publica, las cabeceras y la caché.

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

Ver [`CI-CD.md`](../../CI-CD.md) §"Cache and service worker" para el
contrato de despliegue completo, y [`CLAUDE.md`](../../CLAUDE.md) §B.1
(ya no) — esta sección del `tecnico.md` es la fuente canónica.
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
nuevo están en [`producto.md`](producto.md).

Logros: el almacenamiento, la fecha de desbloqueo y la regla de que un logro nunca se quita vienen
del motor compartido `assets/js/achievements-engine.js` (`window.ApptonomiaAchievements`), copia idéntica de
`apptonomia/scripts/suite/achievements-engine.js`. `assets/js/achievements.js` conserva solo las seis reglas
de Sinonimia, el progreso que leen (`check`) y el texto del aviso. `assets/js/app.js` llama a
`checkAchievements` en cada evento de progreso, y `registerGameAnswer` pasa la racha de aciertos en
cada respuesta de juego. Casi todos se deducen del progreso ya guardado, así que cuentan también el
progreso anterior. La clave `sinonimia-logros` mantiene la forma `{ id: marca de tiempo }` que tenía
antes de la migración. "Borrar mis datos" borra los logros con el resto del prefijo `sinonimia-`.

Cada logro se anuncia una vez, al conseguirlo, según la política de la suite
([`spec.md`](spec.md) §2.6), y ninguna página los enumera:

- `placeAchievementNotice` coloca el aviso vacío (`#achievement-notice`, `role="status"`) en la vista:
  debajo del título de la palabra o debajo del resultado del juego. `announceAchievements` escribe
  el texto (`achievementNew`) un momento después, para que el lector de pantalla lo lea.
- El logro que llega con una estrella de frase sale en la pantalla de celebración, porque esa
  pantalla tapa la palabra.
- El reconocimiento del progreso anterior, al arrancar o al cambiar de idioma, no se anuncia.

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

Las comprobaciones del diccionario (las entradas, el hash de cada shard y los
ficheros generados) están en `scripts/checks/dictionary-check.js`. Tardan
minutos, así que un resultado correcto se anota en la carpeta `.git` y no se
repiten mientras los ficheros que leen, código incluido, sean los mismos. La CI
las ejecuta siempre, y también `node scripts/checks/check.js --all`. Un fichero
nuevo que lean estas comprobaciones se añade a `INPUTS` en ese script.

### Crecer el contenido (`scripts/content/content-status.js`)

Es un segundo script sin dependencias, separado de la validación: informa del número
de palabras por categoría (`situacion`) y por idioma, marca las categorías por debajo
del umbral de 8 palabras y, con `--detail` (acotable con `--categoria <tema>` y
`--lang <es|en>`), lista cada palabra existente con sus sinónimos, definición y
ejemplo. Así una entrada nueva no duplica un concepto ni repite un escenario
ilustrativo ya usado, sin abrir los ficheros `assets/js/data.<lang>.js` de más de un
megabyte. Es la parte de contabilidad del crecimiento del contenido: a propósito no
redacta definiciones, porque eso exige el criterio editorial descrito en el proceso de
ampliación de contenido de `doc/es/producto.md`, que es lo que alimenta la salida de este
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

<!-- suite:technical:begin -->
## C. Técnica común de la suite

Este bloque es el mismo en todas las apps y está bloqueado: se cambia en
`apptonomia/doc/templates/doc/es/tecnico.md` y se replica. Lo que una app hace de otra manera está en el resto
de este documento, con su motivo.

### C.1 La forma

- Cada app es un **sitio estático**: HTML, CSS y JavaScript sin frameworks y sin paso de build. La raíz del
  repositorio es lo que se publica.
- **Cada página es una dirección real.** Se navega con enlaces `<a>`. Las pantallas internas de una app de una
  sola página siguen el contrato de `apptonomia/doc/es/app-una-pagina.md`.
- `about/`, `legal/`, `celebration/` y `404.html` tienen la misma forma en todas. No hay página de ajustes: los
  ajustes y el borrado de datos están en el cajón del engranaje.
- El tipo de la app está en `shape`, dentro de `app.config.json`; `check-shape.js` comprueba lo que exige.

### C.2 El código compartido

- Un componente que usan dos apps se define **una vez** en `apptonomia/scripts/suite/` y se copia. La copia
  nunca se edita a mano: `scripts/checks/suite.lock.json` guarda su registro y el lint falla si cambia.
- Hay dos tipos de copia: el fichero entero y el bloque entre las marcas `suite:<nombre>:begin` y
  `suite:<nombre>:end`. Lo que queda fuera de las marcas es de la app.
- Los scripts son clásicos y cuelgan de `window.App`. El orden de carga es parte del contrato: primero el
  núcleo, luego los textos, luego los datos y al final la lógica.

### C.3 Datos en el dispositivo

- Solo `localStorage`, `sessionStorage` o IndexedDB. Sin servidor, sin cuentas y sin cookies.
- Todas las claves llevan el prefijo propio de la app. El borrado se limita a ese prefijo; nunca se usa
  `localStorage.clear()`, porque borraría datos de otras.
- Qué se guarda y qué no lo decide [`spec.md`](spec.md) §2.4.

### C.4 Qué no se hace

| No | Por qué |
|---|---|
| Dependencias de ejecución. `package.json` solo tiene herramientas de prueba | La app tiene que seguir funcionando sin mantenimiento |
| Recursos de otros dominios: CDN, letras, analítica o API | Privacidad y uso sin conexión |
| Módulos ES (`<script type="module">`) | La app se puede abrir desde `file://` |
| Fundir `about/` o `legal/` dentro de `index.html` | Se probó y se retiró: rompía la navegación |
| Textos de interfaz dentro del HTML o de la lógica | Van en `strings.<idioma>.js` |
| Repetir aquí `i18n.md` o `CI-CD.md` | Dos copias acaban diciendo cosas distintas |

### C.5 Navegadores

Las versiones actuales de Chrome, Edge, Firefox y **Safari, también en iPhone y iPad**. Una función que
Safari no tenga necesita una alternativa que haga lo mismo.

### C.6 Antes de dar un cambio por bueno

`npm run lint` mientras se edita y `npm run validate` antes de integrar. Después se abre en el navegador lo que
se ha tocado.
<!-- suite:technical:end -->

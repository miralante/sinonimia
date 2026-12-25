# Producto — Sinonimia

> Qué es Sinonimia, qué ofrece y qué no hace. Los principios de la suite están en [`spec.md`](spec.md), y para
> quién es, en [`accesibilidad.md`](accesibilidad.md): aquí solo está lo propio de Sinonimia.
>
> 🌐 **Other language:** [English](../en/product.md)

## 1. Qué es Sinonimia

Un diccionario de **palabras difíciles o técnicas** que aparecen en trámites, cartas oficiales, procesos judiciales y
consultas médicas. Cada palabra se explica con lenguaje claro, un sinónimo sencillo, un ejemplo real y un pictograma.

**Solo palabras difíciles.** No es un diccionario general de sinónimos. No incluye "casa", "feliz" o "comer", porque ya se
entienden. Su valor está en las palabras que dejan fuera a quien no las conoce. Una categoría más pequeña, `conocimiento`,
cubre vocabulario abstracto o científico de uso cotidiano que tampoco se entiende a la primera.

## 2. Para quién es

**De cara al público**, es para cualquier persona que se encuentre una palabra difícil. La web no distingue quién la usa ni
por qué: "usufructo" o "cefalea" son difíciles para cualquiera la primera vez.

**Por dentro**, nace como apoyo en terapia ocupacional para que la persona descrita en
[`accesibilidad.md`](accesibilidad.md) §1 aprenda vocabulario. Eso explica sus decisiones:

- La lectura fácil es el requisito que hace que la herramienta funcione, no un adorno.
- La gamificación es ligera y nunca castiga.
- Los pictogramas son un apoyo visual habitual en la comunicación aumentativa.
- Las categorías salen de las actividades instrumentales de la vida diaria (AIVD).

Las dos cosas son compatibles: una finalidad concreta y una presentación para todo el mundo.

## 3. Cómo se escribe una entrada

Todo lo de [`accesibilidad.md`](accesibilidad.md) §2 se aplica. La comprensión manda sobre la precisión técnica: una
definición correcta pero difícil está mal escrita.

### 3.1 Las ocho reglas

1. Una idea por frase.
2. Frases de 10 a 12 palabras como máximo. La definición completa tiene dos frases como máximo.
3. Palabras conocidas. No se explica una palabra difícil con otra igual de difícil.
4. Expresiones concretas: "un papel" antes que "un documento"; "duele" antes que "produce dolor".
5. Sin metáforas, ironía ni dobles negaciones.
6. Voz activa, con sujeto y verbo claros.
7. El ejemplo es una situación real y corriente: un trámite, una consulta o un mensaje que llega a casa.
8. La frase con el sinónimo repite la misma situación y cambia solo la palabra difícil. Esa repetición explica el
   significado por el contexto.

Antes de guardar una entrada hay que leerla en voz alta. Si suena a texto legal o clínico, se reescribe.

### 3.2 Palabras con doble significado

Un homónimo se modela como **dos entradas normales**. Ambas pueden compartir
el mismo valor de `palabra`, pero deben tener distinto `id`, `situacion` y
`definicion`. No se añaden aclaraciones artificiales como "Pensión (dinero)"
al campo `palabra`.

La definición y la categoría distinguen las acepciones. El índice interno
acepta varias entradas con el mismo nombre y enlaza todas las coincidencias de
un sinónimo ambiguo. Las entradas de `pensión` en `assets/js/data.es.js` y `pension`
en `assets/js/data.en.js` son el caso de referencia. El comportamiento técnico está
descrito en [la forma de la entrada](tecnico.md#5-forma-de-una-entrada).

### 3.3 Un concepto, una ficha y varios nombres de búsqueda

Cuando dos lemas expresan la misma acepción, el diccionario conserva una
sola ficha y guarda los demás lemas como sinónimos. Buscar cualquiera de
ellos lleva al mismo concepto y muestra el término que la persona escribió.
Antes de crear una ficha, la ingesta revisa las coincidencias entre sinónimos
y otros lemas, junto con la definición y la categoría. Estas señales proponen
una revisión; no autorizan una fusión automática.

Solo se fusionan fichas cuando describen la misma acepción. Un sinónimo que
coincide solo en uno de varios significados, o dos definiciones distintas,
conservan fichas separadas. Los homónimos siguen la regla de §3.2.

Las variantes gramaticales regulares no necesitan fichas propias: se usa el
lema base (por ejemplo, el infinitivo del verbo) y las formas buscadas deben
llevar a esa ficha. Las palabras derivadas con una raíz compartida se agrupan
solo como **candidatas a revisión**. La raíz no demuestra que expresen el mismo
concepto: se conserva una ficha separada si la derivación nombra a otra persona,
acción, cualidad o uso especializado que merezca explicación propia. Cuando
una derivación se omita por redundante, se registra como alias de búsqueda, no
como sinónimo didáctico. Las herramientas pueden proponer familias por sufijos,
pero nunca deben fusionarlas automáticamente.

## 4. Consultar y jugar

Consultar una palabra es ágil y agradable, no un formulario. No hay servidor ni cuentas.

- **Palabra del día**, con un botón para abrirla, y **Sorpréndeme**, que abre una al azar.
- **Palabras descubiertas**, con contador y barra de progreso. Es un premio visual, nunca un requisito.
- **Crea tu propia frase**, un campo por palabra. No se corrige ni se puntúa: importa practicar, no acertar.
- **Dos juegos** de elegir entre tres palabras: *¿Qué palabra es?*, con el tema, la definición y el pictograma, y *Completa
  la frase*, con un hueco. Al acertar se ve la frase completa con la palabra resaltada.

Los aciertos de los dos juegos suman estrellas juntos. El progreso, los aciertos y las frases se guardan por idioma.

### 4.1 Reglas del juego

1. La definición, el sinónimo y el ejemplo nunca se esconden ni se retrasan detrás de un clic o un juego.
2. **Un fallo nunca da la respuesta.** Invita a mirar otra vez la pista, la palabra o la frase, para que la persona razone.
   Es más estricto que el paso de la explicación de [`accesibilidad.md`](accesibilidad.md) §5: aquí se puede probar el
   resto de opciones sin límite.
3. La frase propia no se valida: cualquier texto guardado recibe el mismo refuerzo.
4. Las opciones equivocadas se eligen primero de **otro tema**. La pastilla de tema hace visible el contraste, así que
   volver a leer la pista ayuda a descartar.
5. Las opciones se mezclan en cada pregunta.

## 5. Categorías

La clave `situacion` es la misma en todos los idiomas; su nombre visible está en `topic_<clave>`.

| Clave | Qué recoge |
|---|---|
| `tramites` | Gestiones administrativas generales |
| `salud` | Términos médicos y de atención sanitaria |
| `finanzas` | Dinero, bancos, deudas, ahorro, impuestos y derechos del consumidor |
| `vivienda` | Alquiler, hipoteca, empadronamiento y suministros |
| `trabajo` | Contratos, nóminas, bajas y derechos laborales |
| `legal` | Derechos, consentimiento, procesos judiciales y representación |
| `tecnologia` | Dispositivos, aplicaciones, internet y comunicación digital |
| `seguridad` | Emergencias, prevención de riesgos y protección personal |
| `educacion` | Vocabulario y trámites escolares y universitarios |
| `vida-diaria` | Vocabulario difícil que no encaja mejor en otra. Es el criterio de desempate |
| `conocimiento` | Vocabulario abstracto o científico de uso cotidiano |

Las diez primeras salen de las AIVD. No se crea una categoría para dos o tres palabras sueltas: hace falta un grupo real.

Cada idioma tiene su propio diccionario y elige sus palabras difíciles. La app no traduce entradas: `traduccion` enlaza las
equivalentes, y cambiar de idioma vuelve a la lista. Para añadir un idioma, ver [`idiomas.md`](idiomas.md).

## 6. Proceso para ampliar el contenido

**Exclusión editorial:** no se añaden fichas de animales ni de plantas
(animales, plantas, hongos o sus nombres de especie). Sinonimia cubre la
administración pública, la justicia, la salud y el vocabulario cotidiano,
no la historia natural. Se descartan estos candidatos durante la ingesta
y se eliminan los que ya existan.

La calidad de una definición requiere criterio humano. El script de validación
comprueba la forma de los datos, pero no puede decidir si una definición se
entiende. El proceso recomendado es:

1. **Diagnosticar** con `node scripts/content/content-status.js`. Revisar el número
   de palabras por categoría e idioma, las categorías con menos de 8 entradas
   y los desequilibrios entre idiomas. Usar `--detalle --categoria <tema>
   --lang <es|en>` para ver palabras, sinónimos, definiciones y ejemplos ya
   existentes. Al comprobar si una candidata ya está incluida, buscarla tanto
   como lema como entre los sinónimos: puede aparecer de cualquiera de las dos
   formas. No abrir el archivo de datos completo para planificar: supera un
   megabyte.
2. **Elegir una combinación de idioma y categoría** marcada por el
   diagnóstico. El contenido no se comparte automáticamente entre idiomas.
3. **Buscar candidatos** en glosarios de lenguaje claro o mediante un corpus
   del dominio comparado con un corpus de lengua general. La técnica de
   *keyness* ayuda a encontrar términos propios del dominio, pero el criterio
   humano decide si son difíciles y en qué categoría encajan. Para el análisis
   de corpus se puede usar `node scripts/content/corpus-candidates.js <archivo>
   <idioma>`.
4. **Descartar duplicados** y escenarios repetidos comparando la salida de
   `--detalle`. No traducir automáticamente las palabras del otro idioma.
   [`guia-fuentes.md`](guia-fuentes.md) reúne fuentes y métodos de búsqueda;
   los criterios de aceptación están en [`guia-crear-elementos.md`](guia-crear-elementos.md) §3.1.
5. **Comprobar la voz equivalente en el otro idioma** consultando también
   el diccionario de esa lengua. Si ya existe una entrada equivalente,
   enlazar ambas voces con `traduccion` en los dos registros. Si falta el
   enlace de vuelta, completar también la entrada existente. Si la voz no
   existe como entrada, solo crearla si es genuinamente difícil y cumple por
   separado los criterios editoriales de su idioma; no añadir traducciones
   palabra por palabra por sistema. El enlace admite relaciones uno-a-varios.
6. **Redactar la entrada completa** (`definicion`, `sinonimos`, `ejemplo` y
   `ejemploSinonimo`) en el idioma elegido y siguiendo §3.1.
7. **Buscar primero el pictograma en OpenSymbols** con `node
   scripts/content/search-pictogram.js "<término>" <idioma>`. Configura
   `OPENSYMBOLS_SECRET` o `OPENSYMBOLS_TOKEN` para que el buscador lo consulte;
   no guardes esas credenciales en el repositorio. Usa ARASAAC como alternativa
   solo si OpenSymbols no tiene una imagen adecuada o no está disponible.
   Revisa siempre los candidatos y sus licencias, y comprueba antes si el
   concepto ya usa una imagen de `img/`.
8. **Usar un respaldo de categoría** solo después de comprobar que la palabra,
   sus sinónimos y términos cercanos no tienen un pictograma adecuado. La
   tabla canónica está en `scripts/content/category-pictogram-defaults.js`.
9. **Validar** con `node scripts/checks/check.js`.

Un resultado de búsqueda no descarga ni selecciona nada automáticamente. Hay
que revisar la licencia de la imagen elegida y actualizar los créditos de
`footerCreditsHtml` en el mismo cambio si se incorpora una imagen de un banco
distinto de ARASAAC.

### 6.1 Dos lecciones de un caso real

- **El buscador de pictogramas encuentra palabras, no significados.** "Aforo" o "justificante" no daban resultados, pero
  "lleno" o "recibo" sí. Antes de rendirse, hay que probar un sinónimo.
- **Dos palabras de idiomas distintos pueden compartir `imagen.id`** si nombran el mismo concepto, como `extravío` y `lost
  property`.

## 7. Lo que Sinonimia no hace

Además de los límites comunes ([`spec.md`](spec.md) §2):

| No | Por qué |
|---|---|
| Incluir vocabulario común | Ya se entiende (§1) |
| Fichas de animales, plantas u hongos | No es historia natural (§6) |
| Traducir entradas automáticamente | Cada idioma tiene sus propias palabras difíciles (§5) |
| Fusionar fichas automáticamente | Hace falta criterio humano (§3.3) |
| Corregir la frase propia | Importa practicar (§4) |

## 8. Cuándo un cambio está bien

Además de [`spec.md`](spec.md) §4: una entrada nueva cumple las ocho reglas de §3.1, no repite un concepto que ya existe y
tiene un pictograma revisado.

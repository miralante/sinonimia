# Sinonimia 📖

> 🌐 **Otros idiomas:** [English](README.md)
>
> 🚀 **Pruébalo en vivo:** [sinonimia.apptonomia.uk](https://sinonimia.apptonomia.uk/)

[![Licencia GNU AGPL v3.0](https://img.shields.io/badge/licencia-AGPL--3.0-blue.svg)](LICENSE)
[![Sin dependencias](https://img.shields.io/badge/dependencias-ninguna-success.svg)](#-caracter%C3%ADsticas)
[![Sitio estático](https://img.shields.io/badge/build-ninguno-informational.svg)](#-caracter%C3%ADsticas)
[![PWA](https://img.shields.io/badge/PWA-instalable-5A0FC8.svg)](manifest.json)
[![i18n](https://img.shields.io/badge/i18n-es%20%7C%20en-yellow.svg)](#-documentaci%C3%B3n-del-proyecto-biling%C3%BCe)
[![CI](https://img.shields.io/badge/CI-node%20scripts%2Fcheck.js-blue.svg)](.github/workflows/validate.yml)
[![Pacto del colaborador](https://img.shields.io/badge/Pacto%20del%20colaborador-2.1-4baaaa.svg)](CODE_OF_CONDUCT.es.md)

Un diccionario en lenguaje sencillo para palabras difíciles: trámites, justicia y salud. Cada
entrada tiene una definición corta, un sinónimo sencillo, una frase de la vida diaria y un
pictograma, escritos según las pautas de **lectura fácil** (norma UNE 153101:2018 EX) para que
se entiendan a la primera. No tiene build, ni backend, ni dependencias.

- 🌐 **Aplicación**: [sinonimia.apptonomia.uk](https://sinonimia.apptonomia.uk/)
- 📦 **Repositorio**: [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia)
- 💻 **Ejecutar en local**: abre `index.html` en un navegador, o sirve la carpeta con cualquier
  servidor estático (`npx serve .` / `python -m http.server 8080`).

---

## 📖 Acerca de

Sinonimia es un **diccionario en lenguaje llano para palabras difíciles**: las que aparecen en
trámites, justicia y salud, más una sección más pequeña de conocimiento de la vida diaria. Cada
entrada sigue las reglas de lectura fácil. La definición del producto, con esas reglas, está en
[`doc/es/producto.md`](doc/es/producto.md).

Sinonimia es una de las siete apps de la suite **Miralante**; ver
[🌐 La suite Miralante](#-la-suite-miralante--proyectos-del-grupo) más abajo.

---

## 🎯 Objetivos

- 📖 **Explicar cada entrada a la primera lectura**: definición corta, sinónimo cercano, frase cotidiana, pictograma.
- 🪶 **Mantenerse sin dependencias**: HTML, CSS y JavaScript puros, sin llamadas a APIs de ningún tipo.
- 🌐 **Mantenerse bilingüe**: el español es la fuente de verdad; el inglés mantiene paridad.
- 🔒 **Llevar todas las entradas en el paquete**: las palabras nunca se piden a un servidor remoto.
- 🖐️ **Cumplir WCAG AA de contraste y el nivel de lectura fácil** ([`doc/es/accesibilidad.md`](doc/es/accesibilidad.md) §4).
- 🚫 **No esconder contenido detrás del juego**: los juegos existen, pero no son una puerta de entrada.

Cada objetivo está respaldado por una sección de [`doc/es/spec.md`](doc/es/spec.md).

---

## 👥 Audiencia y roles

Sinonimia está pensada para el usuario/persona tipo: quien se encuentra con una palabra difícil y quiere una explicación en lenguaje llano en segundos, sin cuenta ni instalación. Los tres roles están definidos una sola vez, en [`doc/es/roles.md`](doc/es/roles.md). Para este repositorio:

| Rol | Qué hace aquí |
|---|---|
| 👤 **Persona usuaria** | Busca una palabra en la web. Sin registro. |
| ❤️ **Apoyo** | Elige la palabra o el contenido adecuado para una necesidad, y reporta problemas o redacción poco clara. Ver [`README.es.md`](README.es.md). |
| 💻 **Construcción** | Edita el código, el contenido y las pruebas, siguiendo [`CLAUDE.md`](CLAUDE.md) y [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md). |

---

## ✨ Características

- 🔎 **Buscador instantáneo** por palabra o por significado, filtro por tema y navegación por letra.
- 🌍 **Español e inglés**, con una arquitectura preparada para más idiomas.
- 🎮 **Gamificación ligera** sin backend ni cuentas: palabra del día, progreso guardado en el navegador y dos juegos de práctica.
- 🖼️ **Pictogramas de ARASAAC**, compartidos entre idiomas cuando representan el mismo concepto.
- ♿ **Accesibilidad**: tamaño de letra ajustable, alto contraste, foco visible y navegación por teclado.

El modelo de datos del diccionario y la referencia técnica están en [`doc/es/tecnico.md`](doc/es/tecnico.md).

---

## 📚 Documentación del proyecto (bilingüe)

Empieza por este índice y abre el documento que responde a tu pregunta.

| Quiero… | Leer |
|---|---|
| Conocer los principios generales de la suite | [`doc/es/spec.md`](doc/es/spec.md) |
| Entender qué es Sinonimia y para quién es | [`doc/es/producto.md`](doc/es/producto.md) |
| Ver el diseño y la interfaz | [`doc/es/diseno.md`](doc/es/diseno.md) |
| Conocer las reglas de accesibilidad y a la persona usuaria | [`doc/es/accesibilidad.md`](doc/es/accesibilidad.md) |
| Saber quién hace qué | [`doc/es/roles.md`](doc/es/roles.md) |
| Ver cómo está construida la app | [`doc/es/tecnico.md`](doc/es/tecnico.md) |
| Añadir o cambiar un idioma | [`doc/es/i18n.md`](doc/es/i18n.md) |
| Buscar fuentes para palabras nuevas | [`doc/es/guia-fuentes.md`](doc/es/guia-fuentes.md) |
| Saber cómo se despliega | [`CI-CD.md`](CI-CD.md) |
| Ver todos los documentos | [`doc/es/indice.md`](doc/es/indice.md) |

La versión en inglés de cada documento está en `doc/en/` (índice: [`doc/en/index.md`](doc/en/index.md)).

### 📄 Otros documentos del repo

| Documento | Para quién |
|---|---|
| [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) | Cualquiera que quiera contribuir |
| [`CODE_OF_CONDUCT.es.md`](CODE_OF_CONDUCT.es.md) | Pacto del colaborador (Contributor Covenant 2.1) |
| [`CLAUDE.md`](CLAUDE.md) | Agentes de IA: flujo operativo y aprobaciones |

---

## 🛠️ Añadir o ampliar contenido

Antes de añadir palabras, revisa qué tiene ya la categoría con el script de estado de contenido,
para no repetir un concepto ni un ejemplo:

```bash
node scripts/content/content-status.js
node scripts/content/content-status.js --detalle --categoria <categoría> --lang <es|en>
```

El proceso para ampliar el diccionario está en [`doc/es/spec.md`](doc/es/spec.md). Los pictogramas
nuevos deben mantener su licencia y su atribución (ver la sección Licencia).

---

## ✅ Validar cambios

```bash
node scripts/checks/check.js
```

No hace falta `npm install`: el script solo usa la biblioteca estándar de Node. Comprueba el JavaScript
y el CSS, las entradas del diccionario y sus pictogramas, y las claves de la interfaz en todos los idiomas.
También corre en cada pull request ([`.github/workflows/validate.yml`](.github/workflows/validate.yml)).

---

## ☁️ Despliegue

Este proyecto es un sitio totalmente estático (HTML/CSS/JS, sin necesidad de paso de build para ejecutarlo), por lo que se publica directamente en **[Cloudflare Workers (static assets)](https://developers.cloudflare.com/workers/static-assets/)** mediante su integración nativa con GitHub. Las cabeceras de seguridad HTTP están en [`_headers`](_headers) y los metadatos del proyecto en [`wrangler.toml`](wrangler.toml). Consulta [`CI-CD.md`](CI-CD.md) para el runbook completo (rebuild, rollback, dominio propio, rotación de credenciales).

---

## 🛡️ Seguridad

Este proyecto es un sitio estático puramente del lado del cliente: sin backend, sin base de datos, sin telemetría y sin runtime de terceros. El modelo de amenaza es, esencialmente, «lo que una página maliciosa sin conexión podría hacer sobre el mismo origen», algo que el navegador ya aísla. Consulta [`SECURITY.es.md`](SECURITY.es.md) (o [`SECURITY.md`](SECURITY.md)) para saber cómo reportar de forma privada un posible problema.

---

## 📄 Licencia

GNU AGPL v3.0 — ver [`LICENSE`](LICENSE).

Sinonimia publica **tres** licencias, una por tipo de activo:

- El **código** (HTML, CSS, JS) está bajo **GNU AGPL v3.0** (ver [`LICENSE`](LICENSE)).
- El **contenido del diccionario** (definiciones, sinónimos, frases) está bajo **CC BY-SA 4.0**.
- Los **pictogramas** de `img/` son de [ARASAAC](https://arasaac.org) (autor Sergio Palao, propiedad del Gobierno de Aragón), bajo **CC BY-NC-SA**. Los pictogramas nuevos de ARASAAC deben mantener esa licencia y la atribución del pie de página; no se pueden usar con fines comerciales sin permiso de ARASAAC.

---

## 🤝 Contribuir

Las issues y las pull requests son bienvenidas. Consulta [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) para el flujo de trabajo (y [`CONTRIBUTING.md`](CONTRIBUTING.md) para la versión en inglés). Se espera que todas las personas participantes sigan [`CODE_OF_CONDUCT.es.md`](CODE_OF_CONDUCT.es.md).

---

## 🧹 Mantenimiento

`node_modules` y los artefactos de compilación están ignorados por git y nunca se suben al repositorio. Para limpiar la caché PWA local durante el desarrollo, desregistra el service worker desde DevTools (`Application → Service workers → Unregister`) y borra los datos del sitio.

Las descargas regenerables de `scripts/download/` se pueden vaciar con `node scripts/dev/clean-downloads.js`; el script conserva los volcados de fuentes que son lentos de rehacer. El pipeline de contenido está descrito en [`scripts/ingest/README.md`](scripts/ingest/README.md).

---

## 🙏 Créditos

Las definiciones y los ejemplos se basan en glosarios públicos de lenguaje claro de administraciones y
tribunales (IVAP, Red de Lenguaje Claro) y en glosarios médicos pensados para pacientes.

---

## Más sobre este proyecto

- [Acerca de este proyecto](https://sinonimia.apptonomia.uk/about/)
- [Privacidad](https://sinonimia.apptonomia.uk/legal/)

---

## 🌐 La suite Miralante — proyectos del grupo

Sinonimia es una de las **siete apps** de la suite **Miralante**. Apptonomia es el portal que presenta la
suite; las apps son iguales, cada una con su propio repositorio.

| Proyecto | Qué es | Repositorio |
|---|---|---|
| **Apptonomia** *(portal — landing, no es app)* | Landing que presenta la suite Miralante | [github.com/miralante/apptonomia](https://github.com/miralante/apptonomia) |
| [Calculia](https://calculia.apptonomia.uk/) | Cálculo y razonamiento lógico | [github.com/miralante/calculia](https://github.com/miralante/calculia) |
| [Ludia](https://ludia.apptonomia.uk/) | Juegos adaptados con reglas, ejercicios y partidas | [github.com/miralante/ludia](https://github.com/miralante/ludia) |
| [Memofun](https://memofun.apptonomia.uk/) | Tarjetas de memoria con aprendizaje significativo | [github.com/miralante/memofun](https://github.com/miralante/memofun) |
| [Okeymoney](https://okeymoney.apptonomia.uk/) | Finanzas personales y autonomía cotidiana | [github.com/miralante/okeymoney](https://github.com/miralante/okeymoney) |
| [Routime](https://routime.apptonomia.uk/) | Actividades para rutinas y vida cotidiana | [github.com/miralante/routime](https://github.com/miralante/routime) |
| **Sinonimia** *(este repo)* | Diccionario en lectura fácil | [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia) |
| [Teclatlon](https://teclatlon.apptonomia.uk/) | Mecanografía con el teclado físico | [github.com/miralante/teclatlon](https://github.com/miralante/teclatlon) |

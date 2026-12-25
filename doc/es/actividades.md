# Catálogo de actividades y palabras

> Sinonimia es un **diccionario** — la "actividad" principal es la
> lectura de una entrada, complementada con dos juegos ligeros
> encima del diccionario. No hay una cuadrícula fija de actividades
> en el mismo sentido que en las otras apps de la suite (Calculia,
> Routime, Okeymoney). Este documento recoge lo que Sinonimia expone
> realmente, con la misma forma que `actividades.md` en los otros
> repos.

---

## 1. El diccionario en sí (la "actividad" principal)

El diccionario es el corazón del proyecto. Cada entrada sigue la
forma definida en [`producto.md`](producto.md) y las reglas editoriales de la
sección "Proceso para ampliar el contenido" de [`producto.md`](producto.md).
Cada entrada contiene, como mínimo:

- La **palabra** en sí (en el idioma del diccionario).
- Una **definición en lectura fácil** — frases cortas, vocabulario
  cotidiano.
- Una **frase de ejemplo** que muestra la palabra en contexto.
- Un `traduccion` **opcional** — el equivalente más cercano en otro
  idioma (se permite uno-a-muchos).
- Una **categoría** (administración, justicia, salud, finanzas,
  vida cotidiana…) que usa el filtro por tema.
- Un **pictograma** que da una pista visual.

### Temas que se distribuyen actualmente

El diccionario está organizado por temas para facilitar la
exploración:

| Tema | Qué cubre |
|---|---|
| **Administración** | Administración pública, trámites, certificados. |
| **Justicia** | Términos legales, procesos judiciales, derechos. |
| **Salud** | Salud, medicina, anatomía, la consulta del médico. |
| **Hacienda y finanzas** | Impuestos, banco, seguridad social, nómina. |
| **Vivienda y vida cotidiana** | Hogar, barrio, vida diaria. |
| **Educación y trabajo** | Escuela, formación, empleo, contratos. |

Las categorías exactas y el conteo de palabras por tema se pueden
consultar con `node scripts/content/content-status.js` (ver
[`guia-crear-elementos.md`](guia-crear-elementos.md) §3).

---

## 2. Los tres juegos

Sinonimia trae tres juegos ligeros sobre el diccionario. Reutilizan
las entradas que ya están en `assets/js/data.<lang>.js` — no hay un fichero
de datos de "actividad" aparte.

| Juego | Qué entrena | Referencia |
|---|---|---|
| **¿Qué palabra es?** | Reconocer una palabra a partir de su definición y su pictograma. | [`tecnico.md`](tecnico.md) §"Juegos". |
| **Completa la frase** | Elegir la palabra que falta en una frase de ejemplo. | [`tecnico.md`](tecnico.md) §"Juegos". |
| **Une cada palabra con su significado** | Unir cuatro palabras con sus significados, tocando primero la palabra y después su significado. Un acierto queda marcado; un fallo solo pide volver a leer. | [`tecnico.md`](tecnico.md) §"Juegos". |

Los juegos son cortos a propósito: una sesión son **5–10
preguntas**, no un examen. Recompensan el progreso con **mensajes
de ánimo en lectura fácil**, no con estrellas ni puntuación. No hay
estado de fallo ni feedback negativo (ver [`producto.md`](producto.md) §4.1).

## 3. Palabra del día y "Sorpréndeme"

Dos funciones de bajo esfuerzo ayudan al vocabulario pasivo:

- **Palabra del día** — una selección determinista por fecha,
  mostrada en la pantalla de inicio.
- **"Sorpréndeme"** — elige una entrada al azar del diccionario
  activo.

Ambas reutilizan las entradas del diccionario tal cual y no
requieren contenido extra.

## 4. "Escribe tu propia frase" (Mis frases)

La persona lectora puede escribir y guardar sus propias frases de
ejemplo para cualquier palabra. Estas frases se guardan **solo en
`localStorage`**, nunca se envían a un servidor, y son privadas
del navegador donde se escribieron. Consulta [`equipo.md`](equipo.md)
para la nota de privacidad para familias.

## 5. Cómo añadir una entrada nueva

Esta es la tarea del rol de apoyo. La versión corta:

1. Elige un tema y una palabra que sea genuinamente difícil **en el
   idioma de destino** (ver [`producto.md`](producto.md) "Proceso para
   ampliar el contenido").
2. Comprueba que la palabra no esté ya cubierta con una definición
   parecida (`node scripts/content/content-status.js --detalle`).
3. Escribe la entrada siguiendo las reglas de lectura fácil de
   [`producto.md`](producto.md).
4. Busca e inspecciona un pictograma
   (`node scripts/content/search-pictogram.js`).
5. Valida antes de abrir el PR: `node scripts/checks/check.js`.

Las fuentes y métodos para encontrar palabras están en
[`guia-fuentes.md`](guia-fuentes.md); los criterios editoriales y el
procedimiento para crear la entrada están en
[`guia-crear-elementos.md`](guia-crear-elementos.md).

---

## Ver también

- Producto: [`producto.md`](producto.md).
- Arquitectura: [`tecnico.md`](tecnico.md).
- Idiomas: [`idiomas.md`](idiomas.md).
- Fuentes para buscar palabras: [`guia-fuentes.md`](guia-fuentes.md).
- Criterios y flujo para crear entradas: [`guia-crear-elementos.md`](guia-crear-elementos.md).

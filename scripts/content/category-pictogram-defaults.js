// The per-category generic pictogram: what an entry falls back to when the
// pictogram banks have nothing for its word. See "Category fallback when no
// pictogram exists at all" in doc/en/technical.md (doc/es/tecnico.md).
//
// Used when a word has no non-schematic pictogram in ARASAAC (nor in the
// banks OpenSymbols aggregates), confirmed against search-pictogram.js — not
// merely "the term I tried didn't match". Assigning the category's honest
// generic icon beats leaving the entry on whatever unrelated image the
// ingest pipeline happened to have on hand, which is how earlier batches
// ended up pointing at things like a cathedral or a Christmas log for
// finance/legal terms.
//
// The keys are the CANONICAL categories. The `situacion` values actually
// used by the entries are mapped to them by
// scripts/content/category-pictogram-aliases.js; use
// scripts/content/pictogram-fallbacks.js to resolve one.
//
// `alt` is the Spanish alt text and `altEn` the English one, both written
// from the pictogram's own ARASAAC keyword tags.
module.exports = {
  // The eleven categories that already had a deliberate default.
  tramites: { id: 21802, alt: "Documentos para hacer un trámite", altEn: "Documents for a procedure" },
  salud: { id: 2467, alt: "Atención médica", altEn: "Medical care" },
  "vida-diaria": { id: 7024, alt: "Una palabra del diccionario", altEn: "A dictionary word" },
  finanzas: { id: 4630, alt: "Dinero y cuentas", altEn: "Money and accounts" },
  vivienda: { id: 2317, alt: "Una vivienda", altEn: "A home" },
  trabajo: { id: 11457, alt: "Trabajo y empleo", altEn: "Work and employment" },
  legal: { id: 11291, alt: "Un asunto legal", altEn: "A legal matter" },
  tecnologia: { id: 11459, alt: "Tecnología", altEn: "Technology" },
  seguridad: { id: 12260, alt: "Protección, seguridad", altEn: "Protection and safety" },
  educacion: { id: 8098, alt: "Educación", altEn: "Education" },
  conocimiento: { id: 2450, alt: "Información y conocimiento", altEn: "Information and knowledge" },

  // The categories that had no default of their own until now.
  sociedad: { id: 8693, alt: "Sociedad", altEn: "Society" },
  personas: { id: 34559, alt: "Persona", altEn: "Person" },
  naturaleza: { id: 20389, alt: "Naturaleza, medio ambiente", altEn: "Environment, nature" },
  historia: { id: 39843, alt: "Época, periodo", altEn: "Era, period" },
  arte: { id: 2360, alt: "Cuadro", altEn: "Painting, picture" },
  comida: { id: 4610, alt: "Comida, alimentos", altEn: "Food" },
  deportes: { id: 7010, alt: "Deporte, deportes", altEn: "Sport, sports" },
  comunicacion: { id: 2586, alt: "Teléfono, móvil", altEn: "Mobile phone, cellphone" },
  religion: { id: 3118, alt: "Iglesia, templo", altEn: "Church, temple" },
  juegos: { id: 9813, alt: "Juguetes", altEn: "Toys" },
  ciencia: { id: 8119, alt: "Experimento", altEn: "Experiment" },
  transporte: { id: 2339, alt: "Coche, automóvil", altEn: "Car, auto" },
  convivencia: { id: 6241, alt: "Vecinos, vecindario", altEn: "Neighbours, neighbourhood" },
  ideas: { id: 6019, alt: "Tener una idea, inventar", altEn: "Have an idea, invent" },
  literatura: { id: 11258, alt: "Escritor", altEn: "Writer" },
  musica: { id: 11311, alt: "Música", altEn: "Musician, instrumentalist" },
  idioma: { id: 3345, alt: "Hablar, conversar", altEn: "Speak, talk" },
  emociones: { id: 11476, alt: "Sentimientos", altEn: "Feelings" },
  tiempo: { id: 22631, alt: "Tiempo", altEn: "Time" },
  relaciones: { id: 8488, alt: "Amistad", altEn: "Friendship" },
  familia: { id: 2392, alt: "Familia", altEn: "Family" },
  cuerpo: { id: 2728, alt: "Cuerpo", altEn: "Body" },
  materiales: { id: 7127, alt: "Herramientas", altEn: "Tools" },
  regional: { id: 5505, alt: "Mapa", altEn: "Map" },
  agricultura: { id: 38079, alt: "Agricultura, cultivo", altEn: "Agriculture, farming" },
  construccion: { id: 35859, alt: "Construcción", altEn: "Building, construction" },
  ropa: { id: 7233, alt: "Ropa", altEn: "Clothes" },
  guerra: { id: 12256, alt: "Guerra", altEn: "War" },
  energia: { id: 23823, alt: "Batería", altEn: "Battery" },
  electricidad: { id: 2285, alt: "Bombilla", altEn: "Light bulb" },
  matematicas: { id: 10260, alt: "Clase de matemáticas", altEn: "Maths class, mathematics" },
  tauromaquia: { id: 2595, alt: "Toro", altEn: "Bull" },
  accion: { id: 32067, alt: "Acción", altEn: "Action, actions" },
  celebrations: { id: 7099, alt: "Fiesta, celebración", altEn: "Party, celebration" },
  politica: { id: 6631, alt: "Votar", altEn: "Vote" },
};

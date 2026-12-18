// Fuente única de verdad del contenido del sitio.
// Lo marcado como [[...]] o con "PENDIENTE" se confirma con Angélica.
// Nada privado aquí: dirección exacta, códigos, WiFi y teléfono quedan fuera del repo.

export type Lang = "es" | "en";
export type Bilingual = Record<Lang, string>;

export interface Photo {
  src: string; // ruta dentro de public/, sin "/" inicial: "images/alberca-casa-sierra.webp"
  alt: Bilingual;
  width: number;
  height: number;
}

export interface Review {
  // Solo reseñas reales copiadas del anuncio. Nunca redactar testimonios.
  author: string; // nombre de pila tal como aparece en Airbnb
  date: string; // "2026-11"
  text: string; // texto original, en el idioma en que se escribió
}

export interface Room {
  number: number;
  airbnbUrl: string;
  // Cifras públicas del anuncio. Actualizar cada mes o quitar si dejan de coincidir.
  rating: number;
  reviews: number;
}

export interface Nearby {
  id: "centro" | "santacruz" | "chahue" | "laentrega" | "maguey" | "ado" | "aeropuerto";
  kind: "lugar" | "bahia" | "transporte";
  label: Bilingual;
  minutes: number;
}

export interface Experience {
  title: Bilingual;
  text: Bilingual;
  // "incluido" si no tiene costo extra, "extra" si se cobra aparte. Solo lo que de verdad se ofrece.
  kind: "incluido" | "extra";
}

export interface Scene {
  id: string;
  title: Bilingual;
  text: Bilingual;
  photo: Photo;
}

// Genera la ruta de la versión chica (960 px) de una foto.
export const small = (src: string) => src.replace(/\.webp$/, "-960.webp");

const p = (name: string, width: number, height: number, es: string, en: string): Photo => ({
  src: `images/${name}.webp`,
  width,
  height,
  alt: { es, en },
});

// Versión del video de la portada. "fotos": recorrido con las fotos de la casa (sin sonido).
// "acuarela": diario pintado con oleaje, bienteveo y carpintero (con botón para activar el sonido).
export const motionVersion: "fotos" | "acuarela" = "acuarela";
// Créditos de las grabaciones de la versión en acuarela (xeno-canto, CC BY-NC-SA).
export const audioCredits: Bilingual = {
  es: "Sonidos. Bienteveo: Manuel Grosselet, La Crucecita (XC1088263); Richard E. Webster, Pluma Hidalgo (XC925828). Carpintero cariamarillo: Andrew Spencer, Parque Eco-arqueológico Copalita, La Crucecita (XC190557); Richard E. Webster, Parque Nacional Huatulco (XC928162). Grabaciones de xeno-canto.org, licencia CC BY-NC-SA. Oleaje: Mixkit.",
  en: "Sounds. Great kiskadee: Manuel Grosselet, La Crucecita (XC1088263); Richard E. Webster, Pluma Hidalgo (XC925828). Golden-cheeked woodpecker: Andrew Spencer, Copalita Eco-archaeological Park, La Crucecita (XC190557); Richard E. Webster, Huatulco National Park (XC928162). Recordings from xeno-canto.org, CC BY-NC-SA license. Waves: Mixkit.",
};

export const photos = {
  alberca: p("alberca-casa-sierra", 1920, 2558, "Alberca de 12 metros junto a la casa, con la sierra verde al fondo", "12-meter pool beside the house, with the green hills behind"),
  desayuno: p("desayuno-frutas-verduras", 1920, 1437, "Fruta y verdura fresca sobre una tabla de madera para el desayuno", "Fresh fruit and vegetables on a wooden board for breakfast"),
  terrazaDesayuno: p("terraza-desayuno-mesa", 1920, 1437, "Mesa de desayuno servida en la terraza de una habitación", "Breakfast table set on a room terrace"),
  pasillo: p("pasillo-terraza-alberca", 1920, 1442, "Pasillo con la entrada propia de cada habitación y su terraza frente a la alberca", "Walkway with each room's private entrance and terrace facing the pool"),
  dosCamas: p("habitacion-dos-camas", 1920, 1436, "Habitación con dos camas individuales que se unen en king", "Room with two single beds that join into a king"),
  dosCamas2: p("habitacion-dos-camas-vista-2", 1920, 1437, "Otra vista de la habitación con dos camas y cortina de lino", "Another view of the room with two beds and a linen curtain"),
  camaVentana: p("habitacion-cama-ventana", 1920, 1436, "Camas unidas en king junto a la ventana", "Beds joined as a king next to the window"),
  camaTv: p("habitacion-cama-tv", 1920, 1436, "Habitación con cama king, televisión y aire acondicionado", "Room with king bed, TV and air conditioning"),
  escritorio: p("habitacion-escritorio-frigobar", 1920, 1437, "Escritorio, sillas y frigobar dentro de la habitación", "Desk, chairs and mini fridge inside the room"),
  regadera: p("bano-regadera", 1920, 1437, "Baño privado con regadera y lavabo de cerámica", "Private bathroom with shower and ceramic sink"),
  lavabo: p("bano-lavabo", 1920, 1437, "Lavabo sobre mueble de madera y toallero", "Sink on a wooden vanity with towel rack"),
  closet: p("closet-puertas-madera", 1920, 2565, "Clóset con puertas de madera tipo persiana", "Closet with louvered wooden doors"),
  palapa: p("palapa-comedor-madera", 1920, 2557, "Mesa y bancas de madera maciza bajo la palapa", "Solid wood table and benches under the palapa"),
  palapaCocina: p("palapa-cocina-exterior", 1920, 2558, "Palapa con vigas amarradas con cuerda, cocina exterior y comedor", "Palapa with rope-tied beams, outdoor kitchen and dining table"),
  cocina: p("cocina-comun-equipo", 1920, 1442, "Cocina común con microondas, parrilla y hervidor", "Shared kitchen with microwave, grill and kettle"),
  parrillas: p("cocina-exterior-parrillas", 1920, 1442, "Mesa de acero inoxidable con parrilla eléctrica y ollas", "Stainless steel table with electric grill and pots"),
  kiosko: p("la-crucecita-jardin-kiosko", 1920, 1437, "Jardín con kiosko y palmeras en La Crucecita", "Garden with gazebo and palm trees in La Crucecita"),
  playa: p("playa-huatulco-palmeras", 1920, 1437, "Playa de Huatulco con palmeras y el mar al fondo", "Huatulco beach with palm trees and the sea"),
};

export const listing = {
  name: "Casa de Angélica",
  host: "Angélica",
  area: {
    neighborhood: "La Crucecita",
    city: "Huatulco",
    state: "Oaxaca",
    // PENDIENTE: coordenadas aproximadas de la zona (3 decimales, ~100 m). En 0 el mapa no se muestra.
    approxLat: 0.0,
    approxLng: 0.0,
  },
  maxGroup: 8,
  // PENDIENTE: confirmar horarios con Angélica.
  checkIn: "[[15:00]]",
  checkOut: "[[11:00]]",

  // Título grande de la portada. Cada elemento del arreglo es una línea.
  // Para cambiarlo basta con editar estas líneas; el resto del sitio usa "name".
  heroTitle: {
    es: ["Casa de", "Angélica"],
    en: ["Casa de", "Angélica"],
  } as Record<Lang, string[]>,

  // Línea debajo del título y descripción para buscadores.
  tagline: {
    es: "Cuatro habitaciones con entrada propia, alberca y desayuno, en La Crucecita, Huatulco.",
    en: "Four rooms with private entrances, a pool and breakfast, in La Crucecita, Huatulco.",
  } as Bilingual,

  rooms: [
    { number: 1, airbnbUrl: "https://www.airbnb.mx/rooms/46625675", rating: 4.96, reviews: 56 },
    { number: 2, airbnbUrl: "https://www.airbnb.mx/rooms/46772860", rating: 4.96, reviews: 94 },
    { number: 3, airbnbUrl: "https://www.airbnb.mx/rooms/46856882", rating: 4.93, reviews: 61 },
    { number: 4, airbnbUrl: "https://www.airbnb.mx/rooms/46927938", rating: 4.97, reviews: 69 },
  ] as Room[],

  roomFeatures: [
    { es: "Entrada propia", en: "Private entrance" },
    { es: "Baño privado", en: "Private bathroom" },
    { es: "Terraza con mesa", en: "Terrace with table" },
    { es: "Dos camas individuales que se unen en king", en: "Two single beds that join into a king" },
    { es: "Aire acondicionado y ventilador", en: "Air conditioning and fan" },
    { es: "Escritorio y WiFi", en: "Desk and WiFi" },
    { es: "Frigobar y televisión", en: "Mini fridge and TV" },
  ] as Bilingual[],

  common: [
    { es: "Alberca de 12 por 3 metros con jets de hidromasaje e iluminación de noche", en: "12 by 3 meter pool with massage jets, lit at night" },
    { es: "Palapa con mesa y bancas de madera", en: "Palapa with wooden table and benches" },
    { es: "Cocina común con microondas, parrilla eléctrica, cafetera y hervidor", en: "Shared kitchen with microwave, electric grill, coffee maker and kettle" },
    { es: "Jardín", en: "Garden" },
    { es: "Estacionamiento gratuito en la calle", en: "Free street parking" },
  ] as Bilingual[],

  // PENDIENTE: confirmar todas las reglas con Angélica.
  rules: [
    { es: "Check-in a partir de las [[15:00]], check-out antes de las [[11:00]].", en: "Check-in from [[3 pm]], check-out by [[11 am]]." },
    { es: "La alberca, la palapa y el jardín son de uso común para los huéspedes de las cuatro habitaciones.", en: "The pool, palapa and garden are shared by guests of all four rooms." },
    { es: "El desayuno se sirve de lunes a viernes. No hay servicio el 24 de diciembre ni el 1 de enero.", en: "Breakfast is served Monday to Friday. No service on December 24 or January 1." },
    { es: "[[No se permiten fiestas ni eventos.]]", en: "[[No parties or events.]]" },
    { es: "[[Prohibido fumar dentro de las habitaciones.]]", en: "[[No smoking inside the rooms.]]" },
    { es: "[[Horario de silencio de 22:00 a 8:00.]]", en: "[[Quiet hours from 10 pm to 8 am.]]" },
    { es: "[[Mascotas: sí / no / con condiciones]]", en: "[[Pets: yes / no / with conditions]]" },
  ] as Bilingual[],

  // Tiempos en auto aproximados desde la casa. Aeropuerto: unos 21 min desde La Crucecita según traslados publicados.
  // PENDIENTE: Angélica confirma todos (sección 7 del cuestionario).
  nearby: [
    { id: "centro", kind: "lugar", label: { es: "Centro de La Crucecita", en: "La Crucecita town center" }, minutes: 5 },
    { id: "santacruz", kind: "bahia", label: { es: "Bahía de Santa Cruz Huatulco", en: "Santa Cruz Huatulco Bay" }, minutes: 7 },
    { id: "chahue", kind: "bahia", label: { es: "Bahía de Chahué", en: "Chahué Bay" }, minutes: 5 },
    { id: "laentrega", kind: "bahia", label: { es: "Bahía La Entrega", en: "La Entrega Bay" }, minutes: 12 },
    { id: "maguey", kind: "bahia", label: { es: "Bahía Maguey", en: "Maguey Bay" }, minutes: 15 },
    { id: "ado", kind: "transporte", label: { es: "Terminal de autobuses ADO", en: "ADO bus station" }, minutes: 5 },
    { id: "aeropuerto", kind: "transporte", label: { es: "Aeropuerto de Huatulco", en: "Huatulco airport" }, minutes: 25 },
  ] as Nearby[],

  // Cómo moverse. PENDIENTE: Angélica especifica cómo pedir taxi y qué tours recomienda u organiza.
  transport: [
    {
      title: { es: "Taxis por llamada", en: "Taxis on call" },
      text: {
        es: "Hay taxis disponibles por llamada para ir a las bahías, al centro o al aeropuerto. [[Cómo pedirlo: Angélica te ayuda a llamarlo o número del sitio de taxis.]]",
        en: "Taxis are available on call to the bays, the town center or the airport. [[How to book: Angélica can call one for you, or the taxi stand number.]]",
      },
    },
    {
      title: { es: "Tours", en: "Tours" },
      text: {
        es: "[[Tours que Angélica recomienda u organiza: por ejemplo, lancha por las bahías, fincas de café o snorkel.]]",
        en: "[[Tours Angélica recommends or arranges: for example, boat tour of the bays, coffee farms or snorkeling.]]",
      },
    },
  ] as { title: Bilingual; text: Bilingual }[],

  reviews: [] as Review[],

  // Experiencias y servicios adicionales. La sección aparece en la portada en cuanto haya al menos uno.
  // PENDIENTE: llenar con las respuestas de Angélica (sección 11 del cuestionario).
  experiences: [] as Experience[],
};

// Guion del recorrido narrativo de la portada (ver docs/MOTION-NARRATIVA.md).
// Las escenas de Angélica y Huatulco tienen pendientes por confirmar.
export const scenes: Scene[] = [
  {
    id: "angelica",
    title: { es: "La casa de Angélica", en: "Angélica's house" },
    text: {
      es: "Angélica recibe huéspedes desde hace siete años. [[Una frase suya: por qué lo hace o qué quiere que sientas al llegar.]]",
      en: "Angélica has been welcoming guests for seven years. [[A line in her words: why she does it, or how she wants you to feel when you arrive.]]",
    },
    photo: photos.palapaCocina,
  },
  {
    id: "desayuno",
    title: { es: "Desayuno de lunes a viernes", en: "Breakfast, Monday to Friday" },
    text: {
      es: "Fruta de temporada, un plato principal, café o té y pan. [[Qué lo hace saludable: por ejemplo, ingredientes del mercado y opciones vegetarianas.]]",
      en: "Seasonal fruit, a main dish, coffee or tea and bread. [[What makes it healthy: for example, market ingredients and vegetarian options.]]",
    },
    photo: photos.desayuno,
  },
  {
    id: "privacidad",
    title: { es: "Tu propia entrada", en: "Your own entrance" },
    text: {
      es: "Cada habitación tiene entrada, baño y terraza propios. La casa de Angélica está aparte.",
      en: "Each room has its own entrance, bathroom and terrace. Angélica's home is separate.",
    },
    photo: photos.pasillo,
  },
  {
    id: "descanso",
    title: { es: "Para dormir bien", en: "Made for sleeping well" },
    text: {
      es: "Dos camas que se juntan en king, aire acondicionado, escritorio y frigobar.",
      en: "Two beds that join into a king, air conditioning, a desk and a mini fridge.",
    },
    photo: photos.dosCamas,
  },
  {
    id: "comun",
    title: { es: "La palapa y la alberca", en: "The palapa and the pool" },
    text: {
      es: "Mesa de madera maciza bajo la palapa, cocina común y una alberca de 12 metros con jets que se ilumina de noche.",
      en: "A solid wood table under the palapa, a shared kitchen and a 12-meter pool with jets that lights up at night.",
    },
    photo: photos.palapa,
  },
  {
    id: "huatulco",
    title: { es: "Huatulco a unos minutos", en: "Huatulco, minutes away" },
    text: {
      es: "En La Crucecita, a 5 minutos en auto del centro, a 7 de la bahía de Santa Cruz y a 25 del aeropuerto.",
      en: "In La Crucecita, a 5-minute drive from the town center, 7 from Santa Cruz Bay and 25 from the airport.",
    },
    photo: photos.playa,
  },
];

export const gallery: Photo[] = [
  photos.camaVentana,
  photos.escritorio,
  photos.regadera,
  photos.terrazaDesayuno,
  photos.cocina,
  photos.parrillas,
  photos.closet,
  photos.kiosko,
];

export const ui: Record<string, Bilingual> = {
  book: { es: "Reservar en Airbnb", en: "Book on Airbnb" },
  chooseRoom: { es: "Elegir habitación", en: "Choose a room" },
  home: { es: "Inicio", en: "Home" },
  rules: { es: "Reglas de la casa", en: "House rules" },
  location: { es: "Ubicación", en: "Location" },
  roomsTitle: { es: "Elige tu habitación", en: "Choose your room" },
  roomsIntro: {
    es: "Las cuatro son iguales. Cada una se reserva por separado en Airbnb.",
    en: "All four are the same. Each one is booked separately on Airbnb.",
  },
  room: { es: "Habitación", en: "Room" },
  reviewsCount: { es: "reseñas", en: "reviews" },
  everyRoom: { es: "Cada habitación tiene", en: "Every room has" },
  groupTitle: { es: "¿Vienen en grupo?", en: "Traveling as a group?" },
  groupText: {
    es: "Reservando las cuatro habitaciones se hospedan hasta 8 personas, con la alberca y la palapa para ustedes.",
    en: "Book all four rooms and up to 8 people can stay, with the pool and palapa to yourselves.",
  },
  commonTitle: { es: "Espacios compartidos", en: "Shared spaces" },
  videoTitle: { es: "La casa en un minuto", en: "The house in one minute" },
  videoText: {
    es: "Angélica, las habitaciones, el desayuno, la palapa y la alberca, las bahías cercanas, taxis y tours.",
    en: "Angélica, the rooms, breakfast, the palapa and pool, nearby bays, taxis and tours.",
  },
  experiencesTitle: { es: "Experiencias y servicios", en: "Experiences and services" },
  included: { es: "Incluido", en: "Included" },
  extra: { es: "Con costo adicional", en: "Extra cost" },
  galleryTitle: { es: "Más fotos", en: "More photos" },
  reviews: { es: "Lo que dicen los huéspedes", en: "What guests say" },
  approxLocation: {
    es: "La dirección exacta se comparte al confirmar la reserva.",
    en: "The exact address is shared once your booking is confirmed.",
  },
  nearby: { es: "Tiempos en auto desde la casa", en: "Driving times from the house" },
  approxTimes: { es: "Tiempos aproximados en auto.", en: "Approximate driving times." },
  kindBahia: { es: "Bahías", en: "Bays" },
  kindLugar: { es: "Centro", en: "Town center" },
  kindTransporte: { es: "Transporte", en: "Transport" },
  minutes: { es: "min", en: "min" },
  gettingAround: { es: "Cómo moverte", en: "Getting around" },
  mapCredit: { es: "Mapa de referencia. Costa: © colaboradores de OpenStreetMap (ODbL).", en: "Reference map. Coastline: © OpenStreetMap contributors (ODbL)." },
  notFound: { es: "Esta página no existe.", en: "This page does not exist." },
  backHome: { es: "Volver al inicio", en: "Back to home" },
};

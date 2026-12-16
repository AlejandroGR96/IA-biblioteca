export const GENRES = [
  "Infantil",
  "Cultura",
  "Política",
  "Místico",
  "Religión",
  "Ciencia",
  "Ficción",
] as const;

export type Genre = (typeof GENRES)[number];
export type GenreFilter = Genre | "Todos";

export const GENRE_EMOJI: Record<Genre, string> = {
  Infantil: "🧸",
  Cultura: "🏛️",
  Política: "⚖️",
  Místico: "✨",
  Religión: "🕊️",
  Ciencia: "🔭",
  Ficción: "📖",
};

/** Pastel palette tokens used for the illustrated covers. */
export type CoverTone = "peach" | "latte" | "sage" | "sand" | "mocha" | "sage-deep";

export type BookIcon =
  | "cloud-moon"
  | "sparkles"
  | "mail-open"
  | "hourglass"
  | "tree"
  | "coffee"
  | "columns"
  | "flower"
  | "palette"
  | "book"
  | "users"
  | "quote"
  | "compass"
  | "history"
  | "moon-star"
  | "sunrise"
  | "feather"
  | "sun"
  | "droplet"
  | "heart"
  | "landmark"
  | "scroll"
  | "signpost"
  | "atom"
  | "activity"
  | "flower2"
  | "telescope"
  | "moon"
  | "mail"
  | "train"
  | "sprout"
  | "cloud-drizzle";

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: Genre;
  rating: number;
  /** Purchase price in COP */
  price: number;
  /** 15-day library loan price in COP */
  loanPrice: number;
  tone1: CoverTone;
  tone2: CoverTone;
  icon: BookIcon;
  synopsis: string;
}

export const LOAN_DAYS = 15;
export const CAFE_SEAT_PRICE = 10000;
export const CAFE_MAX_SEATS = 3;
export const STORE_ADDRESS = "Cl. 16 #55-129, Guayabal, Medellín";

export const BOOKS: Book[] = [
  // INFANTIL (5)
  { id: 1, title: "El Bosque de las Nubes Dormidas", author: "Clara Montalvo", genre: "Infantil", rating: 4.9, price: 38000, loanPrice: 5000, tone1: "peach", tone2: "latte", icon: "cloud-moon", synopsis: "Un pequeño zorro aprende a escuchar el susurro del viento y a encontrar tranquilidad antes de dormir en un bosque lleno de luciérnagas." },
  { id: 2, title: "La Taza que Guardaba Estrellas", author: "Mateo Solís", genre: "Infantil", rating: 4.8, price: 35000, loanPrice: 5000, tone1: "sage", tone2: "sand", icon: "sparkles", synopsis: "Cada noche, la abuela de Lucía prepara una infusión mágica donde flotan constelaciones que cuentan historias de tierras lejanas." },
  { id: 3, title: "Cartas de un Caracol Viajero", author: "Elena Villalobos", genre: "Infantil", rating: 4.7, price: 36000, loanPrice: 5000, tone1: "latte", tone2: "mocha", icon: "mail-open", synopsis: "Sin prisa pero con infinita curiosidad, Bartolomé recorre un jardín botánico enviando postales ilustradas a sus amigos del estanque." },
  { id: 4, title: "El Relojero de los Minutos Largos", author: "Tomás Giraldo", genre: "Infantil", rating: 4.9, price: 40000, loanPrice: 5000, tone1: "sand", tone2: "peach", icon: "hourglass", synopsis: "En un pueblo donde todos corrían demasiado rápido, un anciano relojero descubre cómo alargar las tardes de juego y lectura." },
  { id: 5, title: "Pequeño Manual para Hablar con los Árboles", author: "Valeria Castaño", genre: "Infantil", rating: 4.8, price: 39000, loanPrice: 5000, tone1: "sage", tone2: "sage-deep", icon: "tree", synopsis: "Una guía tierna y poética para que niños y niñas descubran los secretos de las raíces, las hojas y el canto de las aves." },

  // CULTURA (5)
  { id: 6, title: "Cafetales y Tertulias de Antioquia", author: "Hernando Restrepo", genre: "Cultura", rating: 4.9, price: 52000, loanPrice: 6500, tone1: "mocha", tone2: "latte", icon: "coffee", synopsis: "Un recorrido histórico y sensorial por los cafés literarios de Medellín y las montañas donde el grano de café unió a poetas y pensadores." },
  { id: 7, title: "Arquitectura del Silencio y la Luz", author: "Isabel Cristina Vélez", genre: "Cultura", rating: 4.7, price: 58000, loanPrice: 7000, tone1: "sand", tone2: "sage", icon: "columns", synopsis: "Ensayo visual sobre cómo los patios interiores, bibliotecas y jardines crean espacios urbanos diseñados para la contemplación." },
  { id: 8, title: "El Arte de la Cerámica y el Té", author: "Kenji Takahashi", genre: "Cultura", rating: 4.9, price: 54000, loanPrice: 6500, tone1: "latte", tone2: "peach", icon: "flower", synopsis: "Explora la estética wabi-sabi, la belleza de lo imperfecto y los rituales ancestrales alrededor de la cerámica artesanal." },
  { id: 9, title: "Tejedoras de Memoria Andina", author: "Lucía Morales", genre: "Cultura", rating: 4.8, price: 49000, loanPrice: 6000, tone1: "peach", tone2: "mocha", icon: "palette", synopsis: "Crónicas sobre las comunidades artesanas que conservan los tintes naturales y los relatos simbólicos en cada telar." },
  { id: 10, title: "Historia Íntima de las Bibliotecas", author: "Alberto Manguel (Ed. Especial)", genre: "Cultura", rating: 5.0, price: 62000, loanPrice: 7500, tone1: "sage", tone2: "latte", icon: "book", synopsis: "Un homenaje apasionado a los espacios que han resguardado la palabra escrita desde la antigüedad hasta nuestros días." },

  // POLÍTICA (4)
  { id: 11, title: "Ética del Cuidado y lo Común", author: "Mariana Salazar", genre: "Política", rating: 4.7, price: 48000, loanPrice: 6000, tone1: "latte", tone2: "sage-deep", icon: "users", synopsis: "Reflexión contemporánea sobre cómo construir ciudades más humanas basadas en la solidaridad vecinal y el bienestar colectivo." },
  { id: 12, title: "La Democracia de la Escucha", author: "Julián Arbeláez", genre: "Política", rating: 4.6, price: 46000, loanPrice: 6000, tone1: "sand", tone2: "mocha", icon: "quote", synopsis: "Un análisis sereno sobre el valor del diálogo cívico, la deliberación pausada y el respeto en tiempos de polarización." },
  { id: 13, title: "Cartografía de la Paz Cotidiana", author: "Beatriz Eugenia Cano", genre: "Política", rating: 4.8, price: 50000, loanPrice: 6000, tone1: "sage", tone2: "sand", icon: "compass", synopsis: "Relatos y propuestas sobre la reconciliación social desde las bibliotecas comunitarias y los espacios culturales de barrio." },
  { id: 14, title: "El Derecho al Tiempo Libre", author: "Federico Londoño", genre: "Política", rating: 4.7, price: 45000, loanPrice: 5500, tone1: "peach", tone2: "latte", icon: "history", synopsis: "Ensayo filosófico-político sobre la recuperación del descanso, la lectura y la vida contemplativa frente a la hiperproductividad." },

  // MÍSTICO (5)
  { id: 15, title: "El Jardín de los Símbolos Antiguos", author: "Aurelio Benítez", genre: "Místico", rating: 4.9, price: 51000, loanPrice: 6500, tone1: "peach", tone2: "mocha", icon: "moon-star", synopsis: "Un viaje poético por los arquetipos, los sueños y el lenguaje silencioso de la intuición humana." },
  { id: 16, title: "Alquimia de la Quietud Interior", author: "Soraya Alzate", genre: "Místico", rating: 4.8, price: 47000, loanPrice: 6000, tone1: "latte", tone2: "sand", icon: "sunrise", synopsis: "Meditaciones y prácticas sencillas para transformar el ruido mental en serenidad y claridad espiritual." },
  { id: 17, title: "Los Cuadernos del Ermitaño", author: "Gabriel Ocampo", genre: "Místico", rating: 4.9, price: 49000, loanPrice: 6000, tone1: "sage", tone2: "latte", icon: "feather", synopsis: "Aforismos y pensamientos escritos en una cabaña de niebla sobre la conexión profunda entre el alma y la montaña." },
  { id: 18, title: "Senderos de Luz y Niebla", author: "Camila Duque", genre: "Místico", rating: 4.7, price: 44000, loanPrice: 5500, tone1: "sand", tone2: "peach", icon: "sun", synopsis: "Relatos contemplativos inspirados en tradiciones místicas de oriente y occidente alrededor del asombro." },
  { id: 19, title: "El Lenguaje Secreto del Agua", author: "Nadia Benavides", genre: "Místico", rating: 4.8, price: 48000, loanPrice: 6000, tone1: "sage-deep", tone2: "sage", icon: "droplet", synopsis: "Una exploración lírica sobre los ciclos del agua, la memoria de los ríos y la fluidez emocional." },

  // RELIGIÓN (4)
  { id: 20, title: "Historia Comparada de la Compasión", author: "Dr. Rafael Mendoza", genre: "Religión", rating: 4.8, price: 55000, loanPrice: 6500, tone1: "latte", tone2: "mocha", icon: "heart", synopsis: "Estudio respetuoso y profundo sobre cómo las grandes tradiciones espirituales del mundo entienden la compasión y el servicio." },
  { id: 21, title: "Monasterios y Bibliotecas Medievales", author: "Clara Inés Pardo", genre: "Religión", rating: 4.9, price: 59000, loanPrice: 7000, tone1: "sand", tone2: "latte", icon: "landmark", synopsis: "Descubre cómo los antiguos scriptoria preservaron manuscritos clásicos y cultivaron el arte de la lectura silenciosa." },
  { id: 22, title: "Sabiduría de los Textos Sagrados", author: "Samuel Cohen", genre: "Religión", rating: 4.7, price: 53000, loanPrice: 6500, tone1: "peach", tone2: "sand", icon: "scroll", synopsis: "Antología comentada de parábolas, salmos y enseñanzas universales sobre la humildad, la gratitud y la paz." },
  { id: 23, title: "El Peregrino de la Serenidad", author: "Antonio J. Montoya", genre: "Religión", rating: 4.6, price: 43000, loanPrice: 5500, tone1: "sage", tone2: "sand", icon: "signpost", synopsis: "Crónica espiritual de un recorrido a pie por antiguos caminos de peregrinación y ermitas rurales." },

  // CIENCIA (5)
  { id: 24, title: "El Universo en una Taza de Café", author: "Dra. Carolina Zuluaga", genre: "Ciencia", rating: 4.9, price: 51000, loanPrice: 6500, tone1: "mocha", tone2: "sand", icon: "atom", synopsis: "Divulgación científica amena que explica la termodinámica, la química aromática y la física cotidiana desde tu desayuno." },
  { id: 25, title: "Neurociencia de la Lectura Profunda", author: "Dr. Esteban Vallejo", genre: "Ciencia", rating: 5.0, price: 56000, loanPrice: 7000, tone1: "sage", tone2: "sage-deep", icon: "activity", synopsis: "Cómo leer libros en papel reduce el estrés, fortalece la empatía y reorganiza positivamente nuestra atención." },
  { id: 26, title: "Botánica de los Bosques de Niebla", author: "Marta Lucía Correa", genre: "Ciencia", rating: 4.8, price: 60000, loanPrice: 7000, tone1: "sage-deep", tone2: "sage", icon: "flower2", synopsis: "Guía ilustrada de orquídeas, musgos y helechos de las montañas antioqueñas y su papel vital en el clima." },
  { id: 27, title: "Astronomía para Noches Despejadas", author: "Jorge Iván Botero", genre: "Ciencia", rating: 4.9, price: 54000, loanPrice: 6500, tone1: "latte", tone2: "sage-deep", icon: "telescope", synopsis: "Manual accesible para reconocer planetas, cúmulos estelares y constelaciones a simple vista desde el trópico." },
  { id: 28, title: "El Ritmo Biológico del Sueño", author: "Dra. Paula Andrea Ríos", genre: "Ciencia", rating: 4.7, price: 47000, loanPrice: 6000, tone1: "sand", tone2: "peach", icon: "moon", synopsis: "Descubrimientos científicos sobre los ciclos circadianos y hábitos saludables para recuperar un descanso reparador." },

  // FICCIÓN (4)
  { id: 29, title: "La Librería de las Cartas Perdidas", author: "Sofía Echeverri", genre: "Ficción", rating: 4.9, price: 46000, loanPrice: 6000, tone1: "peach", tone2: "latte", icon: "mail", synopsis: "En una esquina tranquila de Medellín, una librera encuentra cartas olvidadas dentro de libros usados y decide reunir sus historias." },
  { id: 30, title: "Crónicas del Tranvía de Otoño", author: "Daniel Mejía", genre: "Ficción", rating: 4.8, price: 44000, loanPrice: 5500, tone1: "mocha", tone2: "peach", icon: "train", synopsis: "Doce relatos entrelazados de pasajeros que coinciden cada tarde lluviosa leyendo novelas en el mismo vagón." },
  { id: 31, title: "El Botánico de Guayabal", author: "Laura Posada", genre: "Ficción", rating: 4.8, price: 48000, loanPrice: 6000, tone1: "sage", tone2: "sand", icon: "sprout", synopsis: "Una novela cálida sobre un jardinero jubilado que transforma un lote abandonado en una biblioteca al aire libre." },
  { id: 32, title: "Tardes de Lluvia y Jazmín", author: "Ricardo Escobar", genre: "Ficción", rating: 4.7, price: 45000, loanPrice: 5500, tone1: "latte", tone2: "sand", icon: "cloud-drizzle", synopsis: "Historia intimista sobre la amistad entre dos vecinos que comparten recetas de té y recomendaciones literarias." },
];

export function formatCOP(amount: number): string {
  return `$${new Intl.NumberFormat("es-CO").format(amount)} COP`;
}

export function getBook(id: number): Book | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function isGenre(value: unknown): value is Genre {
  return typeof value === "string" && (GENRES as readonly string[]).includes(value);
}

export function filterBooks(books: Book[], genre: GenreFilter, query: string): Book[] {
  const q = query.trim().toLowerCase();
  return books.filter((book) => {
    const matchGenre = genre === "Todos" || book.genre === genre;
    const matchText =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.genre.toLowerCase().includes(q);
    return matchGenre && matchText;
  });
}

export function cafeTotal(seats: number): number {
  return seats * CAFE_SEAT_PRICE;
}

export function generateOrderCode(): string {
  return `#CL-${Math.floor(1000 + Math.random() * 9000)}`;
}

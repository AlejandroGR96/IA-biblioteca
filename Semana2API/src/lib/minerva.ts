import { BOOKS, getBook, type Book } from "@/data/books";

export type MinervaReply =
  | { kind: "privacy" }
  | { kind: "top"; books: Book[] }
  | { kind: "compare"; books: [Book, Book] }
  | { kind: "matches"; books: Book[] }
  | { kind: "fallback" };

const PRIVACY_TERMS = ["mi nombre", "correo", "telefono", "cedula", "persona real", "humano"];
const TOP_TERMS = ["puntuacion", "puntuados", "mejor", "estrella", "top"];
const COMPARE_TERMS = ["compar", "versus", "diferencia"];

/** Rule-based replies from the original Minerva assistant (no model calls, no personal data). */
export function answerMinerva(userText: string, books: Book[] = BOOKS): MinervaReply {
  const q = userText.toLowerCase();

  if (PRIVACY_TERMS.some((t) => q.includes(t))) return { kind: "privacy" };

  if (TOP_TERMS.some((t) => q.includes(t))) {
    const top = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);
    return { kind: "top", books: top };
  }

  if (COMPARE_TERMS.some((t) => q.includes(t))) {
    const b1 = getBook(6);
    const b2 = getBook(25);
    if (b1 && b2) return { kind: "compare", books: [b1, b2] };
  }

  const keywords = q
    .replace("buscar por interés:", "")
    .replace("interes", "")
    .replace("libros de", "")
    .replace("sobre", "")
    .split(/[\s,]+/)
    .filter((w) => w.length > 3);

  const matches = books.filter((book) =>
    keywords.some(
      (kw) =>
        book.title.toLowerCase().includes(kw) ||
        book.genre.toLowerCase().includes(kw) ||
        book.synopsis.toLowerCase().includes(kw) ||
        book.author.toLowerCase().includes(kw),
    ),
  );

  if (matches.length > 0) return { kind: "matches", books: matches.slice(0, 4) };

  return { kind: "fallback" };
}

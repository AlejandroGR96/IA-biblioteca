import { describe, expect, it } from "vitest";

import { BOOKS, CAFE_SEAT_PRICE, cafeTotal, filterBooks, formatCOP, getBook } from "@/data/books";
import { answerMinerva } from "@/lib/minerva";

describe("Biblioteca Calma & Letras catalog rules", () => {
  it("contains all 32 curated books with unique IDs and positive purchase/loan prices", () => {
    expect(BOOKS).toHaveLength(32);
    const ids = new Set(BOOKS.map((b) => b.id));
    expect(ids.size).toBe(32);
    for (const book of BOOKS) {
      expect(book.price).toBeGreaterThan(book.loanPrice);
      expect(book.loanPrice).toBeGreaterThan(0);
    }
  });

  it("filters books by genre and search query", () => {
    const ciencia = filterBooks(BOOKS, "Ciencia", "");
    expect(ciencia.length).toBe(5);
    expect(ciencia.every((b) => b.genre === "Ciencia")).toBe(true);

    const cafeMatches = filterBooks(BOOKS, "Todos", "café");
    expect(cafeMatches.some((b) => b.id === 24)).toBe(true);
  });

  it("computes Café y Lectura totals at $10.000 COP per seat", () => {
    expect(CAFE_SEAT_PRICE).toBe(10000);
    expect(cafeTotal(3)).toBe(30000);
    expect(formatCOP(10000)).toContain("10.000");
  });

  it("protects privacy and resolves catalog queries in Minerva local fallback", () => {
    expect(answerMinerva("¿Cuál es mi correo?").kind).toBe("privacy");
    const top = answerMinerva("mejores puntuados");
    expect(top.kind).toBe("top");
    if (top.kind === "top") {
      expect(top.books).toHaveLength(4);
      expect(top.books[0]?.rating).toBe(5.0);
    }
    const cmp = answerMinerva("comparar libros");
    expect(cmp.kind).toBe("compare");
    expect(getBook(6)?.title).toBe("Cafetales y Tertulias de Antioquia");
  });
});
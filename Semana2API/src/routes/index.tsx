import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarHeart,
  CircleCheck,
  Coffee,
  MapPin,
  MessageCircle,
  Search,
  SearchX,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BookCard } from "@/components/site/BookCard";
import {
  BOOKS,
  CAFE_SEAT_PRICE,
  GENRES,
  filterBooks,
  formatCOP,
  isGenre,
  type Genre,
  type GenreFilter,
} from "@/data/books";
import { useSiteUI } from "@/hooks/use-site-ui";
import { cn } from "@/lib/utils";

type CatalogSearch = { genero?: Genre };

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): CatalogSearch =>
    isGenre(search["genero"]) ? { genero: search["genero"] } : {},
  head: () => ({
    meta: [
      { title: "Biblioteca Calma & Letras | Catálogo de libros en Medellín" },
      {
        name: "description",
        content:
          "Explora 32 libros en Infantil, Cultura, Política, Místico, Religión, Ciencia y Ficción. Compra o préstamo en Guayabal, Medellín.",
      },
      { property: "og:title", content: "Biblioteca Calma & Letras | Catálogo de libros" },
      {
        property: "og:description",
        content:
          "Un refugio literario en Guayabal, Medellín: compra o préstamo de libros y tertulias de Café y Lectura cada sábado.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { genero } = Route.useSearch();
  const activeGenre: GenreFilter = genero ?? "Todos";
  const navigate = useNavigate({ from: "/" });
  const { setMinervaOpen, setCafeOpen } = useSiteUI();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => filterBooks(BOOKS, activeGenre, query), [activeGenre, query]);

  const selectGenre = (g: GenreFilter) => {
    void navigate({ search: g === "Todos" ? {} : { genero: g }, replace: true, resetScroll: false });
  };

  const resetFilters = () => {
    setQuery("");
    selectGenre("Todos");
  };

  return (
    <main>
      {/* Hero */}
      <header id="inicio" className="border-b border-latte bg-hero-calma pb-12 pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-sm font-semibold text-coffee-dark">
              <Coffee className="size-4" aria-hidden /> Un refugio literario en Guayabal, Medellín
            </div>
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
              Donde cada página invita a bajar el ritmo y respirar calma.
            </h1>
            <p className="mb-6 text-lg text-muted-foreground">
              Explora nuestra colección curada de 32 obras seleccionadas en Infantil, Cultura,
              Política, Místico, Religión, Ciencia y Ficción. Adquiere tus libros en compra o
              préstamo y acompáñanos cada semana en nuestras tertulias con café.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="coffee" size="lg">
                <a href="#catalogo">
                  <BookOpen aria-hidden /> Explorar catálogo ({BOOKS.length})
                </a>
              </Button>
              <Button asChild variant="outline-coffee" size="lg">
                <a href="#cafe-lectura">
                  <Coffee aria-hidden /> Café y Lectura
                </a>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-mocha bg-card/80 p-6">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex size-[50px] shrink-0 items-center justify-center rounded-full bg-peach text-coffee-dark">
                  <Sparkles className="size-6" aria-hidden />
                </div>
                <div>
                  <h2 className="text-lg font-bold">¿No sabes qué leer hoy?</h2>
                  <small className="text-muted-foreground">Pregunta a Minerva, nuestra guía IA lateral</small>
                </div>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Compara puntuaciones, descubre lecturas según tu estado de ánimo o filtra por género
                con un clic.
              </p>
              <Button variant="outline-coffee" className="h-10 w-full" onClick={() => setMinervaOpen(true)}>
                <MessageCircle aria-hidden /> Consultar a Minerva IA
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Catalog */}
      <section id="catalogo" className="scroll-mt-20 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-coffee">
                Colección Completa
              </span>
              <h2 className="mb-1 text-3xl font-bold">Catálogo de Libros</h2>
              <p className="text-muted-foreground">
                {filtered.length === 0
                  ? "0 libros encontrados"
                  : `Mostrando ${filtered.length} libro${filtered.length === 1 ? "" : "s"} (${activeGenre})`}
              </p>
            </div>
            <label className="relative w-full max-w-[360px]">
              <span className="sr-only">Buscar por título o autor</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por título o autor..."
                className="h-11 w-full rounded-full border border-mocha bg-card pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </label>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {(["Todos", ...GENRES] as GenreFilter[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => selectGenre(g)}
                className={cn(
                  "rounded-full border border-mocha bg-card px-4 py-1.5 text-sm font-semibold text-coffee-dark transition-colors hover:border-coffee hover:bg-coffee hover:text-primary-foreground",
                  activeGenre === g && "border-coffee bg-coffee text-primary-foreground",
                )}
              >
                {g === "Todos" ? `Todos (${BOOKS.length})` : g}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <SearchX className="mx-auto mb-2 size-10 text-coffee" aria-hidden />
              <h4 className="text-xl font-bold">No encontramos libros con ese filtro</h4>
              <p className="mb-4 text-muted-foreground">
                Intenta con otro término o restablece todos los géneros.
              </p>
              <Button variant="coffee" className="h-10 px-6" onClick={resetFilters}>
                Ver todos los libros
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Café y Lectura */}
      <section id="cafe-lectura" className="scroll-mt-20 bg-cafe-lectura py-16 text-on-dark">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-flex items-center gap-1 rounded-full bg-peach px-3 py-1.5 text-sm font-bold text-coffee-dark">
              <Coffee className="size-4" aria-hidden /> Encuentro Semanal en Medellín
            </span>
            <h2 className="mb-4 text-4xl font-bold text-on-dark">Café y Lectura: Tertulia en Calma</h2>
            <p className="mb-6 text-lg text-on-dark/90">
              Cada sábado por la tarde abrimos nuestra mesa de madera para conversar sin prisa sobre
              un libro elegido en comunidad, acompañados del aroma de café de origen antioqueño e
              infusiones herbales.
            </p>
            <ul className="space-y-2">
              {[
                "Sábados de 4:00 p.m. a 6:30 p.m. en nuestra sala jardín.",
                "Incluye una bebida caliente artesanal (café filtrado, latte o aromática).",
                "Cupos limitados (15 lectores por sesión) para mantener la intimidad y calma.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-mocha" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-mocha bg-cream/95 p-6 text-ink shadow-glass md:p-10">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase text-coffee">Próxima sesión del club</span>
                <h3 className="text-2xl font-bold">Círculo de Lectura y Café</h3>
              </div>
              <div className="text-right">
                <span className="rounded-full bg-sage px-3 py-1.5 font-semibold text-coffee-dark">
                  {formatCOP(CAFE_SEAT_PRICE)}
                </span>
                <div className="mt-1 text-sm text-muted-foreground">Entrada + bebida</div>
              </div>
            </div>
            <p className="mb-6 text-muted-foreground">
              Reserva tu silla en nuestro grupo de lectura. No necesitas haber terminado el libro
              completo; basta con traer curiosidad y ganas de compartir una tarde tranquila.
            </p>
            <div className="mb-6 rounded-xl bg-sand p-3 text-sm">
              <div className="mb-1 flex items-center gap-1 font-bold">
                <MapPin className="size-4 text-coffee" aria-hidden /> Lugar de encuentro:
              </div>
              <div className="text-muted-foreground">
                Sede Biblioteca Calma &amp; Letras — Cl. 16 #55-129, Guayabal, Medellín.
              </div>
            </div>
            <Button variant="coffee" size="lg" className="w-full" onClick={() => setCafeOpen(true)}>
              <CalendarHeart aria-hidden /> Reservar cupo ({formatCOP(CAFE_SEAT_PRICE)})
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

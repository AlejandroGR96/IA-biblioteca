import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatCOP, type Book } from "@/data/books";
import { BookCover } from "./BookCover";

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-latte bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <BookCover book={book} />
      <div className="flex flex-grow flex-col p-4 md:p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-semibold text-coffee-dark">
            {book.genre}
          </span>
          <span className="flex items-center gap-1 text-sm font-bold text-coffee-medium">
            <Star className="size-3.5 fill-star text-star" aria-hidden />
            {book.rating.toFixed(1)}
          </span>
        </div>
        <h3 className="mb-1 text-[1.05rem] font-bold leading-snug">{book.title}</h3>
        <div className="mb-2 text-sm text-muted-foreground">{book.author}</div>
        <p className="mb-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {book.synopsis}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-latte pt-3">
          <span className="text-sm font-bold text-coffee-dark">{formatCOP(book.price)}</span>
          <Button asChild variant="coffee" size="sm" className="h-9 px-4">
            <Link to="/libro/$bookId" params={{ bookId: String(book.id) }}>
              Adquirir
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

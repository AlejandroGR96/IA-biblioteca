import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { BookHeart, Bookmark, ChevronDown, Menu, UserCheck, User, UserPlus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BOOKS, GENRE_EMOJI, GENRES, type GenreFilter } from "@/data/books";
import { readerHandle, useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export function SiteHeader({ activeGenre }: { activeGenre: GenreFilter }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, profile, openAuth, signOut } = useAuth();

  const pickGenre = (genre: GenreFilter) => {
    setMenuOpen(false);
    void navigate({
      to: "/",
      search: genre === "Todos" ? {} : { genero: genre },
      hash: "catalogo",
    });
  };

  const navLink =
    "rounded-full px-3.5 py-2 font-medium text-coffee-dark transition-colors hover:bg-sand hover:text-coffee-medium";

  return (
    <nav className="sticky top-0 z-40 border-b border-latte bg-cream/95 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4">
        <Link to="/" hash="inicio" className="flex items-center gap-2">
          <span className="flex size-[38px] items-center justify-center rounded-full bg-latte text-coffee-dark">
            <BookHeart className="size-5" aria-hidden />
          </span>
          <span className="font-serif-display text-[1.35rem] font-bold text-coffee-dark">
            Biblioteca Calma &amp; Letras
          </span>
        </Link>

        <button
          type="button"
          className="rounded-md p-2 text-coffee-dark lg:hidden"
          aria-label="Alternar navegación"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        <div
          className={cn(
            "w-full flex-col gap-2 lg:flex lg:w-auto lg:flex-row lg:items-center",
            menuOpen ? "flex" : "hidden",
          )}
        >
          <Link to="/" hash="catalogo" className={navLink} onClick={() => setMenuOpen(false)}>
            Catálogo
          </Link>
          <Link to="/" hash="cafe-lectura" className={navLink} onClick={() => setMenuOpen(false)}>
            Café y Lectura
          </Link>
          <a href="#contacto" className={navLink} onClick={() => setMenuOpen(false)}>
            Contacto
          </a>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="sand" className="h-auto self-start px-4 py-2 lg:self-auto">
                <Bookmark aria-hidden />
                Géneros: {activeGenre}
                <ChevronDown aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="rounded-2xl border-mocha bg-cream p-2 shadow-lift"
            >
              <DropdownMenuItem
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-2 font-medium",
                  activeGenre === "Todos" && "bg-latte font-semibold text-coffee-dark",
                )}
                onSelect={() => pickGenre("Todos")}
              >
                Todos los géneros ({BOOKS.length})
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-latte" />
              {GENRES.map((g) => (
                <DropdownMenuItem
                  key={g}
                  className={cn(
                    "cursor-pointer rounded-lg px-3 py-2 font-medium",
                    activeGenre === g && "bg-latte font-semibold text-coffee-dark",
                  )}
                  onSelect={() => pickGenre(g)}
                >
                  {GENRE_EMOJI[g]} {g}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <div className="flex items-center gap-2 lg:ml-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-sage px-3 py-2 text-sm font-semibold text-coffee-dark">
                <UserCheck className="size-4" aria-hidden />
                {readerHandle(profile, user)}
              </span>
              <Button variant="outline-coffee" size="sm" onClick={() => void signOut()}>
                Cerrar sesión
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2 lg:ml-2">
              <Button variant="outline-coffee" size="sm" className="h-9 px-4" onClick={() => openAuth("login")}>
                <User aria-hidden />
                Login
              </Button>
              <Button variant="coffee" size="sm" className="h-9 px-4" onClick={() => openAuth("register")}>
                <UserPlus aria-hidden />
                Registrarse
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

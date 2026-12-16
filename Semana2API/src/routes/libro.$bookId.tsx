import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookMarked,
  CircleCheck,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  UserCheck,
} from "lucide-react";

import { BookCover } from "@/components/site/BookCover";
import { GoogleButton } from "@/components/site/GoogleButton";
import { signInErrorMessage } from "@/components/site/AuthDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCOP, generateOrderCode, getBook, type Book } from "@/data/books";
import { readerHandle, useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type AcquisitionMode = "Comprar" | "Préstamo";
type DeliveryMethod = "Retirar en tienda" | "Domicilio";

const ZONES = [
  "Medellín - Guayabal",
  "Medellín - Laureles",
  "Medellín - El Poblado",
  "Medellín - Belén",
  "Envigado",
  "Sabaneta",
  "Itagüí",
  "Bello",
];

export const Route = createFileRoute("/libro/$bookId")({
  loader: ({ params }) => ({ book: getBook(Number(params.bookId)) ?? null }),
  head: ({ loaderData }) => {
    const book = loaderData?.book;
    const title = book
      ? `${book.title} — ${book.author} | Biblioteca Calma & Letras`
      : "Libro no encontrado | Biblioteca Calma & Letras";
    const description =
      book?.synopsis ??
      "Adquiere o solicita en préstamo libros del catálogo de Biblioteca Calma & Letras en Medellín.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BookAcquisitionRoute,
});

function BookAcquisitionRoute() {
  const { book } = Route.useLoaderData();
  if (!book) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="mb-2 text-3xl font-bold">Libro no encontrado</h1>
        <p className="mb-6 text-muted-foreground">
          No encontramos ese ejemplar en el catálogo de Biblioteca Calma &amp; Letras.
        </p>
        <Button asChild variant="coffee" size="lg">
          <Link to="/">Volver al catálogo</Link>
        </Button>
      </main>
    );
  }
  return <BookAcquisitionView key={book.id} book={book} />;
}

function BookAcquisitionView({ book }: { book: Book }) {
  const { user, profile, openAuth, signOut } = useAuth();
  const [mode, setMode] = useState<AcquisitionMode | null>(null);
  const [delivery, setDelivery] = useState<DeliveryMethod | null>(null);
  const [address, setAddress] = useState("");
  const [zone, setZone] = useState(ZONES[0] ?? "Medellín - Guayabal");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<{ code: string; reader: string } | null>(null);

  const chosenPrice = mode === "Préstamo" ? book.loanPrice : book.price;

  const pickMode = (next: AcquisitionMode) => {
    setMode(next);
    setReceipt(null);
    setError(null);
  };

  const pickDelivery = (next: DeliveryMethod) => {
    setDelivery(next);
    setReceipt(null);
    setError(null);
  };

  const confirmOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!mode || !delivery) return;
    setError(null);
    if (delivery === "Domicilio" && address.trim().length < 5) {
      setError("Por favor ingresa una dirección válida para el envío a domicilio.");
      return;
    }

    let confirmedReader = user ? readerHandle(profile, user) : "";
    if (!user) {
      if (!email.trim() || !password) {
        setError("Debes ingresar tu correo y contraseña para validar tu cuenta de lector.");
        return;
      }
      setBusy(true);
      const { data, error: authErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      setBusy(false);
      if (authErr || !data.user) {
        setError(signInErrorMessage(authErr?.message ?? ""));
        return;
      }
      confirmedReader = data.user.email?.split("@")[0] ?? "lector";
      setEmail("");
      setPassword("");
    }

    setReceipt({ code: generateOrderCode(), reader: confirmedReader });
  };

  return (
    <main className="py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6">
          <Button asChild variant="outline-coffee" size="sm" className="h-9 px-4">
            <Link to="/" hash="catalogo">
              <ArrowLeft aria-hidden /> Volver al catálogo
            </Link>
          </Button>
        </div>

        <div className="rounded-3xl border border-latte bg-card p-6 shadow-soft md:p-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BookCover book={book} size="lg" />
              <div className="mt-4 rounded-xl bg-sand p-3 text-center">
                <div className="mb-1 text-xs text-muted-foreground">Valoración de lectores</div>
                <div className="text-lg font-bold text-coffee-dark">★ {book.rating.toFixed(1)} / 5.0</div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <span className="mb-2 inline-block rounded-full bg-latte px-3 py-1 text-xs font-semibold text-coffee-dark">
                {book.genre}
              </span>
              <h1 className="mb-1 text-3xl font-bold md:text-4xl">{book.title}</h1>
              <p className="mb-4 text-lg text-muted-foreground">{book.author}</p>
              <p className="mb-6 leading-relaxed text-ink">{book.synopsis}</p>

              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-mocha bg-cream p-4">
                  <div className="text-xs text-muted-foreground">Compra definitiva</div>
                  <div className="text-2xl font-bold text-coffee-dark">{formatCOP(book.price)}</div>
                </div>
                <div className="rounded-xl border border-mocha bg-cream p-4">
                  <div className="text-xs text-muted-foreground">Préstamo bibliotecario (15 días)</div>
                  <div className="text-2xl font-bold text-coffee">{formatCOP(book.loanPrice)}</div>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="mb-3 text-lg font-bold">1. ¿Cómo deseas adquirir este ejemplar?</h2>
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="button"
                    size="lg"
                    variant={mode === "Comprar" ? "coffee" : "outline-coffee"}
                    className="flex-1 sm:flex-initial"
                    onClick={() => pickMode("Comprar")}
                  >
                    <ShoppingBag aria-hidden /> Comprar
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    variant={mode === "Préstamo" ? "coffee" : "outline-coffee"}
                    className="flex-1 sm:flex-initial"
                    onClick={() => pickMode("Préstamo")}
                  >
                    <BookMarked aria-hidden /> Préstamo
                  </Button>
                </div>
              </div>

              {mode && !receipt && (
                <div className="mb-6 rounded-2xl border border-mocha bg-sand p-5 md:p-6">
                  <h2 className="mb-4 text-lg font-bold">
                    2. Elige modalidad de entrega para <span className="underline">{mode}</span>
                  </h2>

                  <div className="mb-5 grid gap-3 md:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => pickDelivery("Retirar en tienda")}
                      className={cn(
                        "rounded-2xl border-2 bg-card p-4 text-left transition-all",
                        delivery === "Retirar en tienda"
                          ? "border-coffee bg-cream shadow-soft"
                          : "border-latte hover:border-coffee",
                      )}
                    >
                      <div className="mb-1.5 flex items-center gap-2 font-bold">
                        <Store className="size-5 text-coffee" aria-hidden /> Retirar en tienda
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Sede Guayabal: <strong>Cl. 16 #55-129, Medellín</strong>. Listo para recoger
                        en 2 horas sin costo adicional.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => pickDelivery("Domicilio")}
                      className={cn(
                        "rounded-2xl border-2 bg-card p-4 text-left transition-all",
                        delivery === "Domicilio"
                          ? "border-coffee bg-cream shadow-soft"
                          : "border-latte hover:border-coffee",
                      )}
                    >
                      <div className="mb-1.5 flex items-center gap-2 font-bold">
                        <Truck className="size-5 text-coffee" aria-hidden /> Domicilio
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Entrega ecológica a domicilio en Medellín y Área Metropolitana en 24 a 48
                        horas hábiles.
                      </p>
                    </button>
                  </div>

                  {delivery && (
                    <form onSubmit={confirmOrder} className="space-y-4">
                      {delivery === "Domicilio" && (
                        <div className="rounded-xl border border-latte bg-card p-4">
                          <h3 className="mb-3 flex items-center gap-1.5 text-sm font-bold">
                            <MapPin className="size-4 text-coffee" aria-hidden /> Dirección de entrega en Medellín
                          </h3>
                          <div className="grid gap-3 md:grid-cols-12">
                            <div className="space-y-1 md:col-span-8">
                              <Label htmlFor="order-address" className="text-xs font-bold">Dirección y barrio *</Label>
                              <Input
                                id="order-address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Ej. Cra 43A # 14-20, Apto 501, El Poblado"
                                className="rounded-xl"
                              />
                            </div>
                            <div className="space-y-1 md:col-span-4">
                              <Label htmlFor="order-zone" className="text-xs font-bold">Sector *</Label>
                              <select
                                id="order-zone"
                                value={zone}
                                onChange={(e) => setZone(e.target.value)}
                                className="h-9 w-full rounded-xl border border-input bg-card px-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-ring"
                              >
                                {ZONES.map((z) => (
                                  <option key={z} value={z}>{z}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="rounded-xl border-[1.5px] border-coffee bg-card p-4 md:p-5">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <h3 className="flex items-center gap-1.5 text-sm font-bold">
                            <ShieldCheck className="size-4 text-coffee" aria-hidden />
                            3. Validación de Lector (Cuenta requerida)
                          </h3>
                          <span className="rounded-full bg-peach px-2.5 py-0.5 text-xs font-semibold text-coffee-dark">
                            Obligatorio
                          </span>
                        </div>

                        {user ? (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sage p-3 text-sm">
                            <span className="inline-flex items-center gap-1.5">
                              <UserCheck className="size-4 text-coffee-dark" aria-hidden />
                              Sesión verificada: <strong>{readerHandle(profile, user)}</strong>
                            </span>
                            <Button type="button" variant="outline-coffee" size="sm" onClick={() => void signOut()}>
                              Usar otra cuenta
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <p className="text-xs text-muted-foreground">
                              Inicia sesión para continuar con <strong>{delivery}</strong>. ¿No tienes cuenta?{" "}
                              <button
                                type="button"
                                className="font-bold text-coffee-medium underline"
                                onClick={() => openAuth("register")}
                              >
                                Regístrate aquí
                              </button>
                              .
                            </p>
                            <div className="grid gap-3 md:grid-cols-2">
                              <div className="space-y-1">
                                <Label htmlFor="order-email" className="text-xs font-bold">Correo *</Label>
                                <Input
                                  id="order-email"
                                  type="email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  placeholder="tu@correo.com"
                                  className="rounded-xl"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="order-password" className="text-xs font-bold">Contraseña *</Label>
                                <Input
                                  id="order-password"
                                  type="password"
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  placeholder="••••••••"
                                  className="rounded-xl"
                                />
                              </div>
                            </div>
                            <GoogleButton />
                          </div>
                        )}

                        {error && (
                          <p role="alert" className="mt-3 rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive">
                            {error}
                          </p>
                        )}
                      </div>

                      <Button type="submit" variant="coffee" size="lg" className="w-full" disabled={busy}>
                        <CircleCheck aria-hidden /> Confirmar {mode} ({formatCOP(chosenPrice)})
                      </Button>
                    </form>
                  )}
                </div>
              )}

              {receipt && mode && delivery && (
                <div role="status" className="rounded-2xl border-[1.5px] border-sage-strong bg-sage p-5 md:p-6">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-xl font-bold text-coffee-dark">
                      <CircleCheck className="size-5" aria-hidden /> ¡Solicitud Confirmada!
                    </h3>
                    <span className="rounded-full border border-latte bg-card px-3 py-1 text-xs font-bold text-ink">
                      {receipt.code}
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-ink">
                    Gracias, <strong>{receipt.reader}</strong>. Tu solicitud de{" "}
                    <strong>{mode}</strong> para <em>{book.title}</em> ({formatCOP(chosenPrice)}) con
                    entrega por <strong>{delivery}</strong>
                    {delivery === "Domicilio"
                      ? ` en ${address.trim()} (${zone})`
                      : " en Sede Guayabal (Cl. 16 #55-129, Medellín)"}
                    {" "}quedó confirmada.
                  </p>
                  <Button asChild variant="coffee" className="h-10 px-5">
                    <Link to="/">Seguir explorando libros</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
import { BookHeart, Instagram, MapPin, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

const WHATSAPP_URL =
  "https://wa.me/573001234567?text=Hola%20Biblioteca%20Calma%20%26%20Letras,%20quisiera%20más%20información";

export function SiteFooter() {
  return (
    <footer id="contacto" className="border-t border-mocha bg-sand py-12 text-ink">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <BookHeart className="size-6 text-coffee" aria-hidden />
              <h4 className="text-xl font-bold">Biblioteca Calma &amp; Letras</h4>
            </div>
            <p className="mb-2 text-muted-foreground">
              Un espacio pensado para la lectura pausada, el préstamo literario y los encuentros
              alrededor de una buena taza de café.
            </p>
            <p className="flex items-start gap-1 font-semibold">
              <MapPin className="mt-0.5 size-4 shrink-0 text-coffee" aria-hidden />
              Dirección: Cl. 16 #55-129, Guayabal, Medellín, Antioquia
            </p>
          </div>
          <div className="lg:text-right">
            <p className="mb-3 text-sm text-muted-foreground">
              Horario: Lunes a Sábado de 9:00 a.m. a 7:00 p.m.
            </p>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button asChild variant="whatsapp" className="h-10 px-5">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden /> WhatsApp
                </a>
              </Button>
              <Button asChild variant="instagram" className="h-10 px-5">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <Instagram aria-hidden /> Instagram
                </a>
              </Button>
            </div>
          </div>
        </div>
        <hr className="my-6 border-mocha" />
        <div className="text-center text-sm text-muted-foreground">
          © 2026 Biblioteca Calma &amp; Letras • Medellín, Antioquia. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

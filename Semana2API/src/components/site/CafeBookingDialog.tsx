import { useState, type FormEvent } from "react";
import { Coffee } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { CAFE_MAX_SEATS, CAFE_SEAT_PRICE, cafeTotal, formatCOP } from "@/data/books";
import { useSiteUI } from "@/hooks/use-site-ui";

const DRINKS = [
  "Café filtrado de origen",
  "Latte suave con canela",
  "Infusión de manzanilla y lavanda",
  "Chocolate artesanal",
];

const selectClass =
  "h-10 w-full rounded-xl border border-input bg-card px-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-ring";

export function CafeBookingDialog() {
  const { cafeOpen, setCafeOpen } = useSiteUI();
  const [drink, setDrink] = useState(DRINKS[0] ?? "");
  const [seats, setSeats] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  const onOpenChange = (open: boolean) => {
    setCafeOpen(open);
    if (!open) setConfirmed(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <Dialog open={cafeOpen} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-0 bg-cream p-6 sm:rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-serif-display text-xl text-coffee-dark">
            <Coffee className="size-5 text-coffee" aria-hidden /> Reserva: Café y Lectura
          </DialogTitle>
          <DialogDescription className="sr-only">Reserva tu cupo para la tertulia del sábado.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="rounded-xl bg-peach p-3">
            <div className="font-bold">Valor de entrada: {formatCOP(CAFE_SEAT_PRICE)}</div>
            <small>Incluye acceso a la tertulia literaria del sábado y una bebida caliente.</small>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cafe-drink" className="font-bold">Bebida de cortesía preferida</Label>
            <select id="cafe-drink" className={selectClass} value={drink} disabled={confirmed} onChange={(e) => setDrink(e.target.value)}>
              {DRINKS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cafe-seats" className="font-bold">Número de cupos</Label>
            <select id="cafe-seats" className={selectClass} value={seats} disabled={confirmed} onChange={(e) => setSeats(Number(e.target.value))}>
              {Array.from({ length: CAFE_MAX_SEATS }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} cupo{n > 1 ? "s" : ""} ({formatCOP(cafeTotal(n))})
                </option>
              ))}
            </select>
          </div>
          {confirmed && (
            <div role="status" className="rounded-xl border border-sage-strong bg-sage p-3 text-sm">
              <strong>¡Cupo reservado con éxito!</strong>
              <br />
              Reservaste <strong>{seats} cupo(s)</strong> para Café y Lectura (Total:{" "}
              <strong>{formatCOP(cafeTotal(seats))}</strong>) con bebida: <em>{drink}</em>. Te
              esperamos el sábado en Cl. 16 #55-129, Guayabal.
            </div>
          )}
          <Button type="submit" variant="coffee" className="h-10 w-full" disabled={confirmed}>
            Confirmar asistencia
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

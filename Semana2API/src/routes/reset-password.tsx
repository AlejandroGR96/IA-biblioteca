import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleCheck, KeyRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nueva contraseña | Biblioteca Calma & Letras" },
      {
        name: "description",
        content: "Restablece la contraseña de tu cuenta de lector en Biblioteca Calma & Letras.",
      },
      { property: "og:title", content: "Nueva contraseña | Biblioteca Calma & Letras" },
      {
        property: "og:description",
        content: "Restablece la contraseña de tu cuenta de lector en Biblioteca Calma & Letras.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError("El enlace expiró o no es válido. Solicita uno nuevo desde Login.");
      return;
    }
    setDone(true);
  };

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-latte bg-card p-6 shadow-soft md:p-8">
        <div className="mb-4 flex items-center gap-2">
          <KeyRound className="size-5 text-coffee" aria-hidden />
          <h1 className="text-2xl font-bold text-coffee-dark">Crear nueva contraseña</h1>
        </div>
        {done ? (
          <div className="space-y-4">
            <div className="flex items-start gap-2 rounded-xl border border-sage-strong bg-sage p-4 text-sm text-coffee-dark">
              <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span>Tu contraseña se actualizó correctamente. Ya puedes seguir explorando el catálogo.</span>
            </div>
            <Button asChild variant="coffee" className="h-10 w-full">
              <Link to="/">Volver al catálogo</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="new-password" className="font-bold">Nueva contraseña *</Label>
              <Input id="new-password" type="password" required minLength={6} className="rounded-xl" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm-password" className="font-bold">Confirmar contraseña *</Label>
              <Input id="confirm-password" type="password" required minLength={6} className="rounded-xl" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>
            {error && <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
            <Button type="submit" variant="coffee" className="h-10 w-full" disabled={busy}>
              Guardar contraseña
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
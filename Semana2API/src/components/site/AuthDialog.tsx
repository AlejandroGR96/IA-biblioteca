import { useState, type FormEvent } from "react";
import { CircleCheck, CircleUser, KeyRound } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { GoogleButton } from "./GoogleButton";

export const USERNAME_PATTERN = /^[a-zA-Z0-9_.]{3,30}$/;

export function signInErrorMessage(message: string): string {
  if (/email not confirmed/i.test(message)) {
    return "Tu correo aún no está confirmado. Revisa tu bandeja de entrada (y spam).";
  }
  return "Correo o contraseña incorrectos. Verifica tus datos o regístrate.";
}

function Divider() {
  return (
    <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-latte" />o<span className="h-px flex-1 bg-latte" />
    </div>
  );
}

function LoginForm({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    if (resetMode) {
      const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      setBusy(false);
      if (err) setError("No pudimos enviar el correo. Intenta de nuevo en unos minutos.");
      else setResetSent(true);
      return;
    }
    const { error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (err) {
      setError(signInErrorMessage(err.message));
      return;
    }
    onDone();
  };

  if (resetMode) {
    return (
      <form onSubmit={submit} className="space-y-3">
        {resetSent ? (
          <Alert className="rounded-xl border-sage-strong bg-sage">
            <AlertDescription>
              Te enviamos un enlace a <strong>{email}</strong> para crear una nueva contraseña.
            </AlertDescription>
          </Alert>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              Escribe tu correo y te enviaremos un enlace para crear una nueva contraseña.
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="reset-email" className="font-bold">Correo *</Label>
              <Input id="reset-email" type="email" required className="rounded-xl" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            {error && <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
            <Button type="submit" variant="coffee" className="h-10 w-full" disabled={busy}>
              Enviar enlace
            </Button>
          </>
        )}
        <button type="button" className="w-full text-center text-sm font-semibold text-coffee-medium underline" onClick={() => { setResetMode(false); setResetSent(false); }}>
          Volver a iniciar sesión
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor="login-email" className="font-bold">Correo *</Label>
        <Input id="login-email" type="email" required autoComplete="email" placeholder="tu@correo.com" className="rounded-xl" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="login-password" className="font-bold">Contraseña *</Label>
        <Input id="login-password" type="password" required autoComplete="current-password" placeholder="••••••••" className="rounded-xl" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error && <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      <button type="button" className="flex items-center gap-1 text-sm font-semibold text-coffee-medium underline" onClick={() => setResetMode(true)}>
        <KeyRound className="size-3.5" aria-hidden /> ¿Olvidaste tu contraseña?
      </button>
      <Button type="submit" variant="coffee" className="h-10 w-full" disabled={busy}>
        Entrar a mi cuenta
      </Button>
    </form>
  );
}

function RegisterForm({ onDone }: { onDone: () => void }) {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [pendingConfirm, setPendingConfirm] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanUser = username.trim();
    if (!USERNAME_PATTERN.test(cleanUser)) {
      setError("El usuario debe tener 3 a 30 caracteres: letras, números, punto o guion bajo.");
      return;
    }
    setBusy(true);
    const { data: available, error: rpcErr } = await supabase.rpc("username_available", {
      _username: cleanUser,
    });
    if (rpcErr) {
      setBusy(false);
      setError("No pudimos verificar el usuario. Intenta de nuevo.");
      return;
    }
    if (!available) {
      setBusy(false);
      setError("Este nombre de usuario ya existe. Elige otro o inicia sesión.");
      return;
    }
    const { data, error: err } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: { full_name: fullName.trim(), username: cleanUser },
      },
    });
    setBusy(false);
    if (err) {
      setError(
        /already registered/i.test(err.message)
          ? "Ya existe una cuenta con este correo. Inicia sesión."
          : /password/i.test(err.message)
            ? "La contraseña es muy débil. Usa al menos 6 caracteres."
            : "No pudimos crear la cuenta. Intenta de nuevo.",
      );
      return;
    }
    if (data.session) onDone();
    else setPendingConfirm(true);
  };

  if (pendingConfirm) {
    return (
      <div className="space-y-3 text-center">
        <CircleCheck className="mx-auto size-10 text-success" aria-hidden />
        <h3 className="text-lg font-bold">¡Cuenta creada!</h3>
        <p className="text-sm text-muted-foreground">
          Te enviamos un correo a <strong>{email}</strong>. Confírmalo para iniciar sesión.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor="reg-name" className="font-bold">Nombre completo *</Label>
        <Input id="reg-name" required placeholder="Ej. Sofía Arango" className="rounded-xl" value={fullName} onChange={(e) => setFullName(e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="reg-user" className="font-bold">Usuario *</Label>
        <Input id="reg-user" required placeholder="Ej. sofia_lectora" className="rounded-xl" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="reg-email" className="font-bold">Correo *</Label>
        <Input id="reg-email" type="email" required autoComplete="email" placeholder="tu@correo.com" className="rounded-xl" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="reg-pass" className="font-bold">Contraseña *</Label>
        <Input id="reg-pass" type="password" required minLength={6} autoComplete="new-password" placeholder="Mínimo 6 caracteres" className="rounded-xl" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error && <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      <Button type="submit" variant="coffee" className="h-10 w-full" disabled={busy}>
        Crear cuenta
      </Button>
    </form>
  );
}

export function AuthDialog() {
  const { authDialogOpen, setAuthDialogOpen, authTab, setAuthTab } = useAuth();
  const close = () => setAuthDialogOpen(false);

  const tabBtn = (active: boolean) =>
    cn(
      "flex-1 rounded-full py-2 text-sm font-bold transition-colors",
      active ? "bg-coffee text-primary-foreground" : "text-ink hover:bg-latte",
    );

  return (
    <Dialog open={authDialogOpen} onOpenChange={setAuthDialogOpen}>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl border-0 bg-cream p-6 sm:rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-serif-display text-xl text-coffee-dark">
            <CircleUser className="size-5 text-coffee" aria-hidden /> Acceso de Lectores
          </DialogTitle>
          <DialogDescription>Inicia sesión o crea tu cuenta para comprar o pedir prestado.</DialogDescription>
        </DialogHeader>
        <div className="flex gap-2 rounded-full bg-sand p-1">
          <button type="button" className={tabBtn(authTab === "login")} onClick={() => setAuthTab("login")}>
            Iniciar Sesión
          </button>
          <button type="button" className={tabBtn(authTab === "register")} onClick={() => setAuthTab("register")}>
            Registrarse
          </button>
        </div>
        {authTab === "login" ? <LoginForm key="login" onDone={close} /> : <RegisterForm key="register" onDone={close} />}
        <Divider />
        <GoogleButton onDone={close} />
      </DialogContent>
    </Dialog>
  );
}

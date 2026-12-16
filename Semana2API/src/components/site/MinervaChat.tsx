import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, Info, Loader2, MessageCircleHeart, RotateCcw, Send, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatCOP, getBook, type Book } from "@/data/books";
import { useAuth } from "@/hooks/use-auth";
import { useSiteUI } from "@/hooks/use-site-ui";
import { answerMinerva, type MinervaReply } from "@/lib/minerva";
import { askMinerva } from "@/lib/minerva.functions";

type ChatMessage =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "bot"; reply: MinervaReply | { kind: "welcome" } | { kind: "ai"; text: string; bookIds: number[] } };

const QUICK = [
  { label: "⭐ Mejores puntuados", query: "Mejores puntuados" },
  { label: "⚖️ Comparar libros", query: "Comparar libros" },
  { label: "🌿 Buscar por interés", query: "Buscar por interés: calma y naturaleza" },
  { label: "🔍 Reseñas en Google", query: "Busca reseñas en Google sobre Cien años de soledad y dime qué opinan los lectores" },
];

function getStorageKey(userId: string | null): string {
  if (userId) return `minerva_chat_v2_user_${userId}`;
  try {
    let anonId = localStorage.getItem("minerva_anon_id");
    if (!anonId) {
      anonId = `anon_${crypto.randomUUID()}`;
      localStorage.setItem("minerva_anon_id", anonId);
    }
    return `minerva_chat_v2_${anonId}`;
  } catch {
    return "minerva_chat_v2_guest";
  }
}

function renderInline(text: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+)/g;
  const parts: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(<em key={key++}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("http://") || token.startsWith("https://")) {
      const cleanUrl = token.replace(/[.,;:!?]+$/, "");
      const trailing = token.slice(cleanUrl.length);
      parts.push(
        <Fragment key={key++}>
          <a href={cleanUrl} target="_blank" rel="noopener noreferrer" className="break-all font-semibold text-coffee-medium underline">
            {cleanUrl}
          </a>
          {trailing}
        </Fragment>,
      );
    }
    last = match.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function AiText({ text, bookIds, onOpen }: { text: string; bookIds: number[]; onOpen: (id: number) => void }) {
  const lines = text.split("\n");
  const books = bookIds.map((id) => getBook(id)).filter((b): b is Book => b !== undefined);
  return (
    <div className="space-y-1.5">
      <div className="text-[0.7rem] font-bold uppercase tracking-wider text-coffee">!ZoNa Chat! • Gemini</div>
      <div className="space-y-1">
        {lines.map((line, i) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={i} className="h-1" />;
          const bullet = trimmed.match(/^[-*•]\s+(.*)$/);
          if (bullet && bullet[1] !== undefined) {
            return (
              <div key={i} className="flex gap-1.5 pl-1">
                <span aria-hidden>•</span>
                <span>{renderInline(bullet[1])}</span>
              </div>
            );
          }
          return <p key={i}>{renderInline(trimmed)}</p>;
        })}
      </div>
      {books.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5 border-t border-latte pt-2">
          {books.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => onOpen(b.id)}
              className="inline-flex items-center gap-1 rounded-full border border-mocha bg-sand px-2.5 py-1 text-xs font-semibold text-coffee-dark transition-colors hover:bg-coffee hover:text-primary-foreground"
            >
              <BookOpen className="size-3" aria-hidden />
              {b.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function BookList({ books, action, onOpen }: { books: Book[]; action: string; onOpen: (id: number) => void }) {
  return (
    <ul className="mt-1 list-disc space-y-1 pl-4">
      {books.map((b) => (
        <li key={b.id}>
          <strong>{b.title}</strong> ({b.genre} • ★ {b.rating.toFixed(1)}){" "}
          <button type="button" className="font-semibold text-coffee-medium underline" onClick={() => onOpen(b.id)}>
            {action}
          </button>
        </li>
      ))}
    </ul>
  );
}

function BotContent({ reply, onOpen }: { reply: ChatMessage & { role: "bot" }; onOpen: (id: number) => void }): ReactNode {
  const r = reply.reply;
  switch (r.kind) {
    case "welcome":
      return (
        <>
          ¡Bienvenido a <strong>Biblioteca Calma &amp; Letras</strong>! Soy <strong>Minerva</strong>,
          una <strong>Inteligencia Artificial conectada a Gemini</strong> (no soy una persona real).
          <br />
          <br />
          Por tu privacidad, <strong>nunca te pediré datos personales</strong>. Puedo conversar de
          forma abierta sobre nuestro catálogo de 32 libros y buscar reseñas en Google:
          <ul className="mt-1 list-disc pl-4">
            <li>Consultar las <strong>mejores puntuaciones</strong>.</li>
            <li>Recomendar lecturas según tu estado de ánimo o intereses.</li>
            <li>Buscar <strong>reseñas en Google</strong> de cualquier libro o autor.</li>
          </ul>
          ¿Qué libro o tema te gustaría explorar hoy?
        </>
      );
    case "ai":
      return <AiText text={r.text} bookIds={r.bookIds} onOpen={onOpen} />;
    case "privacy":
      return (
        <>
          Recuerda que soy <strong>Minerva</strong>, una <strong>Inteligencia Artificial</strong> (no
          una persona real) y <strong>no solicito ni almaceno datos personales</strong>.
          <br />
          <br />
          Puedo ayudarte con puntuaciones, comparativas o búsquedas de libros según tus intereses
          literarios.
        </>
      );
    case "top":
      return (
        <>
          Aquí tienes los libros con mejor puntuación en nuestro catálogo:
          <BookList books={r.books} action="Ver" onOpen={onOpen} />
        </>
      );
    case "compare":
      return (
        <>
          <strong>Comparativa destacada del catálogo:</strong>
          {r.books.map((b, i) => (
            <div key={b.id} className="mt-2">
              {i === 0 ? "1️⃣" : "2️⃣"} <strong>{b.title}</strong>
              <br />• Género: {b.genre} | Puntuación: ★ {b.rating.toFixed(1)}
              <br />• Compra: {formatCOP(b.price)} | Préstamo: {formatCOP(b.loanPrice)}
            </div>
          ))}
          <div className="mt-2">Si deseas comparar otros dos géneros o temas, dime cuáles te interesan.</div>
        </>
      );
    case "matches":
      return (
        <>
          Encontré estas recomendaciones según tu interés:
          <BookList books={r.books} action="Adquirir" onOpen={onOpen} />
        </>
      );
    case "fallback":
      return (
        <>
          Como <strong>Minerva (IA)</strong>, puedo ayudarte a encontrar lecturas ideales entre
          nuestros 32 libros. Prueba escribir un tema de interés como <em>"café"</em>,{" "}
          <em>"estrellas"</em>, <em>"ciencia"</em>, <em>"místico"</em> o pide ver los{" "}
          <em>"mejores puntuados"</em>.
        </>
      );
  }
}

export function MinervaChat() {
  const { minervaOpen, setMinervaOpen } = useSiteUI();
  const { user } = useAuth();
  const navigate = useNavigate();
  const askMinervaFn = useServerFn(askMinerva);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, role: "bot", reply: { kind: "welcome" } }]);
  const boxRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const hydratedKey = useRef<string | null>(null);

  useEffect(() => {
    const key = getStorageKey(user?.id ?? null);
    hydratedKey.current = key;
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const saved = JSON.parse(raw) as ChatMessage[];
        if (Array.isArray(saved) && saved.length > 0) {
          setMessages(saved);
          nextId.current = Math.max(...saved.map((m) => m.id), 0) + 1;
          return;
        }
      }
    } catch {
      // Ignore unreadable local history
    }
    setMessages([{ id: 0, role: "bot", reply: { kind: "welcome" } }]);
    nextId.current = 1;
  }, [user?.id]);

  useEffect(() => {
    if (!hydratedKey.current || messages.length <= 1) return;
    try {
      localStorage.setItem(hydratedKey.current, JSON.stringify(messages.slice(-24)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight });
  }, [messages, minervaOpen, busy]);

  const buildHistory = (list: ChatMessage[]) =>
    list
      .filter((m) => m.role === "user" || m.reply.kind === "ai")
      .slice(-10)
      .map((m) => ({
        role: (m.role === "user" ? "user" : "assistant") as "user" | "assistant",
        text: m.role === "user" ? m.text : m.reply.kind === "ai" ? m.reply.text : "",
      }));

  const ask = async (text: string) => {
    if (busy) return;
    const userMsg: ChatMessage = { id: nextId.current++, role: "user", text };
    const history = buildHistory(messages);
    setMessages((prev) => [...prev, userMsg]);
    setBusy(true);
    try {
      const res = await askMinervaFn({ data: { message: text, history } });
      if (res.ok && res.reply) {
        setMessages((prev) => [
          ...prev,
          { id: nextId.current++, role: "bot", reply: { kind: "ai", text: res.reply, bookIds: res.suggestedBookIds } },
        ]);
      } else {
        setMessages((prev) => [...prev, { id: nextId.current++, role: "bot", reply: answerMinerva(text) }]);
      }
    } catch {
      setMessages((prev) => [...prev, { id: nextId.current++, role: "bot", reply: answerMinerva(text) }]);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    void ask(text);
  };

  const resetChat = () => {
    setMessages([{ id: 0, role: "bot", reply: { kind: "welcome" } }]);
    nextId.current = 1;
    if (hydratedKey.current) {
      try {
        localStorage.removeItem(hydratedKey.current);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const openBook = (id: number) => {
    setMinervaOpen(false);
    void navigate({ to: "/libro/$bookId", params: { bookId: String(id) } });
  };

  if (!minervaOpen) {
    return (
      <button
        type="button"
        onClick={() => setMinervaOpen(true)}
        aria-label="Abrir chat con Minerva IA"
        className="fixed right-0 top-[52%] z-40 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-l-[1.15rem] border-[1.5px] border-r-0 border-latte bg-coffee-gradient px-3 py-3.5 text-on-dark shadow-panel transition-all hover:bg-coffee-gradient-hover hover:pr-4"
      >
        <MessageCircleHeart className="size-5" aria-hidden />
        <span className="writing-vertical font-serif-display text-[0.92rem] font-bold tracking-[0.08em]">
          Minerva
        </span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Chat Minerva IA"
      className="fixed bottom-5 right-5 z-50 flex h-[560px] max-h-[calc(100vh-2.5rem)] w-[390px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[1.35rem] border-[1.5px] border-mocha bg-cream shadow-panel"
    >
      <div className="flex items-center justify-between bg-coffee-gradient px-4 py-3.5 text-primary-foreground">
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-full bg-primary-foreground/20">
            <Sparkles className="size-5" aria-hidden />
          </div>
          <div>
            <h6 className="font-sans text-sm font-bold text-primary-foreground">Minerva • Asistente IA</h6>
            <small className="text-[0.72rem] text-latte">!ZoNa Chat! • Gemini + Google</small>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 1 && (
            <button type="button" onClick={resetChat} aria-label="Nueva conversación" title="Nueva conversación" className="rounded p-1 hover:bg-primary-foreground/15">
              <RotateCcw className="size-4" />
            </button>
          )}
          <button type="button" onClick={() => setMinervaOpen(false)} aria-label="Cerrar chat Minerva" className="rounded p-1 hover:bg-primary-foreground/15">
            <X className="size-5" />
          </button>
        </div>
      </div>

      <div className="border-b border-mocha bg-peach px-4 py-2.5 text-[0.77rem] leading-snug text-coffee-dark">
        <Info className="mr-1 inline size-3.5 align-[-2px]" aria-hidden />
        <strong>Aviso de Transparencia:</strong> Hola, soy <strong>Minerva</strong>, una{" "}
        <strong>Inteligencia Artificial (IA)</strong> y{" "}
        <strong>NO estás hablando con una persona real</strong>.{" "}
        <strong>NO te pediré datos personales</strong>; te ayudo con nuestro catálogo de 32 libros y
        busco reseñas literarias en Google con Gemini.
      </div>

      <div ref={boxRef} className="flex flex-1 flex-col gap-3 overflow-y-auto bg-cream p-4">
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-coffee px-4 py-2.5 text-sm leading-snug text-primary-foreground">
              {m.text}
            </div>
          ) : (
            <div key={m.id} className="max-w-[90%] self-start rounded-2xl rounded-bl-sm border border-latte bg-card px-4 py-3 text-sm leading-relaxed text-ink shadow-soft">
              <BotContent reply={m} onOpen={openBook} />
            </div>
          ),
        )}
        {busy && (
          <div className="inline-flex max-w-[85%] items-center gap-2 self-start rounded-2xl rounded-bl-sm border border-latte bg-card px-4 py-2.5 text-sm italic text-muted-foreground shadow-soft">
            <Loader2 className="size-4 animate-spin text-coffee" aria-hidden />
            Minerva está consultando con Gemini…
          </div>
        )}
      </div>

      <div className="flex gap-1.5 overflow-x-auto whitespace-nowrap border-t border-latte bg-sand px-3 py-2">
        {QUICK.map((q) => (
          <button
            key={q.label}
            type="button"
            disabled={busy}
            onClick={() => void ask(q.query)}
            className="rounded-full border border-mocha bg-card px-3 py-1 text-xs font-semibold text-coffee-dark transition-colors hover:border-coffee hover:bg-coffee hover:text-primary-foreground disabled:opacity-50"
          >
            {q.label}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="flex gap-2 border-t border-latte bg-card p-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Pregunta sobre libros o reseñas en Google..."
          autoComplete="off"
          disabled={busy}
          aria-label="Escribe tu consulta literaria"
          className="h-9 flex-1 rounded-full border border-input bg-card px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
        />
        <Button type="submit" variant="coffee" size="sm" className="h-9 px-3" disabled={busy} aria-label="Enviar mensaje a Minerva">
          <Send aria-hidden />
        </Button>
      </form>
    </aside>
  );
}

import { GatewayError, generateChatCompletion } from "@lovable.dev/ai-gateway";

import { BOOKS, CAFE_SEAT_PRICE, formatCOP } from "@/data/books";

export interface MinervaHistoryItem {
  role: "user" | "assistant";
  text: string;
}

export interface MinervaServerResult {
  ok: boolean;
  reply: string;
  suggestedBookIds: number[];
  usedFallback: boolean;
  errorCode?: string;
}

const CATALOG_CONTEXT = BOOKS.map(
  (b) =>
    `[#${b.id}] "${b.title}" — ${b.author} | Género: ${b.genre} | ★ ${b.rating.toFixed(1)} | Compra: ${formatCOP(b.price)} | Préstamo 15d: ${formatCOP(b.loanPrice)} | Sinopsis: ${b.synopsis}`,
).join("\n");

const SYSTEM_PROMPT = `Eres Minerva (!ZoNa Chat!), la asistente literaria de Inteligencia Artificial de Biblioteca Calma & Letras, ubicada en Cl. 16 #55-129, Guayabal, Medellín, Colombia.

REGLAS DE IDENTIDAD Y PRIVACIDAD:
- Eres una Inteligencia Artificial (no una persona real) y nunca pides ni almacenas datos personales (nombre real, correo, teléfono, cédula, dirección). Si el lector comparte datos personales o pregunta si eres humana, recuérdale amablemente que eres una IA y no recopilas datos personales.
- Responde siempre en español cálido, cercano, literario y conciso.

CAPACIDADES:
1. Catálogo local (32 libros disponibles para compra o préstamo en nuestra biblioteca): recomienda títulos, compara libros, filtra por género, estado de ánimo, precios o valoraciones. Cuando recomiendes o menciones un libro de nuestro catálogo, escribe su título exacto.
2. Búsqueda en Google (herramienta google_search activa): cuando te pidan reseñas externas, opiniones de lectores en internet, datos de autores, premios, adaptaciones o libros que NO están en nuestro catálogo de 32 obras, busca en Google y resume de forma clara y útil lo encontrado.
3. Distingue con claridad entre libros disponibles en nuestro catálogo de Biblioteca Calma & Letras y libros o reseñas externos consultados en Google. Si hablan de un libro externo, puedes además sugerir 1 o 2 títulos afines de nuestro catálogo.
4. Café y Lectura: tertulias los sábados de 4:00 p.m. a 6:30 p.m. en nuestra sala jardín (Cl. 16 #55-129, Guayabal), ${formatCOP(CAFE_SEAT_PRICE)} por persona (incluye bebida caliente artesanal, cupos limitados a 15 lectores).
5. Entregas: Retiro en tienda sin costo en 2 horas (Guayabal) o Domicilio ecológico en Medellín y Área Metropolitana en 24 a 48 horas hábiles.

FORMATO:
- Usa párrafos cortos o viñetas breves (máximo ~180 palabras salvo que pidan una reseña detallada).
- Si mencionas reseñas de Google, resume el consenso de los lectores y menciona las fuentes por nombre si corresponde, sin inventar URLs.

CATÁLOGO ACTUAL DE BIBLIOTECA CALMA & LETRAS (32 LIBROS):
${CATALOG_CONTEXT}`;

function extractTextContent(content: unknown): string {
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part === "object" && "text" in part && typeof part.text === "string") {
          return part.text;
        }
        return "";
      })
      .join("")
      .trim();
  }
  return "";
}

function findMentionedBookIds(replyText: string): number[] {
  const normalized = replyText.toLowerCase();
  const ids: number[] = [];
  for (const book of BOOKS) {
    if (normalized.includes(book.title.toLowerCase())) {
      ids.push(book.id);
    }
    if (ids.length >= 4) break;
  }
  return ids;
}

export async function runMinervaGemini(
  message: string,
  history: MinervaHistoryItem[],
): Promise<MinervaServerResult> {
  const trimmedHistory = history.slice(-10).map((item) => ({
    role: item.role,
    content: item.text.slice(0, 1200),
  }));

  try {
    const response = await generateChatCompletion({
      model: "google/gemini-3.8-flash",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...trimmedHistory,
        { role: "user", content: message },
      ],
      tools: [{ type: "google_search" }],
      temperature: 0.7,
    });

    const firstChoice = response.choices?.[0];
    const replyText = extractTextContent(firstChoice?.message?.content);

    if (!replyText) {
      return {
        ok: false,
        reply: "",
        suggestedBookIds: [],
        usedFallback: true,
        errorCode: "empty_response",
      };
    }

    return {
      ok: true,
      reply: replyText,
      suggestedBookIds: findMentionedBookIds(replyText),
      usedFallback: false,
    };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("[Minerva Gemini GatewayError]", {
        code: error.code,
        httpStatus: error.httpStatus,
        outcome: error.outcome,
        ids: error.ids,
      });
      return {
        ok: false,
        reply: "",
        suggestedBookIds: [],
        usedFallback: true,
        errorCode: error.code,
      };
    }
    console.error("[Minerva Gemini unexpected error]", error);
    return {
      ok: false,
      reply: "",
      suggestedBookIds: [],
      usedFallback: true,
      errorCode: "unexpected_error",
    };
  }
}
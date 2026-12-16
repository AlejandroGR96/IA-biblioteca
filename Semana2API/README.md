# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Minerva ↔ Gemini (integración del API)

El chat de Minerva (!ZoNa Chat!) responde con Gemini y puede buscar reseñas en Google.
La llamada al API se hace **solo en el servidor**, sin claves en el código del navegador.

| Archivo | Qué hace |
| --- | --- |
| `src/lib/minerva.server.ts` | Llama al API de Gemini (`generateChatCompletion` de `@lovable.dev/ai-gateway`, modelo `google/gemini-3.8-flash`, `tools: [{ type: "google_search" }]`), con el catálogo de 32 libros como contexto, historial de la conversación y extracción de los títulos mencionados. |
| `src/lib/minerva.functions.ts` | `askMinerva`: servidor (`createServerFn`, método POST) que valida la pregunta y el historial con Zod y devuelve la respuesta. |
| `src/components/site/MinervaChat.tsx` | Interfaz del chat: burbujas, estado "Minerva está consultando…", historial guardado en el navegador, reinicio de conversación y accesos rápidos. |
| `src/lib/minerva.ts` | Respuestas locales de respaldo si el API falla. |
| `src/start.ts` | Middleware de la aplicación (CSRF y token de sesión). |

Para ejecutarlo en local:

```sh
bun install     # o npm install
bun run dev     # o npm run dev
```

La autenticación y la base de datos de lectores vienen de Lovable Cloud; copia
`.env.example` a `.env` y completa los valores de tu proyecto.

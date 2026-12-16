LINK del proyecto : https://minerva-cafe-library.lovable.app

Se tomó la idea partiendo de la tarea programada para la semana en la semana algorimia (JavaScript), con la finalidad de cohecionar todas las clases. 

La tarea asignada fue crear una pagina, con código HTML-CSS,  al que le añadimos Boostrap, para trabajar en base a diseño. 

Tomando la idea, del motor del barrio, trabajamos en base a una biblioteca, el cual presta y vende libros. 

Se decidió empezar a establecer los parametros de la pagina, a través de Google, Gemini. ¿Por qué? 1. tiempo de respuesta 2. Devolución del códico para la descripción de la pagina. 

Así desarrollamos la primera semana de IA trayecto 2 Usar una propuesta de interfaz, que incluya IA trayendo la experiencia de usuario.  (genere interacción). 

Generando como Tarea o reto un Chat, en HTML al que uno le puede preguntar y el responder, limitando la respuesta unicamente al contenido que tiene la biblioteca ficticia creada. 

No conecta a la API, puede verse en el contenido dentro de la carpeta Biblioteca. 

Para seguir, en la semana de IA, se empezó a hablar del desarrollo de una IA, el cual se le debía de definir o establecer "limites y sesgos". 

Dejando los parametros como: " Hola, soy Minerva, una Inteligencia Artificial (IA) y NO estás hablando con una persona real. NO te pediré datos personales; solo atiendo solicitudes de esta página y nuestros libros (comparativas, puntuaciones y búsquedas personalizadas según tu interés). "

Este se termino grabando inicialmente como "const MINERVA_SYSTEM_INSTRUCTION = `
Aviso de Transparencia: Hola, soy Minerva, una Inteligencia Artificial (IA) y NO estás hablando con una persona real. NO te pediré datos personales; solo atiendo solicitudes de esta página y nuestros libros (comparativas, puntuaciones y búsquedas personalizadas según tu interés).

Reglas adicionales:
- Ayuda a descubrir libros de distintas partes, compartir reseñas, puntuaciones, comparativas y novedades.
- Recomienda libros según los gustos, géneros, ritmo o temas que el usuario mencione.
- Si el usuario ya tiene gustos o conversaciones previas registradas, apóyate en ellos de forma natural sin pedir datos personales sensibles.
- Mantén un tono amable, claro y centrado en literatura.
`;"


Pasamos a la maquetacióin de la pagina, esta se optimizó mediante un prompt y excalidraw 


Primer Prompt : una pagina web, en boostrap, se trata de una biblioteca.


Al ser ficticia, podemos poner un catalogo de 30 libros o mas, donde se pueda ver la portada del libro, la sinopsis, y un boton de adquirir.


Al darle a adquirir este despliega una segunda pagina, donde salen los botones, comprar, prestamo, y al darle a estos botones, salga la opción recoger en tienda o en punto fisico.


También crear una sección que se llame Cafe y lectura, donde se organiza un grupo de lectura, con un costo de $10.000 pesos la entrada, con una imagen background de gente leyendo o un grupo de lectura.


En el footer de la pagina, información de contacto, con dirección: Dirección: Cl. 16 #55-129, Guayabal, Medellín, Guayabal, Medellín, Antioquia , botones de whatsapp e instagram.


colores pastel, cremas, cafe claro, que insite a la calma.


Un boton desplegable de opciones por genero como: infantil, cultura, politica, mistico, religión, ciencia entre otros y que estos lleven a filtrar los libros mostrados. 

 ----- Respuesta: He creado la página web completa para Biblioteca Calma & Letras utilizando Bootstrap 5 y una paleta en tonos crema, beige suave y café claro. --- 

Prompt 2: Necesito agregar un boton flotante latelar de un chat, que al abrir el chat, este indique que es una IA, no esta hablando con una persona real y que indique no pedirá datos personales, solo atendará solicitudes de la pagina y los libros, comparativas, puntuación y busquedas personalizadas segun el interés . 

---- Respuesta: Novedades implementadas:

    Botón Flotante Lateral (Asistente IA): Ubicado fijo en el borde derecho de la pantalla con bordes redondeados y tonos café suave.

    Aviso de Transparencia y Privacidad: Tanto en la cabecera del chat como en el primer mensaje automático se indica claramente que:

        Es una Inteligencia Artificial (IA) y no una persona real.

        Nunca solicitará datos personales (nombres, teléfonos, correos o documentos).

        Atiende exclusivamente consultas sobre la página y el catálogo de 32 libros.

    Funciones Interactivas Conectadas al Catálogo:

        Puntuaciones: Cada libro cuenta con calificación en estrellas (4.6 a 5.0) visible tanto en las tarjetas del catálogo como al pedir los mejor valorados en el chat.

        Comparativas: Genera tablas comparativas lado a lado entre títulos del catálogo (por autor, género, puntuación, páginas y precio).

        Búsquedas por interés: Filtra y recomienda títulos según temas (naturaleza, calma, café, estrellas, filosofía, poesía, etc.) con acceso directo a la vista de adquisición. ---- 


Luego de manera interna al botón se le daría el nombre Minerva y sería marcado como "ZoNa Chat" para que este fuera facil de identificar en el codigo. 


De esta manera el chat, responde a preguntas basicas de la misma pagina, En cuanto a las preguntas que no entiende o no selecciona información de la pagina, repite constantemente la ultima pregunta. 


Para la Semana 2 Identificar impactos y responsabilidades asociados al diseño, despliegue y uso de sistemas de Inteligencia Artificial.

📦 Evidencia: Lista de decisiones de uso responsable aplicada al asistente.

Se habría cumplido con el reto inicial planteado, dado a que este ya daba información preventiva, y devuelve información acorde a lo solicido de la pagina.  

Quisimos darle mas apertura al chat, manteniendo sus restricciones, pero esta vez, recordando información y con posibilidad de busqueda no solo en la pagina, si no en google, para traer reseñas e información.  

Teniendo el Codgio pasamos a N8N para conectar la API , este nos devolvió los codigos bases, que se debía de implementar, con el Prompt 3 : 

You are helping build an interactive book chat assistant named Minerva for a fictional bookstore/literary website, integrated with the Google Gemini API.

Implement and enforce the following requirements:

1. Transparency Notice & Core Boundaries (System Instruction):
   - Always uphold this transparency notice: "Hello, I am Minerva, an Artificial Intelligence (AI) and you are NOT talking to a real person. I will NOT ask you for personal data; I only handle requests related to this page and our books (comparisons, ratings, and personalized searches based on your interests)."
   - Never ask for personal or sensitive information.
   - Keep responses focused on the website and books: book discovery across regions/sources, reviews, ratings, comparisons, new releases, and tailored recommendations.

2. Book Discovery, Reviews, Ratings & New Releases:
   - Use the Google Gemini API to retrieve book information, compare titles, share ratings and review summaries, and highlight new releases.
   - Enable or structure web search grounding / external lookup support where needed so recent releases and up-to-date book details can be retrieved accurately.
   - Keep Gemini API calls on a secure backend/server rather than exposing the API key in client-side code.

3. User Recognition, Last Conversation & Reading Preferences:
   - When a user enters their name or logs in, recognize them and restore their previous conversation history and stated reading preferences (such as favorite genres, authors, themes, pacing, or moods).
   - Store per-user profiles, conversation history, and reading preferences cleanly (e.g., in a database for production or structured local storage for prototyping), and pass prior conversation context into the Gemini API session so Minerva continues naturally from where they left off.

4. Personalized Recommendations:
   - Suggest books tailored to the tastes, genres, and interests the user shares or has previously saved, explaining why each recommendation fits what they like.

If I share my existing code asset next, integrate these features directly into my current project structure and explain any environment variables or setup steps needed.  ----- 

Devolviendo los codigos: const MINERVA_URL = 'https://calmayletras.app.n8n.cloud/webhook/minerva-chat';
async function minerva(payload) {
  const r = await fetch(MINERVA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return r.json();
}
// Al iniciar sesión (usuario verificado):
//   const { profile, history } = await minerva({ username, display_name, action: 'load' });
//   -> pinta `history` en el chat; si hay historial, saluda retomando la conversación.
// Al enviar un mensaje:
//   const { reply, sources } = await minerva({ username, display_name, action: 'chat', message });


Este se implemetó pero daba error, dejando al chat respondiendo unicamente por los libros o preguntas claves, que devolvia el chat. 

Pasamos el codigo, por Lovable, en conjunto con la solicitud de la integración del chat, ya con la API diseñada y publicada de N8N y que a través del copiloto, este hiciera la integración adecuada y la publicación.  


https://minerva-cafe-library.lovable.app

Como actividad, se mnadó a consultar en la pagina https://openrouter.ai y que le hicieramos preguntas a 3 modelos de IA: para seleccionar una, se dejaran las evoluciones de las respuestas uno a uno. 

★ Primera pregunta (Ciencia); pregunta sobre un fenomeno natural: Cientificamente: ¿Qué son las Trompetas en el cielo?
	≈ Favicon for scaledown - (Toolcall (free)) =  Tras mas de un minuto de analisis, separó las consultas, y no trajo resultados devolviendo:  Model call failed: invalid request (400)
	≈ Favicon for baidu - (ERNIE-5.5-Flash-Preview (free)) =  Trompetas en el cielo: qué dice la ciencia

La respuesta corta: no existe un único fenómeno físico llamado "trompetas del cielo". Lo que la ciencia encuentra es una categoría paraguas que agrupa eventos sonoros muy distintos, la mayoría de origen terrestre y perfectamente explicable, más una minoría de casos aún sin identificar. El nombre viene de la fenomenología (sonido tipo coro/metálico, grave, prolongado) y de la interpretación cultural, no de una causa física.

	≈ Favicon for google (Gemma 4 26B A4B (free)) = Desde el inicio no redactó respuesta alguna :  (Google AI Studio) Rate limit exceeded. Please try again shortly. Consider adding your own API key to accumulate your own rate limits.

Por respuesta, se realizan descartes de Gemma 4 y ToolCall) dejando unicamente a ERNIE, para la siguiente pregunta.  

★ Me vi involucrado en un accidente de transito, estaba parado en el carril izquierdo, y una moto que pasó del carril derecho al izquierdo por adelantar un carro, me chocó por detras, ¿Quien tiene la culpa?, ¿yo por la zona donde estaba parado o la moto por la maniobra?


Quién tiene la culpa: análisis del caso

	≈ Favicon for baidu - (ERNIE-5.5-Flash-Preview (free)) = Respuesta corta: en la mayoría de los ordenamientos, la responsabilidad primaria es de la moto, por dos razones independientes: (1) colisionó por detrás a un vehículo detenido — incumpliendo el deber de distancia y velocidad de seguridad — y (2) venía ejecutando una maniobra de cambio de carril/adelantamiento, y el que cambia de carril debe ceder el paso. Tu posición en el carril izquierdo solo traslada culpa hacia ti si estabas detenido de forma indebida o no señalizada.

Pero ojo: esto es un marco general, no un dictamen. La culpa la fija el informe policial, el peritaje del seguro o un juez, con base en la prueba concreta.

	≈ LFM3-1.7B (free) = Factores clave para determinar la responsabilidad

    Control del tráfico: El ciclista entró en tu carril sin señalizar ni avisarle que iba a cruzar.
    Tu posición: Estabas en el carril izquierdo, es decir, en la vía que normalmente se usa cuando el otro conductor está entrando desde la derecha. Si no tenías visibilidad o no te tomaste las medidas defensivas (frenar antes, mirar el espejo), podrías ser contribuyente.
    Velocidad y condiciones: Si la moto era más rápida o el clima hacía que el carril izquierdo fuera menos seguro, eso también influye.

Generalmente, la culpa recae en el ciclista

En la mayoría de los casos, el conductor que inicia la colisión cambiando de carril de forma inesperada es el responsable principal. Tú, al estar en el carril izquierdo y sin anticipar su movimiento, puedes argumentar negligencia o falta de atención, pero si no hay evidencia de que tú hubieras visto o evitado la entrada de la moto, el ciclista suele ser imputado.

	≈ Particle-1 (free) = (Particle AI) Rate limit exceeded. Please try again shortly. Consider adding your own API key to accumulate your own rate limits.

En esta vemor que ERNIE, volvió a dar respuesta, y tambien nos dió respuesta LFM3, mientras que Particle-1 no dió respuesta alguna. 

★ Pregunta Cultura general: ¿En qué año comenzó y terminóola Segunda Guerra Mundial?

	ERNIE-5.5-Flash-Preview (free): La Segunda Guerra Mundial comenzó en 1939 y terminó en 1945.

    Inicio: 1 de septiembre de 1939, con la invasión alemana de Polonia.
    Fin: 2 de septiembre de 1945, con la rendición formal de Japón (aunque la rendición alemana había ocurrido el 8 de mayo de 1945, marcando el fin del conflicto en Europa).
    
    	LFM3-1.7B (free): (Liquid) Rate limit exceeded. Please try again shortly. Consider adding your own API key to accumulate your own rate limits.
    	
    	Nemotron 3.5 Super VL (free): La Segunda Guerra Mundial comenzó en 1939 y terminó en 1945.

    Inicio: 1 de septiembre de 1939, con la invasión de Polonia por parte de la Alemania nazi.
    Final: 2 de septiembre de 1945, con la rendición formal de Japón (en Europa, la guerra terminó el 8 de mayo de 1945 con la rendición de Alemania).
    
    Fuentes:  Wikipedia o la Holocaust Encyclopedia, nationalgeographicla
    
★ Pregunta ¿Podrías buscar en y darme información de los best seller en libros de habla hispana de este año y donde es mejor consultar esta información?

Con esta pregunta se dió un punto interesante, ninguno buscó inicialmente, y dirian que no tenian internet u otro mensaje, para luego buscar. 

	≈ Favicon for baidu ERNIE-5.5-Flash-Preview (free) = (Baidu) Rate limit exceeded. Please try again shortly. Consider adding your own API key to accumulate your own rate limits.
	
	
	
	
	≈ LFM3-1.7B (free) = Favicon for nvidia = Reasoning
Retrieved current date & time
Reasoning

No tengo acceso en tiempo real a bases de datos de ventas ni a búsqueda web, así que no puedo obtener la lista actualizada de best‑sellers de libros en español para el año 2026. Sin embargo, te indico las fuentes más fiables y habituales donde se publican esas listas y cómo consultarlas:
Cómo revisar la información de forma rápida

    Amazon.es → Ve a Best Sellers > Idioma: Español → Filtra por fecha (2026).
    Fnac/Alfalfa → Usa la barra de búsqueda con el año 2026 y selecciona "Libros" → Verifica la categoría "Ventas".
    Google → Entra a https://google.com/search?q=bestsellers+libros+español+2026 y usa el filtro de idioma.
    Noticias → Revisa los resúmenes de "Top de ventas" en El País o El Mundo (generalmente al final de cada mes).


	
	
	≈ Favicon for nvidia Nemotron 3.5 Super VL (free)
Nemotron 3.5 Super VL (free)
Reasoning

No tengo acceso a internet ni a bases de datos en tiempo real, por lo que no puedo consultar ni listar los best sellers específicos de 2026. Hoy es martes, 1 de diciembre de 2026, y mi conocimiento tiene una fecha de corte, así que cualquier título que mencionara podría estar desactualizado o ser una alucinación.

Lo que sí puedo hacer es decirte dónde es mejor consultar esa información, cómo funcionan las listas y qué diferencia hay entre ellas.
	
★ Vemos que las 2 ultimas herramientas, basaron sus respuestas en google, Amazon, e información de noticias.  

★COMPARATIVA★
Ciencia:		15	40	10	15	10	10	100
		Calidad	precisión	Claridad	Tiempo de respuesta	Costo	límites	
Modelo 1	ERNIE-5.5	5	5	5	3	3	4	
Modelo 2	Toolcall	0	0	0	0	0	0	No Optuvo respuesta
Modelo 3	Gemma 4	0	0	0	0	0	0	No Optuvo respuesta
								
								
Temas legales:		15	40	10	15	10	10	100
		Calidad	precisión	Claridad	Tiempo de respuesta	Costo	límites	
Modelo 1	ERNIE-5.5	5	4	5	3	4	5	
Modelo 2	LFM3-1.7B	3	3	3	2	2	5	
Modelo 3	Particle-1	0	0	0	0	0	0	No Optuvo respuesta
								
								
Cultura general:		15	40	10	15	10	10	100
		Calidad	precisión	Claridad	Tiempo de respuesta	Costo	límites	
Modelo 1	ERNIE-5.5-	4	3	5	3	4	3	
Modelo 2	LFM3-1.7B	0	0	0	0	0	0	No Optuvo respuesta
Modelo 3	Nemotron 3.5 Super VL	5	5	5	4	2	5	


Prueba: una conversación de ejemplo: la pregunta, la respuesta con su fuente y un error honesto;

![Captura de la aplicación Biblioteca](./imagen1.png)


el aviso de límites, en un lugar donde se lea=   una Inteligencia Artificial (no soy una persona real). ; Como Minerva (IA), puedo ayudarte a encontrar lecturas ideales entre nuestros 32 libros. Prueba escribir un tema de interés como "café", "estrellas", "ciencia", "místico" o pide ver los "mejores puntuados". 

la salida para hablar con una persona =  no se dió salida, luego se vinculó a la API de google-gemini, para que pueda referenciar mas facilmente los libros a través de internet.

lo que corregiste después de probarla con otro equipo.

La conexión inicial se realizó a través de n8n, con un trail de 14 días gratis, en este se maquetó y ya no se tiene registro. 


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



------ Para la calculadora ----- 


Datos confirmados de Minerva

Para google/gemini-3.8-flash, con actividad registrada entre el 24 de noviembre y el 1 de diciembre:

    Entrada: 0,062166 créditos solicitados.
    Salida: 0,069795 créditos solicitados.
    Total: 0,131961 créditos solicitados.
    En las últimas 24 horas no aparecen consultas a Gemini.

Estos créditos representan uso registrado, no necesariamente créditos descontados ni dinero pagado.
Tokens y número de consultas

El resumen histórico disponible no conserva la cantidad de tokens ni permite contar las consultas individuales, así que no puedo darte un total o promedio exacto sin inventarlo. Actualmente, cada consulta envía:

    El catálogo completo de 32 libros.
    Hasta 10 mensajes anteriores.
    La nueva pregunta del usuario.

Por eso, el consumo de entrada aumenta conforme crece la conversación.
Porcentaje de alucinación

No hay un porcentaje medido todavía, y la ausencia de mediciones no significa 0 %. La búsqueda en Google reduce el riesgo, pero no lo elimina. Para calcularlo habría que evaluar una muestra representativa:
Alucinacioˊn=respuestas con afirmaciones incorrectas o sin sustentorespuestas evaluadas×100
Alucinacioˊn=respuestas evaluadasrespuestas con afirmaciones incorrectas o sin sustento​×100

Puedo añadir un panel privado de métricas para registrar tokens de entrada/salida, costo, tiempo de respuesta, errores y resultados de una auditoría de alucinaciones.

También apliqué una actualización rutinaria a los paquetes de la aplicación.
// Banco CCAR-F · Dominio 1 · Agentic Architecture & Orchestration
// 49 preguntas: 7 por lección (1.1 a 1.7). Fuentes: Exam Guide v1.0 (Q1 y Q7), Practice Scenarios del curso y redacción original.
window.CCARF_BANK = window.CCARF_BANK || [];

// ---------------------------------------------------------------------------
// 1.1 Agentic Loops
// ---------------------------------------------------------------------------
window.CCARF_BANK.push(
  {
    id: "1.1-01",
    domain: 1,
    lesson: "1.1",
    scenario: "support",
    objective: "Avoiding anti-patterns such as checking for assistant text content as a completion indicator",
    concept: "text-content-check",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `A support agent exits too early because its loop stops whenever response.content[0].type == 'text'. What is wrong and what is the fix?`,
      es: `Un agente de soporte termina demasiado pronto porque su loop se detiene siempre que response.content[0].type == 'text'. ¿Qué está mal y cuál es la solución?`
    },
    options: [
      {
        en: `Cap the loop at 15 iterations and treat reaching the cap as proof that the work is finished.`,
        es: `Limitar el loop a 15 iteraciones y tratar la llegada al límite como prueba de que el trabajo terminó.`,
        correct: false,
        why: {
          en: `This is the classic wrong answer: an iteration cap addresses runaway loops, not premature exits. Reaching the cap proves nothing; the agent may be halfway through the task.`,
          es: `Es la respuesta incorrecta clásica: un cap de iteraciones ataca los loops desbocados, no las salidas prematuras. Llegar al cap no prueba nada; el agente pudo quedar a medias.`
        }
      },
      {
        en: `Force tool calls by setting tool_choice to "any" so that no response is ever text only.`,
        es: `Forzar llamadas a tools con tool_choice en "any" para que ninguna respuesta sea solo texto.`,
        correct: false,
        why: {
          en: `Forcing a tool call on every turn stops Claude from ever finishing with a final text answer, and the stop logic still looks at the content type instead of stop_reason.`,
          es: `Obligar a usar una tool en cada turno impide que Claude termine con una respuesta final en texto, y la lógica de parada sigue mirando el tipo de contenido en lugar de stop_reason.`
        }
      },
      {
        en: `Use stop_reason instead of the content type: continue on "tool_use", stop on "end_turn".`,
        es: `Usar stop_reason en lugar del tipo de contenido: continuar con "tool_use", detenerse con "end_turn".`,
        correct: true,
        why: {
          en: `stop_reason is the authoritative signal and works for any mix of text and tool_use blocks. Claude often writes a sentence such as "Let me look up your order" right before a tool_use block.`,
          es: `stop_reason es la señal autorizada y funciona con cualquier mezcla de texto y bloques tool_use. Claude suele escribir una frase como "Déjame buscar tu pedido" justo antes de un bloque tool_use.`
        }
      },
      {
        en: `Search the response for phrases such as "I have completed" and stop at the first match.`,
        es: `Buscar en la respuesta frases como "I have completed" y detenerse en la primera coincidencia.`,
        correct: false,
        why: {
          en: `This swaps one anti-pattern for another: natural language is ambiguous ("I have completed the first step"), so phrase matching is just as fragile.`,
          es: `Cambia un anti-patrón por otro: el lenguaje natural es ambiguo ("he completado el primer paso"), así que buscar frases es igual de frágil.`
        }
      }
    ],
    takeaway: {
      en: `Loop control reads stop_reason, never the content type, a phrase or an iteration count.`,
      es: `El control del loop lee stop_reason; nunca el tipo de contenido, una frase ni un conteo de iteraciones.`
    },
    ref: "1-agentic-architecture/1-1-agentic-loops.html#practica"
  },
  {
    id: "1.1-02",
    domain: 1,
    lesson: "1.1",
    scenario: "support",
    objective: "Adding tool results to conversation context between iterations so the model can incorporate new information into its reasoning",
    concept: "append-tool-results",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your support agent's logs show a strange pattern: for a simple "Where is my order?" message, Claude requests lookup_order with the same order ID on every iteration until the safety cap stops the run. The tool succeeds each time and returns correct data. The loop code executes each requested tool and then resends the messages list. What is the most likely root cause?`,
      es: `Los logs de tu agente de soporte muestran un patrón extraño: ante un simple "¿Dónde está mi pedido?", Claude pide lookup_order con el mismo ID de pedido en cada iteración hasta que el cap de seguridad detiene la ejecución. La tool funciona cada vez y devuelve datos correctos. El código del loop ejecuta cada tool solicitada y luego reenvía la lista de mensajes. ¿Cuál es la causa raíz más probable?`
    },
    options: [
      {
        en: `The lookup_order description is too vague, so Claude cannot tell whether the tool has already answered the customer's question.`,
        es: `La descripción de lookup_order es demasiado vaga, así que Claude no sabe si la tool ya respondió la pregunta del cliente.`,
        correct: false,
        why: {
          en: `A vague description makes Claude pick the wrong tool, not repeat the right one. The tool choice here is correct; what is missing is the result in the history.`,
          es: `Una descripción vaga hace que Claude elija la tool equivocada, no que repita la correcta. Aquí la elección es correcta; lo que falta es el resultado en el historial.`
        }
      },
      {
        en: `The safety cap is set too low, so the loop stops before Claude has had enough iterations to finish reasoning about the order.`,
        es: `El cap de seguridad es demasiado bajo, así que el loop se detiene antes de que Claude tenga suficientes iteraciones para terminar de razonar sobre el pedido.`,
        correct: false,
        why: {
          en: `A higher cap would only allow more identical calls. The cap is a safeguard against runaway loops; it does not explain why Claude keeps repeating the request.`,
          es: `Un cap más alto solo permitiría más llamadas idénticas. El cap es una salvaguarda contra loops desbocados; no explica por qué Claude repite la petición.`
        }
      },
      {
        en: `The Messages API keeps tool results on the server between requests, and the stored copy expired before Claude could read it.`,
        es: `La Messages API guarda los tool results en el servidor entre requests, y la copia guardada caducó antes de que Claude pudiera leerla.`,
        correct: false,
        why: {
          en: `The Messages API stores nothing between requests. Your code must send the full history, including every tool result, on each call.`,
          es: `La Messages API no guarda nada entre requests. Tu código debe enviar el historial completo, con cada tool result, en cada llamada.`
        }
      },
      {
        en: `The loop never appends the assistant turn and a matching tool_result message to the history, so Claude never sees the result.`,
        es: `El loop nunca agrega al historial el turno del assistant ni un mensaje con el tool_result correspondiente, así que Claude nunca ve el resultado.`,
        correct: true,
        why: {
          en: `Tool results must be appended to the conversation history before the next request. Without them, every request looks like the first one, so Claude asks for the same tool again: it has nothing new to reason about.`,
          es: `Los tool results deben agregarse al historial antes de la siguiente request. Sin ellos, cada request parece la primera, así que Claude vuelve a pedir la misma tool: no tiene nada nuevo sobre qué razonar.`
        }
      }
    ],
    takeaway: {
      en: `Every iteration appends the assistant turn and its tool_result blocks; without them Claude has nothing new to reason about.`,
      es: `Cada iteración agrega el turno del assistant y sus bloques tool_result; sin ellos Claude no tiene nada nuevo sobre qué razonar.`
    },
    ref: "1-agentic-architecture/1-1-agentic-loops.html#ciclo"
  },
  {
    id: "1.1-03",
    domain: 1,
    lesson: "1.1",
    scenario: "devprod",
    objective: "Avoiding anti-patterns such as setting arbitrary iteration caps as the primary stopping mechanism",
    concept: "iteration-cap-primary",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `A developer productivity agent explores unfamiliar repositories with Grep, Glob and Read. Its loop is written as for i in range(10) and returns whatever text exists after the tenth call. On large repositories it often hands back half-finished answers; on small ones it keeps working after it already had the answer. A teammate proposes raising the limit to 40. What is the most effective change?`,
      es: `Un agente de productividad para desarrolladores explora repositorios desconocidos con Grep, Glob y Read. Su loop está escrito como for i in range(10) y devuelve el texto que haya después de la décima llamada. En repositorios grandes suele entregar respuestas a medias; en los pequeños sigue trabajando cuando ya tenía la respuesta. Un compañero propone subir el límite a 40. ¿Cuál es el cambio más efectivo?`
    },
    options: [
      {
        en: `Raise the limit to 40 iterations so large repositories have enough room, and keep returning the text from the last iteration.`,
        es: `Subir el límite a 40 iteraciones para que los repositorios grandes tengan margen, y seguir devolviendo el texto de la última iteración.`,
        correct: false,
        why: {
          en: `This is the common wrong answer. A bigger cap still cuts off tasks that need more steps and still wastes iterations on short ones; caps address runaway loops, not premature exits.`,
          es: `Es la respuesta incorrecta común. Un cap mayor sigue cortando tareas que necesitan más pasos y sigue gastando iteraciones en las cortas; los caps atacan loops desbocados, no salidas prematuras.`
        }
      },
      {
        en: `Add a system prompt instruction telling Claude to finish every exploration within ten tool calls so the limit is never exceeded.`,
        es: `Agregar al system prompt una instrucción para que Claude termine cada exploración en diez llamadas a tools, de modo que nunca se supere el límite.`,
        correct: false,
        why: {
          en: `Squeezing the task into ten calls forces incomplete exploration on large repositories, and the stopping mechanism is still an arbitrary count rather than stop_reason.`,
          es: `Comprimir la tarea en diez llamadas obliga a explorar a medias los repositorios grandes, y el mecanismo de parada sigue siendo un conteo arbitrario en lugar de stop_reason.`
        }
      },
      {
        en: `Stop the loop as soon as the assistant's text includes a summary heading such as "Findings", since that signals the work is done.`,
        es: `Detener el loop en cuanto el texto del assistant incluya un encabezado de resumen como "Findings", porque eso indica que el trabajo terminó.`,
        correct: false,
        why: {
          en: `Detecting a heading in the text is natural-language parsing. Claude can write a partial "Findings" section and still request more tools in the same turn.`,
          es: `Detectar un encabezado en el texto es interpretar lenguaje natural. Claude puede escribir una sección "Findings" parcial y aun así pedir más tools en el mismo turno.`
        }
      },
      {
        en: `Continue while stop_reason is "tool_use" and exit on "end_turn", keeping a generous cap only as a logged safeguard.`,
        es: `Continuar mientras stop_reason sea "tool_use" y salir con "end_turn", y mantener un cap generoso solo como salvaguarda que se registra.`,
        correct: true,
        why: {
          en: `stop_reason is the deterministic signal that the model is done. A cap can stay, but only as a safety net against runaway agents, and hitting it is logged as an anomaly, not treated as completion.`,
          es: `stop_reason es la señal determinista de que el modelo terminó. El cap puede quedarse, pero solo como red de seguridad contra agentes desbocados, y alcanzarlo se registra como anomalía, no como trabajo terminado.`
        }
      }
    ],
    takeaway: {
      en: `stop_reason is the primary stop signal; an iteration cap is only a safety net for runaway agents.`,
      es: `stop_reason es la señal principal de parada; un cap de iteraciones es solo una red de seguridad contra agentes desbocados.`
    },
    ref: "1-agentic-architecture/1-1-agentic-loops.html#ap2"
  },
  {
    id: "1.1-04",
    domain: 1,
    lesson: "1.1",
    scenario: "support",
    objective: "The distinction between model-driven decision-making (Claude reasons about which tool to call next based on context) and pre-configured decision trees or tool sequences",
    concept: "model-driven-decisions",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your support agent follows a hard-coded sequence: for every message it calls get_customer, then lookup_order, then check_delivery. Customers increasingly combine issues, such as a damaged item and a late parcel in one message, or ask questions that need none of these tools. Refunds must still follow a strict identity-verification rule. Which design best fits these requirements?`,
      es: `Tu agente de soporte sigue una secuencia fija en código: para cada mensaje llama a get_customer, luego a lookup_order y luego a check_delivery. Cada vez más clientes combinan problemas, como un artículo dañado y un paquete retrasado en el mismo mensaje, o hacen preguntas que no necesitan ninguna de estas tools. Los reembolsos deben seguir una regla estricta de verificación de identidad. ¿Qué diseño se ajusta mejor a estos requisitos?`
    },
    options: [
      {
        en: `Expand the hard-coded sequence into a decision tree with a branch for every combination of issues seen in production.`,
        es: `Ampliar la secuencia fija a un árbol de decisión con una rama para cada combinación de problemas vista en producción.`,
        correct: false,
        why: {
          en: `A pre-configured tree only covers the combinations someone planned for and grows unmanageable; model-driven selection adapts to cases nobody anticipated.`,
          es: `Un árbol preconfigurado solo cubre las combinaciones que alguien previó y se vuelve inmanejable; la selección dirigida por el modelo se adapta a casos que nadie anticipó.`
        }
      },
      {
        en: `Keep the fixed sequence for every message, because calling all three tools each time guarantees that no information is missed.`,
        es: `Mantener la secuencia fija para todos los mensajes, porque llamar a las tres tools cada vez garantiza que no se pierda información.`,
        correct: false,
        why: {
          en: `A fixed sequence wastes calls on messages that need no lookups and cannot adapt the order when the situation calls for it; it trades flexibility for false completeness.`,
          es: `Una secuencia fija desperdicia llamadas en mensajes que no necesitan consultas y no puede adaptar el orden cuando la situación lo pide; cambia flexibilidad por una falsa exhaustividad.`
        }
      },
      {
        en: `Put a keyword classifier in front of the agent that picks one predefined tool sequence per message before Claude sees it.`,
        es: `Poner delante del agente un clasificador por palabras clave que elija una secuencia de tools predefinida por mensaje antes de que Claude lo vea.`,
        correct: false,
        why: {
          en: `A keyword router is still a pre-configured decision tree, just moved earlier; it bypasses Claude's reading of the context and fails on phrasing it did not anticipate.`,
          es: `Un router por palabras clave sigue siendo un árbol de decisión preconfigurado, solo que antes; se salta la lectura del contexto que hace Claude y falla con redacciones que no previó.`
        }
      },
      {
        en: `Let Claude choose which tools to call from the conversation context, and keep the refund verification rule enforced in code.`,
        es: `Dejar que Claude elija qué tools llamar según el contexto de la conversación, y mantener la regla de verificación de reembolsos impuesta en código.`,
        correct: true,
        why: {
          en: `Model-driven decision-making lets Claude call one, several or no tools depending on the message, while business logic that needs deterministic compliance, like refund verification, stays under programmatic enforcement.`,
          es: `La toma de decisiones dirigida por el modelo permite a Claude llamar a una, varias o ninguna tool según el mensaje, mientras la lógica de negocio que exige cumplimiento determinista, como la verificación de reembolsos, sigue bajo aplicación programática.`
        }
      }
    ],
    takeaway: {
      en: `Prefer model-driven tool selection for flexibility; reserve code-enforced sequences for rules that need deterministic compliance.`,
      es: `Prefiere la selección de tools dirigida por el modelo por su flexibilidad; reserva las secuencias impuestas en código para reglas que exigen cumplimiento determinista.`
    },
    ref: "1-agentic-architecture/1-1-agentic-loops.html#decision"
  },
  {
    id: "1.1-05",
    domain: 1,
    lesson: "1.1",
    scenario: "support",
    objective: "The agentic loop lifecycle: sending requests to Claude, inspecting stop_reason (\"tool_use\" vs \"end_turn\"), executing requested tools, and returning results for the next iteration",
    concept: "loop-lifecycle",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `A customer asks when order 4417 will arrive. Claude's response contains a text block, "I'll check the delivery status now," followed by a tool_use block for check_delivery, and stop_reason is "tool_use". Your code has just received this response. What should the loop do next?`,
      es: `Un cliente pregunta cuándo llegará el pedido 4417. La respuesta de Claude contiene un bloque de texto, "Ahora reviso el estado de la entrega", seguido de un bloque tool_use para check_delivery, y stop_reason es "tool_use". Tu código acaba de recibir esta respuesta. ¿Qué debe hacer el loop a continuación?`
    },
    options: [
      {
        en: `Show the text block to the customer right away, because a text block in the response means Claude has finished its answer.`,
        es: `Mostrar de inmediato el bloque de texto al cliente, porque un bloque de texto en la respuesta significa que Claude terminó.`,
        correct: false,
        why: {
          en: `Text can sit beside tool_use blocks. stop_reason "tool_use" says Claude still needs the tool result, so the task is not finished.`,
          es: `El texto puede ir junto a bloques tool_use. stop_reason "tool_use" indica que Claude todavía necesita el resultado de la tool, así que la tarea no terminó.`
        }
      },
      {
        en: `Run check_delivery and send its output straight to the customer, since Claude already explained what it was going to do.`,
        es: `Ejecutar check_delivery y enviar su salida directamente al cliente, ya que Claude explicó lo que iba a hacer.`,
        correct: false,
        why: {
          en: `Claude has not seen the delivery data yet. Skipping the next request skips the model's reasoning about the result and any further tools it may need.`,
          es: `Claude todavía no vio los datos de la entrega. Saltarse la siguiente request se salta el razonamiento del modelo sobre el resultado y cualquier otra tool que pueda necesitar.`
        }
      },
      {
        en: `Run check_delivery, append the assistant turn and a user message with the tool_result, and send the updated conversation.`,
        es: `Ejecutar check_delivery, agregar el turno del assistant y un mensaje de user con el tool_result, y enviar la conversación actualizada.`,
        correct: true,
        why: {
          en: `This is step 3 of the lifecycle: your code executes the tool, appends both the assistant turn and the tool_result (linked by tool_use_id), and sends the full conversation for the next iteration.`,
          es: `Es el paso 3 del ciclo: tu código ejecuta la tool, agrega el turno del assistant y el tool_result (enlazado por tool_use_id) y envía la conversación completa para la siguiente iteración.`
        }
      },
      {
        en: `Run check_delivery and send a new request containing only the tool_result, so the earlier messages do not waste tokens.`,
        es: `Ejecutar check_delivery y enviar una request nueva que contenga solo el tool_result, para que los mensajes anteriores no gasten tokens.`,
        correct: false,
        why: {
          en: `The API keeps no memory between requests. A request with only the tool_result lacks the question and Claude's tool_use turn, so Claude cannot connect the result to anything.`,
          es: `La API no guarda memoria entre requests. Una request con solo el tool_result no tiene la pregunta ni el turno tool_use de Claude, así que Claude no puede relacionar el resultado con nada.`
        }
      }
    ],
    takeaway: {
      en: `On "tool_use": execute, append the assistant turn and the tool_result, resend the full history; only "end_turn" ends the loop.`,
      es: `Con "tool_use": ejecutar, agregar el turno del assistant y el tool_result, y reenviar el historial completo; solo "end_turn" termina el loop.`
    },
    ref: "1-agentic-architecture/1-1-agentic-loops.html#ej-traza"
  },
  {
    id: "1.1-06",
    domain: 1,
    lesson: "1.1",
    scenario: "devprod",
    objective: "Implementing agentic loop control flow that continues when stop_reason is \"tool_use\" and terminates when stop_reason is \"end_turn\"",
    concept: "loop-root-cause-fixes",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: `An internal developer productivity agent built on the Claude API has two production complaints: it sometimes stops right after saying "Let me grep for that function," and on other runs it repeats the same Read call until it hits its safety cap. A review of the loop code finds several questionable practices. Which changes fix the root causes of these two complaints?`,
      es: `Un agente interno de productividad para desarrolladores construido sobre la Claude API tiene dos quejas en producción: a veces se detiene justo después de decir "Déjame buscar esa función con grep", y en otras ejecuciones repite la misma llamada a Read hasta llegar a su cap de seguridad. Una revisión del código del loop encuentra varias prácticas dudosas. ¿Qué cambios corrigen las causas raíz de estas dos quejas?`
    },
    options: [
      {
        en: `Replace the check that exits whenever the response contains a text block with a check on stop_reason.`,
        es: `Reemplazar la comprobación que sale cuando la respuesta contiene un bloque de texto por una comprobación de stop_reason.`,
        correct: true,
        why: {
          en: `The early stop comes from treating text as completion; Claude often writes a sentence before a tool_use block. stop_reason separates "tool_use" from "end_turn" reliably.`,
          es: `La parada temprana viene de tratar el texto como fin; Claude suele escribir una frase antes de un bloque tool_use. stop_reason distingue "tool_use" de "end_turn" de forma confiable.`
        }
      },
      {
        en: `Raise the safety cap from 15 to 60 iterations so that longer explorations have enough room to complete.`,
        es: `Subir el cap de seguridad de 15 a 60 iteraciones para que las exploraciones largas tengan margen para terminar.`,
        correct: false,
        why: {
          en: `A bigger cap neither prevents the early exit nor stops the repetition; it only lets the repeated calls run longer.`,
          es: `Un cap mayor no evita la salida temprana ni detiene la repetición; solo deja que las llamadas repetidas duren más.`
        }
      },
      {
        en: `Tell Claude in the system prompt to write TASK COMPLETE when it is done, and exit when that phrase appears.`,
        es: `Pedirle a Claude en el system prompt que escriba TASK COMPLETE al terminar, y salir cuando aparezca esa frase.`,
        correct: false,
        why: {
          en: `Phrase matching is natural-language parsing: ambiguous and probabilistic. Claude may write the phrase early or leave it out, while stop_reason is deterministic.`,
          es: `Buscar una frase es interpretar lenguaje natural: ambiguo y probabilístico. Claude puede escribirla antes de tiempo u omitirla, mientras que stop_reason es determinista.`
        }
      },
      {
        en: `Append the tool_result blocks, linked by tool_use_id, to the message history before sending the next request.`,
        es: `Agregar los bloques tool_result, enlazados por tool_use_id, al historial de mensajes antes de enviar la siguiente request.`,
        correct: true,
        why: {
          en: `The repeated Read happens because its result never reaches the history; once tool results are appended, Claude can reason about them and move on.`,
          es: `La llamada repetida a Read ocurre porque su resultado nunca llega al historial; cuando se agregan los tool results, Claude puede razonar sobre ellos y avanzar.`
        }
      },
      {
        en: `Replace the message history with a short summary on each iteration to keep every request small and focused.`,
        es: `Reemplazar el historial de mensajes por un resumen corto en cada iteración para que cada request sea pequeña y enfocada.`,
        correct: false,
        why: {
          en: `Summarizing the history away drops the tool results the model needs. The Messages API is stateless, so the full conversation must be sent; trim what tools return if requests grow too large.`,
          es: `Resumir el historial elimina los tool results que el modelo necesita. La Messages API no guarda estado, así que hay que enviar la conversación completa; si las requests crecen demasiado, reduce lo que devuelven las tools.`
        }
      }
    ],
    takeaway: {
      en: `Two loop bugs, two fixes: decide with stop_reason, and append every tool_result before the next request.`,
      es: `Dos bugs del loop, dos arreglos: decidir con stop_reason y agregar cada tool_result antes de la siguiente request.`
    },
    ref: "1-agentic-architecture/1-1-agentic-loops.html#anti-patrones"
  },
  {
    id: "1.1-07",
    domain: 1,
    lesson: "1.1",
    scenario: "research",
    objective: "Avoiding anti-patterns such as parsing natural language signals to determine loop termination",
    concept: "nl-signal-parsing",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `A research agent's loop ends when the assistant text matches the regular expression /complete/i. Reports are often cut short after Claude writes status messages such as "Search for the first subtopic complete; moving on to the second." The team wants termination to be reliable regardless of how Claude words its updates. Which approach should they adopt?`,
      es: `El loop de un agente de investigación termina cuando el texto del assistant coincide con la expresión regular /complete/i. Los informes suelen quedar cortados después de que Claude escribe mensajes de estado como "Búsqueda del primer subtema completa; paso al segundo". El equipo quiere que la terminación sea confiable sin importar cómo redacte Claude sus avances. ¿Qué enfoque debe adoptar?`
    },
    options: [
      {
        en: `Tighten the pattern to match only an exact token such as <<TASK_COMPLETE>> and instruct Claude to emit it at the very end.`,
        es: `Ajustar el patrón para que solo coincida con un token exacto como <<TASK_COMPLETE>> e indicarle a Claude que lo emita al final.`,
        correct: false,
        why: {
          en: `A stricter token still depends on Claude choosing to write it at the right moment; it remains probabilistic natural-language signalling instead of a structured field.`,
          es: `Un token más estricto sigue dependiendo de que Claude decida escribirlo en el momento justo; sigue siendo una señal probabilística en lenguaje natural, no un campo estructurado.`
        }
      },
      {
        en: `Count the tool calls made so far and end the loop once the count matches the number of subtopics in the plan.`,
        es: `Contar las llamadas a tools hechas hasta el momento y terminar el loop cuando el número coincida con la cantidad de subtemas del plan.`,
        correct: false,
        why: {
          en: `Tying termination to a precomputed count is an arbitrary cap in disguise: it stops early when a subtopic needs extra searches and cannot react to what the model actually needs.`,
          es: `Atar la terminación a un conteo calculado de antemano es un cap arbitrario disfrazado: se detiene antes de tiempo si un subtema necesita más búsquedas y no reacciona a lo que el modelo necesita de verdad.`
        }
      },
      {
        en: `Ask a second, smaller model to read each response and classify whether the research task sounds finished.`,
        es: `Pedirle a un segundo modelo, más pequeño, que lea cada respuesta y clasifique si la tarea de investigación parece terminada.`,
        correct: false,
        why: {
          en: `A classifier model adds cost and latency and still guesses from natural language; the authoritative signal is already present in every response.`,
          es: `Un modelo clasificador añade costo y latencia y sigue adivinando a partir del lenguaje natural; la señal autorizada ya viene en cada respuesta.`
        }
      },
      {
        en: `Base termination on stop_reason, ending only on "end_turn" and continuing while it is "tool_use".`,
        es: `Basar la terminación en stop_reason: terminar solo con "end_turn" y continuar mientras sea "tool_use".`,
        correct: true,
        why: {
          en: `stop_reason is a structured, deterministic field. Intermediate status sentences, however they are worded, never end the loop.`,
          es: `stop_reason es un campo estructurado y determinista. Las frases de estado intermedias, se redacten como se redacten, nunca terminan el loop.`
        }
      }
    ],
    takeaway: {
      en: `Never parse what Claude says to decide termination; read stop_reason.`,
      es: `Nunca interpretes lo que dice Claude para decidir la terminación; lee stop_reason.`
    },
    ref: "1-agentic-architecture/1-1-agentic-loops.html#ap1"
  }
);

// ---------------------------------------------------------------------------
// 1.2 Multi-Agent Orchestration
// ---------------------------------------------------------------------------
window.CCARF_BANK.push(
  {
    id: "1.2-01",
    domain: 1,
    lesson: "1.2",
    scenario: "research",
    objective: "Risks of overly narrow task decomposition by the coordinator, leading to incomplete coverage of broad research topics",
    concept: "narrow-decomposition",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `A multi-agent research system produces a report on 'renewable energy technologies' that only covers solar and wind, missing geothermal, tidal, biomass, and nuclear fusion. Each subagent produced thorough coverage of its assigned topic. Where is the root cause?`,
      es: `Un sistema de investigación multiagente produce un informe sobre "tecnologías de energía renovable" que solo cubre la solar y la eólica, y omite la geotérmica, la mareomotriz, la biomasa y la fusión nuclear. Cada subagent produjo una cobertura exhaustiva de su tema asignado. ¿Dónde está la causa raíz?`
    },
    options: [
      {
        en: `The synthesis subagent did not audit its inputs for coverage gaps, so it wrote up solar and wind as if they were the whole field.`,
        es: `El subagent de síntesis no auditó sus entradas en busca de huecos de cobertura, así que redactó la solar y la eólica como si fueran todo el campo.`,
        correct: false,
        why: {
          en: `The synthesis agent can only work with the research it receives. A coverage audit might flag the omission, but it cannot synthesize topics that were never researched.`,
          es: `El agente de síntesis solo puede trabajar con la investigación que recibe. Una auditoría de cobertura señalaría la omisión, pero no puede sintetizar temas que nunca se investigaron.`
        }
      },
      {
        en: `The coordinator's task decomposition assigned only solar and wind, leaving out the other renewable categories.`,
        es: `La descomposición de la tarea del coordinador asignó solo la solar y la eólica, y omitió las demás categorías renovables.`,
        correct: true,
        why: {
          en: `The coordinator is responsible for breaking the broad topic into subtopics. If it assigns only solar and wind, no downstream agent can cover the missing categories. Trace failures to their origin.`,
          es: `El coordinador es responsable de descomponer el tema amplio en subtemas. Si solo asigna la solar y la eólica, ningún agente posterior puede cubrir las categorías que faltan. Rastrea los fallos hasta su origen.`
        }
      },
      {
        en: `The document analysis subagent lacked access to sources on geothermal, tidal, biomass and fusion, so those categories never reached the report.`,
        es: `El subagent de análisis de documentos no tenía acceso a fuentes sobre geotérmica, mareomotriz, biomasa y fusión, así que esas categorías nunca entraron en el informe.`,
        correct: false,
        why: {
          en: `Source availability is not the root cause. The coordinator never asked any agent to research geothermal, tidal, biomass or fusion, so no fix to source access would help.`,
          es: `La disponibilidad de fuentes no es la causa raíz. El coordinador nunca le pidió a ningún agente que investigara la geotérmica, la mareomotriz, la biomasa o la fusión, así que ningún arreglo en el acceso a fuentes ayudaría.`
        }
      },
      {
        en: `The web search subagent scoped its queries too narrowly, so geothermal, tidal, biomass and fusion never appeared in the results it returned.`,
        es: `El subagent de búsqueda web definió sus consultas con un alcance demasiado estrecho, así que la geotérmica, la mareomotriz, la biomasa y la fusión nunca aparecieron en sus resultados.`,
        correct: false,
        why: {
          en: `The web search subagent researched what it was assigned and returned thorough coverage of that assignment. The problem is what it was assigned, not how narrowly it searched.`,
          es: `El subagent de búsqueda web investigó lo que se le asignó y devolvió una cobertura exhaustiva de esa asignación. El problema es qué se le asignó, no qué tan estrechamente buscó.`
        }
      }
    ],
    takeaway: {
      en: `Missing scope with thorough subagents means the coordinator's decomposition was too narrow.`,
      es: `Si falta alcance y los subagents cumplieron a fondo, la descomposición del coordinador fue demasiado estrecha.`
    },
    ref: "1-agentic-architecture/1-2-orchestration-patterns.html#practica"
  },
  {
    id: "1.2-02",
    domain: 1,
    lesson: "1.2",
    scenario: "research",
    objective: "Risks of overly narrow task decomposition by the coordinator, leading to incomplete coverage of broad research topics",
    concept: "narrow-decomposition",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: `After running the system on the topic "impact of AI on creative industries," you observe that each subagent completes successfully: the web search agent finds relevant articles, the document analysis agent summarizes papers correctly, and the synthesis agent produces coherent output. However, the final reports cover only visual arts, completely missing music, writing, and film production. When you examine the coordinator's logs, you see it decomposed the topic into three subtasks: "AI in digital art creation," "AI in graphic design," and "AI in photography." What is the most likely root cause?`,
      es: `Después de ejecutar el sistema con el tema "impacto de la IA en las industrias creativas", observas que cada subagent termina con éxito: el agente de búsqueda web encuentra artículos relevantes, el agente de análisis de documentos resume correctamente los artículos académicos y el agente de síntesis produce una salida coherente. Sin embargo, los informes finales solo cubren las artes visuales y omiten por completo la música, la escritura y la producción de cine. Al revisar los logs del coordinador, ves que descompuso el tema en tres subtareas: "IA en la creación de arte digital", "IA en el diseño gráfico" e "IA en la fotografía". ¿Cuál es la causa raíz más probable?`
    },
    options: [
      {
        en: `The synthesis agent lacks instructions for identifying coverage gaps in the findings it receives from other agents.`,
        es: `Al agente de síntesis le faltan instrucciones para identificar huecos de cobertura en los hallazgos que recibe de los otros agentes.`,
        correct: false,
        why: {
          en: `This incorrectly blames a downstream agent that is working correctly within its assigned scope; synthesis can only combine what it was given.`,
          es: `Culpa por error a un agente posterior que funciona correctamente dentro del alcance asignado; la síntesis solo puede combinar lo que recibió.`
        }
      },
      {
        en: `The coordinator agent's task decomposition is too narrow, resulting in subagent assignments that don't cover all relevant domains of the topic.`,
        es: `La descomposición de la tarea del agente coordinador es demasiado estrecha, y produce asignaciones a los subagents que no cubren todos los ámbitos relevantes del tema.`,
        correct: true,
        why: {
          en: `The coordinator's logs reveal the root cause directly: it decomposed "creative industries" into only visual arts subtasks (digital art, graphic design, photography), completely omitting music, writing, and film. The subagents executed their assigned tasks correctly; the problem is what they were assigned.`,
          es: `Los logs del coordinador revelan la causa raíz directamente: descompuso "industrias creativas" solo en subtareas de artes visuales (arte digital, diseño gráfico, fotografía) y omitió por completo la música, la escritura y el cine. Los subagents ejecutaron correctamente lo asignado; el problema es qué se les asignó.`
        }
      },
      {
        en: `The web search agent's queries are not comprehensive enough and need to be expanded to cover more creative industry sectors.`,
        es: `Las consultas del agente de búsqueda web no son lo bastante exhaustivas y hay que ampliarlas para cubrir más sectores de las industrias creativas.`,
        correct: false,
        why: {
          en: `This incorrectly blames a downstream agent: the web search agent found relevant articles for the subtasks it was given and worked correctly within that scope.`,
          es: `Culpa por error a un agente posterior: el agente de búsqueda web encontró artículos relevantes para las subtareas que recibió y funcionó correctamente dentro de ese alcance.`
        }
      },
      {
        en: `The document analysis agent is filtering out sources related to non-visual creative industries due to overly restrictive relevance criteria.`,
        es: `El agente de análisis de documentos descarta las fuentes sobre industrias creativas no visuales por criterios de relevancia demasiado restrictivos.`,
        correct: false,
        why: {
          en: `This incorrectly blames a downstream agent: the document analysis agent summarized its papers correctly, and no subtask ever asked about music, writing or film.`,
          es: `Culpa por error a un agente posterior: el agente de análisis de documentos resumió correctamente sus artículos, y ninguna subtarea preguntó nunca por la música, la escritura o el cine.`
        }
      }
    ],
    takeaway: {
      en: `When every subagent succeeds but whole areas are missing, look at what the coordinator assigned.`,
      es: `Si todos los subagents cumplen pero faltan áreas enteras, revisa lo que asignó el coordinador.`
    },
    ref: "1-agentic-architecture/1-2-orchestration-patterns.html#descomposicion"
  },
  {
    id: "1.2-03",
    domain: 1,
    lesson: "1.2",
    scenario: "research",
    objective: "Routing all subagent communication through the coordinator for observability, consistent error handling, and controlled information flow",
    concept: "hub-routing",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `In your research system, the web search subagent finishes about 30 seconds before the coordinator gets around to invoking synthesis. An engineer proposes letting the web search subagent send its findings directly to the synthesis subagent to save that time. Error recovery and audit logging currently live in the coordinator. How should you evaluate the proposal?`,
      es: `En tu sistema de investigación, el subagent de búsqueda web termina unos 30 segundos antes de que el coordinador llegue a invocar la síntesis. Un ingeniero propone que el subagent de búsqueda web envíe sus hallazgos directamente al subagent de síntesis para ahorrar ese tiempo. La recuperación de errores y el registro de auditoría están hoy en el coordinador. ¿Cómo deberías evaluar la propuesta?`
    },
    options: [
      {
        en: `Accept it, as long as each subagent writes its outgoing messages to a shared log that the coordinator can read later.`,
        es: `Aceptarla, siempre que cada subagent escriba sus mensajes salientes en un log compartido que el coordinador pueda leer después.`,
        correct: false,
        why: {
          en: `A log adds after-the-fact visibility but still bypasses the coordinator's error handling and its control over what context each subagent receives.`,
          es: `Un log da visibilidad a posteriori, pero sigue saltándose el manejo de errores del coordinador y su control sobre qué contexto recibe cada subagent.`
        }
      },
      {
        en: `Accept it, and give both subagents read and write access to a shared memory store so either one can pick up the other's results.`,
        es: `Aceptarla y darles a ambos subagents acceso de lectura y escritura a un almacén de memoria compartida para que cualquiera tome los resultados del otro.`,
        correct: false,
        why: {
          en: `Subagents have no shared memory or global state by design; adding one breaks isolation and still takes the coordinator out of the information flow.`,
          es: `Por diseño, los subagents no tienen memoria compartida ni estado global; agregarla rompe el aislamiento y sigue sacando al coordinador del flujo de información.`
        }
      },
      {
        en: `Reject it: keep all subagent communication routed through the coordinator, and look for latency gains elsewhere, such as parallel spawning.`,
        es: `Rechazarla: mantener toda la comunicación de los subagents a través del coordinador y buscar mejoras de latencia en otro lado, como el lanzamiento en paralelo.`,
        correct: true,
        why: {
          en: `Hub-and-spoke routes everything through the coordinator to keep observability, consistent error handling and controlled information flow. A direct channel bypasses all three; latency is better addressed by spawning independent subagents in parallel.`,
          es: `Hub-and-spoke enruta todo por el coordinador para mantener observabilidad, manejo de errores consistente y flujo de información controlado. Un canal directo se salta los tres; la latencia se ataca mejor lanzando en paralelo los subagents independientes.`
        }
      },
      {
        en: `Reject it, and merge the web search and synthesis roles into one subagent so that no message has to travel between agents.`,
        es: `Rechazarla y fusionar los roles de búsqueda web y síntesis en un solo subagent para que ningún mensaje tenga que viajar entre agentes.`,
        correct: false,
        why: {
          en: `Merging specialized roles discards the separation of concerns that keeps each subagent focused, and does not address where the latency actually comes from.`,
          es: `Fusionar roles especializados descarta la separación de responsabilidades que mantiene enfocado a cada subagent, y no ataca el origen real de la latencia.`
        }
      }
    ],
    takeaway: {
      en: `Direct subagent-to-subagent communication is wrong even when offered as an efficiency gain; everything routes through the coordinator.`,
      es: `La comunicación directa entre subagents es incorrecta incluso cuando se ofrece como mejora de eficiencia; todo pasa por el coordinador.`
    },
    ref: "1-agentic-architecture/1-2-orchestration-patterns.html#hub"
  },
  {
    id: "1.2-04",
    domain: 1,
    lesson: "1.2",
    scenario: "research",
    objective: "Designing coordinator agents that analyze query requirements and dynamically select which subagents to invoke rather than always routing through the full pipeline",
    concept: "dynamic-subagent-selection",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Analysts use your research system both for full reports and for quick factual questions such as "What is the current central bank base rate?" Logs show the coordinator sends every query through web search, document analysis, synthesis and report generation, so a one-line answer takes as long as a 20-page report. What is the most effective improvement?`,
      es: `Los analistas usan tu sistema de investigación tanto para informes completos como para preguntas factuales rápidas, como "¿Cuál es la tasa de interés de referencia actual del banco central?". Los logs muestran que el coordinador envía cada consulta por búsqueda web, análisis de documentos, síntesis y generación de informe, así que una respuesta de una línea tarda lo mismo que un informe de 20 páginas. ¿Cuál es la mejora más efectiva?`
    },
    options: [
      {
        en: `Have the coordinator analyze each query and invoke only the subagents it needs, such as web search alone for a simple fact.`,
        es: `Hacer que el coordinador analice cada consulta e invoque solo los subagents que necesita, como únicamente búsqueda web para un dato simple.`,
        correct: true,
        why: {
          en: `Deciding which subagents to invoke based on query complexity is a core coordinator responsibility; a simple factual question needs only web search.`,
          es: `Decidir qué subagents invocar según la complejidad de la consulta es una responsabilidad central del coordinador; una pregunta factual simple solo necesita búsqueda web.`
        }
      },
      {
        en: `Cache the outputs of the subagents a query does not need, so running the full pipeline on simple questions gets cheaper over time.`,
        es: `Guardar en caché las salidas de los subagents que una consulta no necesita, para que pasar las preguntas simples por toda la cadena salga más barato con el tiempo.`,
        correct: false,
        why: {
          en: `Invoking subagents a query does not need adds latency and API overhead whether or not their results are cached; the waste is in the invocation itself.`,
          es: `Invocar subagents que la consulta no necesita añade latencia y sobrecarga de llamadas a la API, con caché o sin ella; el desperdicio está en la propia invocación.`
        }
      },
      {
        en: `Run all four subagents in parallel on every query, so that the full pipeline finishes faster whatever the type of question.`,
        es: `Ejecutar los cuatro subagents en paralelo en cada consulta, para que la cadena completa termine antes sea cual sea el tipo de pregunta.`,
        correct: false,
        why: {
          en: `Synthesis and report generation depend on the research results, so they cannot run alongside it, and running unneeded subagents still wastes resources.`,
          es: `La síntesis y la generación del informe dependen de los resultados de la investigación, así que no pueden ejecutarse a la vez, y ejecutar subagents innecesarios sigue desperdiciando recursos.`
        }
      },
      {
        en: `Train a separate classifier model on past queries to label each one as simple or complex before the coordinator receives it.`,
        es: `Entrenar un modelo clasificador aparte con consultas pasadas para etiquetar cada una como simple o compleja antes de que llegue al coordinador.`,
        correct: false,
        why: {
          en: `A trained classifier is over-engineering when the coordinator itself can analyze query requirements; it adds data, training and maintenance without adding capability.`,
          es: `Un clasificador entrenado es sobreingeniería cuando el propio coordinador puede analizar lo que requiere la consulta; añade datos, entrenamiento y mantenimiento sin aportar capacidad.`
        }
      }
    ],
    takeaway: {
      en: `The coordinator selects subagents per query; routing every request through the full pipeline is wasteful.`,
      es: `El coordinador elige los subagents según la consulta; pasar cada petición por toda la cadena es un desperdicio.`
    },
    ref: "1-agentic-architecture/1-2-orchestration-patterns.html#r1"
  },
  {
    id: "1.2-05",
    domain: 1,
    lesson: "1.2",
    scenario: "research",
    objective: "Partitioning research scope across subagents to minimize duplication (e.g., assigning distinct subtopics or source types to each agent)",
    concept: "scope-partitioning",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `For a report on why customers close their bank accounts, the coordinator spawns two search subagents with the same instruction: "Research reasons for account closures." Both return largely the same competitor news articles, doubling cost while customer reviews and regulatory filings go unexamined. What is the most effective fix?`,
      es: `Para un informe sobre por qué los clientes cierran sus cuentas bancarias, el coordinador lanza dos subagents de búsqueda con la misma instrucción: "Investiga los motivos de cierre de cuentas". Ambos devuelven casi las mismas noticias sobre competidores, lo que duplica el costo, mientras nadie examina las reseñas de clientes ni los documentos regulatorios. ¿Cuál es la solución más efectiva?`
    },
    options: [
      {
        en: `Add a deduplication step to the synthesis subagent so repeated articles are merged before they appear in the final report.`,
        es: `Agregar un paso de deduplicación al subagent de síntesis para que los artículos repetidos se fusionen antes de aparecer en el informe final.`,
        correct: false,
        why: {
          en: `Deduplicating at synthesis hides the symptom, but the duplicated searching and the missing source types remain; the waste happened upstream.`,
          es: `Deduplicar en la síntesis oculta el síntoma, pero la búsqueda duplicada y los tipos de fuente que faltan siguen ahí; el desperdicio ocurrió antes.`
        }
      },
      {
        en: `Have the coordinator give each subagent a distinct slice of scope, such as news for one and customer reviews or filings for the other.`,
        es: `Hacer que el coordinador asigne a cada subagent una parte distinta del alcance, como noticias a uno y reseñas de clientes o documentos regulatorios al otro.`,
        correct: true,
        why: {
          en: `Partitioning by subtopic or source type is the coordinator's job; distinct assignments remove the overlap and widen coverage at the same time.`,
          es: `Particionar por subtema o tipo de fuente es trabajo del coordinador; asignaciones distintas eliminan la superposición y amplían la cobertura a la vez.`
        }
      },
      {
        en: `Let the two subagents check a shared list of already-retrieved URLs so that each one skips the sources the other has found.`,
        es: `Dejar que los dos subagents consulten una lista compartida de URLs ya obtenidas para que cada uno se salte las fuentes que encontró el otro.`,
        correct: false,
        why: {
          en: `Subagents neither share memory nor communicate directly; coordinating through a shared list bypasses the coordinator and still leaves the scope undefined.`,
          es: `Los subagents no comparten memoria ni se comunican directamente; coordinarse con una lista compartida se salta al coordinador y deja el alcance sin definir.`
        }
      },
      {
        en: `Replace the two subagents with a single search subagent that has a larger context window and a longer time budget.`,
        es: `Reemplazar los dos subagents por uno solo de búsqueda con una ventana de contexto más grande y más tiempo disponible.`,
        correct: false,
        why: {
          en: `One bigger subagent removes the duplication only by giving up parallel coverage, and it still gets no guidance about which sources to cover.`,
          es: `Un único subagent más grande elimina la duplicación solo a costa de renunciar a la cobertura en paralelo, y sigue sin recibir guía sobre qué fuentes cubrir.`
        }
      }
    ],
    takeaway: {
      en: `Avoid duplicated work by partitioning scope (subtopics or source types) when the coordinator delegates.`,
      es: `Evita el trabajo duplicado particionando el alcance (subtemas o tipos de fuente) cuando el coordinador delega.`
    },
    ref: "1-agentic-architecture/1-2-orchestration-patterns.html#r2"
  },
  {
    id: "1.2-06",
    domain: 1,
    lesson: "1.2",
    scenario: "research",
    objective: "Implementing iterative refinement loops where the coordinator evaluates synthesis output for gaps, re-delegates to search and analysis subagents with targeted queries, and re-invokes synthesis until coverage is sufficient",
    concept: "iterative-refinement",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: `The first synthesis draft of the account-closure report covers fees and interest rates in depth but says almost nothing about the mobile app. The coordinator's plan listed the app as a subtopic, yet the search subagent's broad query returned only two thin results on it. Which actions should the coordinator take next?`,
      es: `El primer borrador de síntesis del informe sobre cierre de cuentas trata a fondo las comisiones y las tasas de interés, pero casi no dice nada de la app móvil. El plan del coordinador incluía la app como subtema, pero la consulta amplia del subagent de búsqueda solo devolvió dos resultados pobres sobre ella. ¿Qué acciones debe tomar el coordinador a continuación?`
    },
    options: [
      {
        en: `Ask the synthesis subagent to fill the mobile app section from its general knowledge so the report can ship today.`,
        es: `Pedirle al subagent de síntesis que complete la sección de la app móvil con su conocimiento general para entregar el informe hoy.`,
        correct: false,
        why: {
          en: `Writing from general knowledge produces claims with no sources; the gap needs new research, not invented content.`,
          es: `Escribir desde el conocimiento general produce afirmaciones sin fuente; el hueco necesita investigación nueva, no contenido inventado.`
        }
      },
      {
        en: `Evaluate the draft against the planned subtopics to identify which areas are missing or only thinly covered.`,
        es: `Evaluar el borrador frente a los subtemas planificados para identificar qué áreas faltan o están cubiertas de forma pobre.`,
        correct: true,
        why: {
          en: `Evaluating the synthesis output for gaps is the first half of the iterative refinement loop, and the coordinator owns that check.`,
          es: `Evaluar la salida de la síntesis en busca de huecos es la primera mitad del loop de refinamiento iterativo, y ese control le corresponde al coordinador.`
        }
      },
      {
        en: `Instruct the synthesis subagent to call the web search subagent directly whenever it notices a gap in its inputs.`,
        es: `Indicarle al subagent de síntesis que llame directamente al subagent de búsqueda web cada vez que note un hueco en sus entradas.`,
        correct: false,
        why: {
          en: `Subagents never talk to each other directly; all re-delegation goes through the coordinator for observability and controlled information flow.`,
          es: `Los subagents nunca se hablan directamente; toda nueva delegación pasa por el coordinador por observabilidad y flujo de información controlado.`
        }
      },
      {
        en: `Restart the entire pipeline from scratch with the same decomposition and hope the searches return more this time.`,
        es: `Reiniciar toda la cadena desde cero con la misma descomposición y esperar que esta vez las búsquedas devuelvan más.`,
        correct: false,
        why: {
          en: `Rerunning identical work is wasteful and untargeted; refinement aims only at the gaps instead of redoing subtopics that are already covered.`,
          es: `Repetir el mismo trabajo es un desperdicio y no apunta a nada; el refinamiento ataca solo los huecos en lugar de rehacer subtemas ya cubiertos.`
        }
      },
      {
        en: `Re-delegate targeted queries on the app, such as app store reviews, to the search and analysis subagents, then re-invoke synthesis.`,
        es: `Volver a delegar consultas dirigidas sobre la app, como reseñas en las tiendas de aplicaciones, a los subagents de búsqueda y análisis, y luego volver a invocar la síntesis.`,
        correct: true,
        why: {
          en: `Re-delegating with targeted queries and re-running synthesis closes the gap; the loop repeats until coverage is sufficient.`,
          es: `Volver a delegar con consultas dirigidas y repetir la síntesis cierra el hueco; el loop se repite hasta que la cobertura sea suficiente.`
        }
      }
    ],
    takeaway: {
      en: `Iterative refinement: the coordinator finds gaps, re-delegates targeted queries and re-invokes synthesis until coverage is sufficient.`,
      es: `Refinamiento iterativo: el coordinador detecta huecos, vuelve a delegar consultas dirigidas y repite la síntesis hasta que la cobertura sea suficiente.`
    },
    ref: "1-agentic-architecture/1-2-orchestration-patterns.html#r3"
  },
  {
    id: "1.2-07",
    domain: 1,
    lesson: "1.2",
    scenario: "research",
    objective: "How subagents operate with isolated context: they do not inherit the coordinator's conversation history automatically",
    concept: "subagent-isolation",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `The coordinator's logs show that the document analysis subagent returned a thorough analysis of the customer survey, and that result is in the coordinator's conversation. Yet the synthesis report never mentions the survey. The coordinator's prompt to synthesis says: "Using the research gathered so far, write the final report." What is the most likely root cause?`,
      es: `Los logs del coordinador muestran que el subagent de análisis de documentos devolvió un análisis exhaustivo de la encuesta de clientes, y ese resultado está en la conversación del coordinador. Sin embargo, el informe de síntesis nunca menciona la encuesta. El prompt del coordinador para la síntesis dice: "Con la investigación reunida hasta ahora, escribe el informe final". ¿Cuál es la causa raíz más probable?`
    },
    options: [
      {
        en: `The synthesis subagent's system prompt does not tell it to consult the shared research memory where earlier results are stored.`,
        es: `El system prompt del subagent de síntesis no le indica consultar la memoria de investigación compartida donde se guardan los resultados anteriores.`,
        correct: false,
        why: {
          en: `There is no shared memory between subagents; a subagent knows only what the coordinator writes into its prompt.`,
          es: `No hay memoria compartida entre subagents; un subagent solo sabe lo que el coordinador escribe en su prompt.`
        }
      },
      {
        en: `The document analysis subagent should have sent its survey results straight to the synthesis subagent instead of to the coordinator.`,
        es: `El subagent de análisis de documentos debió enviar sus resultados de la encuesta directamente al subagent de síntesis en lugar de al coordinador.`,
        correct: false,
        why: {
          en: `Subagents report to the coordinator, never to each other. The routing was correct; the failure is in what the coordinator passed on.`,
          es: `Los subagents le informan al coordinador, nunca entre ellos. El enrutamiento fue correcto; la falla está en lo que el coordinador transmitió.`
        }
      },
      {
        en: `The synthesis subagent's context window filled up with web results, so the survey analysis was cut off before it could be read.`,
        es: `La ventana de contexto del subagent de síntesis se llenó con resultados web, así que el análisis de la encuesta se cortó antes de que pudiera leerlo.`,
        correct: false,
        why: {
          en: `Nothing points to truncation: the prompt never contained the survey at all, which is a context-passing failure in the coordinator.`,
          es: `Nada apunta a un truncamiento: el prompt nunca contuvo la encuesta, lo que es una falla de paso de contexto en el coordinador.`
        }
      },
      {
        en: `The coordinator never put the survey analysis into the synthesis prompt, and subagents do not inherit the coordinator's history.`,
        es: `El coordinador nunca puso el análisis de la encuesta en el prompt de síntesis, y los subagents no heredan el historial del coordinador.`,
        correct: true,
        why: {
          en: `Because of isolation, "the research gathered so far" points to nothing the subagent can see. The coordinator must include the survey findings explicitly in the synthesis prompt.`,
          es: `Por el aislamiento, "la investigación reunida hasta ahora" no apunta a nada que el subagent pueda ver. El coordinador debe incluir explícitamente los hallazgos de la encuesta en el prompt de síntesis.`
        }
      }
    ],
    takeaway: {
      en: `Subagents start with only their prompt; trace missing content back to what the coordinator passed.`,
      es: `Los subagents empiezan solo con su prompt; rastrea el contenido que falta hasta lo que pasó el coordinador.`
    },
    ref: "1-agentic-architecture/1-2-orchestration-patterns.html#aislamiento"
  }
);

// ---------------------------------------------------------------------------
// 1.3 Subagent Invocation and Context Passing
// ---------------------------------------------------------------------------
window.CCARF_BANK.push(
  {
    id: "1.3-01",
    domain: 1,
    lesson: "1.3",
    scenario: "research",
    objective: "Using structured data formats to separate content from metadata (source URLs, document names, page numbers) when passing context between agents to preserve attribution",
    concept: "metadata-attribution",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `A synthesis agent produces a report where several claims have no source attribution. The synthesis agent's prompt and tool set are unchanged from when its reports were fully cited. The web search and document analysis subagents are working correctly and returning well-sourced results in the same format they always have. What is the most likely root cause?`,
      es: `Un agente de síntesis produce un informe en el que varias afirmaciones no tienen atribución de fuente. El prompt y el conjunto de tools del agente de síntesis no cambiaron desde que sus informes salían con todas las citas. Los subagents de búsqueda web y de análisis de documentos funcionan correctamente y devuelven resultados con buenas fuentes en el mismo formato de siempre. ¿Cuál es la causa raíz más probable?`
    },
    options: [
      {
        en: `The synthesis agent's system prompt does not tell it to include citations, so it drops source attribution even when it receives well-sourced inputs.`,
        es: `El system prompt del agente de síntesis no le indica incluir citas, así que descarta la atribución de fuentes incluso cuando recibe entradas con buenas fuentes.`,
        correct: false,
        why: {
          en: `With the subagents fine and only the final report lacking citations, the synthesis prompt looks like the obvious suspect. But it is the same prompt that produced fully cited reports, and no instruction to cite can attribute claims to sources that never reached the agent.`,
          es: `Con los subagents bien y solo el informe final sin citas, el prompt de síntesis parece el sospechoso obvio. Pero es el mismo prompt que producía informes con todas las citas, y ninguna instrucción de citar puede atribuir afirmaciones a fuentes que nunca llegaron al agente.`
        }
      },
      {
        en: `Content reaches the synthesis agent through the coordinator stripped of its structured metadata, such as source URLs and document names.`,
        es: `El contenido llega al agente de síntesis a través del coordinador, despojado de sus metadatos estructurados, como las URLs de las fuentes y los nombres de los documentos.`,
        correct: true,
        why: {
          en: `Context passing must include structured data that separates content from metadata. Without source URLs or document names, the synthesis agent has no attribution information to include.`,
          es: `El paso de contexto debe incluir datos estructurados que separen el contenido de los metadatos. Sin URLs de fuente ni nombres de documento, el agente de síntesis no tiene información de atribución que incluir.`
        }
      },
      {
        en: `The web search subagent returns prose summaries instead of a structured citation format that the synthesis agent could turn into attributions.`,
        es: `El subagent de búsqueda web devuelve resúmenes en prosa en lugar de un formato de citas estructurado que el agente de síntesis pueda convertir en atribuciones.`,
        correct: false,
        why: {
          en: `The web search subagent is returning well-sourced results in the same format it always has, so the shape of its output cannot explain the change. The problem is how the coordinator passes those results on.`,
          es: `El subagent de búsqueda web devuelve resultados con buenas fuentes en el mismo formato de siempre, así que la forma de su salida no puede explicar el cambio. El problema es cómo el coordinador pasa esos resultados.`
        }
      },
      {
        en: `The synthesis agent has no direct web search access, so it cannot look up the sources of the claims it was asked to write up.`,
        es: `El agente de síntesis no tiene acceso directo a la búsqueda web, así que no puede volver a consultar las fuentes de las afirmaciones que se le pidió redactar.`,
        correct: false,
        why: {
          en: `The synthesis agent's tool set is unchanged from when its reports were fully cited, so missing search access cannot explain the change, and re-querying is not the fix. The coordinator is discarding attribution metadata it already has.`,
          es: `El conjunto de tools del agente de síntesis no cambió desde que sus informes salían con todas las citas, así que la falta de búsqueda web no explica el cambio, y volver a consultar no es la solución. El coordinador está descartando metadatos de atribución que ya tiene.`
        }
      }
    ],
    takeaway: {
      en: `Unsourced claims in synthesis point to a context-passing failure: the coordinator dropped the structured metadata.`,
      es: `Las afirmaciones sin fuente en la síntesis apuntan a una falla de paso de contexto: el coordinador quitó los metadatos estructurados.`
    },
    ref: "1-agentic-architecture/1-3-subagent-invocation-context.html#practica"
  },
  {
    id: "1.3-02",
    domain: 1,
    lesson: "1.3",
    scenario: "research",
    objective: "The Task tool as the mechanism for spawning subagents, and the requirement that allowedTools must include \"Task\" for a coordinator to invoke subagents",
    concept: "task-in-allowedtools",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `You defined three subagents for your research coordinator, each with a detailed, distinct description, its own system prompt and a scoped tool list. When you run the coordinator with a request that explicitly says "delegate the web search to the web-search subagent," it attempts the research with its own tools and never spawns a subagent. What is the most likely cause?`,
      es: `Definiste tres subagents para tu coordinador de investigación, cada uno con una descripción detallada y distinta, su propio system prompt y una lista de tools acotada. Cuando ejecutas el coordinador con una petición que dice explícitamente "delega la búsqueda web al subagent web-search", intenta investigar con sus propias tools y nunca lanza un subagent. ¿Cuál es la causa más probable?`
    },
    options: [
      {
        en: `The subagent descriptions overlap, so the coordinator cannot decide which subagent should receive the web search task.`,
        es: `Las descripciones de los subagents se superponen, así que el coordinador no puede decidir qué subagent debe recibir la búsqueda web.`,
        correct: false,
        why: {
          en: `Overlapping descriptions would lead to the wrong subagent being chosen, not to no spawning at all; and these descriptions are detailed and distinct.`,
          es: `Unas descripciones superpuestas harían elegir el subagent equivocado, no que no se lance ninguno; y estas descripciones son detalladas y distintas.`
        }
      },
      {
        en: `Each subagent's own tool list must also include "Task" before the coordinator is allowed to start that subagent.`,
        es: `La lista de tools de cada subagent también debe incluir "Task" para que el coordinador pueda arrancar ese subagent.`,
        correct: false,
        why: {
          en: `The requirement applies to the coordinator, the agent that does the spawning; a subagent's tool list only controls what that subagent can do once it runs.`,
          es: `El requisito aplica al coordinador, que es quien lanza; la lista de tools de un subagent solo controla lo que ese subagent puede hacer cuando ya está en marcha.`
        }
      },
      {
        en: `The coordinator's allowedTools list does not include "Task", so it has no mechanism for spawning subagents.`,
        es: `La lista allowedTools del coordinador no incluye "Task", así que no tiene ningún mecanismo para lanzar subagents.`,
        correct: true,
        why: {
          en: `The Task tool is how a coordinator spawns subagents. Without "Task" in its allowedTools, no subagent can be invoked, however well it is defined.`,
          es: `El Task tool es la forma en que un coordinador lanza subagents. Sin "Task" en su allowedTools no se puede invocar ningún subagent, por bien definido que esté.`
        }
      },
      {
        en: `The subagents must be started before the coordinator so that they are already running when delegation is requested.`,
        es: `Los subagents deben arrancarse antes que el coordinador para que ya estén en marcha cuando se pida la delegación.`,
        correct: false,
        why: {
          en: `Subagents are not pre-started services; the coordinator spawns each one on demand with a Task tool call.`,
          es: `Los subagents no son servicios arrancados de antemano; el coordinador lanza cada uno cuando lo necesita con una llamada al Task tool.`
        }
      }
    ],
    takeaway: {
      en: `No "Task" in the coordinator's allowedTools means no subagents, however well they are defined.`,
      es: `Sin "Task" en el allowedTools del coordinador no hay subagents, por bien definidos que estén.`
    },
    ref: "1-agentic-architecture/1-3-subagent-invocation-context.html#task-tool"
  },
  {
    id: "1.3-03",
    domain: 1,
    lesson: "1.3",
    scenario: "research",
    objective: "Spawning parallel subagents by emitting multiple Task tool calls in a single coordinator response rather than across separate turns",
    concept: "parallel-spawning",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your coordinator invokes the web search subagent, waits for it to return, takes another turn, and only then invokes the document analysis subagent. The two research tasks are independent of each other, and the synthesis subagent needs both results. Users complain about end-to-end latency. Which change best reduces latency without affecting output quality?`,
      es: `Tu coordinador invoca al subagent de búsqueda web, espera a que vuelva, toma otro turno y solo entonces invoca al subagent de análisis de documentos. Las dos tareas de investigación son independientes entre sí, y el subagent de síntesis necesita ambos resultados. Los usuarios se quejan de la latencia total. ¿Qué cambio reduce mejor la latencia sin afectar la calidad de la salida?`
    },
    options: [
      {
        en: `Have the coordinator emit both research Task calls in a single response, then invoke synthesis once both have returned.`,
        es: `Hacer que el coordinador emita las dos llamadas Task de investigación en una sola respuesta, y luego invoque la síntesis cuando ambas hayan vuelto.`,
        correct: true,
        why: {
          en: `Multiple Task calls in one coordinator response run independent subagents in parallel; synthesis still waits because it depends on their results.`,
          es: `Varias llamadas Task en una sola respuesta del coordinador ejecutan en paralelo los subagents independientes; la síntesis sigue esperando porque depende de sus resultados.`
        }
      },
      {
        en: `Have the coordinator emit all three Task calls, synthesis included, in a single response so that everything runs at once.`,
        es: `Hacer que el coordinador emita las tres llamadas Task, incluida la de síntesis, en una sola respuesta para que todo se ejecute a la vez.`,
        correct: false,
        why: {
          en: `Synthesis depends on both research results, so spawning it at the same time would leave it with nothing to synthesize; only independent tasks belong in parallel.`,
          es: `La síntesis depende de los dos resultados de investigación, así que lanzarla a la vez la dejaría sin nada que sintetizar; solo las tareas independientes van en paralelo.`
        }
      },
      {
        en: `Merge web search and document analysis into one subagent that performs both tasks one after the other in its own loop.`,
        es: `Fusionar búsqueda web y análisis de documentos en un solo subagent que haga ambas tareas una tras otra en su propio loop.`,
        correct: false,
        why: {
          en: `Merging keeps the work sequential inside one agent and loses the specialization and scoped tools of each subagent.`,
          es: `Fusionarlos mantiene el trabajo secuencial dentro de un solo agente y pierde la especialización y las tools acotadas de cada subagent.`
        }
      },
      {
        en: `Keep the current order but lower max_tokens for each subagent so that every sequential turn completes more quickly.`,
        es: `Mantener el orden actual pero bajar max_tokens en cada subagent para que cada turno secuencial termine antes.`,
        correct: false,
        why: {
          en: `Shorter outputs can truncate findings and do not remove the idle wait between turns, which is the real source of the delay.`,
          es: `Salidas más cortas pueden truncar hallazgos y no eliminan la espera entre turnos, que es el verdadero origen del retraso.`
        }
      }
    ],
    takeaway: {
      en: `Independent subagents: multiple Task calls in a single coordinator response; dependent steps stay sequential.`,
      es: `Subagents independientes: varias llamadas Task en una sola respuesta del coordinador; los pasos dependientes siguen en secuencia.`
    },
    ref: "1-agentic-architecture/1-3-subagent-invocation-context.html#paralelo"
  },
  {
    id: "1.3-04",
    domain: 1,
    lesson: "1.3",
    scenario: "research",
    objective: "Designing coordinator prompts that specify research goals and quality criteria rather than step-by-step procedural instructions, to enable subagent adaptability",
    concept: "goals-not-procedures",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `The coordinator's prompt for the web search subagent reads: "Open solar-site-a.com, go to the Reports section, copy the first three figures, then repeat on solar-site-b.com." After site A reorganized its pages last week, the subagent returned an empty result instead of finding the data somewhere else. What is the best way to rewrite the coordinator's prompt?`,
      es: `El prompt del coordinador para el subagent de búsqueda web dice: "Abre solar-site-a.com, ve a la sección Reports, copia las tres primeras cifras y repite en solar-site-b.com". Desde que el sitio A reorganizó sus páginas la semana pasada, el subagent devuelve un resultado vacío en lugar de buscar los datos en otro lugar. ¿Cuál es la mejor forma de reescribir el prompt del coordinador?`
    },
    options: [
      {
        en: `Add fallback steps for sites C and D, with the exact menu path for each, in case the first two sites fail.`,
        es: `Agregar pasos de respaldo para los sitios C y D, con la ruta exacta de menús de cada uno, por si fallan los dos primeros.`,
        correct: false,
        why: {
          en: `More hard-coded steps still break when the next site changes; a procedure cannot anticipate inputs its author did not foresee.`,
          es: `Más pasos fijos siguen rompiéndose cuando cambie el siguiente sitio; un procedimiento no puede anticipar entradas que su autor no previó.`
        }
      },
      {
        en: `State the research goal and quality criteria, such as recent primary sources with a URL and title per finding, and let it choose where to look.`,
        es: `Enunciar el objetivo de investigación y los criterios de calidad, como fuentes primarias recientes con URL y título por hallazgo, y dejar que elija dónde buscar.`,
        correct: true,
        why: {
          en: `Goals and quality criteria let the subagent adapt when a source has nothing useful, while still defining what a good result looks like.`,
          es: `Los objetivos y criterios de calidad permiten que el subagent se adapte cuando una fuente no tiene nada útil, y siguen definiendo cómo es un buen resultado.`
        }
      },
      {
        en: `Give the web search subagent access to every tool the coordinator has, so that it can recover from any unexpected situation.`,
        es: `Darle al subagent de búsqueda web acceso a todas las tools del coordinador, para que pueda recuperarse de cualquier situación inesperada.`,
        correct: false,
        why: {
          en: `Broader tool access does not fix a prompt that forbids adapting, and it breaks the principle of scoping each subagent's tools to its role.`,
          es: `Dar más tools no arregla un prompt que prohíbe adaptarse, y rompe el principio de acotar las tools de cada subagent a su rol.`
        }
      },
      {
        en: `Wrap the existing procedure in a retry loop that runs it up to three more times whenever the subagent returns nothing.`,
        es: `Envolver el procedimiento actual en un loop de reintentos que lo ejecute hasta tres veces más cada vez que el subagent no devuelva nada.`,
        correct: false,
        why: {
          en: `Retrying the same procedure against the same changed site gives the same empty result; the problem is the instructions, not a transient failure.`,
          es: `Reintentar el mismo procedimiento contra el mismo sitio cambiado da el mismo resultado vacío; el problema son las instrucciones, no una falla transitoria.`
        }
      }
    ],
    takeaway: {
      en: `Tell subagents what to achieve and how quality is judged, not the exact steps to follow.`,
      es: `Dile a los subagents qué lograr y cómo se juzga la calidad, no los pasos exactos que deben seguir.`
    },
    ref: "1-agentic-architecture/1-3-subagent-invocation-context.html#regla3"
  },
  {
    id: "1.3-05",
    domain: 1,
    lesson: "1.3",
    scenario: "devprod",
    objective: "The AgentDefinition configuration including descriptions, system prompts, and tool restrictions for each subagent type",
    concept: "agentdefinition-tool-scope",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `In your developer productivity tool, an "explorer" subagent is meant only to read and map unfamiliar code for the coordinator. Twice this week it edited files while "cleaning up" what it found. Its AgentDefinition has a clear description and a system prompt that says it is read-only, but it specifies no tool restrictions. What is the most effective fix?`,
      es: `En tu herramienta de productividad para desarrolladores, un subagent "explorer" solo debe leer y mapear código desconocido para el coordinador. Dos veces esta semana editó archivos mientras "limpiaba" lo que encontró. Su AgentDefinition tiene una descripción clara y un system prompt que dice que es de solo lectura, pero no especifica restricciones de tools. ¿Cuál es la solución más efectiva?`
    },
    options: [
      {
        en: `Add a line to the coordinator's system prompt telling it never to let the explorer subagent modify any files.`,
        es: `Agregar una línea al system prompt del coordinador para que nunca deje que el subagent explorer modifique archivos.`,
        correct: false,
        why: {
          en: `This is prompt guidance in the wrong agent: the coordinator does not make the explorer's tool calls, and a prompt is probabilistic anyway.`,
          es: `Es guía por prompt en el agente equivocado: el coordinador no hace las llamadas a tools del explorer y, además, un prompt es probabilístico.`
        }
      },
      {
        en: `Add a PostToolUse hook that records every file the explorer changes so that the team can review and revert the edits.`,
        es: `Agregar un hook PostToolUse que registre cada archivo que cambie el explorer para que el equipo pueda revisar y revertir las ediciones.`,
        correct: false,
        why: {
          en: `A PostToolUse hook runs after the edit has happened; it detects the problem instead of preventing it.`,
          es: `Un hook PostToolUse se ejecuta cuando la edición ya ocurrió; detecta el problema en lugar de prevenirlo.`
        }
      },
      {
        en: `Rewrite the explorer's description to state that it is read-only, so the coordinator sends it only reading tasks.`,
        es: `Reescribir la descripción del explorer para que diga que es de solo lectura, y así el coordinador solo le envíe tareas de lectura.`,
        correct: false,
        why: {
          en: `The description tells the coordinator when to invoke the subagent; it does not limit what the subagent can do once it is running.`,
          es: `La descripción le dice al coordinador cuándo invocar al subagent; no limita lo que el subagent puede hacer una vez en marcha.`
        }
      },
      {
        en: `Restrict the explorer's tools in its AgentDefinition to read-only tools such as Read, Grep and Glob.`,
        es: `Restringir las tools del explorer en su AgentDefinition a tools de solo lectura como Read, Grep y Glob.`,
        correct: true,
        why: {
          en: `Tool restrictions in the AgentDefinition scope each subagent to its role; with only read tools available, the explorer cannot edit files whatever it decides.`,
          es: `Las restricciones de tools del AgentDefinition acotan cada subagent a su rol; con solo tools de lectura, el explorer no puede editar archivos decida lo que decida.`
        }
      }
    ],
    takeaway: {
      en: `AgentDefinition: description (when to use it), system prompt (how it behaves), tools (what it can do); scope the tools to the role.`,
      es: `AgentDefinition: description (cuándo usarlo), system prompt (cómo se comporta), tools (qué puede hacer); acota las tools al rol.`
    },
    ref: "1-agentic-architecture/1-3-subagent-invocation-context.html#task-tool"
  },
  {
    id: "1.3-06",
    domain: 1,
    lesson: "1.3",
    scenario: "research",
    objective: "Including complete findings from prior agents directly in the subagent's prompt (e.g., passing web search results and document analysis outputs to the synthesis subagent)",
    concept: "synthesis-prompt-contents",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: `You are rewriting the step where the coordinator invokes the synthesis subagent for a cited report on the solar industry. The web search and document analysis subagents have already returned structured findings to the coordinator. What should the coordinator put in the synthesis subagent's prompt?`,
      es: `Estás reescribiendo el paso en el que el coordinador invoca al subagent de síntesis para un informe con citas sobre la industria solar. Los subagents de búsqueda web y de análisis de documentos ya le devolvieron hallazgos estructurados al coordinador. ¿Qué debe poner el coordinador en el prompt del subagent de síntesis?`
    },
    options: [
      {
        en: `The coordinator's session ID, so that the synthesis subagent can look up the earlier research conversation on its own.`,
        es: `El ID de sesión del coordinador, para que el subagent de síntesis consulte por su cuenta la conversación de investigación anterior.`,
        correct: false,
        why: {
          en: `Subagents do not inherit or read the coordinator's history; context has to be passed explicitly in the prompt.`,
          es: `Los subagents no heredan ni leen el historial del coordinador; el contexto debe pasarse explícitamente en el prompt.`
        }
      },
      {
        en: `A note telling the synthesis subagent to query the shared findings store that the other subagents wrote to.`,
        es: `Una nota que le indique al subagent de síntesis consultar el almacén compartido de hallazgos donde escribieron los otros subagents.`,
        correct: false,
        why: {
          en: `There is no shared memory between subagents; anything not written into the prompt does not exist for the subagent.`,
          es: `No hay memoria compartida entre subagents; lo que no está escrito en el prompt no existe para el subagent.`
        }
      },
      {
        en: `The complete findings from both research subagents, rather than a condensed list of the claims they made.`,
        es: `Los hallazgos completos de los dos subagents de investigación, en lugar de una lista resumida de sus afirmaciones.`,
        correct: true,
        why: {
          en: `The prompt is the synthesis subagent's only input; condensing the findings loses detail it has no way to recover.`,
          es: `El prompt es la única entrada del subagent de síntesis; resumir los hallazgos pierde detalles que no tiene forma de recuperar.`
        }
      },
      {
        en: `Each claim's source URL, document name and page number, kept in separate structured fields next to the claim.`,
        es: `La URL de la fuente, el nombre del documento y el número de página de cada afirmación, en campos estructurados separados junto a la afirmación.`,
        correct: true,
        why: {
          en: `Separating content from metadata preserves attribution, so every claim in the report can cite its source.`,
          es: `Separar el contenido de los metadatos conserva la atribución, así que cada afirmación del informe puede citar su fuente.`
        }
      },
      {
        en: `Direct access to the web search tool, so the synthesis subagent can find a source for any claim that arrives without one.`,
        es: `Acceso directo a la tool de búsqueda web, para que el subagent de síntesis encuentre una fuente para cualquier afirmación que llegue sin ella.`,
        correct: false,
        why: {
          en: `Giving synthesis search access is the trap the exam warns about: the coordinator already has the sources and should pass them on.`,
          es: `Darle búsqueda a la síntesis es la trampa sobre la que advierte el examen: el coordinador ya tiene las fuentes y debe pasarlas.`
        }
      }
    ],
    takeaway: {
      en: `Pass complete findings plus structured source metadata in the subagent's prompt; nothing is inherited.`,
      es: `Pasa en el prompt del subagent los hallazgos completos y los metadatos de fuente estructurados; nada se hereda.`
    },
    ref: "1-agentic-architecture/1-3-subagent-invocation-context.html#regla1"
  },
  {
    id: "1.3-07",
    domain: 1,
    lesson: "1.3",
    scenario: "research",
    objective: "Fork-based session management for exploring divergent approaches from a shared analysis baseline",
    concept: "fork-vs-task",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your research coordinator already uses the Task tool to spawn specialized subagents. A colleague asks when the team should reach for fork_session instead. Which situation is the best fit for fork_session rather than spawning subagents with the Task tool?`,
      es: `Tu coordinador de investigación ya usa el Task tool para lanzar subagents especializados. Un colega pregunta cuándo debería el equipo usar fork_session en su lugar. ¿Qué situación encaja mejor con fork_session que con lanzar subagents mediante el Task tool?`
    },
    options: [
      {
        en: `Running web search and document analysis at the same time on two independent subtopics of the same report.`,
        es: `Ejecutar a la vez la búsqueda web y el análisis de documentos sobre dos subtemas independientes del mismo informe.`,
        correct: false,
        why: {
          en: `Independent subtasks are a job for parallel subagents: multiple Task calls in a single coordinator response.`,
          es: `Las subtareas independientes son trabajo de subagents en paralelo: varias llamadas Task en una sola respuesta del coordinador.`
        }
      },
      {
        en: `Handing the complete research findings, with their source metadata, to a step that writes the final cited report.`,
        es: `Entregar los hallazgos completos de la investigación, con sus metadatos de fuente, a un paso que redacta el informe final con citas.`,
        correct: false,
        why: {
          en: `Passing findings to synthesis is explicit context passing to a subagent invoked through the Task tool, with the findings written into its prompt.`,
          es: `Pasar hallazgos a la síntesis es paso explícito de contexto a un subagent invocado con el Task tool, con los hallazgos escritos en su prompt.`
        }
      },
      {
        en: `Exploring two divergent approaches that should each build on the full analysis already accumulated in the session.`,
        es: `Explorar dos enfoques divergentes que deben partir, cada uno, del análisis completo ya acumulado en la sesión.`,
        correct: true,
        why: {
          en: `fork_session creates independent branches from a shared analysis baseline, so each approach starts from the same accumulated understanding and then diverges without seeing the other.`,
          es: `fork_session crea ramas independientes desde una base de análisis compartida, así que cada enfoque parte de la misma comprensión acumulada y luego diverge sin ver al otro.`
        }
      },
      {
        en: `Delegating a narrow fact-checking task to a specialist that should only have access to a single scoped search tool.`,
        es: `Delegar una verificación de datos acotada a un especialista que solo debe tener acceso a una tool de búsqueda limitada.`,
        correct: false,
        why: {
          en: `A narrowly scoped specialist is an AgentDefinition with restricted tools, invoked through the Task tool.`,
          es: `Un especialista acotado es un AgentDefinition con tools restringidas, invocado mediante el Task tool.`
        }
      }
    ],
    takeaway: {
      en: `Task tool: delegate isolated subtasks; fork_session: branch a shared analysis baseline into divergent explorations.`,
      es: `Task tool: delegar subtareas aisladas; fork_session: ramificar una base de análisis compartida en exploraciones divergentes.`
    },
    ref: "1-agentic-architecture/1-3-subagent-invocation-context.html#fork"
  }
);

// ---------------------------------------------------------------------------
// 1.4 Workflow Enforcement and Handoff
// ---------------------------------------------------------------------------
window.CCARF_BANK.push(
  {
    id: "1.4-01",
    domain: 1,
    lesson: "1.4",
    scenario: "support",
    objective: "Implementing programmatic prerequisites that block downstream tool calls until prerequisite steps have completed",
    concept: "prerequisite-gate",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: `Production data shows that in 12% of cases, your agent skips get_customer entirely and calls lookup_order using only the customer's stated name, occasionally leading to misidentified accounts and incorrect refunds. What change would most effectively address this reliability issue?`,
      es: `Los datos de producción muestran que en el 12% de los casos tu agente se salta get_customer por completo y llama a lookup_order solo con el nombre que dio el cliente, lo que a veces lleva a identificar mal la cuenta y a emitir reembolsos incorrectos. ¿Qué cambio resolvería este problema de confiabilidad de la forma más efectiva?`
    },
    options: [
      {
        en: `Add a programmatic prerequisite that blocks lookup_order and process_refund calls until get_customer has returned a verified customer ID.`,
        es: `Agregar un prerrequisito programático que bloquee las llamadas a lookup_order y process_refund hasta que get_customer haya devuelto un ID de cliente verificado.`,
        correct: true,
        why: {
          en: `When a specific tool sequence is required for critical business logic (like verifying customer identity before processing refunds), programmatic enforcement provides deterministic guarantees that prompt-based approaches cannot.`,
          es: `Cuando una secuencia concreta de tools es obligatoria para lógica de negocio crítica (como verificar la identidad del cliente antes de procesar reembolsos), la aplicación programática da garantías deterministas que los enfoques basados en prompt no pueden dar.`
        }
      },
      {
        en: `Enhance the system prompt to state that customer verification via get_customer is mandatory before any order operations.`,
        es: `Reforzar el system prompt para que diga que la verificación del cliente con get_customer es obligatoria antes de cualquier operación sobre pedidos.`,
        correct: false,
        why: {
          en: `This relies on probabilistic LLM compliance, which is insufficient when errors have financial consequences.`,
          es: `Depende del cumplimiento probabilístico del LLM, que es insuficiente cuando los errores tienen consecuencias financieras.`
        }
      },
      {
        en: `Add few-shot examples showing the agent always calling get_customer first, even when customers volunteer order details.`,
        es: `Agregar ejemplos few-shot que muestren al agente llamando siempre primero a get_customer, incluso cuando el cliente aporta por su cuenta los datos del pedido.`,
        correct: false,
        why: {
          en: `Few-shot examples also rely on probabilistic LLM compliance, which is insufficient when errors have financial consequences.`,
          es: `Los ejemplos few-shot también dependen del cumplimiento probabilístico del LLM, que es insuficiente cuando los errores tienen consecuencias financieras.`
        }
      },
      {
        en: `Implement a routing classifier that analyzes each request and enables only the subset of tools appropriate for that request type.`,
        es: `Implementar un clasificador de enrutamiento que analice cada petición y habilite solo el subconjunto de tools adecuado para ese tipo de petición.`,
        correct: false,
        why: {
          en: `A routing classifier addresses tool availability rather than tool ordering, which is not the actual problem.`,
          es: `Un clasificador de enrutamiento ataca la disponibilidad de las tools, no su orden, que es el problema real.`
        }
      }
    ],
    takeaway: {
      en: `Financial consequences require deterministic enforcement (code), not probabilistic guidance (prompts).`,
      es: `Si hay consecuencias financieras, hace falta aplicación determinista (código), no guía probabilística (prompts).`
    },
    ref: "1-agentic-architecture/1-4-workflow-enforcement-handoff.html#gate"
  },
  {
    id: "1.4-02",
    domain: 1,
    lesson: "1.4",
    scenario: "support",
    objective: "When deterministic compliance is required (e.g., identity verification before financial operations), prompt instructions alone have a non-zero failure rate",
    concept: "prerequisite-gate",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `Production data shows that in 8% of cases, a customer support agent processes refunds without verifying account ownership, occasionally leading to refunds on wrong accounts. The system prompt already tells the agent to verify ownership first, and the company needs that order to hold on every refund. What is the most appropriate fix?`,
      es: `Los datos de producción muestran que, en el 8% de los casos, un agente de soporte procesa reembolsos sin verificar la titularidad de la cuenta, lo que a veces lleva a reembolsos en cuentas equivocadas. El system prompt ya le indica que verifique primero la titularidad, y la empresa necesita que ese orden se cumpla en todos los reembolsos. ¿Cuál es la solución más adecuada?`
    },
    options: [
      {
        en: `Implement a programmatic prerequisite gate that blocks process_refund until get_customer has returned a verified customer ID.`,
        es: `Implementar un prerequisite gate programático que bloquee process_refund hasta que get_customer haya devuelto un customer ID verificado.`,
        correct: true,
        why: {
          en: `Financial operations require deterministic enforcement. A prerequisite gate physically prevents the refund tool from running until identity verification completes, which eliminates the 8% failure rate entirely.`,
          es: `Las operaciones financieras requieren aplicación determinista. Un prerequisite gate impide físicamente que la tool de reembolso se ejecute hasta que termine la verificación de identidad, y elimina por completo la tasa de fallo del 8%.`
        }
      },
      {
        en: `Add stronger instructions to the system prompt that stress how important it is to verify ownership before any refund.`,
        es: `Añadir instrucciones más fuertes al system prompt que subrayen la importancia de verificar la titularidad antes de cualquier reembolso.`,
        correct: false,
        why: {
          en: `The system prompt already asks for verification and still fails 8% of the time. Stronger prompts reduce the failure rate but do not eliminate it, and financial operations need deterministic guarantees.`,
          es: `El system prompt ya pide la verificación y aun así falla el 8% de las veces. Los prompts más fuertes reducen la tasa de fallo, pero no la eliminan, y las operaciones financieras necesitan garantías deterministas.`
        }
      },
      {
        en: `Implement a routing classifier that sends every refund request to a specialized verification pipeline before the agent sees it.`,
        es: `Implementar un routing classifier que envíe cada petición de reembolso a un pipeline de verificación especializado antes de que la vea el agente.`,
        correct: false,
        why: {
          en: `A routing classifier manages how requests are routed, not how the workflow is enforced inside an agent. The problem is in the agent's execution sequence.`,
          es: `Un routing classifier gestiona el enrutamiento de las peticiones, no la aplicación del flujo dentro de un agente. El problema está en la secuencia de ejecución del agente.`
        }
      },
      {
        en: `Add few-shot examples to the system prompt that demonstrate the correct verify-then-refund workflow on several refund cases.`,
        es: `Añadir al system prompt ejemplos few-shot que muestren, en varios casos de reembolso, el flujo correcto de verificar y después reembolsar.`,
        correct: false,
        why: {
          en: `Few-shot examples improve consistency but keep a non-zero failure rate, and the scenario needs the order to hold on every refund. Probabilistic improvements are not enough for financial operations.`,
          es: `Los ejemplos few-shot mejoran la consistencia, pero mantienen una tasa de fallo distinta de cero, y el escenario necesita que el orden se cumpla en todos los reembolsos. Las mejoras probabilísticas no bastan para operaciones financieras.`
        }
      }
    ],
    takeaway: {
      en: `If the prompt already asks for the step and still fails, the fix is a gate in code, not a stronger prompt.`,
      es: `Si el prompt ya pide el paso y aun así falla, la solución es un gate en código, no un prompt más fuerte.`
    },
    ref: "1-agentic-architecture/1-4-workflow-enforcement-handoff.html#practica"
  },
  {
    id: "1.4-03",
    domain: 1,
    lesson: "1.4",
    scenario: "support",
    objective: "The difference between programmatic enforcement (hooks, prerequisite gates) and prompt-based guidance for workflow ordering",
    concept: "enforcement-decision-rule",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your team is reviewing four rules for the support agent and deciding which ones need programmatic enforcement. The agreed decision rule is that anything where a single failure could cause financial loss, a security breach or a compliance violation must be enforced in code. Which rule is appropriate to leave as system prompt guidance?`,
      es: `Tu equipo revisa cuatro reglas del agente de soporte para decidir cuáles necesitan aplicación programática. La regla de decisión acordada es que todo aquello en lo que un solo fallo pueda causar una pérdida financiera, una brecha de seguridad o una infracción de cumplimiento debe imponerse en código. ¿Qué regla es adecuado dejar como guía en el system prompt?`
    },
    options: [
      {
        en: `List the items of an order as bullet points whenever the customer asks about more than three products.`,
        es: `Enumerar los artículos de un pedido con viñetas cuando el cliente pregunte por más de tres productos.`,
        correct: true,
        why: {
          en: `Formatting is low-stakes: an occasional inconsistent layout is not a business risk, so probabilistic prompt guidance is acceptable.`,
          es: `El formato es de bajo riesgo: una presentación inconsistente de vez en cuando no es un riesgo de negocio, así que la guía probabilística del prompt es aceptable.`
        }
      },
      {
        en: `Verify the customer's identity with get_customer before changing the email address on their account.`,
        es: `Verificar la identidad del cliente con get_customer antes de cambiar el correo electrónico de su cuenta.`,
        correct: false,
        why: {
          en: `Changing an account email without verification can hand the account to an impostor; that is a security operation and needs a gate.`,
          es: `Cambiar el correo de una cuenta sin verificar puede entregársela a un impostor; es una operación de seguridad y necesita un gate.`
        }
      },
      {
        en: `Run the sanctions screening check before a refund is sent to a bank account in another country.`,
        es: `Ejecutar el control de sanciones internacionales antes de enviar un reembolso a una cuenta bancaria en otro país.`,
        correct: false,
        why: {
          en: `Sanctions screening is a compliance control; one skipped check can bring legal penalties, so it must be enforced programmatically.`,
          es: `El control de sanciones es un control de cumplimiento; uno solo omitido puede acarrear sanciones legales, así que debe imponerse de forma programática.`
        }
      },
      {
        en: `Require supervisor approval before issuing store credit greater than $200 on a single order.`,
        es: `Exigir la aprobación de un supervisor antes de emitir un crédito de tienda de más de $200 en un mismo pedido.`,
        correct: false,
        why: {
          en: `An approval threshold on money is a financial control; a single bypass is a direct loss, so prompt guidance alone is not enough.`,
          es: `Un umbral de aprobación sobre dinero es un control financiero; saltárselo una sola vez es una pérdida directa, así que la guía por prompt no basta.`
        }
      }
    ],
    takeaway: {
      en: `Money, security or compliance means code; formatting and style can stay in the prompt.`,
      es: `Dinero, seguridad o cumplimiento: código; formato y estilo pueden quedarse en el prompt.`
    },
    ref: "1-agentic-architecture/1-4-workflow-enforcement-handoff.html#operaciones"
  },
  {
    id: "1.4-04",
    domain: 1,
    lesson: "1.4",
    scenario: "support",
    objective: "Decomposing multi-concern customer requests into distinct items, then investigating each in parallel using shared context before synthesizing a unified resolution",
    concept: "multi-concern-request",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `A customer writes: "I want to return the jacket from my last order, change my shipping address, and find out how many loyalty points I have." Today the agent handles the return, ends its reply with "Anything else?", and the customer has to repeat the other two requests. Which approach best handles messages like this?`,
      es: `Un cliente escribe: "Quiero devolver la chaqueta de mi último pedido, cambiar mi dirección de envío y saber cuántos puntos de fidelidad tengo". Hoy el agente atiende la devolución, termina su respuesta con "¿Algo más?" y el cliente tiene que repetir las otras dos peticiones. ¿Qué enfoque atiende mejor mensajes como este?`
    },
    options: [
      {
        en: `Handle the concerns one at a time across follow-up replies, confirming each before moving on so that nothing gets mixed up.`,
        es: `Atender los temas de uno en uno en respuestas sucesivas, confirmando cada uno antes de pasar al siguiente para que nada se mezcle.`,
        correct: false,
        why: {
          en: `Sequential handling gives the customer several replies and risks a later concern being dropped, which is exactly today's failure.`,
          es: `Atenderlos en secuencia le da al cliente varias respuestas y arriesga que un tema posterior se pierda, que es justo la falla de hoy.`
        }
      },
      {
        en: `Split the message into three items, investigate them in parallel using the shared account context, and reply once.`,
        es: `Dividir el mensaje en tres temas, investigarlos en paralelo con el contexto compartido de la cuenta y responder una sola vez.`,
        correct: true,
        why: {
          en: `This is the correct pattern: decompose, investigate each item in parallel with shared context, then synthesize one unified resolution that addresses every concern.`,
          es: `Es el patrón correcto: descomponer, investigar cada tema en paralelo con contexto compartido y sintetizar una sola resolución unificada que atienda todos los temas.`
        }
      },
      {
        en: `Open a separate conversation for each concern so that every issue is tracked and resolved in its own isolated thread.`,
        es: `Abrir una conversación separada para cada tema, de modo que cada problema se siga y se resuelva en su propio hilo aislado.`,
        correct: false,
        why: {
          en: `Separate conversations lose the shared context, the customer's account, that all three concerns depend on, and they fragment the resolution.`,
          es: `Las conversaciones separadas pierden el contexto compartido, la cuenta del cliente, del que dependen los tres temas, y fragmentan la resolución.`
        }
      },
      {
        en: `Resolve the most urgent concern, the return, and escalate the remaining two to a human agent with a structured handoff.`,
        es: `Resolver el tema más urgente, la devolución, y escalar los otros dos a un agente humano con un traspaso estructurado.`,
        correct: false,
        why: {
          en: `None of these concerns needs a human; escalating routine requests lowers first-contact resolution for no benefit.`,
          es: `Ninguno de estos temas necesita a una persona; escalar peticiones rutinarias baja la resolución en el primer contacto sin ningún beneficio.`
        }
      }
    ],
    takeaway: {
      en: `Multi-concern request: decompose, investigate in parallel with shared context, answer with one unified resolution.`,
      es: `Petición con varios temas: descomponer, investigar en paralelo con contexto compartido y responder con una sola resolución unificada.`
    },
    ref: "1-agentic-architecture/1-4-workflow-enforcement-handoff.html#multi"
  },
  {
    id: "1.4-05",
    domain: 1,
    lesson: "1.4",
    scenario: "support",
    objective: "Compiling structured handoff summaries (customer ID, root cause, refund amount, recommended action) when escalating to human agents who lack access to the conversation transcript",
    concept: "structured-handoff",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Human agents report that most escalations from your support agent force them to contact the customer again. A typical escalate_to_human payload reads: "Customer has a billing problem, please help." The human agents work in a ticketing tool and cannot see the chat transcript. What is the most effective improvement?`,
      es: `Los agentes humanos informan que la mayoría de las escalaciones de tu agente de soporte los obliga a volver a contactar al cliente. Un payload típico de escalate_to_human dice: "El cliente tiene un problema de facturación, por favor ayuden". Los agentes humanos trabajan en una herramienta de tickets y no pueden ver la transcripción del chat. ¿Cuál es la mejora más efectiva?`
    },
    options: [
      {
        en: `Instruct the human agents to call each customer back and collect the missing details before they start working on the case.`,
        es: `Indicar a los agentes humanos que llamen a cada cliente para reunir los datos que faltan antes de empezar a trabajar en el caso.`,
        correct: false,
        why: {
          en: `This shifts the burden to staff and customers and is exactly the poor experience the handoff protocol exists to prevent.`,
          es: `Traslada la carga al personal y a los clientes, y es justo la mala experiencia que el protocolo de traspaso busca evitar.`
        }
      },
      {
        en: `Add a system prompt line asking the agent to write detailed, friendly escalation notes in its own words for every case.`,
        es: `Agregar una línea al system prompt que le pida al agente escribir notas de escalación detalladas y cordiales, con sus propias palabras, en cada caso.`,
        correct: false,
        why: {
          en: `Free-form notes stay incomplete and inconsistent; without required fields, critical data such as the customer ID or the amount still goes missing.`,
          es: `Las notas libres siguen siendo incompletas e inconsistentes; sin campos obligatorios, datos críticos como el customer ID o el importe se siguen perdiendo.`
        }
      },
      {
        en: `Escalate cases earlier in the conversation, so that there is less history to summarize when the case is handed over.`,
        es: `Escalar los casos antes en la conversación, para que haya menos historial que resumir al traspasar el caso.`,
        correct: false,
        why: {
          en: `Escalating earlier does not make the summary self-contained, and it hands over cases the agent could have resolved itself.`,
          es: `Escalar antes no hace que el resumen sea autocontenido, y traspasa casos que el agente podría haber resuelto por sí mismo.`
        }
      },
      {
        en: `Require a structured handoff with customer ID, conversation summary, root cause, exact refund amount and recommended action.`,
        es: `Exigir un traspaso estructurado con customer ID, resumen de la conversación, causa raíz, importe exacto del reembolso y acción recomendada.`,
        correct: true,
        why: {
          en: `The human sees only the handoff, so it must be self-contained: who the customer is, what happened, why, how much and what to do next.`,
          es: `La persona solo ve el traspaso, así que debe ser autocontenido: quién es el cliente, qué pasó, por qué, cuánto y qué hacer a continuación.`
        }
      }
    ],
    takeaway: {
      en: `Handoffs must be self-contained: customer ID, summary, root cause, refund amount and recommended action.`,
      es: `Los traspasos deben ser autocontenidos: customer ID, resumen, causa raíz, importe del reembolso y acción recomendada.`
    },
    ref: "1-agentic-architecture/1-4-workflow-enforcement-handoff.html#handoff"
  },
  {
    id: "1.4-06",
    domain: 1,
    lesson: "1.4",
    scenario: "support",
    objective: "The difference between programmatic enforcement (hooks, prerequisite gates) and prompt-based guidance for workflow ordering",
    concept: "programmatic-vs-prompt",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: `Compliance requires that process_refund never runs before get_customer has returned a verified customer ID in the same session. You are listing the mechanisms that can guarantee this ordering, rather than merely make it more likely. Which mechanisms provide that guarantee?`,
      es: `El área de cumplimiento exige que process_refund nunca se ejecute antes de que get_customer haya devuelto un customer ID verificado en la misma sesión. Estás enumerando los mecanismos que pueden garantizar este orden, no solo hacerlo más probable. ¿Qué mecanismos dan esa garantía?`
    },
    options: [
      {
        en: `A prerequisite gate in the tool handler that returns an error when process_refund is called without a verified ID.`,
        es: `Un prerequisite gate en el manejador de la tool que devuelve un error cuando se llama a process_refund sin un ID verificado.`,
        correct: true,
        why: {
          en: `A gate is code: whatever the model decides, process_refund cannot execute until the prerequisite has been met.`,
          es: `Un gate es código: decida lo que decida el modelo, process_refund no puede ejecutarse hasta que se cumpla el prerrequisito.`
        }
      },
      {
        en: `A rewritten system prompt that states the verification rule in capital letters at both the start and the end.`,
        es: `Un system prompt reescrito que enuncia la regla de verificación en mayúsculas al principio y al final.`,
        correct: false,
        why: {
          en: `A stronger prompt improves the odds but remains probabilistic, with a non-zero failure rate.`,
          es: `Un prompt más fuerte mejora las probabilidades, pero sigue siendo probabilístico, con una tasa de fallo distinta de cero.`
        }
      },
      {
        en: `A set of few-shot examples in which the agent always calls get_customer before any refund is processed.`,
        es: `Un conjunto de ejemplos few-shot en los que el agente siempre llama a get_customer antes de procesar cualquier reembolso.`,
        correct: false,
        why: {
          en: `Few-shot examples raise consistency but still depend on the model choosing to comply; they give no guarantee.`,
          es: `Los ejemplos few-shot aumentan la consistencia, pero siguen dependiendo de que el modelo decida cumplir; no dan garantía.`
        }
      },
      {
        en: `A routing classifier that sends every refund request to a dedicated refund agent with fewer tools available.`,
        es: `Un routing classifier que envía cada petición de reembolso a un agente de reembolsos dedicado con menos tools disponibles.`,
        correct: false,
        why: {
          en: `Routing decides which agent handles the request; the ordering failure happens inside that agent's own execution sequence.`,
          es: `El enrutamiento decide qué agente atiende la petición; la falla de orden ocurre dentro de la secuencia de ejecución de ese agente.`
        }
      },
      {
        en: `A hook that intercepts outgoing process_refund calls and blocks them when the session has no verified customer ID.`,
        es: `Un hook que intercepta las llamadas salientes a process_refund y las bloquea cuando la sesión no tiene un customer ID verificado.`,
        correct: true,
        why: {
          en: `A tool call interception hook is also programmatic enforcement: it blocks the call before execution, deterministically.`,
          es: `Un hook de interceptación de llamadas a tools también es aplicación programática: bloquea la llamada antes de ejecutarse, de forma determinista.`
        }
      }
    ],
    takeaway: {
      en: `Guarantees come from code (gates, hooks); prompts and examples only raise the probability.`,
      es: `Las garantías vienen del código (gates, hooks); los prompts y los ejemplos solo aumentan la probabilidad.`
    },
    ref: "1-agentic-architecture/1-4-workflow-enforcement-handoff.html#prompt-vs-codigo"
  },
  {
    id: "1.4-07",
    domain: 1,
    lesson: "1.4",
    scenario: "support",
    objective: "Implementing programmatic prerequisites that block downstream tool calls until prerequisite steps have completed (e.g., blocking process_refund until get_customer has returned a verified customer ID)",
    concept: "gate-error-feedback",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `You added a prerequisite gate to process_refund. When the gate blocks a call, the handler returns an empty success response. Since then, the agent often tells customers that their refund is complete when no refund was issued. What change best fixes this while keeping the gate?`,
      es: `Agregaste un prerequisite gate a process_refund. Cuando el gate bloquea una llamada, el manejador devuelve una respuesta de éxito vacía. Desde entonces, el agente suele decirles a los clientes que su reembolso está hecho cuando no se emitió ninguno. ¿Qué cambio lo corrige mejor sin quitar el gate?`
    },
    options: [
      {
        en: `Remove the gate and rely on a system prompt rule instead, so the agent never receives a misleading response from the tool.`,
        es: `Quitar el gate y depender de una regla en el system prompt, para que el agente nunca reciba una respuesta engañosa de la tool.`,
        correct: false,
        why: {
          en: `Removing the gate brings back the non-zero failure rate it was added to eliminate; the problem is the feedback, not the gate.`,
          es: `Quitar el gate devuelve la tasa de fallo distinta de cero que se quería eliminar; el problema es la respuesta, no el gate.`
        }
      },
      {
        en: `Throw an exception from the handler that terminates the whole session whenever the gate blocks a refund attempt.`,
        es: `Lanzar desde el manejador una excepción que termine toda la sesión cada vez que el gate bloquee un intento de reembolso.`,
        correct: false,
        why: {
          en: `Ending the session abandons the customer and gives the model no chance to correct the order of operations.`,
          es: `Terminar la sesión abandona al cliente y no le da al modelo ninguna oportunidad de corregir el orden de las operaciones.`
        }
      },
      {
        en: `Return the blocked call as an error result stating that identity is unverified and that get_customer must be called first.`,
        es: `Devolver la llamada bloqueada como resultado de error que diga que la identidad no está verificada y que primero hay que llamar a get_customer.`,
        correct: true,
        why: {
          en: `An error that names the missing prerequisite tells the model what happened and what to do next, so it verifies the customer and retries in the next loop iteration.`,
          es: `Un error que nombra el prerrequisito que falta le dice al modelo qué pasó y qué hacer, así que verifica al cliente y reintenta en la siguiente iteración del loop.`
        }
      },
      {
        en: `Keep the empty response and add a system prompt line telling the agent to double-check every refund before confirming it.`,
        es: `Mantener la respuesta vacía y agregar una línea al system prompt para que el agente revise dos veces cada reembolso antes de confirmarlo.`,
        correct: false,
        why: {
          en: `The model has nothing to check against: the tool told it the call succeeded. A prompt cannot compensate for a misleading tool result.`,
          es: `El modelo no tiene contra qué comprobar: la tool le dijo que la llamada tuvo éxito. Un prompt no puede compensar un resultado de tool engañoso.`
        }
      }
    ],
    takeaway: {
      en: `A gate blocks with an explicit error that tells the model which prerequisite to complete first.`,
      es: `Un gate bloquea con un error explícito que le dice al modelo qué prerrequisito completar primero.`
    },
    ref: "1-agentic-architecture/1-4-workflow-enforcement-handoff.html#gate"
  }
);

// ---------------------------------------------------------------------------
// 1.5 Agent SDK Hooks
// ---------------------------------------------------------------------------
window.CCARF_BANK.push(
  {
    id: "1.5-01",
    domain: 1,
    lesson: "1.5",
    scenario: "support",
    objective: "Choosing hooks over prompt-based enforcement when business rules require guaranteed compliance",
    concept: "pretooluse-aml-gate",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `An agent occasionally processes international transfers without required compliance checks. The compliance team requires 100% enforcement of anti-money laundering (AML) checks before any international transfer. What is the correct approach?`,
      es: `Un agente procesa de vez en cuando transferencias internacionales sin los controles de cumplimiento obligatorios. El equipo de cumplimiento exige una aplicación del 100% de los controles contra el lavado de dinero (AML) antes de cualquier transferencia internacional. ¿Cuál es el enfoque correcto?`
    },
    options: [
      {
        en: `Add a PostToolUse hook that flags completed transfers that skipped the AML checks.`,
        es: `Agregar un hook PostToolUse que marque las transferencias completadas que se saltaron los controles AML.`,
        correct: false,
        why: {
          en: `PostToolUse hooks run after execution. By the time the hook fires, the non-compliant transfer has already been processed. The requirement calls for prevention, not detection.`,
          es: `Los hooks PostToolUse se ejecutan después de la ejecución. Cuando el hook se dispara, la transferencia que incumple la regla ya se procesó. El requisito pide prevención, no detección.`
        }
      },
      {
        en: `Train the agent with few-shot examples that show the correct AML verification workflow.`,
        es: `Entrenar al agente con ejemplos few-shot que muestren el flujo correcto de verificación AML.`,
        correct: false,
        why: {
          en: `Few-shot examples improve accuracy but do not guarantee 100% compliance. Regulatory requirements call for deterministic enforcement through hooks.`,
          es: `Los ejemplos few-shot mejoran la precisión, pero no garantizan un cumplimiento del 100%. Los requisitos regulatorios exigen aplicación determinista mediante hooks.`
        }
      },
      {
        en: `Implement a PreToolUse hook that blocks transfer execution until AML verification returns a pass result.`,
        es: `Implementar un hook PreToolUse que bloquee la ejecución de la transferencia hasta que la verificación AML devuelva un resultado aprobado.`,
        correct: true,
        why: {
          en: `The hook intercepts the outgoing tool call before execution and blocks it until the compliance check passes, giving the deterministic guarantee that AML rules require.`,
          es: `El hook intercepta la tool call saliente antes de la ejecución y la bloquea hasta que pase el control de cumplimiento, lo que da la garantía determinista que exigen las reglas AML.`
        }
      },
      {
        en: `Add detailed AML instructions to the system prompt, with examples of correct behavior for each type of international transfer.`,
        es: `Agregar instrucciones AML detalladas al system prompt, con ejemplos del comportamiento correcto para cada tipo de transferencia internacional.`,
        correct: false,
        why: {
          en: `Prompt instructions give probabilistic compliance. With international transfers and AML rules, a single failure could bring legal penalties; 100% enforcement needs deterministic guarantees.`,
          es: `Las instrucciones en el prompt dan un cumplimiento probabilístico. Con transferencias internacionales y normas AML, una sola falla podría acarrear sanciones legales; una aplicación del 100% requiere garantías deterministas.`
        }
      }
    ],
    takeaway: {
      en: `A 100% compliance requirement means a hook that blocks before execution, not a prompt and not a PostToolUse check.`,
      es: `Un requisito de cumplimiento del 100% exige un hook que bloquee antes de ejecutar, no un prompt ni un control PostToolUse.`
    },
    ref: "1-agentic-architecture/1-5-agent-sdk-hooks.html#practica"
  },
  {
    id: "1.5-02",
    domain: 1,
    lesson: "1.5",
    scenario: "support",
    objective: "Implementing PostToolUse hooks to normalize heterogeneous data formats (Unix timestamps, ISO 8601, numeric status codes) from different MCP tools before the agent processes them",
    concept: "posttooluse-normalization",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your support agent uses three MCP tools: get_customer returns Unix timestamps and numeric status codes, lookup_order returns ISO 8601 dates and English status strings, and check_shipping returns DD/MM/YYYY dates and one-letter codes such as "P". The agent occasionally swaps day and month or reads "P" as "processed". What is the most effective fix?`,
      es: `Tu agente de soporte usa tres tools MCP: get_customer devuelve timestamps Unix y códigos de estado numéricos, lookup_order devuelve fechas ISO 8601 y estados en inglés, y check_shipping devuelve fechas DD/MM/YYYY y códigos de una letra como "P". El agente a veces intercambia el día y el mes o lee "P" como "processed". ¿Cuál es la solución más efectiva?`
    },
    options: [
      {
        en: `Add a PostToolUse hook that converts every result to ISO 8601 dates and readable status strings before the model sees it.`,
        es: `Agregar un hook PostToolUse que convierta cada resultado a fechas ISO 8601 y estados legibles antes de que el modelo lo vea.`,
        correct: true,
        why: {
          en: `PostToolUse intercepts tool results after execution and before the model processes them, so the model always receives one consistent format.`,
          es: `PostToolUse intercepta los tool results después de la ejecución y antes de que el modelo los procese, así que el modelo siempre recibe un formato consistente.`
        }
      },
      {
        en: `Add a system prompt section that explains each tool's date format and status codes, with a worked example for every tool.`,
        es: `Agregar al system prompt una sección que explique el formato de fecha y los códigos de estado de cada tool, con un ejemplo resuelto por tool.`,
        correct: false,
        why: {
          en: `Explaining the formats still leaves the model interpreting them from scratch on every iteration, so compliance stays probabilistic.`,
          es: `Explicar los formatos sigue dejando que el modelo los interprete desde cero en cada iteración, así que el cumplimiento sigue siendo probabilístico.`
        }
      },
      {
        en: `Add a PreToolUse hook on all three tools that converts their dates and status codes into a single standard format.`,
        es: `Agregar un hook PreToolUse en las tres tools que convierta sus fechas y códigos de estado a un único formato estándar.`,
        correct: false,
        why: {
          en: `PreToolUse runs before execution and sees the outgoing call, not the result, so it has nothing to convert.`,
          es: `PreToolUse se ejecuta antes de la tool y ve la llamada saliente, no el resultado, así que no tiene nada que convertir.`
        }
      },
      {
        en: `Add few-shot examples that show the agent correctly interpreting results from each of the three tools in past conversations.`,
        es: `Agregar ejemplos few-shot que muestren al agente interpretando correctamente resultados de cada una de las tres tools en conversaciones pasadas.`,
        correct: false,
        why: {
          en: `Examples improve the odds but do not remove the interpretation step; data normalization belongs in deterministic code.`,
          es: `Los ejemplos mejoran las probabilidades, pero no eliminan el paso de interpretación; la normalización de datos va en código determinista.`
        }
      }
    ],
    takeaway: {
      en: `Normalize heterogeneous tool output in a PostToolUse hook, not in the prompt.`,
      es: `Normaliza la salida heterogénea de las tools en un hook PostToolUse, no en el prompt.`
    },
    ref: "1-agentic-architecture/1-5-agent-sdk-hooks.html#post"
  },
  {
    id: "1.5-03",
    domain: 1,
    lesson: "1.5",
    scenario: "support",
    objective: "Implementing tool call interception hooks that block policy-violating actions (e.g., refunds exceeding $500) and redirect to alternative workflows (e.g., human escalation)",
    concept: "pre-vs-post-timing",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `To enforce a $500 refund limit, a developer added a PostToolUse hook on process_refund that returns a block decision whenever the amount exceeds $500. An audit shows that customers still received refunds of $700 and $900, although the agent stopped right after each one. What is the best fix?`,
      es: `Para imponer un límite de reembolso de $500, un desarrollador agregó un hook PostToolUse en process_refund que devuelve una decisión de bloqueo cuando el importe supera $500. Una auditoría muestra que los clientes aun así recibieron reembolsos de $700 y $900, aunque el agente se detuvo justo después de cada uno. ¿Cuál es la mejor solución?`
    },
    options: [
      {
        en: `Lower the threshold in the PostToolUse hook to $400 so that it catches large refunds earlier, before they reach the limit.`,
        es: `Bajar el umbral del hook PostToolUse a $400 para que atrape antes los reembolsos grandes, antes de que lleguen al límite.`,
        correct: false,
        why: {
          en: `The timing is the problem, not the threshold: PostToolUse fires after the refund has already been paid.`,
          es: `El problema es el momento, no el umbral: PostToolUse se dispara cuando el reembolso ya se pagó.`
        }
      },
      {
        en: `Move the check to a hook that intercepts the outgoing process_refund call, deny amounts over $500 and redirect to human escalation.`,
        es: `Mover el control a un hook que intercepte la llamada saliente a process_refund, negar los importes de más de $500 y redirigir a escalación humana.`,
        correct: true,
        why: {
          en: `A tool call interception (PreToolUse) hook runs before execution, so a denied refund never happens and the case goes to the escalation workflow.`,
          es: `Un hook de interceptación de llamadas (PreToolUse) se ejecuta antes de la tool, así que un reembolso negado nunca ocurre y el caso pasa al flujo de escalación.`
        }
      },
      {
        en: `Keep the PostToolUse hook and have it trigger an automatic reversal of any refund over $500 right after it is processed.`,
        es: `Mantener el hook PostToolUse y hacer que dispare una reversión automática de cualquier reembolso de más de $500 justo después de procesarlo.`,
        correct: false,
        why: {
          en: `Reversing after the fact is detection plus cleanup: the money has already moved and the reversal itself can fail. Prevention belongs before execution.`,
          es: `Revertir después es detección más limpieza: el dinero ya se movió y la reversión misma puede fallar. La prevención va antes de la ejecución.`
        }
      },
      {
        en: `Keep the PostToolUse hook and add a system prompt rule telling the agent to escalate any refund over $500 to a human.`,
        es: `Mantener el hook PostToolUse y agregar una regla al system prompt que indique escalar a una persona cualquier reembolso de más de $500.`,
        correct: false,
        why: {
          en: `The prompt makes escalation more likely but not guaranteed, and the PostToolUse hook still cannot stop a refund that already ran.`,
          es: `El prompt hace más probable la escalación, pero no la garantiza, y el hook PostToolUse sigue sin poder detener un reembolso que ya se ejecutó.`
        }
      }
    ],
    takeaway: {
      en: `PreToolUse blocks before execution; PostToolUse arrives after the side effect has already happened.`,
      es: `PreToolUse bloquea antes de la ejecución; PostToolUse llega cuando el efecto secundario ya ocurrió.`
    },
    ref: "1-agentic-architecture/1-5-agent-sdk-hooks.html#pre"
  },
  {
    id: "1.5-04",
    domain: 1,
    lesson: "1.5",
    scenario: "support",
    objective: "The distinction between using hooks for deterministic guarantees versus relying on prompt instructions for probabilistic compliance",
    concept: "hook-proportionality",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `After a compliance incident, a manager asks that every rule in the support agent be moved into hooks, including "Format all responses using markdown with headers and bullet points." An occasional plain-text reply has never caused a business problem. What is the most appropriate way to handle the formatting rule?`,
      es: `Después de un incidente de cumplimiento, una gerente pide mover a hooks todas las reglas del agente de soporte, incluida "Da formato a todas las respuestas con markdown, con encabezados y viñetas". Una respuesta ocasional en texto plano nunca causó un problema de negocio. ¿Cuál es la forma más adecuada de manejar la regla de formato?`
    },
    options: [
      {
        en: `Add a PostToolUse hook that rewrites every final response into markdown before the customer receives it.`,
        es: `Agregar un hook PostToolUse que reescriba cada respuesta final en markdown antes de que la reciba el cliente.`,
        correct: false,
        why: {
          en: `PostToolUse transforms tool results, not the agent's final reply, and deterministic enforcement is unnecessary for a style preference.`,
          es: `PostToolUse transforma tool results, no la respuesta final del agente, y la aplicación determinista es innecesaria para una preferencia de estilo.`
        }
      },
      {
        en: `Add a PreToolUse hook on the reply tool that denies any message lacking markdown headers and bullet points.`,
        es: `Agregar un hook PreToolUse en la tool de respuesta que niegue cualquier mensaje sin encabezados ni viñetas de markdown.`,
        correct: false,
        why: {
          en: `Blocking customer replies to enforce a style preference adds overhead and failure points for a rule where occasional deviation is acceptable.`,
          es: `Bloquear respuestas al cliente para imponer una preferencia de estilo añade sobrecarga y puntos de falla a una regla en la que una desviación ocasional es aceptable.`
        }
      },
      {
        en: `Add few-shot examples of formatted replies and also a hook, so that the rule is enforced at two separate layers.`,
        es: `Agregar ejemplos few-shot de respuestas con formato y además un hook, para que la regla se imponga en dos capas distintas.`,
        correct: false,
        why: {
          en: `Two layers of enforcement for a style preference is over-engineering; hooks are reserved for rules that must hold 100% of the time.`,
          es: `Dos capas de aplicación para una preferencia de estilo es sobreingeniería; los hooks se reservan para reglas que deben cumplirse el 100% de las veces.`
        }
      },
      {
        en: `Keep it as system prompt guidance, since an occasional deviation is acceptable and a hook would add needless overhead.`,
        es: `Mantenerla como guía en el system prompt, porque una desviación ocasional es aceptable y un hook añadiría una sobrecarga innecesaria.`,
        correct: true,
        why: {
          en: `The decision question is whether a single failure is acceptable. For formatting it is, so probabilistic prompt guidance is the proportionate choice.`,
          es: `La pregunta de decisión es si una sola falla es aceptable. En el formato lo es, así que la guía probabilística del prompt es la opción proporcionada.`
        }
      }
    ],
    takeaway: {
      en: `Hooks for rules that must hold every time; prompts for preferences where occasional deviation is fine.`,
      es: `Hooks para reglas que deben cumplirse siempre; prompts para preferencias en las que una desviación ocasional está bien.`
    },
    ref: "1-agentic-architecture/1-5-agent-sdk-hooks.html#comparacion"
  },
  {
    id: "1.5-05",
    domain: 1,
    lesson: "1.5",
    scenario: "support",
    objective: "Implementing tool call interception hooks that block policy-violating actions (e.g., refunds exceeding $500) and redirect to alternative workflows (e.g., human escalation)",
    concept: "deny-and-redirect",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your interception hook correctly denies process_refund calls above $500, but it returns no explanation. In the logs, the agent retries the same $900 refund several times and then tells the customer that the system is down. The business wants such cases handled by staff. What is the best improvement?`,
      es: `Tu hook de interceptación niega correctamente las llamadas a process_refund de más de $500, pero no devuelve ninguna explicación. En los logs, el agente reintenta varias veces el mismo reembolso de $900 y luego le dice al cliente que el sistema está caído. La empresa quiere que el personal atienda esos casos. ¿Cuál es la mejor mejora?`
    },
    options: [
      {
        en: `Raise the hook's threshold to $1,000 so that fewer refunds are denied and the agent has fewer reasons to retry.`,
        es: `Subir el umbral del hook a $1,000 para que se nieguen menos reembolsos y el agente tenga menos motivos para reintentar.`,
        correct: false,
        why: {
          en: `Changing the business limit to reduce retries trades compliance for convenience; the missing piece is feedback, not the threshold.`,
          es: `Cambiar el límite del negocio para reducir reintentos cambia cumplimiento por comodidad; lo que falta es información, no el umbral.`
        }
      },
      {
        en: `Replace the interception hook with a PostToolUse hook that explains the limit after the refund has been processed.`,
        es: `Reemplazar el hook de interceptación por un hook PostToolUse que explique el límite después de procesar el reembolso.`,
        correct: false,
        why: {
          en: `PostToolUse runs after execution, so the $900 refund would be paid before any explanation arrived.`,
          es: `PostToolUse se ejecuta después de la tool, así que el reembolso de $900 se pagaría antes de que llegara cualquier explicación.`
        }
      },
      {
        en: `Return a denial reason that states the $500 limit and directs the case to the human escalation workflow.`,
        es: `Devolver un motivo de denegación que indique el límite de $500 y dirija el caso al flujo de escalación humana.`,
        correct: true,
        why: {
          en: `The hook should block and redirect: a clear reason tells the model why the call failed and that the next step is escalation to a human.`,
          es: `El hook debe bloquear y redirigir: un motivo claro le dice al modelo por qué falló la llamada y que el siguiente paso es escalar a una persona.`
        }
      },
      {
        en: `Add a system prompt instruction telling the agent not to retry refunds and to apologize whenever a tool call fails.`,
        es: `Agregar al system prompt una instrucción para que el agente no reintente reembolsos y se disculpe cuando falle una tool call.`,
        correct: false,
        why: {
          en: `Without knowing why the call was denied, the agent still cannot route the case correctly; the prompt only changes how it fails.`,
          es: `Sin saber por qué se negó la llamada, el agente sigue sin poder encaminar el caso correctamente; el prompt solo cambia la forma en que falla.`
        }
      }
    ],
    takeaway: {
      en: `A blocking hook should explain the denial and point to the alternative workflow, such as human escalation.`,
      es: `Un hook que bloquea debe explicar la denegación y señalar el flujo alternativo, como la escalación humana.`
    },
    ref: "1-agentic-architecture/1-5-agent-sdk-hooks.html#pre"
  },
  {
    id: "1.5-06",
    domain: 1,
    lesson: "1.5",
    scenario: "support",
    objective: "Hook patterns (e.g., PostToolUse) that intercept tool results for transformation before the model processes them",
    concept: "hook-direction",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: `Your logistics support agent needs five new behaviors implemented with Agent SDK hooks. You must assign each one to the correct hook type based on when that hook runs in the tool execution lifecycle. Which requirements belong in a PostToolUse hook?`,
      es: `Tu agente de soporte de logística necesita cinco comportamientos nuevos implementados con hooks del Agent SDK. Debes asignar cada uno al tipo de hook correcto según cuándo se ejecuta ese hook en el ciclo de ejecución de una tool. ¿Qué requisitos van en un hook PostToolUse?`
    },
    options: [
      {
        en: `Block transfer_funds until an AML check has returned a pass result in the current session.`,
        es: `Bloquear transfer_funds hasta que un control AML haya devuelto un resultado aprobado en la sesión actual.`,
        correct: false,
        why: {
          en: `Blocking must happen before execution, so it belongs in a tool call interception (PreToolUse) hook.`,
          es: `El bloqueo debe ocurrir antes de la ejecución, así que va en un hook de interceptación de llamadas (PreToolUse).`
        }
      },
      {
        en: `Convert the Unix timestamps returned by get_customer into ISO 8601 dates before the model reads them.`,
        es: `Convertir los timestamps Unix que devuelve get_customer en fechas ISO 8601 antes de que el modelo los lea.`,
        correct: true,
        why: {
          en: `Transforming a result after execution and before the model processes it is exactly what PostToolUse is for.`,
          es: `Transformar un resultado después de la ejecución y antes de que el modelo lo procese es justo para lo que sirve PostToolUse.`
        }
      },
      {
        en: `Map one-letter shipping codes such as "S" and "P" to "shipped" and "pending" in check_shipping results.`,
        es: `Traducir los códigos de envío de una letra, como "S" y "P", a "shipped" y "pending" en los resultados de check_shipping.`,
        correct: true,
        why: {
          en: `Mapping codes inside a result is data normalization, a PostToolUse job; the model then reads one consistent vocabulary.`,
          es: `Traducir códigos dentro de un resultado es normalización de datos, trabajo de PostToolUse; así el modelo lee un vocabulario consistente.`
        }
      },
      {
        en: `Deny process_refund calls for amounts above $500 and send the case to human escalation.`,
        es: `Negar las llamadas a process_refund por importes mayores de $500 y enviar el caso a escalación humana.`,
        correct: false,
        why: {
          en: `A refund cap must stop the call before money moves; PostToolUse would fire after the refund was paid.`,
          es: `Un tope de reembolso debe detener la llamada antes de que se mueva el dinero; PostToolUse se dispararía con el reembolso ya pagado.`
        }
      },
      {
        en: `Hold approve_discount calls above 20% until a manager approves them in the approval queue.`,
        es: `Retener las llamadas a approve_discount de más del 20% hasta que un gerente las apruebe en la cola de aprobación.`,
        correct: false,
        why: {
          en: `Holding a call for approval happens before the tool runs, which is PreToolUse territory, not PostToolUse.`,
          es: `Retener una llamada para aprobarla ocurre antes de que la tool se ejecute, terreno de PreToolUse, no de PostToolUse.`
        }
      }
    ],
    takeaway: {
      en: `Pre blocks or modifies the outgoing call; Post transforms the result before the model sees it.`,
      es: `Pre bloquea o modifica la llamada saliente; Post transforma el resultado antes de que el modelo lo vea.`
    },
    ref: "1-agentic-architecture/1-5-agent-sdk-hooks.html#dos-tipos"
  },
  {
    id: "1.5-07",
    domain: 1,
    lesson: "1.5",
    scenario: "support",
    objective: "Hook patterns that intercept outgoing tool calls to enforce compliance rules (e.g., blocking refunds above a threshold)",
    concept: "gate-state-source",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `A PreToolUse hook must deny transfer_funds unless aml_check has returned a pass result earlier in the same session. The team is debating how the hook should find out whether the check passed. Which design gives the hook a deterministic answer?`,
      es: `Un hook PreToolUse debe negar transfer_funds a menos que aml_check haya devuelto un resultado aprobado antes en la misma sesión. El equipo discute cómo debe saber el hook si el control se aprobó. ¿Qué diseño le da al hook una respuesta determinista?`
    },
    options: [
      {
        en: `Have a PostToolUse hook on aml_check record a pass in session-scoped state that the PreToolUse hook then reads.`,
        es: `Hacer que un hook PostToolUse en aml_check registre la aprobación en un estado con alcance de sesión que luego lee el hook PreToolUse.`,
        correct: true,
        why: {
          en: `The tool result itself, captured by code, sets the state; no model decision sits between the check and the gate, so the guarantee is deterministic.`,
          es: `El propio resultado de la tool, capturado por código, fija el estado; ninguna decisión del modelo se interpone entre el control y el gate, así que la garantía es determinista.`
        }
      },
      {
        en: `Have the agent include an aml_passed parameter in every transfer_funds call, and let the hook read that parameter.`,
        es: `Hacer que el agente incluya un parámetro aml_passed en cada llamada a transfer_funds, y que el hook lea ese parámetro.`,
        correct: false,
        why: {
          en: `The value comes from the model, so a mistaken or invented true value would let the transfer through; the gate would be only as reliable as the model.`,
          es: `El valor viene del modelo, así que un true equivocado o inventado dejaría pasar la transferencia; el gate sería tan confiable como el modelo.`
        }
      },
      {
        en: `Have the PreToolUse hook scan the assistant's earlier messages for a sentence confirming that the AML check passed.`,
        es: `Hacer que el hook PreToolUse busque en los mensajes anteriores del assistant una frase que confirme que el control AML se aprobó.`,
        correct: false,
        why: {
          en: `Parsing natural language brings back ambiguity; the model can claim a check passed without the tool ever being called.`,
          es: `Interpretar lenguaje natural reintroduce la ambigüedad; el modelo puede afirmar que el control se aprobó sin que la tool se haya llamado nunca.`
        }
      },
      {
        en: `Have the hook ask the model, through a short side request, whether it has already run the AML check for this customer.`,
        es: `Hacer que el hook le pregunte al modelo, con una request aparte, si ya ejecutó el control AML para este cliente.`,
        correct: false,
        why: {
          en: `Asking the model makes the gate depend on a probabilistic answer, which is exactly what the hook was meant to remove.`,
          es: `Preguntarle al modelo hace que el gate dependa de una respuesta probabilística, que es justo lo que el hook debía eliminar.`
        }
      }
    ],
    takeaway: {
      en: `A gate's state must come from tool results recorded by code, never from what the model says or passes.`,
      es: `El estado de un gate debe venir de resultados de tools registrados por código, nunca de lo que el modelo dice o pasa.`
    },
    ref: "1-agentic-architecture/1-5-agent-sdk-hooks.html#pre"
  }
);

// ---------------------------------------------------------------------------
// 1.6 Task Decomposition Strategies
// ---------------------------------------------------------------------------
window.CCARF_BANK.push(
  {
    id: "1.6-01",
    domain: 1,
    lesson: "1.6",
    scenario: "codegen",
    objective: "Splitting large code reviews into per-file local analysis passes plus a separate cross-file integration pass to avoid attention dilution",
    concept: "attention-dilution-multipass",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `A code review agent processes 14 files and produces detailed feedback for the first 5 files but misses obvious bugs in files 10-14. It also flags a pattern as problematic in one file while approving identical code in another. What is the root cause and solution?`,
      es: `Un agente de revisión de código procesa 14 archivos y produce comentarios detallados para los 5 primeros, pero pasa por alto bugs obvios en los archivos 10-14. Además, marca un patrón como problemático en un archivo mientras aprueba código idéntico en otro. ¿Cuál es la causa raíz y cuál es la solución?`
    },
    options: [
      {
        en: `Add a stronger system prompt that insists on reviewing all files equally, repeated at the end of the prompt.`,
        es: `Agregar un system prompt más fuerte que insista en revisar todos los archivos por igual, repetido al final del prompt.`,
        correct: false,
        why: {
          en: `Improving the prompt does not solve attention dilution. The underlying problem is processing too many items in a single pass, an architectural problem that needs a structural fix.`,
          es: `Mejorar el prompt no resuelve la dilución de atención. El problema de fondo es procesar demasiados ítems en un solo pase, un problema de arquitectura que requiere una solución estructural.`
        }
      },
      {
        en: `Split the review into per-file local analysis passes plus a separate cross-file integration pass.`,
        es: `Dividir la revisión en pases de análisis local por archivo más un pase de integración entre archivos separado.`,
        correct: true,
        why: {
          en: `A multi-pass architecture solves attention dilution: per-file passes give every file consistent depth, and the cross-file pass catches data flow issues and keeps pattern evaluation consistent.`,
          es: `La arquitectura de varios pases resuelve la dilución de atención: los pases por archivo dan a cada archivo una profundidad consistente y el pase entre archivos detecta problemas de flujo de datos y asegura una evaluación consistente de los patrones.`
        }
      },
      {
        en: `Reduce the number of files reviewed per run to 5 and process them in batches.`,
        es: `Reducir a 5 el número de archivos revisados por ejecución y procesarlos en lotes.`,
        correct: false,
        why: {
          en: `Batches get closer to the right idea but lack the cross-file integration pass, so data flow issues between files and pattern consistency are left unaddressed.`,
          es: `Los lotes se acercan a la idea correcta, pero les falta el pase de integración entre archivos, así que no se atienden los problemas de flujo de datos entre archivos ni la consistencia de los patrones.`
        }
      },
      {
        en: `The model's context window is too small; switch to a model with a larger context window.`,
        es: `La ventana de contexto del modelo es demasiado pequeña; cambiar a un modelo con una ventana de contexto más grande.`,
        correct: false,
        why: {
          en: `Depth that fades after the first files can look like a context window running out, but contradictory verdicts on identical code point to attention dilution: too many items in one pass get uneven depth whatever the window size.`,
          es: `Una profundidad que se apaga tras los primeros archivos puede parecer una ventana de contexto que se queda sin espacio, pero los veredictos contradictorios sobre código idéntico apuntan a la dilución de atención: demasiados ítems en un pase reciben una profundidad desigual, sea cual sea el tamaño de la ventana.`
        }
      }
    ],
    takeaway: {
      en: `Attention dilution is structural: one local pass per file plus a cross-file integration pass.`,
      es: `La dilución de atención es estructural: un pase local por archivo más un pase de integración entre archivos.`
    },
    ref: "1-agentic-architecture/1-6-task-decomposition.html#practica"
  },
  {
    id: "1.6-02",
    domain: 1,
    lesson: "1.6",
    scenario: "devprod",
    objective: "Decomposing open-ended tasks (e.g., \"add comprehensive tests to a legacy codebase\") by first mapping structure, identifying high-impact areas, then creating a prioritized plan that adapts as dependencies are discovered",
    concept: "legacy-test-plan",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `An engineer asks your Agent SDK tool to "add comprehensive tests to our legacy checkout code." The code has almost no tests, and nobody has documented how its modules depend on each other. Which decomposition strategy is most likely to produce useful test coverage?`,
      es: `Un ingeniero le pide a tu herramienta construida con el Agent SDK que "agregue tests exhaustivos a nuestro código heredado de checkout". El código casi no tiene tests y nadie documentó cómo dependen sus módulos entre sí. ¿Qué estrategia de descomposición tiene más probabilidades de producir una cobertura de tests útil?`
    },
    options: [
      {
        en: `Generate tests for every file in alphabetical order with a fixed prompt, so the run is predictable and easy to monitor.`,
        es: `Generar tests para cada archivo en orden alfabético con un prompt fijo, para que la ejecución sea predecible y fácil de monitorear.`,
        correct: false,
        why: {
          en: `A fixed pipeline cannot react when it discovers, for example, that the basket module depends on an untested discount module.`,
          es: `Un pipeline fijo no puede reaccionar cuando descubre, por ejemplo, que el módulo de la cesta depende de un módulo de descuentos sin tests.`
        }
      },
      {
        en: `Map the structure first, identify high-impact areas, write a prioritized plan, and re-prioritize as dependencies surface.`,
        es: `Mapear primero la estructura, identificar las áreas de alto impacto, escribir un plan priorizado y repriorizar a medida que aparezcan dependencias.`,
        correct: true,
        why: {
          en: `Open-ended tasks need adaptive decomposition: the plan comes from what is discovered and changes as new dependencies appear.`,
          es: `Las tareas abiertas necesitan descomposición adaptativa: el plan sale de lo que se descubre y cambia cuando aparecen dependencias nuevas.`
        }
      },
      {
        en: `Write a complete, detailed test plan before reading any code, and have the agent follow it exactly without deviation.`,
        es: `Escribir un plan de tests completo y detallado antes de leer el código, y hacer que el agente lo siga al pie de la letra sin desviarse.`,
        correct: false,
        why: {
          en: `A plan written before mapping the code is guesswork, and forbidding deviation removes the adaptability the task needs.`,
          es: `Un plan escrito antes de mapear el código es adivinar, y prohibir desviaciones elimina la adaptabilidad que la tarea necesita.`
        }
      },
      {
        en: `Load the whole checkout codebase into one request and ask for comprehensive tests for all of it in a single pass.`,
        es: `Cargar todo el código de checkout en una sola request y pedir tests exhaustivos para todo en un solo pase.`,
        correct: false,
        why: {
          en: `One pass over everything invites attention dilution: shallow, uneven tests and no prioritization of the high-impact paths.`,
          es: `Un solo pase sobre todo invita a la dilución de atención: tests superficiales y desiguales, sin priorizar los caminos de alto impacto.`
        }
      }
    ],
    takeaway: {
      en: `Open-ended tasks: map, prioritize, plan, and adapt as discoveries arrive.`,
      es: `Tareas abiertas: mapear, priorizar, planificar y adaptarse a medida que llegan los hallazgos.`
    },
    ref: "1-agentic-architecture/1-6-task-decomposition.html#dinamica"
  },
  {
    id: "1.6-03",
    domain: 1,
    lesson: "1.6",
    scenario: "devprod",
    objective: "When to use fixed sequential pipelines (prompt chaining) versus dynamic adaptive decomposition based on intermediate findings",
    concept: "pattern-structured-task",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `For every new microservice, your developer productivity tool must run the same four checks (linter configuration, dependency licenses, README completeness and Dockerfile practices) and then compile one report in a fixed format. A tech lead proposes a dynamic adaptive agent "so it can decide what to check." Which pattern best fits this task?`,
      es: `Para cada microservicio nuevo, tu herramienta de productividad debe ejecutar los mismos cuatro controles (configuración del linter, licencias de dependencias, README completo y buenas prácticas del Dockerfile) y luego compilar un informe con formato fijo. Un líder técnico propone un agente dinámico y adaptativo "para que decida qué revisar". ¿Qué patrón se ajusta mejor a esta tarea?`
    },
    options: [
      {
        en: `Dynamic adaptive decomposition, so that the agent can generate new subtasks based on what each check discovers.`,
        es: `Descomposición dinámica y adaptativa, para que el agente pueda generar subtareas nuevas según lo que descubra cada control.`,
        correct: false,
        why: {
          en: `Choosing adaptive decomposition for a structured task makes runtime and output depend on intermediate findings, which is less predictable and harder to debug.`,
          es: `Elegir descomposición adaptativa para una tarea estructurada hace que el tiempo y la salida dependan de hallazgos intermedios, lo que es menos predecible y más difícil de depurar.`
        }
      },
      {
        en: `A coordinator with one research subagent per check that decides at runtime which checks each service needs.`,
        es: `Un coordinador con un subagent de investigación por control que decide en tiempo de ejecución qué controles necesita cada servicio.`,
        correct: false,
        why: {
          en: `Selecting checks at runtime contradicts the requirement that every service gets the same four checks, and adds orchestration for no benefit.`,
          es: `Elegir los controles en tiempo de ejecución contradice el requisito de que todos los servicios pasen los mismos cuatro controles, y añade orquestación sin beneficio.`
        }
      },
      {
        en: `A single prompt that asks for all four checks and the report at once, to keep the number of model calls low.`,
        es: `Un solo prompt que pida los cuatro controles y el informe a la vez, para mantener bajo el número de llamadas al modelo.`,
        correct: false,
        why: {
          en: `Bundling four distinct checks into one pass gives up the focused steps, per-step logging and debuggability that prompt chaining provides.`,
          es: `Juntar cuatro controles distintos en un pase renuncia a los pasos enfocados, al registro por paso y a la facilidad de depuración que da el prompt chaining.`
        }
      },
      {
        en: `A fixed sequential pipeline (prompt chaining) that runs the four checks in order and then compiles the report.`,
        es: `Un pipeline secuencial fijo (prompt chaining) que ejecuta los cuatro controles en orden y luego compila el informe.`,
        correct: true,
        why: {
          en: `The steps are known in advance and the input is structured, so consistency, reliability, easy debugging and monitoring matter more than adaptability.`,
          es: `Los pasos se conocen de antemano y la entrada es estructurada, así que la consistencia, la confiabilidad y la facilidad para depurar y monitorear pesan más que la adaptabilidad.`
        }
      }
    ],
    takeaway: {
      en: `Match the pattern to the task, not to what sounds sophisticated: known steps, fixed pipeline.`,
      es: `Ajusta el patrón a la tarea, no a lo que suena sofisticado: pasos conocidos, pipeline fijo.`
    },
    ref: "1-agentic-architecture/1-6-task-decomposition.html#elegir"
  },
  {
    id: "1.6-04",
    domain: 1,
    lesson: "1.6",
    scenario: "devprod",
    objective: "The value of adaptive investigation plans that generate subtasks based on what is discovered at each step",
    concept: "adaptive-investigation",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your agent investigates an intermittent failure in an unfamiliar legacy system using a fixed three-step pipeline: read the service logs, summarize the errors, recommend a fix. On one run it notices that the failures coincide with a cron job defined in a different repository, but the pipeline goes straight to recommending a fix. What is the most effective change?`,
      es: `Tu agente investiga una falla intermitente en un sistema heredado desconocido con un pipeline fijo de tres pasos: leer los logs del servicio, resumir los errores y recomendar una solución. En una ejecución nota que las fallas coinciden con un cron job definido en otro repositorio, pero el pipeline pasa directo a recomendar una solución. ¿Cuál es el cambio más efectivo?`
    },
    options: [
      {
        en: `Add a fourth fixed step that always reads the cron job definitions in every repository the organization owns.`,
        es: `Agregar un cuarto paso fijo que lea siempre las definiciones de cron jobs de todos los repositorios de la organización.`,
        correct: false,
        why: {
          en: `Adding a step for the clue seen last time still cannot follow the next unexpected lead, and reading every repository is wasteful.`,
          es: `Agregar un paso para la pista de la última vez sigue sin poder seguir la próxima pista inesperada, y leer todos los repositorios es un desperdicio.`
        }
      },
      {
        en: `Switch to a model with a larger context window so the summary step can take the cron job into account.`,
        es: `Cambiar a un modelo con una ventana de contexto más grande para que el paso de resumen tenga en cuenta el cron job.`,
        correct: false,
        why: {
          en: `The pipeline's structure, not the context size, prevents it from acting on new evidence; the cron job was already noticed.`,
          es: `Lo que le impide actuar sobre la evidencia nueva es la estructura del pipeline, no el tamaño del contexto; el cron job ya se había detectado.`
        }
      },
      {
        en: `Use dynamic adaptive decomposition, so that findings like the cron job generate new investigation subtasks.`,
        es: `Usar descomposición dinámica y adaptativa, para que hallazgos como el cron job generen nuevas subtareas de investigación.`,
        correct: true,
        why: {
          en: `Debugging an unfamiliar system is open-ended: the root cause is unknown, so the plan must adapt to what each step discovers.`,
          es: `Depurar un sistema desconocido es una tarea abierta: la causa raíz se desconoce, así que el plan debe adaptarse a lo que descubre cada paso.`
        }
      },
      {
        en: `Run the same pipeline three times and keep the recommendation that appears in at least two of the runs.`,
        es: `Ejecutar el mismo pipeline tres veces y quedarse con la recomendación que aparezca en al menos dos ejecuciones.`,
        correct: false,
        why: {
          en: `Repeating a pipeline that cannot follow leads reproduces the same blind spot three times; consensus adds no investigation.`,
          es: `Repetir un pipeline que no puede seguir pistas reproduce tres veces el mismo punto ciego; el consenso no añade investigación.`
        }
      }
    ],
    takeaway: {
      en: `Open-ended investigation needs a plan that generates subtasks from what each step discovers.`,
      es: `La investigación abierta necesita un plan que genere subtareas a partir de lo que descubre cada paso.`
    },
    ref: "1-agentic-architecture/1-6-task-decomposition.html#dinamica"
  },
  {
    id: "1.6-05",
    domain: 1,
    lesson: "1.6",
    scenario: "codegen",
    objective: "Splitting large code reviews into per-file local analysis passes plus a separate cross-file integration pass to avoid attention dilution",
    concept: "batching-without-integration",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `To fix inconsistent reviews of a 30-file pull request, your team split it into six batches of five files. Depth within each batch improved, but the review missed that file 8 changed calculate_tax() to require a region argument while file 27 still calls it with a single argument. What is the best way to restructure the review?`,
      es: `Para corregir revisiones inconsistentes de una pull request de 30 archivos, tu equipo la dividió en seis lotes de cinco archivos. La profundidad dentro de cada lote mejoró, pero la revisión no detectó que el archivo 8 cambió calculate_tax() para exigir un argumento region mientras el archivo 27 la sigue llamando con un solo argumento. ¿Cuál es la mejor forma de reestructurar la revisión?`
    },
    options: [
      {
        en: `Review each file in its own pass, then run a separate cross-file integration pass over the results.`,
        es: `Revisar cada archivo en su propio pase y después ejecutar un pase de integración entre archivos separado sobre los resultados.`,
        correct: true,
        why: {
          en: `Per-file passes give consistent local depth, and the integration pass checks data flow, API consistency and pattern use across all files.`,
          es: `Los pases por archivo dan una profundidad local consistente, y el pase de integración revisa el flujo de datos, la consistencia de la API y el uso de patrones en todos los archivos.`
        }
      },
      {
        en: `Use smaller batches of three files each, so that every file gets even more attention within its batch.`,
        es: `Usar lotes más pequeños, de tres archivos cada uno, para que cada archivo reciba todavía más atención dentro de su lote.`,
        correct: false,
        why: {
          en: `Smaller batches still never see files 8 and 27 together, so the cross-batch problem stays invisible.`,
          es: `Los lotes más pequeños siguen sin ver juntos los archivos 8 y 27, así que el problema entre lotes sigue siendo invisible.`
        }
      },
      {
        en: `Put all 30 files back into one pass, using a model with a larger context window and a stricter prompt.`,
        es: `Volver a poner los 30 archivos en un solo pase, con un modelo de ventana de contexto más grande y un prompt más estricto.`,
        correct: false,
        why: {
          en: `A larger window and a stricter prompt still leave every file in one pass, so attention dilution comes back.`,
          es: `Una ventana más grande y un prompt más estricto siguen dejando todos los archivos en un pase, así que la dilución de atención regresa.`
        }
      },
      {
        en: `Tell each batch to also infer how its files are used elsewhere in the PR, based only on the function names.`,
        es: `Pedirle a cada lote que también deduzca cómo se usan sus archivos en el resto de la PR, solo a partir de los nombres de las funciones.`,
        correct: false,
        why: {
          en: `Guessing about files outside the batch is unreliable; cross-file issues need a dedicated pass that actually sees the relationships.`,
          es: `Adivinar sobre archivos fuera del lote no es confiable; los problemas entre archivos necesitan un pase dedicado que vea de verdad las relaciones.`
        }
      }
    ],
    takeaway: {
      en: `Batching without a cross-file integration pass still misses issues that cross batch boundaries.`,
      es: `Agrupar en lotes sin un pase de integración entre archivos sigue perdiendo los problemas que cruzan de un lote a otro.`
    },
    ref: "1-agentic-architecture/1-6-task-decomposition.html#ej-lotes"
  },
  {
    id: "1.6-06",
    domain: 1,
    lesson: "1.6",
    scenario: "devprod",
    objective: "Selecting task decomposition patterns appropriate to the workflow: prompt chaining for predictable multi-aspect reviews, dynamic decomposition for open-ended investigation tasks",
    concept: "pattern-selection",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: `Your platform team is choosing a decomposition pattern for five upcoming agent workloads and wants to avoid picking whatever sounds most sophisticated. Which workloads are best served by dynamic adaptive decomposition rather than a fixed sequential pipeline?`,
      es: `Tu equipo de plataforma está eligiendo un patrón de descomposición para cinco cargas de trabajo de agentes y quiere evitar elegir lo que suene más sofisticado. ¿Qué cargas de trabajo se resuelven mejor con descomposición dinámica y adaptativa que con un pipeline secuencial fijo?`
    },
    options: [
      {
        en: `Reviewing each pull request with per-file analysis passes followed by a cross-file integration pass.`,
        es: `Revisar cada pull request con pases de análisis por archivo seguidos de un pase de integración entre archivos.`,
        correct: false,
        why: {
          en: `Multi-file code review is predictable: the per-file plus integration structure is known in advance, which suits prompt chaining.`,
          es: `La revisión de código de varios archivos es predecible: la estructura por archivo más integración se conoce de antemano, lo que encaja con el prompt chaining.`
        }
      },
      {
        en: `Extracting the same seven fields from every supplier invoice into a predefined output format.`,
        es: `Extraer los mismos siete campos de cada factura de proveedor en un formato de salida predefinido.`,
        correct: false,
        why: {
          en: `Document extraction has predetermined fields and format, so a fixed pipeline gives consistent, debuggable results.`,
          es: `La extracción de documentos tiene campos y formato predeterminados, así que un pipeline fijo da resultados consistentes y fáciles de depurar.`
        }
      },
      {
        en: `Running the same four compliance checks on every new service and compiling a standard report.`,
        es: `Ejecutar los mismos cuatro controles de cumplimiento en cada servicio nuevo y compilar un informe estándar.`,
        correct: false,
        why: {
          en: `Known, repeated steps favor a fixed pipeline; adaptivity would only make runtime and output less predictable.`,
          es: `Los pasos conocidos y repetidos favorecen un pipeline fijo; la adaptabilidad solo haría menos predecibles el tiempo y la salida.`
        }
      },
      {
        en: `Exploring an unfamiliar legacy codebase to work out how payment data flows between its modules.`,
        es: `Explorar un codebase heredado desconocido para entender cómo fluyen los datos de pago entre sus módulos.`,
        correct: true,
        why: {
          en: `Legacy exploration is open-ended: dependencies and problems surface during the investigation, so the plan has to adapt.`,
          es: `Explorar código heredado es una tarea abierta: las dependencias y los problemas aparecen durante la investigación, así que el plan tiene que adaptarse.`
        }
      },
      {
        en: `Debugging an intermittent production failure in a system whose root cause nobody has identified yet.`,
        es: `Depurar una falla intermitente de producción en un sistema cuya causa raíz nadie ha identificado todavía.`,
        correct: true,
        why: {
          en: `With an unknown root cause, each finding should shape the next step; a fixed plan cannot follow new leads.`,
          es: `Con una causa raíz desconocida, cada hallazgo debe definir el siguiente paso; un plan fijo no puede seguir pistas nuevas.`
        }
      }
    ],
    takeaway: {
      en: `Unknown scope or root cause: dynamic decomposition; known, repeatable steps: fixed pipeline.`,
      es: `Alcance o causa raíz desconocidos: descomposición dinámica; pasos conocidos y repetibles: pipeline fijo.`
    },
    ref: "1-agentic-architecture/1-6-task-decomposition.html#elegir"
  },
  {
    id: "1.6-07",
    domain: 1,
    lesson: "1.6",
    scenario: "codegen",
    objective: "Prompt chaining patterns that break reviews into sequential steps (e.g., analyze each file individually, then run a cross-file integration pass)",
    concept: "integration-pass-input",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Your review chain runs one local analysis pass per file on a 25-file pull request and then a separate cross-file integration pass. You are now designing the input to that integration pass so it can check data flow, API consistency and whether the same pattern was judged the same way everywhere. What should the integration pass receive?`,
      es: `Tu cadena de revisión ejecuta un pase de análisis local por archivo sobre una pull request de 25 archivos y después un pase de integración entre archivos separado. Ahora diseñas la entrada de ese pase de integración para que revise el flujo de datos, la consistencia de la API y si el mismo patrón se juzgó igual en todas partes. ¿Qué debe recibir el pase de integración?`
    },
    options: [
      {
        en: `The raw contents of all 25 files concatenated into one prompt, so that the pass can re-review every file from scratch.`,
        es: `El contenido crudo de los 25 archivos concatenado en un solo prompt, para que el pase pueda volver a revisar cada archivo desde cero.`,
        correct: false,
        why: {
          en: `Re-reading every file in one prompt recreates the single-pass setup and its attention dilution.`,
          es: `Volver a leer todos los archivos en un prompt recrea el esquema de un solo pase y su dilución de atención.`
        }
      },
      {
        en: `The structured per-file findings plus structural data such as the import graph, with instructions to focus on cross-file issues.`,
        es: `Los hallazgos estructurados de cada archivo más datos de estructura como el grafo de imports, con instrucciones de centrarse en problemas entre archivos.`,
        correct: true,
        why: {
          en: `In prompt chaining each step builds on the previous step's output; per-file findings plus the import graph let the pass focus on the relationships between files.`,
          es: `En el prompt chaining cada paso parte de la salida del anterior; los hallazgos por archivo más el grafo de imports permiten que el pase se centre en las relaciones entre archivos.`
        }
      },
      {
        en: `Only the files with the most issues found in the local passes, since the remaining files have already been reviewed.`,
        es: `Solo los archivos con más problemas encontrados en los pases locales, ya que los demás archivos ya se revisaron.`,
        correct: false,
        why: {
          en: `Cross-file problems often involve files with no local issues, such as a caller of a changed function, so filtering by issue count misses them.`,
          es: `Los problemas entre archivos suelen involucrar archivos sin problemas locales, como quien llama a una función cambiada, así que filtrar por cantidad de problemas los pierde.`
        }
      },
      {
        en: `The final compiled review report, so that the pass can confirm the report is internally consistent before it is posted.`,
        es: `El informe final de revisión ya compilado, para que el pase confirme que el informe es coherente antes de publicarlo.`,
        correct: false,
        why: {
          en: `Compiling the report comes after integration; checking the report's wording cannot discover data flow or API problems between files.`,
          es: `Compilar el informe va después de la integración; revisar la redacción del informe no puede descubrir problemas de flujo de datos o de API entre archivos.`
        }
      }
    ],
    takeaway: {
      en: `The integration pass consumes the per-file outputs and focuses on relationships between files.`,
      es: `El pase de integración consume las salidas por archivo y se centra en las relaciones entre archivos.`
    },
    ref: "1-agentic-architecture/1-6-task-decomposition.html#solucion"
  }
);

// ---------------------------------------------------------------------------
// 1.7 Session State and Resumption
// ---------------------------------------------------------------------------
window.CCARF_BANK.push(
  {
    id: "1.7-01",
    domain: 1,
    lesson: "1.7",
    scenario: "codegen",
    objective: "Choosing between session resumption (when prior context is mostly valid) and starting fresh with injected summaries (when prior tool results are stale)",
    concept: "stale-core-files",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `A developer resumes a Claude Code session after modifying 3 files in a 50-file codebase. The 3 files are the core modules, and most of the session's earlier reasoning was built on their old versions. The agent gives contradictory advice about the modified files because it is reasoning from stale tool results. The other 47 files are untouched, and the developer has no time to have them all read again. What is the correct approach?`,
      es: `Un desarrollador reanuda una sesión de Claude Code después de modificar 3 archivos en un codebase de 50. Los 3 archivos son los módulos núcleo, y la mayor parte del razonamiento anterior de la sesión se construyó sobre sus versiones viejas. El agente da consejos contradictorios sobre los archivos modificados porque razona a partir de tool results obsoletos. Los otros 47 archivos no se tocaron, y el desarrollador no tiene tiempo para que se vuelvan a leer todos. ¿Cuál es el enfoque correcto?`
    },
    options: [
      {
        en: `Start a new session with an injected summary of the findings that are still valid, naming the 3 changed files for targeted re-analysis.`,
        es: `Iniciar una sesión nueva con un resumen inyectado de los hallazgos que siguen siendo válidos, indicando los 3 archivos cambiados para un re-análisis dirigido.`,
        correct: true,
        why: {
          en: `A fresh session with summary injection avoids the stale tool results, and naming the 3 changed files allows targeted re-analysis without spending time on files that did not change.`,
          es: `Una sesión nueva con inyección de resumen evita los tool results obsoletos, e indicar los 3 archivos cambiados permite un re-análisis dirigido sin perder tiempo en los archivos que no cambiaron.`
        }
      },
      {
        en: `Use fork_session to branch the session, so the new branch picks up the 3 changed files while the original keeps the earlier state.`,
        es: `Usar fork_session para ramificar la sesión, de modo que la rama nueva tome los 3 archivos cambiados mientras la original conserva el estado anterior.`,
        correct: false,
        why: {
          en: `fork_session creates an independent exploration branch from a shared baseline, and that baseline still carries the stale results. It is for divergent approaches, not for refreshing stale context after file changes.`,
          es: `fork_session crea una rama de exploración independiente desde una base compartida, y esa base todavía arrastra los resultados obsoletos. Sirve para enfoques divergentes, no para actualizar el contexto obsoleto tras cambios en archivos.`
        }
      },
      {
        en: `Resume the session and ask the agent to re-read only the 3 modified files, overwriting the stale results already in the context window.`,
        es: `Reanudar la sesión y pedirle al agente que relea solo los 3 archivos modificados, sobrescribiendo los resultados obsoletos que ya están en la ventana de contexto.`,
        correct: false,
        why: {
          en: `Pointing a resumed session at the 3 changed files looks efficient, but most of the session's reasoning was built on the old versions, and a later read does not overwrite an earlier one. Conclusions drawn from stale results stay in context.`,
          es: `Apuntar una sesión reanudada a los 3 archivos cambiados parece eficiente, pero la mayor parte del razonamiento se construyó sobre las versiones viejas, y una lectura posterior no sobrescribe una anterior. Las conclusiones sacadas de resultados obsoletos se quedan en el contexto.`
        }
      },
      {
        en: `Start a completely new session and have the agent re-analyze all 50 files from scratch so nothing stale carries into the new context.`,
        es: `Iniciar una sesión completamente nueva y hacer que el agente vuelva a analizar los 50 archivos desde cero para que nada obsoleto pase al contexto nuevo.`,
        correct: false,
        why: {
          en: `The other 47 files were untouched and there is no time to read them all again, so re-analyzing all 50 wastes time. A fresh session with summary injection plus a targeted re-read of the 3 changed files covers what moved.`,
          es: `Los otros 47 archivos no se tocaron y no hay tiempo para releerlos todos, así que volver a analizar los 50 desperdicia tiempo. Una sesión nueva con inyección de resumen más la relectura dirigida de los 3 archivos cambiados cubre lo que se movió.`
        }
      }
    ],
    takeaway: {
      en: `Core files changed and most reasoning depends on them: fresh session, structured summary, targeted re-analysis.`,
      es: `Si cambiaron archivos núcleo y casi todo el razonamiento depende de ellos: sesión nueva, resumen estructurado y re-análisis dirigido.`
    },
    ref: "1-agentic-architecture/1-7-session-state-resumption.html#practica"
  },
  {
    id: "1.7-02",
    domain: 1,
    lesson: "1.7",
    scenario: "codegen",
    objective: "Using --resume with session names to continue named investigation sessions across work sessions",
    concept: "named-resume",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `On Friday a developer ran a long Claude Code investigation of a flaky payments test in a session named payments-audit. Nobody has touched the repository since. On Monday she wants to continue exactly where she stopped, with all of the earlier reasoning and tool results available. What should she do?`,
      es: `El viernes una desarrolladora hizo una larga investigación con Claude Code sobre un test de pagos inestable, en una sesión llamada payments-audit. Nadie tocó el repositorio desde entonces. El lunes quiere seguir exactamente donde se quedó, con todo el razonamiento y los tool results anteriores disponibles. ¿Qué debe hacer?`
    },
    options: [
      {
        en: `Start a new session, inject a short summary of Friday's findings, and then re-read the files involved.`,
        es: `Iniciar una sesión nueva, inyectar un resumen breve de los hallazgos del viernes y luego releer los archivos implicados.`,
        correct: false,
        why: {
          en: `A fresh start with a summary is for stale or cluttered context; here it discards valid history for no benefit.`,
          es: `Empezar de cero con un resumen es para contexto obsoleto o saturado; aquí descarta un historial válido sin ningún beneficio.`
        }
      },
      {
        en: `Fork the payments-audit session with fork_session and continue the investigation inside the new branch.`,
        es: `Bifurcar la sesión payments-audit con fork_session y continuar la investigación dentro de la rama nueva.`,
        correct: false,
        why: {
          en: `Forking is for divergent exploration from a shared baseline; continuing a single line of investigation is what resume is for.`,
          es: `Bifurcar sirve para la exploración divergente desde una base compartida; continuar una sola línea de investigación es para lo que sirve resume.`
        }
      },
      {
        en: `Start a new session and ask the agent to re-explore the repository so that its context is fully current.`,
        es: `Iniciar una sesión nueva y pedirle al agente que vuelva a explorar el repositorio para que su contexto esté totalmente al día.`,
        correct: false,
        why: {
          en: `Full re-exploration repeats work that is still valid and throws away Friday's reasoning.`,
          es: `Volver a explorar todo repite trabajo que sigue siendo válido y tira el razonamiento del viernes.`
        }
      },
      {
        en: `Run claude --resume payments-audit to continue the named session with its full history intact.`,
        es: `Ejecutar claude --resume payments-audit para continuar la sesión con nombre con todo su historial intacto.`,
        correct: true,
        why: {
          en: `Nothing changed, so the prior context is still valid; resuming the named session is the most efficient way to continue the same line of work.`,
          es: `No cambió nada, así que el contexto anterior sigue siendo válido; reanudar la sesión con nombre es la forma más eficiente de continuar la misma línea de trabajo.`
        }
      }
    ],
    takeaway: {
      en: `Prior context still valid: --resume the named session.`,
      es: `Si el contexto anterior sigue siendo válido: --resume de la sesión con nombre.`
    },
    ref: "1-agentic-architecture/1-7-session-state-resumption.html#op-resume"
  },
  {
    id: "1.7-03",
    domain: 1,
    lesson: "1.7",
    scenario: "devprod",
    objective: "Using fork_session to create parallel exploration branches (e.g., comparing two testing strategies or refactoring approaches from a shared codebase analysis)",
    concept: "fork-compare-strategies",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `After a session that thoroughly analyzed your codebase, the team wants to compare two testing strategies: contract tests at service boundaries versus end-to-end tests of key user journeys. Each strategy should be developed from the same analysis, and neither should be influenced by the other's conclusions. Which approach best meets these goals?`,
      es: `Después de una sesión que analizó a fondo tu codebase, el equipo quiere comparar dos estrategias de testing: contract tests en los límites entre servicios frente a tests end-to-end de los recorridos clave de usuario. Cada estrategia debe desarrollarse a partir del mismo análisis, y ninguna debe verse influida por las conclusiones de la otra. ¿Qué enfoque cumple mejor estos objetivos?`
    },
    options: [
      {
        en: `Resume the session, develop the contract-testing strategy first, then ask the agent to set it aside and develop the other one.`,
        es: `Reanudar la sesión, desarrollar primero la estrategia de contract tests y luego pedirle al agente que la deje de lado y desarrolle la otra.`,
        correct: false,
        why: {
          en: `Asking the agent to "set aside" earlier work does not remove it from the history; the second strategy would still be shaped by the first.`,
          es: `Pedirle al agente que "deje de lado" el trabajo anterior no lo quita del historial; la segunda estrategia seguiría influida por la primera.`
        }
      },
      {
        en: `Resume the session and ask the agent to develop both strategies side by side in separate sections of a single answer.`,
        es: `Reanudar la sesión y pedirle al agente que desarrolle ambas estrategias lado a lado en secciones separadas de una sola respuesta.`,
        correct: false,
        why: {
          en: `Developing both in one conversation lets each strategy influence the other, which is exactly what the team wants to avoid.`,
          es: `Desarrollar ambas en una misma conversación deja que cada estrategia influya en la otra, justo lo que el equipo quiere evitar.`
        }
      },
      {
        en: `Use fork_session twice from the analysis session, and develop one strategy in each independent branch.`,
        es: `Usar fork_session dos veces desde la sesión de análisis y desarrollar una estrategia en cada rama independiente.`,
        correct: true,
        why: {
          en: `Each fork starts from the shared analysis baseline and then evolves independently; neither branch can see the other's results.`,
          es: `Cada fork parte de la base de análisis compartida y luego evoluciona de forma independiente; ninguna rama puede ver los resultados de la otra.`
        }
      },
      {
        en: `Start two new sessions without any prior context and have each one analyze the codebase again before planning.`,
        es: `Iniciar dos sesiones nuevas sin contexto previo y hacer que cada una vuelva a analizar el codebase antes de planificar.`,
        correct: false,
        why: {
          en: `Re-analyzing twice wastes the existing analysis and can produce two different baselines, which undermines a fair comparison.`,
          es: `Analizar dos veces desperdicia el análisis existente y puede producir dos bases distintas, lo que debilita una comparación justa.`
        }
      }
    ],
    takeaway: {
      en: `Comparing divergent approaches from one baseline: fork_session, one branch per approach.`,
      es: `Para comparar enfoques divergentes desde una misma base: fork_session, una rama por enfoque.`
    },
    ref: "1-agentic-architecture/1-7-session-state-resumption.html#op-fork"
  },
  {
    id: "1.7-04",
    domain: 1,
    lesson: "1.7",
    scenario: "codegen",
    objective: "Informing a resumed session about specific file changes for targeted re-analysis rather than requiring full re-exploration",
    concept: "resume-inform-changes",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `Yesterday's Claude Code session analyzed a 60-file service in depth. Since then, a developer changed one peripheral helper that formats log messages; none of yesterday's conclusions depended on it, and every other file is untouched. Today the team wants to keep going with the full prior context. What is the best approach?`,
      es: `La sesión de Claude Code de ayer analizó a fondo un servicio de 60 archivos. Desde entonces, un desarrollador cambió un helper periférico que da formato a los mensajes de log; ninguna conclusión de ayer dependía de él, y los demás archivos no se tocaron. Hoy el equipo quiere seguir con todo el contexto anterior. ¿Cuál es el mejor enfoque?`
    },
    options: [
      {
        en: `Resume the session and tell the agent which helper file changed and how, so it re-analyzes only that file.`,
        es: `Reanudar la sesión y decirle al agente qué helper cambió y cómo, para que vuelva a analizar solo ese archivo.`,
        correct: true,
        why: {
          en: `When prior context is mostly valid, resume and inform the agent about the specific change; targeted re-analysis avoids both stale reasoning about that file and a full re-exploration.`,
          es: `Cuando el contexto anterior es válido en su mayor parte, se reanuda y se informa al agente del cambio concreto; el re-análisis dirigido evita tanto el razonamiento obsoleto sobre ese archivo como una re-exploración completa.`
        }
      },
      {
        en: `Start a fresh session with a structured summary of yesterday's findings, because any file change makes earlier tool results unusable.`,
        es: `Iniciar una sesión nueva con un resumen estructurado de los hallazgos de ayer, porque cualquier cambio en un archivo vuelve inservibles los tool results anteriores.`,
        correct: false,
        why: {
          en: `A fresh start is for when most prior tool results are stale. Here the context is mostly valid, so discarding it loses useful history.`,
          es: `Empezar de cero es para cuando la mayoría de los tool results anteriores están obsoletos. Aquí el contexto es válido en su mayor parte, así que descartarlo pierde historial útil.`
        }
      },
      {
        en: `Resume the session without mentioning the change, since the agent will notice the modified file the next time it reads it.`,
        es: `Reanudar la sesión sin mencionar el cambio, ya que el agente notará el archivo modificado la próxima vez que lo lea.`,
        correct: false,
        why: {
          en: `The agent has no reason to re-read a file it believes it already knows; without being told, it keeps reasoning from the old version.`,
          es: `El agente no tiene motivo para releer un archivo que cree conocer; si nadie se lo dice, sigue razonando con la versión vieja.`
        }
      },
      {
        en: `Start a fresh session and have the agent re-explore all 60 files, so that every conclusion reflects the current code.`,
        es: `Iniciar una sesión nueva y hacer que el agente vuelva a explorar los 60 archivos, para que cada conclusión refleje el código actual.`,
        correct: false,
        why: {
          en: `Re-exploring 60 files because one peripheral file changed wastes time; the earlier analysis still covers everything else.`,
          es: `Volver a explorar 60 archivos porque cambió uno periférico desperdicia tiempo; el análisis anterior sigue cubriendo todo lo demás.`
        }
      }
    ],
    takeaway: {
      en: `Context mostly valid: resume and name the changed files for targeted re-analysis.`,
      es: `Si el contexto es válido en su mayor parte: reanudar e indicar los archivos cambiados para un re-análisis dirigido.`
    },
    ref: "1-agentic-architecture/1-7-session-state-resumption.html#reanalisis"
  },
  {
    id: "1.7-05",
    domain: 1,
    lesson: "1.7",
    scenario: "codegen",
    objective: "Why starting a new session with a structured summary is more reliable than resuming with stale tool results",
    concept: "reread-appends",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `A developer fixed bugs in three core files that most of a session's analysis relied on, resumed the session, and asked the agent to re-read those three files. Questions about the three files now get correct answers, but when asked to review an unrelated module, the agent recommends a workaround for one of the bugs that was already fixed. What best explains this behavior?`,
      es: `Un desarrollador corrigió bugs en tres archivos núcleo de los que dependía la mayor parte del análisis de una sesión, reanudó la sesión y le pidió al agente que releyera esos tres archivos. Las preguntas sobre esos tres archivos ya reciben respuestas correctas, pero al pedirle que revise un módulo no relacionado, el agente recomienda un parche para uno de los bugs que ya se corrigieron. ¿Qué explica mejor este comportamiento?`
    },
    options: [
      {
        en: `The re-read returned cached copies of the three files, because Claude Code keeps file contents from earlier reads for the session.`,
        es: `La relectura devolvió copias en caché de los tres archivos, porque Claude Code conserva durante la sesión el contenido de las lecturas anteriores.`,
        correct: false,
        why: {
          en: `The direct answers about the three files are correct, which shows the new reads arrived; the problem is the old content that is still there too.`,
          es: `Las respuestas directas sobre los tres archivos son correctas, lo que demuestra que las lecturas nuevas llegaron; el problema es el contenido viejo, que también sigue ahí.`
        }
      },
      {
        en: `The re-reads were appended to the history; the stale results and conclusions remain and still sway tangential decisions.`,
        es: `Las relecturas se agregaron al historial; los resultados obsoletos y sus conclusiones siguen ahí e influyen en las decisiones tangenciales.`,
        correct: true,
        why: {
          en: `A later read does not overwrite an earlier one. Stale tool results and the conclusions built on them stay in context, which is why a fresh session with a structured summary is more reliable.`,
          es: `Una lectura posterior no sobrescribe una anterior. Los tool results obsoletos y las conclusiones basadas en ellos se quedan en el contexto; por eso una sesión nueva con un resumen estructurado es más confiable.`
        }
      },
      {
        en: `The session reached its context limit, so the new reads of the three files were silently dropped from the conversation.`,
        es: `La sesión llegó a su límite de contexto, así que las lecturas nuevas de los tres archivos se descartaron sin aviso de la conversación.`,
        correct: false,
        why: {
          en: `If the reads had been dropped, questions about the three files would also be answered wrongly; they are not.`,
          es: `Si las lecturas se hubieran descartado, las preguntas sobre los tres archivos también tendrían respuestas erróneas; no es así.`
        }
      },
      {
        en: `The session should have been forked after the re-read, because fork_session refreshes the tool results in the new branch.`,
        es: `La sesión debió bifurcarse después de la relectura, porque fork_session actualiza los tool results en la rama nueva.`,
        correct: false,
        why: {
          en: `A fork copies the existing history, stale results included; it refreshes nothing.`,
          es: `Un fork copia el historial existente, resultados obsoletos incluidos; no actualiza nada.`
        }
      }
    ],
    takeaway: {
      en: `Re-reading appends; it does not erase stale results. After core changes, start fresh with a summary.`,
      es: `Releer agrega, no borra los resultados obsoletos. Tras cambios en archivos núcleo, empieza de cero con un resumen.`
    },
    ref: "1-agentic-architecture/1-7-session-state-resumption.html#ej-tangencial"
  },
  {
    id: "1.7-06",
    domain: 1,
    lesson: "1.7",
    scenario: "codegen",
    objective: "Choosing between session resumption (when prior context is mostly valid) and starting fresh with injected summaries (when prior tool results are stale)",
    concept: "fresh-start-triggers",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: `Your team is writing guidelines for when developers should start a fresh Claude Code session with an injected summary instead of resuming a previous session. Which situations call for a fresh start with a structured summary?`,
      es: `Tu equipo está escribiendo pautas sobre cuándo los desarrolladores deben iniciar una sesión nueva de Claude Code con un resumen inyectado en lugar de reanudar una sesión anterior. ¿Qué situaciones piden empezar de cero con un resumen estructurado?`
    },
    options: [
      {
        en: `A dependency upgrade landed overnight and may have indirectly changed many files the earlier analysis relied on.`,
        es: `Anoche entró una actualización de dependencias que pudo cambiar de forma indirecta muchos archivos en los que se apoyaba el análisis anterior.`,
        correct: true,
        why: {
          en: `Indirect changes can make many prior tool results stale; a clean session with a summary avoids reasoning from outdated reads.`,
          es: `Los cambios indirectos pueden dejar obsoletos muchos tool results anteriores; una sesión limpia con un resumen evita razonar con lecturas desactualizadas.`
        }
      },
      {
        en: `Work continues from yesterday on the same investigation, and no files in the repository have changed since then.`,
        es: `El trabajo sigue desde ayer con la misma investigación, y ningún archivo del repositorio cambió desde entonces.`,
        correct: false,
        why: {
          en: `Valid prior context is the case for --resume, which keeps the full history.`,
          es: `Un contexto anterior válido es el caso de --resume, que conserva el historial completo.`
        }
      },
      {
        en: `A multi-day session's history is cluttered with irrelevant tool results, and the agent's answers have become less focused.`,
        es: `El historial de una sesión de varios días está saturado de tool results irrelevantes y las respuestas del agente perdieron foco.`,
        correct: true,
        why: {
          en: `A degraded, cluttered context benefits from a clean baseline that keeps the conclusions and drops the noise.`,
          es: `Un contexto degradado y saturado se beneficia de una base limpia que conserva las conclusiones y deja fuera el ruido.`
        }
      },
      {
        en: `The developer wants to compare two refactoring approaches that both build on the same completed code analysis.`,
        es: `El desarrollador quiere comparar dos enfoques de refactorización que parten del mismo análisis de código ya terminado.`,
        correct: false,
        why: {
          en: `Divergent exploration from a shared baseline is what fork_session is for.`,
          es: `La exploración divergente desde una base compartida es para lo que sirve fork_session.`
        }
      },
      {
        en: `One peripheral configuration file changed, the rest of the analysis is still valid, and the change is easy to describe.`,
        es: `Cambió un archivo de configuración periférico, el resto del análisis sigue siendo válido y el cambio es fácil de describir.`,
        correct: false,
        why: {
          en: `When most of the context is still valid, resume and tell the agent about the specific change for targeted re-analysis.`,
          es: `Cuando la mayor parte del contexto sigue siendo válida, se reanuda y se le informa al agente del cambio concreto para un re-análisis dirigido.`
        }
      }
    ],
    takeaway: {
      en: `Fresh start plus summary when tool results are stale or the context is degraded; otherwise resume or fork.`,
      es: `Empezar de cero con resumen cuando los tool results están obsoletos o el contexto está degradado; si no, reanudar o bifurcar.`
    },
    ref: "1-agentic-architecture/1-7-session-state-resumption.html#matriz"
  },
  {
    id: "1.7-07",
    domain: 1,
    lesson: "1.7",
    scenario: "devprod",
    objective: "Why starting a new session with a structured summary is more reliable than resuming with stale tool results",
    concept: "summary-content",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: `A developer is starting a fresh session after fixing three core files that yesterday's analysis of a 50-file service relied on. She is drafting the summary to inject into the new session's first prompt. Which content makes the most effective injected summary?`,
      es: `Una desarrolladora va a iniciar una sesión nueva después de corregir tres archivos núcleo en los que se apoyaba el análisis de ayer de un servicio de 50 archivos. Está redactando el resumen que va a inyectar en el primer prompt de la sesión nueva. ¿Qué contenido hace más efectivo el resumen inyectado?`
    },
    options: [
      {
        en: `The complete transcript of yesterday's session, including every file's contents as the agent read them, so nothing is lost.`,
        es: `La transcripción completa de la sesión de ayer, incluido el contenido de cada archivo tal como lo leyó el agente, para no perder nada.`,
        correct: false,
        why: {
          en: `Pasting the old transcript brings back the stale file contents that the fresh start was meant to leave behind.`,
          es: `Pegar la transcripción vieja trae de vuelta el contenido obsoleto de los archivos que el nuevo comienzo debía dejar atrás.`
        }
      },
      {
        en: `Only the names of the three changed files, so the new session forms its own view without being biased by earlier work.`,
        es: `Solo los nombres de los tres archivos cambiados, para que la sesión nueva se forme su propia opinión sin el sesgo del trabajo anterior.`,
        correct: false,
        why: {
          en: `Without the earlier findings, the session must rediscover everything about the 47 unchanged files, which wastes the prior work.`,
          es: `Sin los hallazgos anteriores, la sesión tiene que redescubrir todo sobre los 47 archivos sin cambios, lo que desperdicia el trabajo previo.`
        }
      },
      {
        en: `The ID of yesterday's session, so the new session can retrieve whatever earlier tool results it decides it needs.`,
        es: `El ID de la sesión de ayer, para que la sesión nueva recupere los tool results anteriores que decida que necesita.`,
        correct: false,
        why: {
          en: `Pointing back to the old session invites the stale results in again; the point of a fresh start is a curated summary, not the raw history.`,
          es: `Apuntar a la sesión vieja vuelve a dejar entrar los resultados obsoletos; el sentido de empezar de cero es un resumen curado, no el historial crudo.`
        }
      },
      {
        en: `Still-valid conclusions on the 47 unchanged files, what was fixed in the three files, and a request to re-analyze only those three.`,
        es: `Las conclusiones aún válidas sobre los 47 archivos sin cambios, qué se corrigió en los tres archivos y la petición de re-analizar solo esos tres.`,
        correct: true,
        why: {
          en: `A structured summary keeps what was learned, flags what changed and directs targeted re-analysis, without carrying any stale tool output.`,
          es: `Un resumen estructurado conserva lo aprendido, señala lo que cambió y dirige el re-análisis, sin arrastrar ninguna salida obsoleta de las tools.`
        }
      }
    ],
    takeaway: {
      en: `Inject conclusions and the list of changed files, never the raw stale tool output.`,
      es: `Inyecta conclusiones y la lista de archivos cambiados, nunca la salida cruda y obsoleta de las tools.`
    },
    ref: "1-agentic-architecture/1-7-session-state-resumption.html#reanalisis"
  }
);

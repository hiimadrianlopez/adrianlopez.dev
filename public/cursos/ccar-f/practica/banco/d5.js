// Banco CCAR-F · Dominio 5 · Context Management & Reliability
window.CCARF_BANK = window.CCARF_BANK || [];

// ---------- 5.1 Context Window Management ----------
window.CCARF_BANK.push(
  {
    id: "5.1-01",
    domain: 5,
    lesson: "5.1",
    scenario: "support",
    objective: "Extracting transactional facts (amounts, dates, order numbers, statuses) into a persistent 'case facts' block included in each prompt, outside summarized history",
    concept: "case-facts-block",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A support agent's conversation history is summarised between turns. After several turns it refers to 'your recent refund request' instead of the $247.83 refund for order #8891. The summariser was told to keep every figure verbatim. Sessions run longer than any context window. What is the most effective fix?",
      es: "El historial de un agente de soporte se resume entre turnos. Tras varios turnos, el agente se refiere a 'tu reciente solicitud de reembolso' en lugar del reembolso de $247.83 del pedido #8891. Al resumidor se le pidió conservar cada cifra literalmente. Las sesiones duran más de lo que cabe en cualquier ventana de contexto. ¿Cuál es la solución más efectiva?"
    },
    options: [
      {
        en: "Instruct the model to preserve every amount, date and order number verbatim whenever it summarises earlier turns.",
        es: "Indicarle al modelo que conserve literalmente cada importe, fecha y número de pedido siempre que resuma turnos anteriores.",
        correct: false,
        why: {
          en: "The summariser was already told to keep every figure verbatim and the $247.83 was still lost. An instruction to a summariser is probabilistic, and a value it drops disappears from every later turn; the facts need a place outside the summarised history.",
          es: "Al resumidor ya se le pidió conservar cada cifra literalmente y los $247.83 igual se perdieron. Una instrucción a un resumidor es probabilística, y un valor que descarta desaparece de todos los turnos posteriores; los hechos necesitan un lugar fuera del historial resumido."
        }
      },
      {
        en: "Extract the transactional facts into a persistent case facts block kept outside the summarised history.",
        es: "Extraer los hechos transaccionales a un case facts block persistente, fuera del historial resumido.",
        correct: true,
        why: {
          en: "This attacks the progressive summarisation trap directly: the critical numerical and transactional data is never condensed because the block is included in every prompt and never summarised.",
          es: "Ataca directamente la trampa del resumen progresivo: los datos numéricos y transaccionales críticos nunca se condensan, porque el bloque va en cada prompt y nunca se resume."
        }
      },
      {
        en: "Store the full conversation in an external database and retrieve only the relevant turns when they are needed.",
        es: "Guardar la conversación completa en una base de datos externa y recuperar solo los turnos relevantes cuando se necesiten.",
        correct: false,
        why: {
          en: "It adds infrastructure complexity without solving the core problem: deciding which facts must be present in every prompt.",
          es: "Añade complejidad de infraestructura sin atacar el problema central: qué hechos deben estar presentes en cada prompt."
        }
      },
      {
        en: "Increase the context window size so that summarisation can be avoided for the entire session.",
        es: "Aumentar el tamaño de la ventana de contexto para poder evitar el resumen durante toda la sesión.",
        correct: false,
        why: {
          en: "The stem says sessions run longer than any context window, so a bigger window only postpones the problem; summarisation will still happen and still destroy the details.",
          es: "El enunciado dice que las sesiones duran más de lo que cabe en cualquier ventana, así que una ventana mayor solo pospone el problema; el resumen igual ocurrirá y seguirá destruyendo los detalles."
        }
      }
    ],
    takeaway: {
      en: "Transactional facts belong in a case facts block that is included in every prompt and never summarised.",
      es: "Los hechos transaccionales van en un case facts block que se incluye en cada prompt y nunca se resume."
    },
    ref: "5-context-management/5-1-context-window-management.html#resumen"
  },
  {
    id: "5.1-02",
    domain: 5,
    lesson: "5.1",
    scenario: "support",
    objective: "Extracting and persisting structured issue data (order IDs, amounts, statuses) into a separate context layer for multi-issue sessions",
    concept: "multi-issue-context-layer",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "In a single session, a customer reports a defective item on order #8891 ($247.83, refund pending), a late delivery on order #9034, and a duplicate charge of $59.00. After the agent's history is summarised, it offers to refund $59.00 for order #8891 and asks for a tracking number it had already looked up. What change most effectively prevents this?",
      es: "En una misma sesión, un cliente reporta un artículo defectuoso en el pedido #8891 ($247.83, reembolso pendiente), una entrega retrasada en el pedido #9034 y un cargo duplicado de $59.00. Después de que se resume el historial, el agente ofrece reembolsar $59.00 por el pedido #8891 y pide un número de seguimiento que ya había consultado. ¿Qué cambio evita esto de la forma más efectiva?"
    },
    options: [
      {
        en: "Instruct the summariser to write a separate paragraph for each issue so that every order's figures stay grouped together.",
        es: "Indicarle al resumidor que escriba un párrafo por problema para que las cifras de cada pedido queden agrupadas.",
        correct: false,
        why: {
          en: "The figures still live inside the summarised history, and a summary is still probabilistic: amounts and IDs can be dropped or attached to the wrong order.",
          es: "Las cifras siguen dentro del historial resumido, y un resumen sigue siendo probabilístico: los importes y los IDs pueden perderse o pegarse al pedido equivocado."
        }
      },
      {
        en: "Delay summarisation until the conversation reaches 90% of the context window, so details stay verbatim for longer.",
        es: "Retrasar el resumen hasta que la conversación llegue al 90 % de la ventana de contexto, para que los detalles se conserven literales más tiempo.",
        correct: false,
        why: {
          en: "It only moves the moment of loss. When the summary finally happens, the same mixing of issues occurs because the facts are still subject to summarisation.",
          es: "Solo cambia el momento de la pérdida. Cuando por fin se resume, se mezclan los problemas igual, porque los hechos siguen sujetos al resumen."
        }
      },
      {
        en: "Keep one structured entry per issue (order ID, amount, status) in a separate context layer, outside the summarised history.",
        es: "Mantener una entrada estructurada por problema (ID de pedido, importe, estado) en una capa de contexto separada, fuera del historial resumido.",
        correct: true,
        why: {
          en: "Each issue gets its own entry with its order ID, amount and status in a part of the prompt that summarisation never touches, so data from one issue cannot bleed into another.",
          es: "Cada problema tiene su propia entrada con su ID de pedido, importe y estado en una parte del prompt que el resumen nunca toca, así que los datos de un problema no se mezclan con los de otro."
        }
      },
      {
        en: "Handle each issue in its own session and close it before the customer can raise the next problem, so facts never mix.",
        es: "Atender cada problema en su propia sesión y cerrarla antes de que el cliente pueda plantear el siguiente, para que los hechos nunca se mezclen.",
        correct: false,
        why: {
          en: "It degrades the customer experience and first-contact resolution, and it does not address the real cause: facts being lost when history is summarised.",
          es: "Empeora la experiencia del cliente y la resolución en el primer contacto, y no ataca la causa real: los hechos se pierden cuando se resume el historial."
        }
      }
    ],
    takeaway: {
      en: "In multi-issue sessions, each issue gets its own structured entry in a context layer that summarisation never touches.",
      es: "En sesiones con varios problemas, cada problema tiene su propia entrada estructurada en una capa de contexto que el resumen nunca toca."
    },
    ref: "5-context-management/5-1-context-window-management.html#resumen"
  },
  {
    id: "5.1-03",
    domain: 5,
    lesson: "5.1",
    scenario: "support",
    objective: "Trimming verbose tool outputs to only relevant fields before they accumulate in context (e.g., keeping only return-relevant fields from order lookups)",
    concept: "trim-tool-results",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your support agent calls lookup_order several times per conversation. Each call returns more than 40 fields, including warehouse codes, carrier IDs and internal audit timestamps, but return requests only use five of them. By turn 15, token usage per request has tripled and the agent starts missing details from earlier turns. What is the most effective change?",
      es: "Tu agente de soporte llama a lookup_order varias veces por conversación. Cada llamada devuelve más de 40 campos, entre ellos códigos de almacén, IDs de transportista y marcas de tiempo de auditoría interna, pero las solicitudes de devolución solo usan cinco. Hacia el turno 15, el uso de tokens por request se ha triplicado y el agente empieza a pasar por alto detalles de turnos anteriores. ¿Cuál es el cambio más efectivo?"
    },
    options: [
      {
        en: "Trim each lookup_order result to the return-relevant fields in a PostToolUse hook, before it enters the conversation history.",
        es: "Recortar cada resultado de lookup_order a los campos relevantes para devoluciones en un hook PostToolUse, antes de que entre al historial.",
        correct: true,
        why: {
          en: "Trimming before the result enters the history stops the 35 irrelevant fields from being resent on every later turn. A PostToolUse hook or the tool implementation itself is the right place.",
          es: "Recortar antes de que el resultado entre al historial evita que los 35 campos irrelevantes se reenvíen en cada turno posterior. Un hook PostToolUse o la propia implementación de la tool son el lugar correcto."
        }
      },
      {
        en: "Add an instruction to the system prompt telling the agent to disregard the warehouse, carrier and audit fields in every order lookup.",
        es: "Agregar al system prompt una instrucción para que el agente ignore los campos de almacén, transportista y auditoría en cada búsqueda de pedido.",
        correct: false,
        why: {
          en: "The fields are still in the context and still consume tokens on every turn; an instruction to ignore them removes nothing.",
          es: "Los campos siguen en el contexto y siguen consumiendo tokens en cada turno; una instrucción para ignorarlos no quita nada."
        }
      },
      {
        en: "Keep the full results, since the agent might need any field later, and move to a model with a larger context window.",
        es: "Conservar los resultados completos, porque el agente podría necesitar cualquier campo después, y pasar a un modelo con una ventana de contexto mayor.",
        correct: false,
        why: {
          en: "This is the 'the model might need them later' trap. Untrimmed 40-field results exhaust the token budget across turns; a bigger window only postpones it.",
          es: "Es la trampa de 'el modelo podría necesitarlos después'. Los resultados de 40 campos sin recortar agotan el presupuesto de tokens a lo largo de los turnos; una ventana mayor solo lo pospone."
        }
      },
      {
        en: "Drop older tool results from the history once the conversation passes ten turns, keeping only the latest lookup.",
        es: "Quitar del historial los tool results antiguos cuando la conversación pase de diez turnos, conservando solo la última búsqueda.",
        correct: false,
        why: {
          en: "Selective truncation loses facts from earlier lookups and breaks coherence. The waste comes from irrelevant fields entering the history, so the fix belongs at the source.",
          es: "Truncar selectivamente pierde hechos de búsquedas anteriores y rompe la coherencia. El desperdicio viene de los campos irrelevantes que entran al historial, así que la solución va en el origen."
        }
      }
    ],
    takeaway: {
      en: "Trim verbose tool results to the relevant fields before they enter the history; whatever enters is resent on every turn.",
      es: "Recorta los tool results verbosos a los campos relevantes antes de que entren al historial; lo que entra se reenvía en cada turno."
    },
    ref: "5-context-management/5-1-context-window-management.html#recorte"
  },
  {
    id: "5.1-04",
    domain: 5,
    lesson: "5.1",
    scenario: "research",
    objective: "Placing key findings summaries at the beginning of aggregated inputs and organizing detailed results with explicit section headers to mitigate position effects",
    concept: "lost-in-the-middle",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your coordinator concatenates the outputs of six research subagents into one long input for the synthesis agent, in the order they finish. Reviews show the final reports reliably reflect the first and last sources but often omit findings from the sources placed in the middle. Which change best addresses this?",
      es: "Tu coordinador concatena las salidas de seis subagents de investigación en una sola entrada larga para el agente de síntesis, en el orden en que terminan. Las revisiones muestran que los reportes finales reflejan bien la primera y la última fuente, pero a menudo omiten hallazgos de las fuentes que quedan en el medio. ¿Qué cambio resuelve mejor esto?"
    },
    options: [
      {
        en: "Add an instruction to the synthesis prompt asking the model to pay equal attention to every source, including those in the middle.",
        es: "Agregar al prompt de síntesis una instrucción que pida al modelo prestar la misma atención a todas las fuentes, incluidas las del medio.",
        correct: false,
        why: {
          en: "Reminders in the prompt are unreliable for an effect caused by position in the input; every finding stays exactly where it was.",
          es: "Los recordatorios en el prompt no son confiables para un efecto causado por la posición en la entrada; cada hallazgo se queda exactamente donde estaba."
        }
      },
      {
        en: "Start the input with a key findings summary of all six sources and put each source's details under its own explicit section header.",
        es: "Empezar la entrada con un resumen de hallazgos clave de las seis fuentes y poner el detalle de cada fuente bajo su propio header de sección explícito.",
        correct: true,
        why: {
          en: "The fix for lost in the middle is structural: every source is represented at the beginning, where it is processed reliably, and the headers make each detailed section easy to locate.",
          es: "La solución al lost in the middle es estructural: cada fuente queda representada al inicio, donde se procesa de forma confiable, y los headers hacen fácil ubicar cada sección detallada."
        }
      },
      {
        en: "Shuffle the order of the subagent outputs on every run so that no source is consistently placed in the middle of the input.",
        es: "Mezclar el orden de las salidas de los subagents en cada ejecución para que ninguna fuente quede siempre en el medio de la entrada.",
        correct: false,
        why: {
          en: "Shuffling spreads the omissions randomly across sources instead of preventing them; whatever lands in the middle on a given run is still at risk.",
          es: "Mezclar reparte las omisiones al azar entre las fuentes en lugar de evitarlas; lo que caiga en el medio en cada ejecución sigue en riesgo."
        }
      },
      {
        en: "Raise the synthesis agent's max_tokens so that it has enough room in its response to cover the findings from all six sources.",
        es: "Subir el max_tokens del agente de síntesis para que tenga espacio suficiente en su respuesta para cubrir los hallazgos de las seis fuentes.",
        correct: false,
        why: {
          en: "max_tokens limits the length of the output; it does not change how findings in the middle of a long input are processed.",
          es: "max_tokens limita la longitud de la salida; no cambia cómo se procesan los hallazgos que están en el medio de una entrada larga."
        }
      }
    ],
    takeaway: {
      en: "Mitigate lost in the middle structurally: a key findings summary first, then detailed results under explicit section headers.",
      es: "Mitiga el lost in the middle con estructura: primero un resumen de hallazgos clave y después los resultados detallados bajo headers de sección explícitos."
    },
    ref: "5-context-management/5-1-context-window-management.html#medio"
  },
  {
    id: "5.1-05",
    domain: 5,
    lesson: "5.1",
    scenario: "support",
    objective: "The importance of passing complete conversation history in subsequent API requests to maintain conversational coherence",
    concept: "stateless-full-history",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "To cut token costs, a developer changes the support agent so that each Messages API request contains only the system prompt and the customer's newest message. Soon the agent asks customers again for order numbers they already gave and contradicts refund amounts it confirmed two turns earlier. What is the most likely root cause?",
      es: "Para reducir el costo en tokens, un desarrollador cambia el agente de soporte para que cada request a la Messages API contenga solo el system prompt y el mensaje más reciente del cliente. Pronto el agente vuelve a pedir números de pedido que los clientes ya dieron y contradice importes de reembolso que confirmó dos turnos antes. ¿Cuál es la causa raíz más probable?"
    },
    options: [
      {
        en: "The system prompt has grown too long, so the customer's earlier details are being lost in the middle of the input.",
        es: "El system prompt creció demasiado, así que los datos que el cliente dio antes se pierden en el medio de la entrada.",
        correct: false,
        why: {
          en: "Lost in the middle affects information that is present in a long input. Here the earlier details are not in the input at all.",
          es: "El lost in the middle afecta a información que está presente en una entrada larga. Aquí los datos anteriores ni siquiera están en la entrada."
        }
      },
      {
        en: "The model's context window is too small for these conversations, so earlier turns are being truncated by the API.",
        es: "La ventana de contexto del modelo es demasiado pequeña para estas conversaciones, así que la API está truncando los turnos anteriores.",
        correct: false,
        why: {
          en: "The requests are now smaller than before; nothing is being truncated by the API. The developer removed the turns.",
          es: "Las requests ahora son más pequeñas que antes; la API no está truncando nada. Fue el desarrollador quien quitó los turnos."
        }
      },
      {
        en: "The API keeps no conversation state between requests, so each request must carry the prior conversation history.",
        es: "La API no guarda el estado de la conversación entre requests, así que cada request debe llevar el historial previo de la conversación.",
        correct: true,
        why: {
          en: "The Messages API is stateless by default. Omitting earlier messages removes them from what the model sees, which breaks conversational coherence; the case facts block plus summary is how to control size without losing facts.",
          es: "La Messages API no tiene estado por defecto. Omitir los mensajes anteriores los quita de lo que ve el modelo y rompe la coherencia de la conversación; el case facts block más un resumen es la forma de controlar el tamaño sin perder hechos."
        }
      },
      {
        en: "The lookup_order tool description is too vague, so the agent cannot tell that it already retrieved the order earlier.",
        es: "La descripción de la tool lookup_order es demasiado vaga, así que el agente no sabe que ya había consultado el pedido.",
        correct: false,
        why: {
          en: "Tool selection is not the problem. The agent has no record of earlier turns because they were never sent in the request.",
          es: "La selección de tools no es el problema. El agente no tiene registro de los turnos anteriores porque nunca se enviaron en la request."
        }
      }
    ],
    takeaway: {
      en: "The Messages API is stateless: each request must include the conversation history, summarised if needed and paired with a case facts block.",
      es: "La Messages API no tiene estado: cada request debe incluir el historial de la conversación, resumido si hace falta y junto con un case facts block."
    },
    ref: "5-context-management/5-1-context-window-management.html#historial"
  },
  {
    id: "5.1-06",
    domain: 5,
    lesson: "5.1",
    scenario: "research",
    objective: "Modifying upstream agents to return structured data (key facts, citations, relevance scores) instead of verbose content and reasoning chains when downstream agents have limited context budgets",
    concept: "structured-upstream-output",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "In your research system, each web search subagent returns its full reasoning chain plus the raw text of every page it read, often more than 15,000 tokens. The synthesis agent has a limited context budget, and its reports increasingly drop citations and miss key statistics. What is the most effective change?",
      es: "En tu sistema de investigación, cada subagent de búsqueda web devuelve su cadena de razonamiento completa y el texto crudo de cada página que leyó, a menudo más de 15 000 tokens. El agente de síntesis tiene un presupuesto de contexto limitado, y sus reportes pierden cada vez más citas y omiten estadísticas clave. ¿Cuál es el cambio más efectivo?"
    },
    options: [
      {
        en: "Have the synthesis agent first summarise each subagent's output in prose and then synthesise from those shorter summaries.",
        es: "Hacer que el agente de síntesis primero resuma en prosa la salida de cada subagent y después sintetice a partir de esos resúmenes más cortos.",
        correct: false,
        why: {
          en: "Summarising verbose prose is exactly where citations and numbers get lost, and the synthesis agent still spends its budget reading the full output first.",
          es: "Resumir prosa verbosa es justo donde se pierden las citas y las cifras, y el agente de síntesis igual gasta su presupuesto leyendo primero la salida completa."
        }
      },
      {
        en: "Have the coordinator truncate each subagent's output to its first 2,000 tokens before it is passed to the synthesis agent.",
        es: "Hacer que el coordinador trunque la salida de cada subagent a sus primeros 2000 tokens antes de pasarla al agente de síntesis.",
        correct: false,
        why: {
          en: "Arbitrary truncation discards whatever findings appear after the cut and still delivers unstructured prose.",
          es: "Truncar de forma arbitraria descarta los hallazgos que aparecen después del corte y sigue entregando prosa sin estructura."
        }
      },
      {
        en: "Move the synthesis agent to a model with a larger context window so that it can read the complete output of every subagent.",
        es: "Pasar el agente de síntesis a un modelo con una ventana de contexto mayor para que pueda leer la salida completa de cada subagent.",
        correct: false,
        why: {
          en: "The synthesis agent would still waste tokens on reasoning it cannot use; the problem is the shape of the upstream output, not the size of the window.",
          es: "El agente de síntesis seguiría gastando tokens en un razonamiento que no puede usar; el problema es la forma de la salida upstream, no el tamaño de la ventana."
        }
      },
      {
        en: "Change the search subagents to return structured data (key facts, citations, relevance scores) instead of reasoning chains.",
        es: "Cambiar los subagents de búsqueda para que devuelvan datos estructurados (hechos clave, citas, puntuaciones de relevancia) en lugar de cadenas de razonamiento.",
        correct: true,
        why: {
          en: "When the downstream agent has a limited budget, the upstream agents should send only what synthesis needs, in a structure it can use without re-parsing prose.",
          es: "Cuando el agente downstream tiene un presupuesto limitado, los agentes upstream deben enviar solo lo que la síntesis necesita, en una estructura que pueda usar sin volver a interpretar prosa."
        }
      }
    ],
    takeaway: {
      en: "When downstream agents have limited context budgets, upstream agents return structured facts and citations, not reasoning chains.",
      es: "Si los agentes downstream tienen poco presupuesto de contexto, los upstream devuelven hechos y citas estructurados, no cadenas de razonamiento."
    },
    ref: "5-context-management/5-1-context-window-management.html#upstream"
  },
  {
    id: "5.1-07",
    domain: 5,
    lesson: "5.1",
    scenario: "research",
    objective: "Requiring subagents to include metadata (dates, source locations, methodological context) in structured outputs to support accurate downstream synthesis",
    concept: "subagent-output-metadata",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your synthesis agent compares statistics from several research subagents. Recent reports treat a 2019 survey figure and a 2024 measured figure as if they described the same period, and present a vendor's modelled estimate as if it were observed data. Which additions to the subagents' structured output would most directly prevent these errors?",
      es: "Tu agente de síntesis compara estadísticas de varios subagents de investigación. Los reportes recientes tratan una cifra de una encuesta de 2019 y una cifra medida en 2024 como si describieran el mismo periodo, y presentan una estimación modelada de un proveedor como si fueran datos observados. ¿Qué agregados a la salida estructurada de los subagents evitarían estos errores de forma más directa?"
    },
    options: [
      {
        en: "The publication or data collection date of each finding.",
        es: "La fecha de publicación o de recolección de datos de cada hallazgo.",
        correct: true,
        why: {
          en: "With dates, the synthesis agent can place the 2019 and 2024 figures in time instead of treating them as the same period.",
          es: "Con fechas, el agente de síntesis puede ubicar en el tiempo las cifras de 2019 y 2024 en lugar de tratarlas como el mismo periodo."
        }
      },
      {
        en: "The methodological context of each finding, such as survey, measurement or model estimate.",
        es: "El contexto metodológico de cada hallazgo, por ejemplo encuesta, medición o estimación de un modelo.",
        correct: true,
        why: {
          en: "Methodological context tells synthesis that the vendor figure is a modelled estimate, so it is not presented as observed data.",
          es: "El contexto metodológico le dice a la síntesis que la cifra del proveedor es una estimación modelada, así que no se presenta como un dato observado."
        }
      },
      {
        en: "The subagent's full reasoning chain behind each finding.",
        es: "La cadena de razonamiento completa del subagent detrás de cada hallazgo.",
        correct: false,
        why: {
          en: "Reasoning chains consume the downstream budget and do not give date or method as usable fields.",
          es: "Las cadenas de razonamiento consumen el presupuesto downstream y no entregan la fecha ni el método como campos utilizables."
        }
      },
      {
        en: "A self-reported confidence score from 1 to 10 for each finding.",
        es: "Una puntuación de confianza autodeclarada de 1 a 10 para cada hallazgo.",
        correct: false,
        why: {
          en: "Self-reported confidence is poorly calibrated and says nothing about the period or the method behind a figure.",
          es: "La confianza autodeclarada está mal calibrada y no dice nada sobre el periodo ni el método detrás de una cifra."
        }
      },
      {
        en: "The raw text of every page the subagent consulted.",
        es: "El texto crudo de cada página que consultó el subagent.",
        correct: false,
        why: {
          en: "Raw text is verbose and forces synthesis to re-parse prose; the problem is missing metadata fields, not missing content.",
          es: "El texto crudo es verboso y obliga a la síntesis a volver a interpretar prosa; el problema son campos de metadatos que faltan, no contenido que falta."
        }
      }
    ],
    takeaway: {
      en: "Require subagents to include metadata such as dates, source locations and methodological context in their structured outputs.",
      es: "Exige a los subagents metadatos como fechas, ubicación de la fuente y contexto metodológico en sus salidas estructuradas."
    },
    ref: "5-context-management/5-1-context-window-management.html#upstream"
  }
);

// ---------- 5.2 Escalation & Ambiguity Resolution ----------
window.CCARF_BANK.push(
  {
    id: "5.2-01",
    domain: 5,
    lesson: "5.2",
    scenario: "support",
    objective: "Adding explicit escalation criteria with few-shot examples to the system prompt demonstrating when to escalate versus resolve autonomously",
    concept: "explicit-escalation-criteria",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "Your agent achieves 55% first-contact resolution, well below the 80% target. Logs show it escalates straightforward cases (standard damage replacements with photo evidence) while attempting to autonomously handle complex situations requiring policy exceptions. What's the most effective way to improve escalation calibration?",
      es: "Tu agente logra un 55 % de resolución en el primer contacto, muy por debajo del objetivo del 80 %. Los logs muestran que escala casos sencillos (reemplazos estándar por daño con evidencia fotográfica) mientras intenta manejar por su cuenta situaciones complejas que requieren excepciones de la política. ¿Cuál es la forma más efectiva de mejorar la calibración del escalamiento?"
    },
    options: [
      {
        en: "Add explicit escalation criteria to your system prompt with few-shot examples demonstrating when to escalate versus resolve autonomously.",
        es: "Agregar al system prompt criterios de escalamiento explícitos con ejemplos few-shot que muestren cuándo escalar y cuándo resolver de forma autónoma.",
        correct: true,
        why: {
          en: "Adding explicit escalation criteria with few-shot examples directly addresses the root cause: unclear decision boundaries. This is the proportionate first response before adding infrastructure.",
          es: "Agregar criterios de escalamiento explícitos con ejemplos few-shot ataca directamente la causa raíz: límites de decisión poco claros. Es la primera respuesta proporcionada antes de agregar infraestructura."
        }
      },
      {
        en: "Have the agent self-report a confidence score (1-10) before each response and automatically route requests to humans when confidence falls below a threshold.",
        es: "Hacer que el agente autodeclare una puntuación de confianza (1-10) antes de cada respuesta y enrutar automáticamente las solicitudes a personas cuando la confianza baje de un umbral.",
        correct: false,
        why: {
          en: "This fails because LLM self-reported confidence is poorly calibrated—the agent is already incorrectly confident on hard cases.",
          es: "Falla porque la confianza autodeclarada de un LLM está mal calibrada: el agente ya tiene una confianza equivocada en los casos difíciles."
        }
      },
      {
        en: "Deploy a separate classifier model trained on historical tickets to predict which requests need escalation before the main agent begins processing.",
        es: "Desplegar un modelo clasificador separado, entrenado con tickets históricos, que prediga qué solicitudes necesitan escalamiento antes de que el agente principal empiece a procesarlas.",
        correct: false,
        why: {
          en: "This is over-engineered, requiring labeled data and ML infrastructure when prompt optimization hasn't been tried.",
          es: "Es sobreingeniería: requiere datos etiquetados e infraestructura de ML cuando todavía no se ha probado optimizar el prompt."
        }
      },
      {
        en: "Implement sentiment analysis to detect customer frustration levels and automatically escalate when negative sentiment exceeds a threshold.",
        es: "Implementar análisis de sentimiento para detectar el nivel de frustración del cliente y escalar automáticamente cuando el sentimiento negativo supere un umbral.",
        correct: false,
        why: {
          en: "This solves a different problem entirely; sentiment doesn't correlate with case complexity, which is the actual issue.",
          es: "Resuelve un problema completamente distinto; el sentimiento no se correlaciona con la complejidad del caso, que es el problema real."
        }
      }
    ],
    takeaway: {
      en: "Fix escalation calibration first with explicit criteria and few-shot examples in the system prompt, not with confidence scores, classifiers or sentiment.",
      es: "La calibración del escalamiento se arregla primero con criterios explícitos y ejemplos few-shot en el system prompt, no con puntuaciones de confianza, clasificadores ni sentimiento."
    },
    ref: "5-context-management/5-2-escalation-ambiguity.html#criterios"
  },
  {
    id: "5.2-02",
    domain: 5,
    lesson: "5.2",
    scenario: "support",
    objective: "Adding explicit escalation criteria with few-shot examples to the system prompt demonstrating when to escalate versus resolve autonomously",
    concept: "explicit-escalation-criteria",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A support agent resolves only 55% of contacts first time, against an 80% target. It escalates simple damage replacements yet tries to handle complex policy exceptions itself. What is the most effective improvement?",
      es: "Un agente de soporte resuelve solo el 55 % de los contactos a la primera, frente a un objetivo del 80 %. Escala reemplazos simples por daños, pero intenta manejar por sí mismo excepciones complejas de la política. ¿Cuál es la mejora más eficaz?"
    },
    options: [
      {
        en: "Have the agent self-report a confidence score for each case and route the low-scoring cases to a human agent.",
        es: "Hacer que el agente autodeclare una puntuación de confianza para cada caso y enviar los casos con puntuación baja a una persona.",
        correct: false,
        why: {
          en: "Self-reported confidence is poorly calibrated, and this agent already misjudges both kinds of case. A score produced by the same judgement cannot route them.",
          es: "La confianza autodeclarada está mal calibrada, y este agente ya juzga mal los dos tipos de caso. Una puntuación que sale del mismo juicio no puede enrutarlos."
        }
      },
      {
        en: "Train a separate classifier model on historical tickets to predict which incoming requests need escalation.",
        es: "Entrenar un modelo clasificador separado con tickets históricos para predecir qué solicitudes necesitan escalamiento.",
        correct: false,
        why: {
          en: "A classifier needs labelled tickets and new infrastructure. Try clear criteria in the prompt before building a model to guess them.",
          es: "Un clasificador necesita tickets etiquetados e infraestructura nueva. Prueba criterios claros en el prompt antes de construir un modelo que los adivine."
        }
      },
      {
        en: "Automatically escalate the conversation whenever the sentiment of a customer message turns negative.",
        es: "Escalar automáticamente la conversación cuando el sentimiento de un mensaje del cliente se vuelve negativo.",
        correct: false,
        why: {
          en: "Sentiment does not correlate with case complexity. This would escalate frustrated but simple cases and miss calm but complex ones.",
          es: "El sentimiento no se correlaciona con la complejidad del caso. Escalaría casos frustrados pero sencillos y dejaría pasar casos tranquilos pero complejos."
        }
      },
      {
        en: "Add explicit escalation criteria with few-shot examples of escalating versus resolving to the system prompt.",
        es: "Agregar al system prompt criterios de escalamiento explícitos con ejemplos few-shot de escalar frente a resolver.",
        correct: true,
        why: {
          en: "It targets the unclear decision boundaries directly with concrete examples, and it is the proportionate first response before adding infrastructure.",
          es: "Ataca directamente los límites de decisión poco claros con ejemplos concretos, y es la primera respuesta proporcionada antes de agregar infraestructura."
        }
      }
    ],
    takeaway: {
      en: "When escalation is miscalibrated (simple cases escalated, complex ones kept), explicit criteria plus few-shot examples are the proportionate first fix.",
      es: "Si el escalamiento está mal calibrado (escala lo simple, se queda lo complejo), criterios explícitos y ejemplos few-shot son la primera solución proporcionada."
    },
    ref: "5-context-management/5-2-escalation-ambiguity.html#criterios"
  },
  {
    id: "5.2-03",
    domain: 5,
    lesson: "5.2",
    scenario: "support",
    objective: "Honoring explicit customer requests for human agents immediately without first attempting investigation",
    concept: "honor-human-request",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A customer's first message is: 'I want to talk to a person. Order #4417 arrived damaged.' Your agent currently calls lookup_order, confirms the damage is covered, and offers a free replacement before mentioning a transfer. Customers in this situation leave low satisfaction scores even when the replacement is processed. How should the agent respond?",
      es: "El primer mensaje de un cliente es: 'Quiero hablar con una persona. El pedido #4417 llegó dañado.' Hoy tu agente llama a lookup_order, confirma que el daño está cubierto y ofrece un reemplazo gratis antes de mencionar una transferencia. Los clientes en esta situación dejan puntuaciones de satisfacción bajas aunque se procese el reemplazo. ¿Cómo debe responder el agente?"
    },
    options: [
      {
        en: "Call lookup_order first so that the handoff to the human agent already includes the verified order details and damage assessment.",
        es: "Llamar primero a lookup_order para que el traspaso a la persona ya incluya los datos verificados del pedido y la evaluación del daño.",
        correct: false,
        why: {
          en: "It sounds helpful, but it is investigation before honouring an explicit request, which turns a clear instruction into a negotiation. The human can look up the order.",
          es: "Suena útil, pero es investigar antes de atender una petición explícita, lo que convierte una instrucción clara en una negociación. La persona puede consultar el pedido."
        }
      },
      {
        en: "Offer the replacement once and escalate only if the customer declines it and repeats the request for a person.",
        es: "Ofrecer el reemplazo una vez y escalar solo si el cliente lo rechaza y repite que quiere una persona.",
        correct: false,
        why: {
          en: "That is the rule for a frustrated customer who has not asked for a human. This customer asked explicitly in the first message.",
          es: "Esa es la regla para un cliente frustrado que no ha pedido un humano. Este cliente lo pidió explícitamente en el primer mensaje."
        }
      },
      {
        en: "Call escalate_to_human in that same response, passing along the order number the customer gave, without investigating first.",
        es: "Llamar a escalate_to_human en esa misma respuesta, pasando el número de pedido que dio el cliente, sin investigar antes.",
        correct: true,
        why: {
          en: "An explicit request for a human is honoured immediately, with no investigation or resolution attempt first. Passing along what the customer already said costs nothing.",
          es: "Una petición explícita de un humano se atiende de inmediato, sin investigar ni intentar resolver antes. Pasar lo que el cliente ya dijo no cuesta nada."
        }
      },
      {
        en: "Ask whether the customer would prefer a replacement or a refund, then transfer the conversation along with that answer.",
        es: "Preguntar al cliente si prefiere un reemplazo o un reembolso y después transferir la conversación con esa respuesta.",
        correct: false,
        why: {
          en: "It still delays the transfer with a question the human agent can ask; the escalation should happen in this response.",
          es: "Sigue retrasando la transferencia con una pregunta que puede hacer la persona; el escalamiento debe ocurrir en esta respuesta."
        }
      }
    ],
    takeaway: {
      en: "An explicit request for a human is honoured immediately, with no investigation or resolution attempt first.",
      es: "Una petición explícita de un humano se atiende de inmediato, sin investigar ni intentar resolver antes."
    },
    ref: "5-context-management/5-2-escalation-ambiguity.html#validos"
  },
  {
    id: "5.2-04",
    domain: 5,
    lesson: "5.2",
    scenario: "support",
    objective: "Acknowledging frustration while offering resolution when the issue is within the agent's capability, escalating only if the customer reiterates their preference",
    concept: "frustration-offer-resolution",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A customer writes: 'This is ridiculous! My package is a week late and nobody seems to care.' The order is in the system, the delay is confirmed, and your policy lets the agent reship or offer a shipping credit. The customer has not asked for a human. What should the agent do?",
      es: "Un cliente escribe: '¡Esto es ridículo! Mi paquete lleva una semana de retraso y a nadie parece importarle.' El pedido está en el sistema, el retraso está confirmado y tu política permite al agente reenviar u ofrecer un crédito de envío. El cliente no ha pedido un humano. ¿Qué debe hacer el agente?"
    },
    options: [
      {
        en: "Escalate to a human right away, because a customer this frustrated needs a person even if the issue is simple.",
        es: "Escalar a una persona de inmediato, porque un cliente tan frustrado necesita a alguien aunque el problema sea sencillo.",
        correct: false,
        why: {
          en: "Frustration does not correlate with complexity. Escalating a simple, resolvable case lowers first-contact resolution.",
          es: "La frustración no se correlaciona con la complejidad. Escalar un caso simple y resoluble baja la resolución en el primer contacto."
        }
      },
      {
        en: "Acknowledge the frustration and offer the reshipment now, escalating only if the customer then repeats a wish for a human.",
        es: "Reconocer la frustración y ofrecer el reenvío ahora, y escalar solo si después el cliente repite que quiere una persona.",
        correct: true,
        why: {
          en: "The issue is within the agent's capability, so it acknowledges the frustration and offers the fix; a reiterated preference for a human would then trigger escalation.",
          es: "El problema está dentro de lo que el agente puede resolver, así que reconoce la frustración y ofrece la solución; si el cliente insiste en un humano, entonces se escala."
        }
      },
      {
        en: "Run sentiment analysis on the message and escalate if its negative score is above the configured threshold.",
        es: "Ejecutar un análisis de sentimiento sobre el mensaje y escalar si su puntuación negativa supera el umbral configurado.",
        correct: false,
        why: {
          en: "Sentiment-based escalation is an unreliable trigger: it measures emotion, not case complexity.",
          es: "El escalamiento por sentimiento es un trigger no confiable: mide la emoción, no la complejidad del caso."
        }
      },
      {
        en: "Apologise and ask the customer to contact the carrier directly, since the delay was caused by the shipping company.",
        es: "Disculparse y pedirle al cliente que contacte directamente al transportista, ya que el retraso lo causó la empresa de envíos.",
        correct: false,
        why: {
          en: "The agent has the tools and the policy to resolve this; deflecting the customer fails a case it could close on first contact.",
          es: "El agente tiene las tools y la política para resolverlo; desviar al cliente deja sin resolver un caso que podía cerrar en el primer contacto."
        }
      }
    ],
    takeaway: {
      en: "Frustration alone is not an escalation trigger: acknowledge it, offer the fix, and escalate only if the customer reiterates.",
      es: "La frustración sola no es un trigger: reconócela, ofrece la solución y escala solo si el cliente insiste."
    },
    ref: "5-context-management/5-2-escalation-ambiguity.html#frustrados"
  },
  {
    id: "5.2-05",
    domain: 5,
    lesson: "5.2",
    scenario: "support",
    objective: "Escalating when policy is ambiguous or silent on the customer's specific request (e.g., competitor price matching when policy only addresses own-site adjustments)",
    concept: "policy-gap-escalation",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A calm customer asks the agent to match a competitor's lower price on a jacket bought last week. Your price policy only covers adjustments when your own site lowers its price within 14 days, and says nothing about competitors. In testing, the agent sometimes refuses outright and sometimes grants the difference as a discount. How should the agent handle this request?",
      es: "Un cliente tranquilo le pide al agente que iguale el precio más bajo de un competidor en una chaqueta comprada la semana pasada. Tu política de precios solo cubre ajustes cuando tu propio sitio baja el precio dentro de 14 días, y no dice nada sobre competidores. En las pruebas, el agente a veces se niega de plano y a veces concede la diferencia como descuento. ¿Cómo debe manejar el agente esta solicitud?"
    },
    options: [
      {
        en: "Decline the request, explaining that competitor price matching is not among the adjustments the policy lists.",
        es: "Rechazar la solicitud, explicando que igualar precios de competidores no está entre los ajustes que enumera la política.",
        correct: false,
        why: {
          en: "It treats a gap as a violation. A violation has a documented answer; here the policy is simply silent, so there is no documented 'no'.",
          es: "Trata un vacío como una violación. Una violación tiene una respuesta documentada; aquí la política simplemente calla, así que no hay un 'no' documentado."
        }
      },
      {
        en: "Apply the 14-day own-site adjustment rule by analogy and grant the difference if the purchase is within 14 days.",
        es: "Aplicar por analogía la regla de ajuste del propio sitio de 14 días y conceder la diferencia si la compra está dentro de ese plazo.",
        correct: false,
        why: {
          en: "Extending a rule to a case it does not cover is the agent creating policy mid-conversation, which it cannot do.",
          es: "Extender una regla a un caso que no cubre es que el agente cree política en plena conversación, y eso no puede hacerlo."
        }
      },
      {
        en: "Escalate to a human, since the policy is silent on competitor matching and any exception needs human judgment.",
        es: "Escalar a una persona, ya que la política no dice nada sobre igualar a competidores y cualquier excepción requiere juicio humano.",
        correct: true,
        why: {
          en: "A policy gap is one of the three valid escalation triggers: the request falls outside documented policy, so a person decides whether to make an exception.",
          es: "Un vacío de la política es uno de los tres triggers válidos: la solicitud queda fuera de la política documentada, así que una persona decide si hace una excepción."
        }
      },
      {
        en: "Grant the match when the difference is small, such as under $20, to protect the first-contact resolution target.",
        es: "Conceder el ajuste cuando la diferencia es pequeña, por ejemplo menos de $20, para proteger el objetivo de resolución en el primer contacto.",
        correct: false,
        why: {
          en: "The agent would be inventing a policy threshold; a resolution target does not authorise exceptions the policy does not grant.",
          es: "El agente estaría inventando un umbral de política; un objetivo de resolución no autoriza excepciones que la política no concede."
        }
      }
    ],
    takeaway: {
      en: "When policy is silent or ambiguous on a request (a gap), escalate; a documented 'no' (a violation) the agent answers itself.",
      es: "Si la política calla o es ambigua (vacío), se escala; un 'no' documentado (violación) lo responde el propio agente."
    },
    ref: "5-context-management/5-2-escalation-ambiguity.html#validos"
  },
  {
    id: "5.2-06",
    domain: 5,
    lesson: "5.2",
    scenario: "support",
    objective: "Appropriate escalation triggers: customer requests for a human, policy exceptions/gaps (not just complex cases), and inability to make meaningful progress",
    concept: "valid-escalation-triggers",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "You are writing few-shot examples that show the support agent when to escalate and when to resolve on its own. In none of them has the customer asked for a human. Which of these situations should be labelled as escalation cases?",
      es: "Estás escribiendo ejemplos few-shot que le muestran al agente de soporte cuándo escalar y cuándo resolver por su cuenta. En ninguno de ellos el cliente ha pedido un humano. ¿Cuáles de estas situaciones deben etiquetarse como casos de escalamiento?"
    },
    options: [
      {
        en: "A customer wants to return an item bought from an authorised reseller; the return policy covers purchases on your site and says nothing about resellers.",
        es: "Un cliente quiere devolver un artículo comprado a un revendedor autorizado; la política de devoluciones cubre las compras en tu sitio y no dice nada de los revendedores.",
        correct: true,
        why: {
          en: "The policy is silent on reseller purchases: a policy gap, so a human judges whether to make an exception.",
          es: "La política no dice nada de las compras a revendedores: es un vacío de la política, así que una persona juzga si hace una excepción."
        }
      },
      {
        en: "process_refund keeps failing after the agent's local retries, and finishing the refund needs a back-office system the agent cannot access.",
        es: "process_refund sigue fallando tras los reintentos locales del agente, y terminar el reembolso requiere un sistema interno al que el agente no tiene acceso.",
        correct: true,
        why: {
          en: "After a genuine attempt the agent cannot make meaningful progress, which is a valid trigger.",
          es: "Tras un intento genuino, el agente no puede avanzar de forma significativa, y eso es un trigger válido."
        }
      },
      {
        en: "A furious customer reports a late delivery that the agent's tools and policy allow it to reship immediately.",
        es: "Un cliente furioso reporta una entrega retrasada que las tools y la política del agente le permiten reenviar de inmediato.",
        correct: false,
        why: {
          en: "Frustration is not complexity; the agent acknowledges it and resolves the case.",
          es: "La frustración no es complejidad; el agente la reconoce y resuelve el caso."
        }
      },
      {
        en: "A customer asks for a refund 70 days after purchase; the policy clearly states a 30-day return window.",
        es: "Un cliente pide un reembolso 70 días después de la compra; la política indica con claridad un plazo de devolución de 30 días.",
        correct: false,
        why: {
          en: "This is a violation with a documented answer, which the agent gives itself politely; violations are not escalated.",
          es: "Es una violación con respuesta documentada, que el agente da él mismo con amabilidad; las violaciones no se escalan."
        }
      },
      {
        en: "The agent rates its own confidence at 4 out of 10 on a standard damaged-item replacement with photo evidence.",
        es: "El agente califica su propia confianza con 4 de 10 en un reemplazo estándar por artículo dañado con evidencia fotográfica.",
        correct: false,
        why: {
          en: "Self-reported confidence is poorly calibrated; a standard replacement with evidence is a case to resolve.",
          es: "La confianza autodeclarada está mal calibrada; un reemplazo estándar con evidencia es un caso para resolver."
        }
      }
    ],
    takeaway: {
      en: "Valid triggers: an explicit request for a human, a policy gap or exception, and inability to progress after a genuine attempt.",
      es: "Triggers válidos: petición explícita de un humano, vacío o excepción de la política e incapacidad de avanzar tras un intento genuino."
    },
    ref: "5-context-management/5-2-escalation-ambiguity.html#validos"
  },
  {
    id: "5.2-07",
    domain: 5,
    lesson: "5.2",
    scenario: "support",
    objective: "Instructing the agent to ask for additional identifiers when tool results return multiple matches, rather than selecting based on heuristics",
    concept: "ambiguous-match-identifiers",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A customer says: 'My name is John Smith, where is my refund?' get_customer returns three accounts named John Smith. To avoid slowing the conversation, the agent currently picks the account with the most recent order and reports its refund status. What change should you make?",
      es: "Un cliente dice: 'Me llamo John Smith, ¿dónde está mi reembolso?' get_customer devuelve tres cuentas a nombre de John Smith. Para no frenar la conversación, hoy el agente elige la cuenta con el pedido más reciente e informa el estado de su reembolso. ¿Qué cambio debes hacer?"
    },
    options: [
      {
        en: "Have the agent pick the account with the most activity in the last 90 days, which is more often the correct one.",
        es: "Hacer que el agente elija la cuenta con más actividad en los últimos 90 días, que suele ser la correcta.",
        correct: false,
        why: {
          en: "It swaps one heuristic for another; choosing the wrong customer still risks exposing someone else's data or refunding the wrong account.",
          es: "Cambia una heurística por otra; elegir al cliente equivocado sigue arriesgando exponer los datos de otra persona o reembolsar la cuenta equivocada."
        }
      },
      {
        en: "Instruct the agent to ask for an additional identifier, such as email, phone or order number, before using any account.",
        es: "Indicarle al agente que pida un identificador adicional, como email, teléfono o número de pedido, antes de usar cualquier cuenta.",
        correct: true,
        why: {
          en: "Multiple matches require clarification. An additional identifier disambiguates safely; any selection rule risks a privacy violation or a wrong action.",
          es: "Varias coincidencias exigen una aclaración. Un identificador adicional desambigua de forma segura; cualquier regla de selección arriesga una violación de privacidad o una acción incorrecta."
        }
      },
      {
        en: "Show the customer the recent orders from all three accounts so that they can point out which of those orders are theirs.",
        es: "Mostrarle al cliente los pedidos recientes de las tres cuentas para que señale cuáles de esos pedidos son suyos.",
        correct: false,
        why: {
          en: "It discloses two other customers' data to this person, which is exactly the privacy violation disambiguation is meant to prevent.",
          es: "Revela a esta persona los datos de otros dos clientes, que es justo la violación de privacidad que la desambiguación quiere evitar."
        }
      },
      {
        en: "Change get_customer to return only the single best match by relevance score, so the agent never sees duplicates.",
        es: "Cambiar get_customer para que devuelva solo la mejor coincidencia por puntuación de relevancia, así el agente nunca ve duplicados.",
        correct: false,
        why: {
          en: "It moves the heuristic choice into the tool and hides the ambiguity from the agent; the wrong account can still be selected.",
          es: "Mueve la elección heurística a la tool y le oculta la ambigüedad al agente; se puede seguir eligiendo la cuenta equivocada."
        }
      }
    ],
    takeaway: {
      en: "Multiple customer matches require asking for an additional identifier, never heuristic selection.",
      es: "Varias coincidencias de clientes exigen pedir un identificador adicional, nunca elegir por heurística."
    },
    ref: "5-context-management/5-2-escalation-ambiguity.html#coincidencias"
  }
);

// ---------- 5.3 Error Propagation in Multi-Agent Systems ----------
window.CCARF_BANK.push(
  {
    id: "5.3-01",
    domain: 5,
    lesson: "5.3",
    scenario: "research",
    objective: "Returning structured error context including failure type, what was attempted, partial results, and potential alternatives to enable coordinator recovery",
    concept: "structured-error-context",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "The web search subagent times out while researching a complex topic. You need to design how this failure information flows back to the coordinator agent. Which error propagation approach best enables intelligent recovery?",
      es: "El subagent de búsqueda web sufre un timeout mientras investiga un tema complejo. Tienes que diseñar cómo vuelve esta información de la falla al agente coordinador. ¿Qué enfoque de propagación de errores permite mejor una recuperación inteligente?"
    },
    options: [
      {
        en: "Return structured error context to the coordinator including the failure type, the attempted query, any partial results, and potential alternative approaches.",
        es: "Devolver al coordinador contexto de error estructurado que incluya el tipo de falla, la consulta intentada, los resultados parciales que haya y posibles enfoques alternativos.",
        correct: true,
        why: {
          en: "Structured error context gives the coordinator the information it needs to make intelligent recovery decisions—whether to retry with a modified query, try an alternative approach, or proceed with partial results.",
          es: "El contexto de error estructurado le da al coordinador la información que necesita para decidir la recuperación con inteligencia: reintentar con una consulta modificada, probar un enfoque alternativo o seguir con resultados parciales."
        }
      },
      {
        en: "Implement automatic retry logic with exponential backoff within the subagent, returning a generic \"search unavailable\" status only after all retries are exhausted.",
        es: "Implementar dentro del subagent lógica de reintento automático con backoff exponencial y devolver un estado genérico \"search unavailable\" solo después de agotar todos los reintentos.",
        correct: false,
        why: {
          en: "The generic status hides valuable context from the coordinator, preventing informed decisions.",
          es: "El estado genérico le oculta al coordinador un contexto valioso e impide decisiones informadas."
        }
      },
      {
        en: "Catch the timeout within the subagent and return an empty result set marked as successful.",
        es: "Capturar el timeout dentro del subagent y devolver un conjunto de resultados vacío marcado como exitoso.",
        correct: false,
        why: {
          en: "It suppresses the error by marking failure as success, which prevents any recovery and risks incomplete research outputs.",
          es: "Suprime el error marcando la falla como éxito, lo que impide cualquier recuperación y arriesga resultados de investigación incompletos."
        }
      },
      {
        en: "Propagate the timeout exception directly to a top-level handler that terminates the entire research workflow.",
        es: "Propagar la excepción del timeout directamente a un manejador de nivel superior que termina todo el flujo de investigación.",
        correct: false,
        why: {
          en: "It terminates the entire workflow unnecessarily when recovery strategies could succeed.",
          es: "Termina todo el flujo sin necesidad cuando las estrategias de recuperación podrían funcionar."
        }
      }
    ],
    takeaway: {
      en: "Propagate failures as structured context (failure type, attempted query, partial results, alternatives) so the coordinator can choose the recovery.",
      es: "Propaga las fallas como contexto estructurado (tipo de falla, consulta intentada, resultados parciales, alternativas) para que el coordinador elija la recuperación."
    },
    ref: "5-context-management/5-3-error-propagation.html#contexto"
  },
  {
    id: "5.3-02",
    domain: 5,
    lesson: "5.3",
    scenario: "research",
    objective: "Structured error context (failure type, attempted query, partial results, alternative approaches) as enabling intelligent coordinator recovery decisions",
    concept: "structured-error-context",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A web search subagent in a multi-agent research system times out while researching a complex topic. You need to design how this failure information flows back to the coordinator. Which approach best enables intelligent recovery?",
      es: "Un subagent de búsqueda web en un sistema de investigación multiagente sufre un timeout mientras investiga un tema complejo. Tienes que diseñar cómo vuelve esta información de la falla al coordinador. ¿Qué enfoque permite mejor una recuperación inteligente?"
    },
    options: [
      {
        en: "Catch the timeout and return an empty result set that is marked as successful.",
        es: "Capturar el timeout y devolver un conjunto de resultados vacío marcado como exitoso.",
        correct: false,
        why: {
          en: "Silent suppression prevents any recovery: the coordinator believes the search succeeded and found nothing, so it will not try alternatives.",
          es: "La supresión silenciosa impide cualquier recuperación: el coordinador cree que la búsqueda tuvo éxito y no encontró nada, así que no intentará alternativas."
        }
      },
      {
        en: "Propagate the exception to a top-level handler that stops the entire research workflow.",
        es: "Propagar la excepción a un manejador de nivel superior que detiene todo el flujo de investigación.",
        correct: false,
        why: {
          en: "Workflow termination wastes the partial results of other subagents that may have completed successfully.",
          es: "La terminación del flujo desperdicia los resultados parciales de otros subagents que pueden haber terminado con éxito."
        }
      },
      {
        en: "Return structured error context with the failure type, the attempted query, partial results and possible alternative approaches.",
        es: "Devolver contexto de error estructurado con el tipo de falla, la consulta intentada, los resultados parciales y posibles enfoques alternativos.",
        correct: true,
        why: {
          en: "It gives the coordinator everything it needs to decide: retry with a modified query, try an alternative approach, or proceed with partial results.",
          es: "Le da al coordinador todo lo que necesita para decidir: reintentar con una consulta modificada, probar un enfoque alternativo o seguir con los resultados parciales."
        }
      },
      {
        en: "Retry automatically with exponential backoff and return a generic 'search unavailable' status only once every retry has failed.",
        es: "Reintentar automáticamente con backoff exponencial y devolver un estado genérico 'search unavailable' solo cuando hayan fallado todos los reintentos.",
        correct: false,
        why: {
          en: "Local retry with backoff is fine; what makes this wrong is the generic status it returns, which hides valuable context and prevents informed recovery.",
          es: "El reintento local con backoff está bien; lo que la hace incorrecta es el estado genérico que devuelve, que oculta contexto valioso e impide una recuperación informada."
        }
      }
    ],
    takeaway: {
      en: "Local retry is fine, but what reaches the coordinator must be structured context, never a generic status, a fake success or a crash.",
      es: "Reintentar localmente está bien, pero lo que llega al coordinador debe ser contexto estructurado, nunca un estado genérico, un falso éxito ni una caída."
    },
    ref: "5-context-management/5-3-error-propagation.html#contexto"
  },
  {
    id: "5.3-03",
    domain: 5,
    lesson: "5.3",
    scenario: "research",
    objective: "Distinguishing access failures from valid empty results in error reporting so the coordinator can make appropriate decisions",
    concept: "access-failure-vs-empty",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "The document analysis subagent queries an internal patent database. Logs show two problems: the coordinator retries queries that ran successfully and found no patents, three times each, adding minutes of latency; and when the database connection fails, the subagent returns an empty list, so the coordinator moves on as if nothing existed. What change best fixes both?",
      es: "El subagent de análisis de documentos consulta una base de datos interna de patentes. Los logs muestran dos problemas: el coordinador reintenta tres veces cada consulta que se ejecutó bien y no encontró patentes, lo que añade minutos de latencia; y cuando falla la conexión con la base, el subagent devuelve una lista vacía, así que el coordinador sigue como si no existiera nada. ¿Qué cambio arregla mejor ambos problemas?"
    },
    options: [
      {
        en: "Have the coordinator retry every empty result with exponential backoff before accepting that no patents exist.",
        es: "Hacer que el coordinador reintente cada resultado vacío con backoff exponencial antes de aceptar que no hay patentes.",
        correct: false,
        why: {
          en: "It keeps wasting retries on valid empty results and still cannot tell which empties were really connection failures.",
          es: "Sigue desperdiciando reintentos en resultados vacíos válidos y aun así no puede saber cuáles vacíos eran en realidad fallas de conexión."
        }
      },
      {
        en: "Have the subagent report connection failures as structured errors and zero-match queries as successful empty results.",
        es: "Hacer que el subagent reporte las fallas de conexión como errores estructurados y las consultas sin coincidencias como resultados vacíos exitosos.",
        correct: true,
        why: {
          en: "An access failure means the query never ran and needs a retry decision; a valid empty result means it ran and found nothing, which is the answer. Reporting them differently fixes both symptoms.",
          es: "Una falla de acceso significa que la consulta no se ejecutó y requiere decidir un reintento; un resultado vacío válido significa que se ejecutó y no encontró nada, y esa es la respuesta. Reportarlos distinto arregla ambos síntomas."
        }
      },
      {
        en: "Treat every empty result as an error, so that no database failure can ever be silently missed by the coordinator.",
        es: "Tratar todo resultado vacío como un error, para que el coordinador nunca pase por alto en silencio una falla de la base de datos.",
        correct: false,
        why: {
          en: "It turns valid answers into failures and makes the useless retries worse.",
          es: "Convierte respuestas válidas en fallas y empeora los reintentos inútiles."
        }
      },
      {
        en: "Return the same 'no data available' status in both cases, so that the coordinator can handle them in a uniform way.",
        es: "Devolver el mismo estado 'no data available' en ambos casos, para que el coordinador los maneje de forma uniforme.",
        correct: false,
        why: {
          en: "A generic status erases exactly the distinction the coordinator needs to decide whether to retry.",
          es: "Un estado genérico borra justo la distinción que el coordinador necesita para decidir si reintenta."
        }
      }
    ],
    takeaway: {
      en: "An access failure (the query never ran) needs a retry decision; a valid empty result (the query ran, no matches) is the answer.",
      es: "Una falla de acceso (la consulta no se ejecutó) requiere decidir un reintento; un resultado vacío válido (se ejecutó, sin coincidencias) es la respuesta."
    },
    ref: "5-context-management/5-3-error-propagation.html#vacio"
  },
  {
    id: "5.3-04",
    domain: 5,
    lesson: "5.3",
    scenario: "research",
    objective: "Having subagents implement local recovery for transient failures and only propagate errors they cannot resolve, including what was attempted and partial results",
    concept: "local-recovery",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your coordinator has grown a large block of retry logic for every subagent and failure type. Brief network timeouts from the web search tool, which usually succeed on a second attempt, now account for most of the coordinator's turns and fill its context with retry traffic. What is the most effective redesign?",
      es: "Tu coordinador ha acumulado un gran bloque de lógica de reintentos para cada subagent y cada tipo de falla. Los timeouts de red breves de la tool de búsqueda web, que suelen funcionar al segundo intento, ahora ocupan la mayoría de los turnos del coordinador y llenan su contexto con tráfico de reintentos. ¿Cuál es el rediseño más efectivo?"
    },
    options: [
      {
        en: "Remove retries entirely and propagate every failure to the coordinator at once, so that it has full visibility.",
        es: "Eliminar los reintentos por completo y propagar cada falla al coordinador de inmediato, para que tenga visibilidad total.",
        correct: false,
        why: {
          en: "It floods the coordinator with transient failures that a subagent could have resolved locally, making the current problem worse.",
          es: "Inunda al coordinador con fallas transitorias que un subagent podría haber resuelto localmente, y empeora el problema actual."
        }
      },
      {
        en: "Let each subagent retry transient failures locally, escalating only unresolved errors with its attempts and partial results.",
        es: "Que cada subagent reintente localmente las fallas transitorias y escale solo los errores no resueltos, con sus intentos y resultados parciales.",
        correct: true,
        why: {
          en: "Local recovery removes transient noise from the coordinator; only persistent failures reach it, with what was attempted and any partial results so it can still decide well.",
          es: "La recuperación local quita el ruido transitorio del coordinador; solo le llegan las fallas persistentes, con lo intentado y los resultados parciales para que pueda decidir bien."
        }
      },
      {
        en: "Replace the per-subagent logic with one generic retry loop in the coordinator that retries every failed call three times.",
        es: "Reemplazar la lógica por subagent con un único bucle genérico de reintentos en el coordinador que reintente tres veces cada llamada fallida.",
        correct: false,
        why: {
          en: "Retry stays in the wrong place, the coordinator still handles transient noise, and a blanket loop also retries failures that retrying cannot fix.",
          es: "El reintento sigue en el lugar equivocado, el coordinador sigue manejando ruido transitorio y un bucle general también reintenta fallas que reintentar no arregla."
        }
      },
      {
        en: "Have subagents keep retrying each failed call until it succeeds, so that the coordinator never has to receive an error of any kind.",
        es: "Hacer que los subagents reintenten cada llamada fallida hasta que funcione, para que el coordinador nunca tenga que recibir ningún error.",
        correct: false,
        why: {
          en: "Unbounded retries can block the workflow forever, and persistent failures never surface for the coordinator to handle.",
          es: "Los reintentos sin límite pueden bloquear el flujo para siempre, y las fallas persistentes nunca le llegan al coordinador."
        }
      }
    ],
    takeaway: {
      en: "Subagents absorb transient failures locally and propagate only what they cannot resolve, with attempts and partial results.",
      es: "Los subagents absorben localmente las fallas transitorias y propagan solo lo que no pueden resolver, con los intentos y los resultados parciales."
    },
    ref: "5-context-management/5-3-error-propagation.html#recuperacion-local"
  },
  {
    id: "5.3-05",
    domain: 5,
    lesson: "5.3",
    scenario: "research",
    objective: "Structuring synthesis output with coverage annotations indicating which findings are well-supported versus which topic areas have gaps due to unavailable sources",
    concept: "coverage-annotations",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A report on renewable energy policy was produced while the academic database was down. The synthesis agent simply left out the academic studies section, and readers concluded that no academic research on the topic exists. The other four sources were searched successfully. What should the synthesis output have done?",
      es: "Se produjo un reporte sobre política de energía renovable mientras la base de datos académica estaba caída. El agente de síntesis simplemente omitió la sección de estudios académicos, y los lectores concluyeron que no existe investigación académica sobre el tema. Las otras cuatro fuentes se buscaron con éxito. ¿Qué debió hacer la salida de síntesis?"
    },
    options: [
      {
        en: "Hold back the report until the academic database is available again, so that every planned section is complete before publishing.",
        es: "Retener el reporte hasta que la base académica vuelva a estar disponible, para que todas las secciones previstas estén completas antes de publicar.",
        correct: false,
        why: {
          en: "It blocks four successful searches because of one source; an annotated report is usable now and states the limitation.",
          es: "Bloquea cuatro búsquedas exitosas por culpa de una fuente; un reporte anotado se puede usar ya y deja clara la limitación."
        }
      },
      {
        en: "Annotate coverage: mark which topics are well-supported and state that academic studies are limited by an unavailable source.",
        es: "Anotar la cobertura: marcar qué temas están bien respaldados e indicar que los estudios académicos son limitados por una fuente no disponible.",
        correct: true,
        why: {
          en: "Coverage annotations tell the reader what is fully covered and where the known gaps are, so a gap reads as an unavailable source, not as an irrelevant topic.",
          es: "Las anotaciones de cobertura le dicen al lector qué está cubierto y dónde están los huecos conocidos, así que un hueco se lee como fuente no disponible y no como tema irrelevante."
        }
      },
      {
        en: "Fill the academic section from the model's general knowledge of the literature, so that the report has no visible gaps.",
        es: "Rellenar la sección académica con el conocimiento general del modelo sobre la literatura, para que el reporte no tenga huecos visibles.",
        correct: false,
        why: {
          en: "It adds unsourced claims and still hides the fact that the source was unavailable.",
          es: "Añade afirmaciones sin fuente y sigue ocultando que la fuente no estaba disponible."
        }
      },
      {
        en: "Narrow the report's stated scope to exclude academic research, so that the missing section reads as a deliberate choice.",
        es: "Reducir el alcance declarado del reporte para excluir la investigación académica, de modo que la sección ausente parezca una decisión deliberada.",
        correct: false,
        why: {
          en: "It disguises the gap instead of disclosing it, which is the same silent omission that misled readers.",
          es: "Disfraza el hueco en lugar de revelarlo, que es la misma omisión silenciosa que engañó a los lectores."
        }
      }
    ],
    takeaway: {
      en: "Synthesis output annotates coverage: what is well-supported and which areas have gaps because a source was unavailable.",
      es: "La salida de síntesis anota la cobertura: qué está bien respaldado y qué áreas tienen huecos porque una fuente no estuvo disponible."
    },
    ref: "5-context-management/5-3-error-propagation.html#cobertura"
  },
  {
    id: "5.3-06",
    domain: 5,
    lesson: "5.3",
    scenario: "research",
    objective: "Why silently suppressing errors (returning empty results as success) or terminating entire workflows on single failures are both anti-patterns",
    concept: "error-anti-patterns",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your team is reviewing five proposed ways for the web search subagent to handle failures and results. Which of these designs are anti-patterns that prevent the coordinator from recovering intelligently?",
      es: "Tu equipo revisa cinco propuestas sobre cómo el subagent de búsqueda web maneja fallas y resultados. ¿Cuáles de estos diseños son anti-patrones que impiden que el coordinador se recupere de forma inteligente?"
    },
    options: [
      {
        en: "On a timeout, return an empty result list with a success status.",
        es: "Ante un timeout, devolver una lista de resultados vacía con estado de éxito.",
        correct: true,
        why: {
          en: "Silent suppression: the coordinator believes nothing exists, never retries, and the gap is invisible in the report.",
          es: "Supresión silenciosa: el coordinador cree que no existe nada, nunca reintenta y el hueco es invisible en el reporte."
        }
      },
      {
        en: "On a timeout, raise an exception that aborts the entire research workflow.",
        es: "Ante un timeout, lanzar una excepción que aborta todo el flujo de investigación.",
        correct: true,
        why: {
          en: "Workflow termination: one failure discards the completed work of the other subagents and leaves no way to recover.",
          es: "Terminación del flujo: una sola falla descarta el trabajo terminado de los demás subagents y no deja forma de recuperarse."
        }
      },
      {
        en: "On a timeout, retry locally, then return the failure type, the query, partial results and alternatives.",
        es: "Ante un timeout, reintentar localmente y después devolver el tipo de falla, la consulta, los resultados parciales y las alternativas.",
        correct: false,
        why: {
          en: "This is the correct pattern: local recovery followed by structured propagation.",
          es: "Es el patrón correcto: recuperación local seguida de propagación estructurada."
        }
      },
      {
        en: "When the query runs and finds nothing, return an empty list with a success status.",
        es: "Cuando la consulta se ejecuta y no encuentra nada, devolver una lista vacía con estado de éxito.",
        correct: false,
        why: {
          en: "That is a valid empty result reported correctly; the empty list is the answer.",
          es: "Es un resultado vacío válido reportado correctamente; la lista vacía es la respuesta."
        }
      },
      {
        en: "When some results arrive before a failure, return them with a partial_failure status.",
        es: "Cuando llegan algunos resultados antes de una falla, devolverlos con estado partial_failure.",
        correct: false,
        why: {
          en: "It keeps the partial results and signals the failure, which is what the coordinator needs.",
          es: "Conserva los resultados parciales y señala la falla, que es lo que necesita el coordinador."
        }
      }
    ],
    takeaway: {
      en: "Silent suppression and workflow termination are both anti-patterns; structured propagation avoids them.",
      es: "La supresión silenciosa y la terminación del flujo son anti-patrones; la propagación estructurada evita ambos."
    },
    ref: "5-context-management/5-3-error-propagation.html#anti-patrones"
  },
  {
    id: "5.3-07",
    domain: 5,
    lesson: "5.3",
    scenario: "research",
    objective: "Why generic error statuses ('search unavailable') hide valuable context from the coordinator",
    concept: "generic-error-status",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "After three local retries, the web search subagent returns { status: 'error', message: 'search unavailable' } to the coordinator. Each time, the coordinator reruns the whole search from scratch, even though the subagent's logs show it had already retrieved three of five sources and had a mirror index available. What is the most likely root cause of this wasteful recovery?",
      es: "Tras tres reintentos locales, el subagent de búsqueda web devuelve { status: 'error', message: 'search unavailable' } al coordinador. Cada vez, el coordinador vuelve a ejecutar toda la búsqueda desde cero, aunque los logs del subagent muestran que ya había obtenido tres de cinco fuentes y tenía disponible un índice espejo. ¿Cuál es la causa raíz más probable de esta recuperación ineficiente?"
    },
    options: [
      {
        en: "The subagent's three local retries were too few; with more attempts, the search would eventually have succeeded.",
        es: "Los tres reintentos locales del subagent fueron pocos; con más intentos, la búsqueda habría terminado funcionando.",
        correct: false,
        why: {
          en: "The retry count does not explain the rerun from scratch; whenever retries do run out, a generic status still gives the coordinator nothing to build on.",
          es: "El número de reintentos no explica que se repita todo desde cero; cuando los reintentos se agotan, un estado genérico sigue sin darle al coordinador nada sobre qué construir."
        }
      },
      {
        en: "The generic status hides the attempted query, the partial results and the alternative source from the coordinator.",
        es: "El estado genérico le oculta al coordinador la consulta intentada, los resultados parciales y la fuente alternativa.",
        correct: true,
        why: {
          en: "Without that context the coordinator cannot keep the three sources or try the mirror index, so restarting everything is the only option it sees.",
          es: "Sin ese contexto, el coordinador no puede conservar las tres fuentes ni probar el índice espejo, así que reiniciar todo es la única opción que ve."
        }
      },
      {
        en: "The coordinator has no retry limit configured, so it keeps restarting searches instead of escalating the failure.",
        es: "El coordinador no tiene configurado un límite de reintentos, así que sigue reiniciando búsquedas en lugar de escalar la falla.",
        correct: false,
        why: {
          en: "The waste is in what each restart throws away, not in how many restarts happen; a limit would not recover the partial results.",
          es: "El desperdicio está en lo que tira cada reinicio, no en cuántos reinicios hay; un límite no recuperaría los resultados parciales."
        }
      },
      {
        en: "The coordinator should call the search tool itself rather than delegate, so that it can see failures as they happen.",
        es: "El coordinador debería llamar él mismo a la tool de búsqueda en lugar de delegar, para ver las fallas en el momento.",
        correct: false,
        why: {
          en: "It moves the work to the wrong place and fills the coordinator's context; the fix is in what the subagent returns.",
          es: "Mueve el trabajo al lugar equivocado y llena el contexto del coordinador; la solución está en lo que devuelve el subagent."
        }
      }
    ],
    takeaway: {
      en: "Generic error statuses hide the context the coordinator needs; propagate the attempted query, partial results and alternatives.",
      es: "Los estados de error genéricos ocultan el contexto que necesita el coordinador; propaga la consulta intentada, los resultados parciales y las alternativas."
    },
    ref: "5-context-management/5-3-error-propagation.html#trampas"
  }
);

// ---------- 5.4 Codebase Exploration & Context Degradation ----------
window.CCARF_BANK.push(
  {
    id: "5.4-01",
    domain: 5,
    lesson: "5.4",
    scenario: "codegen",
    objective: "Having agents maintain scratchpad files recording key findings, referencing them for subsequent questions to counteract context degradation",
    concept: "scratchpad-files",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A Claude Code agent is exploring an unfamiliar codebase. After investigating several modules, it starts referencing 'typical repository patterns' instead of the specific class names and dependency chains it discovered earlier. What is the most effective mitigation?",
      es: "Un agente de Claude Code está explorando una base de código desconocida. Después de investigar varios módulos, empieza a hablar de 'patrones típicos de repositorio' en lugar de los nombres de clase y las cadenas de dependencias específicas que descubrió antes. ¿Cuál es la mitigación más eficaz?"
    },
    options: [
      {
        en: "Have the agent keep scratchpad files of key findings and consult them for later questions.",
        es: "Hacer que el agente mantenga archivos scratchpad con los hallazgos clave y los consulte para las preguntas posteriores.",
        correct: true,
        why: {
          en: "Scratchpad files keep knowledge outside the conversation context, across context boundaries, and directly counter degradation by keeping the critical discoveries accessible.",
          es: "Los archivos scratchpad conservan el conocimiento fuera del contexto de la conversación, a través de sus límites, y contrarrestan directamente la degradación al mantener accesibles los descubrimientos críticos."
        }
      },
      {
        en: "Preload the full structure of the codebase into the initial context before the exploration begins.",
        es: "Precargar toda la estructura de la base de código en el contexto inicial antes de que empiece la exploración.",
        correct: false,
        why: {
          en: "It consumes context budget before exploration even starts and does nothing about degradation during the session.",
          es: "Consume presupuesto de contexto antes incluso de empezar la exploración y no hace nada contra la degradación durante la sesión."
        }
      },
      {
        en: "Restart the session and instruct the agent to explore the remaining modules more efficiently this time.",
        es: "Reiniciar la sesión e indicarle al agente que esta vez explore los módulos restantes de forma más eficiente.",
        correct: false,
        why: {
          en: "Restarting without saving state loses all accumulated knowledge and does not address the underlying degradation.",
          es: "Reiniciar sin guardar el estado pierde todo el conocimiento acumulado y no ataca el problema de fondo de la degradación."
        }
      },
      {
        en: "Increase the model's context window so that more of the discovery output can fit in the session.",
        es: "Aumentar la ventana de contexto del modelo para que quepa más salida de descubrimiento en la sesión.",
        correct: false,
        why: {
          en: "Context degradation is not about running out of tokens; it is the model losing track of earlier findings as verbose output accumulates.",
          es: "La degradación del contexto no consiste en quedarse sin tokens; es que el modelo pierde el control de los hallazgos anteriores a medida que se acumula salida verbosa."
        }
      }
    ],
    takeaway: {
      en: "Context degradation ('typical patterns') is countered with scratchpad files written and re-read outside the context.",
      es: "La degradación del contexto ('patrones típicos') se contrarresta con archivos scratchpad que se escriben y se releen fuera del contexto."
    },
    ref: "5-context-management/5-4-codebase-exploration.html#scratchpad"
  },
  {
    id: "5.4-02",
    domain: 5,
    lesson: "5.4",
    scenario: "devprod",
    objective: "Context degradation in extended sessions: models start giving inconsistent answers and referencing 'typical patterns' rather than specific classes discovered earlier",
    concept: "context-degradation-symptom",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your Agent SDK exploration tool has spent three hours mapping a legacy billing system. Early on it reported that InvoiceService calls TaxCalculator.applyRegional(). Now it gives answers that contradict that finding and describes 'standard service-layer conventions'. Usage logs show the context window is only about 60% full. What is the most likely explanation?",
      es: "Tu herramienta de exploración con Agent SDK lleva tres horas mapeando un sistema de facturación heredado. Al principio informó que InvoiceService llama a TaxCalculator.applyRegional(). Ahora da respuestas que contradicen ese hallazgo y describe 'convenciones estándar de la capa de servicios'. Los logs de uso muestran que la ventana de contexto solo está llena en un 60 %. ¿Cuál es la explicación más probable?"
    },
    options: [
      {
        en: "The context window is close to exhaustion, so the API has started silently truncating the earliest messages of the session.",
        es: "La ventana de contexto está cerca de agotarse, así que la API empezó a truncar en silencio los primeros mensajes de la sesión.",
        correct: false,
        why: {
          en: "The logs show the window is only 60% full; degradation is not a token-limit problem.",
          es: "Los logs muestran que la ventana solo está al 60 %; la degradación no es un problema de límite de tokens."
        }
      },
      {
        en: "Context degradation: verbose discovery output has piled up, and the model has lost track of its earlier specific findings.",
        es: "Degradación del contexto: la salida verbosa de descubrimiento se acumuló y el modelo perdió el control de sus hallazgos específicos anteriores.",
        correct: true,
        why: {
          en: "Inconsistent answers and generic 'standard conventions' language after a long session are the documented symptoms: earlier findings sit far back while recent verbose output dominates.",
          es: "Las respuestas inconsistentes y el lenguaje genérico de 'convenciones estándar' tras una sesión larga son los síntomas documentados: los hallazgos anteriores quedan muy atrás mientras domina la salida verbosa reciente."
        }
      },
      {
        en: "The Grep tool is returning incomplete results on the legacy files, so the agent is now working from partial evidence.",
        es: "La tool Grep está devolviendo resultados incompletos en los archivos heredados, así que el agente ahora trabaja con evidencia parcial.",
        correct: false,
        why: {
          en: "Incomplete search results would not make the agent contradict a finding it already made, nor switch to generic language.",
          es: "Unos resultados de búsqueda incompletos no harían que el agente contradiga un hallazgo que ya hizo ni que pase a un lenguaje genérico."
        }
      },
      {
        en: "The codebase follows uncommon patterns, so the model falls back on its training data whenever the code is unclear.",
        es: "La base de código sigue patrones poco comunes, así que el modelo recurre a sus datos de entrenamiento cuando el código no es claro.",
        correct: false,
        why: {
          en: "The agent had already found the specific call; the change over time in the same session points to degradation, not to the code itself.",
          es: "El agente ya había encontrado la llamada concreta; el cambio a lo largo de la misma sesión apunta a degradación, no al código."
        }
      }
    ],
    takeaway: {
      en: "Inconsistent answers and 'typical patterns' language in long sessions signal context degradation, not a token limit.",
      es: "Las respuestas inconsistentes y el lenguaje de 'patrones típicos' en sesiones largas indican degradación del contexto, no un límite de tokens."
    },
    ref: "5-context-management/5-4-codebase-exploration.html#degradacion"
  },
  {
    id: "5.4-03",
    domain: 5,
    lesson: "5.4",
    scenario: "devprod",
    objective: "Spawning subagents to investigate specific questions (e.g., 'find all test files,' 'trace refund flow dependencies') while the main agent preserves high-level coordination",
    concept: "subagent-isolation",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "To answer 'find all test files for the order service' and 'trace the refund flow dependencies', your main agent reads dozens of files itself. Its context fills with file contents and search output, and its high-level summaries of the system get vaguer. What is the most effective way to restructure the work?",
      es: "Para responder 'encuentra todos los archivos de prueba del servicio de pedidos' y 'rastrea las dependencias del flujo de reembolso', tu agente principal lee él mismo decenas de archivos. Su contexto se llena de contenido de archivos y salida de búsquedas, y sus resúmenes de alto nivel del sistema se vuelven más vagos. ¿Cuál es la forma más efectiva de reestructurar el trabajo?"
    },
    options: [
      {
        en: "Spawn a subagent per question that returns the full contents of every file it read, so the main agent can verify them.",
        es: "Crear un subagent por pregunta que devuelva el contenido completo de cada archivo que leyó, para que el agente principal lo verifique.",
        correct: false,
        why: {
          en: "Returning raw file contents brings the verbose output straight back into the main agent's context, which defeats the isolation.",
          es: "Devolver el contenido crudo de los archivos trae la salida verbosa de vuelta al contexto del agente principal, y eso anula el aislamiento."
        }
      },
      {
        en: "Spawn a subagent per question that returns a structured summary, so the main agent stays on high-level coordination.",
        es: "Crear un subagent por pregunta que devuelva un resumen estructurado, para que el agente principal se mantenga en la coordinación de alto nivel.",
        correct: true,
        why: {
          en: "The verbose exploration happens in each subagent's isolated context; the main agent receives only the key findings and keeps a clean context for coordination.",
          es: "La exploración verbosa ocurre en el contexto aislado de cada subagent; el agente principal recibe solo los hallazgos clave y mantiene un contexto limpio para coordinar."
        }
      },
      {
        en: "Have the main agent read the files in larger parallel batches, so that both investigations finish in less time.",
        es: "Hacer que el agente principal lea los archivos en lotes paralelos más grandes, para que ambas investigaciones terminen antes.",
        correct: false,
        why: {
          en: "Speed is not the problem; the same verbose output still accumulates in the main agent's context.",
          es: "La velocidad no es el problema; la misma salida verbosa sigue acumulándose en el contexto del agente principal."
        }
      },
      {
        en: "Load the whole repository into the main agent's context at the start, so that it never needs to read files again.",
        es: "Cargar todo el repositorio en el contexto del agente principal al inicio, para que nunca tenga que volver a leer archivos.",
        correct: false,
        why: {
          en: "It fills the context with verbose content from the first turn, which makes degradation worse, not better.",
          es: "Llena el contexto de contenido verboso desde el primer turno, lo que empeora la degradación en lugar de evitarla."
        }
      }
    ],
    takeaway: {
      en: "Subagents are primarily for context isolation: verbose exploration stays in their context and only a structured summary returns.",
      es: "Los subagents sirven sobre todo para aislar el contexto: la exploración verbosa se queda en el suyo y solo vuelve un resumen estructurado."
    },
    ref: "5-context-management/5-4-codebase-exploration.html#subagentes"
  },
  {
    id: "5.4-04",
    domain: 5,
    lesson: "5.4",
    scenario: "devprod",
    objective: "Summarizing key findings from one exploration phase before spawning sub-agents for the next phase, injecting summaries into initial context",
    concept: "phase-summary-injection",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Phase 1 of an exploration mapped the system's layered architecture and the refund call chain. When you spawn phase 2 subagents to investigate error handling in RefundProcessor and PaymentGateway, each one spends its first hour rediscovering the same architecture. What is the most effective fix?",
      es: "La fase 1 de una exploración mapeó la arquitectura en capas del sistema y la cadena de llamadas del reembolso. Cuando creas los subagents de la fase 2 para investigar el manejo de errores en RefundProcessor y PaymentGateway, cada uno pasa su primera hora redescubriendo la misma arquitectura. ¿Cuál es la solución más efectiva?"
    },
    options: [
      {
        en: "Pass each phase 2 subagent the complete phase 1 transcript, so that none of the earlier details are lost.",
        es: "Pasar a cada subagent de la fase 2 la transcripción completa de la fase 1, para que no se pierda ningún detalle anterior.",
        correct: false,
        why: {
          en: "A full transcript copied into each subagent is verbose and can exceed its context budget; a concise summary of key findings is what it needs.",
          es: "Una transcripción completa copiada en cada subagent es verbosa y puede superar su presupuesto de contexto; lo que necesita es un resumen conciso de los hallazgos clave."
        }
      },
      {
        en: "Summarise the key phase 1 findings and inject that summary into the initial prompt of each phase 2 subagent.",
        es: "Resumir los hallazgos clave de la fase 1 e inyectar ese resumen en el prompt inicial de cada subagent de la fase 2.",
        correct: true,
        why: {
          en: "It solves the cold start: phase 2 subagents begin with the architecture they need to ask the right questions, without re-exploring it.",
          es: "Resuelve el arranque en frío: los subagents de la fase 2 empiezan con la arquitectura que necesitan para hacer las preguntas correctas, sin volver a explorarla."
        }
      },
      {
        en: "Configure the phase 2 subagents to inherit the coordinator's full conversation history at the moment they are spawned.",
        es: "Configurar los subagents de la fase 2 para que hereden todo el historial de conversación del coordinador en el momento en que se crean.",
        correct: false,
        why: {
          en: "Subagents start with their own isolated context and do not see the parent's history; passing context must be explicit, and the full history would be verbose anyway.",
          es: "Los subagents empiezan con su propio contexto aislado y no ven el historial del padre; el contexto se pasa de forma explícita, y el historial completo sería verboso de todos modos."
        }
      },
      {
        en: "Run the phase 2 investigations in the coordinator's own context, so that they can see the phase 1 results.",
        es: "Ejecutar las investigaciones de la fase 2 en el propio contexto del coordinador, para que vean los resultados de la fase 1.",
        correct: false,
        why: {
          en: "It gives up context isolation and fills the coordinator with verbose exploration output, inviting degradation.",
          es: "Renuncia al aislamiento del contexto y llena al coordinador de salida verbosa de exploración, lo que invita a la degradación."
        }
      }
    ],
    takeaway: {
      en: "Before the next phase, summarise the key findings and inject the summary into each new subagent's initial context.",
      es: "Antes de la siguiente fase, resume los hallazgos clave e inyecta el resumen en el contexto inicial de cada subagent nuevo."
    },
    ref: "5-context-management/5-4-codebase-exploration.html#fases"
  },
  {
    id: "5.4-05",
    domain: 5,
    lesson: "5.4",
    scenario: "devprod",
    objective: "Designing crash recovery using structured agent state exports (manifests) that the coordinator loads on resume and injects into agent prompts",
    concept: "crash-recovery-manifest",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A coordinator and four subagents run a multi-hour exploration of a monolith. Twice this week the process crashed during phase 2, and each restart began again from phase 1 because nothing about the progress survived. You need resumption to continue where the work stopped. Which design best achieves this?",
      es: "Un coordinador y cuatro subagents hacen una exploración de varias horas de un monolito. Dos veces esta semana el proceso se cayó durante la fase 2, y cada reinicio empezó otra vez desde la fase 1 porque no sobrevivió nada del progreso. Necesitas que la reanudación continúe donde se detuvo el trabajo. ¿Qué diseño lo logra mejor?"
    },
    options: [
      {
        en: "Have each agent export its state to a manifest at a known path; on resume, the coordinator loads it into the agents' prompts.",
        es: "Que cada agente exporte su estado a un manifiesto en una ruta conocida; al reanudar, el coordinador lo carga en los prompts de los agentes.",
        correct: true,
        why: {
          en: "Structured state (explored paths, findings, phase, next steps) on disk survives the crash, and the coordinator injects it so each agent continues from where it stopped.",
          es: "El estado estructurado en disco (rutas exploradas, hallazgos, fase, siguientes pasos) sobrevive a la caída, y el coordinador lo inyecta para que cada agente continúe donde se detuvo."
        }
      },
      {
        en: "Keep every subagent's progress in the coordinator's own conversation, so that the coordinator always holds the complete state.",
        es: "Guardar el progreso de cada subagent en la propia conversación del coordinador, para que el coordinador siempre tenga el estado completo.",
        correct: false,
        why: {
          en: "Conversation context is lost in the crash too, and it also bloats the coordinator's context.",
          es: "El contexto de la conversación también se pierde en la caída, y además infla el contexto del coordinador."
        }
      },
      {
        en: "Log the full transcripts and, on resume, replay every tool call from the beginning to rebuild each agent's context.",
        es: "Registrar las transcripciones completas y, al reanudar, repetir cada tool call desde el principio para reconstruir el contexto de cada agente.",
        correct: false,
        why: {
          en: "Replaying redoes the exploration and refills the context with the same verbose output; it is not a structured state to resume from.",
          es: "Repetir vuelve a hacer la exploración y llena otra vez el contexto con la misma salida verbosa; no es un estado estructurado desde el cual reanudar."
        }
      },
      {
        en: "Raise the session timeout and move to a larger context window, so that the exploration is less likely to crash.",
        es: "Subir el tiempo límite de la sesión y pasar a una ventana de contexto mayor, para que la exploración tenga menos probabilidad de caerse.",
        correct: false,
        why: {
          en: "It may reduce some crashes but provides no recovery when one happens; network failures and crashes still lose everything.",
          es: "Quizá reduzca algunas caídas, pero no da ninguna recuperación cuando ocurre una; las fallas de red y las caídas siguen perdiéndolo todo."
        }
      }
    ],
    takeaway: {
      en: "Crash recovery: each agent exports structured state to a known location; the coordinator loads the manifest on resume and injects it.",
      es: "Recuperación ante caídas: cada agente exporta su estado estructurado a una ubicación conocida; el coordinador carga el manifiesto al reanudar y lo inyecta."
    },
    ref: "5-context-management/5-4-codebase-exploration.html#manifiestos"
  },
  {
    id: "5.4-06",
    domain: 5,
    lesson: "5.4",
    scenario: "codegen",
    objective: "Using /compact to reduce context usage during extended exploration sessions when context fills with verbose discovery output",
    concept: "compact-proactive",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A developer has spent two hours in a Claude Code session tracing a legacy order service. The context is now mostly verbose grep results and file listings, about 70% full, and responses are becoming less precise. The developer still needs the OrderRepository findings for the rest of the task. What is the best action now?",
      es: "Un desarrollador lleva dos horas en una sesión de Claude Code rastreando un servicio de pedidos heredado. El contexto ahora es sobre todo resultados verbosos de grep y listados de archivos, lleno en un 70 %, y las respuestas son cada vez menos precisas. El desarrollador aún necesita los hallazgos sobre OrderRepository para el resto de la tarea. ¿Cuál es la mejor acción ahora?"
    },
    options: [
      {
        en: "Keep working until the context limit is actually reached, and only then run /compact as a last resort to free up space.",
        es: "Seguir trabajando hasta llegar de verdad al límite del contexto y solo entonces ejecutar /compact como último recurso para liberar espacio.",
        correct: false,
        why: {
          en: "/compact is meant to be used proactively to protect context quality, not only when the limit is hit; precision is already dropping.",
          es: "/compact se usa de forma proactiva para proteger la calidad del contexto, no solo al llegar al límite; la precisión ya está bajando."
        }
      },
      {
        en: "Run /clear and start a fresh session, then ask Claude to re-explore the order service more efficiently this time.",
        es: "Ejecutar /clear y empezar una sesión nueva, y pedirle a Claude que vuelva a explorar el servicio de pedidos de forma más eficiente.",
        correct: false,
        why: {
          en: "Clearing without saving state throws away two hours of accumulated findings.",
          es: "Limpiar sin guardar el estado tira a la basura dos horas de hallazgos acumulados."
        }
      },
      {
        en: "Run /compact now with instructions to keep the OrderRepository findings, and also save them in a scratchpad file.",
        es: "Ejecutar /compact ahora con instrucciones de conservar los hallazgos de OrderRepository, y además guardarlos en un archivo scratchpad.",
        correct: true,
        why: {
          en: "Compacting now removes the verbose discovery output while telling the summary what to keep; the scratchpad protects details the summary might still drop.",
          es: "Compactar ahora quita la salida verbosa de descubrimiento indicando al resumen qué conservar; el scratchpad protege los detalles que el resumen aún podría descartar."
        }
      },
      {
        en: "Switch to plan mode so that the rest of the exploration stops adding verbose tool output to the conversation context.",
        es: "Cambiar a plan mode para que el resto de la exploración deje de añadir salida verbosa de tools al contexto de la conversación.",
        correct: false,
        why: {
          en: "Plan mode still reads files and adds tool output to the context, and it does nothing about what is already there.",
          es: "En plan mode también se leen archivos y se añade salida de tools al contexto, y no hace nada con lo que ya está ahí."
        }
      }
    ],
    takeaway: {
      en: "Use /compact proactively when verbose discovery output fills the context, saying what to keep; durable findings also go to a scratchpad.",
      es: "Usa /compact de forma proactiva cuando la salida verbosa llena el contexto, indicando qué conservar; los hallazgos duraderos van además a un scratchpad."
    },
    ref: "5-context-management/5-4-codebase-exploration.html#compact"
  },
  {
    id: "5.4-07",
    domain: 5,
    lesson: "5.4",
    scenario: "devprod",
    objective: "Subagent delegation for isolating verbose exploration output while the main agent coordinates high-level understanding",
    concept: "degradation-countermeasures",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "An engineer is planning a multi-day exploration of a large legacy monolith using an Agent SDK coordinator with subagents. Past sessions drifted into vague answers after a few hours. Which practices should be built into the design from the start to counter context degradation?",
      es: "Un ingeniero planea una exploración de varios días de un monolito heredado grande con un coordinador del Agent SDK y subagents. Las sesiones anteriores derivaron en respuestas vagas tras unas horas. ¿Qué prácticas deben incorporarse al diseño desde el inicio para contrarrestar la degradación del contexto?"
    },
    options: [
      {
        en: "Agents write key findings to scratchpad files and re-read them before answering later questions.",
        es: "Los agentes escriben los hallazgos clave en archivos scratchpad y los releen antes de responder preguntas posteriores.",
        correct: true,
        why: {
          en: "Findings stored outside the context are not affected by degradation; scratchpads are a deliberate strategy from the start, not an emergency fix.",
          es: "Los hallazgos guardados fuera del contexto no se ven afectados por la degradación; el scratchpad es una estrategia deliberada desde el inicio, no un arreglo de emergencia."
        }
      },
      {
        en: "The coordinator delegates each specific investigation to a subagent that returns a structured summary.",
        es: "El coordinador delega cada investigación concreta en un subagent que devuelve un resumen estructurado.",
        correct: true,
        why: {
          en: "Delegation isolates the verbose exploration output, keeping the coordinator's context clean for high-level understanding.",
          es: "Delegar aísla la salida verbosa de la exploración y mantiene limpio el contexto del coordinador para la comprensión de alto nivel."
        }
      },
      {
        en: "Pick the model with the largest available context window so that no compaction is ever needed.",
        es: "Elegir el modelo con la mayor ventana de contexto disponible para que nunca haga falta compactar.",
        correct: false,
        why: {
          en: "Degradation is not a token-limit problem; a larger window fills with the same verbose output.",
          es: "La degradación no es un problema de límite de tokens; una ventana mayor se llena con la misma salida verbosa."
        }
      },
      {
        en: "Restart the session every hour without saving state, so that the context always starts fresh.",
        es: "Reiniciar la sesión cada hora sin guardar el estado, para que el contexto siempre empiece limpio.",
        correct: false,
        why: {
          en: "Restarting without saving state loses all accumulated knowledge each time.",
          es: "Reiniciar sin guardar el estado pierde cada vez todo el conocimiento acumulado."
        }
      },
      {
        en: "Preload the full directory tree and every README into the coordinator's initial prompt.",
        es: "Precargar el árbol completo de directorios y todos los README en el prompt inicial del coordinador.",
        correct: false,
        why: {
          en: "It spends the context budget up front on verbose content and speeds up degradation.",
          es: "Gasta de entrada el presupuesto de contexto en contenido verboso y acelera la degradación."
        }
      }
    ],
    takeaway: {
      en: "Scratchpad files and subagent isolation are deliberate strategies from the start of a long exploration, not emergency fixes.",
      es: "Los archivos scratchpad y el aislamiento con subagents son estrategias deliberadas desde el inicio de una exploración larga, no arreglos de emergencia."
    },
    ref: "5-context-management/5-4-codebase-exploration.html#subagentes"
  }
);

// ---------- 5.5 Human Review & Confidence Calibration ----------
window.CCARF_BANK.push(
  {
    id: "5.5-01",
    domain: 5,
    lesson: "5.5",
    scenario: "extraction",
    objective: "The risk that aggregate accuracy metrics (e.g., 97% overall) may mask poor performance on specific document types or fields",
    concept: "aggregate-accuracy-trap",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A structured data extraction system achieves 97% overall accuracy across all document types. The team proposes automating all extractions where model confidence exceeds 95% to reduce human review costs. What is the critical risk in this approach?",
      es: "Un sistema de extracción de datos estructurados logra un 97 % de precisión global en todos los tipos de documento. El equipo propone automatizar todas las extracciones en las que la confianza del modelo supere el 95 % para reducir los costos de revisión humana. ¿Cuál es el riesgo crítico de este enfoque?"
    },
    options: [
      {
        en: "Automated extractions should always have human review regardless of confidence, so the proposal is fundamentally flawed.",
        es: "Las extracciones automatizadas siempre deberían tener revisión humana, sin importar la confianza, así que la propuesta tiene un defecto de fondo.",
        correct: false,
        why: {
          en: "Automation is valid when it is properly validated. The problem is basing it on aggregate metrics and uncalibrated scores, not automation itself.",
          es: "La automatización es válida cuando está bien validada. El problema es basarla en métricas agregadas y scores sin calibrar, no la idea de automatizar."
        }
      },
      {
        en: "The 95% confidence threshold is set too low and should be raised to 99% before any extraction is allowed to skip review.",
        es: "El umbral de confianza del 95 % es demasiado bajo y debería subirse al 99 % antes de que alguna extracción pueda saltarse la revisión.",
        correct: false,
        why: {
          en: "The threshold value is not the root issue; aggregate metrics hide performance differences between document types.",
          es: "El valor del umbral no es el problema de fondo; las métricas agregadas ocultan las diferencias de rendimiento entre tipos de documento."
        }
      },
      {
        en: "The model will become overconfident over time as it processes more documents and will need regular retraining.",
        es: "El modelo se volverá demasiado confiado con el tiempo a medida que procese más documentos, y habrá que reentrenarlo con regularidad.",
        correct: false,
        why: {
          en: "LLMs do not learn during inference. The issue is calibration gaps that already exist, not drift.",
          es: "Los LLM no aprenden durante la inferencia. El problema son brechas de calibración que ya existen, no una deriva."
        }
      },
      {
        en: "Aggregate accuracy can hide poor results on specific document types, and the confidence scores need calibration first.",
        es: "La precisión agregada puede ocultar malos resultados en tipos de documento concretos, y los scores de confianza necesitan calibración primero.",
        correct: true,
        why: {
          en: "97% overall can hide 40% error rates on specific document types. Without per-segment validation and calibrated confidence, automation will fail silently on certain inputs.",
          es: "Un 97 % global puede ocultar tasas de error del 40 % en tipos de documento concretos. Sin validación por segmento ni calibración de la confianza, la automatización fallará en silencio con ciertas entradas."
        }
      }
    ],
    takeaway: {
      en: "Never automate on an aggregate figure and raw confidence: validate per segment and calibrate the scores first.",
      es: "Nunca automatices con una cifra agregada y una confianza cruda: valida por segmento y calibra los scores primero."
    },
    ref: "5-context-management/5-5-human-review-calibration.html#agregado"
  },
  {
    id: "5.5-02",
    domain: 5,
    lesson: "5.5",
    scenario: "extraction",
    objective: "Analyzing accuracy by document type and field to verify consistent performance across all segments before reducing human review",
    concept: "segment-accuracy-validation",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your invoice extraction pipeline scores 96% field accuracy on a 2,000-document labelled set. The set includes standard invoices, handwritten receipts, scanned legacy PDFs and international formats, with standard invoices making up most of the volume. Finance wants to cut human review by 70% next month. What is the most important step before reducing review?",
      es: "Tu pipeline de extracción de facturas logra un 96 % de precisión por campo en un set etiquetado de 2000 documentos. El set incluye facturas estándar, recibos escritos a mano, PDF heredados escaneados y formatos internacionales, y las facturas estándar son la mayor parte del volumen. Finanzas quiere recortar la revisión humana un 70 % el mes que viene. ¿Cuál es el paso más importante antes de reducir la revisión?"
    },
    options: [
      {
        en: "Re-run the evaluation on a larger 10,000-document set to confirm that the 96% overall figure is statistically stable.",
        es: "Repetir la evaluación con un set mayor de 10 000 documentos para confirmar que el 96 % global es estadísticamente estable.",
        correct: false,
        why: {
          en: "A more precise aggregate is still an aggregate, dominated by standard invoices; it cannot reveal a weak segment.",
          es: "Un agregado más preciso sigue siendo un agregado, dominado por las facturas estándar; no puede revelar un segmento débil."
        }
      },
      {
        en: "Break the accuracy down by document type and by field, and confirm consistent performance in every segment.",
        es: "Desglosar la precisión por tipo de documento y por campo, y confirmar un rendimiento consistente en cada segmento.",
        correct: true,
        why: {
          en: "Because standard invoices dominate the volume, the 96% can mask handwritten or international documents with poor accuracy; review should only drop in segments that are validated.",
          es: "Como las facturas estándar dominan el volumen, el 96 % puede ocultar recibos a mano o documentos internacionales con mala precisión; la revisión solo debe bajar en segmentos validados."
        }
      },
      {
        en: "Switch to a more capable model and repeat the evaluation until the overall accuracy figure exceeds 98%.",
        es: "Cambiar a un modelo más capaz y repetir la evaluación hasta que la precisión global supere el 98 %.",
        correct: false,
        why: {
          en: "A bigger model is a costly change that still relies on the overall figure, which can mask the same weak segments.",
          es: "Un modelo más grande es un cambio costoso que sigue dependiendo de la cifra global, que puede ocultar los mismos segmentos débiles."
        }
      },
      {
        en: "Raise the automation confidence threshold from 0.90 to 0.99 so that only the most certain fields skip review.",
        es: "Subir el umbral de confianza para automatizar de 0.90 a 0.99, para que solo los campos más seguros se salten la revisión.",
        correct: false,
        why: {
          en: "Raw scores are not calibrated, and without per-segment results nobody knows whether 0.99 means the same accuracy for every document type.",
          es: "Los scores crudos no están calibrados, y sin resultados por segmento nadie sabe si 0.99 significa la misma precisión en cada tipo de documento."
        }
      }
    ],
    takeaway: {
      en: "Validate accuracy by document type and field before reducing human review; the aggregate is dominated by the majority type.",
      es: "Valida la precisión por tipo de documento y por campo antes de reducir la revisión humana; el agregado lo domina el tipo mayoritario."
    },
    ref: "5-context-management/5-5-human-review-calibration.html#validacion"
  },
  {
    id: "5.5-03",
    domain: 5,
    lesson: "5.5",
    scenario: "extraction",
    objective: "Having models output field-level confidence scores, then calibrating review thresholds using labeled validation sets",
    concept: "field-confidence-calibration",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your extraction model outputs a confidence score for every field, and a single rule automates any field scored at 0.90 or higher. An audit on labelled documents finds that dates scored 0.90 are correct 94% of the time, but amounts scored 0.90 are correct only 82% of the time. What is the most effective way to set routing thresholds?",
      es: "Tu modelo de extracción da un score de confianza para cada campo, y una sola regla automatiza todo campo con 0.90 o más. Una auditoría con documentos etiquetados encuentra que las fechas con 0.90 son correctas el 94 % de las veces, pero los importes con 0.90 solo el 82 %. ¿Cuál es la forma más efectiva de fijar los umbrales de enrutamiento?"
    },
    options: [
      {
        en: "Add a prompt instruction asking the model to be more conservative when it assigns confidence scores to amount fields.",
        es: "Agregar al prompt una instrucción que pida al modelo ser más conservador al asignar scores de confianza a los campos de importe.",
        correct: false,
        why: {
          en: "The scores would still be the model's own uncalibrated estimate; only measurement against ground truth tells what a score really means.",
          es: "Los scores seguirían siendo la estimación del propio modelo sin calibrar; solo medir contra datos de referencia dice qué significa realmente un score."
        }
      },
      {
        en: "Calibrate a separate threshold per field type using a labelled validation set and the accuracy observed at each score.",
        es: "Calibrar un umbral distinto por tipo de campo con un set de validación etiquetado y la precisión observada en cada score.",
        correct: true,
        why: {
          en: "Raw confidence is an estimate, not a measured accuracy. A calibration curve from labelled data shows where each field type actually reaches the required accuracy.",
          es: "La confianza cruda es una estimación, no una precisión medida. Una curva de calibración con datos etiquetados muestra dónde cada tipo de campo alcanza de verdad la precisión exigida."
        }
      },
      {
        en: "Keep a single threshold for all fields but raise it to 0.95, so that both dates and amounts become reliable enough.",
        es: "Mantener un único umbral para todos los campos pero subirlo a 0.95, para que fechas e importes sean suficientemente confiables.",
        correct: false,
        why: {
          en: "It is still one raw cutoff for fields that behave differently; nothing guarantees 0.95 is enough for amounts, and it may over-review dates.",
          es: "Sigue siendo un único corte crudo para campos que se comportan distinto; nada garantiza que 0.95 baste para importes, y puede revisar de más las fechas."
        }
      },
      {
        en: "Replace the field-level scores with one document-level score, so that each document is either fully automated or reviewed.",
        es: "Reemplazar los scores por campo con un único score por documento, para que cada documento se automatice o se revise completo.",
        correct: false,
        why: {
          en: "It loses the granularity that lets review attention go to the specific uncertain fields.",
          es: "Pierde la granularidad que permite dirigir la revisión a los campos concretos que son inciertos."
        }
      }
    ],
    takeaway: {
      en: "Raw confidence is not accuracy: calibrate field-level thresholds against a labelled validation set.",
      es: "La confianza cruda no es precisión: calibra umbrales por campo contra un set de validación etiquetado."
    },
    ref: "5-context-management/5-5-human-review-calibration.html#calibracion"
  },
  {
    id: "5.5-04",
    domain: 5,
    lesson: "5.5",
    scenario: "extraction",
    objective: "Implementing stratified random sampling of high-confidence extractions for ongoing error rate measurement and novel pattern detection",
    concept: "stratified-sampling-high-confidence",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Six months ago, after validating each segment, your team automated high-confidence invoice extractions; reviewers now see only low-confidence fields. This month a new supplier's layout led the model to extract the subtotal as the total with 0.97 confidence, and the error surfaced only at month-end reconciliation. Which ongoing practice would most likely have caught this early?",
      es: "Hace seis meses, tras validar cada segmento, tu equipo automatizó las extracciones de facturas de alta confianza; los revisores ahora solo ven campos de baja confianza. Este mes, el formato de un proveedor nuevo hizo que el modelo extrajera el subtotal como total con 0.97 de confianza, y el error apareció solo en la conciliación de fin de mes. ¿Qué práctica continua probablemente lo habría detectado antes?"
    },
    options: [
      {
        en: "Re-running the original labelled validation set every month to confirm that segment accuracy has not changed.",
        es: "Volver a ejecutar cada mes el set de validación etiquetado original para confirmar que la precisión por segmento no cambió.",
        correct: false,
        why: {
          en: "The original set does not contain the new supplier's layout, so a novel error pattern cannot show up in it.",
          es: "El set original no contiene el formato del proveedor nuevo, así que un patrón de error nuevo no puede aparecer ahí."
        }
      },
      {
        en: "Regular stratified random sampling of the automated high-confidence extractions, including every document type.",
        es: "Un muestreo aleatorio estratificado regular de las extracciones automatizadas de alta confianza, en todos los tipos de documento.",
        correct: true,
        why: {
          en: "Automated high-confidence items are the blind spot; sampling them is the only way to measure their ongoing error rate and catch novel patterns like this one.",
          es: "Los ítems automatizados de alta confianza son el punto ciego; muestrearlos es la única forma de medir su tasa de error continua y detectar patrones nuevos como este."
        }
      },
      {
        en: "Increasing review of low-confidence fields from half of them to all of them, so that reviewers catch more errors.",
        es: "Aumentar la revisión de los campos de baja confianza de la mitad a todos, para que los revisores detecten más errores.",
        correct: false,
        why: {
          en: "The faulty totals were scored 0.97, so they never reach the low-confidence queue.",
          es: "Los totales erróneos tenían 0.97, así que nunca llegan a la cola de baja confianza."
        }
      },
      {
        en: "Asking the model to flag any document whose layout it has not seen before, and sending those flagged documents to review.",
        es: "Pedirle al modelo que marque todo documento cuyo formato no haya visto antes y enviar esos documentos marcados a revisión.",
        correct: false,
        why: {
          en: "It relies on the model's self-assessment, the same judgement that was confidently wrong here.",
          es: "Depende de la autoevaluación del modelo, el mismo juicio que aquí se equivocó con alta confianza."
        }
      }
    ],
    takeaway: {
      en: "Sample automated high-confidence extractions with stratified random sampling; it is the only way to detect novel error patterns there.",
      es: "Muestrea las extracciones automatizadas de alta confianza con muestreo aleatorio estratificado; es la única forma de detectar ahí patrones de error nuevos."
    },
    ref: "5-context-management/5-5-human-review-calibration.html#muestreo"
  },
  {
    id: "5.5-05",
    domain: 5,
    lesson: "5.5",
    scenario: "extraction",
    objective: "Routing extractions with low model confidence or ambiguous/contradictory source documents to human review, prioritizing limited reviewer capacity",
    concept: "contradictory-source-routing",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A contract in your extraction pipeline lists an effective date of 1 March on the cover page and 15 March on the signature page. The model extracts 15 March with a calibrated confidence of 0.93, and your rule automates date fields at 0.90 or above. How should this field be routed?",
      es: "Un contrato en tu pipeline de extracción indica una fecha de entrada en vigor del 1 de marzo en la portada y del 15 de marzo en la página de firmas. El modelo extrae el 15 de marzo con una confianza calibrada de 0.93, y tu regla automatiza los campos de fecha a partir de 0.90. ¿Cómo debe enrutarse este campo?"
    },
    options: [
      {
        en: "Automate it, because the calibrated confidence of 0.93 is above the 0.90 threshold set for date fields.",
        es: "Automatizarlo, porque la confianza calibrada de 0.93 supera el umbral de 0.90 fijado para los campos de fecha.",
        correct: false,
        why: {
          en: "A contradictory source goes to human review regardless of the score; the model cannot settle which date the parties intended.",
          es: "Una fuente contradictoria va a revisión humana sea cual sea el score; el modelo no puede decidir qué fecha quisieron las partes."
        }
      },
      {
        en: "Send it to human review near the front of the queue, because the source document contradicts itself.",
        es: "Enviarlo a revisión humana cerca del frente de la cola, porque el documento fuente se contradice.",
        correct: true,
        why: {
          en: "Extractions from ambiguous or contradictory sources need human judgement whatever their confidence, and they deserve priority in the limited review capacity.",
          es: "Las extracciones de fuentes ambiguas o contradictorias necesitan juicio humano sea cual sea su confianza, y merecen prioridad en la capacidad limitada de revisión."
        }
      },
      {
        en: "Automate the later date, since a signature page usually reflects the final version that both parties agreed on.",
        es: "Automatizar la fecha posterior, ya que la página de firmas suele reflejar la versión final que acordaron ambas partes.",
        correct: false,
        why: {
          en: "It resolves the contradiction with a heuristic instead of a person who can check the contract.",
          es: "Resuelve la contradicción con una heurística en lugar de con una persona que pueda revisar el contrato."
        }
      },
      {
        en: "Re-run the extraction three times and automate the date if at least two of the three runs return the same value.",
        es: "Repetir la extracción tres veces y automatizar la fecha si al menos dos de las tres ejecuciones devuelven el mismo valor.",
        correct: false,
        why: {
          en: "Agreement between runs measures the model's consistency, not which of the two dates in the document is correct.",
          es: "El acuerdo entre ejecuciones mide la consistencia del modelo, no cuál de las dos fechas del documento es la correcta."
        }
      }
    ],
    takeaway: {
      en: "Ambiguous or contradictory source documents go to human review regardless of the confidence score.",
      es: "Los documentos fuente ambiguos o contradictorios van a revisión humana sea cual sea el score de confianza."
    },
    ref: "5-context-management/5-5-human-review-calibration.html#calibracion"
  },
  {
    id: "5.5-06",
    domain: 5,
    lesson: "5.5",
    scenario: "extraction",
    objective: "Routing extractions with low model confidence or ambiguous/contradictory source documents to human review, prioritizing limited reviewer capacity",
    concept: "reviewer-prioritization",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Three reviewers receive about 600 flagged extractions a day but can only review 400. The queue is processed in arrival order, so blurry handwritten receipts with low calibrated confidence often wait days while reviewers work through clean invoices that barely missed the threshold. What is the most effective change?",
      es: "Tres revisores reciben unas 600 extracciones marcadas al día, pero solo pueden revisar 400. La cola se procesa por orden de llegada, así que recibos escritos a mano borrosos con baja confianza calibrada esperan días mientras los revisores atienden facturas limpias que quedaron apenas por debajo del umbral. ¿Cuál es el cambio más efectivo?"
    },
    options: [
      {
        en: "Split reviewer time evenly across the four document types, so that every type gets the same amount of attention.",
        es: "Repartir el tiempo de los revisores por igual entre los cuatro tipos de documento, para que cada tipo reciba la misma atención.",
        correct: false,
        why: {
          en: "An even spread wastes time on items the model handles well and leaves too little for the uncertain ones.",
          es: "Un reparto parejo gasta tiempo en ítems que el modelo maneja bien y deja muy poco para los inciertos."
        }
      },
      {
        en: "Order the queue by uncertainty, so reviewers always take the item with the lowest calibrated confidence first.",
        es: "Ordenar la cola por incertidumbre, para que los revisores siempre tomen primero el ítem con la menor confianza calibrada.",
        correct: true,
        why: {
          en: "Limited capacity goes where human judgement adds the most value; the queue stays ordered by uncertainty as new extractions arrive.",
          es: "La capacidad limitada va donde el juicio humano aporta más; la cola se mantiene ordenada por incertidumbre a medida que llegan extracciones nuevas."
        }
      },
      {
        en: "Lower the automation threshold so that fewer extractions are flagged and the queue fits the reviewers' capacity.",
        es: "Bajar el umbral de automatización para que se marquen menos extracciones y la cola quepa en la capacidad de los revisores.",
        correct: false,
        why: {
          en: "It automates fields below the accuracy the threshold was calibrated for, trading accuracy for throughput without any validation.",
          es: "Automatiza campos por debajo de la precisión para la que se calibró el umbral, y cambia precisión por volumen sin ninguna validación."
        }
      },
      {
        en: "Have reviewers check a random 10% of each day's flagged extractions and automatically approve the rest.",
        es: "Hacer que los revisores comprueben un 10 % aleatorio de las extracciones marcadas de cada día y aprobar el resto automáticamente.",
        correct: false,
        why: {
          en: "Random sampling measures error rates; it is not a way to allocate review, and it approves most of the risky items unseen.",
          es: "El muestreo aleatorio mide tasas de error; no es una forma de repartir la revisión, y aprueba sin ver la mayoría de los ítems riesgosos."
        }
      }
    ],
    takeaway: {
      en: "Route the highest-uncertainty items to reviewers first and keep the queue ordered as new items arrive.",
      es: "Envía primero a los revisores los ítems de mayor incertidumbre y mantén la cola ordenada a medida que llegan ítems nuevos."
    },
    ref: "5-context-management/5-5-human-review-calibration.html#capacidad"
  },
  {
    id: "5.5-07",
    domain: 5,
    lesson: "5.5",
    scenario: "extraction",
    objective: "Stratified random sampling for measuring error rates in high-confidence extractions and detecting novel error patterns",
    concept: "stratified-sampling-design",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "After automating validated high-confidence extractions, your team is designing an ongoing sampling plan in which a reviewer checks a small share of the output each week. Which elements belong in a correct stratified random sampling design?",
      es: "Tras automatizar las extracciones de alta confianza ya validadas, tu equipo diseña un plan de muestreo continuo en el que un revisor comprueba cada semana una pequeña parte de la salida. ¿Qué elementos forman parte de un diseño correcto de muestreo aleatorio estratificado?"
    },
    options: [
      {
        en: "Draw samples from every stratum, such as document type and confidence band, including the automated high-confidence band.",
        es: "Tomar muestras de cada estrato, como tipo de documento y banda de confianza, incluida la banda automatizada de alta confianza.",
        correct: true,
        why: {
          en: "Every stratum is represented, including the automated items nobody else sees.",
          es: "Todos los estratos quedan representados, incluidos los ítems automatizados que nadie más ve."
        }
      },
      {
        en: "Use the reviewed samples to measure error rates per segment and to spot error patterns missing from the validation set.",
        es: "Usar las muestras revisadas para medir la tasa de error por segmento y detectar patrones de error que no estaban en el set de validación.",
        correct: true,
        why: {
          en: "These are the two purposes of ongoing sampling: confirming accuracy holds per segment and catching novel error patterns.",
          es: "Son los dos fines del muestreo continuo: confirmar que la precisión se mantiene por segmento y detectar patrones de error nuevos."
        }
      },
      {
        en: "Sample only extractions below the confidence threshold, since the automated ones were already validated.",
        es: "Muestrear solo las extracciones por debajo del umbral de confianza, ya que las automatizadas ya se validaron.",
        correct: false,
        why: {
          en: "Low-confidence items already go to review; the automated high-confidence items are the blind spot.",
          es: "Los ítems de baja confianza ya van a revisión; los automatizados de alta confianza son el punto ciego."
        }
      },
      {
        en: "Draw one uniform random sample from the total volume, ignoring document type to keep the plan simple.",
        es: "Tomar una única muestra aleatoria uniforme de todo el volumen, sin tener en cuenta el tipo de documento, para que el plan sea simple.",
        correct: false,
        why: {
          en: "Rare document types would get few or no samples, so their error rates go unmeasured; that is not stratified sampling.",
          es: "Los tipos de documento poco frecuentes tendrían pocas muestras o ninguna, así que su tasa de error no se mediría; eso no es muestreo estratificado."
        }
      },
      {
        en: "Stop sampling a segment after its first month of good results, since its accuracy is then proven.",
        es: "Dejar de muestrear un segmento después de su primer mes con buenos resultados, ya que su precisión queda demostrada.",
        correct: false,
        why: {
          en: "Novel patterns, such as a new supplier layout, can appear at any time; measurement has to be ongoing.",
          es: "Los patrones nuevos, como el formato de un proveedor nuevo, pueden aparecer en cualquier momento; la medición tiene que ser continua."
        }
      }
    ],
    takeaway: {
      en: "Stratified sampling covers every stratum, including high-confidence, to measure error rates and detect novel error patterns.",
      es: "El muestreo estratificado cubre todos los estratos, incluida la alta confianza, para medir tasas de error y detectar patrones nuevos."
    },
    ref: "5-context-management/5-5-human-review-calibration.html#muestreo"
  }
);

// ---------- 5.6 Information Provenance & Multi-Source Synthesis ----------
window.CCARF_BANK.push(
  {
    id: "5.6-01",
    domain: 5,
    lesson: "5.6",
    scenario: "research",
    objective: "How to handle conflicting statistics from credible sources: annotating conflicts with source attribution rather than arbitrarily selecting one value",
    concept: "conflict-annotation",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A research system's synthesis report cites sector growth at 12% (Source A, 2023 data) and 8% (Source B, 2024 data). The agent currently keeps only the more recent figure. Reports go out on a schedule with no human step. How should the agent handle the disagreement?",
      es: "El informe de síntesis de un sistema de investigación cita un crecimiento del sector del 12 % (fuente A, datos de 2023) y del 8 % (fuente B, datos de 2024). Ahora mismo el agente conserva solo la cifra más reciente. Los informes se publican según un calendario, sin ningún paso humano. ¿Cómo debe manejar el agente el desacuerdo?"
    },
    options: [
      {
        en: "Flag the conflict and hold the report for a human researcher to review.",
        es: "Marcar el conflicto y retener el informe para que lo revise un investigador humano.",
        correct: false,
        why: {
          en: "Reports go out with no human step, and a disagreement between credible sources does not need to block publication: annotating both values with source and date lets the reader interpret it.",
          es: "Los informes salen sin un paso humano, y un desacuerdo entre fuentes creíbles no tiene por qué bloquear la publicación: anotar ambos valores con fuente y fecha permite al lector interpretarlo."
        }
      },
      {
        en: "Keep the more recent source, since it reflects the most current data.",
        es: "Conservar la fuente más reciente, ya que refleja los datos más actuales.",
        correct: false,
        why: {
          en: "Keeping only the newest figure hides the disagreement from the reader; the difference may be a real trend, not a contradiction.",
          es: "Conservar solo la cifra más nueva le oculta el desacuerdo al lector; la diferencia puede ser una tendencia real, no una contradicción."
        }
      },
      {
        en: "Report both values with their source and publication date.",
        es: "Informar ambos valores con su fuente y su fecha de publicación.",
        correct: true,
        why: {
          en: "It annotates the conflict with attribution instead of arbitrarily selecting one value, and the dates let the reader judge whether the difference reflects different periods rather than a contradiction.",
          es: "Anota el conflicto con su atribución en lugar de elegir un valor de forma arbitraria, y las fechas permiten al lector juzgar si la diferencia refleja periodos distintos y no una contradicción."
        }
      },
      {
        en: "Average the two and report 10% growth, noting the variance.",
        es: "Promediar los dos e informar un crecimiento del 10 %, mencionando la varianza.",
        correct: false,
        why: {
          en: "Averaging conflicting statistics is mathematically misleading and destroys the temporal context that explains the difference.",
          es: "Promediar estadísticas en conflicto es matemáticamente engañoso y destruye el contexto temporal que explica la diferencia."
        }
      }
    ],
    takeaway: {
      en: "When credible sources disagree, report both values with source and date; never keep only the newest or average them.",
      es: "Cuando fuentes creíbles discrepan, informa ambos valores con fuente y fecha; nunca conserves solo el más nuevo ni los promedies."
    },
    ref: "5-context-management/5-6-information-provenance.html#conflictos"
  },
  {
    id: "5.6-02",
    domain: 5,
    lesson: "5.6",
    scenario: "research",
    objective: "The importance of structured claim-source mappings that the synthesis agent must preserve and merge when combining findings",
    concept: "preserve-mappings-synthesis",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your web search and document analysis subagents return findings as structured claim-source mappings, and the mappings reach the synthesis agent intact. Yet the final reports contain sentences such as 'investment in renewable energy has grown significantly' with no figure, source or date, and reviewers cannot verify them. What is the most effective fix?",
      es: "Tus subagents de búsqueda web y de análisis de documentos devuelven sus hallazgos como mapeos estructurados afirmación-fuente, y los mapeos llegan intactos al agente de síntesis. Aun así, los reportes finales contienen frases como 'la inversión en energías renovables ha crecido de forma significativa' sin cifra, fuente ni fecha, y los revisores no pueden verificarlas. ¿Cuál es la solución más efectiva?"
    },
    options: [
      {
        en: "Add a step after synthesis in which the report agent searches the web again to find a source for each statement.",
        es: "Agregar un paso posterior a la síntesis en el que el agente de reportes vuelva a buscar en la web una fuente para cada frase.",
        correct: false,
        why: {
          en: "Attribution after the fact can attach the wrong source to a paraphrased claim, and the original provenance was already available.",
          es: "Atribuir a posteriori puede pegar la fuente equivocada a una afirmación parafraseada, y la procedencia original ya estaba disponible."
        }
      },
      {
        en: "Have the subagents write their findings as prose with inline citations instead of returning structured mappings.",
        es: "Hacer que los subagents escriban sus hallazgos en prosa con citas en línea en lugar de devolver mapeos estructurados.",
        correct: false,
        why: {
          en: "Source details embedded in prose are exactly what summarisation strips out; mappings should stay as data.",
          es: "Los detalles de la fuente incrustados en prosa son justo lo que el resumen elimina; los mapeos deben seguir siendo datos."
        }
      },
      {
        en: "Require the synthesis agent to preserve and merge the mappings, so every claim in its output is traceable to a source.",
        es: "Exigir al agente de síntesis que conserve y fusione los mapeos, para que cada afirmación de su salida sea rastreable hasta una fuente.",
        correct: true,
        why: {
          en: "Synthesis is where attribution usually dies because it compresses and paraphrases; its prompt must explicitly require preserving the mappings, with inline citations or a references section.",
          es: "La síntesis es donde suele morir la atribución porque comprime y parafrasea; su prompt debe exigir de forma explícita conservar los mapeos, con citas en línea o una sección de referencias."
        }
      },
      {
        en: "Have the synthesis agent rate each statement's credibility on a 1 to 10 scale and add the rating to the report.",
        es: "Hacer que el agente de síntesis califique la credibilidad de cada frase en una escala de 1 a 10 y añada la calificación al reporte.",
        correct: false,
        why: {
          en: "A self-assigned rating does not tell the reader where a claim came from, so it still cannot be verified.",
          es: "Una calificación autoasignada no le dice al lector de dónde viene una afirmación, así que sigue sin poder verificarse."
        }
      }
    ],
    takeaway: {
      en: "Attribution dies in synthesis unless the synthesis agent is required to preserve and merge the claim-source mappings.",
      es: "La atribución muere en la síntesis salvo que se exija al agente de síntesis conservar y fusionar los mapeos afirmación-fuente."
    },
    ref: "5-context-management/5-6-information-provenance.html#sintesis"
  },
  {
    id: "5.6-03",
    domain: 5,
    lesson: "5.6",
    scenario: "research",
    objective: "Requiring subagents to output structured claim-source mappings (source URLs, document names, relevant excerpts) that downstream agents preserve through synthesis",
    concept: "claim-source-mapping-schema",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "You are defining the output format for the document analysis subagent. Today it returns prose such as 'according to a recent industry report, adoption doubled', and downstream agents cannot tell which document, passage or year a claim came from. Which output design best supports provenance through the pipeline?",
      es: "Estás definiendo el formato de salida del subagent de análisis de documentos. Hoy devuelve prosa como 'según un informe reciente de la industria, la adopción se duplicó', y los agentes downstream no pueden saber de qué documento, pasaje o año viene una afirmación. ¿Qué diseño de salida apoya mejor la procedencia a lo largo del pipeline?"
    },
    options: [
      {
        en: "A prose summary of the findings followed by a bibliography that lists the URLs of all the documents consulted.",
        es: "Un resumen en prosa de los hallazgos seguido de una bibliografía con las URL de todos los documentos consultados.",
        correct: false,
        why: {
          en: "A list of URLs does not link any individual claim to the source that supports it.",
          es: "Una lista de URL no enlaza cada afirmación con la fuente que la respalda."
        }
      },
      {
        en: "One structured record per claim with the source URL, document name, relevant excerpt and publication date.",
        es: "Un registro estructurado por afirmación con la URL de la fuente, el nombre del documento, el extracto relevante y la fecha de publicación.",
        correct: true,
        why: {
          en: "A claim-source mapping with these fields lets every downstream agent preserve the link, verify the excerpt and interpret the claim in time.",
          es: "Un mapeo afirmación-fuente con estos campos permite a cada agente downstream conservar el enlace, verificar el extracto e interpretar la afirmación en el tiempo."
        }
      },
      {
        en: "One structured record per claim with only the source URL, keeping the output compact for downstream agents.",
        es: "Un registro estructurado por afirmación solo con la URL de la fuente, para que la salida sea compacta para los agentes downstream.",
        correct: false,
        why: {
          en: "Without the excerpt and the date, nobody can check which passage supports the claim or when the data is from.",
          es: "Sin el extracto ni la fecha, nadie puede comprobar qué pasaje respalda la afirmación ni de cuándo son los datos."
        }
      },
      {
        en: "The full text of every analysed document attached to the summary, so that downstream agents can check any claim.",
        es: "El texto completo de cada documento analizado adjunto al resumen, para que los agentes downstream puedan comprobar cualquier afirmación.",
        correct: false,
        why: {
          en: "It floods downstream context budgets and still leaves claims unmapped to their supporting passages.",
          es: "Satura el presupuesto de contexto downstream y sigue sin enlazar las afirmaciones con los pasajes que las respaldan."
        }
      }
    ],
    takeaway: {
      en: "Subagents output structured claim-source mappings: claim, source URL, document name, relevant excerpt and date.",
      es: "Los subagents entregan mapeos estructurados afirmación-fuente: afirmación, URL, nombre del documento, extracto relevante y fecha."
    },
    ref: "5-context-management/5-6-information-provenance.html#mapeo"
  },
  {
    id: "5.6-04",
    domain: 5,
    lesson: "5.6",
    scenario: "research",
    objective: "Requiring subagents to include publication or data collection dates in structured outputs to enable correct temporal interpretation",
    concept: "temporal-dates",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Two subagents report the share of small firms using cloud accounting in the same market as 34% and 51%. The synthesis agent labels the pair a data-quality conflict and leaves both out of the report. A manual check shows one figure comes from a 2021 survey and the other from a 2024 survey. What change best prevents this in future runs?",
      es: "Dos subagents reportan que el porcentaje de pequeñas empresas que usan contabilidad en la nube en un mismo mercado es del 34 % y del 51 %. El agente de síntesis etiqueta el par como un conflicto de calidad de datos y deja ambos fuera del reporte. Una revisión manual muestra que una cifra viene de una encuesta de 2021 y la otra de una de 2024. ¿Qué cambio evita mejor esto en futuras ejecuciones?"
    },
    options: [
      {
        en: "Instruct the synthesis agent to keep only the most recent figure whenever two values for the same measure differ.",
        es: "Indicarle al agente de síntesis que conserve solo la cifra más reciente cuando dos valores de una misma medida difieran.",
        correct: false,
        why: {
          en: "It arbitrarily selects one value and hides the change over time that the two figures show together.",
          es: "Elige un valor de forma arbitraria y oculta el cambio en el tiempo que las dos cifras muestran juntas."
        }
      },
      {
        en: "Require subagents to include the publication or data collection date in each structured finding they return.",
        es: "Exigir a los subagents que incluyan la fecha de publicación o de recolección de datos en cada hallazgo estructurado que devuelven.",
        correct: true,
        why: {
          en: "With dates, synthesis can read 34% in 2021 and 51% in 2024 as a change over time and report both with their dates, instead of discarding them as a contradiction.",
          es: "Con fechas, la síntesis puede leer el 34 % de 2021 y el 51 % de 2024 como un cambio en el tiempo e informar ambos con su fecha, en lugar de descartarlos como una contradicción."
        }
      },
      {
        en: "Have the synthesis agent average any two differing values for the same measure and report the midpoint figure.",
        es: "Hacer que el agente de síntesis promedie dos valores distintos de una misma medida e informe la cifra intermedia.",
        correct: false,
        why: {
          en: "A midpoint matches neither survey and destroys the temporal context that explains the difference.",
          es: "Un punto medio no coincide con ninguna encuesta y destruye el contexto temporal que explica la diferencia."
        }
      },
      {
        en: "Exclude any statistic older than two years from the research, so that figures from different periods never meet.",
        es: "Excluir de la investigación toda estadística de más de dos años, para que nunca se crucen cifras de periodos distintos.",
        correct: false,
        why: {
          en: "It discards valid historical data and the trend, and still gives synthesis no dates to reason with.",
          es: "Descarta datos históricos válidos y la tendencia, y sigue sin darle a la síntesis fechas con las que razonar."
        }
      }
    ],
    takeaway: {
      en: "Require publication or collection dates in structured outputs so that temporal differences are not misread as contradictions.",
      es: "Exige fechas de publicación o de recolección en las salidas estructuradas para que las diferencias temporales no se lean como contradicciones."
    },
    ref: "5-context-management/5-6-information-provenance.html#temporal"
  },
  {
    id: "5.6-05",
    domain: 5,
    lesson: "5.6",
    scenario: "research",
    objective: "Completing document analysis with conflicting values included and explicitly annotated, letting the coordinator decide how to reconcile before passing to synthesis",
    concept: "analysis-conflicts-intact",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "While analysing filings for a company, the document analysis subagent finds annual revenue of $4.2M in the audited annual report and $3.8M in a preliminary, unaudited filing. It currently keeps the audited figure and passes only that value on to synthesis. How should the subagent complete its analysis?",
      es: "Al analizar documentos de una empresa, el subagent de análisis encuentra ingresos anuales de $4.2M en el informe anual auditado y de $3.8M en una presentación preliminar no auditada. Hoy conserva la cifra auditada y pasa solo ese valor a la síntesis. ¿Cómo debe completar el subagent su análisis?"
    },
    options: [
      {
        en: "Keep passing only the audited figure, since audited statements are the more authoritative of the two available sources.",
        es: "Seguir pasando solo la cifra auditada, ya que los estados auditados son la más autorizada de las dos fuentes disponibles.",
        correct: false,
        why: {
          en: "Selecting the 'most authoritative' value inside the analysis step discards information; reconciling is the coordinator's decision, made with both values in view.",
          es: "Elegir el valor 'más autorizado' dentro del paso de análisis descarta información; reconciliar es decisión del coordinador, con ambos valores a la vista."
        }
      },
      {
        en: "Include both values, each annotated with its source and context, and let the coordinator decide how to reconcile them.",
        es: "Incluir ambos valores, cada uno anotado con su fuente y su contexto, y dejar que el coordinador decida cómo reconciliarlos.",
        correct: true,
        why: {
          en: "The analysis finishes with the conflict explicitly annotated (audited vs preliminary); the coordinator then decides to present both, investigate further or escalate.",
          es: "El análisis termina con el conflicto anotado de forma explícita (auditado frente a preliminar); después el coordinador decide si presenta ambos, investiga más o escala."
        }
      },
      {
        en: "Stop the analysis and return an error until a human analyst confirms which of the two revenue figures is correct.",
        es: "Detener el análisis y devolver un error hasta que un analista humano confirme cuál de las dos cifras de ingresos es la correcta.",
        correct: false,
        why: {
          en: "It blocks the pipeline over a conflict that can simply be reported; escalating is one option the coordinator can choose later.",
          es: "Bloquea el pipeline por un conflicto que basta con reportar; escalar es una opción que el coordinador puede elegir después."
        }
      },
      {
        en: "Pass both values on to the synthesis agent without annotation, and let synthesis choose whichever fits the report.",
        es: "Pasar ambos valores al agente de síntesis sin anotación y dejar que la síntesis elija el que mejor encaje en el reporte.",
        correct: false,
        why: {
          en: "Without annotation the context (audited vs preliminary, fiscal vs calendar year) is lost, and reconciliation should happen at the coordinator before synthesis.",
          es: "Sin anotación se pierde el contexto (auditado frente a preliminar, año fiscal frente a natural), y la reconciliación debe ocurrir en el coordinador antes de la síntesis."
        }
      }
    ],
    takeaway: {
      en: "The analysis subagent completes its work with conflicts included and annotated; the coordinator decides how to reconcile.",
      es: "El subagent de análisis completa su trabajo con los conflictos incluidos y anotados; el coordinador decide cómo reconciliarlos."
    },
    ref: "5-context-management/5-6-information-provenance.html#analisis"
  },
  {
    id: "5.6-06",
    domain: 5,
    lesson: "5.6",
    scenario: "research",
    objective: "Structuring reports with explicit sections distinguishing well-established findings from contested ones, preserving original source characterizations and methodological context",
    concept: "established-vs-contested",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Readers of your investment reports cannot tell a figure confirmed by three independent sources from one that rests on a single vendor's estimate; the synthesis agent states both with the same confidence. Which change to the report structure best addresses this?",
      es: "Los lectores de tus reportes de inversión no pueden distinguir una cifra confirmada por tres fuentes independientes de otra que se basa en la estimación de un solo proveedor; el agente de síntesis expresa ambas con la misma seguridad. ¿Qué cambio en la estructura del reporte resuelve mejor esto?"
    },
    options: [
      {
        en: "Use separate sections for well-established and contested findings, keeping each source's characterisation and method.",
        es: "Usar secciones separadas para los hallazgos bien establecidos y los discutidos, conservando la caracterización y el método de cada fuente.",
        correct: true,
        why: {
          en: "Readers see which findings are corroborated and which are contested, and the vendor's own wording ('estimate') and methodology are preserved.",
          es: "Los lectores ven qué hallazgos están corroborados y cuáles son discutidos, y se conservan la propia redacción del proveedor ('estimación') y su metodología."
        }
      },
      {
        en: "Have the synthesis agent attach a 1 to 10 confidence rating that it assigns to each finding as it writes the report.",
        es: "Hacer que el agente de síntesis añada a cada hallazgo una calificación de confianza de 1 a 10 que asigna mientras escribe el reporte.",
        correct: false,
        why: {
          en: "A self-assigned number replaces the sources' own characterisation and methodological context with the agent's guess.",
          es: "Un número autoasignado reemplaza la caracterización propia de las fuentes y su contexto metodológico por una suposición del agente."
        }
      },
      {
        en: "Remove every finding that is supported by only one source, so that the report contains only corroborated figures.",
        es: "Quitar todo hallazgo respaldado por una sola fuente, para que el reporte contenga solo cifras corroboradas.",
        correct: false,
        why: {
          en: "Contested or single-source findings are still information; removing them hides them from the reader instead of labelling them.",
          es: "Los hallazgos discutidos o de una sola fuente siguen siendo información; quitarlos se los oculta al lector en lugar de etiquetarlos."
        }
      },
      {
        en: "Rewrite all findings in a uniform neutral tone, so that no single source's wording can bias the reader's judgment.",
        es: "Reescribir todos los hallazgos en un tono neutro y uniforme, para que la redacción de ninguna fuente sesgue el juicio del lector.",
        correct: false,
        why: {
          en: "It erases the original source characterisations, which is exactly the signal readers are missing.",
          es: "Borra las caracterizaciones originales de las fuentes, que es justo la señal que les falta a los lectores."
        }
      }
    ],
    takeaway: {
      en: "Reports separate well-established from contested findings and keep the sources' own characterisations and methodology.",
      es: "Los reportes separan los hallazgos bien establecidos de los discutidos y conservan la caracterización y la metodología de las fuentes."
    },
    ref: "5-context-management/5-6-information-provenance.html#sintesis"
  },
  {
    id: "5.6-07",
    domain: 5,
    lesson: "5.6",
    scenario: "research",
    objective: "Rendering different content types appropriately in synthesis outputs—financial data as tables, news as prose, technical findings as structured lists—rather than converting everything to a uniform format",
    concept: "content-appropriate-rendering",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your final research report combines quarterly investment figures from three sources, news coverage of recent regulatory events, and technical findings about grid storage architectures. The report agent currently writes everything as continuous prose paragraphs. Which changes would make the report most appropriate for its content?",
      es: "Tu reporte final de investigación combina cifras trimestrales de inversión de tres fuentes, cobertura de noticias sobre eventos regulatorios recientes y hallazgos técnicos sobre arquitecturas de almacenamiento en la red eléctrica. Hoy el agente de reportes lo escribe todo como párrafos de prosa continuos. ¿Qué cambios harían el reporte más adecuado a su contenido?"
    },
    options: [
      {
        en: "Present the quarterly investment figures as a table, keeping a citation for each source.",
        es: "Presentar las cifras trimestrales de inversión como una tabla, conservando una cita para cada fuente.",
        correct: true,
        why: {
          en: "Financial data reads best as a table, where values and trends are easy to compare; the format changes, the attribution does not.",
          es: "Los datos financieros se leen mejor en tabla, donde es fácil comparar valores y tendencias; cambia el formato, no la atribución."
        }
      },
      {
        en: "Present the technical architecture findings as a structured list with a clear hierarchy.",
        es: "Presentar los hallazgos técnicos de arquitectura como una lista estructurada con una jerarquía clara.",
        correct: true,
        why: {
          en: "Technical findings such as architecture patterns are clearest as structured lists.",
          es: "Los hallazgos técnicos, como los patrones de arquitectura, son más claros como listas estructuradas."
        }
      },
      {
        en: "Convert the regulatory news into a table as well, so that every section shares one format.",
        es: "Convertir también las noticias regulatorias en una tabla, para que todas las secciones compartan un formato.",
        correct: false,
        why: {
          en: "News, with its narrative and cause and effect, reads naturally as prose; a uniform format hurts readability.",
          es: "Las noticias, con su narrativa y sus causas y efectos, se leen de forma natural en prosa; un formato uniforme empeora la legibilidad."
        }
      },
      {
        en: "Rewrite the whole report as bullet points, since bullets are faster to skim than prose.",
        es: "Reescribir todo el reporte en viñetas, porque las viñetas se leen más rápido que la prosa.",
        correct: false,
        why: {
          en: "It is still one uniform format for every content type, just a different one.",
          es: "Sigue siendo un único formato para todos los tipos de contenido, solo que otro."
        }
      },
      {
        en: "Drop the citations from the tables to keep them clean, since sources are listed at the end.",
        es: "Quitar las citas de las tablas para que queden limpias, ya que las fuentes se listan al final.",
        correct: false,
        why: {
          en: "Each formatted section must keep its links to the claim-source mappings; a list at the end does not say which value came from which source.",
          es: "Cada sección formateada debe conservar sus enlaces a los mapeos afirmación-fuente; una lista al final no dice qué valor vino de qué fuente."
        }
      }
    ],
    takeaway: {
      en: "Render by content type: financial data as tables, news as prose, technical findings as structured lists, with attribution kept in all.",
      es: "Formato según el contenido: datos financieros en tablas, noticias en prosa, hallazgos técnicos en listas, con la atribución en todos."
    },
    ref: "5-context-management/5-6-information-provenance.html#formato"
  }
);

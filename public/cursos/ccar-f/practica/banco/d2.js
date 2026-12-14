// Banco CCAR-F · Dominio 2 · Tool Design & MCP Integration
window.CCARF_BANK = window.CCARF_BANK || [];

// ===== Lección 2.1 · Tool Interface Design =====
window.CCARF_BANK.push(
  {
    id: "2.1-01",
    domain: 2,
    lesson: "2.1",
    scenario: "support",
    objective: "Tool descriptions as the primary mechanism LLMs use for tool selection; minimal descriptions lead to unreliable selection among similar tools",
    concept: "expand-minimal-descriptions",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "Production logs show the agent frequently calls get_customer when users ask about orders (e.g., \"check my order #12345\"), instead of calling lookup_order. Both tools have minimal descriptions (\"Retrieves customer information\" / \"Retrieves order details\") and accept similar identifier formats. What's the most effective first step to improve tool selection reliability?",
      es: "Los logs de producción muestran que el agente llama con frecuencia a get_customer cuando los usuarios preguntan por pedidos (por ejemplo, \"check my order #12345\"), en lugar de llamar a lookup_order. Ambas tools tienen descripciones mínimas (\"Retrieves customer information\" / \"Retrieves order details\") y aceptan formatos de identificador parecidos. ¿Cuál es el primer paso más eficaz para mejorar la fiabilidad de la selección de tools?"
    },
    options: [
      {
        en: "Add few-shot examples to the system prompt demonstrating correct tool selection patterns, with 5-8 examples showing order-related queries routing to lookup_order.",
        es: "Agregar al system prompt ejemplos few-shot que muestren patrones correctos de selección de tools, con 5 a 8 ejemplos de consultas sobre pedidos que se enrutan a lookup_order.",
        correct: false,
        why: {
          en: "Few-shot examples add token overhead without fixing the underlying issue.",
          es: "Los ejemplos few-shot agregan coste de tokens sin corregir el problema de fondo."
        }
      },
      {
        en: "Expand each tool's description to include input formats it handles, example queries, edge cases, and boundaries explaining when to use it versus similar tools.",
        es: "Ampliar la descripción de cada tool para incluir los formatos de entrada que maneja, consultas de ejemplo, casos límite y fronteras que expliquen cuándo usarla frente a tools parecidas.",
        correct: true,
        why: {
          en: "Tool descriptions are the primary mechanism LLMs use for tool selection. When descriptions are minimal, models lack the context to differentiate between similar tools. Expanding them directly addresses this root cause with a low-effort, high-leverage fix.",
          es: "Las descripciones de las tools son el mecanismo principal que usan los LLM para seleccionar tools. Cuando son mínimas, el modelo no tiene contexto para distinguir tools parecidas. Ampliarlas ataca directamente esa causa raíz con un arreglo de poco esfuerzo y gran efecto."
        }
      },
      {
        en: "Implement a routing layer that parses user input before each turn and pre-selects the appropriate tool based on detected keywords and identifier patterns.",
        es: "Implementar una capa de enrutamiento que analice la entrada del usuario antes de cada turno y preseleccione la tool adecuada según las palabras clave y los patrones de identificador detectados.",
        correct: false,
        why: {
          en: "A routing layer is over-engineered and bypasses the LLM's natural language understanding.",
          es: "Una capa de enrutamiento es sobreingeniería y se salta la comprensión del lenguaje natural del LLM."
        }
      },
      {
        en: "Consolidate both tools into a single lookup_entity tool that accepts any identifier and internally determines which backend to query.",
        es: "Consolidar ambas tools en una sola tool lookup_entity que acepte cualquier identificador y determine internamente a qué backend consultar.",
        correct: false,
        why: {
          en: "Consolidating tools is a valid architectural choice, but it requires more effort than a \"first step\" warrants when the immediate problem is inadequate descriptions.",
          es: "Consolidar tools es una decisión de arquitectura válida, pero exige más esfuerzo del que justifica un \"primer paso\" cuando el problema inmediato son descripciones insuficientes."
        }
      }
    ],
    takeaway: {
      en: "When minimal descriptions cause misrouting, expand the descriptions first: it fixes the root cause with the least effort.",
      es: "Si unas descripciones mínimas causan misrouting, primero se amplían las descripciones: atacan la causa raíz con el menor esfuerzo."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#examen"
  },
  {
    id: "2.1-02",
    domain: 2,
    lesson: "2.1",
    scenario: "research",
    objective: "Renaming tools and updating descriptions to eliminate functional overlap (e.g., renaming analyze_content to extract_web_results with a web-specific description)",
    concept: "tool-renaming",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "In your research system, the document analysis subagent has two tools: analyze_content ('Analyzes content and returns key points') and analyze_document ('Analyzes a document and returns key points'). analyze_content was built to parse web search result pages; analyze_document parses PDFs and reports. Logs show uploaded PDFs are sent to analyze_content in about 30% of calls. Both implementations work correctly and must be kept. What is the most effective fix?",
      es: "En tu sistema de investigación, el subagent de análisis de documentos tiene dos tools: analyze_content ('Analyzes content and returns key points') y analyze_document ('Analyzes a document and returns key points'). analyze_content se construyó para procesar páginas de resultados de búsqueda web; analyze_document procesa PDFs e informes. Los logs muestran que cerca del 30% de las llamadas envían PDFs subidos a analyze_content. Ambas implementaciones funcionan bien y hay que conservarlas. ¿Cuál es el arreglo más eficaz?"
    },
    options: [
      {
        en: "Rename analyze_content to extract_web_results and rewrite its description as web-specific, stating that PDFs and reports belong to analyze_document.",
        es: "Renombrar analyze_content como extract_web_results y reescribir su descripción como específica de la web, indicando que los PDFs y los informes corresponden a analyze_document.",
        correct: true,
        why: {
          en: "The two tools overlap at the interface: near-identical names and descriptions. Renaming one and giving it a web-specific description removes the overlap without touching either implementation.",
          es: "Las dos tools se solapan en la interfaz: nombres y descripciones casi idénticos. Renombrar una y darle una descripción específica de la web elimina el solapamiento sin tocar ninguna implementación."
        }
      },
      {
        en: "Add a system prompt rule stating that any request mentioning a document must go to analyze_document, whether the source is a web page or an uploaded file.",
        es: "Agregar al system prompt una regla que diga que toda petición que mencione un documento debe ir a analyze_document, sea la fuente una página web o un archivo subido.",
        correct: false,
        why: {
          en: "A keyword rule in the system prompt creates a new unintended association: web pages the user calls 'documents' would now be misrouted. The overlap lives in the tool interface, so fix it there.",
          es: "Una regla por palabra clave en el system prompt crea una asociación no deseada nueva: las páginas web que el usuario llame 'documentos' acabarían mal enrutadas. El solapamiento está en la interfaz de las tools, y ahí se corrige."
        }
      },
      {
        en: "Add five few-shot examples to the subagent's prompt showing uploaded PDFs and reports being routed to analyze_document instead of analyze_content.",
        es: "Agregar al prompt del subagent cinco ejemplos few-shot que muestren PDFs e informes subidos enrutados a analyze_document en lugar de a analyze_content.",
        correct: false,
        why: {
          en: "Few-shot examples add tokens to every request and treat the symptom; the near-identical names and descriptions that cause the confusion stay in place.",
          es: "Los ejemplos few-shot agregan tokens a cada request y atacan el síntoma; los nombres y descripciones casi idénticos que causan la confusión siguen ahí."
        }
      },
      {
        en: "Switch the subagent to a larger model that is better at distinguishing between tools whose names and descriptions are nearly identical.",
        es: "Cambiar el subagent a un modelo más grande que distinga mejor entre tools cuyos nombres y descripciones son casi idénticos.",
        correct: false,
        why: {
          en: "A larger model still reads the same near-identical descriptions; nothing in them says which tool fits a PDF. This is over-engineering for an interface problem.",
          es: "Un modelo más grande sigue leyendo las mismas descripciones casi idénticas; nada en ellas dice qué tool corresponde a un PDF. Es sobreingeniería para un problema de interfaz."
        }
      }
    ],
    takeaway: {
      en: "When two tools overlap at the interface, rename them and rewrite their descriptions so each one states its own job.",
      es: "Cuando dos tools se solapan en la interfaz, renómbralas y reescribe sus descripciones para que cada una diga su propio trabajo."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#renombrar"
  },
  {
    id: "2.1-03",
    domain: 2,
    lesson: "2.1",
    scenario: "research",
    objective: "Splitting generic tools into purpose-specific tools with defined input/output contracts (e.g., splitting a generic analyze_document into extract_data_points, summarize_content, and verify_claim_against_source)",
    concept: "tool-splitting",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "The document analysis subagent uses a single analyze_document tool described as 'Analyzes a document as needed.' The coordinator uses it to pull figures for tables, to produce summaries, and to check whether a source supports a claim. Outputs vary unpredictably: the synthesis agent often receives a prose summary when it needed structured data points. Which redesign best addresses the problem?",
      es: "El subagent de análisis de documentos usa una sola tool analyze_document descrita como 'Analyzes a document as needed.' El coordinator la usa para sacar cifras para tablas, para producir resúmenes y para comprobar si una fuente respalda una afirmación. Las salidas varían sin patrón: el agente de síntesis recibe a menudo un resumen en prosa cuando necesitaba datos estructurados. ¿Qué rediseño resuelve mejor el problema?"
    },
    options: [
      {
        en: "Split it into extract_data_points, summarize_content and verify_claim_against_source, each with a defined input and output contract.",
        es: "Dividirla en extract_data_points, summarize_content y verify_claim_against_source, cada una con un contrato de entrada y salida definido.",
        correct: true,
        why: {
          en: "A generic tool whose description fits many jobs creates ambiguity. Purpose-specific tools with defined contracts make each request map to one tool with a predictable output shape.",
          es: "Una tool genérica cuya descripción encaja con muchos trabajos crea ambigüedad. Las tools de propósito específico con contratos definidos hacen que cada petición corresponda a una tool con una salida predecible."
        }
      },
      {
        en: "Keep the single tool but expand its description to list all three uses, with an example of the output the coordinator should expect for each.",
        es: "Mantener la tool única pero ampliar su descripción para listar los tres usos, con un ejemplo de la salida que debe esperar el coordinator en cada uno.",
        correct: false,
        why: {
          en: "A longer description of a generic tool still matches every request; it does not give each job its own contract, so the output shape stays unpredictable.",
          es: "Una descripción más larga de una tool genérica sigue encajando con todas las peticiones; no le da a cada trabajo su propio contrato, así que la forma de la salida sigue siendo impredecible."
        }
      },
      {
        en: "Add a free-text instructions parameter to analyze_document so the coordinator can describe, on every call, which kind of output it wants back.",
        es: "Agregar a analyze_document un parámetro de instrucciones en texto libre para que el coordinator describa, en cada llamada, qué tipo de salida quiere.",
        correct: false,
        why: {
          en: "A free-text parameter keeps the tool generic and moves the ambiguity into every call; the output is still not defined by a contract.",
          es: "Un parámetro de texto libre mantiene la tool genérica y traslada la ambigüedad a cada llamada; la salida sigue sin estar definida por un contrato."
        }
      },
      {
        en: "Have the synthesis agent check each response, detect when it got a summary instead of data points, and ask the coordinator to re-run the tool.",
        es: "Hacer que el agente de síntesis revise cada respuesta, detecte cuándo recibió un resumen en vez de datos y pida al coordinator volver a ejecutar la tool.",
        correct: false,
        why: {
          en: "This handles the symptom downstream and adds round trips; the ambiguity comes from the generic tool itself.",
          es: "Esto trata el síntoma más adelante y agrega round trips; la ambigüedad viene de la propia tool genérica."
        }
      }
    ],
    takeaway: {
      en: "Split a generic tool that fits many jobs into purpose-specific tools with defined input and output contracts.",
      es: "Una tool genérica que encaja con muchos trabajos se divide en tools de propósito específico con contratos de entrada y salida definidos."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#division"
  },
  {
    id: "2.1-04",
    domain: 2,
    lesson: "2.1",
    scenario: "support",
    objective: "The impact of system prompt wording on tool selection: keyword-sensitive instructions can create unintended tool associations",
    concept: "system-prompt-keyword-conflict",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "You rewrote get_customer and lookup_order with production-grade descriptions (accepted identifiers, returned data, example queries and 'Do NOT use for…' boundaries). Misrouting dropped, but questions like 'What is the status of order #12345?' still go to get_customer about 15% of the time. The agent has four tools. The system prompt opens with 'Always check customer details before proceeding with any request.' What is the most likely root cause?",
      es: "Reescribiste get_customer y lookup_order con descripciones de nivel producción (identificadores aceptados, datos que devuelven, consultas de ejemplo y fronteras 'Do NOT use for…'). El misrouting bajó, pero preguntas como 'What is the status of order #12345?' siguen yendo a get_customer cerca del 15% de las veces. El agente tiene cuatro tools. El system prompt empieza con 'Always check customer details before proceeding with any request.' ¿Cuál es la causa raíz más probable?"
    },
    options: [
      {
        en: "The system prompt's keyword-sensitive instruction ties every request to get_customer, overriding the improved descriptions.",
        es: "La instrucción del system prompt sensible a palabras clave liga cada petición a get_customer y se impone a las descripciones mejoradas.",
        correct: true,
        why: {
          en: "'Always check customer details' links the word 'customer' to get_customer for every request. Keyword-sensitive instructions can silently override well-written descriptions, which matches the residual pattern.",
          es: "'Always check customer details' vincula la palabra 'customer' con get_customer en cada petición. Las instrucciones sensibles a palabras clave pueden imponerse en silencio a descripciones bien escritas, y eso encaja con el patrón que queda."
        }
      },
      {
        en: "The descriptions are still too short; each needs several more example queries before the model can reliably separate the two tools.",
        es: "Las descripciones siguen siendo demasiado cortas; cada una necesita varias consultas de ejemplo más para que el modelo distinga las dos tools con fiabilidad.",
        correct: false,
        why: {
          en: "The descriptions already contain the five elements and misrouting dropped after the rewrite; the remaining errors follow the system prompt's wording, not missing detail.",
          es: "Las descripciones ya tienen los cinco elementos y el misrouting bajó tras reescribirlas; los errores que quedan siguen la redacción del system prompt, no una falta de detalle."
        }
      },
      {
        en: "Four tools is too many for reliable selection, so get_customer and lookup_order should be moved to separate subagents.",
        es: "Cuatro tools son demasiadas para una selección fiable, así que get_customer y lookup_order deberían ir en subagents distintos.",
        correct: false,
        why: {
          en: "Four tools is a manageable toolkit; tool count degrades selection at sizes like 18, not 4. Splitting agents would not remove the instruction that pushes requests to get_customer.",
          es: "Cuatro tools es un toolkit manejable; el número de tools degrada la selección en tamaños como 18, no 4. Separar agentes no quitaría la instrucción que empuja las peticiones hacia get_customer."
        }
      },
      {
        en: "The model needs few-shot examples of order queries routed to lookup_order, because descriptions alone cannot fix tool selection.",
        es: "El modelo necesita ejemplos few-shot de consultas de pedidos enrutadas a lookup_order, porque las descripciones solas no pueden arreglar la selección de tools.",
        correct: false,
        why: {
          en: "Descriptions are the primary selection mechanism and they did work; few-shot examples add tokens and leave the conflicting instruction in place.",
          es: "Las descripciones son el mecanismo principal de selección y sí funcionaron; los ejemplos few-shot agregan tokens y dejan en su sitio la instrucción en conflicto."
        }
      }
    ],
    takeaway: {
      en: "After updating descriptions, review the system prompt: a keyword-sensitive instruction can silently override well-written descriptions.",
      es: "Después de actualizar las descripciones, revisa el system prompt: una instrucción sensible a palabras clave puede imponerse en silencio a descripciones bien escritas."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#system-prompt"
  },
  {
    id: "2.1-05",
    domain: 2,
    lesson: "2.1",
    scenario: "support",
    objective: "Writing tool descriptions that clearly differentiate each tool's purpose, expected inputs, outputs, and when to use it versus similar alternatives",
    concept: "description-elements",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "You are rewriting the one-line description of lookup_order ('Retrieves order details'), which the agent keeps confusing with get_customer ('Retrieves customer information'). Both tools accept string identifiers. Which additions to the lookup_order description would most improve selection between the two tools?",
      es: "Estás reescribiendo la descripción de una línea de lookup_order ('Retrieves order details'), que el agente confunde una y otra vez con get_customer ('Retrieves customer information'). Ambas tools aceptan identificadores de tipo string. ¿Qué agregados a la descripción de lookup_order mejorarían más la selección entre las dos tools?"
    },
    options: [
      {
        en: "The identifiers it accepts (an order number in the format #NNNNN or a tracking ID) and the data it returns (status, items, shipping, refund eligibility).",
        es: "Los identificadores que acepta (un número de pedido con formato #NNNNN o un tracking ID) y los datos que devuelve (estado, artículos, envío, si se puede reembolsar).",
        correct: true,
        why: {
          en: "Accepted input formats and returned data are exactly what separates an order lookup from a customer lookup when both take strings.",
          es: "Los formatos de entrada aceptados y los datos devueltos son justo lo que separa una consulta de pedido de una de cliente cuando ambas reciben strings."
        }
      },
      {
        en: "An explicit boundary: do not use it to verify who the customer is; use get_customer for identity checks.",
        es: "Una frontera explícita: no usarla para verificar quién es el cliente; para eso usar get_customer.",
        correct: true,
        why: {
          en: "An explicit boundary that names the similar tool tells the model when not to use this one, which resolves the overlap directly.",
          es: "Una frontera explícita que nombra la tool parecida le dice al modelo cuándo no usar esta, y eso resuelve el solapamiento directamente."
        }
      },
      {
        en: "A note that it is the fastest tool in the toolkit, so the agent should try it first whenever a request is ambiguous.",
        es: "Una nota de que es la tool más rápida del toolkit, así que el agente debería probarla primero cuando una petición sea ambigua.",
        correct: false,
        why: {
          en: "This biases selection toward lookup_order instead of differentiating the tools; ambiguous identity requests would now be misrouted the other way.",
          es: "Esto inclina la selección hacia lookup_order en lugar de diferenciar las tools; las peticiones ambiguas sobre identidad se enrutarían mal en sentido contrario."
        }
      },
      {
        en: "The name of the database table it reads and the SQL query it runs, so the model understands its implementation.",
        es: "El nombre de la tabla de la base de datos que lee y la consulta SQL que ejecuta, para que el modelo entienda su implementación.",
        correct: false,
        why: {
          en: "Implementation details do not tell the model when to use the tool; selection depends on purpose, inputs, outputs and boundaries.",
          es: "Los detalles de implementación no le dicen al modelo cuándo usar la tool; la selección depende del propósito, las entradas, las salidas y las fronteras."
        }
      },
      {
        en: "The rate limit of the order service and the retry policy the backend applies when a request times out.",
        es: "El límite de frecuencia del servicio de pedidos y la política de reintentos que aplica el backend cuando una request agota el tiempo.",
        correct: false,
        why: {
          en: "Operational limits belong in error handling and structured error responses, not in the information the model uses to choose between tools.",
          es: "Los límites operativos van en el manejo de errores y en las respuestas de error estructuradas, no en la información que usa el modelo para elegir entre tools."
        }
      }
    ],
    takeaway: {
      en: "A good description states purpose, accepted inputs, outputs, examples, edge cases and when to use a similar tool instead.",
      es: "Una buena descripción dice el propósito, las entradas aceptadas, lo que devuelve, ejemplos, casos límite y cuándo usar otra tool parecida."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#buena-descripcion"
  },
  {
    id: "2.1-06",
    domain: 2,
    lesson: "2.1",
    scenario: "devprod",
    objective: "How ambiguous or overlapping tool descriptions cause misrouting (e.g., analyze_content vs analyze_document with near-identical descriptions)",
    concept: "overlapping-descriptions",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your developer productivity agent connects to an internal observability MCP server with two tools: query_logs ('Queries logs for a service') and search_traces ('Searches traces for a service'). When engineers ask 'Why did checkout fail at 14:02?', the agent alternates between them and often picks the one that cannot answer. A teammate proposes adding strict JSON types to both input schemas. Which change would most improve tool selection?",
      es: "Tu agente de productividad se conecta a un servidor MCP interno de observabilidad con dos tools: query_logs ('Queries logs for a service') y search_traces ('Searches traces for a service'). Cuando los ingenieros preguntan 'Why did checkout fail at 14:02?', el agente alterna entre ellas y a menudo elige la que no puede responder. Un compañero propone agregar tipos JSON estrictos a los dos input schemas. ¿Qué cambio mejoraría más la selección de tools?"
    },
    options: [
      {
        en: "Rewrite both descriptions to state what data each one searches, the inputs it expects, what it returns, and which questions belong to the other tool.",
        es: "Reescribir ambas descripciones para indicar qué datos busca cada una, qué entradas espera, qué devuelve y qué preguntas le corresponden a la otra tool.",
        correct: true,
        why: {
          en: "The two descriptions are near-identical, so both fit the question. Differentiating data source, inputs, outputs and boundaries gives the model a basis to choose.",
          es: "Las dos descripciones son casi idénticas, así que ambas encajan con la pregunta. Diferenciar la fuente de datos, las entradas, las salidas y las fronteras le da al modelo una base para elegir."
        }
      },
      {
        en: "Add strict JSON types to both input schemas so that every call the model makes is guaranteed to contain valid, well-typed arguments.",
        es: "Agregar tipos JSON estrictos a los dos input schemas para garantizar que cada llamada del modelo lleve argumentos válidos y bien tipados.",
        correct: false,
        why: {
          en: "Strict schemas guarantee valid arguments once a tool is chosen; they do not help the model decide which tool to choose.",
          es: "Los schemas estrictos garantizan argumentos válidos una vez elegida la tool; no ayudan al modelo a decidir qué tool elegir."
        }
      },
      {
        en: "Add a system prompt line telling the agent to prefer query_logs whenever an engineer's question mentions a failure or an error.",
        es: "Agregar al system prompt una línea que le diga al agente que prefiera query_logs siempre que la pregunta mencione una falla o un error.",
        correct: false,
        why: {
          en: "A keyword-triggered rule creates an unintended tool association; trace questions that mention 'error' would now be misrouted.",
          es: "Una regla disparada por palabras clave crea una asociación no deseada con una tool; las preguntas de trazas que mencionen 'error' se enrutarían mal."
        }
      },
      {
        en: "Prefix both tool names with the server's name so that the model can see they come from the same observability system.",
        es: "Poner el nombre del servidor como prefijo en ambas tools para que el modelo vea que vienen del mismo sistema de observabilidad.",
        correct: false,
        why: {
          en: "Showing that both tools come from the same server does nothing to tell them apart; the overlap is in the descriptions.",
          es: "Mostrar que ambas tools vienen del mismo servidor no ayuda a distinguirlas; el solapamiento está en las descripciones."
        }
      }
    ],
    takeaway: {
      en: "Near-identical descriptions cause misrouting; differentiate each tool's data, inputs, outputs and boundaries in its description.",
      es: "Las descripciones casi idénticas causan misrouting; diferencia en la descripción los datos, las entradas, las salidas y las fronteras de cada tool."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#enrutamiento"
  },
  {
    id: "2.1-07",
    domain: 2,
    lesson: "2.1",
    scenario: "research",
    objective: "Reviewing system prompts for keyword-sensitive instructions that might override well-written tool descriptions",
    concept: "system-prompt-review",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "The document analysis subagent's system prompt says: 'Whenever the user mentions a document, analyze it thoroughly.' Its tools were recently given clear descriptions, yet it still calls analyze_document on web pages that users call 'documents', although extract_web_results' description explicitly covers web pages. What is the most effective fix?",
      es: "El system prompt del subagent de análisis de documentos dice: 'Whenever the user mentions a document, analyze it thoroughly.' Hace poco sus tools recibieron descripciones claras, pero sigue llamando a analyze_document con páginas web que los usuarios llaman 'documentos', aunque la descripción de extract_web_results cubre de forma explícita las páginas web. ¿Cuál es el arreglo más eficaz?"
    },
    options: [
      {
        en: "Rewrite the instruction to state when each tool applies (uploaded files vs. web pages) instead of reacting to 'document'.",
        es: "Reescribir la instrucción para que diga cuándo aplica cada tool (archivos subidos frente a páginas web) en lugar de reaccionar a la palabra 'document'.",
        correct: true,
        why: {
          en: "The conflict comes from keyword-sensitive wording in the system prompt, which overrides good descriptions. Rewording it removes the unintended association at its source.",
          es: "El conflicto viene de una redacción sensible a palabras clave en el system prompt, que se impone a buenas descripciones. Reformularla elimina la asociación no deseada en su origen."
        }
      },
      {
        en: "Rename analyze_document to a name that does not contain the word 'document', so the instruction no longer points to it.",
        es: "Renombrar analyze_document con un nombre que no contenga la palabra 'document', para que la instrucción ya no apunte a ella.",
        correct: false,
        why: {
          en: "Renaming dodges one keyword but leaves an instruction that keeps creating associations; the conflict is in the system prompt and should be fixed there.",
          es: "Renombrar esquiva una palabra clave pero deja una instrucción que sigue creando asociaciones; el conflicto está en el system prompt y ahí hay que corregirlo."
        }
      },
      {
        en: "Add 'Do NOT use for web pages' in capital letters to analyze_document's description so that it outweighs the system prompt.",
        es: "Agregar 'Do NOT use for web pages' en mayúsculas a la descripción de analyze_document para que pese más que el system prompt.",
        correct: false,
        why: {
          en: "The descriptions are already clear; keyword-sensitive prompt wording can override them, so making a description louder does not remove the cause.",
          es: "Las descripciones ya son claras; una redacción del prompt sensible a palabras clave puede imponerse a ellas, así que hacer más enfática una descripción no quita la causa."
        }
      },
      {
        en: "Force tool_choice to extract_web_results whenever the user's message contains a URL, and leave the system prompt as it is.",
        es: "Forzar tool_choice a extract_web_results siempre que el mensaje del usuario contenga una URL y dejar el system prompt como está.",
        correct: false,
        why: {
          en: "Forcing a tool per request is a hard-coded router in the wrong layer, and it leaves the conflicting instruction active for every other case.",
          es: "Forzar una tool según la petición es un enrutador fijo en la capa equivocada y deja activa la instrucción en conflicto para todos los demás casos."
        }
      }
    ],
    takeaway: {
      en: "Review system prompts for wording that maps a keyword to a tool; state when each tool applies instead.",
      es: "Revisa el system prompt en busca de frases que asocien una palabra con una tool; di en su lugar cuándo aplica cada tool."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#ej-prompt"
  },
  {
    id: "2.1-08",
    domain: 2,
    lesson: "2.1",
    scenario: "support",
    objective: "The importance of including input formats, example queries, edge cases, and boundary explanations in tool descriptions",
    concept: "description-limitations",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "The support agent has lookup_order and cancel_order. lookup_order's description gives its purpose, the #NNNNN format and example status questions, but says nothing about what it cannot do. When customers write 'Cancel order #48213', the agent often calls lookup_order, reads the status, and tells the customer the order is being handled without cancelling it. What is the most effective first change?",
      es: "El agente de soporte tiene lookup_order y cancel_order. La descripción de lookup_order da su propósito, el formato #NNNNN y preguntas de estado de ejemplo, pero no dice nada de lo que no puede hacer. Cuando un cliente escribe 'Cancel order #48213', el agente a menudo llama a lookup_order, lee el estado y le dice al cliente que el pedido se está gestionando, sin cancelarlo. ¿Cuál es el primer cambio más eficaz?"
    },
    options: [
      {
        en: "Add its limitations to the description: it only reads orders, cannot cancel or change them; cancellations go to cancel_order.",
        es: "Agregar sus limitaciones a la descripción: solo lee pedidos, no puede cancelarlos ni cambiarlos; las cancelaciones van a cancel_order.",
        correct: true,
        why: {
          en: "Edge cases and limitations are one of the description elements: stating what the tool does not do sends the model looking for the tool that does.",
          es: "Los casos límite y las limitaciones son uno de los elementos de la descripción: decir lo que la tool no hace lleva al modelo a buscar la tool que sí lo hace."
        }
      },
      {
        en: "Add more example status questions to lookup_order's description so the model gets a clearer picture of what the tool is meant for.",
        es: "Agregar más preguntas de estado de ejemplo a la descripción de lookup_order para que el modelo tenga una idea más clara de para qué sirve la tool.",
        correct: false,
        why: {
          en: "More status examples repeat what the description already says; the gap is the missing limitation, so cancellation requests still look like a fit.",
          es: "Más ejemplos de estado repiten lo que la descripción ya dice; lo que falta es la limitación, así que las peticiones de cancelación siguen pareciendo encajar."
        }
      },
      {
        en: "Set tool_choice to force cancel_order whenever the customer's message contains the word 'cancel' or a similar keyword.",
        es: "Configurar tool_choice para forzar cancel_order siempre que el mensaje del cliente contenga la palabra 'cancel' o una palabra parecida.",
        correct: false,
        why: {
          en: "A keyword-based forced choice is a brittle router outside the model and misfires on messages like 'Can I cancel later?'; the description should carry the boundary.",
          es: "Forzar la tool por palabra clave es un enrutador frágil fuera del modelo y falla con mensajes como 'Can I cancel later?'; la frontera debe ir en la descripción."
        }
      },
      {
        en: "Merge lookup_order and cancel_order into one manage_order tool so that the model no longer has to choose between the two of them.",
        es: "Fusionar lookup_order y cancel_order en una sola tool manage_order para que el modelo ya no tenga que elegir entre las dos.",
        correct: false,
        why: {
          en: "This reverses good splitting: a generic manage_order fits every order request and makes selection and outputs less predictable, not more.",
          es: "Esto deshace una buena división: una manage_order genérica encaja con cualquier petición sobre pedidos y hace la selección y las salidas menos predecibles, no más."
        }
      }
    ],
    takeaway: {
      en: "Descriptions should state edge cases and limitations, what the tool does not do, so the model looks for the right tool.",
      es: "Las descripciones deben indicar casos límite y limitaciones, lo que la tool no hace, para que el modelo busque la tool correcta."
    },
    ref: "2-tool-design-mcp/2-1-tool-schema-design.html#ej-definicion"
  }
);

// ===== Lección 2.2 · Structured Error Responses =====
window.CCARF_BANK.push(
  {
    id: "2.2-01",
    domain: 2,
    lesson: "2.2",
    scenario: "support",
    objective: "Distinguishing between access failures (needing retry decisions) and valid empty results (representing successful queries with no matches)",
    concept: "access-failure-vs-empty",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A tool returns an empty array after a customer lookup. The agent retries 3 times, then escalates to a human agent. Analysis shows the customer's account simply does not exist. What is the root cause of this wasted effort?",
      es: "Una tool devuelve un array vacío tras buscar a un cliente. El agente reintenta 3 veces y luego escala a un agente humano. El análisis muestra que la cuenta del cliente simplemente no existe. ¿Cuál es la causa raíz de este esfuerzo desperdiciado?"
    },
    options: [
      {
        en: "The retry limit is too low for a lookup service; raising it to 5 attempts with backoff would let the lookup eventually succeed.",
        es: "El límite de reintentos es demasiado bajo para un servicio de búsqueda; subirlo a 5 intentos con backoff permitiría que la búsqueda acabara funcionando.",
        correct: false,
        why: {
          en: "More retries make it worse. The tool worked: it found no matching customer. Retrying a successful query with no matches will never return different results.",
          es: "Más reintentos lo empeoran. La tool funcionó: no encontró ningún cliente que coincidiera. Reintentar una consulta exitosa sin coincidencias nunca dará resultados distintos."
        }
      },
      {
        en: "The tool does not distinguish between access failures and valid empty results, so the agent treats 'no match' as a retryable failure.",
        es: "La tool no distingue entre fallas de acceso y resultados vacíos válidos, así que el agente trata \"sin coincidencias\" como una falla reintentable.",
        correct: true,
        why: {
          en: "The tool queried the data source successfully and found no matches: a valid empty result, not an access failure. The agent's recovery logic cannot tell the two apart, so it retries when it should accept the result.",
          es: "La tool consultó la fuente de datos con éxito y no encontró coincidencias: un resultado vacío válido, no una falla de acceso. La lógica de recuperación del agente no distingue los dos casos, así que reintenta cuando debería aceptar el resultado."
        }
      },
      {
        en: "The escalation threshold is too aggressive; the agent should exhaust more retries and alternative lookups before involving a human.",
        es: "El umbral de escalamiento es demasiado agresivo; el agente debería agotar más reintentos y búsquedas alternativas antes de involucrar a una persona.",
        correct: false,
        why: {
          en: "The escalation threshold is not the problem; the retrying is. A valid empty result needs neither a retry nor an escalation.",
          es: "El problema no es el umbral de escalamiento, sino que el agente reintenta. Un resultado vacío válido no necesita ni reintento ni escalamiento."
        }
      },
      {
        en: "The system prompt lacks a rule telling the agent never to retry customer lookups, whatever the tool returns.",
        es: "Al system prompt le falta una regla que le diga al agente que nunca reintente las búsquedas de clientes, devuelva lo que devuelva la tool.",
        correct: false,
        why: {
          en: "Hard-coding per-tool retry rules in the system prompt is brittle, and it would also block retries of real access failures such as timeouts. The fix is for the tool to report a valid empty result as a success, distinct from an access failure.",
          es: "Fijar en el system prompt reglas de reintento por tool es frágil, y además bloquearía el reintento de fallas de acceso reales, como un timeout. La solución es que la tool informe un resultado vacío válido como éxito, distinto de una falla de acceso."
        }
      }
    ],
    takeaway: {
      en: "A successful query with no matches is a valid result: accept it; don't retry or escalate.",
      es: "Una consulta exitosa sin coincidencias es un resultado válido: se acepta; no se reintenta ni se escala."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#vacio"
  },
  {
    id: "2.2-02",
    domain: 2,
    lesson: "2.2",
    scenario: "support",
    objective: "Why uniform error responses (generic \"Operation failed\") prevent the agent from making appropriate recovery decisions",
    concept: "generic-error-message",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Every failure from process_refund returns the same text: 'Operation failed.' In production the agent keeps retrying refunds that exceed the policy limit until it gives up, yet it escalates to a human when the payment service merely timed out. You want the agent to choose the right recovery for each failure. What is the most effective change?",
      es: "Todas las fallas de process_refund devuelven el mismo texto: 'Operation failed.' En producción el agente reintenta una y otra vez reembolsos que superan el límite de la política hasta rendirse, pero escala a una persona cuando el servicio de pagos solo agotó el tiempo de espera. Quieres que el agente elija la recuperación correcta para cada falla. ¿Cuál es el cambio más eficaz?"
    },
    options: [
      {
        en: "Return structured metadata with each failure: an errorCategory, an isRetryable flag and a description of what to do next.",
        es: "Devolver metadatos estructurados con cada falla: un errorCategory, un indicador isRetryable y una description de qué hacer a continuación.",
        correct: true,
        why: {
          en: "With errorCategory, isRetryable and a description, the agent can tell a transient timeout (retry) from a policy violation (escalate or take another path).",
          es: "Con errorCategory, isRetryable y una description, el agente distingue un timeout transitorio (reintentar) de una violación de la política (escalar o tomar otro camino)."
        }
      },
      {
        en: "Add a system prompt rule telling the agent to retry every failed refund up to three times before escalating to a human agent.",
        es: "Agregar al system prompt una regla que le diga al agente que reintente cada reembolso fallido hasta tres veces antes de escalar a una persona.",
        correct: false,
        why: {
          en: "A blanket retry rule still retries policy violations that can never succeed; the agent needs to know which kind of failure occurred.",
          es: "Una regla general de reintento sigue reintentando violaciones de la política que nunca funcionarán; el agente necesita saber qué tipo de falla ocurrió."
        }
      },
      {
        en: "Include the full exception stack trace in the error text so that the model can work out for itself what went wrong.",
        es: "Incluir en el texto del error la traza completa de la excepción para que el modelo deduzca por sí mismo qué salió mal.",
        correct: false,
        why: {
          en: "A raw stack trace is unstructured and costly in tokens; it does not tell the agent whether a retry can work or what to do instead.",
          es: "Una traza cruda no tiene estructura y cuesta tokens; no le dice al agente si un reintento puede funcionar ni qué hacer en su lugar."
        }
      },
      {
        en: "Replace the message with the bare HTTP status code from the payment service, such as 503 or 422, and nothing else.",
        es: "Reemplazar el mensaje por el código de estado HTTP del servicio de pagos, como 503 o 422, sin nada más.",
        correct: false,
        why: {
          en: "A bare status code is still ambiguous for the agent and carries no recovery guidance or customer-friendly explanation.",
          es: "Un código de estado solo sigue siendo ambiguo para el agente y no trae ninguna guía de recuperación ni explicación para el cliente."
        }
      }
    ],
    takeaway: {
      en: "Generic 'Operation failed' errors block recovery; return errorCategory, isRetryable and a description.",
      es: "Un error genérico como \"Operation failed\" impide recuperarse; devuelve errorCategory, isRetryable y una description."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#categorias"
  },
  {
    id: "2.2-03",
    domain: 2,
    lesson: "2.2",
    scenario: "support",
    objective: "Including retriable: false flags and customer-friendly explanations for business rule violations so the agent can communicate appropriately",
    concept: "business-error-response",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A customer asks for a £750 refund. Policy allows automatic refunds up to £500; anything above needs manager approval. You are designing what process_refund returns in this case so the agent can respond correctly to the customer. Which tool result is the best design?",
      es: "Un cliente pide un reembolso de 750 £. La política permite reembolsos automáticos de hasta 500 £; lo que pase de ahí necesita la aprobación de un gerente. Estás diseñando qué devuelve process_refund en este caso para que el agente responda bien al cliente. ¿Qué resultado de la tool es el mejor diseño?"
    },
    options: [
      {
        en: "isError: true, errorCategory 'business', isRetryable false, and a customer-friendly description: the amount needs manager approval, so escalate.",
        es: "isError: true, errorCategory 'business', isRetryable false y una description apta para el cliente: el monto necesita aprobación de un gerente, así que hay que escalar.",
        correct: true,
        why: {
          en: "A business rule violation fails the same way on every attempt, so it is not retryable; the customer-friendly description lets the agent explain why and take the alternative path.",
          es: "Una violación de una regla de negocio falla igual en cada intento, así que no es reintentable; la description apta para el cliente permite al agente explicar el motivo y tomar el camino alternativo."
        }
      },
      {
        en: "isError: true, errorCategory 'transient' and isRetryable true, so that the agent tries the refund again later, once approval may be in place.",
        es: "isError: true, errorCategory 'transient' e isRetryable true, para que el agente intente el reembolso más tarde, cuando quizá ya haya aprobación.",
        correct: false,
        why: {
          en: "The policy limit applies on every attempt; marking it transient invites retries that can never succeed.",
          es: "El límite de la política se aplica en cada intento; marcarlo como transitorio provoca reintentos que nunca funcionarán."
        }
      },
      {
        en: "isError: false with the text 'Refund pending', so the conversation continues smoothly while a manager reviews the request offline.",
        es: "isError: false con el texto 'Refund pending', para que la conversación siga con fluidez mientras un gerente revisa la solicitud aparte.",
        correct: false,
        why: {
          en: "Reporting a failure as success hides it: the agent would tell the customer the refund is in progress when nothing was sent for approval.",
          es: "Presentar una falla como éxito la oculta: el agente le diría al cliente que el reembolso está en curso cuando nada se envió a aprobación."
        }
      },
      {
        en: "isError: true with errorCategory 'validation', so that the agent asks the customer to resubmit the refund with a smaller amount.",
        es: "isError: true con errorCategory 'validation', para que el agente le pida al cliente volver a enviar el reembolso con un monto menor.",
        correct: false,
        why: {
          en: "The input was valid; the request breaks a business rule. Calling it a validation error pushes the agent to 'fix' a correct amount instead of escalating.",
          es: "El input era válido; la solicitud rompe una regla de negocio. Llamarlo error de validación empuja al agente a \"corregir\" un monto correcto en lugar de escalar."
        }
      }
    ],
    takeaway: {
      en: "Business rule violations are not retryable: return isRetryable false with a customer-friendly explanation and an alternative path.",
      es: "Las violaciones de reglas de negocio no son reintentables: devuelve isRetryable false con una explicación para el cliente y un camino alternativo."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#cat-business"
  },
  {
    id: "2.2-04",
    domain: 2,
    lesson: "2.2",
    scenario: "support",
    objective: "The distinction between transient errors (timeouts, service unavailability), validation errors (invalid input), business errors (policy violations), and permission errors",
    concept: "retryable-classification",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your support agent reads isRetryable to decide whether to resend a tool call unchanged after a short delay. Reviewing a day of tool failures, you need to confirm which ones should carry isRetryable: true. Which failures should be resent unchanged?",
      es: "Tu agente de soporte lee isRetryable para decidir si reenvía una llamada a una tool sin cambios tras una breve espera. Al revisar un día de fallas, necesitas confirmar cuáles deberían llevar isRetryable: true. ¿Qué fallas deberían reenviarse sin cambios?"
    },
    options: [
      {
        en: "lookup_order timed out after 5 seconds because the order database was under heavy load.",
        es: "lookup_order agotó el tiempo de espera tras 5 segundos porque la base de pedidos tenía mucha carga.",
        correct: true,
        why: {
          en: "A timeout is a transient error: the request was valid and the system was briefly unreachable, so the identical call can succeed after a delay.",
          es: "Un timeout es un error transitorio: la request era válida y el sistema no estaba accesible por un momento, así que la misma llamada puede funcionar tras una espera."
        }
      },
      {
        en: "get_customer received 'service temporarily unavailable' from the customer database during a deployment.",
        es: "get_customer recibió 'service temporarily unavailable' de la base de clientes durante un despliegue.",
        correct: true,
        why: {
          en: "Service unavailability is transient: nothing about the request has to change, so resending it after a delay is the right recovery.",
          es: "Que el servicio no esté disponible es transitorio: nada de la request tiene que cambiar, así que reenviarla tras una espera es la recuperación correcta."
        }
      },
      {
        en: "lookup_order rejected the identifier 'order-abc' because it does not match the #NNNNN format.",
        es: "lookup_order rechazó el identificador 'order-abc' porque no cumple el formato #NNNNN.",
        correct: false,
        why: {
          en: "This is a validation error: resending the same identifier fails the same check every time. The agent recovers by correcting the input and making a new call.",
          es: "Es un error de validación: reenviar el mismo identificador falla la misma verificación cada vez. El agente se recupera corrigiendo el input y haciendo una llamada nueva."
        }
      },
      {
        en: "process_refund rejected a £750 refund because it exceeds the £500 automatic refund limit.",
        es: "process_refund rechazó un reembolso de 750 £ porque supera el límite de reembolso automático de 500 £.",
        correct: false,
        why: {
          en: "This is a business error: the same policy applies on every attempt, so the agent needs an alternative path such as escalation.",
          es: "Es un error de negocio: la misma política se aplica en cada intento, así que el agente necesita un camino alternativo, como escalar."
        }
      },
      {
        en: "process_refund was denied because the service account cannot access financial records.",
        es: "process_refund fue denegado porque la cuenta de servicio no puede acceder a los registros financieros.",
        correct: false,
        why: {
          en: "This is a permission error: the same call from the same account fails every time; it needs a principal with the right access or an escalation.",
          es: "Es un error de permisos: la misma llamada desde la misma cuenta falla siempre; hace falta un principal con el acceso correcto o una escalación."
        }
      }
    ],
    takeaway: {
      en: "Only transient failures (timeouts, unavailability) are retried unchanged; validation, business and permission failures need something to change first.",
      es: "Solo las fallas transitorias (timeouts, servicio no disponible) se reintentan sin cambios; validation, business y permission necesitan que algo cambie antes."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#isretryable"
  },
  {
    id: "2.2-05",
    domain: 2,
    lesson: "2.2",
    scenario: "support",
    objective: "The difference between retryable and non-retryable errors, and how returning structured metadata prevents wasted retry attempts",
    concept: "non-retryable-recovery",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your agent loop escalates to a human whenever a tool result has isRetryable: false. Escalations have tripled: most come from customers who typed an order number as 'order 4821' instead of '#04821', which lookup_order rejects with errorCategory 'validation' and a description of the expected format. What is the most effective fix?",
      es: "El loop de tu agente escala a una persona siempre que un tool result trae isRetryable: false. Los escalamientos se triplicaron: la mayoría son clientes que escribieron el número de pedido como 'order 4821' en vez de '#04821', y lookup_order lo rechaza con errorCategory 'validation' y una description del formato esperado. ¿Cuál es el arreglo más eficaz?"
    },
    options: [
      {
        en: "Branch on errorCategory when isRetryable is false, so validation errors lead the agent to fix the input and make a new call.",
        es: "Bifurcar según errorCategory cuando isRetryable es false, para que los errores de validación lleven al agente a corregir el input y hacer una llamada nueva.",
        correct: true,
        why: {
          en: "isRetryable answers only whether the identical call can succeed. errorCategory says what to do instead: for validation, correct the input using the description and call again.",
          es: "isRetryable solo responde si la misma llamada puede funcionar. errorCategory dice qué hacer en su lugar: en validation, corregir el input con ayuda de la description y volver a llamar."
        }
      },
      {
        en: "Mark validation errors as isRetryable: true so that the loop resends the call automatically instead of escalating it to a human.",
        es: "Marcar los errores de validación con isRetryable: true para que el loop reenvíe la llamada automáticamente en lugar de escalarla a una persona.",
        correct: false,
        why: {
          en: "Resending the same malformed identifier fails the same check every time, which wastes retries; the input has to change first.",
          es: "Reenviar el mismo identificador mal formado falla la misma verificación cada vez, lo que desperdicia reintentos; primero tiene que cambiar el input."
        }
      },
      {
        en: "Return validation errors with isError: false so that the loop treats them as normal results and the conversation keeps going.",
        es: "Devolver los errores de validación con isError: false para que el loop los trate como resultados normales y la conversación siga.",
        correct: false,
        why: {
          en: "Hiding a failure as success removes the signal the agent needs; it would reason over an error message as if it were order data.",
          es: "Ocultar una falla como éxito quita la señal que necesita el agente; razonaría sobre un mensaje de error como si fueran datos del pedido."
        }
      },
      {
        en: "Add a system prompt rule listing which tools may be retried and which must always be escalated to a human agent.",
        es: "Agregar al system prompt una regla que liste qué tools se pueden reintentar y cuáles siempre deben escalarse a una persona.",
        correct: false,
        why: {
          en: "Per-tool rules in the prompt are brittle and still do not say how to recover from this specific failure; the structured metadata already does.",
          es: "Las reglas por tool en el prompt son frágiles y siguen sin decir cómo recuperarse de esta falla concreta; los metadatos estructurados ya lo dicen."
        }
      }
    ],
    takeaway: {
      en: "isRetryable: false means 'not this exact call again', not 'stop': errorCategory tells the agent what to do instead.",
      es: "isRetryable: false significa \"esta misma llamada no\", no \"detente\": errorCategory le dice al agente qué hacer en su lugar."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#trampas"
  },
  {
    id: "2.2-06",
    domain: 2,
    lesson: "2.2",
    scenario: "research",
    objective: "Implementing local error recovery within subagents for transient failures, propagating to the coordinator only errors that cannot be resolved locally along with partial results and what was attempted",
    concept: "local-recovery-propagation",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "The web search subagent queries five sources for a research task. Three return results; sources 4 and 5 time out, and the subagent's local retries with backoff also fail. It must now report back to the coordinator. Which elements should its report include?",
      es: "El subagent de búsqueda web consulta cinco fuentes para una tarea de investigación. Tres devuelven resultados; las fuentes 4 y 5 agotan el tiempo de espera, y los reintentos locales del subagent con backoff también fallan. Ahora debe informar al coordinator. ¿Qué elementos debe incluir su informe?"
    },
    options: [
      {
        en: "The results already obtained from the three sources that answered.",
        es: "Los resultados ya obtenidos de las tres fuentes que respondieron.",
        correct: true,
        why: {
          en: "Partial results let the coordinator proceed, or decide what else is needed, without redoing the work that succeeded.",
          es: "Los resultados parciales permiten al coordinator seguir, o decidir qué más hace falta, sin rehacer el trabajo que funcionó."
        }
      },
      {
        en: "Which sources failed, the query that was attempted, and how many retries were made.",
        es: "Qué fuentes fallaron, qué consulta se intentó y cuántos reintentos se hicieron.",
        correct: true,
        why: {
          en: "Knowing what failed and what was already attempted lets the coordinator choose a recovery: retry later, try another source, or proceed with partial results.",
          es: "Saber qué falló y qué ya se intentó permite al coordinator elegir una recuperación: reintentar más tarde, probar otra fuente o seguir con resultados parciales."
        }
      },
      {
        en: "A success status with an empty result for sources 4 and 5, so the report keeps the same shape as a normal run.",
        es: "Un estado de éxito con resultado vacío para las fuentes 4 y 5, para que el informe tenga la misma forma que una ejecución normal.",
        correct: false,
        why: {
          en: "Marking a failed search as a successful empty result hides the failure; the coordinator could not tell 'found nothing' from 'could not search'.",
          es: "Marcar una búsqueda fallida como resultado vacío exitoso oculta la falla; el coordinator no podría distinguir \"no encontré nada\" de \"no pude buscar\"."
        }
      },
      {
        en: "A generic 'search unavailable' status in place of all results, since part of the search did not complete.",
        es: "Un estado genérico 'search unavailable' en lugar de todos los resultados, ya que parte de la búsqueda no terminó.",
        correct: false,
        why: {
          en: "A generic status throws away the partial results and the context the coordinator needs to make a recovery decision.",
          es: "Un estado genérico descarta los resultados parciales y el contexto que necesita el coordinator para decidir cómo recuperarse."
        }
      },
      {
        en: "The raw response bodies and stack traces from every failed attempt, so the coordinator can redo the diagnosis.",
        es: "Los cuerpos de respuesta crudos y las trazas de cada intento fallido, para que el coordinator rehaga el diagnóstico.",
        correct: false,
        why: {
          en: "Raw traces add noise and tokens without recovery value; the coordinator needs a concise account of what failed and what was attempted.",
          es: "Las trazas crudas agregan ruido y tokens sin valor para recuperarse; el coordinator necesita un resumen breve de qué falló y qué se intentó."
        }
      }
    ],
    takeaway: {
      en: "Recover transient failures locally; propagate only what can't be resolved, with partial results and what was attempted.",
      es: "Recupera en local las fallas transitorias; propaga solo lo que no se resuelve, con resultados parciales y lo que se intentó."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#propagacion"
  },
  {
    id: "2.2-07",
    domain: 2,
    lesson: "2.2",
    scenario: "support",
    objective: "The MCP isError flag pattern for communicating tool failures back to the agent",
    concept: "iserror-flag",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "get_customer wraps its database call in a try/catch and, on failure, returns a normal result whose text is 'Error: connection refused'. In several transcripts the agent then tells the customer their account has no recent activity. The tool result carries no other fields. What is the most likely root cause?",
      es: "get_customer envuelve su llamada a la base de datos en un try/catch y, si falla, devuelve un resultado normal cuyo texto es 'Error: connection refused'. En varias transcripciones el agente le dice luego al cliente que su cuenta no tiene actividad reciente. El tool result no trae ningún otro campo. ¿Cuál es la causa raíz más probable?"
    },
    options: [
      {
        en: "The result lacks isError: true, so the model reads the error text as a successful result instead of reasoning about recovery.",
        es: "El resultado no marca isError: true, así que el modelo lee el texto del error como un resultado exitoso en lugar de razonar cómo recuperarse.",
        correct: true,
        why: {
          en: "The isError flag is how MCP tells the model that execution failed. Without it, a failure arrives looking like ordinary data and the model reasons over it as such.",
          es: "El indicador isError es la forma en que MCP le dice al modelo que la ejecución falló. Sin él, la falla llega con aspecto de datos normales y el modelo razona sobre ella como tales."
        }
      },
      {
        en: "get_customer's description is too short, so the model misunderstands what kind of data the tool is supposed to return.",
        es: "La descripción de get_customer es demasiado corta, así que el modelo malinterpreta qué tipo de datos debe devolver la tool.",
        correct: false,
        why: {
          en: "The tool was selected correctly; the problem is that its failure arrives looking like a normal result.",
          es: "La tool se eligió bien; el problema es que su falla llega con aspecto de resultado normal."
        }
      },
      {
        en: "The agent's context window is too small to hold the full error text, so the model fills in a plausible answer of its own.",
        es: "La ventana de contexto del agente es demasiado pequeña para el texto completo del error, así que el modelo completa una respuesta plausible por su cuenta.",
        correct: false,
        why: {
          en: "A one-line error fits easily in context; the issue is that nothing marks the result as a failure.",
          es: "Un error de una línea cabe de sobra en el contexto; el problema es que nada marca el resultado como falla."
        }
      },
      {
        en: "The tool should raise the exception instead, so the agent loop crashes and an engineer is alerted to the database problem.",
        es: "La tool debería lanzar la excepción, para que el loop del agente se detenga y se avise a un ingeniero del problema de la base de datos.",
        correct: false,
        why: {
          en: "Crashing the loop ends the conversation unnecessarily; the MCP pattern is to return the failure as a result flagged with isError so the agent can recover.",
          es: "Detener el loop termina la conversación sin necesidad; el patrón de MCP es devolver la falla como resultado marcado con isError para que el agente pueda recuperarse."
        }
      }
    ],
    takeaway: {
      en: "Set isError: true on tool failures so the model knows execution failed and reasons about recovery.",
      es: "Marca isError: true en las fallas de una tool para que el modelo sepa que la ejecución falló y razone cómo recuperarse."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#que-saber"
  },
  {
    id: "2.2-08",
    domain: 2,
    lesson: "2.2",
    scenario: "support",
    objective: "Returning structured error metadata including errorCategory (transient/validation/permission), isRetryable boolean, and human-readable descriptions",
    concept: "permission-error-recovery",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "process_refund returns isError: true with errorCategory 'permission', isRetryable false, and the description 'The current service account cannot access financial records; route to a senior agent with financial system access.' The customer's refund request is otherwise valid. What should the agent do next?",
      es: "process_refund devuelve isError: true con errorCategory 'permission', isRetryable false y la description 'The current service account cannot access financial records; route to a senior agent with financial system access.' Por lo demás, la solicitud de reembolso del cliente es válida. ¿Qué debe hacer el agente a continuación?"
    },
    options: [
      {
        en: "Escalate to a senior agent with financial system access, passing along the refund details and the reason given.",
        es: "Escalar a un agente sénior con acceso al sistema financiero, pasándole los detalles del reembolso y el motivo indicado.",
        correct: true,
        why: {
          en: "A permission error needs a different principal, not a better call; the description names the recovery path, and escalating keeps the task moving.",
          es: "Un error de permisos necesita otro principal, no una llamada mejor; la description indica el camino de recuperación, y escalar mantiene la tarea en marcha."
        }
      },
      {
        en: "Retry process_refund with exponential backoff, because access problems are often resolved within a few seconds.",
        es: "Reintentar process_refund con backoff exponencial, porque los problemas de acceso suelen resolverse en pocos segundos.",
        correct: false,
        why: {
          en: "isRetryable is false: the same call from the same account fails every time, so retrying only wastes attempts.",
          es: "isRetryable es false: la misma llamada desde la misma cuenta falla siempre, así que reintentar solo desperdicia intentos."
        }
      },
      {
        en: "Ask the customer to re-enter the order number and refund amount, then call process_refund again with the new input.",
        es: "Pedirle al cliente que vuelva a escribir el número de pedido y el monto, y llamar de nuevo a process_refund con el input nuevo.",
        correct: false,
        why: {
          en: "That is the recovery for a validation error; the input was valid, and the failure is about who is calling, not what was sent.",
          es: "Esa es la recuperación de un error de validación; el input era válido, y la falla tiene que ver con quién llama, no con lo que se envió."
        }
      },
      {
        en: "Tell the customer the refund cannot be processed and close the case, since the error is marked as not retryable.",
        es: "Decirle al cliente que el reembolso no se puede procesar y cerrar el caso, ya que el error está marcado como no reintentable.",
        correct: false,
        why: {
          en: "isRetryable: false does not mean abandon the task; permission errors continue through a different principal or an escalation.",
          es: "isRetryable: false no significa abandonar la tarea; los errores de permisos siguen por otro principal o por una escalación."
        }
      }
    ],
    takeaway: {
      en: "Permission errors need a principal with the right access or an escalation; neither retrying nor changing the input helps.",
      es: "Los errores de permisos necesitan un principal con el acceso correcto o una escalación; no sirve reintentar ni cambiar el input."
    },
    ref: "2-tool-design-mcp/2-2-structured-error-responses.html#cat-permission"
  }
);

// ===== Lección 2.3 · Tool Distribution & Tool Choice =====
window.CCARF_BANK.push(
  {
    id: "2.3-01",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "Providing scoped cross-role tools for high-frequency needs (e.g., a verify_fact tool for the synthesis agent) while routing complex cases through the coordinator",
    concept: "scoped-cross-role-tool",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "During testing, you observe that the synthesis agent frequently needs to verify specific claims while combining findings. Currently, when verification is needed, the synthesis agent returns control to the coordinator, which invokes the web search agent, then re-invokes synthesis with results. This adds 2-3 round trips per task and increases latency by 40%. Your evaluation shows that 85% of these verifications are simple fact-checks (dates, names, statistics) while 15% require deeper investigation. What's the most effective approach to reduce overhead while maintaining system reliability?",
      es: "Durante las pruebas observas que el agente de síntesis necesita con frecuencia verificar afirmaciones concretas mientras combina hallazgos. Hoy, cuando hace falta verificar, el agente de síntesis devuelve el control al coordinator, que invoca al agente de búsqueda web y luego vuelve a invocar a síntesis con los resultados. Esto agrega 2-3 round trips por tarea y aumenta la latencia un 40%. Tu evaluación muestra que el 85% de estas verificaciones son comprobaciones simples (fechas, nombres, estadísticas) y el 15% requiere una investigación más profunda. ¿Cuál es el enfoque más eficaz para reducir la sobrecarga sin perder la fiabilidad del sistema?"
    },
    options: [
      {
        en: "Give the synthesis agent a scoped verify_fact tool for simple lookups, while complex verifications continue delegating to the web search agent through the coordinator.",
        es: "Darle al agente de síntesis una tool verify_fact acotada para consultas simples, mientras las verificaciones complejas siguen delegándose al agente de búsqueda web a través del coordinator.",
        correct: true,
        why: {
          en: "This applies the principle of least privilege by giving the synthesis agent only what it needs for the 85% common case (simple fact verification) while preserving the existing coordination pattern for complex cases.",
          es: "Aplica el principio de mínimo privilegio: el agente de síntesis recibe solo lo que necesita para el 85% de casos comunes (verificación simple de datos) y se conserva el patrón de coordinación existente para los casos complejos."
        }
      },
      {
        en: "Have the synthesis agent accumulate all verification needs and return them as a batch to the coordinator at the end of its pass, which then sends them all to the web search agent at once.",
        es: "Hacer que el agente de síntesis acumule todas las necesidades de verificación y las devuelva en lote al coordinator al final de su pasada; el coordinator las envía todas juntas al agente de búsqueda web.",
        correct: false,
        why: {
          en: "The batching approach creates blocking dependencies, since synthesis steps may depend on earlier verified facts.",
          es: "El enfoque por lotes crea dependencias que bloquean, porque los pasos de síntesis pueden depender de datos verificados antes."
        }
      },
      {
        en: "Give the synthesis agent access to all web search tools so it can handle any verification need directly without round-trips through the coordinator.",
        es: "Darle al agente de síntesis acceso a todas las tools de búsqueda web para que atienda cualquier verificación directamente, sin round trips por el coordinator.",
        correct: false,
        why: {
          en: "This over-provisions the synthesis agent, violating separation of concerns.",
          es: "Esto le da al agente de síntesis más de lo que necesita y rompe la separación de responsabilidades."
        }
      },
      {
        en: "Have the web search agent proactively cache extra context around each source during initial research, anticipating what the synthesis agent might need to verify.",
        es: "Hacer que el agente de búsqueda web guarde de forma proactiva en caché contexto adicional alrededor de cada fuente durante la investigación inicial, anticipando lo que el agente de síntesis podría necesitar verificar.",
        correct: false,
        why: {
          en: "This relies on speculative caching that cannot reliably predict what the synthesis agent will need to verify.",
          es: "Depende de una caché especulativa que no puede predecir con fiabilidad qué necesitará verificar el agente de síntesis."
        }
      }
    ],
    takeaway: {
      en: "Give an agent a scoped cross-role tool for the frequent simple case and keep routing complex cases through the coordinator.",
      es: "Dale al agente una tool cross-role acotada para el caso simple y frecuente, y sigue enviando los casos complejos por el coordinator."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#examen"
  },
  {
    id: "2.3-02",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "Scoped tool access: giving agents only the tools needed for their role, with limited cross-role tools for specific high-frequency needs",
    concept: "scoped-cross-role-tool",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A synthesis agent frequently returns control to the coordinator for simple fact verification, adding 2-3 round trips per task and 40% latency. Analysis shows 85% of verifications are simple lookups. No claim may reach the report unconfirmed. What is the most effective solution?",
      es: "Un agente de síntesis devuelve con frecuencia el control al coordinator para verificaciones de datos simples, lo que agrega 2-3 round trips por tarea y un 40% de latencia. El análisis muestra que el 85% de las verificaciones son consultas simples. Ninguna afirmación puede llegar al reporte sin confirmar. ¿Cuál es la solución más eficaz?"
    },
    options: [
      {
        en: "Increase the coordinator's parallelism so it processes queued verification requests faster and absorbs the extra round trips.",
        es: "Aumentar el paralelismo del coordinator para que procese más rápido las solicitudes de verificación en cola y absorba los round trips extra.",
        correct: false,
        why: {
          en: "Faster processing does not remove the unnecessary round trips: the latency comes from the routing itself, not from the coordinator's speed.",
          es: "Procesar más rápido no elimina los round trips innecesarios: la latencia viene del propio enrutamiento, no de la velocidad del coordinator."
        }
      },
      {
        en: "Give the synthesis agent a scoped verify_fact tool for simple lookups and escalate only complex verifications to the coordinator.",
        es: "Darle al agente de síntesis una tool verify_fact acotada para consultas simples y escalar al coordinator solo las verificaciones complejas.",
        correct: true,
        why: {
          en: "A scoped cross-role tool handles the 85% of simple cases directly and removes the round-trip latency; complex cases still go through the coordinator for proper handling.",
          es: "Una tool cross-role acotada atiende directamente el 85% de casos simples y elimina la latencia de los round trips; los casos complejos siguen pasando por el coordinator."
        }
      },
      {
        en: "Add a verification-result cache in the coordinator so repeated lookups return instantly and most of the round-trip latency disappears.",
        es: "Agregar en el coordinator una caché de resultados de verificación para que las consultas repetidas regresen al instante y desaparezca la mayor parte de la latencia.",
        correct: false,
        why: {
          en: "A cache helps with repeated lookups but does not address the round-trip cost of first-time verifications, which are most of them.",
          es: "La caché ayuda con consultas repetidas, pero no ataca el costo del round trip en las verificaciones que se hacen por primera vez, que son la mayoría."
        }
      },
      {
        en: "Remove fact verification from the synthesis workflow entirely, eliminating both the round trips and the latency they add.",
        es: "Quitar por completo la verificación de datos del workflow de síntesis, lo que elimina tanto los round trips como la latencia que agregan.",
        correct: false,
        why: {
          en: "No claim may reach the report unconfirmed, so removing verification is ruled out. The goal is faster verification, not skipping it.",
          es: "Ninguna afirmación puede llegar al reporte sin confirmar, así que quitar la verificación está descartado. El objetivo es verificar más rápido, no saltarse la verificación."
        }
      }
    ],
    takeaway: {
      en: "Remove the round trip for frequent simple lookups with a scoped tool; don't just make the round trip faster or skip the check.",
      es: "Elimina el round trip de las consultas simples y frecuentes con una tool acotada; no basta con acelerarlo ni con saltarse la verificación."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#practica"
  },
  {
    id: "2.3-03",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "The principle that giving an agent access to too many tools (e.g., 18 instead of 4-5) degrades tool selection reliability by increasing decision complexity",
    concept: "tool-overload",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "An early prototype of your research system uses a single agent with 18 tools covering web search, page fetching, document parsing, data extraction, citation formatting and report writing. It frequently calls the wrong tool. A teammate proposes rewriting all 18 descriptions with the five recommended elements. What is the most effective approach?",
      es: "Un prototipo inicial de tu sistema de investigación usa un solo agente con 18 tools que cubren búsqueda web, descarga de páginas, análisis de documentos, extracción de datos, formato de citas y redacción de reportes. A menudo llama a la tool equivocada. Un compañero propone reescribir las 18 descripciones con los cinco elementos recomendados. ¿Cuál es el enfoque más eficaz?"
    },
    options: [
      {
        en: "Split the work across role-specific subagents (search, analysis, synthesis), each holding only the few tools its role needs.",
        es: "Repartir el trabajo entre subagents por rol (búsqueda, análisis, síntesis), cada uno con solo las pocas tools que su rol necesita.",
        correct: true,
        why: {
          en: "With 18 tools doing different jobs, the problem is decision complexity, not wording. Small, role-scoped tool sets restore reliable selection.",
          es: "Con 18 tools que hacen trabajos distintos, el problema es la complejidad de la decisión, no la redacción. Conjuntos pequeños acotados por rol devuelven una selección fiable."
        }
      },
      {
        en: "Rewrite all 18 descriptions with purpose, inputs, examples, edge cases and boundaries, then measure selection accuracy again.",
        es: "Reescribir las 18 descripciones con propósito, entradas, ejemplos, casos límite y fronteras, y luego volver a medir la precisión de la selección.",
        correct: false,
        why: {
          en: "Better descriptions fix a small toolkit where two tools read alike; with 18 tools doing different jobs, the decision stays just as complex after rewording.",
          es: "Mejores descripciones arreglan un toolkit pequeño donde dos tools se leen parecido; con 18 tools que hacen trabajos distintos, la decisión sigue igual de compleja tras reescribirlas."
        }
      },
      {
        en: "Move nine of the tools to a second MCP server connected to the same agent, so each server exposes a shorter list of tools.",
        es: "Mover nueve de las tools a un segundo servidor MCP conectado al mismo agente, para que cada servidor exponga una lista más corta.",
        correct: false,
        why: {
          en: "The client gives the model every tool from every connected server as one flat list, so the agent still chooses among 18.",
          es: "El cliente le da al modelo todas las tools de todos los servidores conectados como una sola lista plana, así que el agente sigue eligiendo entre 18."
        }
      },
      {
        en: "Switch the agent to a larger model with a bigger context window so it can reason more carefully over all 18 tools.",
        es: "Cambiar el agente a un modelo más grande con una ventana de contexto mayor para que razone con más cuidado sobre las 18 tools.",
        correct: false,
        why: {
          en: "This is over-engineering that leaves the root cause in place: too many tools for one agent increases decision complexity.",
          es: "Es sobreingeniería que deja la causa raíz en su sitio: demasiadas tools en un agente aumentan la complejidad de la decisión."
        }
      }
    ],
    takeaway: {
      en: "Count the tools first: a crowded toolkit with different jobs needs splitting by role, not rewording.",
      es: "Primero cuenta las tools: un toolkit saturado con trabajos distintos se divide por rol, no se reescribe."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#sobrecarga"
  },
  {
    id: "2.3-04",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "Why agents with tools outside their specialization tend to misuse them (e.g., a synthesis agent attempting web searches)",
    concept: "cross-specialization-misuse",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "For convenience, the synthesis agent was given the same search_web and fetch_page tools as the web search agent. Traces show it now runs its own searches mid-report instead of writing from the findings it received, duplicating work and filling its context with pages the search agent had already filtered out. What is the most effective fix?",
      es: "Por comodidad, al agente de síntesis se le dieron las mismas tools search_web y fetch_page que al agente de búsqueda web. Las trazas muestran que ahora hace sus propias búsquedas a mitad del reporte en lugar de escribir a partir de los hallazgos que recibió, duplicando trabajo y llenando su contexto con páginas que el agente de búsqueda ya había descartado. ¿Cuál es el arreglo más eficaz?"
    },
    options: [
      {
        en: "Remove the web search tools from the synthesis agent so its tool set matches its role of writing from the findings it receives.",
        es: "Quitar las tools de búsqueda web al agente de síntesis para que su conjunto de tools corresponda a su rol: escribir a partir de los hallazgos que recibe.",
        correct: true,
        why: {
          en: "Agents with tools outside their specialization tend to misuse them. Restricting the synthesis agent to its role's tools removes the temptation at the source.",
          es: "Los agentes con tools fuera de su especialización tienden a usarlas mal. Restringir al agente de síntesis a las tools de su rol quita la tentación en su origen."
        }
      },
      {
        en: "Add a line to the synthesis agent's system prompt telling it to search the web only when it is absolutely necessary to do so.",
        es: "Agregar una línea al system prompt del agente de síntesis que le diga que busque en la web solo cuando sea absolutamente necesario.",
        correct: false,
        why: {
          en: "A prompt instruction is probabilistic; as long as the tools are available and fit the request, the agent will keep reaching for them.",
          es: "Una instrucción en el prompt es probabilística; mientras las tools estén disponibles y encajen con la petición, el agente seguirá usándolas."
        }
      },
      {
        en: "Give the synthesis agent a larger context window so that the extra pages it fetches no longer crowd out the findings it received.",
        es: "Darle al agente de síntesis una ventana de contexto mayor para que las páginas extra que descarga ya no desplacen los hallazgos que recibió.",
        correct: false,
        why: {
          en: "This treats a symptom; the duplicated searches and wasted work continue because the agent still has tools outside its role.",
          es: "Esto trata un síntoma; las búsquedas duplicadas y el trabajo desperdiciado siguen porque el agente aún tiene tools fuera de su rol."
        }
      },
      {
        en: "Rewrite the search tool descriptions to say they are meant for the web search agent rather than for the synthesis agent.",
        es: "Reescribir las descripciones de las tools de búsqueda para que digan que son para el agente de búsqueda web y no para el de síntesis.",
        correct: false,
        why: {
          en: "Descriptions guide selection among tools an agent should have; they do not fix giving an agent tools that belong to another role.",
          es: "Las descripciones guían la selección entre tools que el agente debe tener; no arreglan haberle dado tools que pertenecen a otro rol."
        }
      }
    ],
    takeaway: {
      en: "Give each subagent only the tools its role needs; tools outside its specialization get misused.",
      es: "Dale a cada subagent solo las tools que su rol necesita; las tools fuera de su especialización se usan mal."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#sobrecarga"
  },
  {
    id: "2.3-05",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "Replacing generic tools with constrained alternatives (e.g., replacing fetch_url with load_document that validates document URLs)",
    concept: "constrained-tool",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "The document analysis subagent loads sources with a generic fetch_url tool. Logs show it has fetched login pages, a 2 GB video and an internal admin URL that appeared in a footnote. The subagent only ever needs PDFs, Word files and HTML reports from approved domains. Which change best applies least privilege?",
      es: "El subagent de análisis de documentos carga fuentes con una tool genérica fetch_url. Los logs muestran que ha descargado páginas de login, un video de 2 GB y una URL interna de administración que aparecía en una nota al pie. El subagent solo necesita PDFs, archivos Word e informes HTML de dominios aprobados. ¿Qué cambio aplica mejor el mínimo privilegio?"
    },
    options: [
      {
        en: "Replace fetch_url with a load_document tool that validates each URL against document types and approved domains.",
        es: "Reemplazar fetch_url por una tool load_document que valide cada URL contra los tipos de documento y los dominios aprobados.",
        correct: true,
        why: {
          en: "A constrained alternative can only reach what the agent needs: it prevents misuse, clarifies the tool's purpose and reduces unwanted side effects.",
          es: "Una alternativa restringida solo alcanza lo que el agente necesita: evita el mal uso, aclara el propósito de la tool y reduce efectos secundarios no deseados."
        }
      },
      {
        en: "Keep fetch_url and add 'only use this for documents' to its description so that the model learns to avoid non-document URLs.",
        es: "Mantener fetch_url y agregar 'only use this for documents' a su descripción para que el modelo aprenda a evitar URLs que no son documentos.",
        correct: false,
        why: {
          en: "The tool can still fetch anything; a description nudges selection but does not limit what the tool can reach.",
          es: "La tool todavía puede descargar cualquier cosa; una descripción orienta la selección, pero no limita lo que la tool puede alcanzar."
        }
      },
      {
        en: "Have the coordinator review every URL the subagent fetched and discard any non-document content after it has been returned.",
        es: "Hacer que el coordinator revise cada URL que descargó el subagent y descarte el contenido que no sea un documento después de recibirlo.",
        correct: false,
        why: {
          en: "Filtering after the fetch is the right idea in the wrong place: the unwanted request has already been made and its content returned.",
          es: "Filtrar después de la descarga es la idea correcta en el lugar equivocado: la request no deseada ya se hizo y su contenido ya volvió."
        }
      },
      {
        en: "Remove every loading tool from the subagent and have the coordinator fetch each source on the subagent's behalf.",
        es: "Quitarle al subagent todas las tools de carga y hacer que el coordinator descargue cada fuente en su nombre.",
        correct: false,
        why: {
          en: "This adds round trips for the subagent's core job; least privilege means exactly the capability it needs, not none.",
          es: "Esto agrega round trips al trabajo principal del subagent; mínimo privilegio significa exactamente la capacidad que necesita, no ninguna."
        }
      }
    ],
    takeaway: {
      en: "Replace a generic tool with a constrained alternative that can only do what the agent needs.",
      es: "Reemplaza una tool genérica por una alternativa restringida que solo pueda hacer lo que el agente necesita."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#restringir"
  },
  {
    id: "2.3-06",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "Setting tool_choice: \"any\" to guarantee the model calls a tool rather than returning conversational text",
    concept: "tool-choice-any",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "The document analysis subagent receives documents of unknown type and offers three extraction tools: extract_research_paper, extract_news_article and extract_government_report. With tool_choice set to 'auto', about 6% of responses are prose summaries with no tool call, which breaks the downstream pipeline. Which configuration best fixes this?",
      es: "El subagent de análisis de documentos recibe documentos de tipo desconocido y ofrece tres tools de extracción: extract_research_paper, extract_news_article y extract_government_report. Con tool_choice en 'auto', cerca del 6% de las respuestas son resúmenes en prosa sin llamada a tool, lo que rompe el pipeline posterior. ¿Qué configuración lo arregla mejor?"
    },
    options: [
      {
        en: "Set tool_choice to {\"type\": \"any\"} so the model must call one of the extraction tools but still chooses which.",
        es: "Poner tool_choice en {\"type\": \"any\"} para que el modelo tenga que llamar a una de las tools de extracción, pero siga eligiendo cuál.",
        correct: true,
        why: {
          en: "'any' guarantees a tool call instead of conversational text while letting the model pick the schema that matches the unknown document type.",
          es: "\"any\" garantiza una llamada a tool en lugar de texto conversacional y deja que el modelo elija el schema que corresponde al tipo de documento desconocido."
        }
      },
      {
        en: "Force {\"type\": \"tool\", \"name\": \"extract_research_paper\"} on every request so that a structured result is always produced.",
        es: "Forzar {\"type\": \"tool\", \"name\": \"extract_research_paper\"} en cada request para que siempre se produzca un resultado estructurado.",
        correct: false,
        why: {
          en: "Forcing one tool guarantees structure but applies the research-paper schema to news articles and government reports; with an unknown type, the model must choose.",
          es: "Forzar una tool garantiza estructura, pero aplica el schema de artículo de investigación a noticias e informes de gobierno; con un tipo desconocido, el modelo debe elegir."
        }
      },
      {
        en: "Keep 'auto' and add 'You must always respond by calling a tool' to the system prompt to discourage plain text replies.",
        es: "Mantener 'auto' y agregar 'You must always respond by calling a tool' al system prompt para desalentar las respuestas en texto.",
        correct: false,
        why: {
          en: "With 'auto' the model may still return text; a prompt instruction is probabilistic, while 'any' guarantees a tool call.",
          es: "Con \"auto\" el modelo puede seguir devolviendo texto; una instrucción en el prompt es probabilística, mientras que \"any\" garantiza una llamada a tool."
        }
      },
      {
        en: "Keep 'auto' and parse the prose responses with regular expressions to recover the fields that the schema expects.",
        es: "Mantener 'auto' y analizar las respuestas en prosa con expresiones regulares para recuperar los campos que espera el schema.",
        correct: false,
        why: {
          en: "This patches the output after the fact and is fragile; the configuration can guarantee structured output in the first place.",
          es: "Esto parchea la salida después y es frágil; la configuración puede garantizar salida estructurada desde el principio."
        }
      }
    ],
    takeaway: {
      en: "'auto' allows text; 'any' guarantees a tool call while letting the model pick among the schemas.",
      es: "\"auto\" permite texto; \"any\" garantiza una llamada a tool y deja que el modelo elija entre los schemas."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#tool-choice"
  },
  {
    id: "2.3-07",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "Using tool_choice forced selection to ensure a specific tool is called first (e.g., forcing extract_metadata before enrichment tools), then processing subsequent steps in follow-up turns",
    concept: "forced-first-step",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "In the document analysis subagent, enrichment tools depend on the output of extract_metadata, but logs show the model sometimes calls an enrichment tool first, producing incomplete records. Once metadata is extracted, the model should choose freely among the remaining analysis tools. Which tool_choice configuration fits?",
      es: "En el subagent de análisis de documentos, las tools de enriquecimiento dependen de la salida de extract_metadata, pero los logs muestran que a veces el modelo llama primero a una tool de enriquecimiento y produce registros incompletos. Una vez extraídos los metadatos, el modelo debe elegir libremente entre las demás tools de análisis. ¿Qué configuración de tool_choice encaja?"
    },
    options: [
      {
        en: "Force {\"type\": \"tool\", \"name\": \"extract_metadata\"} on the first request, then use {\"type\": \"auto\"} for follow-up turns.",
        es: "Forzar {\"type\": \"tool\", \"name\": \"extract_metadata\"} en la primera request y luego usar {\"type\": \"auto\"} en los turnos siguientes.",
        correct: true,
        why: {
          en: "Forced selection guarantees the mandatory first step; switching to 'auto' afterwards lets the model choose the remaining steps.",
          es: "La selección forzada garantiza el primer paso obligatorio; volver a \"auto\" después deja que el modelo elija los pasos restantes."
        }
      },
      {
        en: "Use {\"type\": \"any\"} on the first request so the model has to begin the task by calling one of its available tools.",
        es: "Usar {\"type\": \"any\"} en la primera request para que el modelo tenga que empezar la tarea llamando a una de sus tools.",
        correct: false,
        why: {
          en: "'any' guarantees that some tool is called, not which one; the model could still start with an enrichment tool.",
          es: "\"any\" garantiza que se llame a alguna tool, no a cuál; el modelo podría seguir empezando por una tool de enriquecimiento."
        }
      },
      {
        en: "Force {\"type\": \"tool\", \"name\": \"extract_metadata\"} on every request so that the extraction step can never be skipped.",
        es: "Forzar {\"type\": \"tool\", \"name\": \"extract_metadata\"} en cada request para que el paso de extracción nunca se pueda saltar.",
        correct: false,
        why: {
          en: "Forcing the same tool on every turn keeps the model from ever moving on to the enrichment and analysis steps.",
          es: "Forzar la misma tool en cada turno impide que el modelo pase alguna vez a los pasos de enriquecimiento y análisis."
        }
      },
      {
        en: "Keep {\"type\": \"auto\"} and add a system prompt instruction to always call extract_metadata before anything else.",
        es: "Mantener {\"type\": \"auto\"} y agregar al system prompt una instrucción de llamar siempre a extract_metadata antes que nada.",
        correct: false,
        why: {
          en: "A prompt instruction is probabilistic; forced selection is the configuration that guarantees the first step.",
          es: "Una instrucción en el prompt es probabilística; la selección forzada es la configuración que garantiza el primer paso."
        }
      }
    ],
    takeaway: {
      en: "Force the mandatory first tool on the first turn, then switch back to 'auto' for the remaining steps.",
      es: "Fuerza la tool obligatoria en el primer turno y luego vuelve a \"auto\" para el resto de los pasos."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#tool-choice"
  },
  {
    id: "2.3-08",
    domain: 2,
    lesson: "2.3",
    scenario: "research",
    objective: "Restricting each subagent's tool set to those relevant to its role, preventing cross-specialization misuse",
    concept: "least-privilege-distribution",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "You are reviewing proposed changes to the research system's tool distribution. The goal is to apply least privilege without adding round trips through the coordinator. Which proposals meet that goal?",
      es: "Estás revisando cambios propuestos a la distribución de tools del sistema de investigación. El objetivo es aplicar el mínimo privilegio sin agregar round trips por el coordinator. ¿Qué propuestas cumplen ese objetivo?"
    },
    options: [
      {
        en: "Give the synthesis agent a verify_fact tool whose schema accepts one claim and the ID of a source that has already been collected.",
        es: "Darle al agente de síntesis una tool verify_fact cuyo schema acepte una afirmación y el ID de una fuente ya recopilada.",
        correct: true,
        why: {
          en: "A scoped cross-role tool covers the frequent simple need directly, and its schema keeps the agent from running its own searches.",
          es: "Una tool cross-role acotada cubre directamente la necesidad simple y frecuente, y su schema impide que el agente haga sus propias búsquedas."
        }
      },
      {
        en: "Replace the document analysis agent's fetch_url with load_document, which accepts only document URLs from approved domains.",
        es: "Reemplazar el fetch_url del agente de análisis de documentos por load_document, que solo acepta URLs de documentos de dominios aprobados.",
        correct: true,
        why: {
          en: "A constrained alternative keeps the agent's capability while limiting what the tool can reach, which is least privilege applied to tool design.",
          es: "Una alternativa restringida conserva la capacidad del agente y limita lo que la tool alcanza: es el mínimo privilegio aplicado al diseño de tools."
        }
      },
      {
        en: "Give the synthesis agent the full web search toolset, since most of its verification needs are simple lookups.",
        es: "Darle al agente de síntesis todas las tools de búsqueda web, ya que la mayoría de sus verificaciones son consultas simples.",
        correct: false,
        why: {
          en: "This over-provisions the synthesis agent and breaks separation of concerns; simple lookups need only a scoped tool.",
          es: "Esto le da al agente de síntesis más de lo necesario y rompe la separación de responsabilidades; las consultas simples solo necesitan una tool acotada."
        }
      },
      {
        en: "Give the coordinator all the domain tools as well, so it can finish small tasks itself instead of delegating them.",
        es: "Darle también al coordinator todas las tools de dominio, para que termine él mismo las tareas pequeñas en lugar de delegarlas.",
        correct: false,
        why: {
          en: "The coordinator's role is to delegate and review; loading it with domain tools enlarges its toolkit and blurs roles.",
          es: "El rol del coordinator es delegar y revisar; cargarlo con tools de dominio agranda su toolkit y desdibuja los roles."
        }
      },
      {
        en: "Move the web search agent's rarely used tools to a second MCP server connected to every agent in the system.",
        es: "Mover las tools poco usadas del agente de búsqueda web a un segundo servidor MCP conectado a todos los agentes del sistema.",
        correct: false,
        why: {
          en: "Connecting that server to every agent hands those tools to roles that should not have them; a second server shrinks no tool list.",
          es: "Conectar ese servidor a todos los agentes les da esas tools a roles que no deberían tenerlas; un segundo servidor no acorta ninguna lista de tools."
        }
      }
    ],
    takeaway: {
      en: "Least privilege: each agent gets only its role's tools, plus narrowly scoped tools for frequent cross-role needs.",
      es: "Mínimo privilegio: cada agente recibe solo las tools de su rol, más tools muy acotadas para necesidades frecuentes de otro rol."
    },
    ref: "2-tool-design-mcp/2-3-tool-distribution-choice.html#cross-role"
  }
);

// ===== Lección 2.4 · MCP Server Integration =====
window.CCARF_BANK.push(
  {
    id: "2.4-01",
    domain: 2,
    lesson: "2.4",
    scenario: "codegen",
    objective: "Choosing existing community MCP servers over custom implementations for standard integrations (e.g., Jira), reserving custom servers for team-specific workflows",
    concept: "community-server-first",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A team wants Jira in its Claude Code workflow, exposed as MCP tools and configured once for everyone. A developer proposes building a custom MCP server. What is the correct first step?",
      es: "Un equipo quiere Jira en su flujo de trabajo con Claude Code, expuesto como tools MCP y configurado una sola vez para todos. Un desarrollador propone construir un servidor MCP propio. ¿Cuál es el primer paso correcto?"
    },
    options: [
      {
        en: "Build a custom MCP server exposing exactly the Jira API endpoints the team needs, and commit it to the repository.",
        es: "Construir un servidor MCP propio que exponga exactamente los endpoints de la API de Jira que necesita el equipo y subirlo al repositorio.",
        correct: false,
        why: {
          en: "Building first leaves the team maintaining custom code before anyone has checked what already exists. Community MCP servers for Jira cover the standard use cases; build a custom one only for team-specific workflows.",
          es: "Construir primero deja al equipo manteniendo código propio antes de que nadie revise lo que ya existe. Los servidores MCP de la comunidad para Jira cubren los casos estándar; construye uno propio solo para flujos específicos del equipo."
        }
      },
      {
        en: "Evaluate existing community MCP servers for Jira, and build a custom one only if they cannot handle the team's specific workflows.",
        es: "Evaluar los servidores MCP de la comunidad que existen para Jira y construir uno propio solo si no pueden manejar los flujos de trabajo específicos del equipo.",
        correct: true,
        why: {
          en: "Community servers should be the first option for standard integrations: they are maintained, tested and cover common use cases. A custom server is justified only when they cannot meet team-specific requirements.",
          es: "Los servidores de la comunidad deben ser la primera opción para integraciones estándar: están mantenidos, probados y cubren los casos comunes. Uno propio solo se justifica cuando no pueden cumplir requisitos específicos del equipo."
        }
      },
      {
        en: "Call the Jira REST API directly from Bash commands with curl, documenting the commands in the project's CLAUDE.md.",
        es: "Llamar a la API REST de Jira directamente desde comandos Bash con curl, documentando los comandos en el CLAUDE.md del proyecto.",
        correct: false,
        why: {
          en: "Direct API calls bypass the MCP tool interface the scenario asks for and lose tool descriptions, structured responses and native agent integration.",
          es: "Las llamadas directas a la API se saltan la interfaz de tools MCP que pide el escenario y pierden las descripciones de tools, las respuestas estructuradas y la integración nativa con el agente."
        }
      },
      {
        en: "Add a community Jira server to each developer's ~/.claude.json, so that every developer configures it independently.",
        es: "Agregar un servidor de Jira de la comunidad al ~/.claude.json de cada desarrollador, para que cada uno lo configure por su cuenta.",
        correct: false,
        why: {
          en: "The scenario wants one configuration for the whole team, and per-developer entries in ~/.claude.json don't achieve that. A team-wide integration belongs in the project's .mcp.json, version-controlled and shared.",
          es: "El escenario quiere una sola configuración para todo el equipo, y las entradas por desarrollador en ~/.claude.json no lo logran. Una integración de todo el equipo va en el .mcp.json del proyecto, en control de versiones y compartido."
        }
      }
    ],
    takeaway: {
      en: "For standard integrations, evaluate community MCP servers first; build custom only for team-specific needs they can't meet.",
      es: "En integraciones estándar, evalúa primero los servidores MCP de la comunidad; construye uno propio solo para necesidades del equipo que no cubren."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#practica"
  },
  {
    id: "2.4-02",
    domain: 2,
    lesson: "2.4",
    scenario: "codegen",
    objective: "Environment variable expansion in .mcp.json (e.g., ${GITHUB_TOKEN}) for credential management without committing secrets",
    concept: "env-var-expansion",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A security review finds a personal GitHub token pasted into the project's .mcp.json, which every developer receives when they pull. The author argues the repository is private. The team wants to keep one shared GitHub server configuration while each developer authenticates with their own token. What is the best fix?",
      es: "Una revisión de seguridad encuentra un token personal de GitHub pegado en el .mcp.json del proyecto, que cada desarrollador recibe al hacer pull. El autor argumenta que el repositorio es privado. El equipo quiere conservar una sola configuración compartida del servidor de GitHub y que cada desarrollador se autentique con su propio token. ¿Cuál es el mejor arreglo?"
    },
    options: [
      {
        en: "Replace the literal token with ${GITHUB_TOKEN} in .mcp.json and have each developer set that variable on their own machine.",
        es: "Reemplazar el token literal por ${GITHUB_TOKEN} en .mcp.json y que cada desarrollador defina esa variable en su propia máquina.",
        correct: true,
        why: {
          en: "Environment variable expansion keeps the shared configuration committed while the file holds only variable names; each developer uses their own credential and no secret enters the history.",
          es: "La expansión de variables de entorno mantiene la configuración compartida en el repositorio mientras el archivo solo lleva nombres de variables; cada desarrollador usa su credencial y ningún secreto entra al historial."
        }
      },
      {
        en: "Leave the token in place, since a private repository limits access to team members who are already trusted with it.",
        es: "Dejar el token donde está, ya que un repositorio privado limita el acceso a miembros del equipo que ya son de confianza.",
        correct: false,
        why: {
          en: "A private repository is not a secrets store: every clone and fork keeps the token in its history.",
          es: "Un repositorio privado no es un almacén de secretos: cada clon y cada fork guarda el token en su historial."
        }
      },
      {
        en: "Move the GitHub server entry from .mcp.json into each developer's ~/.claude.json, with their own token pasted in.",
        es: "Mover la entrada del servidor de GitHub de .mcp.json al ~/.claude.json de cada desarrollador, con su propio token pegado.",
        correct: false,
        why: {
          en: "This keeps secrets out of the repository but loses the single shared configuration the team wants; team servers belong in .mcp.json.",
          es: "Esto saca los secretos del repositorio, pero pierde la configuración compartida única que quiere el equipo; los servidores del equipo van en .mcp.json."
        }
      },
      {
        en: "Keep the entry in .mcp.json but move the token into a committed .mcp.env file that Claude Code reads at startup.",
        es: "Mantener la entrada en .mcp.json pero mover el token a un archivo .mcp.env en el repositorio que Claude Code lee al iniciar.",
        correct: false,
        why: {
          en: "A committed file still leaks the secret through repository history, and this is not how .mcp.json credentials work; reference variable names instead.",
          es: "Un archivo en el repositorio sigue filtrando el secreto por el historial, y así no funcionan las credenciales de .mcp.json; hay que referenciar nombres de variables."
        }
      }
    ],
    takeaway: {
      en: "In .mcp.json, reference credentials as ${VAR} names; each developer sets the value locally, so no secret is committed.",
      es: "En .mcp.json, referencia las credenciales con nombres ${VAR}; cada desarrollador define el valor en su máquina y ningún secreto entra al repositorio."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#variables"
  },
  {
    id: "2.4-03",
    domain: 2,
    lesson: "2.4",
    scenario: "codegen",
    objective: "MCP server scoping: project-level (.mcp.json) for shared team tooling vs user-level (~/.claude.json) for personal/experimental servers",
    concept: "mcp-scope-placement",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your team is organizing its Claude Code MCP configuration. Everyone needs the Jira and internal API servers; one developer wants to evaluate an experimental code-search server for a week before proposing it to the team. Which placements are correct?",
      es: "Tu equipo está organizando su configuración MCP de Claude Code. Todos necesitan los servidores de Jira y de la API interna; un desarrollador quiere evaluar durante una semana un servidor experimental de búsqueda de código antes de proponerlo al equipo. ¿Qué ubicaciones son correctas?"
    },
    options: [
      {
        en: "Put the Jira and internal API servers in .mcp.json at the repository root, committed to version control.",
        es: "Poner los servidores de Jira y de la API interna en .mcp.json en la raíz del repositorio, bajo control de versiones.",
        correct: true,
        why: {
          en: "Project-level .mcp.json is version-controlled and shared, so everyone who clones or pulls gets the same team servers.",
          es: "El .mcp.json de nivel de proyecto está en control de versiones y es compartido, así que todos los que clonan o hacen pull reciben los mismos servidores del equipo."
        }
      },
      {
        en: "Put the experimental code-search server in that developer's ~/.claude.json.",
        es: "Poner el servidor experimental de búsqueda de código en el ~/.claude.json de ese desarrollador.",
        correct: true,
        why: {
          en: "User-level ~/.claude.json is personal and not shared, which is the place for servers being tried before proposing them.",
          es: "El ~/.claude.json de nivel de usuario es personal y no se comparte: es el lugar para servidores en prueba antes de proponerlos."
        }
      },
      {
        en: "Put the Jira and internal API servers in each developer's ~/.claude.json so that configuration stays out of the repository.",
        es: "Poner los servidores de Jira y de la API interna en el ~/.claude.json de cada desarrollador para que la configuración quede fuera del repositorio.",
        correct: false,
        why: {
          en: "User-level configuration is not shared; each developer would maintain a separate copy and the team's setups would drift apart.",
          es: "La configuración de nivel de usuario no se comparte; cada desarrollador mantendría su propia copia y las configuraciones del equipo se irían separando."
        }
      },
      {
        en: "Put the experimental server in .mcp.json on the main branch so the developer can test it in the real project.",
        es: "Poner el servidor experimental en .mcp.json en la rama principal para que el desarrollador lo pruebe en el proyecto real.",
        correct: false,
        why: {
          en: "Anything in the committed .mcp.json reaches every teammate on their next pull; an unproven server should stay personal until it is proposed.",
          es: "Todo lo que está en el .mcp.json del repositorio llega a cada compañero en su siguiente pull; un servidor sin probar debe quedarse en lo personal hasta que se proponga."
        }
      },
      {
        en: "List all three servers in CLAUDE.md so that Claude Code connects to them when the project loads.",
        es: "Listar los tres servidores en CLAUDE.md para que Claude Code se conecte a ellos al cargar el proyecto.",
        correct: false,
        why: {
          en: "CLAUDE.md holds instructions and context, not MCP server configuration; Claude Code does not connect to servers listed there.",
          es: "CLAUDE.md contiene instrucciones y contexto, no configuración de servidores MCP; Claude Code no se conecta a servidores listados ahí."
        }
      }
    ],
    takeaway: {
      en: "Team-wide servers go in the project's .mcp.json; personal or experimental servers go in ~/.claude.json.",
      es: "Los servidores de todo el equipo van en el .mcp.json del proyecto; los personales o experimentales, en ~/.claude.json."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#alcance"
  },
  {
    id: "2.4-04",
    domain: 2,
    lesson: "2.4",
    scenario: "devprod",
    objective: "That tools from all configured MCP servers are discovered at connection time and available simultaneously to the agent",
    concept: "simultaneous-discovery",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A developer has a GitHub server in the project's .mcp.json and a personal log-search server in ~/.claude.json. Before a debugging session, a teammate says they must first run a command to switch from the project server to the personal one, because the agent can only use one server at a time. Which statement accurately describes how the agent gets these tools?",
      es: "Un desarrollador tiene un servidor de GitHub en el .mcp.json del proyecto y un servidor personal de búsqueda de logs en ~/.claude.json. Antes de una sesión de depuración, un compañero le dice que primero debe ejecutar un comando para cambiar del servidor del proyecto al personal, porque el agente solo puede usar un servidor a la vez. ¿Qué afirmación describe con exactitud cómo obtiene el agente estas tools?"
    },
    options: [
      {
        en: "Tools from both servers are discovered at connection time and are available to the agent simultaneously, with no activation.",
        es: "Las tools de ambos servidores se descubren al conectarse y están disponibles para el agente a la vez, sin ninguna activación.",
        correct: true,
        why: {
          en: "Tools from all configured servers, project and user level, are discovered at connection time and available together; there is no manual activation step.",
          es: "Las tools de todos los servidores configurados, de proyecto y de usuario, se descubren al conectarse y están disponibles juntas; no hay paso de activación manual."
        }
      },
      {
        en: "The project-level .mcp.json takes precedence, so the personal server's tools only load in repositories that have no .mcp.json.",
        es: "El .mcp.json de proyecto tiene prioridad, así que las tools del servidor personal solo se cargan en repositorios que no tienen .mcp.json.",
        correct: false,
        why: {
          en: "Project and user configurations are not mutually exclusive; tools from every configured server are available together.",
          es: "Las configuraciones de proyecto y de usuario no se excluyen entre sí; las tools de todos los servidores configurados están disponibles juntas."
        }
      },
      {
        en: "The agent connects to one server per request and picks which one based on the keywords in the developer's message.",
        es: "El agente se conecta a un servidor por request y elige cuál según las palabras clave del mensaje del desarrollador.",
        correct: false,
        why: {
          en: "There is no per-request server switching; every configured, reachable server's tools are in the agent's tool set at once.",
          es: "No hay cambio de servidor por request; las tools de todos los servidores configurados y accesibles están a la vez en el conjunto de tools del agente."
        }
      },
      {
        en: "Each server's tools have to be enabled with a command at the start of every session before the agent can call them.",
        es: "Las tools de cada servidor se tienen que activar con un comando al inicio de cada sesión antes de que el agente pueda llamarlas.",
        correct: false,
        why: {
          en: "No manual activation is needed: if a server is configured and reachable, its tools appear automatically.",
          es: "No hace falta activación manual: si un servidor está configurado y es accesible, sus tools aparecen solas."
        }
      }
    ],
    takeaway: {
      en: "Tools from all configured MCP servers, project and user level, are discovered at connection time and available together.",
      es: "Las tools de todos los servidores MCP configurados, de proyecto y de usuario, se descubren al conectarse y están disponibles a la vez."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#alcance"
  },
  {
    id: "2.4-05",
    domain: 2,
    lesson: "2.4",
    scenario: "devprod",
    objective: "Enhancing MCP tool descriptions to explain capabilities and outputs in detail, preventing the agent from preferring built-in tools (like Grep) over more capable MCP tools",
    concept: "mcp-description-vs-builtin",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your team added an MCP server with a search_codebase tool that performs semantic, AST-aware search and returns functions with file paths and surrounding code. Its description is 'Searches code.' When engineers ask 'Where do we apply loyalty discounts?', the agent keeps running Grep for literal strings and misses the relevant code. What is the most effective fix?",
      es: "Tu equipo agregó un servidor MCP con una tool search_codebase que hace búsqueda semántica consciente del AST y devuelve funciones con ruta del archivo y código circundante. Su descripción es 'Searches code.' Cuando los ingenieros preguntan 'Where do we apply loyalty discounts?', el agente sigue usando Grep con cadenas literales y no encuentra el código relevante. ¿Cuál es el arreglo más eficaz?"
    },
    options: [
      {
        en: "Expand search_codebase's description to explain its semantic search, what it returns, and when to use it instead of Grep.",
        es: "Ampliar la descripción de search_codebase para explicar su búsqueda semántica, qué devuelve y cuándo usarla en lugar de Grep.",
        correct: true,
        why: {
          en: "Built-in tools like Grep have rich descriptions, so a sparse MCP description loses the comparison. Describing capabilities and outputs lets the model prefer the more capable tool when it fits.",
          es: "Las tools integradas como Grep tienen descripciones ricas, así que una descripción MCP escueta pierde la comparación. Describir capacidades y salidas permite al modelo preferir la tool más capaz cuando encaja."
        }
      },
      {
        en: "Add a system prompt rule that the agent must always use search_codebase and must never use Grep for any code search.",
        es: "Agregar al system prompt una regla de que el agente siempre debe usar search_codebase y nunca Grep para buscar código.",
        correct: false,
        why: {
          en: "The model does not always follow prompt rules, and banning Grep breaks the literal searches it still does best; the agent picks tools from their descriptions.",
          es: "El modelo no siempre sigue las reglas del prompt, y prohibir Grep rompe las búsquedas literales que sigue haciendo mejor; el agente elige tools por sus descripciones."
        }
      },
      {
        en: "Remove Grep from the agent's allowed tools so that search_codebase becomes the only code search option it has left.",
        es: "Quitar Grep de las tools permitidas del agente para que search_codebase sea la única opción de búsqueda de código que le quede.",
        correct: false,
        why: {
          en: "Removing a built-in tool breaks work it still does well, such as exact-string and error-message searches, and leaves the sparse description unfixed.",
          es: "Quitar una tool integrada rompe trabajo que todavía hace bien, como búsquedas de texto exacto o de mensajes de error, y deja sin arreglar la descripción escueta."
        }
      },
      {
        en: "Rename search_codebase to grep_semantic so the model associates it with the built-in tool it already tends to prefer.",
        es: "Renombrar search_codebase como grep_semantic para que el modelo la asocie con la tool integrada que ya tiende a preferir.",
        correct: false,
        why: {
          en: "Borrowing Grep's identity blurs the boundary between the two tools; the model needs a description of capabilities and outputs.",
          es: "Tomar prestada la identidad de Grep desdibuja la frontera entre las dos tools; el modelo necesita una descripción de capacidades y salidas."
        }
      }
    ],
    takeaway: {
      en: "A sparse MCP description loses to richly described built-ins; describe capabilities, outputs and when to prefer the MCP tool.",
      es: "Una descripción MCP escueta pierde frente a las tools integradas bien descritas; describe capacidades, salidas y cuándo preferir la tool MCP."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#descripciones"
  },
  {
    id: "2.4-06",
    domain: 2,
    lesson: "2.4",
    scenario: "devprod",
    objective: "MCP resources as a mechanism for exposing content catalogs (e.g., issue summaries, documentation hierarchies, database schemas) to reduce exploratory tool calls",
    concept: "mcp-resources-catalog",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your agent connects to an MCP server for a legacy billing database. Before almost every query it calls list_tables and then describe_table once per table, spending seven tool calls just to learn what data exists before running the one query it needs. What is the most effective way to give the agent this visibility?",
      es: "Tu agente se conecta a un servidor MCP de una base de facturación legacy. Antes de casi cada consulta llama a list_tables y luego a describe_table una vez por tabla: gasta siete llamadas a tools solo para saber qué datos existen antes de ejecutar la única consulta que necesita. ¿Cuál es la forma más eficaz de darle al agente esa visibilidad?"
    },
    options: [
      {
        en: "Expose the database schema as an MCP resource, so the agent sees tables, columns and relationships without exploring.",
        es: "Exponer el schema de la base de datos como MCP resource, para que el agente vea tablas, columnas y relaciones sin explorar.",
        correct: true,
        why: {
          en: "MCP resources expose content catalogs such as database schemas so the agent knows what data exists without exploratory tool calls.",
          es: "Los MCP resources exponen catálogos de contenido, como schemas de bases de datos, para que el agente sepa qué datos hay sin llamadas exploratorias a tools."
        }
      },
      {
        en: "Merge list_tables and describe_table into a single explore_database tool that returns every table's details in one call.",
        es: "Fusionar list_tables y describe_table en una sola tool explore_database que devuelva los detalles de todas las tablas en una llamada.",
        correct: false,
        why: {
          en: "This still spends a tool call on exploration before queries; a resource makes the catalog visible without calling a tool at all.",
          es: "Esto sigue gastando una llamada a tool en explorar antes de consultar; un resource hace visible el catálogo sin llamar a ninguna tool."
        }
      },
      {
        en: "Add a system prompt instruction telling the agent to skip exploration and infer table names from the user's request.",
        es: "Agregar al system prompt una instrucción de saltarse la exploración e inferir los nombres de las tablas a partir de la petición del usuario.",
        correct: false,
        why: {
          en: "Guessing table names produces failed or wrong queries; the agent needs real visibility into the schema.",
          es: "Adivinar nombres de tablas produce consultas fallidas o incorrectas; el agente necesita visibilidad real del schema."
        }
      },
      {
        en: "Cache describe_table responses inside the MCP server so that repeated calls return faster during the same session.",
        es: "Guardar en caché dentro del servidor MCP las respuestas de describe_table para que las llamadas repetidas vuelvan más rápido en la misma sesión.",
        correct: false,
        why: {
          en: "Caching makes the calls faster but does not remove them; the agent still explores table by table.",
          es: "La caché acelera las llamadas, pero no las elimina; el agente sigue explorando tabla por tabla."
        }
      }
    ],
    takeaway: {
      en: "Expose content catalogs such as schemas as MCP resources so agents see what data exists without exploratory tool calls.",
      es: "Expón catálogos de contenido, como schemas, como MCP resources para que el agente vea qué datos hay sin llamadas exploratorias."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#recursos"
  },
  {
    id: "2.4-07",
    domain: 2,
    lesson: "2.4",
    scenario: "devprod",
    objective: "Choosing existing community MCP servers over custom implementations for standard integrations (e.g., Jira), reserving custom servers for team-specific workflows",
    concept: "build-vs-use",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your developer productivity agent needs three integrations: GitHub, Slack, and the company's proprietary deployment system, which is internal and has no community MCP server. Engineering time is limited. Which plan best follows the recommended approach?",
      es: "Tu agente de productividad necesita tres integraciones: GitHub, Slack y el sistema de despliegue propietario de la empresa, que es interno y no tiene servidor MCP de la comunidad. El tiempo de ingeniería es limitado. ¿Qué plan sigue mejor el enfoque recomendado?"
    },
    options: [
      {
        en: "Use maintained community servers for GitHub and Slack, and build a custom server only for the deployment system.",
        es: "Usar servidores de la comunidad mantenidos para GitHub y Slack, y construir un servidor propio solo para el sistema de despliegue.",
        correct: true,
        why: {
          en: "Standard integrations go to community servers; a proprietary internal system without a community server is exactly when a custom server is justified.",
          es: "Las integraciones estándar van con servidores de la comunidad; un sistema interno propietario sin servidor de la comunidad es justo cuando se justifica uno propio."
        }
      },
      {
        en: "Build custom servers for all three so that the team controls every endpoint and all integrations share one consistent design.",
        es: "Construir servidores propios para los tres, para que el equipo controle cada endpoint y todas las integraciones compartan un mismo diseño.",
        correct: false,
        why: {
          en: "Building standard integrations from scratch adds development and maintenance cost that community servers already cover.",
          es: "Construir desde cero integraciones estándar agrega costo de desarrollo y mantenimiento que los servidores de la comunidad ya cubren."
        }
      },
      {
        en: "Use community servers for GitHub and Slack, and call the deployment system through ad-hoc Bash commands instead of MCP.",
        es: "Usar servidores de la comunidad para GitHub y Slack, y llamar al sistema de despliegue con comandos Bash improvisados en lugar de MCP.",
        correct: false,
        why: {
          en: "Ad-hoc shell calls lose tool descriptions, structured responses and error metadata; a proprietary system with no community server is the case for a custom server.",
          es: "Las llamadas de shell improvisadas pierden descripciones de tools, respuestas estructuradas y metadatos de error; un sistema propietario sin servidor de la comunidad es el caso para uno propio."
        }
      },
      {
        en: "Wait for a community server for the deployment system and use only GitHub and Slack in the meantime.",
        es: "Esperar a que exista un servidor de la comunidad para el sistema de despliegue y usar solo GitHub y Slack mientras tanto.",
        correct: false,
        why: {
          en: "A proprietary internal system may never get a community server; this is the case the custom-server exception exists for.",
          es: "Un sistema interno propietario quizá nunca tenga servidor de la comunidad; es justo el caso para el que existe la excepción de construir uno propio."
        }
      }
    ],
    takeaway: {
      en: "Community servers for standard integrations; custom servers for proprietary systems or team-specific workflows they can't handle.",
      es: "Servidores de la comunidad para integraciones estándar; servidores propios para sistemas propietarios o flujos del equipo que no cubren."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#construir-usar"
  },
  {
    id: "2.4-08",
    domain: 2,
    lesson: "2.4",
    scenario: "devprod",
    objective: "Exposing content catalogs as MCP resources to give agents visibility into available data without requiring exploratory tool calls",
    concept: "resources-vs-tools",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "You are designing an MCP server for your team's internal documentation. Agents should know which documents exist and how they are organized, and they should be able to create and update pages. Today the agent calls search_docs repeatedly just to find out which sections exist. Which design best fits MCP's model?",
      es: "Estás diseñando un servidor MCP para la documentación interna de tu equipo. Los agentes deben saber qué documentos existen y cómo están organizados, y deben poder crear y actualizar páginas. Hoy el agente llama a search_docs una y otra vez solo para averiguar qué secciones hay. ¿Qué diseño encaja mejor con el modelo de MCP?"
    },
    options: [
      {
        en: "Expose the documentation hierarchy as a resource, and keep page creation and updates as tools.",
        es: "Exponer la jerarquía de la documentación como resource y dejar la creación y la actualización de páginas como tools.",
        correct: true,
        why: {
          en: "Resources show agents what data is available; tools let them act on it. A hierarchy resource removes the exploratory search_docs calls.",
          es: "Los resources muestran al agente qué datos hay; las tools le permiten actuar sobre ellos. Un resource con la jerarquía elimina las llamadas exploratorias a search_docs."
        }
      },
      {
        en: "Expose the create and update operations as resources, and the documentation hierarchy as a list_sections tool.",
        es: "Exponer las operaciones de crear y actualizar como resources, y la jerarquía de la documentación como una tool list_sections.",
        correct: false,
        why: {
          en: "This inverts the model: resources expose content catalogs, and tools perform actions.",
          es: "Esto invierte el modelo: los resources exponen catálogos de contenido y las tools ejecutan acciones."
        }
      },
      {
        en: "Expose everything as tools and expand search_docs' description so that the agent learns to search more efficiently.",
        es: "Exponer todo como tools y ampliar la descripción de search_docs para que el agente aprenda a buscar con más eficiencia.",
        correct: false,
        why: {
          en: "A better description does not remove exploratory calls; a catalog the agent needs up front is what resources are for.",
          es: "Una mejor descripción no elimina las llamadas exploratorias; un catálogo que el agente necesita de antemano es justo para lo que sirven los resources."
        }
      },
      {
        en: "Embed the full text of every page in the system prompt so that the agent never needs to explore or search.",
        es: "Incluir el texto completo de cada página en el system prompt para que el agente nunca tenga que explorar ni buscar.",
        correct: false,
        why: {
          en: "Loading all content into the prompt wastes context and goes stale; a catalog resource gives visibility without loading every page.",
          es: "Cargar todo el contenido en el prompt desperdicia contexto y se desactualiza; un resource con el catálogo da visibilidad sin cargar cada página."
        }
      }
    ],
    takeaway: {
      en: "Resources show agents what data is available; tools let them act on it.",
      es: "Los resources muestran al agente qué datos hay; las tools le permiten actuar sobre ellos."
    },
    ref: "2-tool-design-mcp/2-4-mcp-server-integration.html#recursos"
  }
);

// ===== Lección 2.5 · Built-in Tools =====
window.CCARF_BANK.push(
  {
    id: "2.5-01",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "Selecting Grep for searching code content across a codebase (e.g., finding all callers of a function, locating error messages)",
    concept: "grep-then-glob",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A developer needs every file that calls the deprecated function processLegacyOrder(), and the test files for those callers. The repository has several thousand source files and the project's settings do not allow Bash. Which tool sequence is correct?",
      es: "Un desarrollador necesita todos los archivos que llaman a la función obsoleta processLegacyOrder() y los archivos de test de esos llamadores. El repositorio tiene varios miles de archivos fuente y la configuración del proyecto no permite Bash. ¿Qué secuencia de tools es la correcta?"
    },
    options: [
      {
        en: "Glob for '*processLegacyOrder*' to find the callers, then Grep the results to find the matching test files.",
        es: "Glob de '*processLegacyOrder*' para encontrar a los llamadores y luego Grep sobre los resultados para encontrar los archivos de test correspondientes.",
        correct: false,
        why: {
          en: "Glob matches file paths, not contents, so it cannot find callers of a function; it would only find files named after the function, which is unlikely.",
          es: "Glob compara rutas de archivos, no su contenido, así que no puede encontrar a quienes llaman a una función; solo encontraría archivos con el nombre de la función, lo cual es poco probable."
        }
      },
      {
        en: "Read every source file to look for the function calls, then Read every test file to confirm the callers.",
        es: "Read de cada archivo fuente para buscar las llamadas a la función y luego Read de cada archivo de test para confirmar los llamadores.",
        correct: false,
        why: {
          en: "Reading every file cannot work in a repository of several thousand files: it spends tokens on irrelevant files, which the exam guide warns against.",
          es: "Leer cada archivo no puede funcionar en un repositorio de varios miles de archivos: gasta tokens en archivos irrelevantes, y la guía del examen advierte contra ello."
        }
      },
      {
        en: "Grep for 'processLegacyOrder' to find the callers, then Glob to find their test files by name.",
        es: "Grep de 'processLegacyOrder' para encontrar a los llamadores y luego Glob para encontrar sus archivos de test por nombre.",
        correct: true,
        why: {
          en: "Grep searches file contents, which is right for finding callers of a function. Glob matches paths, which is right for finding test files by a naming pattern such as **/*.test.tsx. This is the optimal two-step sequence.",
          es: "Grep busca en el contenido de los archivos, lo correcto para encontrar a quienes llaman a una función. Glob compara rutas, lo correcto para encontrar archivos de test por un patrón de nombre como **/*.test.tsx. Es la secuencia óptima de dos pasos."
        }
      },
      {
        en: "Bash with 'find . -name \"*.ts\" | xargs grep processLegacyOrder' for the callers, and again for the tests.",
        es: "Bash con 'find . -name \"*.ts\" | xargs grep processLegacyOrder' para los llamadores, y otra vez para los tests.",
        correct: false,
        why: {
          en: "Bash is not available under the project's settings, as the question states. Grep and Glob are the dedicated tools for content and path searches and need no shell.",
          es: "Bash no está disponible con la configuración del proyecto, como dice la pregunta. Grep y Glob son las tools dedicadas a búsquedas de contenido y de rutas, y no necesitan shell."
        }
      }
    ],
    takeaway: {
      en: "Callers are content: Grep. Test files by name are paths: Glob. Grep first, then Glob.",
      es: "Los llamadores son contenido: Grep. Los tests por nombre son rutas: Glob. Primero Grep, luego Glob."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#practica"
  },
  {
    id: "2.5-02",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "Grep for content search (searching file contents for patterns like function names, error messages, or import statements)",
    concept: "grep-content-search",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "An engineer pastes a production error, 'Refund window expired for order', and asks your agent to find where it is raised in an unfamiliar legacy codebase of about 3,000 files. The agent has Read, Write, Edit, Bash, Grep and Glob. What is the most effective first tool call?",
      es: "Un ingeniero pega un error de producción, 'Refund window expired for order', y le pide a tu agente que encuentre dónde se lanza en un codebase legacy desconocido de unos 3.000 archivos. El agente tiene Read, Write, Edit, Bash, Grep y Glob. ¿Cuál es la primera llamada a tool más eficaz?"
    },
    options: [
      {
        en: "Grep for the literal message text across the codebase to find the file and line where it is raised.",
        es: "Grep del texto literal del mensaje en todo el codebase para encontrar el archivo y la línea donde se lanza.",
        correct: true,
        why: {
          en: "An error message is text inside a file, so a content search with Grep goes straight to where it is raised.",
          es: "Un mensaje de error es texto dentro de un archivo, así que una búsqueda de contenido con Grep va directo a donde se lanza."
        }
      },
      {
        en: "Glob for '**/*refund*' to find refund-related files, then Read each of them until the message turns up.",
        es: "Glob de '**/*refund*' para encontrar archivos relacionados con reembolsos y luego Read de cada uno hasta que aparezca el mensaje.",
        correct: false,
        why: {
          en: "Glob matches names, not contents; the message may live in a file whose name has nothing to do with refunds, and reading each match wastes context.",
          es: "Glob compara nombres, no contenido; el mensaje puede estar en un archivo cuyo nombre no tenga nada que ver con reembolsos, y leer cada coincidencia gasta contexto."
        }
      },
      {
        en: "Read the application's main entry point and follow its imports, file by file, until the message is found.",
        es: "Read del punto de entrada principal de la aplicación y seguir sus imports, archivo por archivo, hasta encontrar el mensaje.",
        correct: false,
        why: {
          en: "Following imports is useful once an entry point is known; starting from main without a search could mean reading much of the codebase.",
          es: "Seguir imports sirve cuando ya se conoce el punto de entrada; empezar por main sin buscar puede obligar a leer buena parte del codebase."
        }
      },
      {
        en: "Read every file under src/ first, so that the agent has full context of the system before it looks for the error.",
        es: "Read de todos los archivos de src/ primero, para que el agente tenga el contexto completo del sistema antes de buscar el error.",
        correct: false,
        why: {
          en: "Reading everything upfront fills the context window with irrelevant files; incremental discovery starts with a targeted search.",
          es: "Leer todo al inicio llena la ventana de contexto de archivos irrelevantes; el descubrimiento incremental empieza con una búsqueda dirigida."
        }
      }
    ],
    takeaway: {
      en: "Error messages, function calls and imports are file contents: search them with Grep.",
      es: "Los mensajes de error, las llamadas a funciones y los imports son contenido: se buscan con Grep."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#grep-glob"
  },
  {
    id: "2.5-03",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "Selecting Glob for finding files matching naming patterns (e.g., **/*.test.tsx)",
    concept: "glob-path-pattern",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Before a React upgrade, an engineer asks the agent to list every component test file in the repository. Test files sit next to their components throughout the tree and always follow the naming pattern Name.test.tsx. Which approach is most appropriate?",
      es: "Antes de actualizar React, un ingeniero le pide al agente que liste todos los archivos de test de componentes del repositorio. Los tests están junto a sus componentes por todo el árbol y siempre siguen el patrón de nombre Nombre.test.tsx. ¿Qué enfoque es el más adecuado?"
    },
    options: [
      {
        en: "Use Glob with the pattern **/*.test.tsx to match the file paths directly.",
        es: "Usar Glob con el patrón **/*.test.tsx para comparar directamente las rutas de los archivos.",
        correct: true,
        why: {
          en: "Finding files by a naming pattern is path matching, which is exactly what Glob does, wherever the files sit in the tree.",
          es: "Encontrar archivos por un patrón de nombre es comparar rutas, justo lo que hace Glob, estén donde estén en el árbol."
        }
      },
      {
        en: "Use Grep for 'describe(' across the repository and keep the files whose names end in .test.tsx.",
        es: "Usar Grep de 'describe(' en todo el repositorio y quedarse con los archivos cuyo nombre termina en .test.tsx.",
        correct: false,
        why: {
          en: "This searches contents to answer a question about names; it can miss tests that don't use describe and adds a needless filtering step.",
          es: "Esto busca en el contenido para responder una pregunta sobre nombres; puede perder tests que no usan describe y agrega un filtrado innecesario."
        }
      },
      {
        en: "Use Grep for the string '.test.tsx' so that every file mentioning a test file is returned.",
        es: "Usar Grep de la cadena '.test.tsx' para que se devuelva cada archivo que mencione un archivo de test.",
        correct: false,
        why: {
          en: "Grep returns files that mention the text, such as configs or imports, not the test files themselves; Glob is built for path patterns.",
          es: "Grep devuelve archivos que mencionan el texto, como configuraciones o imports, no los propios archivos de test; Glob está hecho para patrones de ruta."
        }
      },
      {
        en: "Read the test runner's configuration file, then Read each folder it points to, one at a time.",
        es: "Read del archivo de configuración del test runner y luego Read de cada carpeta que indique, una por una.",
        correct: false,
        why: {
          en: "Reading configuration and folders is slow and wastes context when a single path pattern answers the question.",
          es: "Leer la configuración y las carpetas es lento y gasta contexto cuando un solo patrón de ruta responde la pregunta."
        }
      }
    ],
    takeaway: {
      en: "Finding files by name, extension or folder is path matching: use Glob.",
      es: "Encontrar archivos por nombre, extensión o carpeta es comparar rutas: usa Glob."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#grep-glob"
  },
  {
    id: "2.5-04",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "When Edit fails due to non-unique text matches, using Read + Write as a fallback for reliable file modifications",
    concept: "edit-fallback-read-write",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A generated configuration file contains two byte-for-byte identical blocks, including their surrounding lines. Only the second block's timeout value must change. Edit fails because its anchor matches two locations, and no longer anchor would be unique. Changing both occurrences is not acceptable. What should the agent do?",
      es: "Un archivo de configuración generado contiene dos bloques idénticos byte a byte, incluidas sus líneas de alrededor. Solo debe cambiar el valor de timeout del segundo bloque. Edit falla porque su ancla coincide con dos lugares, y ningún ancla más larga sería única. Cambiar las dos apariciones no es aceptable. ¿Qué debe hacer el agente?"
    },
    options: [
      {
        en: "Read the full file, then Write the complete file back with only the second block changed.",
        es: "Read del archivo completo y luego Write del archivo completo con solo el segundo bloque cambiado.",
        correct: true,
        why: {
          en: "When Edit cannot find a unique anchor, Read + Write is the reliable fallback: the agent loads the whole file and writes the full modified version.",
          es: "Cuando Edit no encuentra un ancla única, Read + Write es el respaldo fiable: el agente carga el archivo entero y escribe la versión completa modificada."
        }
      },
      {
        en: "Run Edit again with replace_all: true, so that the anchor no longer has to match exactly one location.",
        es: "Volver a ejecutar Edit con replace_all: true, para que el ancla ya no tenga que coincidir con un solo lugar.",
        correct: false,
        why: {
          en: "replace_all changes every occurrence, and the scenario requires changing only the second block.",
          es: "replace_all cambia todas las apariciones, y el escenario exige cambiar solo el segundo bloque."
        }
      },
      {
        en: "Retry Edit with the same anchor after a short delay, treating the non-unique match as a temporary failure.",
        es: "Reintentar Edit con la misma ancla tras una breve espera, tratando la coincidencia no única como una falla temporal.",
        correct: false,
        why: {
          en: "The anchor matches two places every time; a non-unique match is a safety check, not a transient error.",
          es: "El ancla coincide con dos lugares cada vez; una coincidencia no única es un mecanismo de seguridad, no un error transitorio."
        }
      },
      {
        en: "Use Glob to locate the second block's line number, then pass that line number to Edit as the target.",
        es: "Usar Glob para ubicar el número de línea del segundo bloque y luego pasarle ese número de línea a Edit como objetivo.",
        correct: false,
        why: {
          en: "Glob matches file paths, not lines inside a file, and Edit selects text by exact matching, not by line number.",
          es: "Glob compara rutas de archivos, no líneas dentro de un archivo, y Edit selecciona texto por coincidencia exacta, no por número de línea."
        }
      }
    ],
    takeaway: {
      en: "When Edit cannot find a unique anchor, fall back to Read + Write for a reliable modification.",
      es: "Cuando Edit no encuentra un ancla única, el respaldo es Read + Write para modificar el archivo de forma fiable."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#read-write-edit"
  },
  {
    id: "2.5-05",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "Read/Write for full file operations; Edit for targeted modifications using unique text matching",
    concept: "edit-default",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your agent renames a parameter across 40 large source files. For each file it reads the whole file and writes the whole file back, even when only one line changes, and it runs out of context halfway through the task. Each line to change is unique within its file. What is the most effective change?",
      es: "Tu agente renombra un parámetro en 40 archivos fuente grandes. En cada archivo lee el archivo entero y lo vuelve a escribir entero, aunque solo cambie una línea, y se queda sin contexto a mitad de la tarea. Cada línea a cambiar es única dentro de su archivo. ¿Cuál es el cambio más eficaz?"
    },
    options: [
      {
        en: "Use Edit for each change with a unique anchor, keeping Read + Write as the fallback when no unique anchor exists.",
        es: "Usar Edit para cada cambio con un ancla única y dejar Read + Write como respaldo cuando no exista un ancla única.",
        correct: true,
        why: {
          en: "Edit changes only the targeted text and uses far less context; Read + Write is the fallback, not the default.",
          es: "Edit cambia solo el texto objetivo y usa mucho menos contexto; Read + Write es el respaldo, no lo habitual."
        }
      },
      {
        en: "Use Bash with sed to rewrite all 40 files in a single command, so the agent never has to load any file contents.",
        es: "Usar Bash con sed para reescribir los 40 archivos en un solo comando, para que el agente nunca tenga que cargar contenido.",
        correct: false,
        why: {
          en: "A blind shell substitution skips the exact-match safety Edit provides and can change text it should not; Edit is the dedicated tool for targeted changes.",
          es: "Una sustitución a ciegas por shell se salta la seguridad de coincidencia exacta de Edit y puede cambiar texto que no debía; Edit es la tool dedicada a cambios puntuales."
        }
      },
      {
        en: "Use Write without reading first, regenerating each file from what the agent remembers of its contents.",
        es: "Usar Write sin leer antes, regenerando cada archivo a partir de lo que el agente recuerda de su contenido.",
        correct: false,
        why: {
          en: "Writing without reading risks overwriting code the agent does not remember; it is not a reliable modification.",
          es: "Escribir sin leer arriesga sobrescribir código que el agente no recuerda; no es una modificación fiable."
        }
      },
      {
        en: "Keep Read + Write but split the task across several sessions so that each one stays within the context window.",
        es: "Mantener Read + Write pero repartir la tarea en varias sesiones para que cada una quepa en la ventana de contexto.",
        correct: false,
        why: {
          en: "This spreads the waste across sessions instead of removing it; Edit touches only the target text.",
          es: "Esto reparte el desperdicio entre sesiones en lugar de eliminarlo; Edit solo toca el texto objetivo."
        }
      }
    ],
    takeaway: {
      en: "Edit is the default for targeted changes; Read + Write is the fallback, not the standard.",
      es: "Edit es la opción por defecto para cambios puntuales; Read + Write es el respaldo, no lo estándar."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#trampas"
  },
  {
    id: "2.5-06",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "Building codebase understanding incrementally: starting with Grep to find entry points, then using Read to follow imports and trace flows, rather than reading all files upfront",
    concept: "incremental-exploration",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "An engineer new to a 200-file legacy order service asks the agent to explain how a refund moves from the API endpoint to the payment gateway. The agent's first plan is to read all 200 files to 'understand the project' before answering. Which approach is most effective?",
      es: "Un ingeniero nuevo en un servicio legacy de pedidos de 200 archivos le pide al agente que explique cómo viaja un reembolso desde el endpoint de la API hasta la pasarela de pago. El primer plan del agente es leer los 200 archivos para \"entender el proyecto\" antes de responder. ¿Qué enfoque es el más eficaz?"
    },
    options: [
      {
        en: "Grep for the refund endpoint, Read that file, then follow its imports and read further files only as needed.",
        es: "Grep del endpoint de reembolsos, Read de ese archivo y luego seguir sus imports, leyendo más archivos solo si hace falta.",
        correct: true,
        why: {
          en: "Incremental discovery spends context only on files that matter: Grep finds the entry point, and Read follows the flow from there.",
          es: "El descubrimiento incremental solo gasta contexto en los archivos que importan: Grep encuentra el punto de entrada y Read sigue el flujo desde ahí."
        }
      },
      {
        en: "Read all 200 files as planned, then write a summary of each so later questions can be answered from the summaries.",
        es: "Leer los 200 archivos como estaba previsto y escribir un resumen de cada uno para responder preguntas posteriores con los resúmenes.",
        correct: false,
        why: {
          en: "Reading everything upfront fills the context with files unrelated to refunds; summarizing them does not undo that waste.",
          es: "Leer todo al inicio llena el contexto de archivos que no tienen que ver con reembolsos; resumirlos no deshace ese desperdicio."
        }
      },
      {
        en: "Glob for every .ts file in the service, then Read them in alphabetical order until the refund flow becomes clear.",
        es: "Glob de todos los archivos .ts del servicio y luego Read en orden alfabético hasta que el flujo de reembolsos quede claro.",
        correct: false,
        why: {
          en: "Alphabetical reading has no connection to the flow; it is reading everything upfront in disguise.",
          es: "Leer en orden alfabético no tiene relación con el flujo; es leer todo al inicio con otro nombre."
        }
      },
      {
        en: "Read only the files in the largest directory, on the assumption that the core refund logic must live there.",
        es: "Leer solo los archivos del directorio más grande, suponiendo que la lógica principal de reembolsos debe estar ahí.",
        correct: false,
        why: {
          en: "Directory size is a guess, not evidence; incremental discovery reads a file only when a search or an import gives a reason.",
          es: "El tamaño de un directorio es una suposición, no una evidencia; el descubrimiento incremental lee un archivo solo cuando una búsqueda o un import da un motivo."
        }
      }
    ],
    takeaway: {
      en: "Explore incrementally: Grep for the entry point, Read to follow imports, and read more only when there's a reason.",
      es: "Explora de forma incremental: Grep para el punto de entrada, Read para seguir los imports, y lee más solo cuando haya motivo."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#incremental"
  },
  {
    id: "2.5-07",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "Tracing function usage across wrapper modules by first identifying all exported names, then searching for each name across the codebase",
    concept: "wrapper-tracing",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Before deprecating processOrder, the agent greps for 'processOrder' and finds its definition in orders.ts, two consumers, and one line in the barrel file utils/index.ts. The team knows of at least three more consumers whose files never mention processOrder. What should the agent do next?",
      es: "Antes de declarar obsoleta processOrder, el agente hace Grep de 'processOrder' y encuentra su definición en orders.ts, dos consumidores y una línea en el barrel file utils/index.ts. El equipo sabe de al menos tres consumidores más cuyos archivos nunca mencionan processOrder. ¿Qué debe hacer el agente a continuación?"
    },
    options: [
      {
        en: "Read utils/index.ts to find the name it re-exports processOrder under, then Grep for that name across the codebase.",
        es: "Read de utils/index.ts para encontrar el nombre con el que re-exporta processOrder y luego Grep de ese nombre en todo el codebase.",
        correct: true,
        why: {
          en: "Consumers that import through a wrapper use the exported alias, so the agent identifies every exported name and greps for each one.",
          es: "Los consumidores que importan a través de un wrapper usan el alias exportado, así que el agente identifica cada nombre exportado y hace Grep de cada uno."
        }
      },
      {
        en: "Glob for files named '*processOrder*' to catch the consumers whose file paths include the function's name.",
        es: "Glob de archivos llamados '*processOrder*' para encontrar a los consumidores cuya ruta incluya el nombre de la función.",
        correct: false,
        why: {
          en: "Consumers are identified by their imports, which are contents; their file names say nothing about what they call.",
          es: "A los consumidores se los identifica por sus imports, que son contenido; sus nombres de archivo no dicen nada de lo que llaman."
        }
      },
      {
        en: "Run the same Grep again with case-insensitive matching to catch the spelling variants of processOrder.",
        es: "Repetir el mismo Grep sin distinguir mayúsculas para encontrar variantes de escritura de processOrder.",
        correct: false,
        why: {
          en: "The missing consumers use a different name entirely, so no variant of 'processOrder' appears in their files.",
          es: "Los consumidores que faltan usan un nombre totalmente distinto, así que ninguna variante de 'processOrder' aparece en sus archivos."
        }
      },
      {
        en: "Read every file that imports anything from utils to check by hand whether it ends up calling processOrder.",
        es: "Read de cada archivo que importe algo de utils para comprobar a mano si termina llamando a processOrder.",
        correct: false,
        why: {
          en: "This reads many unrelated files; finding the exported alias and grepping for it finds exactly the consumers.",
          es: "Esto lee muchos archivos que no vienen al caso; encontrar el alias exportado y hacer Grep de él encuentra justo a los consumidores."
        }
      }
    ],
    takeaway: {
      en: "To trace usage through wrappers or barrel files, identify every exported name, then Grep for each one.",
      es: "Para rastrear el uso a través de wrappers o barrel files, identifica cada nombre exportado y haz Grep de cada uno."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#wrappers"
  },
  {
    id: "2.5-08",
    domain: 2,
    lesson: "2.5",
    scenario: "devprod",
    objective: "Glob for file path pattern matching (finding files by name or extension patterns)",
    concept: "grep-vs-glob",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "While onboarding to a legacy monorepo, an engineer asks the agent for several lookups before starting a refactor. Which of these lookups are best handled with Glob rather than Grep?",
      es: "Mientras se incorpora a un monorepo legacy, un ingeniero le pide al agente varias búsquedas antes de empezar una refactorización. ¿Cuáles de estas búsquedas se resuelven mejor con Glob que con Grep?"
    },
    options: [
      {
        en: "Find every configuration file named config.* in any directory.",
        es: "Encontrar todos los archivos de configuración llamados config.* en cualquier directorio.",
        correct: true,
        why: {
          en: "This is a file name pattern (**/config.*), which is path matching: Glob.",
          es: "Es un patrón de nombre de archivo (**/config.*), es decir, comparar rutas: Glob."
        }
      },
      {
        en: "List all TypeScript files under src/orders/, including subfolders.",
        es: "Listar todos los archivos TypeScript de src/orders/, incluidas las subcarpetas.",
        correct: true,
        why: {
          en: "A folder plus an extension (src/orders/**/*.ts) is a path pattern: Glob.",
          es: "Una carpeta más una extensión (src/orders/**/*.ts) es un patrón de ruta: Glob."
        }
      },
      {
        en: "Find every file that imports from 'utils/auth'.",
        es: "Encontrar todos los archivos que importan desde 'utils/auth'.",
        correct: false,
        why: {
          en: "Import statements are file contents, so Grep is the right tool.",
          es: "Las sentencias import son contenido de los archivos, así que la tool correcta es Grep."
        }
      },
      {
        en: "Locate where the message 'Payment declined' is defined.",
        es: "Ubicar dónde se define el mensaje 'Payment declined'.",
        correct: false,
        why: {
          en: "An error message is text inside a file; Grep searches contents.",
          es: "Un mensaje de error es texto dentro de un archivo; Grep busca en el contenido."
        }
      },
      {
        en: "Find all callers of the calculateTax function.",
        es: "Encontrar a todos los que llaman a la función calculateTax.",
        correct: false,
        why: {
          en: "Calls are content inside files; Glob cannot see them because a path says nothing about what a file calls.",
          es: "Las llamadas son contenido dentro de los archivos; Glob no las ve porque una ruta no dice nada de lo que llama un archivo."
        }
      }
    ],
    takeaway: {
      en: "Glob matches paths (names, extensions, folders); Grep searches contents (calls, messages, imports).",
      es: "Glob compara rutas (nombres, extensiones, carpetas); Grep busca en el contenido (llamadas, mensajes, imports)."
    },
    ref: "2-tool-design-mcp/2-5-built-in-tools.html#grep-glob"
  }
);

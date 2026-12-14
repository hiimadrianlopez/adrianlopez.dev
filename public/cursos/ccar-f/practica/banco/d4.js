// Banco CCAR-F · Dominio 4 · Prompt Engineering & Structured Output
window.CCARF_BANK = window.CCARF_BANK || [];

// Lección 4.1 · System Prompts with Explicit Criteria
window.CCARF_BANK.push(
  {
    id: "4.1-01",
    domain: 4,
    lesson: "4.1",
    scenario: "ci",
    objective: "Temporarily disabling high false-positive categories to restore developer trust while improving prompts for those categories",
    concept: "disable-noisy-category",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A CI code review pipeline has a 40% false-positive rate on \"documentation mismatch\" findings, and developers now ignore every category. Asking the model to report only high-confidence findings changed nothing. What is the most effective fix?",
      es: "Un pipeline de revisión de código en CI tiene una tasa de falsos positivos del 40% en los hallazgos de \"documentation mismatch\" (desajuste entre documentación y código), y los desarrolladores ahora ignoran todas las categorías. Pedirle al modelo que reporte solo hallazgos de alta confianza no cambió nada. ¿Cuál es la solución más eficaz?"
    },
    options: [
      {
        en: "Add \"only report high-confidence documentation issues\" to the documentation section of the system prompt.",
        es: "Añadir \"only report high-confidence documentation issues\" (reporta solo problemas de documentación de alta confianza) a la sección de documentación del system prompt.",
        correct: false,
        why: {
          en: "The stem says an instruction of this kind was already tried and changed nothing. Vague confidence instructions do not improve precision, because the model has no concrete definition of \"high confidence\" to act on.",
          es: "El enunciado dice que una instrucción de este tipo ya se probó y no cambió nada. Las instrucciones vagas sobre confianza no mejoran la precisión, porque el modelo no tiene una definición concreta de \"alta confianza\" sobre la que actuar."
        }
      },
      {
        en: "Add a second model pass that independently verifies each documentation finding before it is posted to the pull request.",
        es: "Añadir una segunda pasada de un modelo que verifique de forma independiente cada hallazgo de documentación antes de publicarlo en el pull request.",
        correct: false,
        why: {
          en: "A second pass doubles the model calls per review and, working from the same criteria, inherits the same false positives. The criteria have to be fixed first.",
          es: "Una segunda pasada duplica las llamadas al modelo por revisión y, con los mismos criterios, hereda los mismos falsos positivos. Primero hay que arreglar los criterios."
        }
      },
      {
        en: "Temporarily disable the documentation mismatch category while refining its prompts with explicit criteria and code examples.",
        es: "Desactivar temporalmente la categoría de documentation mismatch mientras se refinan sus prompts con criterios explícitos y ejemplos de código.",
        correct: true,
        why: {
          en: "Pausing the noisy category immediately restores trust in the categories that work, while you iterate on the failing one with specific criteria and re-enable it once its precision improves.",
          es: "Pausar la categoría ruidosa restablece de inmediato la confianza en las categorías que funcionan, mientras se itera sobre la que falla con criterios específicos y se reactiva cuando mejore su precisión."
        }
      },
      {
        en: "Move the review to a larger, more capable model and keep the current prompt and categories unchanged.",
        es: "Pasar la revisión a un modelo más grande y capaz, y mantener sin cambios el prompt y las categorías actuales.",
        correct: false,
        why: {
          en: "A larger model given the same vague criteria produces the same false positives at a higher cost. The problem is the criteria, and no model can fix criteria it never received.",
          es: "Un modelo más grande con los mismos criterios vagos produce los mismos falsos positivos a mayor costo. El problema son los criterios, y ningún modelo puede arreglar criterios que nunca recibió."
        }
      }
    ],
    takeaway: {
      en: "When one category is noisy, pause it to protect trust in the rest, fix its criteria with code examples, then re-enable it.",
      es: "Si una categoría genera ruido, páusala para proteger la confianza en las demás, corrige sus criterios con ejemplos de código y luego reactívala."
    },
    ref: "4-prompt-engineering/4-1-system-prompts.html#practica"
  },
  {
    id: "4.1-02",
    domain: 4,
    lesson: "4.1",
    scenario: "ci",
    objective: "The importance of explicit criteria over vague instructions (e.g., \"flag comments only when claimed behavior contradicts actual code behavior\" vs \"check that comments are accurate\")",
    concept: "comment-contradiction-criterion",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your automated PR reviewer uses the instruction \"Check that code comments are accurate.\" Developers complain that most comment findings are about typos, terse wording, or comments that omit minor details, while the few comments that actually misdescribe the code get lost in the noise. Which prompt change would most improve the precision of comment findings?",
      es: "Tu revisor automático de PR usa la instrucción \"Check that code comments are accurate\" (comprueba que los comentarios del código sean precisos). Los desarrolladores se quejan de que la mayoría de los hallazgos sobre comentarios son por erratas, redacción escueta o comentarios que omiten detalles menores, mientras que los pocos comentarios que de verdad describen mal el código se pierden entre el ruido. ¿Qué cambio en el prompt mejoraría más la precisión de los hallazgos sobre comentarios?"
    },
    options: [
      {
        en: "Ask the model to flag only the comment issues it is highly confident about.",
        es: "Pedirle al modelo que marque solo los problemas de comentarios de los que esté muy seguro.",
        correct: false,
        why: {
          en: "\"Highly confident\" is a subjective threshold the model cannot calibrate, and its self-reported confidence is poorly calibrated. It still has no rule for what counts as a comment problem.",
          es: "\"Muy seguro\" es un umbral subjetivo que el modelo no puede calibrar, y su confianza autodeclarada está mal calibrada. Sigue sin tener una regla sobre qué cuenta como problema de un comentario."
        }
      },
      {
        en: "Ask the model to be thorough and check every comment for both accuracy and completeness.",
        es: "Pedirle al modelo que sea minucioso y revise cada comentario tanto por su precisión como por su exhaustividad.",
        correct: false,
        why: {
          en: "This makes the vague instruction even broader: \"completeness\" invites more findings about missing details, increasing the false positives developers already complain about.",
          es: "Hace aún más amplia la instrucción vaga: la \"exhaustividad\" invita a más hallazgos sobre detalles omitidos y aumenta los falsos positivos de los que ya se quejan los desarrolladores."
        }
      },
      {
        en: "Flag a comment only when the behavior it claims contradicts what the code actually does.",
        es: "Marcar un comentario solo cuando el comportamiento que afirma contradice lo que el código hace en realidad.",
        correct: true,
        why: {
          en: "This gives the model a concrete, checkable trigger and excludes typos and terse wording by definition. It is exactly the explicit criterion the exam contrasts with \"check that comments are accurate.\"",
          es: "Le da al modelo un disparador concreto y comprobable, y excluye por definición las erratas y la redacción escueta. Es justo el criterio explícito que el examen contrapone a \"check that comments are accurate\"."
        }
      },
      {
        en: "Keep the instruction but label every comment finding as minor severity by default.",
        es: "Mantener la instrucción, pero etiquetar por defecto cada hallazgo de comentarios con severidad minor.",
        correct: false,
        why: {
          en: "Downgrading severity changes how findings are displayed, not whether they are correct. The same false positives still reach developers and erode their trust.",
          es: "Bajar la severidad cambia cómo se muestran los hallazgos, no si son correctos. Los mismos falsos positivos siguen llegando a los desarrolladores y erosionando su confianza."
        }
      }
    ],
    takeaway: {
      en: "Explicit criteria name a checkable trigger (claimed behavior contradicts actual behavior); vague goals like \"accurate\" do not.",
      es: "Los criterios explícitos nombran un disparador comprobable (el comportamiento afirmado contradice el real); los objetivos vagos como \"preciso\" no."
    },
    ref: "4-prompt-engineering/4-1-system-prompts.html#criterios"
  },
  {
    id: "4.1-03",
    domain: 4,
    lesson: "4.1",
    scenario: "ci",
    objective: "How general instructions like \"be conservative\" or \"only report high-confidence findings\" fail to improve precision compared to specific categorical criteria",
    concept: "vague-instructions-fail",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your CI review prompt reads: \"Review this code. Be conservative. Only report high-confidence findings.\" Reports still mix real bugs with complaints about quote style, import order, and a naming convention your team adopted on purpose, and re-running the same PR sometimes flags different issues. What is the most effective change to the prompt?",
      es: "El prompt de revisión de tu CI dice: \"Review this code. Be conservative. Only report high-confidence findings.\" Los reportes siguen mezclando bugs reales con quejas sobre el estilo de las comillas, el orden de los imports y una convención de nombres que tu equipo adoptó a propósito, y al volver a ejecutar el mismo PR a veces marca problemas distintos. ¿Cuál es el cambio más eficaz en el prompt?"
    },
    options: [
      {
        en: "Strengthen the wording to \"Be extremely conservative\" and mark the instruction as IMPORTANT in capitals.",
        es: "Reforzar la redacción con \"Be extremely conservative\" y marcar la instrucción como IMPORTANT en mayúsculas.",
        correct: false,
        why: {
          en: "Emphasis does not create a rule. \"Conservative\" still means different things in different contexts, so the model has nothing more concrete to act on.",
          es: "El énfasis no crea una regla. \"Conservador\" sigue significando cosas distintas según el contexto, así que el modelo no tiene nada más concreto sobre lo que actuar."
        }
      },
      {
        en: "Have the model rate each finding from 1 to 10 and automatically discard every finding it rates below 8 before posting.",
        es: "Hacer que el modelo califique cada hallazgo del 1 al 10 y descartar automáticamente, antes de publicar, todo hallazgo que califique por debajo de 8.",
        correct: false,
        why: {
          en: "This is confidence-based filtering. Self-reported confidence is poorly calibrated, so it drops some real bugs and keeps some confidently stated style complaints.",
          es: "Es filtrado basado en confianza. La confianza autodeclarada está mal calibrada, así que descarta algunos bugs reales y conserva algunas quejas de estilo hechas con seguridad."
        }
      },
      {
        en: "Set the temperature to 0 so that repeated runs on the same pull request always return an identical set of findings.",
        es: "Poner la temperatura en 0 para que las ejecuciones repetidas sobre el mismo pull request devuelvan siempre el mismo conjunto de hallazgos.",
        correct: false,
        why: {
          en: "Lower temperature may make outputs more repeatable, but it does not tell the model that style and local patterns are out of scope, so the false positives remain.",
          es: "Bajar la temperatura puede hacer más repetible la salida, pero no le dice al modelo que el estilo y los patrones locales quedan fuera del alcance, así que los falsos positivos siguen ahí."
        }
      },
      {
        en: "Replace the adjectives with categories: report bugs and security issues; skip minor style and local team patterns.",
        es: "Sustituir los adjetivos por categorías: reportar bugs y problemas de seguridad; omitir el estilo menor y los patrones locales del equipo.",
        correct: true,
        why: {
          en: "Categorical criteria tell the model exactly what to flag and what to skip, which removes the ambiguity behind both the style noise and the run-to-run inconsistency.",
          es: "Los criterios categóricos le dicen al modelo exactamente qué marcar y qué omitir, lo que elimina la ambigüedad que hay detrás tanto del ruido de estilo como de la inconsistencia entre ejecuciones."
        }
      }
    ],
    takeaway: {
      en: "Adjectives like \"conservative\" give the model nothing to apply; name what to report and what to skip.",
      es: "Adjetivos como \"conservador\" no le dan al modelo nada que aplicar; nombra qué reportar y qué omitir."
    },
    ref: "4-prompt-engineering/4-1-system-prompts.html#criterios"
  },
  {
    id: "4.1-04",
    domain: 4,
    lesson: "4.1",
    scenario: "ci",
    objective: "The impact of false positive rates on developer trust: high false positive categories undermine confidence in accurate categories",
    concept: "false-positive-trust",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your review bot reports three categories. An audit shows security findings are correct 98% of the time, bug findings 85%, and comment-accuracy findings only 60%. Over the last month, developers have also started dismissing security findings without reading them. What is the most likely explanation?",
      es: "Tu bot de revisión reporta tres categorías. Una auditoría muestra que los hallazgos de seguridad son correctos el 98% de las veces, los de bugs el 85% y los de precisión de comentarios solo el 60%. Durante el último mes, los desarrolladores también han empezado a descartar los hallazgos de seguridad sin leerlos. ¿Cuál es la explicación más probable?"
    },
    options: [
      {
        en: "Developers judge the bot's output as a whole, so the noisy comment category erodes trust in the accurate ones too.",
        es: "Los desarrolladores juzgan la salida del bot como un todo, así que la categoría ruidosa de comentarios también erosiona la confianza en las precisas.",
        correct: true,
        why: {
          en: "Trust attaches to the tool, not to each category. A 40% false-positive rate in one category teaches developers to ignore everything, including 98%-precise security findings.",
          es: "La confianza se asocia a la herramienta, no a cada categoría. Un 40% de falsos positivos en una categoría enseña a los desarrolladores a ignorarlo todo, incluidos los hallazgos de seguridad con un 98% de precisión."
        }
      },
      {
        en: "The security findings have silently lost precision since the audit and must be re-measured before any other change is made.",
        es: "Los hallazgos de seguridad han perdido precisión sin que nadie lo note desde la auditoría y hay que volver a medirlos antes de hacer cualquier otro cambio.",
        correct: false,
        why: {
          en: "The audit already measured security precision at 98%. Nothing in the scenario suggests it degraded; the loss of attention is explained by the noisy category.",
          es: "La auditoría ya midió la precisión de seguridad en un 98%. Nada en el escenario sugiere que haya empeorado; la pérdida de atención se explica por la categoría ruidosa."
        }
      },
      {
        en: "The security findings lack a severity label, so developers cannot tell which of them need urgent attention.",
        es: "Los hallazgos de seguridad no tienen etiqueta de severidad, así que los desarrolladores no pueden saber cuáles necesitan atención urgente.",
        correct: false,
        why: {
          en: "Severity labels affect prioritization, but the scenario gives no evidence that they are missing. The pattern of ignoring every category points to a trust problem.",
          es: "Las etiquetas de severidad afectan la priorización, pero el escenario no da indicios de que falten. El patrón de ignorar todas las categorías apunta a un problema de confianza."
        }
      },
      {
        en: "The model's self-reported confidence on security findings is too low, so developers discount them on sight.",
        es: "La confianza autodeclarada del modelo en los hallazgos de seguridad es demasiado baja, así que los desarrolladores los descartan a primera vista.",
        correct: false,
        why: {
          en: "The scenario says nothing about confidence being shown to developers, and the measured precision is high. The cause is the false positives in a different category.",
          es: "El escenario no dice que se muestre la confianza a los desarrolladores, y la precisión medida es alta. La causa son los falsos positivos de otra categoría."
        }
      }
    ],
    takeaway: {
      en: "A high false-positive rate in one category undermines trust in every category, including the accurate ones.",
      es: "Una tasa alta de falsos positivos en una categoría socava la confianza en todas, incluidas las precisas."
    },
    ref: "4-prompt-engineering/4-1-system-prompts.html#confianza-dev"
  },
  {
    id: "4.1-05",
    domain: 4,
    lesson: "4.1",
    scenario: "ci",
    objective: "Defining explicit severity criteria with concrete code examples for each severity level to achieve consistent classification",
    concept: "severity-code-examples",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your review prompt defines severity in prose: \"Critical: issues that could cause system failures or data loss. Minor: issues that affect readability but not functionality.\" The same pattern, user input interpolated directly into a SQL query, was labeled critical in one PR and minor in another. What is the most effective way to make severity classification consistent?",
      es: "Tu prompt de revisión define la severidad en prosa: \"Critical: problemas que podrían causar fallos del sistema o pérdida de datos. Minor: problemas que afectan la legibilidad pero no el funcionamiento.\" El mismo patrón, input del usuario interpolado directamente en una consulta SQL, se etiquetó como critical en un PR y como minor en otro. ¿Cuál es la forma más eficaz de que la clasificación de severidad sea consistente?"
    },
    options: [
      {
        en: "Expand each prose definition with more detail and stronger adjectives describing the business impact of every level.",
        es: "Ampliar cada definición en prosa con más detalle y adjetivos más fuertes que describan el impacto de negocio de cada nivel.",
        correct: false,
        why: {
          en: "More prose is still prose: the model must still interpret what \"could cause failures\" means, so the same inconsistency persists.",
          es: "Más prosa sigue siendo prosa: el modelo todavía tiene que interpretar qué significa \"could cause failures\", así que la misma inconsistencia continúa."
        }
      },
      {
        en: "Add a concrete code example per level, e.g., unsanitized input in a SQL query (critical), inconsistent naming (minor).",
        es: "Añadir un ejemplo de código concreto por nivel, por ejemplo input sin sanear en una consulta SQL (critical) y nombres inconsistentes (minor).",
        correct: true,
        why: {
          en: "Code examples remove the interpretation that prose like \"could cause system failures\" requires. When the model sees the real pattern tied to a level, it classifies consistently across invocations.",
          es: "Los ejemplos de código eliminan la interpretación que exige una prosa como \"could cause system failures\". Cuando el modelo ve el patrón real asociado a un nivel, clasifica de forma consistente entre invocaciones."
        }
      },
      {
        en: "Ask the model for a confidence score on each severity label and downgrade low-confidence labels to minor.",
        es: "Pedirle al modelo una puntuación de confianza para cada etiqueta de severidad y bajar a minor las de baja confianza.",
        correct: false,
        why: {
          en: "Self-reported confidence is poorly calibrated, and downgrading by confidence could turn a real SQL injection into a minor finding.",
          es: "La confianza autodeclarada está mal calibrada, y bajar el nivel según la confianza podría convertir una inyección SQL real en un hallazgo minor."
        }
      },
      {
        en: "Run each review twice and keep whichever of the two severity labels is higher for every finding.",
        es: "Ejecutar cada revisión dos veces y quedarse, para cada hallazgo, con la más alta de las dos etiquetas de severidad.",
        correct: false,
        why: {
          en: "Taking the maximum of two inconsistent runs inflates severity without fixing the cause: the model still has no concrete definition of each level.",
          es: "Tomar el máximo de dos ejecuciones inconsistentes infla la severidad sin arreglar la causa: el modelo sigue sin una definición concreta de cada nivel."
        }
      }
    ],
    takeaway: {
      en: "Calibrate severity with concrete code patterns for each level, not prose descriptions.",
      es: "Calibra la severidad con patrones de código concretos para cada nivel, no con descripciones en prosa."
    },
    ref: "4-prompt-engineering/4-1-system-prompts.html#severidad"
  },
  {
    id: "4.1-06",
    domain: 4,
    lesson: "4.1",
    scenario: "ci",
    objective: "Writing specific review criteria that define which issues to report (bugs, security) versus skip (minor style, local patterns) rather than relying on confidence-based filtering",
    concept: "reduce-review-false-positives",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your CI review pipeline posts findings in four categories: bugs, security, performance, and style. Developers dismiss most of the style and performance findings, and the overall dismissal rate is eroding trust in the tool. You need to cut false positives without losing detection of real bugs. Which actions should you take?",
      es: "Tu pipeline de revisión en CI publica hallazgos en cuatro categorías: bugs, seguridad, rendimiento y estilo. Los desarrolladores descartan la mayoría de los hallazgos de estilo y de rendimiento, y la tasa global de descartes está erosionando la confianza en la herramienta. Necesitas reducir los falsos positivos sin perder la detección de bugs reales. ¿Qué acciones deberías tomar?"
    },
    options: [
      {
        en: "Rewrite the prompt to name what to report (bugs, security) and what to skip (minor style, local patterns).",
        es: "Reescribir el prompt para nombrar qué reportar (bugs, seguridad) y qué omitir (estilo menor, patrones locales).",
        correct: true,
        why: {
          en: "Explicit report/skip criteria remove the ambiguity behind the false positives while keeping the categories that matter fully active.",
          es: "Los criterios explícitos de qué reportar y qué omitir eliminan la ambigüedad detrás de los falsos positivos y mantienen plenamente activas las categorías que importan."
        }
      },
      {
        en: "Raise the confidence threshold for every category so that only findings the model rates above 0.9 are posted to the PR.",
        es: "Subir el umbral de confianza de todas las categorías para que solo se publiquen en el PR los hallazgos que el modelo califica por encima de 0.9.",
        correct: false,
        why: {
          en: "Confidence thresholds do not fix false positives: self-reported confidence is poorly calibrated, and a global threshold would also hide accurate bug and security findings.",
          es: "Los umbrales de confianza no arreglan los falsos positivos: la confianza autodeclarada está mal calibrada, y un umbral global también ocultaría hallazgos precisos de bugs y de seguridad."
        }
      },
      {
        en: "Keep all four categories active while iterating on their prompts so that you can measure improvements in production.",
        es: "Mantener activas las cuatro categorías mientras se itera sobre sus prompts, para poder medir las mejoras en producción.",
        correct: false,
        why: {
          en: "This is the classic trap: leaving noisy categories on while you iterate keeps destroying trust in all categories.",
          es: "Es la trampa clásica: dejar encendidas las categorías ruidosas mientras se itera sigue destruyendo la confianza en todas las categorías."
        }
      },
      {
        en: "Temporarily disable the performance category and refine its criteria with code examples before re-enabling it.",
        es: "Desactivar temporalmente la categoría de rendimiento y refinar sus criterios con ejemplos de código antes de reactivarla.",
        correct: true,
        why: {
          en: "Pausing a high false-positive category restores trust in the rest of the system immediately, and the category returns once its prompt is fixed.",
          es: "Pausar una categoría con muchos falsos positivos restablece de inmediato la confianza en el resto del sistema, y la categoría vuelve cuando su prompt está corregido."
        }
      },
      {
        en: "Add \"be conservative and use your best judgment\" to the system prompt section for the style and performance categories.",
        es: "Añadir \"be conservative and use your best judgment\" a la sección del system prompt de las categorías de estilo y rendimiento.",
        correct: false,
        why: {
          en: "Vague instructions give the model no rule to act on, so they do not improve precision.",
          es: "Las instrucciones vagas no le dan al modelo ninguna regla sobre la que actuar, así que no mejoran la precisión."
        }
      }
    ],
    takeaway: {
      en: "Cut false positives with explicit report/skip criteria and by pausing noisy categories, not with confidence thresholds.",
      es: "Reduce los falsos positivos con criterios explícitos de qué reportar y qué omitir, y pausando las categorías ruidosas, no con umbrales de confianza."
    },
    ref: "4-prompt-engineering/4-1-system-prompts.html#trampas"
  },
  {
    id: "4.1-07",
    domain: 4,
    lesson: "4.1",
    scenario: "ci",
    objective: "Writing specific review criteria that define which issues to report versus skip rather than relying on confidence-based filtering",
    concept: "criteria-before-confidence",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "To simplify maintenance, a tech lead proposes deleting the written review criteria from your CI review prompt and instead posting every finding the model rates at 0.8 confidence or higher, discarding the rest. How should you evaluate this proposal?",
      es: "Para simplificar el mantenimiento, un tech lead propone borrar los criterios de revisión escritos del prompt de revisión de tu CI y, en su lugar, publicar todos los hallazgos que el modelo califique con una confianza de 0.8 o más, descartando el resto. ¿Cómo deberías evaluar esta propuesta?"
    },
    options: [
      {
        en: "Reject it: explicit criteria should define what counts as a finding; confidence should only route uncertain findings to humans.",
        es: "Rechazarla: los criterios explícitos deben definir qué cuenta como hallazgo; la confianza solo debe enviar los hallazgos dudosos a personas.",
        correct: true,
        why: {
          en: "Self-reported confidence is poorly calibrated, so it cannot define validity. The correct order is explicit criteria first, then confidence-based routing to human review.",
          es: "La confianza autodeclarada está mal calibrada, así que no puede definir qué es válido. El orden correcto es primero criterios explícitos y después routing basado en confianza hacia revisión humana."
        }
      },
      {
        en: "Accept it, since a single numeric threshold is far easier to tune, explain and audit than a long list of written review criteria.",
        es: "Aceptarla, porque un único umbral numérico es mucho más fácil de ajustar, explicar y auditar que una larga lista de criterios de revisión escritos.",
        correct: false,
        why: {
          en: "Ease of tuning does not make the threshold meaningful: the model is often confident about wrong findings and unsure about correct ones.",
          es: "Que sea fácil de ajustar no hace que el umbral tenga sentido: el modelo a menudo está seguro de hallazgos incorrectos y duda de los correctos."
        }
      },
      {
        en: "Accept it but with a stricter 0.95 threshold, keeping the simplicity while filtering out a larger share of the false positives.",
        es: "Aceptarla, pero con un umbral más estricto de 0.95, que conserva la simplicidad y filtra una mayor parte de los falsos positivos.",
        correct: false,
        why: {
          en: "A stricter threshold is still confidence-based filtering. It hides more real but uncertain bugs and still lets confident false positives through.",
          es: "Un umbral más estricto sigue siendo filtrado basado en confianza. Oculta más bugs reales dudosos y sigue dejando pasar falsos positivos hechos con seguridad."
        }
      },
      {
        en: "Reject it and stop collecting confidence scores altogether, because they have no legitimate use in a review pipeline.",
        es: "Rechazarla y dejar de recoger puntuaciones de confianza por completo, porque no tienen ningún uso legítimo en un pipeline de revisión.",
        correct: false,
        why: {
          en: "Confidence scores are useful for routing low-confidence findings to a human, once explicit criteria define what a valid finding is.",
          es: "Las puntuaciones de confianza sirven para enviar a una persona los hallazgos de baja confianza, una vez que los criterios explícitos definen qué es un hallazgo válido."
        }
      }
    ],
    takeaway: {
      en: "Explicit criteria decide what a finding is; confidence only decides where it goes.",
      es: "Los criterios explícitos deciden qué es un hallazgo; la confianza solo decide a dónde va."
    },
    ref: "4-prompt-engineering/4-1-system-prompts.html#filtrado"
  }
);

// Lección 4.2 · Few-Shot Prompting
window.CCARF_BANK.push(
  {
    id: "4.2-01",
    domain: 4,
    lesson: "4.2",
    scenario: "extraction",
    objective: "Adding few-shot examples showing correct extraction from documents with varied formats to address empty/null extraction of required fields",
    concept: "few-shot-varied-structures",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "An extraction pipeline finds data in structured tables but returns empty fields when the same information is in narrative paragraphs. The prompt already lists every required field, and documents must reach the model as they are. What should you try first?",
      es: "Un pipeline de extracción encuentra los datos en tablas estructuradas, pero devuelve campos vacíos cuando la misma información está en párrafos narrativos. El prompt ya enumera cada campo requerido, y los documentos deben llegar al modelo tal como están. ¿Qué deberías probar primero?"
    },
    options: [
      {
        en: "Move to a model with a larger context window so it can process more of each document at once.",
        es: "Pasar a un modelo con una ventana de contexto más grande para que procese a la vez una parte mayor de cada documento.",
        correct: false,
        why: {
          en: "The model already finds the data in tables. The problem is not context size but inconsistent handling of different document structures.",
          es: "El modelo ya encuentra los datos en las tablas. El problema no es el tamaño del contexto, sino el manejo inconsistente de distintas estructuras de documento."
        }
      },
      {
        en: "Add a post-processing retry that sends the document again whenever any required field comes back empty.",
        es: "Añadir un reintento de posprocesamiento que vuelva a enviar el documento cada vez que un campo requerido vuelva vacío.",
        correct: false,
        why: {
          en: "Retrying the same prompt on the same document returns the same empty fields. The model needs examples of correct extraction from narrative text, not another attempt.",
          es: "Reintentar con el mismo prompt sobre el mismo documento devuelve los mismos campos vacíos. El modelo necesita ejemplos de extracción correcta a partir de texto narrativo, no otro intento."
        }
      },
      {
        en: "Add a pre-processing step that converts the narrative paragraphs into tables before extraction.",
        es: "Añadir un paso de preprocesamiento que convierta los párrafos narrativos en tablas antes de la extracción.",
        correct: false,
        why: {
          en: "The scenario requires documents to reach the model in their original form, and conversion adds complexity. The model should handle varied formats, and few-shot examples teach it to.",
          es: "El escenario exige que los documentos lleguen al modelo en su forma original, y convertir el texto añade complejidad. El modelo debe manejar formatos variados, y los ejemplos few-shot le enseñan a hacerlo."
        }
      },
      {
        en: "Add few-shot examples showing correct extraction from both structured tables and narrative paragraphs.",
        es: "Añadir ejemplos few-shot que muestren la extracción correcta tanto de tablas estructuradas como de párrafos narrativos.",
        correct: true,
        why: {
          en: "Few-shot examples that demonstrate correct handling of varied document structures directly address the inconsistent extraction quality across formats.",
          es: "Los ejemplos few-shot que muestran el manejo correcto de estructuras de documento variadas atacan directamente la calidad de extracción inconsistente entre formatos."
        }
      }
    ],
    takeaway: {
      en: "Empty fields for data that exists in an unexpected structure: add few-shot examples covering each structure.",
      es: "Campos vacíos para datos que existen en una estructura inesperada: añade ejemplos few-shot que cubran cada estructura."
    },
    ref: "4-prompt-engineering/4-2-few-shot-prompting.html#practica"
  },
  {
    id: "4.2-02",
    domain: 4,
    lesson: "4.2",
    scenario: "ci",
    objective: "Including few-shot examples that demonstrate specific desired output format (location, issue, severity, suggested fix) to achieve consistency",
    concept: "few-shot-output-format",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your CI review prompt describes the required finding format in detail: file and line, issue, severity, and suggested fix. Yet output varies between runs: sometimes a bulleted list, sometimes a table, sometimes prose, and the suggested fix is often missing. Developers say the comments are hard to act on. What is the most effective improvement?",
      es: "El prompt de revisión de tu CI describe con detalle el formato obligatorio de cada hallazgo: archivo y línea, problema, severidad y corrección sugerida. Aun así, la salida varía entre ejecuciones: a veces una lista con viñetas, a veces una tabla, a veces prosa, y a menudo falta la corrección sugerida. Los desarrolladores dicen que los comentarios son difíciles de aplicar. ¿Cuál es la mejora más eficaz?"
    },
    options: [
      {
        en: "Rewrite the format section with more detail, numbered rules, and MUST in capitals in front of every required element of a finding.",
        es: "Reescribir la sección de formato con más detalle, reglas numeradas y MUST en mayúsculas delante de cada elemento obligatorio de un hallazgo.",
        correct: false,
        why: {
          en: "The prompt already describes the format in detail. Adding more instructions rarely fixes inconsistent output; this is the exam's classic wrong answer for this symptom.",
          es: "El prompt ya describe el formato con detalle. Añadir más instrucciones rara vez arregla una salida inconsistente; es la respuesta incorrecta clásica del examen para este síntoma."
        }
      },
      {
        en: "Set the temperature to 0 so the model produces the same layout every time it reviews a pull request.",
        es: "Poner la temperatura en 0 para que el modelo produzca la misma estructura cada vez que revisa un pull request.",
        correct: false,
        why: {
          en: "Temperature reduces randomness but does not teach the model what the target format looks like or that the suggested fix is required.",
          es: "La temperatura reduce la aleatoriedad, pero no le enseña al modelo cómo es el formato deseado ni que la corrección sugerida es obligatoria."
        }
      },
      {
        en: "Add a post-processing script that parses whatever layout the model returns and reformats it into a table.",
        es: "Añadir un script de posprocesamiento que interprete cualquier estructura que devuelva el modelo y la convierta en una tabla.",
        correct: false,
        why: {
          en: "Reformatting cannot add a suggested fix the model never wrote, and parsing free-form prose is fragile. The fix belongs in the prompt.",
          es: "Reformatear no puede añadir una corrección sugerida que el modelo nunca escribió, e interpretar prosa libre es frágil. La solución va en el prompt."
        }
      },
      {
        en: "Add two or three example findings written in the exact target format, each with location, issue, severity, and a suggested fix.",
        es: "Añadir dos o tres hallazgos de ejemplo escritos en el formato exacto deseado, cada uno con ubicación, problema, severidad y corrección sugerida.",
        correct: true,
        why: {
          en: "Instructions describe the format again; examples show it. Few-shot examples are the most effective technique for consistently formatted, actionable output when detailed instructions alone produce inconsistent results.",
          es: "Las instrucciones vuelven a describir el formato; los ejemplos lo muestran. Los ejemplos few-shot son la técnica más eficaz para obtener una salida con formato consistente y accionable cuando las instrucciones detalladas por sí solas dan resultados inconsistentes."
        }
      }
    ],
    takeaway: {
      en: "Inconsistent format despite detailed instructions: show the format with 2-4 examples instead of describing it again.",
      es: "Formato inconsistente pese a instrucciones detalladas: muestra el formato con 2 a 4 ejemplos en lugar de volver a describirlo."
    },
    ref: "4-prompt-engineering/4-2-few-shot-prompting.html#disparador-1"
  },
  {
    id: "4.2-03",
    domain: 4,
    lesson: "4.2",
    scenario: "support",
    objective: "Creating 2-4 targeted few-shot examples for ambiguous scenarios that show reasoning for why one action was chosen over plausible alternatives",
    concept: "few-shot-ambiguous-tool-selection",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your support agent's descriptions for get_customer and lookup_order have already been expanded with input formats, example queries, and boundaries. Clear requests now route correctly, but ambiguous ones such as \"check my order, it's under my email\" still go to different tools depending on phrasing. You decide to add few-shot examples to the system prompt. Which design is most effective?",
      es: "Las descripciones de get_customer y lookup_order de tu agente de soporte ya se ampliaron con formatos de entrada, consultas de ejemplo y límites. Las solicitudes claras ahora se enrutan bien, pero las ambiguas, como \"check my order, it's under my email\" (revisa mi pedido, está a nombre de mi correo), siguen yendo a tools distintas según cómo estén redactadas. Decides añadir ejemplos few-shot al system prompt. ¿Qué diseño es el más eficaz?"
    },
    options: [
      {
        en: "Fifteen to twenty examples covering every phrasing variant seen in the logs, so that no ambiguous request is left uncovered.",
        es: "De quince a veinte ejemplos que cubran cada variante de redacción vista en los logs, para que ninguna solicitud ambigua quede sin cubrir.",
        correct: false,
        why: {
          en: "Going well beyond four examples adds tokens without proportional benefit; the reasoning in a few targeted examples is what enables generalization.",
          es: "Ir mucho más allá de cuatro ejemplos añade tokens sin un beneficio proporcional; lo que permite generalizar es el razonamiento de unos pocos ejemplos dirigidos."
        }
      },
      {
        en: "Two to four examples of the ambiguous requests, each with the chosen tool and why it beats the plausible alternative.",
        es: "De dos a cuatro ejemplos de las solicitudes ambiguas, cada uno con la tool elegida y por qué supera a la alternativa plausible.",
        correct: true,
        why: {
          en: "Targeted examples aimed at the failing cases, with reasoning, teach the model the principle behind the choice so it generalizes to new phrasings.",
          es: "Los ejemplos dirigidos a los casos que fallan, con su razonamiento, le enseñan al modelo el principio detrás de la elección para que lo generalice a redacciones nuevas."
        }
      },
      {
        en: "Three examples of ambiguous requests paired only with the correct tool name, omitting the reasoning to keep the prompt short.",
        es: "Tres ejemplos de solicitudes ambiguas emparejados solo con el nombre de la tool correcta, sin el razonamiento, para mantener corto el prompt.",
        correct: false,
        why: {
          en: "Without reasoning the model learns surface matches to the shown cases and does not generalize its judgment to new ambiguous phrasings.",
          es: "Sin razonamiento, el modelo aprende coincidencias superficiales con los casos mostrados y no generaliza su criterio a redacciones ambiguas nuevas."
        }
      },
      {
        en: "One example per tool using a clear, unambiguous request, so the model sees the canonical use of each tool.",
        es: "Un ejemplo por tool con una solicitud clara y sin ambigüedad, para que el modelo vea el uso canónico de cada tool.",
        correct: false,
        why: {
          en: "Clear requests already route correctly. Examples should target the ambiguous cases that are actually failing.",
          es: "Las solicitudes claras ya se enrutan bien. Los ejemplos deben apuntar a los casos ambiguos que de verdad están fallando."
        }
      }
    ],
    takeaway: {
      en: "Use 2-4 targeted examples of the ambiguous cases, each explaining why one action beats the plausible alternatives.",
      es: "Usa de 2 a 4 ejemplos dirigidos a los casos ambiguos, cada uno explicando por qué una acción supera a las alternativas plausibles."
    },
    ref: "4-prompt-engineering/4-2-few-shot-prompting.html#construir"
  },
  {
    id: "4.2-04",
    domain: 4,
    lesson: "4.2",
    scenario: "extraction",
    objective: "How few-shot examples enable the model to generalize judgment to novel patterns rather than matching only pre-specified cases",
    concept: "few-shot-reasoning-generalization",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your invoice extraction prompt includes three input/output examples, one of which turns \"forty copies at six pounds each\" into quantity 40 and unit_price 6.00. The model now handles that exact phrasing, but on new informal wording such as \"two dozen units at £3 apiece\" it often swaps total and unit price or leaves fields empty. What change most directly addresses this?",
      es: "Tu prompt de extracción de facturas incluye tres ejemplos de entrada y salida, uno de los cuales convierte \"forty copies at six pounds each\" en quantity 40 y unit_price 6.00. El modelo ya maneja esa redacción exacta, pero con redacciones informales nuevas como \"two dozen units at £3 apiece\" a menudo confunde el total con el precio unitario o deja campos vacíos. ¿Qué cambio ataca esto de forma más directa?"
    },
    options: [
      {
        en: "Add a dozen more input/output pairs, one for every informal phrasing that has appeared in production invoices so far.",
        es: "Añadir una docena más de pares de entrada y salida, uno por cada redacción informal que haya aparecido hasta ahora en las facturas de producción.",
        correct: false,
        why: {
          en: "Covering every variant wastes tokens and still only matches the listed cases; the next new phrasing fails the same way.",
          es: "Cubrir cada variante desperdicia tokens y sigue limitándose a los casos listados; la siguiente redacción nueva falla igual."
        }
      },
      {
        en: "Add a short reasoning to each example explaining how the informal wording was converted and why the price is per unit.",
        es: "Añadir a cada ejemplo un razonamiento breve que explique cómo se convirtió la redacción informal y por qué el precio es unitario.",
        correct: true,
        why: {
          en: "Bare input/output pairs teach surface matching. Reasoning teaches the principle, so the model generalizes to informal phrasings it has never seen instead of guessing values.",
          es: "Los pares desnudos de entrada y salida enseñan coincidencias superficiales. El razonamiento enseña el principio, así que el modelo generaliza a redacciones informales que nunca vio en lugar de adivinar valores."
        }
      },
      {
        en: "Replace the examples with a detailed written instruction that lists every rule for quantities, unit prices, and totals.",
        es: "Sustituir los ejemplos por una instrucción escrita detallada que enumere todas las reglas para cantidades, precios unitarios y totales.",
        correct: false,
        why: {
          en: "Removing examples in favor of more instructions is the opposite of the fix; instructions alone are what produced inconsistent results.",
          es: "Quitar los ejemplos a cambio de más instrucciones es lo contrario de la solución; las instrucciones solas son las que daban resultados inconsistentes."
        }
      },
      {
        en: "Make unit_price and quantity nullable so the model can return null whenever the wording is informal.",
        es: "Hacer nullable unit_price y quantity para que el modelo pueda devolver null siempre que la redacción sea informal.",
        correct: false,
        why: {
          en: "Nullable fields prevent fabrication when information is absent, but here the values are present. Returning null would discard data that exists in the document.",
          es: "Los campos nullable evitan la invención cuando la información falta, pero aquí los valores sí están. Devolver null descartaría datos que existen en el documento."
        }
      }
    ],
    takeaway: {
      en: "Reasoning in examples teaches the principle, so the model generalizes to patterns that were not in the examples.",
      es: "El razonamiento en los ejemplos enseña el principio, así que el modelo generaliza a patrones que no estaban en los ejemplos."
    },
    ref: "4-prompt-engineering/4-2-few-shot-prompting.html#construir"
  },
  {
    id: "4.2-05",
    domain: 4,
    lesson: "4.2",
    scenario: "ci",
    objective: "Providing few-shot examples distinguishing acceptable code patterns from genuine issues to reduce false positives while enabling generalization",
    concept: "few-shot-false-positives",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your CI reviewer flags every case of variable shadowing as a bug. Most are harmless, such as a reused name inside a short arrow function, and developers dismiss them. But last month a shadowed accumulator inside a loop made a function always return 0, and the team wants that kind of issue caught. Which approach best reduces false positives while still catching real shadowing bugs?",
      es: "Tu revisor de CI marca como bug cada caso de shadowing de variables. La mayoría son inofensivos, como un nombre reutilizado dentro de una arrow function corta, y los desarrolladores los descartan. Pero el mes pasado un acumulador tapado por shadowing dentro de un bucle hizo que una función siempre devolviera 0, y el equipo quiere que se detecte ese tipo de problema. ¿Qué enfoque reduce mejor los falsos positivos sin dejar de detectar los bugs reales de shadowing?"
    },
    options: [
      {
        en: "Add the instruction \"Never flag variable shadowing\" to the review prompt, since developers end up dismissing most of these findings.",
        es: "Añadir la instrucción \"Never flag variable shadowing\" al prompt de revisión, ya que los desarrolladores terminan descartando la mayoría de estos hallazgos.",
        correct: false,
        why: {
          en: "Suppressing the whole pattern removes the false positives but also the real bug the team explicitly wants caught.",
          es: "Suprimir el patrón completo elimina los falsos positivos, pero también el bug real que el equipo quiere detectar explícitamente."
        }
      },
      {
        en: "Add contrasting examples with reasoning: harmless shadowing in a short scope rated minor, behavior-changing shadowing rated critical.",
        es: "Añadir ejemplos contrastados con razonamiento: shadowing inofensivo en un alcance corto calificado como minor y shadowing que cambia el comportamiento calificado como critical.",
        correct: true,
        why: {
          en: "Examples that separate acceptable patterns from genuine issues reduce false positives and, through their reasoning, let the model generalize to new harmful cases.",
          es: "Los ejemplos que separan los patrones aceptables de los problemas reales reducen los falsos positivos y, gracias a su razonamiento, permiten que el modelo generalice a casos dañinos nuevos."
        }
      },
      {
        en: "Report shadowing findings only when the model's self-reported confidence that the shadowing causes a bug exceeds 0.9.",
        es: "Reportar los hallazgos de shadowing solo cuando la confianza autodeclarada del modelo de que el shadowing causa un bug supere 0.9.",
        correct: false,
        why: {
          en: "Confidence thresholds are poorly calibrated and do not address the root cause: the model has not been shown how to tell harmless shadowing from harmful shadowing.",
          es: "Los umbrales de confianza están mal calibrados y no atacan la causa de fondo: no se le ha mostrado al modelo cómo distinguir el shadowing inofensivo del dañino."
        }
      },
      {
        en: "Move the shadowing check to a separate static linter rule and remove the shadowing category from the Claude review entirely.",
        es: "Pasar la comprobación de shadowing a una regla de linter estático aparte y quitar por completo la categoría de shadowing de la revisión de Claude.",
        correct: false,
        why: {
          en: "A syntactic linter rule flags the name collision itself, not whether it changes behavior, so it reproduces the same noise instead of the judgment the team needs.",
          es: "Una regla sintáctica de linter marca la colisión de nombres en sí, no si cambia el comportamiento, así que reproduce el mismo ruido en lugar del criterio que necesita el equipo."
        }
      }
    ],
    takeaway: {
      en: "Few-shot examples that contrast acceptable patterns with real issues cut false positives without losing true detections.",
      es: "Los ejemplos few-shot que contrastan patrones aceptables con problemas reales reducen los falsos positivos sin perder las detecciones verdaderas."
    },
    ref: "4-prompt-engineering/4-2-few-shot-prompting.html#falsos-positivos"
  },
  {
    id: "4.2-06",
    domain: 4,
    lesson: "4.2",
    scenario: "extraction",
    objective: "Using few-shot examples to demonstrate correct handling of varied document structures (inline citations vs bibliographies, methodology sections vs embedded details)",
    concept: "few-shot-document-structures",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "You extract structured metadata from research papers. Some papers cite sources inline, others only in a bibliography; some describe methodology in a dedicated section, others embed sample sizes and methods inside the results discussion. For the less common structures, the model returns null for citation and methodology fields or fills in sample sizes that do not appear in the paper. Which changes should you make?",
      es: "Extraes metadatos estructurados de artículos de investigación. Algunos citan las fuentes en línea y otros solo en una bibliografía; algunos describen la metodología en una sección propia y otros incrustan el tamaño de la muestra y los métodos dentro de la discusión de resultados. Con las estructuras menos habituales, el modelo devuelve null en los campos de citas y metodología, o rellena tamaños de muestra que no aparecen en el artículo. ¿Qué cambios deberías hacer?"
    },
    options: [
      {
        en: "Mark every metadata field as required in the extraction schema so that the model can no longer return null for any of them.",
        es: "Marcar todos los campos de metadatos como obligatorios en el schema de extracción para que el modelo ya no pueda devolver null en ninguno.",
        correct: false,
        why: {
          en: "Required fields push the model to fabricate values when it cannot locate them, which worsens the invented sample sizes.",
          es: "Los campos obligatorios empujan al modelo a inventar valores cuando no los encuentra, lo que empeora los tamaños de muestra inventados."
        }
      },
      {
        en: "Add few-shot examples of citation extraction from a paper with inline citations and from one with only a bibliography.",
        es: "Añadir ejemplos few-shot de extracción de citas de un artículo con citas en línea y de otro que solo tiene bibliografía.",
        correct: true,
        why: {
          en: "Showing correct extraction from each citation structure teaches the model to handle structural variety instead of returning null or inventing values.",
          es: "Mostrar la extracción correcta de cada estructura de citas le enseña al modelo a manejar la variedad estructural en lugar de devolver null o inventar valores."
        }
      },
      {
        en: "Add the instruction \"Read the entire paper carefully; every required field is present somewhere in the text\" to the prompt.",
        es: "Añadir al prompt la instrucción \"Read the entire paper carefully; every required field is present somewhere in the text\" (lee todo el artículo con cuidado; cada campo requerido está en algún lugar del texto).",
        correct: false,
        why: {
          en: "More instructions do not show the model how to find data in unfamiliar structures, and asserting that every field exists encourages fabrication.",
          es: "Más instrucciones no le muestran al modelo cómo encontrar datos en estructuras desconocidas, y afirmar que todos los campos existen fomenta la invención."
        }
      },
      {
        en: "Increase max_tokens so that the model has more room to process long research papers with unusual layouts.",
        es: "Aumentar max_tokens para que el modelo tenga más espacio para procesar artículos de investigación largos con estructuras poco habituales.",
        correct: false,
        why: {
          en: "max_tokens limits the length of the output, not how the model reads the input; the failures come from unfamiliar structures, not truncation.",
          es: "max_tokens limita la longitud de la salida, no cómo lee el modelo la entrada; los fallos vienen de estructuras desconocidas, no de un corte de la respuesta."
        }
      },
      {
        en: "Add a few-shot example extracting methodology details from a results discussion, with reasoning on how they were found.",
        es: "Añadir un ejemplo few-shot que extraiga detalles de metodología de una discusión de resultados, con un razonamiento sobre cómo se encontraron.",
        correct: true,
        why: {
          en: "Examples covering embedded methodology reduce hallucination in extraction, because the model sees where such details really live when there is no dedicated section.",
          es: "Los ejemplos que cubren la metodología incrustada reducen la alucinación en la extracción, porque el modelo ve dónde están realmente esos detalles cuando no hay una sección propia."
        }
      }
    ],
    takeaway: {
      en: "Varied document structures cause empty or invented fields: add few-shot examples that show correct extraction from each structure.",
      es: "Las estructuras de documento variadas causan campos vacíos o inventados: añade ejemplos few-shot que muestren la extracción correcta de cada estructura."
    },
    ref: "4-prompt-engineering/4-2-few-shot-prompting.html#alucinacion"
  },
  {
    id: "4.2-07",
    domain: 4,
    lesson: "4.2",
    scenario: "ci",
    objective: "The role of few-shot examples in demonstrating ambiguous-case handling (e.g., tool selection for ambiguous requests, branch-level test coverage gaps)",
    concept: "few-shot-coverage-gaps",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your CI pipeline asks Claude to report test coverage gaps on each pull request. Results are inconsistent on borderline cases: a function whose lines are all executed by tests, but whose error-handling branch is never exercised, is reported as a gap in some runs and as fully covered in others. The prompt already defines a coverage gap in prose. Which approach most improves consistency?",
      es: "Tu pipeline de CI le pide a Claude que reporte los huecos de cobertura de tests en cada pull request. Los resultados son inconsistentes en los casos límite: una función cuyas líneas se ejecutan todas en los tests, pero cuya rama de manejo de errores nunca se ejercita, se reporta como hueco en algunas ejecuciones y como totalmente cubierta en otras. El prompt ya define en prosa qué es un hueco de cobertura. ¿Qué enfoque mejora más la consistencia?"
    },
    options: [
      {
        en: "Extend the prose definition of a coverage gap and instruct the model to be especially thorough whenever it evaluates error-handling code.",
        es: "Ampliar la definición en prosa de hueco de cobertura e indicarle al modelo que sea especialmente minucioso siempre que evalúe código de manejo de errores.",
        correct: false,
        why: {
          en: "The prose definition already exists and is what produces inconsistent judgments; \"be thorough\" adds no concrete rule.",
          es: "La definición en prosa ya existe y es la que produce juicios inconsistentes; \"sé minucioso\" no añade ninguna regla concreta."
        }
      },
      {
        en: "Add few-shot examples of borderline cases, e.g., an untested error branch in fully executed code labeled as a gap, with reasoning.",
        es: "Añadir ejemplos few-shot de casos límite, por ejemplo una rama de error sin tests en código que se ejecuta por completo, etiquetada como hueco y con su razonamiento.",
        correct: true,
        why: {
          en: "Few-shot examples are the tool for demonstrating how ambiguous cases should be handled; branch-level coverage gaps are one of the cases the exam guide names.",
          es: "Los ejemplos few-shot son la herramienta para mostrar cómo deben manejarse los casos ambiguos; los huecos de cobertura a nivel de rama son uno de los casos que nombra la guía del examen."
        }
      },
      {
        en: "Ask the model for a confidence score on each coverage finding and report only the findings rated above 0.7.",
        es: "Pedirle al modelo una puntuación de confianza para cada hallazgo de cobertura y reportar solo los calificados por encima de 0.7.",
        correct: false,
        why: {
          en: "Confidence thresholds are poorly calibrated and do not teach the model how to decide the borderline case; they just hide part of the inconsistency.",
          es: "Los umbrales de confianza están mal calibrados y no le enseñan al modelo a decidir el caso límite; solo ocultan parte de la inconsistencia."
        }
      },
      {
        en: "Send the full repository instead of the diff so the model can see every existing test before it decides on coverage.",
        es: "Enviar el repositorio completo en lugar del diff para que el modelo vea todos los tests existentes antes de decidir sobre la cobertura.",
        correct: false,
        why: {
          en: "The model already sees that the error branch is untested; the inconsistency is in judgment, not missing context, and more context can dilute attention.",
          es: "El modelo ya ve que la rama de error no tiene tests; la inconsistencia está en el criterio, no en falta de contexto, y más contexto puede diluir la atención."
        }
      }
    ],
    takeaway: {
      en: "Inconsistent judgment on ambiguous cases: demonstrate the decision with targeted few-shot examples and their reasoning.",
      es: "Criterio inconsistente en casos ambiguos: muestra la decisión con ejemplos few-shot dirigidos y su razonamiento."
    },
    ref: "4-prompt-engineering/4-2-few-shot-prompting.html#disparador-2"
  }
);

// Lección 4.3 · Structured Output with Tool Use
window.CCARF_BANK.push(
  {
    id: "4.3-01",
    domain: 4,
    lesson: "4.3",
    scenario: "extraction",
    objective: "Designing schema fields as optional (nullable) when source documents may not contain the information, preventing the model from fabricating values to satisfy required fields",
    concept: "nullable-prevents-fabrication",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "An extraction system uses tool_use with a strict JSON schema in which every field is required. When a document lacks a date or an amount, the model invents a plausible one. An instruction not to invent values has not stopped it. What is the best fix?",
      es: "Un sistema de extracción usa tool_use con un JSON schema estricto en el que todos los campos son obligatorios. Cuando a un documento le falta una fecha o un monto, el modelo inventa uno plausible. Una instrucción de no inventar valores no lo ha detenido. ¿Cuál es la mejor solución?"
    },
    options: [
      {
        en: "Add a validation step that compares every value with the source document and logs any discrepancy for review.",
        es: "Agregar un paso de validación que compare todos los valores con el documento fuente y registre cualquier discrepancia para revisión.",
        correct: false,
        why: {
          en: "Validation only catches fabricated values after the model has produced them, and only where they can be checked against the source. Optional fields stop fabrication at the schema.",
          es: "La validación detecta los valores inventados solo después de que el modelo los produjo, y solo donde se pueden comparar con la fuente. Los campos opcionales detienen la invención en el schema."
        }
      },
      {
        en: "Lower the temperature so the model stops guessing.",
        es: "Bajar la temperatura para que el modelo deje de adivinar.",
        correct: false,
        why: {
          en: "Temperature changes how varied the output is, not whether a required field receives a value; with every field required, the model must put something in each one.",
          es: "La temperatura cambia qué tan variada es la salida, no si un campo obligatorio recibe un valor; con todos los campos obligatorios, el modelo tiene que poner algo en cada uno."
        }
      },
      {
        en: "Switch from tool_use to prompt-based JSON extraction.",
        es: "Cambiar de tool_use a extracción con JSON basado en el prompt.",
        correct: false,
        why: {
          en: "Prompt-based JSON gives up the schema guarantee, reintroduces syntax errors, and does nothing about fabrication.",
          es: "El JSON basado en el prompt renuncia a la garantía del schema, vuelve a introducir errores de sintaxis y no hace nada contra la invención."
        }
      },
      {
        en: "Make fields optional or nullable when source documents may not contain the information.",
        es: "Hacer los campos opcionales o nullable cuando los documentos fuente pueden no contener la información.",
        correct: true,
        why: {
          en: "Optional or nullable fields let the model return null instead of inventing a value, which directly prevents fabrication when information is missing.",
          es: "Los campos opcionales o nullable permiten que el modelo devuelva null en lugar de inventar un valor, lo que previene directamente la invención cuando falta información."
        }
      }
    ],
    takeaway: {
      en: "Required fields push the model to fabricate; make fields that may be absent nullable.",
      es: "Los campos obligatorios empujan al modelo a inventar; haz nullable los campos que pueden faltar."
    },
    ref: "4-prompt-engineering/4-3-structured-output.html#practica"
  },
  {
    id: "4.3-02",
    domain: 4,
    lesson: "4.3",
    scenario: "extraction",
    objective: "Tool use (tool_use) with JSON schemas as the most reliable approach for guaranteed schema-compliant structured output, eliminating JSON syntax errors",
    concept: "tool-use-vs-prompt-json",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your pipeline asks Claude to \"respond only with valid JSON matching this structure\" and parses the text response. About 2% of responses contain trailing commas or unquoted keys, and each one halts the downstream import. What is the most reliable way to eliminate these failures?",
      es: "Tu pipeline le pide a Claude que \"responda solo con JSON válido que siga esta estructura\" e interpreta la respuesta de texto. Alrededor del 2% de las respuestas contienen comas finales sobrantes o claves sin comillas, y cada una detiene la importación posterior. ¿Cuál es la forma más fiable de eliminar estos fallos?"
    },
    options: [
      {
        en: "Add few-shot examples of perfectly formatted JSON responses to the prompt so that the model copies their exact syntax every time.",
        es: "Añadir al prompt ejemplos few-shot de respuestas JSON con formato perfecto para que el modelo copie su sintaxis exacta cada vez.",
        correct: false,
        why: {
          en: "Examples may lower the error rate, but prompt-based JSON still has no structural guarantee; malformed JSON calls for tool_use with a schema, not few-shot.",
          es: "Los ejemplos pueden bajar la tasa de errores, pero el JSON basado en el prompt sigue sin garantía estructural; el JSON mal formado se resuelve con tool_use y un schema, no con few-shot."
        }
      },
      {
        en: "Define an extraction tool with the JSON schema as its input schema and read the data from the tool_use block in the response.",
        es: "Definir una tool de extracción con el JSON schema como input schema y leer los datos del bloque tool_use de la respuesta.",
        correct: true,
        why: {
          en: "tool_use with a JSON schema constrains the shape of what Claude returns, eliminating syntax errors such as trailing commas and unquoted keys.",
          es: "tool_use con un JSON schema restringe la forma de lo que devuelve Claude y elimina errores de sintaxis como las comas finales y las claves sin comillas."
        }
      },
      {
        en: "Add a JSON repair step that uses regular expressions to strip trailing commas and add quotes around bare keys before parsing.",
        es: "Añadir un paso de reparación de JSON que use expresiones regulares para quitar las comas finales y entrecomillar las claves antes de interpretarlo.",
        correct: false,
        why: {
          en: "Regex repair handles only the error patterns you anticipated and can silently corrupt data; it treats the symptom instead of using a mechanism that guarantees structure.",
          es: "La reparación con regex solo maneja los patrones de error que anticipaste y puede corromper datos sin avisar; trata el síntoma en lugar de usar un mecanismo que garantice la estructura."
        }
      },
      {
        en: "Retry any response that fails to parse, sending the same prompt again until a parseable response comes back.",
        es: "Reintentar cualquier respuesta que no se pueda interpretar, enviando el mismo prompt otra vez hasta recibir una respuesta válida.",
        correct: false,
        why: {
          en: "Retries add cost and latency and still cannot guarantee valid syntax; tool_use removes the failure mode instead of reacting to it.",
          es: "Los reintentos añaden costo y latencia y siguen sin garantizar una sintaxis válida; tool_use elimina el modo de fallo en lugar de reaccionar a él."
        }
      }
    ],
    takeaway: {
      en: "Malformed JSON: use tool_use with a JSON schema, the most reliable way to get schema-compliant output.",
      es: "JSON mal formado: usa tool_use con un JSON schema, la forma más fiable de obtener una salida que cumpla el schema."
    },
    ref: "4-prompt-engineering/4-3-structured-output.html#que-saber"
  },
  {
    id: "4.3-03",
    domain: 4,
    lesson: "4.3",
    scenario: "extraction",
    objective: "Setting tool_choice: \"any\" to guarantee structured output when multiple extraction schemas exist and the document type is unknown",
    concept: "tool-choice-any",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "An intake pipeline receives unclassified documents that may be invoices, receipts, or contracts. Each request offers three tools: extract_invoice, extract_receipt, and extract_contract. With the default tool_choice, some responses come back as a plain-text description of the document instead of a tool call. Which configuration guarantees structured output while letting Claude pick the right schema?",
      es: "Un pipeline de entrada recibe documentos sin clasificar que pueden ser facturas, recibos o contratos. Cada request ofrece tres tools: extract_invoice, extract_receipt y extract_contract. Con el tool_choice por defecto, algunas respuestas vuelven como una descripción en texto del documento en lugar de una llamada a tool. ¿Qué configuración garantiza salida estructurada y deja que Claude elija el schema correcto?"
    },
    options: [
      {
        en: "Keep tool_choice on \"auto\" and add a system prompt rule that the model must always call one of the tools.",
        es: "Mantener tool_choice en \"auto\" y añadir una regla al system prompt de que el modelo siempre debe llamar a una de las tools.",
        correct: false,
        why: {
          en: "With \"auto\" the model may still answer in text; a prompt rule is probabilistic guidance, not a guarantee.",
          es: "Con \"auto\" el modelo aún puede responder en texto; una regla en el prompt es una guía probabilística, no una garantía."
        }
      },
      {
        en: "Set tool_choice to {\"type\": \"tool\", \"name\": \"extract_invoice\"} so a structured response is always returned.",
        es: "Configurar tool_choice como {\"type\": \"tool\", \"name\": \"extract_invoice\"} para que siempre se devuelva una respuesta estructurada.",
        correct: false,
        why: {
          en: "Forcing one named tool guarantees structure but removes the flexibility to choose; receipts and contracts would be forced into the invoice schema.",
          es: "Forzar una tool con nombre garantiza la estructura, pero elimina la flexibilidad de elegir; los recibos y contratos quedarían forzados al schema de factura."
        }
      },
      {
        en: "Merge the three tools into one extract_document tool in which every field from all three schemas is required.",
        es: "Fusionar las tres tools en una sola tool extract_document en la que todos los campos de los tres schemas sean obligatorios.",
        correct: false,
        why: {
          en: "Under \"auto\" this still does not force a tool call, and making every field required pushes the model to fabricate values that a given document type never contains.",
          es: "Con \"auto\" esto sigue sin forzar una llamada a tool, y hacer obligatorios todos los campos empuja al modelo a inventar valores que un tipo de documento nunca contiene."
        }
      },
      {
        en: "Set tool_choice to {\"type\": \"any\"} so the model must call one of the three tools but can choose which.",
        es: "Configurar tool_choice como {\"type\": \"any\"} para que el modelo tenga que llamar a una de las tres tools, pero pueda elegir cuál.",
        correct: true,
        why: {
          en: "\"any\" guarantees a tool call and therefore structured output, while tool selection stays flexible for unknown document types.",
          es: "\"any\" garantiza una llamada a tool y, por tanto, salida estructurada, mientras la selección de la tool sigue siendo flexible para tipos de documento desconocidos."
        }
      }
    ],
    takeaway: {
      en: "Multiple schemas and an unknown document type: tool_choice \"any\" guarantees a tool call and lets Claude choose which.",
      es: "Varios schemas y tipo de documento desconocido: tool_choice \"any\" garantiza una llamada a tool y deja que Claude elija cuál."
    },
    ref: "4-prompt-engineering/4-3-structured-output.html#tool-choice"
  },
  {
    id: "4.3-04",
    domain: 4,
    lesson: "4.3",
    scenario: "extraction",
    objective: "Forcing a specific tool with tool_choice: {\"type\": \"tool\", \"name\": \"extract_metadata\"} to ensure a particular extraction runs before enrichment steps",
    concept: "forced-tool-choice",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your document pipeline must run extract_metadata (document type, date, parties) before any enrichment tools such as lookup_vendor or classify_risk, because enrichment depends on the metadata. In production, the model sometimes calls lookup_vendor first. Which approach guarantees that the metadata extraction runs first?",
      es: "Tu pipeline de documentos debe ejecutar extract_metadata (tipo de documento, fecha, partes) antes que cualquier tool de enriquecimiento como lookup_vendor o classify_risk, porque el enriquecimiento depende de los metadatos. En producción, el modelo a veces llama primero a lookup_vendor. ¿Qué enfoque garantiza que la extracción de metadatos se ejecute primero?"
    },
    options: [
      {
        en: "Set tool_choice to {\"type\": \"any\"} on the first request so the model is required to call a tool before it can answer in text.",
        es: "Configurar tool_choice como {\"type\": \"any\"} en la primera request para que el modelo esté obligado a llamar a una tool antes de poder responder en texto.",
        correct: false,
        why: {
          en: "\"any\" guarantees some tool call but lets the model choose which, so it can still pick lookup_vendor first.",
          es: "\"any\" garantiza alguna llamada a tool, pero deja que el modelo elija cuál, así que todavía puede elegir primero lookup_vendor."
        }
      },
      {
        en: "Add a system prompt rule stating that extract_metadata must always be called before any of the enrichment tools are used.",
        es: "Añadir una regla al system prompt que diga que extract_metadata siempre debe llamarse antes de usar cualquiera de las tools de enriquecimiento.",
        correct: false,
        why: {
          en: "A prompt instruction is probabilistic; the scenario already shows the model occasionally skipping the required order.",
          es: "Una instrucción en el prompt es probabilística; el escenario ya muestra que el modelo a veces se salta el orden obligatorio."
        }
      },
      {
        en: "Set tool_choice to {\"type\": \"tool\", \"name\": \"extract_metadata\"} on every request in the conversation.",
        es: "Configurar tool_choice como {\"type\": \"tool\", \"name\": \"extract_metadata\"} en todas las requests de la conversación.",
        correct: false,
        why: {
          en: "Because tool_choice applies per request, forcing the same tool every time makes the model call extract_metadata repeatedly, so enrichment never runs.",
          es: "Como tool_choice se aplica por request, forzar la misma tool cada vez hace que el modelo llame a extract_metadata una y otra vez, y el enriquecimiento nunca se ejecuta."
        }
      },
      {
        en: "Force extract_metadata with tool_choice {\"type\": \"tool\", \"name\": \"extract_metadata\"} on the first request, then use \"auto\".",
        es: "Forzar extract_metadata con tool_choice {\"type\": \"tool\", \"name\": \"extract_metadata\"} en la primera request y después usar \"auto\".",
        correct: true,
        why: {
          en: "Forced tool selection guarantees a mandatory first step regardless of what the model would choose. tool_choice applies per request, so later requests go back to \"auto\" to allow enrichment.",
          es: "La selección forzada de tool garantiza un primer paso obligatorio, decida lo que decida el modelo. tool_choice se aplica por request, así que las siguientes vuelven a \"auto\" para permitir el enriquecimiento."
        }
      }
    ],
    takeaway: {
      en: "For a mandatory first step, force the named tool on that request, then return to \"auto\" (tool_choice is per request).",
      es: "Para un primer paso obligatorio, fuerza la tool con nombre en esa request y luego vuelve a \"auto\" (tool_choice es por request)."
    },
    ref: "4-prompt-engineering/4-3-structured-output.html#tool-choice"
  },
  {
    id: "4.3-05",
    domain: 4,
    lesson: "4.3",
    scenario: "extraction",
    objective: "That strict JSON schemas via tool use eliminate syntax errors but do not prevent semantic errors (e.g., line items that don't sum to total, values in wrong fields)",
    concept: "schema-not-semantics",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "After moving invoice extraction to tool_use with a strict JSON schema, parse failures dropped to zero. Two weeks later, finance reports invoices whose line items do not add up to the extracted total, and others where the issue date landed in the due_date field. A teammate says \"the schema should have prevented this.\" What is the most accurate response?",
      es: "Después de pasar la extracción de facturas a tool_use con un JSON schema estricto, los fallos de parseo bajaron a cero. Dos semanas después, finanzas reporta facturas cuyas partidas no suman el total extraído y otras en las que la fecha de emisión acabó en el campo due_date. Un compañero dice \"el schema debería haber evitado esto\". ¿Cuál es la respuesta más precisa?"
    },
    options: [
      {
        en: "The schema guarantees structure, not correctness; add semantic checks such as line items summing to the total.",
        es: "El schema garantiza la estructura, no la corrección; hay que añadir comprobaciones semánticas, como que las partidas sumen el total.",
        correct: true,
        why: {
          en: "Strict schemas via tool use eliminate syntax errors but not semantic ones: sums that do not match and values in the wrong field pass the schema and need separate validation logic.",
          es: "Los schemas estrictos mediante tool use eliminan los errores de sintaxis, pero no los semánticos: las sumas que no cuadran y los valores en el campo equivocado pasan el schema y necesitan lógica de validación aparte."
        }
      },
      {
        en: "The schema is too loose; marking every field as required will stop values from landing in the wrong field.",
        es: "El schema es demasiado laxo; marcar todos los campos como obligatorios impedirá que los valores caigan en el campo equivocado.",
        correct: false,
        why: {
          en: "Required fields control presence, not correctness, and making everything required also pushes the model to fabricate values.",
          es: "Los campos obligatorios controlan la presencia, no la corrección, y hacer todo obligatorio además empuja al modelo a inventar valores."
        }
      },
      {
        en: "The model is ignoring the schema; switching tool_choice to a forced tool will make it follow the schema much more closely.",
        es: "El modelo está ignorando el schema; cambiar tool_choice a una tool forzada hará que lo siga con mucha más fidelidad.",
        correct: false,
        why: {
          en: "The outputs already conform to the schema. Forcing the tool affects which tool is called, not whether the values inside are semantically correct.",
          es: "Las salidas ya cumplen el schema. Forzar la tool afecta a qué tool se llama, no a si los valores que contiene son semánticamente correctos."
        }
      },
      {
        en: "Structured output is unreliable for finance data; return to prompt-based JSON and review every invoice manually.",
        es: "La salida estructurada no es fiable para datos financieros; hay que volver al JSON basado en el prompt y revisar cada factura a mano.",
        correct: false,
        why: {
          en: "Prompt-based JSON would bring back syntax errors without fixing semantic ones; the fix is to keep tool_use and add semantic validation.",
          es: "El JSON basado en el prompt traería de vuelta los errores de sintaxis sin arreglar los semánticos; la solución es mantener tool_use y añadir validación semántica."
        }
      }
    ],
    takeaway: {
      en: "tool_use with a schema stops syntax errors, not semantic ones; validate sums and field placement separately.",
      es: "tool_use con un schema detiene los errores de sintaxis, no los semánticos; valida aparte las sumas y la ubicación de los campos."
    },
    ref: "4-prompt-engineering/4-3-structured-output.html#no-previene"
  },
  {
    id: "4.3-06",
    domain: 4,
    lesson: "4.3",
    scenario: "extraction",
    objective: "Adding enum values like \"unclear\" for ambiguous cases and \"other\" + detail fields for extensible categorization",
    concept: "enum-unclear-other",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your classification field is an enum of \"invoice\", \"receipt\", and \"contract\". The model forces every document into one of them: bank statements are labeled as receipts, and damaged scans that could be either a receipt or an invoice get whichever guess comes first. Downstream systems need consistent categories they can act on. Which schema changes should you make?",
      es: "Tu campo de clasificación es un enum con \"invoice\", \"receipt\" y \"contract\". El modelo mete cada documento en uno de ellos: los estados de cuenta bancarios se etiquetan como recibos, y los escaneos dañados que podrían ser recibo o factura reciben la primera suposición que se le ocurre. Los sistemas posteriores necesitan categorías consistentes sobre las que puedan actuar. ¿Qué cambios de schema deberías hacer?"
    },
    options: [
      {
        en: "Replace the enum with a free-text category string so that the model can describe any document type in its own words.",
        es: "Sustituir el enum por un string de categoría en texto libre para que el modelo pueda describir cualquier tipo de documento con sus propias palabras.",
        correct: false,
        why: {
          en: "Free text loses the consistent, predictable categories that downstream systems rely on.",
          es: "El texto libre pierde las categorías consistentes y predecibles en las que se apoyan los sistemas posteriores."
        }
      },
      {
        en: "Add a category_confidence field and automatically reject any classification that the model rates below 0.8 confidence.",
        es: "Añadir un campo category_confidence y rechazar automáticamente cualquier clasificación a la que el modelo dé una confianza menor de 0.8.",
        correct: false,
        why: {
          en: "Self-reported confidence is poorly calibrated, and rejecting documents does not give bank statements or ambiguous scans a correct place in the schema.",
          es: "La confianza autodeclarada está mal calibrada, y rechazar documentos no les da a los estados de cuenta ni a los escaneos ambiguos un lugar correcto en el schema."
        }
      },
      {
        en: "Add an \"other\" enum value plus a nullable category_detail string for documents outside the categories.",
        es: "Añadir un valor \"other\" al enum más un string nullable category_detail para los documentos fuera de las categorías.",
        correct: true,
        why: {
          en: "\"other\" plus a free-text detail captures edge cases such as bank statements while keeping the enum extensible and consistent.",
          es: "\"other\" más un detalle en texto libre captura casos límite como los estados de cuenta bancarios y mantiene el enum ampliable y consistente."
        }
      },
      {
        en: "Add an \"unclear\" enum value so genuinely ambiguous documents, like damaged scans, are not forced into a category.",
        es: "Añadir un valor \"unclear\" al enum para que los documentos realmente ambiguos, como los escaneos dañados, no se fuercen a una categoría.",
        correct: true,
        why: {
          en: "An explicit \"unclear\" option lets the model report real ambiguity instead of guessing, and downstream systems can route those documents for review.",
          es: "Una opción explícita \"unclear\" permite que el modelo reporte la ambigüedad real en lugar de adivinar, y los sistemas posteriores pueden enviar esos documentos a revisión."
        }
      },
      {
        en: "Keep the three values and add a prompt rule telling the model to choose the closest category when unsure.",
        es: "Mantener los tres valores y añadir una regla al prompt que le diga al modelo que elija la categoría más cercana cuando dude.",
        correct: false,
        why: {
          en: "This formalizes the current problem: forced classification of documents that do not fit or are genuinely ambiguous.",
          es: "Esto formaliza el problema actual: la clasificación forzada de documentos que no encajan o que son realmente ambiguos."
        }
      }
    ],
    takeaway: {
      en: "Give enums escape hatches: \"unclear\" for genuine ambiguity, \"other\" plus a detail string for cases outside the categories.",
      es: "Dale válvulas de escape al enum: \"unclear\" para la ambigüedad real y \"other\" más un string de detalle para los casos fuera de las categorías."
    },
    ref: "4-prompt-engineering/4-3-structured-output.html#esquema"
  },
  {
    id: "4.3-07",
    domain: 4,
    lesson: "4.3",
    scenario: "extraction",
    objective: "Including format normalization rules in prompts alongside strict output schemas to handle inconsistent source formatting",
    concept: "format-normalization-prompt",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your receipt extraction tool defines date as a string and total as a number. Source receipts write dates as \"03/11/2026\", \"Nov 3, 2026\", or \"2026-11-03\", and the extracted dates keep those mixed formats, which breaks an accounting import that expects a single format. What is the most direct way to get consistent dates from the extraction?",
      es: "Tu tool de extracción de recibos define date como string y total como number. Los recibos fuente escriben las fechas como \"03/11/2026\", \"Nov 3, 2026\" o \"2026-11-03\", y las fechas extraídas conservan esos formatos mezclados, lo que rompe una importación contable que espera un solo formato. ¿Cuál es la forma más directa de obtener fechas consistentes en la extracción?"
    },
    options: [
      {
        en: "Add a normalization rule to the prompt alongside the schema, such as \"All dates in ISO 8601 format (YYYY-MM-DD).\"",
        es: "Añadir una regla de normalización al prompt junto al schema, por ejemplo \"All dates in ISO 8601 format (YYYY-MM-DD)\" (todas las fechas en formato ISO 8601).",
        correct: true,
        why: {
          en: "The schema enforces structure and the prompt enforces format consistency; normalization rules belong in the prompt next to the strict schema.",
          es: "El schema impone la estructura y el prompt impone la consistencia del formato; las reglas de normalización van en el prompt, junto al schema estricto."
        }
      },
      {
        en: "Make the date field nullable so the model returns null whenever the source date is not already in ISO 8601.",
        es: "Hacer nullable el campo date para que el modelo devuelva null siempre que la fecha fuente no esté ya en ISO 8601.",
        correct: false,
        why: {
          en: "Nullable fields are for information that is absent. Here the date is present, so returning null would throw away valid data.",
          es: "Los campos nullable son para la información ausente. Aquí la fecha sí está, así que devolver null descartaría datos válidos."
        }
      },
      {
        en: "Switch tool_choice from \"any\" to the forced receipt tool so that the schema is applied more strictly to every field.",
        es: "Cambiar tool_choice de \"any\" a la tool de recibo forzada para que el schema se aplique con más rigor a cada campo.",
        correct: false,
        why: {
          en: "tool_choice controls whether and which tool is called; it has no effect on how values inside a string field are formatted.",
          es: "tool_choice controla si se llama a una tool y a cuál; no tiene ningún efecto sobre cómo se formatean los valores dentro de un campo string."
        }
      },
      {
        en: "Change the date field to an enum listing every date format that has appeared in the source receipts so far.",
        es: "Cambiar el campo date a un enum que enumere todos los formatos de fecha que han aparecido hasta ahora en los recibos fuente.",
        correct: false,
        why: {
          en: "An enum restricts values to a fixed list; it cannot represent arbitrary dates and would not convert them to one format.",
          es: "Un enum restringe los valores a una lista fija; no puede representar fechas arbitrarias ni las convertiría a un solo formato."
        }
      }
    ],
    takeaway: {
      en: "The schema enforces structure; format rules such as ISO 8601 dates go in the prompt alongside it.",
      es: "El schema impone la estructura; las reglas de formato, como las fechas ISO 8601, van en el prompt junto a él."
    },
    ref: "4-prompt-engineering/4-3-structured-output.html#formato"
  }
);

// Lección 4.4 · Validation, Retry, and Feedback Loops
window.CCARF_BANK.push(
  {
    id: "4.4-01",
    domain: 4,
    lesson: "4.4",
    scenario: "extraction",
    objective: "The limits of retry: retries are ineffective when the required information is simply absent from the source document (vs format or structural errors)",
    concept: "retry-boundary",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "Your extraction pipeline checks that line-item amounts sum to the stated total. For Document A, the sum is £450 but the stated total is £500. For Document B, the 'department' field is entirely missing from the source text. Staff time is scarce, so only documents the model cannot fix on its own should reach a person. Which retry strategy is correct?",
      es: "Tu pipeline de extracción comprueba que los importes de las partidas sumen el total declarado. En el documento A, la suma es £450 pero el total declarado es £500. En el documento B, el campo 'department' falta por completo en el texto fuente. El tiempo del personal es escaso, así que solo deben llegar a una persona los documentos que el modelo no puede corregir por sí mismo. ¿Qué estrategia de retry es la correcta?"
    },
    options: [
      {
        en: "Skip retries for both and flag them for human review.",
        es: "Omitir los retries en ambos y marcarlos para revisión humana.",
        correct: false,
        why: {
          en: "Document A's discrepancy can probably be fixed with error feedback, so sending it to a person spends the staff time the stem says to save and wastes the model's ability to self-correct.",
          es: "La discrepancia del documento A probablemente se puede corregir con feedback del error, así que mandarlo a una persona gasta el tiempo del personal que el enunciado dice que hay que ahorrar y desperdicia la capacidad de autocorrección del modelo."
        }
      },
      {
        en: "Retry both documents with the same prompt since extraction is non-deterministic.",
        es: "Reintentar ambos documentos con el mismo prompt, ya que la extracción no es determinista.",
        correct: false,
        why: {
          en: "Non-determinism does not create absent information. Document A may benefit from a retry; Document B cannot.",
          es: "El no determinismo no crea información ausente. El documento A puede beneficiarse de un retry; el documento B no."
        }
      },
      {
        en: "Retry Document A with the discrepancy error and flag Document B for human review since the information is absent from the source.",
        es: "Reintentar el documento A con el error de la discrepancia y marcar el documento B para revisión humana, ya que la información no está en la fuente.",
        correct: true,
        why: {
          en: "Document A has a correctable discrepancy: the model probably missed a line item that is on the page. Document B's information is genuinely absent, so retries are futile.",
          es: "El documento A tiene una discrepancia corregible: probablemente el modelo se saltó una partida que está en la página. La información del documento B realmente no existe, así que los retries son inútiles."
        }
      },
      {
        en: "Retry both: send the validation error for Document A and instruct the model to find the missing department for Document B by rereading the source.",
        es: "Reintentar ambos: enviar el error de validación para el documento A e indicarle al modelo que encuentre el departamento que falta en el documento B releyendo la fuente.",
        correct: false,
        why: {
          en: "Document B's department is not in the source; retrying cannot make information that does not exist appear.",
          es: "El departamento del documento B no está en la fuente; reintentar no puede hacer aparecer información que no existe."
        }
      }
    ],
    takeaway: {
      en: "Retry what is in the document, with the specific error; send what is absent to a human or to null.",
      es: "Reintenta lo que está en el documento, con el error específico; manda lo que falta a una persona o a null."
    },
    ref: "4-prompt-engineering/4-4-validation-retry-loops.html#practica"
  },
  {
    id: "4.4-02",
    domain: 4,
    lesson: "4.4",
    scenario: "extraction",
    objective: "Implementing follow-up requests that include the original document, the failed extraction, and specific validation errors for model self-correction",
    concept: "retry-with-error-feedback",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "When Pydantic validation fails, your pipeline sends a follow-up message: \"Your extraction failed validation. Please try again.\" Logs show that most retries reproduce the same error, such as line items that still sum to £450 against a stated total of £500. What change will most improve retry success?",
      es: "Cuando falla la validación de Pydantic, tu pipeline envía un mensaje de seguimiento: \"Your extraction failed validation. Please try again.\" Los logs muestran que la mayoría de los retries reproducen el mismo error, como partidas que siguen sumando £450 frente a un total declarado de £500. ¿Qué cambio mejorará más el éxito de los retries?"
    },
    options: [
      {
        en: "Send the failed extraction and the specific error messages, but leave out the original document to save input tokens.",
        es: "Enviar la extracción fallida y los mensajes de error específicos, pero dejar fuera el documento original para ahorrar tokens de entrada.",
        correct: false,
        why: {
          en: "Without the source document the model cannot find the line item it missed; it can only rearrange or invent numbers to make them add up.",
          es: "Sin el documento fuente, el modelo no puede encontrar la partida que se saltó; solo puede reordenar o inventar números para que cuadren."
        }
      },
      {
        en: "Keep the same message but allow up to five retries, because extraction output is non-deterministic.",
        es: "Mantener el mismo mensaje, pero permitir hasta cinco retries, porque la salida de la extracción no es determinista.",
        correct: false,
        why: {
          en: "Naive retries without the specific error give the model no guidance and tend to repeat the same failure; more attempts only add cost.",
          es: "Los retries ingenuos sin el error específico no le dan al modelo ninguna guía y tienden a repetir el mismo fallo; más intentos solo añaden costo."
        }
      },
      {
        en: "Send the original document, the failed extraction, and the specific Pydantic error messages in the follow-up request.",
        es: "Enviar en la request de seguimiento el documento original, la extracción fallida y los mensajes de error específicos de Pydantic.",
        correct: true,
        why: {
          en: "Retry-with-error-feedback gives the model the source to re-examine, what it produced, and exactly what went wrong, so it can look for the missing line item.",
          es: "El retry con feedback del error le da al modelo la fuente que debe volver a examinar, lo que produjo y exactamente qué salió mal, así que puede buscar la partida que falta."
        }
      },
      {
        en: "Raise the temperature on each retry so the model explores different interpretations of the document.",
        es: "Subir la temperatura en cada retry para que el modelo explore distintas interpretaciones del documento.",
        correct: false,
        why: {
          en: "More randomness does not tell the model what is wrong; it may change the output without fixing the discrepancy, or introduce new errors.",
          es: "Más aleatoriedad no le dice al modelo qué está mal; puede cambiar la salida sin corregir la discrepancia o introducir errores nuevos."
        }
      }
    ],
    takeaway: {
      en: "A useful retry sends three things: the original document, the failed extraction, and the specific validation error.",
      es: "Un retry útil envía tres cosas: el documento original, la extracción fallida y el error de validación específico."
    },
    ref: "4-prompt-engineering/4-4-validation-retry-loops.html#retry-feedback"
  },
  {
    id: "4.4-03",
    domain: 4,
    lesson: "4.4",
    scenario: "extraction",
    objective: "Identifying when retries will be ineffective (e.g., information exists only in an external document not provided) versus when they will succeed (format mismatches, structural output errors)",
    concept: "retry-external-document",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your pipeline extracts contract amendments. Validation fails on base_contract_value for one amendment, which says only \"the fee set out in Schedule 2 of the Master Agreement.\" The Master Agreement is not available to the pipeline. Three retries with the specific validation error have all failed. What should the pipeline do with this document?",
      es: "Tu pipeline extrae enmiendas de contratos. La validación falla en base_contract_value para una enmienda que solo dice \"the fee set out in Schedule 2 of the Master Agreement\" (la tarifa establecida en el Anexo 2 del Contrato Marco). El Contrato Marco no está disponible para el pipeline. Tres retries con el error de validación específico han fallado. ¿Qué debería hacer el pipeline con este documento?"
    },
    options: [
      {
        en: "Retry again with a firmer error message stating that base_contract_value is mandatory and must always be provided.",
        es: "Reintentar otra vez con un mensaje de error más firme que diga que base_contract_value es obligatorio y siempre debe proporcionarse.",
        correct: false,
        why: {
          en: "A firmer message cannot create information that is absent; it only pressures the model to fabricate a value.",
          es: "Un mensaje más firme no puede crear información ausente; solo presiona al modelo para que invente un valor."
        }
      },
      {
        en: "Add few-shot examples of amendments with correctly extracted contract values and run the extraction again.",
        es: "Añadir ejemplos few-shot de enmiendas con valores de contrato bien extraídos y volver a ejecutar la extracción.",
        correct: false,
        why: {
          en: "Few-shot examples help the model find information that is present in unusual structures; here the value is not in the document at all.",
          es: "Los ejemplos few-shot ayudan al modelo a encontrar información que está presente en estructuras poco habituales; aquí el valor no está en el documento en absoluto."
        }
      },
      {
        en: "Stop retrying and send it to human review (or null if allowed): the value exists only in a document not provided.",
        es: "Dejar de reintentar y enviarlo a revisión humana (o null si se permite): el valor solo existe en un documento que no se proporcionó.",
        correct: true,
        why: {
          en: "Retries only let the model re-examine what it was given. When the value lives in an external document, no number of retries can produce a correct value.",
          es: "Los retries solo permiten que el modelo vuelva a examinar lo que se le dio. Cuando el valor está en un documento externo, ningún número de retries puede producir un valor correcto."
        }
      },
      {
        en: "Keep retrying with the validation error until the extraction passes, up to a limit of ten attempts for each document.",
        es: "Seguir reintentando con el error de validación hasta que la extracción pase, con un límite de diez intentos por documento.",
        correct: false,
        why: {
          en: "Retries work for format and structural errors, not for absent information; the only way to \"pass\" would be a fabricated value.",
          es: "Los retries sirven para errores de formato y estructurales, no para información ausente; la única forma de \"pasar\" sería con un valor inventado."
        }
      }
    ],
    takeaway: {
      en: "Retries cannot recover information that exists only outside the provided document; route it to a human.",
      es: "Los retries no pueden recuperar información que solo existe fuera del documento proporcionado; envíala a una persona."
    },
    ref: "4-prompt-engineering/4-4-validation-retry-loops.html#limite"
  },
  {
    id: "4.4-04",
    domain: 4,
    lesson: "4.4",
    scenario: "extraction",
    objective: "The difference between semantic validation errors (values don't sum, wrong field placement) and schema syntax errors (eliminated by tool use)",
    concept: "syntax-vs-semantic-errors",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your team is moving invoice extraction from prompt-based JSON to tool_use with a strict JSON schema, and wants to remove retry handling for every failure type the new setup makes impossible. Which logged failure type will still need a validation-retry loop after the change?",
      es: "Tu equipo está pasando la extracción de facturas de JSON basado en el prompt a tool_use con un JSON schema estricto, y quiere quitar el manejo de retries para todos los tipos de fallo que la nueva configuración hace imposibles. ¿Qué tipo de fallo registrado seguirá necesitando un validation-retry loop después del cambio?"
    },
    options: [
      {
        en: "Line items that sum to £450 while stated_total is £500.",
        es: "Partidas que suman £450 mientras stated_total es £500.",
        correct: true,
        why: {
          en: "This is a semantic validation error: structurally valid output with values that do not agree. A schema cannot express that two numbers must match, so validation and retry are still needed.",
          es: "Es un error de validación semántica: una salida estructuralmente válida con valores que no concuerdan. Un schema no puede expresar que dos números deben coincidir, así que siguen haciendo falta validación y retry."
        }
      },
      {
        en: "Responses that fail to parse because of a trailing comma.",
        es: "Respuestas que no se pueden interpretar por una coma final sobrante.",
        correct: false,
        why: {
          en: "Malformed JSON is a schema syntax error, which tool_use with a strict schema eliminates.",
          es: "El JSON mal formado es un error de sintaxis del schema, que tool_use con un schema estricto elimina."
        }
      },
      {
        en: "Outputs where amount is returned as the string \"150\".",
        es: "Salidas en las que amount se devuelve como el string \"150\".",
        correct: false,
        why: {
          en: "A wrong data type is a schema syntax error; the strict schema enforces the declared number type.",
          es: "Un tipo de dato incorrecto es un error de sintaxis del schema; el schema estricto impone el tipo number declarado."
        }
      },
      {
        en: "Outputs that omit the required invoice_number field.",
        es: "Salidas que omiten el campo obligatorio invoice_number.",
        correct: false,
        why: {
          en: "A missing required field is a schema syntax error that strict tool use prevents.",
          es: "Un campo obligatorio que falta es un error de sintaxis del schema que el uso estricto de tools previene."
        }
      }
    ],
    takeaway: {
      en: "Strict tool_use removes syntax errors (malformed JSON, wrong types, missing fields); semantic errors still need validation and retry.",
      es: "tool_use estricto elimina los errores de sintaxis (JSON mal formado, tipos incorrectos, campos faltantes); los semánticos siguen necesitando validación y retry."
    },
    ref: "4-prompt-engineering/4-4-validation-retry-loops.html#tipos-error"
  },
  {
    id: "4.4-05",
    domain: 4,
    lesson: "4.4",
    scenario: "ci",
    objective: "Adding detected_pattern fields to structured findings to enable analysis of false positive patterns when developers dismiss findings",
    concept: "detected-pattern-field",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your CI review tool emits structured findings with file, line, severity, and description. Developers dismiss about 30% of findings, but the team cannot tell which kinds of code constructs are driving the dismissals, so prompt improvements are guesswork. What change best enables systematic improvement?",
      es: "Tu herramienta de revisión en CI emite hallazgos estructurados con archivo, línea, severidad y descripción. Los desarrolladores descartan alrededor del 30% de los hallazgos, pero el equipo no puede saber qué tipos de construcciones de código provocan los descartes, así que mejorar los prompts es pura suposición. ¿Qué cambio permite mejor una mejora sistemática?"
    },
    options: [
      {
        en: "Add a confidence field to every finding and hide from developers any finding that the model rates below 0.7.",
        es: "Añadir un campo de confianza a cada hallazgo y ocultar a los desarrolladores cualquier hallazgo que el modelo califique por debajo de 0.7.",
        correct: false,
        why: {
          en: "Hiding findings by uncalibrated confidence does not reveal which constructs cause false positives and may hide real issues.",
          es: "Ocultar hallazgos según una confianza sin calibrar no revela qué construcciones causan falsos positivos y puede ocultar problemas reales."
        }
      },
      {
        en: "Ask developers to pick a corrected severity whenever they dismiss a finding so the model learns the right severity.",
        es: "Pedir a los desarrolladores que elijan una severidad corregida cada vez que descarten un hallazgo para que el modelo aprenda la severidad correcta.",
        correct: false,
        why: {
          en: "Severity corrections do not identify which code constructs trigger the dismissed findings, and the model does not learn from them automatically.",
          es: "Las severidades corregidas no identifican qué construcciones de código disparan los hallazgos descartados, y el modelo no aprende de ellas automáticamente."
        }
      },
      {
        en: "Add a detected_pattern field naming the construct that triggered each finding, and analyze dismissals by pattern.",
        es: "Añadir un campo detected_pattern que nombre la construcción que disparó cada hallazgo y analizar los descartes por patrón.",
        correct: true,
        why: {
          en: "Grouping dismissed findings by detected_pattern shows which patterns need prompt refinement, creating a loop: extract, review, collect dismissals, refine, repeat.",
          es: "Agrupar los hallazgos descartados por detected_pattern muestra qué patrones necesitan refinar su prompt y crea un loop: extraer, revisar, recoger los descartes, refinar y repetir."
        }
      },
      {
        en: "Disable every category that has received at least one dismissal until its prompt has been fully rewritten.",
        es: "Desactivar todas las categorías que hayan recibido al menos un descarte hasta reescribir por completo su prompt.",
        correct: false,
        why: {
          en: "This would switch off nearly everything, and without pattern data the team still would not know what to change in each prompt.",
          es: "Esto apagaría casi todo, y sin datos por patrón el equipo seguiría sin saber qué cambiar en cada prompt."
        }
      }
    ],
    takeaway: {
      en: "detected_pattern turns dismissals into data: the most-dismissed patterns tell you which prompt to refine first.",
      es: "detected_pattern convierte los descartes en datos: los patrones más descartados indican qué prompt refinar primero."
    },
    ref: "4-prompt-engineering/4-4-validation-retry-loops.html#detected-pattern"
  },
  {
    id: "4.4-06",
    domain: 4,
    lesson: "4.4",
    scenario: "extraction",
    objective: "Designing self-correction validation flows: extracting \"calculated_total\" alongside \"stated_total\" to flag discrepancies, adding \"conflict_detected\" booleans for inconsistent source data",
    concept: "self-correction-fields",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "You are redesigning the invoice extraction schema. Some extractions have line items that do not match the invoice total, and some invoices contradict themselves, for example \"payment due: 30 days\" on one page and \"payment terms: net 60\" on another. You want the extraction itself to flag these problems rather than having them discovered later. Which schema additions should you make?",
      es: "Estás rediseñando el schema de extracción de facturas. Algunas extracciones tienen partidas que no coinciden con el total de la factura, y algunas facturas se contradicen, por ejemplo \"payment due: 30 days\" en una página y \"payment terms: net 60\" en otra. Quieres que la propia extracción señale estos problemas en lugar de que se descubran después. ¿Qué añadidos al schema deberías hacer?"
    },
    options: [
      {
        en: "Extract calculated_total (the sum of extracted line items) alongside stated_total (the total printed on the invoice).",
        es: "Extraer calculated_total (la suma de las partidas extraídas) junto con stated_total (el total impreso en la factura).",
        correct: true,
        why: {
          en: "When the two differ, the extraction carries its own discrepancy signal without external logic.",
          es: "Cuando los dos difieren, la extracción lleva su propia señal de discrepancia sin lógica externa."
        }
      },
      {
        en: "Keep a single total field and instruct the model to use the larger value when line items and the total disagree.",
        es: "Mantener un único campo total e indicarle al modelo que use el valor mayor cuando las partidas y el total no coincidan.",
        correct: false,
        why: {
          en: "This hides the discrepancy and encodes a guess; the goal is to surface it, not to resolve it silently.",
          es: "Esto oculta la discrepancia y codifica una suposición; el objetivo es hacerla visible, no resolverla en silencio."
        }
      },
      {
        en: "Add a conflict_detected boolean and capture both conflicting values instead of choosing one.",
        es: "Añadir un booleano conflict_detected y capturar ambos valores en conflicto en lugar de elegir uno.",
        correct: true,
        why: {
          en: "Flagging inconsistent source data, with both values preserved, lets the case go to review instead of being silently resolved by a guess.",
          es: "Señalar los datos inconsistentes de la fuente, conservando ambos valores, permite que el caso vaya a revisión en lugar de resolverse en silencio con una suposición."
        }
      },
      {
        en: "Instruct the model to keep whichever payment term appears last in the document and discard the other.",
        es: "Indicarle al modelo que conserve el plazo de pago que aparezca al final del documento y descarte el otro.",
        correct: false,
        why: {
          en: "Picking one value when the source contradicts itself is guessing; the conflict should be flagged with both values extracted.",
          es: "Elegir un valor cuando la fuente se contradice es adivinar; el conflicto debe señalarse con ambos valores extraídos."
        }
      },
      {
        en: "Add an overall extraction_confidence score and automatically accept any invoice that the model rates above 0.9.",
        es: "Añadir una puntuación global extraction_confidence y aceptar automáticamente cualquier factura que el modelo califique por encima de 0.9.",
        correct: false,
        why: {
          en: "Uncalibrated self-reported confidence does not detect arithmetic discrepancies or source conflicts, and a confident model would auto-accept them.",
          es: "La confianza autodeclarada sin calibrar no detecta discrepancias aritméticas ni conflictos en la fuente, y un modelo seguro de sí mismo los aceptaría automáticamente."
        }
      }
    ],
    takeaway: {
      en: "Build self-checks into the schema: calculated_total vs stated_total for sums, conflict_detected for contradictory sources.",
      es: "Incorpora autocomprobaciones al schema: calculated_total frente a stated_total para las sumas y conflict_detected para las fuentes contradictorias."
    },
    ref: "4-prompt-engineering/4-4-validation-retry-loops.html#autocorreccion"
  },
  {
    id: "4.4-07",
    domain: 4,
    lesson: "4.4",
    scenario: "extraction",
    objective: "Retry-with-error-feedback: appending specific validation errors to the prompt on retry to guide the model toward correction",
    concept: "pydantic-semantic-layer",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your Python extraction service validates every tool_use result with a Pydantic model whose validators check that line items sum to stated_total and that due_date is not before issue_date. Since the tool now uses a strict JSON schema, a teammate proposes deleting the Pydantic layer as redundant. How should you respond?",
      es: "Tu servicio de extracción en Python valida cada resultado de tool_use con un modelo de Pydantic cuyos validadores comprueban que las partidas sumen stated_total y que due_date no sea anterior a issue_date. Como la tool ya usa un JSON schema estricto, un compañero propone borrar la capa de Pydantic por redundante. ¿Cómo deberías responder?"
    },
    options: [
      {
        en: "Keep it: the schema enforces structure, while sums and date order need validators whose field-level errors feed retries.",
        es: "Mantenerla: el schema impone la estructura, mientras que las sumas y el orden de las fechas necesitan validadores cuyos errores por campo alimentan los retries.",
        correct: true,
        why: {
          en: "A JSON schema cannot express that two numbers must match or that dates must be ordered. Pydantic validators encode those rules and produce the specific error messages the retry loop sends back.",
          es: "Un JSON schema no puede expresar que dos números deben coincidir ni que las fechas deben estar en orden. Los validadores de Pydantic codifican esas reglas y producen los mensajes de error específicos que el loop de retry devuelve al modelo."
        }
      },
      {
        en: "Delete it: a strict JSON schema already enforces both the structure and the business rules, so the validators never fail.",
        es: "Borrarla: un JSON schema estricto ya impone tanto la estructura como las reglas de negocio, así que los validadores nunca fallan.",
        correct: false,
        why: {
          en: "Strict schemas eliminate syntax errors only; semantic errors such as mismatched sums pass the schema.",
          es: "Los schemas estrictos solo eliminan los errores de sintaxis; los errores semánticos, como sumas que no cuadran, pasan el schema."
        }
      },
      {
        en: "Keep it only for type checking, since that is the part of validation a strict JSON schema does not cover.",
        es: "Mantenerla solo para comprobar tipos, ya que esa es la parte de la validación que un JSON schema estricto no cubre.",
        correct: false,
        why: {
          en: "This is backwards: types are exactly what the strict schema already enforces, while cross-field rules are what it cannot express.",
          es: "Es al revés: los tipos son justo lo que el schema estricto ya impone, mientras que las reglas entre campos son lo que no puede expresar."
        }
      },
      {
        en: "Replace it with a second Claude instance that reads every extraction and approves or rejects it before import.",
        es: "Sustituirla por una segunda instancia de Claude que lea cada extracción y la apruebe o rechace antes de importarla.",
        correct: false,
        why: {
          en: "Arithmetic and date-order checks are deterministic rules; code validates them reliably and cheaply, and returns precise errors for the retry.",
          es: "Las comprobaciones de aritmética y orden de fechas son reglas deterministas; el código las valida de forma fiable y barata, y devuelve errores precisos para el retry."
        }
      }
    ],
    takeaway: {
      en: "Pydantic is not redundant with tool_use: the schema enforces structure, validators enforce cross-field semantics and supply the retry errors.",
      es: "Pydantic no es redundante con tool_use: el schema impone la estructura y los validadores imponen la semántica entre campos y dan los errores para el retry."
    },
    ref: "4-prompt-engineering/4-4-validation-retry-loops.html#pydantic"
  }
);

// Lección 4.5 · Batch Processing Strategies
window.CCARF_BANK.push(
  {
    id: "4.5-01",
    domain: 4,
    lesson: "4.5",
    scenario: "ci",
    objective: "Matching API approach to workflow latency requirements: synchronous API for blocking pre-merge checks, batch API for overnight/weekly analysis",
    concept: "sync-vs-batch-matching",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "Your team wants to reduce API costs for automated analysis. Currently, real-time Claude calls power two workflows: (1) a blocking pre-merge check that must complete before developers can merge, and (2) a technical debt report generated overnight for review the next morning. Your manager proposes switching both to the Message Batches API for its 50% cost savings. How should you evaluate this proposal?",
      es: "Tu equipo quiere reducir los costos de API del análisis automatizado. Hoy, llamadas a Claude en tiempo real alimentan dos flujos: (1) una revisión bloqueante previa al merge que debe terminar antes de que los desarrolladores puedan hacer merge, y (2) un informe de deuda técnica que se genera de noche para revisarlo a la mañana siguiente. Tu responsable propone pasar ambos a la Message Batches API por su 50% de ahorro. ¿Cómo deberías evaluar esta propuesta?"
    },
    options: [
      {
        en: "Use batch processing for the technical debt reports only; keep real-time calls for pre-merge checks.",
        es: "Usar procesamiento por lotes solo para los informes de deuda técnica; mantener llamadas en tiempo real para las revisiones previas al merge.",
        correct: true,
        why: {
          en: "The Message Batches API offers 50% cost savings but has processing times up to 24 hours with no guaranteed latency SLA. This makes it unsuitable for blocking pre-merge checks where developers wait for results, but ideal for overnight batch jobs like technical debt reports.",
          es: "La Message Batches API ofrece un 50% de ahorro, pero tiene tiempos de procesamiento de hasta 24 horas sin SLA de latencia garantizado. Eso la hace inadecuada para las revisiones bloqueantes previas al merge, en las que los desarrolladores esperan los resultados, pero ideal para trabajos batch nocturnos como los informes de deuda técnica."
        }
      },
      {
        en: "Switch both workflows to batch processing with status polling to check for completion.",
        es: "Pasar ambos flujos a procesamiento por lotes, con consulta periódica del estado (polling) para comprobar cuándo terminan.",
        correct: false,
        why: {
          en: "Relying on \"often faster\" completion isn't acceptable for blocking workflows.",
          es: "Confiar en que el batch \"a menudo termina antes\" no es aceptable para flujos bloqueantes."
        }
      },
      {
        en: "Keep real-time calls for both workflows to avoid batch result ordering issues.",
        es: "Mantener llamadas en tiempo real para ambos flujos para evitar problemas con el orden de los resultados del batch.",
        correct: false,
        why: {
          en: "This reflects a misconception: batch results can be correlated using custom_id fields.",
          es: "Refleja una idea equivocada: los resultados del batch se pueden correlacionar con los campos custom_id."
        }
      },
      {
        en: "Switch both to batch processing with a timeout fallback to real-time if batches take too long.",
        es: "Pasar ambos a procesamiento por lotes, con un respaldo por timeout a tiempo real si los batches tardan demasiado.",
        correct: false,
        why: {
          en: "This adds unnecessary complexity when the simpler solution is matching each API to its appropriate use case.",
          es: "Añade una complejidad innecesaria cuando la solución más sencilla es emparejar cada API con su caso de uso adecuado."
        }
      }
    ],
    takeaway: {
      en: "Batch only for latency-tolerant work; blocking workflows stay on the synchronous API.",
      es: "Batch solo para el trabajo tolerante a la latencia; los flujos bloqueantes se quedan en la API sincrónica."
    },
    ref: "4-prompt-engineering/4-5-batch-processing.html#regla"
  },
  {
    id: "4.5-02",
    domain: 4,
    lesson: "4.5",
    scenario: "ci",
    objective: "Batch processing is appropriate for non-blocking, latency-tolerant workloads (overnight reports, weekly audits, nightly test generation) and inappropriate for blocking workflows (pre-merge checks)",
    concept: "sync-vs-batch-matching",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "Your manager proposes moving both your blocking pre-merge code review and your overnight technical debt report to the Message Batches API for 50% cost savings. Your manager wants that saving on any workload that can wait for its results. How should you evaluate the proposal?",
      es: "Tu responsable propone pasar a la Message Batches API tanto tu revisión de código bloqueante previa al merge como tu informe nocturno de deuda técnica, para ahorrar un 50%. Tu responsable quiere ese ahorro en cualquier carga de trabajo que pueda esperar sus resultados. ¿Cómo deberías evaluar la propuesta?"
    },
    options: [
      {
        en: "Use batch processing for the technical debt reports only, but keep real-time calls for pre-merge checks.",
        es: "Usar procesamiento por lotes solo para los informes de deuda técnica, pero mantener llamadas en tiempo real para los pre-merge checks.",
        correct: true,
        why: {
          en: "Pre-merge checks are blocking workflows where developers wait, and the batch API's 24-hour window makes them unsuitable. Technical debt reports run overnight and are latency-tolerant.",
          es: "Los pre-merge checks son flujos bloqueantes en los que los desarrolladores esperan, y la ventana de 24 horas de la batch API los hace inadecuados. Los informes de deuda técnica se ejecutan de noche y son tolerantes a la latencia."
        }
      },
      {
        en: "Switch both to batch processing with status polling to check for completion.",
        es: "Pasar ambos al procesamiento por lotes, con consulta periódica del estado (status polling) para comprobar cuándo terminan.",
        correct: false,
        why: {
          en: "Batch processing has no guaranteed latency SLA; polling for status does not make it suitable for blocking pre-merge checks.",
          es: "El procesamiento por lotes no tiene un SLA de latencia garantizado; consultar el estado no lo vuelve adecuado para pre-merge checks bloqueantes."
        }
      },
      {
        en: "Switch both the pre-merge checks and the debt reports to batch processing, with a timeout fallback to real-time if a batch overruns.",
        es: "Pasar al procesamiento por lotes tanto los pre-merge checks como los informes de deuda, con un respaldo por timeout a tiempo real si un batch se retrasa.",
        correct: false,
        why: {
          en: "This adds unnecessary complexity. Match each API to its latency requirement: synchronous for blocking work, batch for latency-tolerant work.",
          es: "Añade complejidad innecesaria. Empareja cada API con su requisito de latencia: sincrónica para lo bloqueante, batch para lo tolerante a la latencia."
        }
      },
      {
        en: "Keep real-time calls for both to avoid batch result ordering issues.",
        es: "Mantener llamadas en tiempo real para ambos, para evitar problemas con el orden de los resultados del batch.",
        correct: false,
        why: {
          en: "Batch results are matched to their requests by custom_id, so ordering is not a problem. Keeping the overnight report on real-time calls also gives up the saving on a workload that can wait.",
          es: "Los resultados del batch se emparejan con sus requests por custom_id, así que el orden no es un problema. Mantener el informe nocturno en llamadas en tiempo real además renuncia al ahorro en una carga que puede esperar."
        }
      }
    ],
    takeaway: {
      en: "Ask whether someone is waiting for the result: if yes, synchronous; if not, batch.",
      es: "Pregunta si alguien espera el resultado: si sí, sincrónico; si no, batch."
    },
    ref: "4-prompt-engineering/4-5-batch-processing.html#practica"
  },
  {
    id: "4.5-03",
    domain: 4,
    lesson: "4.5",
    scenario: "extraction",
    objective: "Calculating batch submission frequency based on SLA constraints (e.g., 4-hour windows to guarantee 30-hour SLA with 24-hour batch processing)",
    concept: "batch-sla-frequency",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Customer contracts arrive for extraction throughout the day, and you promise a result within 30 hours of each contract's arrival. You plan to use the Message Batches API, whose processing window is up to 24 hours, and you need some buffer for preparing and validating each batch. How often should you submit batches?",
      es: "Los contratos de clientes llegan para extracción a lo largo del día, y prometes un resultado en menos de 30 horas desde la llegada de cada contrato. Planeas usar la Message Batches API, cuya ventana de procesamiento es de hasta 24 horas, y necesitas algo de margen para preparar y validar cada batch. ¿Cada cuánto deberías enviar batches?"
    },
    options: [
      {
        en: "Every 6 hours, because 30 hours minus the 24-hour window leaves exactly 6 hours to accumulate requests.",
        es: "Cada 6 horas, porque 30 horas menos la ventana de 24 deja exactamente 6 horas para acumular requests.",
        correct: false,
        why: {
          en: "A contract arriving just after a submission waits 6 hours and then may take 24: the full 30 hours, with no buffer for preparation or delays.",
          es: "Un contrato que llega justo después de un envío espera 6 horas y luego puede tardar 24: las 30 horas completas, sin margen para la preparación ni para retrasos."
        }
      },
      {
        en: "Once a day at midnight, since 24 hours of processing already fits inside the 30-hour commitment.",
        es: "Una vez al día a medianoche, ya que 24 horas de procesamiento ya caben dentro del compromiso de 30 horas.",
        correct: false,
        why: {
          en: "This ignores waiting time: a contract arriving just after midnight waits almost 24 hours before submission, reaching nearly 48 hours in the worst case.",
          es: "Ignora el tiempo de espera: un contrato que llega justo después de medianoche espera casi 24 horas hasta el envío, y llega a casi 48 horas en el peor caso."
        }
      },
      {
        en: "Every 4 hours, so the longest wait plus 24 hours of processing is 28 hours, leaving a 2-hour buffer.",
        es: "Cada 4 horas, para que la espera más larga más 24 horas de procesamiento sume 28 horas y deje 2 horas de margen.",
        correct: true,
        why: {
          en: "Working backward: 30 − 24 = 6 hours for waiting and preparation. A 4-hour cadence keeps the worst case at 28 hours, inside the SLA with a buffer.",
          es: "Calculando hacia atrás: 30 − 24 = 6 horas para la espera y la preparación. Un envío cada 4 horas deja el peor caso en 28 horas, dentro del SLA y con margen."
        }
      },
      {
        en: "Every 12 hours, because batches usually finish within a few hours, well inside the 24-hour window.",
        es: "Cada 12 horas, porque los batches suelen terminar en pocas horas, muy dentro de la ventana de 24 horas.",
        correct: false,
        why: {
          en: "The batch API has no latency SLA; plans must assume the full 24 hours, which with a 12-hour wait reaches 36 hours.",
          es: "La batch API no tiene SLA de latencia; la planificación debe suponer las 24 horas completas, que con 12 horas de espera llegan a 36 horas."
        }
      }
    ],
    takeaway: {
      en: "Work backward from the SLA: submission interval + 24 hours + preparation must stay under the deadline.",
      es: "Calcula hacia atrás desde el SLA: intervalo de envío + 24 horas + preparación debe quedar por debajo del plazo."
    },
    ref: "4-prompt-engineering/4-5-batch-processing.html#sla"
  },
  {
    id: "4.5-04",
    domain: 4,
    lesson: "4.5",
    scenario: "ci",
    objective: "The batch API does not support multi-turn tool calling within a single request (cannot execute tools mid-request and return results)",
    concept: "batch-no-multi-turn-tools",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A nightly code audit analyzes each changed file and, partway through its analysis, must call your internal get_code_owner tool and continue reasoning from the owner's history. The job is latency-tolerant, so your manager wants to move it to the Message Batches API unchanged. What is the main problem with this plan?",
      es: "Una auditoría de código nocturna analiza cada archivo modificado y, a mitad del análisis, debe llamar a tu tool interna get_code_owner y seguir razonando a partir del historial del responsable. El trabajo es tolerante a la latencia, así que tu responsable quiere pasarlo sin cambios a la Message Batches API. ¿Cuál es el principal problema de este plan?"
    },
    options: [
      {
        en: "Batch results can come back in any order, so the audit would be unable to tell which file each result belongs to.",
        es: "Los resultados del batch pueden volver en cualquier orden, así que la auditoría no podría saber a qué archivo pertenece cada resultado.",
        correct: false,
        why: {
          en: "Ordering is not a problem: each request carries a custom_id that correlates it with its result.",
          es: "El orden no es un problema: cada request lleva un custom_id que la correlaciona con su resultado."
        }
      },
      {
        en: "A nightly job may not be finished by morning, because the batch API offers no guaranteed latency SLA of any kind.",
        es: "Un trabajo nocturno podría no haber terminado por la mañana, porque la batch API no ofrece ningún SLA de latencia garantizado.",
        correct: false,
        why: {
          en: "The lack of an SLA matters for blocking workflows; the scenario says this job is latency-tolerant. The real blocker is the mid-request tool call.",
          es: "La falta de SLA importa en los flujos bloqueantes; el escenario dice que este trabajo es tolerante a la latencia. El verdadero bloqueo es la llamada a la tool a mitad de la request."
        }
      },
      {
        en: "A batch request cannot run your tool mid-request and continue from its result, so that step must stay synchronous.",
        es: "Una batch request no puede ejecutar tu tool a mitad de la request y continuar a partir de su resultado, así que ese paso debe seguir siendo sincrónico.",
        correct: true,
        why: {
          en: "The batch API does not support multi-turn tool calling within a single request, so a workflow that must run a tool during processing needs the synchronous API for that step (or the lookup resolved before submission).",
          es: "La batch API no admite tool calling multi-turno dentro de una sola request, así que un flujo que debe ejecutar una tool durante el procesamiento necesita la API sincrónica para ese paso (o resolver la consulta antes del envío)."
        }
      },
      {
        en: "Batch requests must set tool_choice to \"any\", which would force an unwanted tool call on every single file in the audit.",
        es: "Las batch requests deben configurar tool_choice como \"any\", lo que forzaría una llamada a tool no deseada en cada archivo de la auditoría.",
        correct: false,
        why: {
          en: "There is no such requirement. The issue is that a batch item cannot run your tool and resume, whatever tool_choice is set to.",
          es: "No existe tal requisito. El problema es que un elemento del batch no puede ejecutar tu tool y continuar, sea cual sea el tool_choice."
        }
      }
    ],
    takeaway: {
      en: "Batch cannot run your own tool mid-request and continue; keep tool-dependent steps synchronous.",
      es: "El batch no puede ejecutar tu propia tool a mitad de la request y continuar; mantén sincrónicos los pasos que dependen de tools."
    },
    ref: "4-prompt-engineering/4-5-batch-processing.html#tools"
  },
  {
    id: "4.5-05",
    domain: 4,
    lesson: "4.5",
    scenario: "extraction",
    objective: "Handling batch failures: resubmitting only failed documents (identified by custom_id) with appropriate modifications (e.g., chunking documents that exceeded context limits)",
    concept: "batch-failure-resubmit",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A batch of 10,000 contract extractions has ended. 9,820 requests succeeded and 180 errored, most of them very long contracts that exceeded context limits. Each request was submitted with a unique custom_id. What is the most cost-effective way to complete the job?",
      es: "Ha terminado un batch de 10.000 extracciones de contratos. 9.820 requests salieron bien y 180 dieron error, la mayoría contratos muy largos que superaron los límites de contexto. Cada request se envió con un custom_id único. ¿Cuál es la forma más rentable de completar el trabajo?"
    },
    options: [
      {
        en: "Resubmit the entire batch with a higher max_tokens so that every contract is processed under the same settings.",
        es: "Reenviar el batch completo con un max_tokens mayor para que todos los contratos se procesen con la misma configuración.",
        correct: false,
        why: {
          en: "This pays again for 9,820 documents that already succeeded, and max_tokens limits output length, not input context, so oversized inputs would still fail.",
          es: "Así se paga otra vez por 9.820 documentos que ya salieron bien, y max_tokens limita la longitud de la salida, no el contexto de entrada, así que las entradas demasiado grandes seguirían fallando."
        }
      },
      {
        en: "Identify the 180 failures by custom_id and resubmit only those, chunking the oversized contracts before resubmission.",
        es: "Identificar los 180 fallos por custom_id y reenviar solo esos, fragmentando (chunking) los contratos demasiado grandes antes de reenviarlos.",
        correct: true,
        why: {
          en: "Resubmitting only the failures avoids paying again for successes, and chunking addresses the cause of the failure instead of repeating it.",
          es: "Reenviar solo los fallos evita pagar otra vez por los éxitos, y el chunking ataca la causa del fallo en lugar de repetirla."
        }
      },
      {
        en: "Resubmit only the 180 failures unchanged, identifying them by their position in the results file rather than by custom_id.",
        es: "Reenviar solo los 180 fallos sin cambios, identificándolos por su posición en el archivo de resultados en lugar de por custom_id.",
        correct: false,
        why: {
          en: "Results are not guaranteed to come back in submission order, so position is unreliable; and resubmitting unchanged contracts that exceeded context limits will fail again.",
          es: "No está garantizado que los resultados vuelvan en el orden de envío, así que la posición no es fiable; y reenviar sin cambios contratos que superaron los límites de contexto volverá a fallar."
        }
      },
      {
        en: "Reprocess the 180 failures one by one through the synchronous API using the same prompt and the same contract text.",
        es: "Volver a procesar los 180 fallos uno por uno con la API sincrónica, usando el mismo prompt y el mismo texto de contrato.",
        correct: false,
        why: {
          en: "Switching APIs gives up the batch discount and, without chunking, the oversized contracts still exceed context limits.",
          es: "Cambiar de API renuncia al descuento del batch y, sin chunking, los contratos demasiado grandes siguen superando los límites de contexto."
        }
      }
    ],
    takeaway: {
      en: "On batch failures, resubmit only the failed custom_ids, modified to fix the cause (for example, chunking).",
      es: "Ante fallos en un batch, reenvía solo los custom_id fallidos, modificados para corregir la causa (por ejemplo, con chunking)."
    },
    ref: "4-prompt-engineering/4-5-batch-processing.html#fallos"
  },
  {
    id: "4.5-06",
    domain: 4,
    lesson: "4.5",
    scenario: "extraction",
    objective: "Using prompt refinement on a sample set before batch-processing large volumes to maximize first-pass success rates and reduce iterative resubmission costs",
    concept: "batch-prep-practices",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "You are about to extract data from 50,000 supplier contracts with the Message Batches API. The contracts vary widely in layout, and the extraction prompt is new and has not yet been run against real documents. Which practices will most reduce total cost and rework?",
      es: "Estás a punto de extraer datos de 50.000 contratos de proveedores con la Message Batches API. Los contratos varían mucho de formato, y el prompt de extracción es nuevo y todavía no se ha probado con documentos reales. ¿Qué prácticas reducirán más el costo total y el retrabajo?"
    },
    options: [
      {
        en: "Submit all 50,000 contracts right away and refine the prompt afterwards, based on which of the documents end up failing.",
        es: "Enviar los 50.000 contratos de inmediato y refinar el prompt después, según cuáles de los documentos terminen fallando.",
        correct: false,
        why: {
          en: "With an untested prompt the first-pass failure rate is likely to be high, and each failure costs a resubmission; refining first is cheaper.",
          es: "Con un prompt sin probar, la tasa de fallos en la primera pasada probablemente será alta, y cada fallo cuesta un reenvío; refinar antes es más barato."
        }
      },
      {
        en: "Refine the prompt on a representative sample of 5 to 10 contracts, layouts and edge cases included, before the full batch.",
        es: "Refinar el prompt en una muestra representativa de 5 a 10 contratos, con sus formatos y casos límite, antes del batch completo.",
        correct: true,
        why: {
          en: "Sample-set refinement maximizes the first-pass success rate, and every document that succeeds the first time is one less paid resubmission.",
          es: "Refinar con una muestra maximiza la tasa de éxito en la primera pasada, y cada documento que sale bien a la primera es un reenvío pagado menos."
        }
      },
      {
        en: "Rely on results being returned in submission order to map each result to its contract, avoiding the overhead of IDs.",
        es: "Confiar en que los resultados vuelvan en el orden de envío para asociar cada resultado con su contrato, evitando la sobrecarga de los IDs.",
        correct: false,
        why: {
          en: "Result order is not something to rely on; custom_id is the mechanism for correlating batch requests and responses.",
          es: "El orden de los resultados no es algo en lo que se pueda confiar; custom_id es el mecanismo para correlacionar requests y respuestas del batch."
        }
      },
      {
        en: "Give every request a unique custom_id so that failed documents can be identified and resubmitted selectively.",
        es: "Darle a cada request un custom_id único para poder identificar y reenviar de forma selectiva los documentos que fallen.",
        correct: true,
        why: {
          en: "custom_id correlates each request with its result, which is what makes resubmitting only the failures possible.",
          es: "custom_id correlaciona cada request con su resultado, y eso es lo que permite reenviar solo los fallos."
        }
      },
      {
        en: "Plan for results within an hour, since batches usually finish quickly, and schedule downstream jobs on that basis.",
        es: "Planificar con resultados en una hora, ya que los batches suelen terminar rápido, y programar los trabajos posteriores con esa base.",
        correct: false,
        why: {
          en: "The batch API has no latency SLA; plans must assume up to 24 hours, not the typical case.",
          es: "La batch API no tiene SLA de latencia; la planificación debe suponer hasta 24 horas, no el caso típico."
        }
      }
    ],
    takeaway: {
      en: "Before a large batch, refine prompts on a small representative sample and give each request a unique custom_id.",
      es: "Antes de un batch grande, refina los prompts en una muestra pequeña y representativa y dale a cada request un custom_id único."
    },
    ref: "4-prompt-engineering/4-5-batch-processing.html#prompts"
  },
  {
    id: "4.5-07",
    domain: 4,
    lesson: "4.5",
    scenario: "ci",
    objective: "The Message Batches API: 50% cost savings, up to 24-hour processing window, no guaranteed latency SLA",
    concept: "batch-no-latency-sla",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your CI system generates unit tests for the code merged during the day. The job is submitted to the Message Batches API at 11 p.m., and the tests must be in the repository by 7 a.m. for the morning build. So far, batches have always finished within an hour. What is the main risk of this design?",
      es: "Tu sistema de CI genera tests unitarios para el código integrado durante el día. El trabajo se envía a la Message Batches API a las 11 p. m., y los tests deben estar en el repositorio a las 7 a. m. para el build de la mañana. Hasta ahora, los batches siempre han terminado en menos de una hora. ¿Cuál es el principal riesgo de este diseño?"
    },
    options: [
      {
        en: "Batch results come back in random order, so the generated tests cannot be matched to the files they cover.",
        es: "Los resultados del batch vuelven en orden aleatorio, así que los tests generados no se pueden asociar a los archivos que cubren.",
        correct: false,
        why: {
          en: "custom_id correlates each request with its result, so ordering is not a risk.",
          es: "custom_id correlaciona cada request con su resultado, así que el orden no es un riesgo."
        }
      },
      {
        en: "Batches submitted outside business hours are queued until the next working day begins.",
        es: "Los batches enviados fuera del horario laboral se ponen en cola hasta que empieza el siguiente día hábil.",
        correct: false,
        why: {
          en: "No such rule exists. The real constraint is the processing window of up to 24 hours with no SLA.",
          es: "No existe tal regla. La restricción real es la ventana de procesamiento de hasta 24 horas sin SLA."
        }
      },
      {
        en: "Test generation requires multi-turn tool calling, which the batch API does not support.",
        es: "La generación de tests requiere tool calling multi-turno, que la batch API no admite.",
        correct: false,
        why: {
          en: "Generating tests from code included in the prompt does not need a tool call mid-request; the scenario describes no tool use.",
          es: "Generar tests a partir del código incluido en el prompt no necesita una llamada a tool a mitad de la request; el escenario no describe ningún uso de tools."
        }
      },
      {
        en: "The batch API has no latency SLA and may take up to 24 hours, so the tests may not be ready by 7 a.m.",
        es: "La batch API no tiene SLA de latencia y puede tardar hasta 24 horas, así que puede que los tests no estén listos a las 7 a. m.",
        correct: true,
        why: {
          en: "Batch processing can take up to 24 hours with no guaranteed latency; a hard 8-hour deadline cannot be designed around the typical case.",
          es: "El procesamiento batch puede tardar hasta 24 horas sin latencia garantizada; un plazo fijo de 8 horas no se puede diseñar alrededor del caso típico."
        }
      }
    ],
    takeaway: {
      en: "Batch has no latency SLA: design for the full 24-hour window, not for how fast batches usually finish.",
      es: "El batch no tiene SLA de latencia: diseña para la ventana completa de 24 horas, no para lo rápido que suelen terminar."
    },
    ref: "4-prompt-engineering/4-5-batch-processing.html#que-saber"
  }
);

// Lección 4.6 · Multi-Instance and Multi-Pass Review
window.CCARF_BANK.push(
  {
    id: "4.6-01",
    domain: 4,
    lesson: "4.6",
    scenario: "ci",
    objective: "Splitting large multi-file reviews into focused per-file passes for local issues plus separate integration passes for cross-file data flow analysis",
    concept: "per-file-plus-integration",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "A pull request modifies 14 files across the stock tracking module. Your single-pass review analyzing all files together produces inconsistent results: detailed feedback for some files but superficial comments for others, obvious bugs missed, and contradictory feedback—flagging a pattern as problematic in one file while approving identical code elsewhere in the same PR. How should you restructure the review?",
      es: "Un pull request modifica 14 archivos del módulo de control de inventario. Tu revisión de una sola pasada, que analiza todos los archivos juntos, produce resultados inconsistentes: comentarios detallados en algunos archivos pero superficiales en otros, bugs obvios que se pasan por alto y comentarios contradictorios: marca un patrón como problemático en un archivo mientras aprueba código idéntico en otro lugar del mismo PR. ¿Cómo deberías reestructurar la revisión?"
    },
    options: [
      {
        en: "Split into focused passes: analyze each file individually for local issues, then run a separate integration-focused pass examining cross-file data flow.",
        es: "Dividirla en pasadas enfocadas: analizar cada archivo por separado en busca de problemas locales y después ejecutar una pasada aparte, centrada en la integración, que examine el flujo de datos entre archivos.",
        correct: true,
        why: {
          en: "Splitting reviews into focused passes directly addresses the root cause: attention dilution when processing many files at once. File-by-file analysis ensures consistent depth, while a separate integration pass catches cross-file issues.",
          es: "Dividir la revisión en pasadas enfocadas ataca directamente la causa de fondo: la dilución de la atención al procesar muchos archivos a la vez. El análisis archivo por archivo asegura una profundidad constante, y una pasada de integración aparte detecta los problemas entre archivos."
        }
      },
      {
        en: "Require developers to split large PRs into smaller submissions of 3-4 files before the automated review runs.",
        es: "Exigir a los desarrolladores que dividan los PR grandes en entregas más pequeñas de 3 o 4 archivos antes de que se ejecute la revisión automática.",
        correct: false,
        why: {
          en: "This shifts burden to developers without improving the system.",
          es: "Traslada la carga a los desarrolladores sin mejorar el sistema."
        }
      },
      {
        en: "Switch to a higher-tier model with a larger context window to give all 14 files adequate attention in one pass.",
        es: "Cambiar a un modelo de nivel superior con una ventana de contexto más grande para dar a los 14 archivos la atención adecuada en una sola pasada.",
        correct: false,
        why: {
          en: "This misunderstands that larger context windows don't solve attention quality issues.",
          es: "No entiende que las ventanas de contexto más grandes no resuelven los problemas de calidad de la atención."
        }
      },
      {
        en: "Run three independent review passes on the full PR and only flag issues that appear in at least two of the three runs.",
        es: "Ejecutar tres pasadas de revisión independientes sobre el PR completo y marcar solo los problemas que aparezcan en al menos dos de las tres.",
        correct: false,
        why: {
          en: "This would actually suppress detection of real bugs by requiring consensus on issues that may only be caught intermittently.",
          es: "En realidad suprimiría la detección de bugs reales al exigir consenso sobre problemas que quizá solo se detectan de forma intermitente."
        }
      }
    ],
    takeaway: {
      en: "Attention dilution: per-file passes for local issues plus a separate cross-file integration pass.",
      es: "Dilución de la atención: pasadas por archivo para los problemas locales más una pasada aparte de integración entre archivos."
    },
    ref: "4-prompt-engineering/4-6-multi-pass-review.html#multi-pass"
  },
  {
    id: "4.6-02",
    domain: 4,
    lesson: "4.6",
    scenario: "ci",
    objective: "Multi-pass review: splitting large reviews into per-file local analysis passes plus cross-file integration passes to avoid attention dilution and contradictory findings",
    concept: "per-file-plus-integration",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A PR that modifies 14 files gets an inconsistent review: detailed feedback on some files, superficial comments on others, and contradictory findings (a pattern flagged in one file while identical code is approved elsewhere). What is the best restructuring?",
      es: "Un PR que modifica 14 archivos recibe una revisión inconsistente: comentarios detallados en algunos archivos, superficiales en otros, y hallazgos contradictorios (un patrón marcado en un archivo mientras un código idéntico se aprueba en otro). ¿Cuál es la mejor reestructuración?"
    },
    options: [
      {
        en: "Require developers to split large pull requests into smaller submissions of 3-4 files each before review.",
        es: "Exigir a los desarrolladores que dividan los pull requests grandes en entregas más pequeñas de 3 o 4 archivos antes de la revisión.",
        correct: false,
        why: {
          en: "This shifts the burden to developers without improving the review system itself.",
          es: "Traslada la carga a los desarrolladores sin mejorar el sistema de revisión en sí."
        }
      },
      {
        en: "Switch to a higher-tier model with a larger context window.",
        es: "Cambiar a un modelo de nivel superior con una ventana de contexto más grande.",
        correct: false,
        why: {
          en: "Larger context windows do not solve attention quality problems; the issue is attention dilution, not context size.",
          es: "Las ventanas de contexto más grandes no resuelven los problemas de calidad de la atención; el problema es la dilución de la atención, no el tamaño del contexto."
        }
      },
      {
        en: "Run three independent passes on the full PR and only flag issues found in at least two passes.",
        es: "Ejecutar tres pasadas independientes sobre el PR completo y marcar solo los problemas encontrados en al menos dos pasadas.",
        correct: false,
        why: {
          en: "Requiring consensus suppresses detection of real bugs, because some issues are only caught intermittently.",
          es: "Exigir consenso suprime la detección de bugs reales, porque algunos problemas solo se detectan de forma intermitente."
        }
      },
      {
        en: "Split into per-file local analysis passes plus a separate cross-file integration pass.",
        es: "Dividir en pasadas de análisis local por archivo más una pasada separada de integración entre archivos.",
        correct: true,
        why: {
          en: "Per-file analysis gives consistent depth, and the integration pass catches cross-file data flow issues, directly addressing attention dilution.",
          es: "El análisis por archivo da una profundidad constante y la pasada de integración detecta los problemas de flujo de datos entre archivos: ataca directamente la dilución de la atención."
        }
      }
    ],
    takeaway: {
      en: "Uneven depth and contradictory findings across many files point to attention dilution; restructure into focused passes.",
      es: "La profundidad desigual y los hallazgos contradictorios en muchos archivos apuntan a dilución de la atención; reestructura en pasadas enfocadas."
    },
    ref: "4-prompt-engineering/4-6-multi-pass-review.html#practica"
  },
  {
    id: "4.6-03",
    domain: 4,
    lesson: "4.6",
    scenario: "ci",
    objective: "Using a second independent Claude instance to review generated code without the generator's reasoning context",
    concept: "independent-review-instance",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "In your CI pipeline, Claude writes a fix for a failing test and then, in the same conversation, receives \"Now review your code for bugs.\" The review almost always approves the fix, yet human reviewers later find edge-case bugs in about a fifth of these fixes. What is the most effective change?",
      es: "En tu pipeline de CI, Claude escribe una corrección para un test que falla y después, en la misma conversación, recibe \"Now review your code for bugs\" (ahora revisa tu código en busca de bugs). La revisión casi siempre aprueba la corrección, pero los revisores humanos encuentran después bugs en casos límite en alrededor de una quinta parte de estas correcciones. ¿Cuál es el cambio más eficaz?"
    },
    options: [
      {
        en: "Change the same-session prompt to \"Please review very carefully and be highly critical of every decision you made.\"",
        es: "Cambiar el prompt de la misma sesión por \"Please review very carefully and be highly critical of every decision you made\" (revisa con mucho cuidado y sé muy crítico con cada decisión que tomaste).",
        correct: false,
        why: {
          en: "Self-review instructions do not remove the generation's reasoning from context, so the model remains inclined to defend its choices.",
          es: "Las instrucciones de autorrevisión no sacan del contexto el razonamiento de la generación, así que el modelo sigue inclinado a defender sus decisiones."
        }
      },
      {
        en: "Ask the same session to review the fix twice in a row and merge the findings from both of its review rounds.",
        es: "Pedirle a la misma sesión que revise la corrección dos veces seguidas y combinar los hallazgos de ambas rondas de revisión.",
        correct: false,
        why: {
          en: "Both rounds share the same biased context; repeating a self-review does not make it independent.",
          es: "Las dos rondas comparten el mismo contexto sesgado; repetir una autorrevisión no la vuelve independiente."
        }
      },
      {
        en: "Have the generating session list the assumptions behind its fix and then check each assumption against the code.",
        es: "Hacer que la sesión que generó la corrección enumere las suposiciones detrás de ella y luego compruebe cada una contra el código.",
        correct: false,
        why: {
          en: "This is still self-review: the session that chose those assumptions evaluates them with its original reasoning in context.",
          es: "Sigue siendo autorrevisión: la sesión que eligió esas suposiciones las evalúa con su razonamiento original en el contexto."
        }
      },
      {
        en: "Send only the fix to a separate Claude instance without the generation history, asking it to review for bugs.",
        es: "Enviar solo la corrección a una instancia de Claude aparte, sin el historial de la generación, y pedirle que la revise en busca de bugs.",
        correct: true,
        why: {
          en: "The same session retains the reasoning that produced the code and tends to confirm it. A fresh instance judges only what it sees, which makes it better at catching subtle issues.",
          es: "La misma sesión conserva el razonamiento que produjo el código y tiende a confirmarlo. Una instancia nueva juzga solo lo que ve, lo que la hace mejor para detectar problemas sutiles."
        }
      }
    ],
    takeaway: {
      en: "Review with an independent instance that never saw the generator's reasoning, not with self-review in the same session.",
      es: "Revisa con una instancia independiente que nunca vio el razonamiento del generador, no con autorrevisión en la misma sesión."
    },
    ref: "4-prompt-engineering/4-6-multi-pass-review.html#autorrevision"
  },
  {
    id: "4.6-04",
    domain: 4,
    lesson: "4.6",
    scenario: "ci",
    objective: "Independent review instances (without prior reasoning context) are more effective at catching subtle issues than self-review instructions or extended thinking",
    concept: "extended-thinking-not-independent",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "To avoid the cost of an extra review call, a tech lead proposes enabling extended thinking in the session that generates code, arguing that deeper reasoning before answering will catch the same issues an independent reviewer would. How should you evaluate this proposal?",
      es: "Para evitar el costo de una llamada de revisión adicional, un tech lead propone activar extended thinking en la sesión que genera el código, con el argumento de que un razonamiento más profundo antes de responder detectará los mismos problemas que un revisor independiente. ¿Cómo deberías evaluar esta propuesta?"
    },
    options: [
      {
        en: "It works: extended thinking forces the model to re-derive every decision from scratch, which is equivalent to an independent review.",
        es: "Funciona: extended thinking obliga al modelo a volver a derivar cada decisión desde cero, lo que equivale a una revisión independiente.",
        correct: false,
        why: {
          en: "Extended thinking happens inside the same session; it does not discard the reasoning that produced the code, so it is not independent.",
          es: "El extended thinking ocurre dentro de la misma sesión; no descarta el razonamiento que produjo el código, así que no es independiente."
        }
      },
      {
        en: "It falls short: the thinking still happens with the generation's reasoning in context, so the model tends to confirm its choices.",
        es: "Se queda corta: ese razonamiento sigue ocurriendo con el de la generación en el contexto, así que el modelo tiende a confirmar sus decisiones.",
        correct: true,
        why: {
          en: "Independent instances without prior reasoning context catch subtle issues more effectively than self-review instructions or extended thinking in the generating session.",
          es: "Las instancias independientes sin contexto de razonamiento previo detectan problemas sutiles con más eficacia que las instrucciones de autorrevisión o el extended thinking en la sesión que generó."
        }
      },
      {
        en: "It works only if the thinking budget is set to the maximum, so the model has room to question its earlier choices.",
        es: "Funciona solo si el presupuesto de razonamiento se fija al máximo, para que el modelo tenga espacio para cuestionar sus decisiones anteriores.",
        correct: false,
        why: {
          en: "A larger budget means more reasoning in the same biased context; the limitation comes from the retained context, not from the amount of thinking.",
          es: "Un presupuesto mayor significa más razonamiento en el mismo contexto sesgado; la limitación viene del contexto conservado, no de la cantidad de razonamiento."
        }
      },
      {
        en: "It is beside the point, because review quality depends mainly on model size, so the fix is to generate with a higher-tier model.",
        es: "No viene al caso, porque la calidad de la revisión depende sobre todo del tamaño del modelo, así que la solución es generar con un modelo de nivel superior.",
        correct: false,
        why: {
          en: "A bigger model reviewing in the same session still carries the generation's reasoning; the fix is structural: an independent instance.",
          es: "Un modelo más grande que revisa en la misma sesión sigue arrastrando el razonamiento de la generación; la solución es estructural: una instancia independiente."
        }
      }
    ],
    takeaway: {
      en: "Extended thinking or \"review carefully\" in the generating session is still self-review; use a separate instance.",
      es: "Extended thinking o \"revisa con cuidado\" en la sesión que generó siguen siendo autorrevisión; usa una instancia aparte."
    },
    ref: "4-prompt-engineering/4-6-multi-pass-review.html#examen"
  },
  {
    id: "4.6-05",
    domain: 4,
    lesson: "4.6",
    scenario: "ci",
    objective: "Running verification passes where the model self-reports confidence alongside each finding to enable calibrated review routing",
    concept: "calibrated-confidence-routing",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your review pipeline now asks the model to report a confidence score with each finding. The team plans to post findings scored 0.8 or higher directly as PR comments and queue the rest for a human reviewer. The 0.8 cutoff was chosen because it \"felt right.\" What should you do before relying on this routing?",
      es: "Tu pipeline de revisión ahora le pide al modelo una puntuación de confianza con cada hallazgo. El equipo planea publicar directamente como comentarios del PR los hallazgos con 0.8 o más y poner el resto en cola para un revisor humano. El corte de 0.8 se eligió porque \"parecía correcto\". ¿Qué deberías hacer antes de confiar en este enrutamiento?"
    },
    options: [
      {
        en: "Nothing: the model's own confidence is the most direct signal of correctness available, so 0.8 is a reasonable default.",
        es: "Nada: la confianza del propio modelo es la señal de corrección más directa disponible, así que 0.8 es un valor por defecto razonable.",
        correct: false,
        why: {
          en: "Using uncalibrated confidence for automated routing is an anti-pattern; the model is often confident about findings that turn out to be wrong.",
          es: "Usar confianza sin calibrar para el enrutamiento automático es un anti-patrón; el modelo a menudo está seguro de hallazgos que resultan incorrectos."
        }
      },
      {
        en: "Calibrate the cutoff on a labeled set of past findings with known outcomes and pick the score where precision meets your target.",
        es: "Calibrar el corte con un conjunto etiquetado de hallazgos pasados con resultado conocido y elegir la puntuación en la que la precisión cumpla tu objetivo.",
        correct: true,
        why: {
          en: "Raw self-reported confidence is uncalibrated; a threshold validated against labeled data is what makes confidence-based routing reliable.",
          es: "La confianza autodeclarada cruda no está calibrada; un umbral validado contra datos etiquetados es lo que hace fiable el enrutamiento basado en confianza."
        }
      },
      {
        en: "Drop the confidence scores and send every finding to the human queue, since self-reported confidence can never be trusted at all.",
        es: "Quitar las puntuaciones de confianza y enviar todos los hallazgos a la cola humana, ya que la confianza autodeclarada nunca es fiable.",
        correct: false,
        why: {
          en: "Confidence can support routing once thresholds are calibrated; sending everything to humans wastes scarce reviewer time.",
          es: "La confianza puede servir para enrutar una vez calibrados los umbrales; enviar todo a personas desperdicia el tiempo escaso de los revisores."
        }
      },
      {
        en: "Raise the cutoff to 0.95 and tell the model to be more conservative when it assigns its confidence scores.",
        es: "Subir el corte a 0.95 y decirle al modelo que sea más conservador cuando asigne sus puntuaciones de confianza.",
        correct: false,
        why: {
          en: "A different guessed number is still uncalibrated, and \"be more conservative\" gives the model no concrete rule.",
          es: "Otro número elegido a ojo sigue sin estar calibrado, y \"sé más conservador\" no le da al modelo ninguna regla concreta."
        }
      }
    ],
    takeaway: {
      en: "Route by confidence only with thresholds calibrated on labeled validation sets; raw confidence is not reliable.",
      es: "Enruta por confianza solo con umbrales calibrados con conjuntos de validación etiquetados; la confianza cruda no es fiable."
    },
    ref: "4-prompt-engineering/4-6-multi-pass-review.html#confianza"
  },
  {
    id: "4.6-06",
    domain: 4,
    lesson: "4.6",
    scenario: "ci",
    objective: "Splitting large multi-file reviews into focused per-file passes for local issues plus separate integration passes for cross-file data flow analysis",
    concept: "integration-pass-inputs",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your pipeline already reviews each file of a PR in its own focused pass. A bug still reached production: checkout.ts sends the order total as a string, while payment.ts expects a number. Each file is correct on its own, so both per-file passes reported no findings. Which changes would let the review catch this kind of issue?",
      es: "Tu pipeline ya revisa cada archivo de un PR en su propia pasada enfocada. Aun así, un bug llegó a producción: checkout.ts envía el total del pedido como string, mientras que payment.ts espera un número. Cada archivo es correcto por sí solo, así que ninguna de las dos pasadas por archivo reportó hallazgos. ¿Qué cambios permitirían que la revisión detectara este tipo de problema?"
    },
    options: [
      {
        en: "Re-run each per-file pass with a stricter prompt that asks for more findings, including borderline and low-severity ones.",
        es: "Volver a ejecutar cada pasada por archivo con un prompt más estricto que pida más hallazgos, incluidos los dudosos y los de severidad baja.",
        correct: false,
        why: {
          en: "Neither file contains the bug on its own; a stricter single-file prompt cannot see the other side of the contract and would only add false positives.",
          es: "Ninguno de los dos archivos contiene el bug por sí solo; un prompt de un solo archivo más estricto no puede ver el otro lado del contrato y solo añadiría falsos positivos."
        }
      },
      {
        en: "Run each per-file pass three independent times and report only the findings that at least two of the runs agree on.",
        es: "Ejecutar cada pasada por archivo tres veces de forma independiente y reportar solo los hallazgos en los que coincidan al menos dos ejecuciones.",
        correct: false,
        why: {
          en: "Consensus filtering suppresses intermittently detected bugs and still gives no visibility across files.",
          es: "Filtrar por consenso suprime los bugs que se detectan de forma intermitente y sigue sin dar visibilidad entre archivos."
        }
      },
      {
        en: "Have each per-file pass also output an interface summary: functions provided with parameter types, calls made with values sent.",
        es: "Hacer que cada pasada por archivo también produzca un resumen de interfaz: funciones que ofrece con los tipos de sus parámetros y llamadas que hace con los valores que envía.",
        correct: true,
        why: {
          en: "The findings alone are empty here; interface summaries give a later pass something to compare across files without rereading the whole PR.",
          es: "Aquí los hallazgos por sí solos están vacíos; los resúmenes de interfaz le dan a una pasada posterior algo que comparar entre archivos sin volver a leer todo el PR."
        }
      },
      {
        en: "Lower the temperature of the per-file passes so that the same code pattern is judged the same way in every file of the PR.",
        es: "Bajar la temperatura de las pasadas por archivo para que el mismo patrón de código se juzgue igual en todos los archivos del PR.",
        correct: false,
        why: {
          en: "Consistency within single-file passes does not reveal a mismatch that only exists between two files.",
          es: "La consistencia dentro de las pasadas por archivo no revela un desajuste que solo existe entre dos archivos."
        }
      },
      {
        en: "Add a separate integration pass that takes the findings and interface summaries and checks data flow across files.",
        es: "Añadir una pasada de integración aparte que reciba los hallazgos y los resúmenes de interfaz y compruebe el flujo de datos entre archivos.",
        correct: true,
        why: {
          en: "Cross-file issues such as a type mismatch between caller and callee are invisible to any single-file review; a dedicated integration pass catches them.",
          es: "Los problemas entre archivos, como un tipo que no coincide entre quien llama y quien es llamado, son invisibles para cualquier revisión de un solo archivo; una pasada de integración dedicada los detecta."
        }
      }
    ],
    takeaway: {
      en: "Per-file passes find local issues; a separate integration pass, fed with findings and interface summaries, finds cross-file issues.",
      es: "Las pasadas por archivo encuentran problemas locales; una pasada de integración aparte, alimentada con hallazgos y resúmenes de interfaz, encuentra los problemas entre archivos."
    },
    ref: "4-prompt-engineering/4-6-multi-pass-review.html#ej-interfaz"
  },
  {
    id: "4.6-07",
    domain: 4,
    lesson: "4.6",
    scenario: "extraction",
    objective: "Self-review limitations: a model retains reasoning context from generation, making it less likely to question its own decisions in the same session",
    concept: "independent-verification-pass",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your financial extraction pipeline asks Claude, in the same conversation that produced the extraction, to double-check every field and mark it \"verified.\" Audits show that 6% of verified fields are wrong, and the verification step almost never flags anything. You want errors caught and uncertain fields sent to a human. Which redesign is best?",
      es: "Tu pipeline de extracción financiera le pide a Claude, en la misma conversación que produjo la extracción, que revise cada campo y lo marque como \"verified\". Las auditorías muestran que el 6% de los campos verificados son incorrectos, y el paso de verificación casi nunca señala nada. Quieres detectar los errores y enviar a una persona los campos dudosos. ¿Qué rediseño es el mejor?"
    },
    options: [
      {
        en: "Keep verification in the same conversation, but instruct the model to assume its own extraction contains errors and to find them all.",
        es: "Mantener la verificación en la misma conversación, pero indicarle al modelo que suponga que su propia extracción contiene errores y que los encuentre todos.",
        correct: false,
        why: {
          en: "The model still retains the reasoning behind each value it extracted, so it remains less likely to question its own decisions.",
          es: "El modelo sigue conservando el razonamiento detrás de cada valor que extrajo, así que sigue siendo menos probable que cuestione sus propias decisiones."
        }
      },
      {
        en: "Run the same-session verification twice and accept only the fields that are marked as verified in both rounds.",
        es: "Ejecutar la verificación en la misma sesión dos veces y aceptar solo los campos marcados como verificados en ambas rondas.",
        correct: false,
        why: {
          en: "Two rounds of self-review share the same biased context, so the same wrong values tend to be verified twice.",
          es: "Dos rondas de autorrevisión comparten el mismo contexto sesgado, así que los mismos valores incorrectos tienden a verificarse dos veces."
        }
      },
      {
        en: "Verify in a separate instance that sees only the source and extracted fields, scores each field, and routes low scores to review.",
        es: "Verificar en una instancia aparte que vea solo la fuente y los campos extraídos, puntúe cada campo y envíe a revisión los de puntuación baja.",
        correct: true,
        why: {
          en: "An independent instance is not anchored to the extraction's reasoning, and per-field confidence lets uncertain fields go to a human, using thresholds calibrated on labeled data.",
          es: "Una instancia independiente no está anclada al razonamiento de la extracción, y la confianza por campo permite enviar los campos dudosos a una persona, con umbrales calibrados con datos etiquetados."
        }
      },
      {
        en: "Replace both steps with a higher-tier model that extracts and verifies every field within a single long call.",
        es: "Sustituir ambos pasos por un modelo de nivel superior que extraiga y verifique cada campo en una sola llamada larga.",
        correct: false,
        why: {
          en: "Extracting and verifying in one call is still self-review, and a bigger model does not remove the retained reasoning context.",
          es: "Extraer y verificar en una sola llamada sigue siendo autorrevisión, y un modelo más grande no elimina el contexto de razonamiento conservado."
        }
      }
    ],
    takeaway: {
      en: "Verification in the generating session confirms itself; verify with an independent instance and route uncertain fields to humans.",
      es: "La verificación en la sesión que generó se confirma a sí misma; verifica con una instancia independiente y envía los campos dudosos a personas."
    },
    ref: "4-prompt-engineering/4-6-multi-pass-review.html#todo-junto"
  }
);

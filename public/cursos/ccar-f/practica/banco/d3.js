// Banco CCAR-F · Dominio 3 · Claude Code Configuration & Workflows
window.CCARF_BANK = window.CCARF_BANK || [];

// ===== Lección 3.1 · CLAUDE.md Hierarchy, Scoping, and Modular Organisation =====
window.CCARF_BANK.push(
  {
    id: "3.1-01",
    domain: 3,
    lesson: "3.1",
    scenario: "codegen",
    objective: "Diagnosing configuration hierarchy issues (e.g., a new team member not receiving instructions because they're in user-level rather than project-level configuration)",
    concept: "user-level-not-shared",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "Developer A's Claude Code follows the team's API naming conventions perfectly. Developer B, who joined last week, gets inconsistent naming from Claude Code. Both are working on the same repo, same branch. What is the most likely root cause?",
      es: "El Claude Code de la desarrolladora A sigue a la perfección las convenciones de nombres del API del equipo. El desarrollador B, que entró la semana pasada, obtiene de Claude Code nombres inconsistentes. Los dos trabajan en el mismo repo y el mismo branch. ¿Cuál es la causa raíz más probable?"
    },
    options: [
      {
        en: "Developer B needs to install an MCP server before the naming convention rules become available to Claude Code.",
        es: "El desarrollador B necesita instalar un servidor MCP antes de que las reglas de convenciones de nombres estén disponibles para Claude Code.",
        correct: false,
        why: {
          en: "MCP servers provide tool integrations, not CLAUDE.md configuration. Naming conventions belong in CLAUDE.md files.",
          es: "Los servidores MCP aportan integraciones de tools, no configuración de CLAUDE.md. Las convenciones de nombres van en archivos CLAUDE.md."
        }
      },
      {
        en: "Developer B has not run /memory to load the configuration files into the session.",
        es: "El desarrollador B no ha ejecutado /memory para cargar los archivos de configuración en la sesión.",
        correct: false,
        why: {
          en: "/memory is a debugging command to verify what is loaded, not a command that triggers loading. Configuration files load automatically.",
          es: "/memory es un comando de depuración para verificar qué está cargado, no un comando que provoque la carga. Los archivos de configuración se cargan automáticamente."
        }
      },
      {
        en: "The API naming conventions are in Developer A's user-level CLAUDE.md, not in the project-level configuration.",
        es: "Las convenciones de nombres del API están en el CLAUDE.md de nivel usuario de la desarrolladora A, no en la configuración de nivel proyecto.",
        correct: true,
        why: {
          en: "User-level CLAUDE.md is not version-controlled or shared via git. Developer A has the instructions locally; Developer B, who just joined, does not. Moving them to project-level configuration (.claude/CLAUDE.md) fixes it.",
          es: "El CLAUDE.md de nivel usuario no está bajo control de versiones ni se comparte por git. La desarrolladora A tiene las instrucciones en local; el desarrollador B, que acaba de llegar, no. Moverlas a la configuración de proyecto (.claude/CLAUDE.md) lo resuelve."
        }
      },
      {
        en: "The conventions are in a .claude/rules/ file that Developer B's editor is not configured to load, so they never reach his session.",
        es: "Las convenciones están en un archivo de .claude/rules/ que el editor del desarrollador B no está configurado para cargar, así que nunca llegan a su sesión.",
        correct: false,
        why: {
          en: "Files in .claude/rules/ are version-controlled and loaded by Claude Code from the repository, not by the editor. On the same repo and branch, both developers get exactly the same rules, so an editor story cannot explain the difference.",
          es: "Los archivos de .claude/rules/ están bajo control de versiones y los carga Claude Code desde el repositorio, no el editor. En el mismo repo y el mismo branch los dos reciben exactamente las mismas reglas, así que una historia de \"el editor no las carga\" no explica la diferencia."
        }
      }
    ],
    takeaway: {
      en: "New team member + inconsistent behavior on the same repo: look for instructions stored in someone's ~/.claude/CLAUDE.md and move them to project level.",
      es: "Compañero nuevo + comportamiento inconsistente en el mismo repo: busca instrucciones guardadas en el ~/.claude/CLAUDE.md de alguien y muévelas al nivel proyecto."
    },
    ref: "3-claude-code-config/3-1-claude-md-hierarchy.html#practica"
  },
  {
    id: "3.1-02",
    domain: 3,
    lesson: "3.1",
    scenario: "codegen",
    objective: "Using the /memory command to verify which memory files are loaded and diagnose inconsistent behavior across sessions",
    concept: "memory-command-diagnosis",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Claude Code follows your team's error-handling conventions in some sessions but ignores them in others, even on the same machine. Before changing any instructions, you want to confirm which CLAUDE.md and rule files each session actually has loaded. What is the most effective first step?",
      es: "Claude Code sigue las convenciones de manejo de errores de tu equipo en algunas sesiones y las ignora en otras, incluso en la misma máquina. Antes de cambiar ninguna instrucción, quieres confirmar qué archivos CLAUDE.md y de reglas tiene realmente cargados cada sesión. ¿Cuál es el primer paso más efectivo?"
    },
    options: [
      {
        en: "Run /memory in a failing session and in a working one, and compare which memory files each has loaded.",
        es: "Ejecutar /memory en una sesión que falla y en una que funciona, y comparar qué archivos de memoria tiene cargados cada una.",
        correct: true,
        why: {
          en: "/memory shows which memory files a session has loaded, so comparing a good session with a bad one reveals a missing file before you change anything.",
          es: "/memory muestra qué archivos de memoria tiene cargados una sesión, así que comparar una sesión buena con una mala revela si falta un archivo antes de cambiar nada."
        }
      },
      {
        en: "Rewrite the error-handling section of CLAUDE.md in capital letters with MUST so the model gives it more weight.",
        es: "Reescribir en mayúsculas la sección de manejo de errores del CLAUDE.md, con MUST, para que el modelo le dé más peso.",
        correct: false,
        why: {
          en: "This changes the instructions before diagnosing anything; if the file is not loaded in the failing sessions, emphasis cannot help.",
          es: "Esto cambia las instrucciones antes de diagnosticar nada; si el archivo no está cargado en las sesiones que fallan, el énfasis no sirve."
        }
      },
      {
        en: "Run /memory at the start of every session so the configuration files are loaded before Claude starts working.",
        es: "Ejecutar /memory al inicio de cada sesión para que los archivos de configuración se carguen antes de que Claude empiece a trabajar.",
        correct: false,
        why: {
          en: "/memory does not trigger loading; memory files load automatically according to their place in the hierarchy. Making it a startup ritual fixes nothing.",
          es: "/memory no provoca la carga; los archivos de memoria se cargan solos según su lugar en la jerarquía. Convertirlo en un ritual de inicio no arregla nada."
        }
      },
      {
        en: "Ask Claude in a failing session to list the error-handling conventions it remembers from earlier sessions.",
        es: "Pedirle a Claude, en una sesión que falla, que enumere las convenciones de manejo de errores que recuerda de sesiones anteriores.",
        correct: false,
        why: {
          en: "Claude's answer is not a reliable inventory of loaded files, and it has no memory of other sessions beyond what is loaded; /memory gives that list directly.",
          es: "La respuesta de Claude no es un inventario fiable de los archivos cargados, y no recuerda otras sesiones más allá de lo cargado; /memory da esa lista directamente."
        }
      }
    ],
    takeaway: {
      en: "/memory is for diagnosis: it shows which memory files are loaded; it never loads them.",
      es: "/memory sirve para diagnosticar: muestra qué archivos de memoria están cargados; nunca los carga."
    },
    ref: "3-claude-code-config/3-1-claude-md-hierarchy.html#diagnostico"
  },
  {
    id: "3.1-03",
    domain: 3,
    lesson: "3.1",
    scenario: "codegen",
    objective: "Using @import to selectively include relevant standards files in each package's CLAUDE.md based on maintainer domain knowledge",
    concept: "import-per-package",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your monorepo has a shared standards/ folder with files for API design, React components, database migrations, and accessibility. Each package's maintainer knows which of these apply to their package. Today every package CLAUDE.md contains pasted copies of the standards, and the copies have drifted apart. What is the most maintainable fix?",
      es: "Tu monorepo tiene una carpeta compartida standards/ con archivos de diseño de API, componentes de React, migraciones de base de datos y accesibilidad. El responsable de cada paquete sabe cuáles aplican a su paquete. Hoy el CLAUDE.md de cada paquete contiene copias pegadas de los estándares, y las copias se han desincronizado. ¿Cuál es la solución más mantenible?"
    },
    options: [
      {
        en: "Have each maintainer reference only the relevant standards files from their package's CLAUDE.md with @import.",
        es: "Que cada responsable referencie con @import, desde el CLAUDE.md de su paquete, solo los archivos de estándares que aplican.",
        correct: true,
        why: {
          en: "@import keeps a single source for each standard, and each maintainer selects the files relevant to their package, so there is nothing left to drift.",
          es: "@import mantiene una sola fuente por estándar y cada responsable elige los archivos que aplican a su paquete, así que ya no hay copias que se desincronicen."
        }
      },
      {
        en: "Merge every standards file into the root CLAUDE.md so that all packages receive the full set in every session.",
        es: "Juntar todos los archivos de estándares en el CLAUDE.md raíz para que todos los paquetes reciban el conjunto completo en cada sesión.",
        correct: false,
        why: {
          en: "It removes duplication but loads standards a package never needs into every session and ignores the maintainers' knowledge of what applies.",
          es: "Quita la duplicación, pero carga en cada sesión estándares que un paquete nunca necesita e ignora lo que saben los responsables sobre qué aplica."
        }
      },
      {
        en: "Turn each standards file into a skill so developers can invoke the ones that apply before editing a package.",
        es: "Convertir cada archivo de estándares en una skill para que los desarrolladores invoquen las que aplican antes de editar un paquete.",
        correct: false,
        why: {
          en: "Standards that must shape every edit belong in always-loaded configuration; skills load only on demand and depend on someone remembering to invoke them.",
          es: "Los estándares que deben guiar cada edición van en configuración que siempre se carga; las skills se cargan bajo demanda y dependen de que alguien recuerde invocarlas."
        }
      },
      {
        en: "Keep the pasted copies and add a weekly CI job that diffs them and opens a pull request when any copy drifts.",
        es: "Mantener las copias pegadas y agregar un job semanal de CI que las compare y abra un pull request cuando alguna se desincronice.",
        correct: false,
        why: {
          en: "This automates the detection of a problem that @import removes at the source; the duplication and the maintenance work remain.",
          es: "Automatiza la detección de un problema que @import elimina de raíz; la duplicación y el trabajo de mantenimiento siguen ahí."
        }
      }
    ],
    takeaway: {
      en: "Use @import so each package's CLAUDE.md pulls in only the standards its maintainer chooses, with one source per standard.",
      es: "Usa @import para que el CLAUDE.md de cada paquete incluya solo los estándares que elige su responsable, con una sola fuente por estándar."
    },
    ref: "3-claude-code-config/3-1-claude-md-hierarchy.html#imports"
  },
  {
    id: "3.1-04",
    domain: 3,
    lesson: "3.1",
    scenario: "codegen",
    objective: "Splitting large CLAUDE.md files into focused topic-specific files in .claude/rules/ (e.g., testing.md, api-conventions.md, deployment.md)",
    concept: "split-monolithic-claude-md",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your project's root CLAUDE.md has grown to 900 lines covering testing, API conventions, and deployment. Several teams edit it, merge conflicts are frequent, and nobody can find the section they own. The instructions must stay shared with everyone through version control. Which approaches best modularize it?",
      es: "El CLAUDE.md raíz de tu proyecto ha crecido hasta 900 líneas que cubren testing, convenciones de API y despliegue. Varios equipos lo editan, los conflictos de merge son frecuentes y nadie encuentra la sección de la que es responsable. Las instrucciones deben seguir compartidas con todos mediante control de versiones. ¿Qué enfoques lo modularizan mejor?"
    },
    options: [
      {
        en: "Split it into topic-specific files in .claude/rules/, such as testing.md, api-conventions.md, and deployment.md.",
        es: "Dividirlo en archivos por tema dentro de .claude/rules/, como testing.md, api-conventions.md y deployment.md.",
        correct: true,
        why: {
          en: ".claude/rules/ is the documented alternative to a monolithic CLAUDE.md: each team owns a focused, version-controlled file.",
          es: ".claude/rules/ es la alternativa documentada a un CLAUDE.md monolítico: cada equipo es dueño de un archivo enfocado y bajo control de versiones."
        }
      },
      {
        en: "Move each section into its own standards file and reference those files from CLAUDE.md with @import.",
        es: "Mover cada sección a su propio archivo de estándares y referenciar esos archivos desde CLAUDE.md con @import.",
        correct: true,
        why: {
          en: "@import keeps CLAUDE.md modular: each topic lives in its own committed file and is pulled in when CLAUDE.md loads.",
          es: "@import mantiene CLAUDE.md modular: cada tema vive en su propio archivo confirmado en el repo y se incluye cuando se carga CLAUDE.md."
        }
      },
      {
        en: "Move each team's section into the ~/.claude/CLAUDE.md of that team's developers.",
        es: "Mover la sección de cada equipo al ~/.claude/CLAUDE.md de los desarrolladores de ese equipo.",
        correct: false,
        why: {
          en: "User-level files are not shared via version control, so other developers and every new team member would lose those instructions.",
          es: "Los archivos de nivel usuario no se comparten por control de versiones, así que los demás desarrolladores y cada persona nueva perderían esas instrucciones."
        }
      },
      {
        en: "Convert each section into a skill in .claude/skills/ that developers invoke when working on that topic.",
        es: "Convertir cada sección en una skill de .claude/skills/ que los desarrolladores invoquen al trabajar en ese tema.",
        correct: false,
        why: {
          en: "These are standards that must apply automatically; skills load on demand and would be missing whenever nobody invokes them.",
          es: "Son estándares que deben aplicarse solos; las skills se cargan bajo demanda y faltarían cada vez que nadie las invoque."
        }
      },
      {
        en: "Create a .claude/config.json file with an instructions array that lists each topic separately.",
        es: "Crear un archivo .claude/config.json con un array instructions que liste cada tema por separado.",
        correct: false,
        why: {
          en: "Claude Code has no such configuration mechanism; instructions live in CLAUDE.md files, @import targets, and .claude/rules/.",
          es: "Claude Code no tiene ese mecanismo de configuración; las instrucciones viven en archivos CLAUDE.md, en archivos importados con @import y en .claude/rules/."
        }
      }
    ],
    takeaway: {
      en: "Large CLAUDE.md: split it into .claude/rules/ topic files or @import modules, both committed to the repo.",
      es: "CLAUDE.md enorme: divídelo en archivos por tema en .claude/rules/ o en módulos con @import, ambos confirmados en el repo."
    },
    ref: "3-claude-code-config/3-1-claude-md-hierarchy.html#rules"
  },
  {
    id: "3.1-05",
    domain: 3,
    lesson: "3.1",
    scenario: "codegen",
    objective: "That user-level settings apply only to that user—instructions in ~/.claude/CLAUDE.md are not shared with teammates via version control",
    concept: "personal-preferences-user-level",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "You prefer short answers without explanations of code you didn't ask about, and you want that behavior in every project you open with Claude Code. Your teammates like detailed explanations and must not be affected. Where should you put this instruction?",
      es: "Prefieres respuestas cortas, sin explicaciones del código por el que no preguntaste, y quieres ese comportamiento en todos los proyectos que abras con Claude Code. A tus compañeros les gustan las explicaciones detalladas y no deben verse afectados. ¿Dónde deberías poner esta instrucción?"
    },
    options: [
      {
        en: "In the ~/.claude/CLAUDE.md file inside your own home directory.",
        es: "En el archivo ~/.claude/CLAUDE.md, dentro de tu propio directorio personal.",
        correct: true,
        why: {
          en: "User-level CLAUDE.md applies only to you, in every project, and is never shared through version control.",
          es: "El CLAUDE.md de nivel usuario se aplica solo a ti, en todos tus proyectos, y nunca se comparte por control de versiones."
        }
      },
      {
        en: "In the project's .claude/CLAUDE.md under a heading with your name.",
        es: "En el .claude/CLAUDE.md del proyecto, bajo un encabezado con tu nombre.",
        correct: false,
        why: {
          en: "Project-level files are committed and load for everyone; a heading does not limit an instruction to one person.",
          es: "Los archivos de nivel proyecto se confirman en el repo y se cargan para todos; un encabezado no limita una instrucción a una persona."
        }
      },
      {
        en: "In a .claude/rules/preferences.md file with no frontmatter.",
        es: "En un archivo .claude/rules/preferences.md sin frontmatter.",
        correct: false,
        why: {
          en: "Rule files in the repository are shared with the team, and without paths they load in every teammate's sessions.",
          es: "Los archivos de reglas del repositorio se comparten con el equipo y, sin paths, se cargan en todas las sesiones de tus compañeros."
        }
      },
      {
        en: "In a CLAUDE.md file inside the src/ directory of each repository.",
        es: "En un archivo CLAUDE.md dentro del directorio src/ de cada repositorio.",
        correct: false,
        why: {
          en: "A directory-level CLAUDE.md is committed with the repo and applies to anyone working there; you would also need one copy per project.",
          es: "Un CLAUDE.md de nivel directorio se confirma con el repo y se aplica a cualquiera que trabaje ahí; además necesitarías una copia por proyecto."
        }
      }
    ],
    takeaway: {
      en: "Personal preferences for all your projects go in ~/.claude/CLAUDE.md; team standards go in the project.",
      es: "Las preferencias personales para todos tus proyectos van en ~/.claude/CLAUDE.md; los estándares del equipo, en el proyecto."
    },
    ref: "3-claude-code-config/3-1-claude-md-hierarchy.html#jerarquia"
  },
  {
    id: "3.1-06",
    domain: 3,
    lesson: "3.1",
    scenario: "codegen",
    objective: "The CLAUDE.md configuration hierarchy: user-level (~/.claude/CLAUDE.md), project-level (.claude/CLAUDE.md or root CLAUDE.md), and directory-level (subdirectory CLAUDE.md files)",
    concept: "directory-level-claude-md",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "In your monorepo, the packages/payments/ package has REST conventions (idempotency keys, amount formats) that no other package uses, and all of its files live under that one directory. The conventions must be shared with the whole team but should not add context when people work on other packages. Where should they go?",
      es: "En tu monorepo, el paquete packages/payments/ tiene convenciones REST (claves de idempotencia, formatos de importes) que ningún otro paquete usa, y todos sus archivos están dentro de ese único directorio. Las convenciones deben compartirse con todo el equipo, pero no deben agregar contexto cuando se trabaja en otros paquetes. ¿Dónde deberían ir?"
    },
    options: [
      {
        en: "In packages/payments/CLAUDE.md, a directory-level file committed with the repository.",
        es: "En packages/payments/CLAUDE.md, un archivo de nivel directorio confirmado en el repositorio.",
        correct: true,
        why: {
          en: "A directory-level CLAUDE.md suits conventions for one package directory: it is version-controlled and applies when working in that directory.",
          es: "Un CLAUDE.md de nivel directorio es lo indicado para convenciones de un solo directorio de paquete: está bajo control de versiones y se aplica al trabajar en ese directorio."
        }
      },
      {
        en: "In the root CLAUDE.md under a Payments heading, so that every session can see them.",
        es: "En el CLAUDE.md raíz, bajo un encabezado Payments, para que todas las sesiones las vean.",
        correct: false,
        why: {
          en: "The root CLAUDE.md loads in every session, so these conventions would consume context while people work on unrelated packages.",
          es: "El CLAUDE.md raíz se carga en cada sesión, así que estas convenciones ocuparían contexto mientras se trabaja en paquetes que no tienen nada que ver."
        }
      },
      {
        en: "In the payments maintainer's ~/.claude/CLAUDE.md, since that person owns the package.",
        es: "En el ~/.claude/CLAUDE.md del responsable de payments, ya que esa persona es dueña del paquete.",
        correct: false,
        why: {
          en: "User-level files are not shared via version control; other developers editing payments code would never receive the conventions.",
          es: "Los archivos de nivel usuario no se comparten por control de versiones; los demás desarrolladores que editen código de payments nunca recibirían las convenciones."
        }
      },
      {
        en: "In a .claude/rules/payments.md file with no frontmatter, next to the other rule files.",
        es: "En un archivo .claude/rules/payments.md sin frontmatter, junto a los demás archivos de reglas.",
        correct: false,
        why: {
          en: "Without a paths field, a rule file loads in every session, which is exactly the extra context the team wants to avoid.",
          es: "Sin un campo paths, un archivo de reglas se carga en todas las sesiones, que es justo el contexto extra que el equipo quiere evitar."
        }
      }
    ],
    takeaway: {
      en: "Conventions for a single package directory: a directory-level CLAUDE.md inside that package.",
      es: "Convenciones de un solo directorio de paquete: un CLAUDE.md de nivel directorio dentro de ese paquete."
    },
    ref: "3-claude-code-config/3-1-claude-md-hierarchy.html#jerarquia"
  },
  {
    id: "3.1-07",
    domain: 3,
    lesson: "3.1",
    scenario: "ci",
    objective: "Diagnosing configuration hierarchy issues (e.g., a new team member not receiving instructions because they're in user-level rather than project-level configuration)",
    concept: "ci-missing-user-config",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "On the tech lead's laptop, Claude Code always applies the team's review checklist. When the CI pipeline reviews the same repository with claude -p, the checklist is ignored. The repository's .claude/CLAUDE.md contains only build commands, and the tech lead wrote the checklist months ago. What is the most likely cause?",
      es: "En la laptop del tech lead, Claude Code siempre aplica la checklist de revisión del equipo. Cuando el pipeline de CI revisa el mismo repositorio con claude -p, la checklist se ignora. El .claude/CLAUDE.md del repositorio solo contiene comandos de build, y el tech lead escribió la checklist hace meses. ¿Cuál es la causa más probable?"
    },
    options: [
      {
        en: "The checklist lives in the tech lead's ~/.claude/CLAUDE.md, which is not in the repository and never reaches the CI runner.",
        es: "La checklist está en el ~/.claude/CLAUDE.md del tech lead, que no está en el repositorio y nunca llega al runner de CI.",
        correct: true,
        why: {
          en: "User-level configuration exists only on that person's machine; the CI runner, like any fresh clone, only receives the project-level files in the repo.",
          es: "La configuración de nivel usuario solo existe en la máquina de esa persona; el runner de CI, como cualquier clon nuevo, solo recibe los archivos de nivel proyecto del repo."
        }
      },
      {
        en: "The pipeline does not run /memory before the review, so the checklist file is never loaded into the CI session.",
        es: "El pipeline no ejecuta /memory antes de la revisión, así que el archivo de la checklist nunca se carga en la sesión de CI.",
        correct: false,
        why: {
          en: "/memory only displays what is loaded; it never triggers loading, so running it in CI would change nothing.",
          es: "/memory solo muestra lo que está cargado; nunca provoca la carga, así que ejecutarlo en CI no cambiaría nada."
        }
      },
      {
        en: "The -p flag turns off CLAUDE.md loading, so CI runs can only receive instructions passed in the prompt string.",
        es: "El flag -p desactiva la carga de CLAUDE.md, así que las ejecuciones de CI solo reciben las instrucciones que van en el prompt.",
        correct: false,
        why: {
          en: "CI-invoked Claude Code reads project CLAUDE.md files just as in interactive mode; that is why CLAUDE.md is the mechanism for giving CI runs project context.",
          es: "Claude Code invocado desde CI lee los CLAUDE.md del proyecto igual que en modo interactivo; por eso CLAUDE.md es el mecanismo para dar contexto del proyecto a CI."
        }
      },
      {
        en: "The review prompt in the pipeline overrides CLAUDE.md, because prompt text always takes precedence over memory files.",
        es: "El prompt de revisión del pipeline anula a CLAUDE.md, porque el texto del prompt siempre tiene precedencia sobre los archivos de memoria.",
        correct: false,
        why: {
          en: "Nothing in the prompt tells Claude to skip the checklist; the checklist is simply absent on the runner because it was never committed.",
          es: "Nada en el prompt le dice a Claude que se salte la checklist; la checklist simplemente no existe en el runner porque nunca se confirmó en el repo."
        }
      }
    ],
    takeaway: {
      en: "Anything that lives only in a user's ~/.claude/ is invisible to teammates and to CI; commit team rules at project level.",
      es: "Lo que solo vive en el ~/.claude/ de un usuario no existe para los compañeros ni para CI; confirma las reglas del equipo en el nivel proyecto."
    },
    ref: "3-claude-code-config/3-1-claude-md-hierarchy.html#examen"
  }
);

// ===== Lección 3.2 · Custom Slash Commands and Skills =====
window.CCARF_BANK.push(
  {
    id: "3.2-01",
    domain: 3,
    lesson: "3.2",
    scenario: "codegen",
    objective: "Creating project-scoped slash commands in .claude/commands/ for team-wide availability via version control",
    concept: "project-command-location",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "You want to create a custom /review slash command that runs your team's standard code review checklist. This command should be available to every developer when they clone or pull the repository. Where should you create this command file?",
      es: "Quieres crear un slash command personalizado /review que ejecute la checklist estándar de revisión de código de tu equipo. Este comando debe estar disponible para todos los desarrolladores cuando clonen o hagan pull del repositorio. ¿Dónde deberías crear el archivo de este comando?"
    },
    options: [
      {
        en: "In the .claude/commands/ directory in the project repository",
        es: "En el directorio .claude/commands/ del repositorio del proyecto",
        correct: true,
        why: {
          en: "Project-scoped custom slash commands should be stored in the .claude/commands/ directory within the repository. These commands are version-controlled and automatically available to all developers when they clone or pull the repo.",
          es: "Los slash commands personalizados con alcance de proyecto se guardan en el directorio .claude/commands/ del repositorio. Están bajo control de versiones y quedan disponibles automáticamente para todos los desarrolladores cuando clonan o hacen pull del repo."
        }
      },
      {
        en: "In ~/.claude/commands/ in each developer's home directory",
        es: "En ~/.claude/commands/, en el directorio personal de cada desarrollador",
        correct: false,
        why: {
          en: "~/.claude/commands/ is for personal commands that aren't shared via version control.",
          es: "~/.claude/commands/ es para comandos personales que no se comparten por control de versiones."
        }
      },
      {
        en: "In the CLAUDE.md file at the project root",
        es: "En el archivo CLAUDE.md de la raíz del proyecto",
        correct: false,
        why: {
          en: "CLAUDE.md is for project instructions and context, not command definitions.",
          es: "CLAUDE.md es para instrucciones y contexto del proyecto, no para definir comandos."
        }
      },
      {
        en: "In a .claude/config.json file with a commands array",
        es: "En un archivo .claude/config.json con un array commands",
        correct: false,
        why: {
          en: "This describes a configuration mechanism that doesn't exist in Claude Code.",
          es: "Describe un mecanismo de configuración que no existe en Claude Code."
        }
      }
    ],
    takeaway: {
      en: "Team-wide slash commands live in the repo's .claude/commands/ (shared via version control); ~/.claude/commands/ is personal.",
      es: "Los slash commands de todo el equipo van en .claude/commands/ del repo (compartidos por control de versiones); ~/.claude/commands/ es personal."
    },
    ref: "3-claude-code-config/3-2-slash-commands-skills.html#alcance"
  },
  {
    id: "3.2-02",
    domain: 3,
    lesson: "3.2",
    scenario: "codegen",
    objective: "Using context: fork to isolate skills that produce verbose output (e.g., codebase analysis) or exploratory context (e.g., brainstorming alternatives) from the main session",
    concept: "command-scope-and-fork",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A team wants a /review command available to everyone who clones the repository. A developer also wants a personal /brainstorm skill that produces verbose codebase analysis output without cluttering the main conversation. Where should each be created and what configuration does the skill need?",
      es: "Un equipo quiere un comando /review disponible para todos los que clonen el repositorio. Además, un desarrollador quiere una skill personal /brainstorm que produce una salida verbosa de análisis del código base sin saturar la conversación principal. ¿Dónde debe crearse cada uno y qué configuración necesita la skill?"
    },
    options: [
      {
        en: "/review in .claude/commands/ for team sharing, and /brainstorm as a SKILL.md in ~/.claude/skills/ with context: fork.",
        es: "/review en .claude/commands/ para compartirlo con el equipo, y /brainstorm como un SKILL.md en ~/.claude/skills/ con context: fork.",
        correct: true,
        why: {
          en: "/review needs project scope (.claude/commands/ or, equivalently, .claude/skills/) to be shared through version control. /brainstorm is personal, so it goes in ~/.claude/skills/, and context: fork isolates its verbose output from the main conversation.",
          es: "/review necesita alcance de proyecto (.claude/commands/ o, de forma equivalente, .claude/skills/) para compartirse por control de versiones. /brainstorm es personal, así que va en ~/.claude/skills/, y context: fork aísla su salida verbosa de la conversación principal."
        }
      },
      {
        en: "Both in .claude/commands/, with the brainstorm skill using context: fork in its frontmatter.",
        es: "Los dos en .claude/commands/, con la skill de brainstorm usando context: fork en su frontmatter.",
        correct: false,
        why: {
          en: "/brainstorm must be personal, not shared with the team, so it should not go in the project-scoped .claude/commands/ directory.",
          es: "/brainstorm debe ser personal, no compartida con el equipo, así que no debe ir en .claude/commands/, que tiene alcance de proyecto."
        }
      },
      {
        en: "Both in ~/.claude/commands/, with written instructions telling each developer to copy them to their own machine.",
        es: "Los dos en ~/.claude/commands/, con instrucciones escritas para que cada desarrollador los copie en su máquina.",
        correct: false,
        why: {
          en: "~/.claude/commands/ (or ~/.claude/skills/) is user-scoped and not shared through version control; requiring manual copies defeats the purpose of project-scoped configuration.",
          es: "~/.claude/commands/ (o ~/.claude/skills/) tiene alcance de usuario y no se comparte por control de versiones; exigir copias manuales anula el propósito de la configuración de proyecto."
        }
      },
      {
        en: "/review in CLAUDE.md as a documented procedure, and /brainstorm in .claude/skills/ with allowed-tools restrictions.",
        es: "/review en CLAUDE.md como procedimiento documentado, y /brainstorm en .claude/skills/ con restricciones de allowed-tools.",
        correct: false,
        why: {
          en: "CLAUDE.md is for always-loaded standards, not command definitions. The brainstorm skill needs context: fork to isolate its output, not just allowed-tools.",
          es: "CLAUDE.md es para estándares que se cargan siempre, no para definir comandos. La skill de brainstorm necesita context: fork para aislar su salida, no solo allowed-tools."
        }
      }
    ],
    takeaway: {
      en: "Ask two questions: who should have it (team: .claude/, one person: ~/.claude/) and does it produce verbose output (context: fork)?",
      es: "Hazte dos preguntas: ¿quién debe tenerlo (equipo: .claude/, una persona: ~/.claude/)? y ¿produce salida verbosa (context: fork)?"
    },
    ref: "3-claude-code-config/3-2-slash-commands-skills.html#practica"
  },
  {
    id: "3.2-03",
    domain: 3,
    lesson: "3.2",
    scenario: "devprod",
    objective: "The context: fork frontmatter option for running skills in an isolated sub-agent context, preventing skill outputs from polluting the main conversation",
    concept: "context-fork-verbose-output",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your team built a /map-legacy skill that analyzes an unfamiliar legacy module and prints long file listings, dependency chains, and code excerpts. After running it, Claude's later answers in the same conversation become less focused and the context fills quickly. What is the most effective change to the skill?",
      es: "Tu equipo creó una skill /map-legacy que analiza un módulo legacy desconocido e imprime listados largos de archivos, cadenas de dependencias y fragmentos de código. Después de ejecutarla, las respuestas posteriores de Claude en la misma conversación pierden enfoque y el contexto se llena rápido. ¿Cuál es el cambio más efectivo en la skill?"
    },
    options: [
      {
        en: "Add context: fork to the SKILL.md frontmatter so the analysis runs in an isolated sub-agent context.",
        es: "Agregar context: fork al frontmatter de SKILL.md para que el análisis se ejecute en un contexto de sub-agent aislado.",
        correct: true,
        why: {
          en: "context: fork keeps the verbose analysis inside a separate sub-agent context, so the main conversation receives the result without the noise.",
          es: "context: fork mantiene el análisis verboso dentro de un contexto de sub-agent separado, así que la conversación principal recibe el resultado sin el ruido."
        }
      },
      {
        en: "Add allowed-tools listing only Read, Grep, and Glob so that the skill can only perform read-only analysis.",
        es: "Agregar allowed-tools con solo Read, Grep y Glob para que la skill solo pueda hacer análisis de solo lectura.",
        correct: false,
        why: {
          en: "This controls which tools the skill uses, not where its output goes; the listings would still land in the main conversation.",
          es: "Esto controla qué tools usa la skill, no adónde va su salida; los listados seguirían llegando a la conversación principal."
        }
      },
      {
        en: "Move the analysis instructions into the project CLAUDE.md so they are available without invoking the skill.",
        es: "Mover las instrucciones del análisis al CLAUDE.md del proyecto para que estén disponibles sin invocar la skill.",
        correct: false,
        why: {
          en: "That loads a task-specific procedure into every session and does nothing to keep the analysis output out of the conversation.",
          es: "Eso carga un procedimiento de una tarea concreta en cada sesión y no hace nada para sacar la salida del análisis de la conversación."
        }
      },
      {
        en: "Ask developers to run /compact after each invocation so that the verbose output gets summarized afterward.",
        es: "Pedir a los desarrolladores que ejecuten /compact después de cada invocación para que la salida verbosa se resuma después.",
        correct: false,
        why: {
          en: "This reacts after the context is already polluted and relies on people remembering; context: fork prevents the pollution in the first place.",
          es: "Esto reacciona cuando el contexto ya está contaminado y depende de que la gente se acuerde; context: fork evita la contaminación desde el principio."
        }
      }
    ],
    takeaway: {
      en: "Verbose or exploratory skill output: context: fork keeps it out of the main conversation.",
      es: "Salida verbosa o exploratoria de una skill: context: fork la mantiene fuera de la conversación principal."
    },
    ref: "3-claude-code-config/3-2-slash-commands-skills.html#frontmatter"
  },
  {
    id: "3.2-04",
    domain: 3,
    lesson: "3.2",
    scenario: "codegen",
    objective: "Configuring allowed-tools in skill frontmatter to restrict tool access during skill execution (e.g., limiting to file write operations to prevent destructive actions)",
    concept: "allowed-tools-restriction",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your team's /scaffold-endpoint skill should only read existing files and write new ones. During a test run it executed a shell command that deleted a generated directory. You want the skill's own configuration to limit which tools it can use while it runs. What should you do?",
      es: "La skill /scaffold-endpoint de tu equipo solo debería leer archivos existentes y escribir archivos nuevos. En una ejecución de prueba ejecutó un comando de shell que borró un directorio generado. Quieres que la propia configuración de la skill limite qué tools puede usar mientras se ejecuta. ¿Qué deberías hacer?"
    },
    options: [
      {
        en: "Add allowed-tools to the SKILL.md frontmatter, listing only the file read and write tools it needs.",
        es: "Agregar allowed-tools al frontmatter de SKILL.md, con solo las tools de lectura y escritura de archivos que necesita.",
        correct: true,
        why: {
          en: "The exam guide describes allowed-tools as the frontmatter field that restricts tool access during skill execution, such as limiting a skill to file operations to prevent destructive actions.",
          es: "La guía del examen describe allowed-tools como el campo del frontmatter que restringe el acceso a tools durante la ejecución de la skill, por ejemplo limitándola a operaciones de archivos para evitar acciones destructivas."
        }
      },
      {
        en: "Add a line to the SKILL.md body telling Claude never to run shell commands while the skill is active.",
        es: "Agregar una línea en el cuerpo de SKILL.md que le diga a Claude que nunca ejecute comandos de shell mientras la skill esté activa.",
        correct: false,
        why: {
          en: "An instruction in the prompt is guidance the model may not follow; the requirement is a restriction in the skill's configuration.",
          es: "Una instrucción en el prompt es una guía que el modelo puede no seguir; lo que se pide es una restricción en la configuración de la skill."
        }
      },
      {
        en: "Add context: fork to the frontmatter so any destructive command runs inside an isolated sub-agent context.",
        es: "Agregar context: fork al frontmatter para que cualquier comando destructivo se ejecute dentro de un contexto de sub-agent aislado.",
        correct: false,
        why: {
          en: "context: fork isolates the skill's output from the main conversation; the sub-agent can still run the same commands on the same files.",
          es: "context: fork aísla la salida de la skill de la conversación principal; el sub-agent puede ejecutar los mismos comandos sobre los mismos archivos."
        }
      },
      {
        en: "Move the skill to ~/.claude/skills/ so that it runs only with each developer's personal permissions.",
        es: "Mover la skill a ~/.claude/skills/ para que se ejecute solo con los permisos personales de cada desarrollador.",
        correct: false,
        why: {
          en: "Moving the skill changes who has it, not which tools it uses, and it stops sharing the skill with the team.",
          es: "Mover la skill cambia quién la tiene, no qué tools usa, y además deja de compartirla con el equipo."
        }
      }
    ],
    takeaway: {
      en: "To restrict what a skill can do while it runs, configure allowed-tools in its frontmatter (exam guide wording).",
      es: "Para restringir lo que una skill puede hacer mientras se ejecuta, configura allowed-tools en su frontmatter (redacción de la guía del examen)."
    },
    ref: "3-claude-code-config/3-2-slash-commands-skills.html#examen"
  },
  {
    id: "3.2-05",
    domain: 3,
    lesson: "3.2",
    scenario: "codegen",
    objective: "Using argument-hint frontmatter to prompt developers for required parameters when they invoke the skill without arguments",
    concept: "argument-hint-parameters",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Developers often invoke your team's /migrate-endpoint skill without saying which endpoint to migrate, and Claude then guesses a target. You want the skill to tell developers which parameter it requires when they invoke it without arguments. Which SKILL.md frontmatter field should you configure?",
      es: "Los desarrolladores suelen invocar la skill /migrate-endpoint de tu equipo sin decir qué endpoint migrar, y entonces Claude adivina un objetivo. Quieres que la skill indique a los desarrolladores qué parámetro necesita cuando la invocan sin argumentos. ¿Qué campo del frontmatter de SKILL.md deberías configurar?"
    },
    options: [
      {
        en: "argument-hint, describing the endpoint path the skill expects as its argument.",
        es: "argument-hint, describiendo la ruta del endpoint que la skill espera como argumento.",
        correct: true,
        why: {
          en: "The exam guide describes argument-hint as the frontmatter field that prompts developers for required parameters when they invoke the skill without arguments.",
          es: "La guía del examen describe argument-hint como el campo del frontmatter que pide a los desarrolladores los parámetros obligatorios cuando invocan la skill sin argumentos."
        }
      },
      {
        en: "allowed-tools, listing the endpoint files the skill is allowed to read.",
        es: "allowed-tools, con la lista de archivos de endpoints que la skill puede leer.",
        correct: false,
        why: {
          en: "allowed-tools governs tool access during execution; it does not tell developers what input the skill needs.",
          es: "allowed-tools gobierna el acceso a tools durante la ejecución; no les dice a los desarrolladores qué entrada necesita la skill."
        }
      },
      {
        en: "context: fork, so the skill asks for the endpoint inside its own sub-agent.",
        es: "context: fork, para que la skill pida el endpoint dentro de su propio sub-agent.",
        correct: false,
        why: {
          en: "context: fork isolates execution and output; it does not define or request the skill's parameters.",
          es: "context: fork aísla la ejecución y la salida; no define ni pide los parámetros de la skill."
        }
      },
      {
        en: "paths, listing the endpoint directories so the skill picks a target by itself.",
        es: "paths, con la lista de directorios de endpoints para que la skill elija el objetivo por su cuenta.",
        correct: false,
        why: {
          en: "A paths field controls when a skill loads automatically for matching files; it does not ask the developer for a parameter, and it would keep the guessing.",
          es: "Un campo paths controla cuándo se carga una skill automáticamente para archivos que coinciden; no le pide un parámetro al desarrollador y seguiría adivinando."
        }
      }
    ],
    takeaway: {
      en: "argument-hint makes a skill's required parameters explicit to developers at invocation time.",
      es: "argument-hint hace explícitos para los desarrolladores los parámetros que necesita una skill al invocarla."
    },
    ref: "3-claude-code-config/3-2-slash-commands-skills.html#frontmatter"
  },
  {
    id: "3.2-06",
    domain: 3,
    lesson: "3.2",
    scenario: "codegen",
    objective: "Personal skill customization: creating personal variants in ~/.claude/skills/ with different names to avoid affecting teammates",
    concept: "personal-skill-variant",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your team shares a /release-check skill in .claude/skills/release-check/SKILL.md. You want a more detailed version with extra checks that only you will use, and your teammates must keep getting the team version unchanged. What should you do?",
      es: "Tu equipo comparte una skill /release-check en .claude/skills/release-check/SKILL.md. Quieres una versión más detallada, con revisiones extra, que solo usarás tú, y tus compañeros deben seguir recibiendo la versión del equipo sin cambios. ¿Qué deberías hacer?"
    },
    options: [
      {
        en: "Create ~/.claude/skills/deep-release-check/SKILL.md, a personal variant with a different name.",
        es: "Crear ~/.claude/skills/deep-release-check/SKILL.md, una variante personal con otro nombre.",
        correct: true,
        why: {
          en: "A personal skill in ~/.claude/skills/ with its own name is available only to you and leaves the team's /release-check untouched.",
          es: "Una skill personal en ~/.claude/skills/ con nombre propio solo está disponible para ti y deja intacta la /release-check del equipo."
        }
      },
      {
        en: "Edit .claude/skills/release-check/SKILL.md and append your extra checks at the end of the file.",
        es: "Editar .claude/skills/release-check/SKILL.md y agregar tus revisiones extra al final del archivo.",
        correct: false,
        why: {
          en: "That file is version-controlled; once committed, every teammate's /release-check changes.",
          es: "Ese archivo está bajo control de versiones; en cuanto se confirma, cambia la /release-check de todos tus compañeros."
        }
      },
      {
        en: "Copy the skill to .claude/skills/deep-release-check/SKILL.md in the repository and commit it.",
        es: "Copiar la skill a .claude/skills/deep-release-check/SKILL.md en el repositorio y confirmarla.",
        correct: false,
        why: {
          en: "A project-scoped skill is shared through version control, so your personal variant would appear in everyone's command list.",
          es: "Una skill con alcance de proyecto se comparte por control de versiones, así que tu variante personal aparecería en la lista de comandos de todos."
        }
      },
      {
        en: "Create ~/.claude/skills/deep-release-check.md as a single Markdown file with the extra checks.",
        es: "Crear ~/.claude/skills/deep-release-check.md como un único archivo Markdown con las revisiones extra.",
        correct: false,
        why: {
          en: "A skill must be a directory with a SKILL.md entrypoint; a flat file placed directly in a skills folder does not create a command.",
          es: "Una skill debe ser un directorio con un entrypoint SKILL.md; un archivo plano colocado directamente en una carpeta de skills no crea ningún comando."
        }
      }
    ],
    takeaway: {
      en: "Personal tweaks to a team skill: a differently named copy in ~/.claude/skills/<new-name>/SKILL.md.",
      es: "Ajustes personales a una skill del equipo: una copia con otro nombre en ~/.claude/skills/<nuevo-nombre>/SKILL.md."
    },
    ref: "3-claude-code-config/3-2-slash-commands-skills.html#personal"
  },
  {
    id: "3.2-07",
    domain: 3,
    lesson: "3.2",
    scenario: "codegen",
    objective: "Choosing between skills (on-demand invocation for task-specific workflows) and CLAUDE.md (always-loaded universal standards)",
    concept: "skills-vs-claude-md",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your team is reorganizing its Claude Code configuration. Some items are standards that every generated change must follow; others are workflows people run only for specific tasks. Which items belong in skills rather than in CLAUDE.md?",
      es: "Tu equipo está reorganizando su configuración de Claude Code. Algunos elementos son estándares que todo cambio generado debe seguir; otros son workflows que se ejecutan solo para tareas concretas. ¿Qué elementos van en skills y no en CLAUDE.md?"
    },
    options: [
      {
        en: "A multi-step pre-release checklist that a developer runs before tagging a release.",
        es: "Una checklist de varios pasos previa a la release, que un desarrollador ejecuta antes de etiquetar una versión.",
        correct: true,
        why: {
          en: "It is a task-specific workflow invoked on demand; loading it in every session would waste context.",
          es: "Es un workflow de una tarea concreta que se invoca bajo demanda; cargarlo en cada sesión desperdiciaría contexto."
        }
      },
      {
        en: "A procedure for brainstorming alternative designs that developers run occasionally.",
        es: "Un procedimiento para generar diseños alternativos (brainstorming) que los desarrolladores ejecutan de vez en cuando.",
        correct: true,
        why: {
          en: "Occasional, task-specific workflows belong in skills, which load only when invoked.",
          es: "Los workflows ocasionales y de una tarea concreta van en skills, que solo se cargan al invocarlas."
        }
      },
      {
        en: "The naming conventions that every generated function and file must follow.",
        es: "Las convenciones de nombres que toda función y todo archivo generados deben seguir.",
        correct: false,
        why: {
          en: "Universal standards that apply to every edit must always be loaded, which is what CLAUDE.md provides.",
          es: "Los estándares universales que se aplican a cada edición deben estar siempre cargados, y eso es lo que da CLAUDE.md."
        }
      },
      {
        en: "The rule that generated code must never contain hardcoded credentials.",
        es: "La regla de que el código generado nunca debe contener credenciales escritas en el código.",
        correct: false,
        why: {
          en: "A rule for all generated code must be present in every session; as a skill it would be missing unless someone invoked it.",
          es: "Una regla para todo el código generado debe estar en cada sesión; como skill faltaría salvo que alguien la invocara."
        }
      },
      {
        en: "The team's standard error-handling pattern for all new service code.",
        es: "El patrón estándar de manejo de errores del equipo para todo el código nuevo de servicios.",
        correct: false,
        why: {
          en: "Always-applicable coding standards belong in CLAUDE.md, not in an on-demand skill.",
          es: "Los estándares de código que se aplican siempre van en CLAUDE.md, no en una skill bajo demanda."
        }
      }
    ],
    takeaway: {
      en: "Skills = on-demand, task-specific workflows; CLAUDE.md = always-loaded universal standards.",
      es: "Skills = workflows bajo demanda para tareas concretas; CLAUDE.md = estándares universales que siempre se cargan."
    },
    ref: "3-claude-code-config/3-2-slash-commands-skills.html#vs-claude-md"
  }
);

// ===== Lección 3.3 · Path-Specific Rules for Conditional Convention Loading =====
window.CCARF_BANK.push(
  {
    id: "3.3-01",
    domain: 3,
    lesson: "3.3",
    scenario: "codegen",
    objective: "The advantage of glob-pattern rules over directory-level CLAUDE.md files for conventions that span multiple directories (e.g., test files spread throughout a codebase)",
    concept: "glob-rules-cross-directory",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "Your codebase has distinct areas with different coding conventions: React components use functional style with hooks, API handlers use async/await with specific error handling, and database models follow a repository pattern. Test files are spread throughout the codebase alongside the code they test (e.g., Button.test.tsx next to Button.tsx), and you want all tests to follow the same conventions regardless of location. What's the most maintainable way to ensure Claude automatically applies the correct conventions when generating code?",
      es: "Tu codebase tiene áreas distintas con convenciones distintas: los componentes de React usan estilo funcional con hooks, los handlers de la API usan async/await con un manejo de errores específico y los modelos de base de datos siguen el patrón repository. Los archivos de test están repartidos por todo el codebase junto al código que prueban (por ejemplo, Button.test.tsx al lado de Button.tsx), y quieres que todos los tests sigan las mismas convenciones estén donde estén. ¿Cuál es la forma más mantenible de asegurar que Claude aplique automáticamente las convenciones correctas al generar código?"
    },
    options: [
      {
        en: "Create rule files in .claude/rules/ with YAML frontmatter specifying glob patterns to conditionally apply conventions based on file paths",
        es: "Crear archivos de reglas en .claude/rules/ con frontmatter YAML que indique patrones glob para aplicar las convenciones de forma condicional según la ruta del archivo",
        correct: true,
        why: {
          en: ".claude/rules/ with glob patterns (e.g., **/*.test.tsx) allows conventions to be automatically applied based on file paths regardless of directory location, essential for test files spread throughout the codebase.",
          es: ".claude/rules/ con patrones glob (por ejemplo, **/*.test.tsx) permite aplicar las convenciones automáticamente según la ruta del archivo, sin importar el directorio, algo esencial para tests repartidos por todo el codebase."
        }
      },
      {
        en: "Consolidate all conventions in the root CLAUDE.md file under headers for each area, relying on Claude to infer which section applies",
        es: "Consolidar todas las convenciones en el CLAUDE.md raíz bajo un encabezado por área, confiando en que Claude infiera qué sección aplica",
        correct: false,
        why: {
          en: "This relies on inference rather than explicit matching, making it unreliable.",
          es: "Depende de la inferencia en lugar de una coincidencia explícita, así que no es fiable."
        }
      },
      {
        en: "Create skills in .claude/skills/ for each code type that include the relevant conventions in their SKILL.md files",
        es: "Crear skills en .claude/skills/ para cada tipo de código, con las convenciones correspondientes en sus archivos SKILL.md",
        correct: false,
        why: {
          en: "Skills require manual invocation or rely on Claude choosing to load them, contradicting the need for deterministic automatic application based on file paths.",
          es: "Las skills requieren invocación manual o dependen de que Claude decida cargarlas, lo que contradice la necesidad de una aplicación automática y determinista según la ruta del archivo."
        }
      },
      {
        en: "Place a separate CLAUDE.md file in each subdirectory containing that area's specific conventions",
        es: "Poner un CLAUDE.md separado en cada subdirectorio con las convenciones específicas de esa área",
        correct: false,
        why: {
          en: "This can't easily handle files spread across many directories, since CLAUDE.md files are directory-bound.",
          es: "No maneja bien archivos repartidos en muchos directorios, porque los CLAUDE.md están atados a un directorio."
        }
      }
    ],
    takeaway: {
      en: "Conventions by file type spread across directories: .claude/rules/ with paths globs.",
      es: "Convenciones por tipo de archivo repartidas en muchos directorios: .claude/rules/ con globs en paths."
    },
    ref: "3-claude-code-config/3-3-path-specific-rules.html#globs"
  },
  {
    id: "3.3-02",
    domain: 3,
    lesson: "3.3",
    scenario: "codegen",
    objective: "Choosing path-specific rules over subdirectory CLAUDE.md files when conventions must apply to files spread across the codebase",
    concept: "glob-rules-cross-directory",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A codebase has test files next to their source files in 50+ directories (Button.test.tsx beside Button.tsx). The team wants one set of test conventions loaded only when a test file is being edited, with nothing for the developer to invoke. What is the most maintainable approach?",
      es: "Un codebase tiene archivos de test junto a sus archivos fuente en más de 50 carpetas (Button.test.tsx al lado de Button.tsx). El equipo quiere un único conjunto de convenciones de test que se cargue solo cuando se edita un archivo de test, sin que el desarrollador tenga que invocar nada. ¿Cuál es el enfoque más mantenible?"
    },
    options: [
      {
        en: "Create a skill in .claude/skills/ that developers invoke with /test-conventions before editing tests.",
        es: "Crear una skill en .claude/skills/ que los desarrolladores invoquen con /test-conventions antes de editar tests.",
        correct: false,
        why: {
          en: "A skill invoked by name loads only when someone runs it, so every test edit depends on a developer remembering the command. Rules in .claude/rules/ load automatically when Claude reads a matching file.",
          es: "Una skill invocada por su nombre se carga solo cuando alguien la ejecuta, así que cada edición de un test depende de que un desarrollador recuerde el comando. Las reglas de .claude/rules/ se cargan solas cuando Claude lee un archivo que coincide."
        }
      },
      {
        en: "Add the test conventions to the root CLAUDE.md so that every session loads them.",
        es: "Añadir las convenciones de test al CLAUDE.md raíz para que todas las sesiones las carguen.",
        correct: false,
        why: {
          en: "The root CLAUDE.md loads in every session, not only when a test file is being worked on. Test conventions would consume tokens even when editing API handlers or database models.",
          es: "El CLAUDE.md raíz se carga en cada sesión, no solo al trabajar con un archivo de test. Las convenciones de test consumirían tokens incluso al editar handlers de la API o modelos de base de datos."
        }
      },
      {
        en: "Put a copy of CLAUDE.md in every directory that contains test files.",
        es: "Poner una copia de CLAUDE.md en cada carpeta que contenga archivos de test.",
        correct: false,
        why: {
          en: "With 50+ directories this creates massive duplication and maintenance burden; every new directory with tests needs another copy.",
          es: "Con más de 50 carpetas esto crea una duplicación enorme y una gran carga de mantenimiento; cada carpeta nueva con tests necesita otra copia."
        }
      },
      {
        en: "Create a file in .claude/rules/ with the frontmatter paths: [\"**/*.test.tsx\", \"**/*.test.ts\"] containing the test conventions.",
        es: "Crear un archivo en .claude/rules/ con el frontmatter paths: [\"**/*.test.tsx\", \"**/*.test.ts\"] que contenga las convenciones de test.",
        correct: true,
        why: {
          en: "Glob patterns in .claude/rules/ match files by pattern across the whole codebase. The conventions load automatically when any test file is edited, regardless of directory, with no extra maintenance when new test files are added.",
          es: "Los patrones glob de .claude/rules/ seleccionan archivos por patrón en todo el codebase. Las convenciones se cargan automáticamente al editar cualquier archivo de test, sin importar la carpeta, y no hay mantenimiento extra al añadir tests nuevos."
        }
      }
    ],
    takeaway: {
      en: "One glob rule replaces 50+ directory copies and loads only for matching test files.",
      es: "Una sola regla con glob reemplaza más de 50 copias por carpeta y se carga solo con los archivos de test que coinciden."
    },
    ref: "3-claude-code-config/3-3-path-specific-rules.html#practica"
  },
  {
    id: "3.3-03",
    domain: 3,
    lesson: "3.3",
    scenario: "codegen",
    objective: "How path-scoped rules load only when editing matching files, reducing irrelevant context and token usage",
    concept: "path-rules-token-efficiency",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your root CLAUDE.md holds 600 lines: universal team standards plus detailed conventions for React components, API handlers, and Terraform modules. Even a one-line fix to a React button loads all of it, and the team wants to cut the irrelevant context in each session. What is the most effective change?",
      es: "Tu CLAUDE.md raíz tiene 600 líneas: estándares universales del equipo y convenciones detalladas para componentes de React, handlers de la API y módulos de Terraform. Incluso un arreglo de una línea en un botón de React lo carga todo, y el equipo quiere reducir el contexto irrelevante en cada sesión. ¿Cuál es el cambio más efectivo?"
    },
    options: [
      {
        en: "Keep the universal standards at the root and move each area's conventions to .claude/rules/ files with paths globs.",
        es: "Dejar los estándares universales en la raíz y mover las convenciones de cada área a archivos de .claude/rules/ con globs en paths.",
        correct: true,
        why: {
          en: "Path-scoped rules load only when Claude works on matching files, so a React fix no longer carries API or Terraform conventions.",
          es: "Las reglas con alcance por ruta se cargan solo cuando Claude trabaja con archivos que coinciden, así que un arreglo de React ya no arrastra las convenciones de la API ni de Terraform."
        }
      },
      {
        en: "Split the root CLAUDE.md into six files of 100 lines each and pull them back into it with @import lines.",
        es: "Dividir el CLAUDE.md raíz en seis archivos de 100 líneas y volver a incluirlos en él con líneas @import.",
        correct: false,
        why: {
          en: "Imported files load together with the CLAUDE.md that references them, so every session still carries the same 600 lines.",
          es: "Los archivos importados se cargan junto con el CLAUDE.md que los referencia, así que cada sesión sigue cargando las mismas 600 líneas."
        }
      },
      {
        en: "Convert each area's conventions into a skill that developers invoke before they edit files in that area.",
        es: "Convertir las convenciones de cada área en una skill que los desarrolladores invoquen antes de editar archivos de esa área.",
        correct: false,
        why: {
          en: "Conventions would then depend on someone remembering to invoke a skill; path rules apply automatically when matching files are edited.",
          es: "Las convenciones pasarían a depender de que alguien recuerde invocar una skill; las reglas por ruta se aplican solas al editar archivos que coinciden."
        }
      },
      {
        en: "Move the area conventions to the end of the root CLAUDE.md so Claude reads them after the universal standards.",
        es: "Mover las convenciones de cada área al final del CLAUDE.md raíz para que Claude las lea después de los estándares universales.",
        correct: false,
        why: {
          en: "Position inside the file does not stop it from loading; the whole file still enters the context in every session.",
          es: "La posición dentro del archivo no impide que se cargue; el archivo completo sigue entrando en el contexto en cada sesión."
        }
      }
    ],
    takeaway: {
      en: "Path-scoped rules shrink each session's context; @import only reorganizes the source files.",
      es: "Las reglas por ruta achican el contexto de cada sesión; @import solo reorganiza los archivos fuente."
    },
    ref: "3-claude-code-config/3-3-path-specific-rules.html#por-que-no"
  },
  {
    id: "3.3-04",
    domain: 3,
    lesson: "3.3",
    scenario: "codegen",
    objective: "Using glob patterns in path-specific rules to apply conventions to files by type regardless of directory location (e.g., **/*.test.tsx for all test files)",
    concept: "glob-pattern-syntax",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your React codebase keeps component tests next to their components, for example src/components/Button.test.tsx and src/pages/checkout/Cart.test.tsx. You are writing .claude/rules/testing.md so that its conventions apply to every .test.tsx file, wherever it lives. Which frontmatter should the file start with?",
      es: "Tu codebase de React guarda los tests de cada componente junto al componente, por ejemplo src/components/Button.test.tsx y src/pages/checkout/Cart.test.tsx. Estás escribiendo .claude/rules/testing.md para que sus convenciones se apliquen a todos los archivos .test.tsx, estén donde estén. ¿Con qué frontmatter debe empezar el archivo?"
    },
    options: [
      {
        en: "paths: [\"**/*.test.tsx\"]",
        es: "paths: [\"**/*.test.tsx\"]",
        correct: true,
        why: {
          en: "** matches across any number of directory levels, so the pattern catches every .test.tsx file in the codebase.",
          es: "** coincide atravesando cualquier número de niveles de carpetas, así que el patrón encuentra todos los .test.tsx del codebase."
        }
      },
      {
        en: "paths: [\"src/components/*.test.tsx\"]",
        es: "paths: [\"src/components/*.test.tsx\"]",
        correct: false,
        why: {
          en: "This only matches tests directly inside src/components/, missing the ones in pages/ and every other folder.",
          es: "Solo coincide con los tests que están directamente en src/components/; se pierde los de pages/ y los de cualquier otra carpeta."
        }
      },
      {
        en: "paths: [\"**/*.test.ts\"]",
        es: "paths: [\"**/*.test.ts\"]",
        correct: false,
        why: {
          en: "Extensions are compared in full: .test.ts does not match .test.tsx files, so none of the React tests would be covered.",
          es: "La extensión se compara completa: .test.ts no coincide con archivos .test.tsx, así que no cubriría ninguno de los tests de React."
        }
      },
      {
        en: "directories: [\"src/\"]",
        es: "directories: [\"src/\"]",
        correct: false,
        why: {
          en: "Rule files are scoped with a paths field of glob patterns; directories is not a supported field, and src/ would not select test files by type anyway.",
          es: "Los archivos de reglas se delimitan con un campo paths con patrones glob; directories no es un campo admitido y, además, src/ no seleccionaría los tests por tipo."
        }
      }
    ],
    takeaway: {
      en: "Use ** for any depth and the full extension: paths: [\"**/*.test.tsx\"].",
      es: "Usa ** para cualquier profundidad y la extensión completa: paths: [\"**/*.test.tsx\"]."
    },
    ref: "3-claude-code-config/3-3-path-specific-rules.html#globs"
  },
  {
    id: "3.3-05",
    domain: 3,
    lesson: "3.3",
    scenario: "codegen",
    objective: ".claude/rules/ files with YAML frontmatter paths fields containing glob patterns for conditional rule activation",
    concept: "when-to-use-path-rules",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your monorepo has several conventions to configure. For which items is a .claude/rules/ file with a paths glob the best fit, rather than the root CLAUDE.md, a directory-level CLAUDE.md, or a skill?",
      es: "Tu monorepo tiene varias convenciones por configurar. ¿Para qué elementos es la mejor opción un archivo de .claude/rules/ con un glob en paths, en lugar del CLAUDE.md raíz, un CLAUDE.md de nivel directorio o una skill?"
    },
    options: [
      {
        en: "Storybook conventions for *.stories.tsx files that sit next to components in about 40 folders.",
        es: "Convenciones de Storybook para archivos *.stories.tsx que están junto a los componentes en unas 40 carpetas.",
        correct: true,
        why: {
          en: "A file type spread across many folders is the textbook case for a glob such as **/*.stories.tsx.",
          es: "Un tipo de archivo repartido en muchas carpetas es el caso de libro para un glob como **/*.stories.tsx."
        }
      },
      {
        en: "SQL migration conventions for *.migration.sql files kept inside each of 12 services.",
        es: "Convenciones de migraciones SQL para archivos *.migration.sql guardados dentro de cada uno de 12 servicios.",
        correct: true,
        why: {
          en: "One rule with a glob like **/*.migration.sql covers all 12 services, loads only for migration files, and avoids 12 copies.",
          es: "Una regla con un glob como **/*.migration.sql cubre los 12 servicios, se carga solo con archivos de migración y evita 12 copias."
        }
      },
      {
        en: "The commit message and branch naming policy that applies to all work in the repo.",
        es: "La política de mensajes de commit y nombres de ramas que se aplica a todo el trabajo del repo.",
        correct: false,
        why: {
          en: "A universal standard for all work belongs in the root CLAUDE.md, which loads in every session.",
          es: "Un estándar universal para todo el trabajo va en el CLAUDE.md raíz, que se carga en cada sesión."
        }
      },
      {
        en: "A multi-step procedure for cutting a release that the team runs once per sprint.",
        es: "Un procedimiento de varios pasos para sacar una release, que el equipo ejecuta una vez por sprint.",
        correct: false,
        why: {
          en: "A task-specific workflow run on demand fits a skill, not an always-applied rule.",
          es: "Un workflow de una tarea concreta que se ejecuta bajo demanda encaja en una skill, no en una regla que se aplica siempre."
        }
      },
      {
        en: "Your personal preference for terse explanations in every project you open.",
        es: "Tu preferencia personal por explicaciones breves en todos los proyectos que abras.",
        correct: false,
        why: {
          en: "A personal, cross-project preference belongs in ~/.claude/CLAUDE.md, not in the repository.",
          es: "Una preferencia personal para todos tus proyectos va en ~/.claude/CLAUDE.md, no en el repositorio."
        }
      }
    ],
    takeaway: {
      en: "Rules with paths globs fit conventions tied to a file type or pattern, wherever those files live.",
      es: "Las reglas con globs en paths son para convenciones atadas a un tipo o patrón de archivo, estén donde estén esos archivos."
    },
    ref: "3-claude-code-config/3-3-path-specific-rules.html#cuando"
  },
  {
    id: "3.3-06",
    domain: 3,
    lesson: "3.3",
    scenario: "codegen",
    objective: "Choosing path-specific rules over subdirectory CLAUDE.md files when conventions must apply to files spread across the codebase",
    concept: "rules-vs-skills-auto",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your team put its route-handler conventions in a /api-conventions skill. Handlers live in src/api/ and in routes/ folders inside several services. Developers often forget to invoke the skill, and new handlers ignore the conventions. You want them applied automatically whenever Claude works on a handler. What should you do?",
      es: "Tu equipo puso sus convenciones de route handlers en una skill /api-conventions. Los handlers están en src/api/ y en carpetas routes/ dentro de varios servicios. Los desarrolladores olvidan a menudo invocar la skill, y los handlers nuevos ignoran las convenciones. Quieres que se apliquen automáticamente cada vez que Claude trabaje en un handler. ¿Qué deberías hacer?"
    },
    options: [
      {
        en: "Move the conventions to .claude/rules/api-conventions.md with paths: [\"src/api/**/*\", \"**/routes/**/*\"].",
        es: "Mover las convenciones a .claude/rules/api-conventions.md con paths: [\"src/api/**/*\", \"**/routes/**/*\"].",
        correct: true,
        why: {
          en: "Path-scoped rules load automatically when Claude works on matching files and stay in context as guidance for each edit, with nothing to invoke.",
          es: "Las reglas por ruta se cargan solas cuando Claude trabaja con archivos que coinciden y se quedan en contexto como guía para cada edición, sin nada que invocar."
        }
      },
      {
        en: "Keep the skill and add a line to the root CLAUDE.md that reminds developers to run /api-conventions first.",
        es: "Mantener la skill y añadir una línea en el CLAUDE.md raíz que recuerde a los desarrolladores ejecutar primero /api-conventions.",
        correct: false,
        why: {
          en: "Application still depends on a person remembering to invoke the skill, which is the failure you observed.",
          es: "La aplicación sigue dependiendo de que una persona recuerde invocar la skill, que es justo el fallo que observaste."
        }
      },
      {
        en: "Keep the skill and improve its description so that Claude decides on its own when to load it for handlers.",
        es: "Mantener la skill y mejorar su description para que Claude decida por su cuenta cuándo cargarla con los handlers.",
        correct: false,
        why: {
          en: "This relies on Claude choosing to load the skill, not on deterministic matching of file paths.",
          es: "Esto depende de que Claude decida cargar la skill, no de una coincidencia determinista con la ruta de los archivos."
        }
      },
      {
        en: "Keep the skill and add context: fork so its conventions run in an isolated sub-agent for each new handler.",
        es: "Mantener la skill y añadir context: fork para que sus convenciones se ejecuten en un sub-agent aislado para cada handler nuevo.",
        correct: false,
        why: {
          en: "context: fork isolates output; it does not trigger the skill automatically, and conventions kept in a fork would not shape edits in the main session.",
          es: "context: fork aísla la salida; no dispara la skill automáticamente, y unas convenciones encerradas en un fork no guiarían las ediciones de la sesión principal."
        }
      }
    ],
    takeaway: {
      en: "Conventions that must apply automatically by file path go in path-scoped rules, not in skills.",
      es: "Las convenciones que deben aplicarse solas según la ruta del archivo van en reglas por ruta, no en skills."
    },
    ref: "3-claude-code-config/3-3-path-specific-rules.html#trampas"
  },
  {
    id: "3.3-07",
    domain: 3,
    lesson: "3.3",
    scenario: "codegen",
    objective: "Creating .claude/rules/ files with YAML frontmatter path scoping (e.g., paths: [\"terraform/**/*\"]) so rules load only when editing matching files",
    concept: "terraform-path-rule",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "The infrastructure team wants its Terraform conventions (resource naming, mandatory tags, remote state) shared with everyone through the repository, but loaded only when Claude edits files under terraform/. Which configuration meets both requirements?",
      es: "El equipo de infraestructura quiere que sus convenciones de Terraform (nombres de recursos, etiquetas obligatorias, estado remoto) se compartan con todos mediante el repositorio, pero que se carguen solo cuando Claude edite archivos dentro de terraform/. ¿Qué configuración cumple los dos requisitos?"
    },
    options: [
      {
        en: ".claude/rules/terraform.md beginning with YAML frontmatter paths: [\"terraform/**/*\"]",
        es: ".claude/rules/terraform.md que empieza con el frontmatter YAML paths: [\"terraform/**/*\"]",
        correct: true,
        why: {
          en: "A committed rule file with a paths glob is shared through version control and loads only when Claude edits matching files.",
          es: "Un archivo de reglas confirmado en el repo con un glob en paths se comparte por control de versiones y se carga solo cuando Claude edita archivos que coinciden."
        }
      },
      {
        en: "A personal ~/.claude/rules/terraform.md file with the same frontmatter paths: [\"terraform/**/*\"]",
        es: "Un archivo personal ~/.claude/rules/terraform.md con el mismo frontmatter paths: [\"terraform/**/*\"]",
        correct: false,
        why: {
          en: "The frontmatter is right, but a file in the home directory is personal and never reaches teammates through the repository.",
          es: "El frontmatter es correcto, pero un archivo en el directorio personal es de una sola persona y nunca llega a los compañeros por el repositorio."
        }
      },
      {
        en: ".claude/rules/terraform.md containing the conventions and no YAML frontmatter at all",
        es: ".claude/rules/terraform.md con las convenciones y sin ningún frontmatter YAML",
        correct: false,
        why: {
          en: "Without a paths field the rule file is shared but loads in every session, including React and API work.",
          es: "Sin un campo paths, el archivo de reglas se comparte, pero se carga en todas las sesiones, también al trabajar en React o en la API."
        }
      },
      {
        en: "The root CLAUDE.md, under a heading saying the section only applies to terraform/",
        es: "El CLAUDE.md raíz, bajo un encabezado que dice que la sección solo aplica a terraform/",
        correct: false,
        why: {
          en: "The root CLAUDE.md loads in every session regardless of headings, so the conventions are not conditional.",
          es: "El CLAUDE.md raíz se carga en cada sesión, diga lo que diga el encabezado, así que las convenciones no son condicionales."
        }
      }
    ],
    takeaway: {
      en: "Shared and conditional: a committed .claude/rules/ file with a paths glob.",
      es: "Compartido y condicional: un archivo de .claude/rules/ confirmado en el repo con un glob en paths."
    },
    ref: "3-claude-code-config/3-3-path-specific-rules.html#funcionamiento"
  }
);

// ===== Lección 3.4 · Plan Mode vs Direct Execution =====
window.CCARF_BANK.push(
  {
    id: "3.4-01",
    domain: 3,
    lesson: "3.4",
    scenario: "codegen",
    objective: "Selecting plan mode for tasks with architectural implications (e.g., microservice restructuring, library migrations affecting 45+ files, choosing between integration approaches with different infrastructure requirements)",
    concept: "plan-mode-architectural",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: "You've been assigned to restructure the team's monolithic application into microservices. This will involve changes across dozens of files and requires decisions about service boundaries and module dependencies. Which approach should you take?",
      es: "Te asignaron reestructurar la aplicación monolítica del equipo en microservicios. Implicará cambios en decenas de archivos y requiere decisiones sobre los límites entre servicios y las dependencias entre módulos. ¿Qué enfoque deberías usar?"
    },
    options: [
      {
        en: "Enter plan mode to explore the codebase, understand dependencies, and design an implementation approach before making changes.",
        es: "Entrar en plan mode para explorar el codebase, entender las dependencias y diseñar un enfoque de implementación antes de hacer cambios.",
        correct: true,
        why: {
          en: "Plan mode is designed for complex tasks involving large-scale changes, multiple valid approaches, and architectural decisions—exactly what monolith-to-microservices restructuring requires. It enables safe codebase exploration and design before committing to changes.",
          es: "Plan mode está pensado para tareas complejas con cambios a gran escala, varios enfoques válidos y decisiones de arquitectura, justo lo que exige pasar de un monolito a microservicios. Permite explorar el codebase y diseñar con seguridad antes de comprometerse con cambios."
        }
      },
      {
        en: "Start with direct execution and make changes incrementally, letting the implementation reveal the natural service boundaries.",
        es: "Empezar con ejecución directa y hacer cambios de forma incremental, dejando que la implementación revele los límites naturales entre servicios.",
        correct: false,
        why: {
          en: "This risks costly rework when dependencies are discovered late.",
          es: "Arriesga un retrabajo costoso cuando las dependencias se descubren tarde."
        }
      },
      {
        en: "Use direct execution with comprehensive upfront instructions detailing exactly how each service should be structured.",
        es: "Usar ejecución directa con instrucciones iniciales exhaustivas que detallen exactamente cómo debe estructurarse cada servicio.",
        correct: false,
        why: {
          en: "This assumes you already know the right structure without exploring the code.",
          es: "Supone que ya conoces la estructura correcta sin haber explorado el código."
        }
      },
      {
        en: "Begin in direct execution mode and only switch to plan mode if you encounter unexpected complexity during implementation.",
        es: "Empezar en ejecución directa y cambiar a plan mode solo si aparece una complejidad inesperada durante la implementación.",
        correct: false,
        why: {
          en: "This ignores that the complexity is already stated in the requirements, not something that might emerge later.",
          es: "Ignora que la complejidad ya está en los requisitos; no es algo que pueda surgir más tarde."
        }
      }
    ],
    takeaway: {
      en: "Stated architectural complexity: plan mode from the start.",
      es: "Complejidad arquitectónica declarada: plan mode desde el inicio."
    },
    ref: "3-claude-code-config/3-4-plan-mode-execution.html#plan-mode"
  },
  {
    id: "3.4-02",
    domain: 3,
    lesson: "3.4",
    scenario: "codegen",
    objective: "Plan mode is designed for complex tasks involving large-scale changes, multiple valid approaches, architectural decisions, and multi-file modifications",
    concept: "mode-per-task",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "Your team faces three tasks. Task (1) is to restructure a monolith into microservices. Task (2) is to fix a null pointer exception in a single function with a clear stack trace. Task (3) is to migrate from one logging library to another across 30 files. The two libraries handle log levels and structured context differently. Which mode should be used for each?",
      es: "Tu equipo tiene tres tareas. La (1) es reestructurar un monolito en microservicios. La (2) es corregir una null pointer exception en una sola función con un stack trace claro. La (3) es migrar de una biblioteca de logging a otra en 30 archivos; las dos bibliotecas manejan de forma distinta los niveles de log y el contexto estructurado. ¿Qué modo hay que usar en cada una?"
    },
    options: [
      {
        en: "Direct execution for all three, with comprehensive upfront instructions.",
        es: "Ejecución directa para las tres, con instrucciones iniciales exhaustivas.",
        correct: false,
        why: {
          en: "Task 1 requires exploring the codebase and designing the architecture. Comprehensive upfront instructions assume you already know the right structure without exploring.",
          es: "La tarea 1 requiere explorar el codebase y diseñar la arquitectura. Unas instrucciones iniciales exhaustivas suponen que ya conoces la estructura correcta sin haber explorado."
        }
      },
      {
        en: "Plan mode for all three, since all of them involve code changes.",
        es: "Plan mode para las tres, ya que todas implican cambios de código.",
        correct: false,
        why: {
          en: "Task 2 is a well-understood, limited-scope bug fix. Plan mode wastes time on a change where the problem and the fix are already clear.",
          es: "La tarea 2 es una corrección bien entendida y de alcance limitado. Plan mode haría perder tiempo en un cambio en el que el problema y la solución ya están claros."
        }
      },
      {
        en: "Plan mode for (1) and (3), direct execution for (2).",
        es: "Plan mode para (1) y (3), ejecución directa para (2).",
        correct: true,
        why: {
          en: "Task 1 involves architectural decisions with multiple valid approaches. Task 3 spans 30 files with a pattern that must be designed before execution. Task 2 is a single-function fix with a clear stack trace, so direct execution fits.",
          es: "La tarea 1 implica decisiones de arquitectura con varios enfoques válidos. La tarea 3 afecta a 30 archivos con un patrón que hay que diseñar antes de ejecutar. La tarea 2 es una corrección en una sola función con un stack trace claro, así que encaja la ejecución directa."
        }
      },
      {
        en: "Plan mode for (1), direct execution for (2) and (3).",
        es: "Plan mode para (1), ejecución directa para (2) y (3).",
        correct: false,
        why: {
          en: "Read as a simple swap of log calls, task 3 looks mechanical. But the libraries treat log levels and structured context differently, so all 30 files need the same mapping decisions made up front: the kind of library migration that belongs in plan mode.",
          es: "Leída como un simple cambio de una llamada de log por otra, la tarea 3 parece mecánica. Pero las bibliotecas tratan distinto los niveles y el contexto estructurado, así que los 30 archivos necesitan las mismas decisiones de mapeo tomadas de antemano: es el tipo de migración que va a plan mode."
        }
      }
    ],
    takeaway: {
      en: "Mode follows ambiguity: architecture and migrations with mapping decisions go to plan mode; a clear single-function fix goes to direct execution.",
      es: "El modo sigue a la ambigüedad: arquitectura y migraciones con decisiones de mapeo van a plan mode; una corrección clara en una función, a ejecución directa."
    },
    ref: "3-claude-code-config/3-4-plan-mode-execution.html#practica"
  },
  {
    id: "3.4-03",
    domain: 3,
    lesson: "3.4",
    scenario: "codegen",
    objective: "Selecting direct execution for well-understood changes with clear scope (e.g., a single-file bug fix with a clear stack trace, adding a date validation conditional)",
    concept: "direct-execution-well-scoped",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A product manager asks you to make validateBooking() in src/bookings/validate.ts reject bookings whose check-out date is earlier than the check-in date. The function, the expected behavior, and the error to return are already defined, and no other file needs to change. Which approach should you take with Claude Code?",
      es: "Una product manager te pide que validateBooking(), en src/bookings/validate.ts, rechace las reservas cuya fecha de salida sea anterior a la de entrada. La función, el comportamiento esperado y el error que hay que devolver ya están definidos, y no hay que cambiar ningún otro archivo. ¿Qué enfoque deberías usar con Claude Code?"
    },
    options: [
      {
        en: "Use direct execution and ask Claude to add the check-out before check-in date check to validateBooking().",
        es: "Usar ejecución directa y pedirle a Claude que agregue a validateBooking() la validación de salida anterior a la entrada.",
        correct: true,
        why: {
          en: "A single, well-scoped change with a known location and behavior is the textbook case for direct execution; planning adds overhead with no decision to make.",
          es: "Un cambio único y bien acotado, con ubicación y comportamiento conocidos, es el caso de libro para la ejecución directa; planificar agrega sobrecarga sin ninguna decisión que tomar."
        }
      },
      {
        en: "Enter plan mode first, since any change to booking validation could have architectural implications.",
        es: "Entrar primero en plan mode, ya que cualquier cambio en la validación de reservas podría tener implicaciones de arquitectura.",
        correct: false,
        why: {
          en: "Nothing in the task requires design decisions; plan mode adds overhead when problem, location, and fix are all clear.",
          es: "Nada en la tarea requiere decisiones de diseño; plan mode agrega sobrecarga cuando el problema, la ubicación y la solución están claros."
        }
      },
      {
        en: "Use the Explore subagent to map every caller of validateBooking() before making any edit.",
        es: "Usar el Explore subagent para mapear todos los llamadores de validateBooking() antes de hacer cualquier edición.",
        correct: false,
        why: {
          en: "Verbose discovery is for unfamiliar or multi-phase work; here the change is contained in one function with defined behavior.",
          es: "El descubrimiento extenso es para trabajo desconocido o de varias fases; aquí el cambio está contenido en una función con comportamiento definido."
        }
      },
      {
        en: "Start in plan mode to compare several date validation libraries before writing the conditional.",
        es: "Empezar en plan mode para comparar varias bibliotecas de validación de fechas antes de escribir la condición.",
        correct: false,
        why: {
          en: "Choosing a library is a design question the task does not raise; a single conditional needs no comparison of approaches.",
          es: "Elegir una biblioteca es una cuestión de diseño que la tarea no plantea; una sola condición no necesita comparar enfoques."
        }
      }
    ],
    takeaway: {
      en: "Known fix, known location, one function: direct execution.",
      es: "Solución conocida, ubicación conocida, una función: ejecución directa."
    },
    ref: "3-claude-code-config/3-4-plan-mode-execution.html#ejecucion-directa"
  },
  {
    id: "3.4-04",
    domain: 3,
    lesson: "3.4",
    scenario: "codegen",
    objective: "Plan mode enables safe codebase exploration and design before committing to changes, preventing costly rework",
    concept: "plan-mode-integration-choice",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "You need to add a new card provider to the billing service. It could be called synchronously from checkout or integrated through a message queue that would require new infrastructure, and you have not yet checked how billing currently handles retries and timeouts. What is the best way to start?",
      es: "Tienes que agregar un nuevo proveedor de tarjetas al servicio de facturación. Se podría llamar de forma síncrona desde el checkout o integrar mediante una cola de mensajes que requeriría infraestructura nueva, y todavía no revisaste cómo maneja hoy facturación los reintentos y los timeouts. ¿Cuál es la mejor forma de empezar?"
    },
    options: [
      {
        en: "Enter plan mode to explore the current retry logic, compare both approaches, and design one before editing.",
        es: "Entrar en plan mode para explorar la lógica actual de reintentos, comparar los dos enfoques y diseñar uno antes de editar.",
        correct: true,
        why: {
          en: "Two valid approaches with different infrastructure needs plus unexplored code is what plan mode is for: explore and decide safely before committing to changes.",
          es: "Dos enfoques válidos con necesidades de infraestructura distintas y código sin explorar es justo para lo que sirve plan mode: explorar y decidir con seguridad antes de comprometerse con cambios."
        }
      },
      {
        en: "Use direct execution with the synchronous approach, since it needs no new infrastructure, and refactor later.",
        es: "Usar ejecución directa con el enfoque síncrono, ya que no necesita infraestructura nueva, y refactorizar después.",
        correct: false,
        why: {
          en: "It commits to an approach before exploring the existing retry logic, risking costly rework if the queue turns out to be the better fit.",
          es: "Se compromete con un enfoque antes de explorar la lógica de reintentos, y arriesga un retrabajo costoso si la cola resulta ser la mejor opción."
        }
      },
      {
        en: "Use direct execution with detailed upfront instructions that fully specify the message-queue design.",
        es: "Usar ejecución directa con instrucciones iniciales detalladas que especifiquen por completo el diseño con cola de mensajes.",
        correct: false,
        why: {
          en: "Detailed instructions assume the right design is already known; nobody has explored the code or compared the options yet.",
          es: "Unas instrucciones detalladas suponen que el diseño correcto ya se conoce; nadie ha explorado el código ni comparado las opciones todavía."
        }
      },
      {
        en: "Ask Claude to implement both approaches in direct execution and keep whichever passes the existing tests.",
        es: "Pedirle a Claude que implemente los dos enfoques en ejecución directa y quedarse con el que pase los tests existentes.",
        correct: false,
        why: {
          en: "Building both wastes effort and lets tests, not an architectural decision, pick an approach with long-term infrastructure consequences.",
          es: "Construir los dos desperdicia esfuerzo y deja que los tests, no una decisión de arquitectura, elijan un enfoque con consecuencias de infraestructura a largo plazo."
        }
      }
    ],
    takeaway: {
      en: "Several valid approaches with different infrastructure: plan mode to explore and decide before editing.",
      es: "Varios enfoques válidos con infraestructura distinta: plan mode para explorar y decidir antes de editar."
    },
    ref: "3-claude-code-config/3-4-plan-mode-execution.html#plan-mode"
  },
  {
    id: "3.4-05",
    domain: 3,
    lesson: "3.4",
    scenario: "devprod",
    objective: "Using the Explore subagent for verbose discovery phases to prevent context window exhaustion during multi-phase tasks",
    concept: "explore-subagent-context",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "You are using Claude Code to understand an unfamiliar legacy codebase before a multi-phase refactor. The discovery phase pulls hundreds of file listings, dependency traces, and code excerpts into the main conversation, and by the implementation phase Claude's answers degrade as the context window fills. What is the most effective way to prevent this?",
      es: "Estás usando Claude Code para entender un codebase legacy desconocido antes de una refactorización en varias fases. La fase de descubrimiento mete cientos de listados de archivos, trazas de dependencias y fragmentos de código en la conversación principal, y para la fase de implementación las respuestas de Claude se degradan a medida que se llena la ventana de contexto. ¿Cuál es la forma más efectiva de evitarlo?"
    },
    options: [
      {
        en: "Run the discovery phase in the Explore subagent so that it returns summaries to the main conversation.",
        es: "Ejecutar la fase de descubrimiento en el Explore subagent para que devuelva resúmenes a la conversación principal.",
        correct: true,
        why: {
          en: "The Explore subagent isolates verbose discovery output and returns only summaries, preserving the main context for implementation.",
          es: "El Explore subagent aísla la salida extensa del descubrimiento y devuelve solo resúmenes, así que el contexto principal queda libre para la implementación."
        }
      },
      {
        en: "Skip the discovery phase and switch to direct execution so the conversation only holds implementation work.",
        es: "Saltarse la fase de descubrimiento y pasar a ejecución directa para que la conversación solo tenga trabajo de implementación.",
        correct: false,
        why: {
          en: "Discovery is still needed in an unfamiliar codebase; skipping it trades a context problem for costly rework.",
          es: "En un codebase desconocido el descubrimiento sigue siendo necesario; saltárselo cambia un problema de contexto por un retrabajo costoso."
        }
      },
      {
        en: "Run /compact repeatedly during discovery so the accumulated listings are summarized as they pile up.",
        es: "Ejecutar /compact varias veces durante el descubrimiento para que los listados acumulados se resuman a medida que se juntan.",
        correct: false,
        why: {
          en: "This reacts after the context is already flooded and loses detail each time; isolating discovery prevents the flood.",
          es: "Reacciona cuando el contexto ya está inundado y pierde detalle cada vez; aislar el descubrimiento evita la inundación."
        }
      },
      {
        en: "Save the raw discovery output to a scratch file and have Claude re-read the whole file before each phase.",
        es: "Guardar la salida cruda del descubrimiento en un archivo de trabajo y hacer que Claude lo relea completo antes de cada fase.",
        correct: false,
        why: {
          en: "Re-reading the entire raw output before every phase puts the same verbose content back into the main context.",
          es: "Releer la salida cruda completa antes de cada fase vuelve a meter el mismo contenido extenso en el contexto principal."
        }
      }
    ],
    takeaway: {
      en: "Verbose discovery: the Explore subagent; the main conversation keeps only summaries.",
      es: "Descubrimiento extenso: el Explore subagent; la conversación principal se queda solo con resúmenes."
    },
    ref: "3-claude-code-config/3-4-plan-mode-execution.html#explore"
  },
  {
    id: "3.4-06",
    domain: 3,
    lesson: "3.4",
    scenario: "codegen",
    objective: "Combining plan mode for investigation with direct execution for implementation (e.g., planning a library migration, then executing the planned approach)",
    concept: "plan-then-execute",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your team is migrating 48 files from an old HTTP client library to a new one. The libraries differ in how they handle retries, timeouts, and error objects, and the team lead wants every file migrated the same way without spending longer than necessary. Which workflow should you use?",
      es: "Tu equipo está migrando 48 archivos de una biblioteca cliente HTTP antigua a una nueva. Las bibliotecas difieren en cómo manejan los reintentos, los timeouts y los objetos de error, y el tech lead quiere que todos los archivos se migren de la misma forma sin tardar más de lo necesario. ¿Qué flujo de trabajo deberías usar?"
    },
    options: [
      {
        en: "Plan mode to map the differences and design one pattern, then direct execution to apply it file by file.",
        es: "Plan mode para mapear las diferencias y diseñar un patrón, y después ejecución directa para aplicarlo archivo por archivo.",
        correct: true,
        why: {
          en: "Plan mode settles the mapping decisions once; direct execution then applies the same pattern to every file quickly and consistently.",
          es: "Plan mode resuelve una sola vez las decisiones de mapeo; luego la ejecución directa aplica el mismo patrón a cada archivo, rápido y de forma consistente."
        }
      },
      {
        en: "Direct execution file by file, letting Claude adapt the migration to whatever each file seems to need.",
        es: "Ejecución directa archivo por archivo, dejando que Claude adapte la migración a lo que parezca necesitar cada archivo.",
        correct: false,
        why: {
          en: "Deciding the mapping separately in each file produces inconsistent migrations across the 48 files.",
          es: "Decidir el mapeo por separado en cada archivo produce migraciones inconsistentes entre los 48 archivos."
        }
      },
      {
        en: "Direct execution on a few files first, switching to plan mode only if inconsistencies start to show up.",
        es: "Ejecución directa primero en unos pocos archivos, y cambiar a plan mode solo si empiezan a aparecer inconsistencias.",
        correct: false,
        why: {
          en: "The differences in retries, timeouts, and errors are already known; waiting for complexity to emerge invites rework.",
          es: "Las diferencias en reintentos, timeouts y errores ya se conocen; esperar a que aparezca la complejidad invita al retrabajo."
        }
      },
      {
        en: "Stay in plan mode for the whole migration and write a separate detailed plan for each of the 48 files.",
        es: "Quedarse en plan mode toda la migración y escribir un plan detallado aparte para cada uno de los 48 archivos.",
        correct: false,
        why: {
          en: "Planning every file separately is slow and can still yield inconsistent decisions; plan once, then execute.",
          es: "Planificar cada archivo por separado es lento y aun así puede dar decisiones inconsistentes; se planifica una vez y luego se ejecuta."
        }
      }
    ],
    takeaway: {
      en: "Library migration: plan mode to design the pattern once, then direct execution to apply it.",
      es: "Migración de biblioteca: plan mode para diseñar el patrón una vez y después ejecución directa para aplicarlo."
    },
    ref: "3-claude-code-config/3-4-plan-mode-execution.html#hibrido"
  },
  {
    id: "3.4-07",
    domain: 3,
    lesson: "3.4",
    scenario: "codegen",
    objective: "Direct execution is appropriate for simple, well-scoped changes (e.g., adding a single validation check to one function)",
    concept: "direct-vs-plan-classification",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your team's backlog for the billing service has five tasks. Which of them are best handled with direct execution rather than plan mode?",
      es: "El backlog de tu equipo para el servicio de facturación tiene cinco tareas. ¿Cuáles conviene resolver con ejecución directa en lugar de plan mode?"
    },
    options: [
      {
        en: "Fix a null reference in parse_due_date(); the stack trace points to line 88 and the cause is known.",
        es: "Corregir una referencia nula en parse_due_date(); el stack trace apunta a la línea 88 y la causa se conoce.",
        correct: true,
        why: {
          en: "A single-function bug with a clear stack trace and a known cause is the clearest direct-execution case.",
          es: "Un bug en una sola función, con stack trace claro y causa conocida, es el caso más claro de ejecución directa."
        }
      },
      {
        en: "Change the retry timeout constant in config/http.yaml from 30 to 45 seconds.",
        es: "Cambiar la constante de timeout de reintentos en config/http.yaml de 30 a 45 segundos.",
        correct: true,
        why: {
          en: "A known value in a known location involves no design decision, so planning adds nothing.",
          es: "Un valor conocido en un lugar conocido no implica ninguna decisión de diseño, así que planificar no aporta nada."
        }
      },
      {
        en: "Migrate 45 files from the old logging library to a new one with different log levels.",
        es: "Migrar 45 archivos de la biblioteca de logging antigua a una nueva con niveles de log distintos.",
        correct: false,
        why: {
          en: "A multi-file library migration with mapping decisions calls for plan mode first, then execution.",
          es: "Una migración de biblioteca en muchos archivos con decisiones de mapeo pide plan mode primero y luego ejecución."
        }
      },
      {
        en: "Choose between webhooks and an event bus for notifying the new ledger service.",
        es: "Elegir entre webhooks y un bus de eventos para notificar al nuevo servicio de contabilidad.",
        correct: false,
        why: {
          en: "Choosing between integration approaches is an architectural decision that plan mode is designed for.",
          es: "Elegir entre enfoques de integración es una decisión de arquitectura, justo para lo que está pensado plan mode."
        }
      },
      {
        en: "Add an early-payment discount that could live in invoices, fees, or a new service.",
        es: "Agregar un descuento por pronto pago que podría ir en facturas, en tarifas o en un servicio nuevo.",
        correct: false,
        why: {
          en: "It sounds small, but several valid locations across modules make it ambiguous; plan mode fits.",
          es: "Suena pequeño, pero varias ubicaciones válidas en distintos módulos la hacen ambigua; encaja plan mode."
        }
      }
    ],
    takeaway: {
      en: "Mode follows ambiguity: clear scope goes to direct execution; open design choices or many files go to plan mode.",
      es: "El modo sigue a la ambigüedad: alcance claro, ejecución directa; decisiones de diseño abiertas o muchos archivos, plan mode."
    },
    ref: "3-claude-code-config/3-4-plan-mode-execution.html#marco"
  }
);

// ===== Lección 3.5 · Iterative Refinement Techniques =====
window.CCARF_BANK.push(
  {
    id: "3.5-01",
    domain: 3,
    lesson: "3.5",
    scenario: "codegen",
    objective: "Providing 2-3 concrete input/output examples to clarify transformation requirements when natural language descriptions produce inconsistent results",
    concept: "io-examples-first",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: "A developer describes a code transformation in prose. Claude Code interprets it differently each time, producing inconsistent results. The developer knows precisely what the finished code should look like and wants the quickest fix. What technique should the developer try first?",
      es: "Un desarrollador describe en prosa una transformación de código. Claude Code la interpreta de forma distinta cada vez y produce resultados inconsistentes. El desarrollador sabe con precisión cómo debe quedar el código terminado y quiere el arreglo más rápido. ¿Qué técnica debería probar primero?"
    },
    options: [
      {
        en: "Rewrite the prose description using more precise language and the correct technical terminology.",
        es: "Reescribir la descripción en prosa con un lenguaje más preciso y la terminología técnica correcta.",
        correct: false,
        why: {
          en: "More precise prose still depends on how the model interprets natural language. If interpretation is inconsistent, more prose does not fix the root cause.",
          es: "Una prosa más precisa sigue dependiendo de cómo interpreta el modelo el lenguaje natural. Si la interpretación es inconsistente, más prosa no resuelve la causa de fondo."
        }
      },
      {
        en: "Write a test suite first and iterate by sharing the test failures.",
        es: "Escribir primero una suite de tests e iterar compartiendo los fallos de los tests.",
        correct: false,
        why: {
          en: "Test-driven iteration is effective but heavier, and the scenario asks for the quickest fix. Concrete examples are the faster first step when the problem is inconsistent interpretation of a known transformation.",
          es: "La iteración guiada por tests es eficaz pero más pesada, y el escenario pide el arreglo más rápido. Los ejemplos concretos son el primer paso más rápido cuando el problema es la interpretación inconsistente de una transformación conocida."
        }
      },
      {
        en: "Provide 2-3 concrete input/output examples showing the exact before and after transformation.",
        es: "Proporcionar 2-3 ejemplos concretos de input/output que muestren exactamente la transformación antes y después.",
        correct: true,
        why: {
          en: "Concrete examples remove interpretation ambiguity; the model generalizes from examples more reliably than from descriptions. It is the documented first-line technique for inconsistent interpretation.",
          es: "Los ejemplos concretos eliminan la ambigüedad de interpretación; el modelo generaliza a partir de ejemplos de forma más fiable que a partir de descripciones. Es la técnica documentada de primera línea ante una interpretación inconsistente."
        }
      },
      {
        en: "Use the interview pattern so Claude asks clarifying questions before implementing.",
        es: "Usar el patrón de entrevista para que Claude haga preguntas aclaratorias antes de implementar.",
        correct: false,
        why: {
          en: "The interview pattern is best for unfamiliar domains where the developer might miss considerations. Here the developer knows exactly what the result should look like, so there is nothing for questions to surface.",
          es: "El patrón de entrevista es mejor para dominios desconocidos, donde el desarrollador podría pasar cosas por alto. Aquí sabe exactamente cómo debe quedar el resultado, así que las preguntas no tienen nada que sacar a la luz."
        }
      }
    ],
    takeaway: {
      en: "Known transformation + inconsistent interpretation: 2-3 concrete input/output examples first.",
      es: "Transformación conocida + interpretación inconsistente: primero 2-3 ejemplos concretos de input/output."
    },
    ref: "3-claude-code-config/3-5-iterative-refinement.html#practica"
  },
  {
    id: "3.5-02",
    domain: 3,
    lesson: "3.5",
    scenario: "codegen",
    objective: "Using the interview pattern to surface design considerations (e.g., cache invalidation strategies, failure modes) before implementing solutions in unfamiliar domains",
    concept: "interview-pattern",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "A developer on your team must add a caching layer to the booking API but has never built one. Their first prompt, 'Build me a caching layer for the API', produced code that served stale prices after updates and failed whenever the cache was unavailable. What should the developer do next?",
      es: "Un desarrollador de tu equipo tiene que agregar una capa de caché a la API de reservas, pero nunca ha construido una. Su primer prompt, 'Build me a caching layer for the API', produjo código que servía precios desactualizados después de los cambios y fallaba cada vez que la caché no estaba disponible. ¿Qué debería hacer el desarrollador a continuación?"
    },
    options: [
      {
        en: "Ask Claude to question them about requirements, edge cases, and constraints before implementing again.",
        es: "Pedirle a Claude que le haga preguntas sobre requisitos, edge cases y restricciones antes de volver a implementar.",
        correct: true,
        why: {
          en: "In an unfamiliar domain the interview pattern surfaces considerations such as invalidation strategy, TTL, and failure modes that the developer did not know to specify.",
          es: "En un dominio desconocido, el patrón de entrevista saca a la luz consideraciones como la estrategia de invalidación, el TTL y los modos de fallo, que el desarrollador no sabía que tenía que especificar."
        }
      },
      {
        en: "Give Claude two or three input/output examples of correctly cached responses and ask for a rewrite.",
        es: "Darle a Claude dos o tres ejemplos de input/output de respuestas bien cacheadas y pedir que lo reescriba.",
        correct: false,
        why: {
          en: "Examples work when the developer knows the exact target; here the missing pieces are design decisions the developer has not identified.",
          es: "Los ejemplos sirven cuando el desarrollador conoce el resultado exacto; aquí lo que falta son decisiones de diseño que el desarrollador no ha identificado."
        }
      },
      {
        en: "Write a much longer prompt listing every requirement the developer can think of, then regenerate.",
        es: "Escribir un prompt mucho más largo con todos los requisitos que se le ocurran al desarrollador y volver a generar.",
        correct: false,
        why: {
          en: "The developer's own list will miss the same considerations; the problem is unknown unknowns, not prompt length.",
          es: "La lista del propio desarrollador olvidará las mismas consideraciones; el problema es lo que no sabe que no sabe, no la longitud del prompt."
        }
      },
      {
        en: "Keep the current code and fix each bug in a separate message as users report problems.",
        es: "Mantener el código actual y corregir cada bug en un mensaje aparte a medida que los usuarios reporten problemas.",
        correct: false,
        why: {
          en: "Reacting to production bugs one by one leaves the underlying design gaps, such as invalidation and failure behavior, unexamined.",
          es: "Reaccionar a los bugs de producción uno por uno deja sin examinar los huecos de diseño de fondo, como la invalidación y el comportamiento ante fallos."
        }
      }
    ],
    takeaway: {
      en: "Unfamiliar domain: interview pattern, so Claude asks before it builds.",
      es: "Dominio desconocido: patrón de entrevista, para que Claude pregunte antes de construir."
    },
    ref: "3-claude-code-config/3-5-iterative-refinement.html#jerarquia"
  },
  {
    id: "3.5-03",
    domain: 3,
    lesson: "3.5",
    scenario: "codegen",
    objective: "Writing test suites covering expected behavior, edge cases, and performance requirements before implementation, then iterating by sharing test failures",
    concept: "test-driven-iteration",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "You need Claude Code to write a migration that converts legacy booking records to a new schema. The rules are complex, there are many edge cases (missing fields, null values, mixed date formats), and the job must process 50,000 records in under a minute. Which approach will most reliably converge on a correct implementation?",
      es: "Necesitas que Claude Code escriba una migración que convierta los registros de reservas antiguos a un esquema nuevo. Las reglas son complejas, hay muchos edge cases (campos que faltan, valores null, formatos de fecha mezclados) y el job debe procesar 50 000 registros en menos de un minuto. ¿Qué enfoque llegará de forma más fiable a una implementación correcta?"
    },
    options: [
      {
        en: "Write tests for behavior, edge cases, and the time limit first, then share each failure with Claude.",
        es: "Escribir primero tests de comportamiento, edge cases y límite de tiempo, y después compartir cada fallo con Claude.",
        correct: true,
        why: {
          en: "Test-driven iteration fits complex transformations: the suite defines success up front, and each 'expected X, got Y' failure is unambiguous feedback.",
          es: "La iteración guiada por tests encaja con transformaciones complejas: la suite define el éxito de antemano y cada fallo 'expected X, got Y' es un feedback sin ambigüedad."
        }
      },
      {
        en: "Provide two input/output examples of migrated records and let Claude generalize the remaining rules.",
        es: "Dar dos ejemplos de input/output de registros migrados y dejar que Claude generalice el resto de las reglas.",
        correct: false,
        why: {
          en: "Two examples clarify a pattern but cannot pin down many edge cases plus a performance requirement.",
          es: "Dos ejemplos aclaran un patrón, pero no pueden fijar muchos edge cases más un requisito de rendimiento."
        }
      },
      {
        en: "Use the interview pattern so Claude asks about the new schema before it writes the migration.",
        es: "Usar el patrón de entrevista para que Claude pregunte por el esquema nuevo antes de escribir la migración.",
        correct: false,
        why: {
          en: "The rules are already known; the challenge is verifying many edge cases, not discovering unknown considerations.",
          es: "Las reglas ya se conocen; el reto es verificar muchos edge cases, no descubrir consideraciones desconocidas."
        }
      },
      {
        en: "Describe every rule in a detailed prose specification and check the output by hand after each run.",
        es: "Describir cada regla en una especificación detallada en prosa y revisar la salida a mano después de cada ejecución.",
        correct: false,
        why: {
          en: "Prose is open to interpretation, and manual review is slow and inconsistent; tests give precise, repeatable feedback.",
          es: "La prosa admite interpretaciones y la revisión manual es lenta e inconsistente; los tests dan un feedback preciso y repetible."
        }
      }
    ],
    takeaway: {
      en: "Complex transformation with many edge cases: tests first, then iterate on the failures.",
      es: "Transformación compleja con muchos edge cases: tests primero y después iterar sobre los fallos."
    },
    ref: "3-claude-code-config/3-5-iterative-refinement.html#jerarquia"
  },
  {
    id: "3.5-04",
    domain: 3,
    lesson: "3.5",
    scenario: "codegen",
    objective: "Providing specific test cases with example input and expected output to fix edge case handling (e.g., null values in migration scripts)",
    concept: "edge-case-test-case",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Claude Code's migration script now handles standard records correctly, but it converts null phone numbers into empty strings, and downstream systems treat an empty string as a real value. Two rounds of prose feedback ('handle nulls properly') have not fixed it. What should your next message contain?",
      es: "El script de migración de Claude Code ya maneja bien los registros estándar, pero convierte los teléfonos null en cadenas vacías, y los sistemas downstream tratan una cadena vacía como un valor real. Dos rondas de feedback en prosa ('handle nulls properly') no lo han arreglado. ¿Qué debería contener tu siguiente mensaje?"
    },
    options: [
      {
        en: "A test case: an input record with phone set to null and the expected output that keeps it null.",
        es: "Un caso de test: un registro de entrada con phone en null y la salida esperada que lo mantiene en null.",
        correct: true,
        why: {
          en: "A concrete input with its expected output removes any ambiguity about how the edge case must behave.",
          es: "Una entrada concreta con su salida esperada elimina cualquier ambigüedad sobre cómo debe comportarse el edge case."
        }
      },
      {
        en: "A more emphatic prose instruction explaining why null handling matters to the downstream systems.",
        es: "Una instrucción en prosa más enfática que explique por qué el manejo de null importa para los sistemas downstream.",
        correct: false,
        why: {
          en: "More prose still depends on interpretation, which has already failed twice.",
          es: "Más prosa sigue dependiendo de la interpretación, que ya falló dos veces."
        }
      },
      {
        en: "A request that Claude interview you about every edge case the migration might encounter.",
        es: "Una petición para que Claude te entreviste sobre cada edge case que pueda encontrar la migración.",
        correct: false,
        why: {
          en: "The expected behavior is already known; the interview pattern is for surfacing considerations you have not anticipated.",
          es: "El comportamiento esperado ya se conoce; el patrón de entrevista es para sacar a la luz consideraciones que no anticipaste."
        }
      },
      {
        en: "A request to regenerate the whole script from scratch with null handling as the top priority.",
        es: "Una petición para regenerar todo el script desde cero con el manejo de null como prioridad máxima.",
        correct: false,
        why: {
          en: "Starting over discards the working standard-case logic and still gives no precise definition of the expected output.",
          es: "Empezar de cero descarta la lógica que ya funciona para el caso estándar y sigue sin dar una definición precisa de la salida esperada."
        }
      }
    ],
    takeaway: {
      en: "An edge case keeps failing: give a specific test case with example input and expected output.",
      es: "Un edge case sigue fallando: da un caso de test concreto con entrada de ejemplo y salida esperada."
    },
    ref: "3-claude-code-config/3-5-iterative-refinement.html#jerarquia"
  },
  {
    id: "3.5-05",
    domain: 3,
    lesson: "3.5",
    scenario: "codegen",
    objective: "Addressing multiple interacting issues in a single detailed message when fixes interact, versus sequential iteration for independent issues",
    concept: "batch-interacting-fixes",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Reviewing Claude Code's changes to the booking API, you find three problems: error responses lack an error code, structured logs don't record that code, and the client SDK types don't include the field. All three must use the same error structure. How should you give this feedback?",
      es: "Al revisar los cambios de Claude Code en la API de reservas encuentras tres problemas: las respuestas de error no tienen código de error, los logs estructurados no registran ese código y los tipos del SDK cliente no incluyen el campo. Los tres deben usar la misma estructura de error. ¿Cómo deberías dar este feedback?"
    },
    options: [
      {
        en: "Describe all three changes in one detailed message and state that they share one error structure.",
        es: "Describir los tres cambios en un solo mensaje detallado e indicar que comparten una misma estructura de error.",
        correct: true,
        why: {
          en: "When fixes interact, Claude needs to see all the constraints at once to choose one consistent error shape for responses, logs, and types.",
          es: "Cuando los arreglos interactúan, Claude necesita ver todas las restricciones a la vez para elegir una sola forma de error coherente en respuestas, logs y tipos."
        }
      },
      {
        en: "Send one message per problem and wait for each fix before you describe the next one.",
        es: "Enviar un mensaje por problema y esperar cada arreglo antes de describir el siguiente.",
        correct: false,
        why: {
          en: "Fixed in isolation, each change can pick its own field name or type, so the responses, logs, and SDK drift apart.",
          es: "Arreglado por separado, cada cambio puede elegir su propio nombre o tipo de campo, y las respuestas, los logs y el SDK terminan sin coincidir."
        }
      },
      {
        en: "Fix only the error responses now and let Claude infer the logging and SDK changes on its own later.",
        es: "Arreglar ahora solo las respuestas de error y dejar que Claude deduzca por su cuenta los cambios de logging y del SDK más tarde.",
        correct: false,
        why: {
          en: "Leaving the related changes implicit invites mismatches; interacting fixes should be specified together.",
          es: "Dejar implícitos los cambios relacionados invita a que no coincidan; los arreglos que interactúan se especifican juntos."
        }
      },
      {
        en: "Ask Claude to interview you about the error structure before it touches any of the three areas.",
        es: "Pedirle a Claude que te entreviste sobre la estructura de error antes de tocar cualquiera de las tres áreas.",
        correct: false,
        why: {
          en: "Nothing here is unknown: you already know the three changes and that they must share one structure.",
          es: "Aquí no hay nada desconocido: ya sabes cuáles son los tres cambios y que deben compartir una estructura."
        }
      }
    ],
    takeaway: {
      en: "Interacting fixes: one detailed message; independent fixes: one at a time.",
      es: "Arreglos que interactúan: un solo mensaje detallado; arreglos independientes: de uno en uno."
    },
    ref: "3-claude-code-config/3-5-iterative-refinement.html#feedback"
  },
  {
    id: "3.5-06",
    domain: 3,
    lesson: "3.5",
    scenario: "codegen",
    objective: "When to provide all issues in a single message (interacting problems) versus fixing them sequentially (independent problems)",
    concept: "sequential-independent-fixes",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "After a refactor you notice two unrelated problems: helper functions in the reports module use snake_case instead of the team's camelCase, and the utils module is indented with 4 spaces instead of 2. Neither fix affects the other. How should you give this feedback to Claude Code?",
      es: "Después de una refactorización notas dos problemas sin relación: las funciones auxiliares del módulo reports usan snake_case en lugar del camelCase del equipo, y el módulo utils está indentado con 4 espacios en lugar de 2. Ningún arreglo afecta al otro. ¿Cómo deberías darle este feedback a Claude Code?"
    },
    options: [
      {
        en: "Sequentially: ask for the naming fix, check the result, then ask for the indentation fix.",
        es: "De forma secuencial: pedir el arreglo de nombres, revisar el resultado y luego pedir el de la indentación.",
        correct: true,
        why: {
          en: "Independent issues are best fixed one at a time, so each piece of feedback clearly maps to one part of the code.",
          es: "Los problemas independientes se arreglan mejor de uno en uno, para que cada feedback corresponda claramente a una parte del código."
        }
      },
      {
        en: "Combine both into one detailed message so that Claude can see every constraint at the same time.",
        es: "Juntar los dos en un solo mensaje detallado para que Claude vea todas las restricciones al mismo tiempo.",
        correct: false,
        why: {
          en: "Batching is for fixes that interact; mixing unrelated feedback can blur which instruction applies to which code.",
          es: "Agrupar es para arreglos que interactúan; mezclar feedback sin relación puede confundir qué instrucción va con qué código."
        }
      },
      {
        en: "Provide two or three input/output examples of correctly formatted code before mentioning either issue.",
        es: "Dar dos o tres ejemplos de input/output de código bien formateado antes de mencionar cualquiera de los problemas.",
        correct: false,
        why: {
          en: "Both fixes are simple and unambiguous; examples are for transformations that prose leaves open to interpretation.",
          es: "Los dos arreglos son simples y sin ambigüedad; los ejemplos son para transformaciones que la prosa deja abiertas a interpretación."
        }
      },
      {
        en: "Start a new session and repeat the whole refactor request with both conventions spelled out.",
        es: "Empezar una sesión nueva y repetir toda la petición de refactorización con las dos convenciones explicadas.",
        correct: false,
        why: {
          en: "Redoing the refactor discards correct work just to fix two small, well-understood issues.",
          es: "Rehacer la refactorización descarta trabajo correcto solo para arreglar dos problemas pequeños y bien entendidos."
        }
      }
    ],
    takeaway: {
      en: "Independent issues: fix them sequentially so each piece of feedback maps to one change.",
      es: "Problemas independientes: arréglalos de forma secuencial para que cada feedback corresponda a un cambio."
    },
    ref: "3-claude-code-config/3-5-iterative-refinement.html#feedback"
  },
  {
    id: "3.5-07",
    domain: 3,
    lesson: "3.5",
    scenario: "codegen",
    objective: "The interview pattern: having Claude ask questions to surface considerations the developer may not have anticipated before implementing",
    concept: "technique-selection",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "Your team is writing an internal guide on refining Claude Code output. Which pairings of situation and first technique are correct?",
      es: "Tu equipo está escribiendo una guía interna para refinar la salida de Claude Code. ¿Qué pares de situación y primera técnica son correctos?"
    },
    options: [
      {
        en: "A known transformation that Claude applies differently on each run: provide 2-3 concrete input/output examples.",
        es: "Una transformación conocida que Claude aplica distinto en cada ejecución: dar 2-3 ejemplos concretos de input/output.",
        correct: true,
        why: {
          en: "Examples remove interpretation from a transformation the developer can already show exactly.",
          es: "Los ejemplos quitan la interpretación de una transformación que el desarrollador ya puede mostrar con exactitud."
        }
      },
      {
        en: "An offline sync feature in a domain the developer has never worked in: have Claude ask questions before implementing.",
        es: "Una función de sincronización offline en un dominio en el que el desarrollador nunca trabajó: que Claude pregunte antes de implementar.",
        correct: true,
        why: {
          en: "The interview pattern surfaces considerations, such as conflict handling and failure modes, that the developer would otherwise miss.",
          es: "El patrón de entrevista saca a la luz consideraciones, como el manejo de conflictos y los modos de fallo, que el desarrollador pasaría por alto."
        }
      },
      {
        en: "Two unrelated issues, naming and indentation: put both in one message so Claude sees all constraints together.",
        es: "Dos problemas sin relación, nombres e indentación: ponerlos en un solo mensaje para que Claude vea todas las restricciones juntas.",
        correct: false,
        why: {
          en: "Independent issues are better fixed sequentially; batching is for fixes that interact.",
          es: "Los problemas independientes se arreglan mejor de forma secuencial; agrupar es para arreglos que interactúan."
        }
      },
      {
        en: "A developer who knows the exact output format but sees it misread: use the interview pattern to find hidden needs.",
        es: "Un desarrollador que conoce el formato de salida exacto pero ve que se malinterpreta: usar el patrón de entrevista para hallar necesidades ocultas.",
        correct: false,
        why: {
          en: "When the target is known there is nothing to surface; concrete examples fix the misreading directly.",
          es: "Si el resultado ya se conoce no hay nada que sacar a la luz; los ejemplos concretos corrigen la mala interpretación directamente."
        }
      },
      {
        en: "Error format, logs, and SDK types that must share one structure: send each fix in its own message to isolate changes.",
        es: "Formato de error, logs y tipos del SDK que deben compartir una estructura: enviar cada arreglo en su propio mensaje para aislar los cambios.",
        correct: false,
        why: {
          en: "Interacting fixes need to be seen together; separate messages let each change pick a different structure.",
          es: "Los arreglos que interactúan deben verse juntos; en mensajes separados cada cambio puede elegir una estructura distinta."
        }
      }
    ],
    takeaway: {
      en: "Match the technique to the problem: examples for inconsistency, interview for unknown domains, one message only for interacting fixes.",
      es: "Elige la técnica según el problema: ejemplos ante la inconsistencia, entrevista en dominios desconocidos y un solo mensaje solo para arreglos que interactúan."
    },
    ref: "3-claude-code-config/3-5-iterative-refinement.html#examen"
  }
);

// ===== Lección 3.6 · CI/CD Integration =====
window.CCARF_BANK.push(
  {
    id: "3.6-01",
    domain: 3,
    lesson: "3.6",
    scenario: "ci",
    objective: "Running Claude Code in CI with the -p flag to prevent interactive input hangs",
    concept: "print-flag-ci",
    source: "exam-guide",
    type: "single",
    select: 1,
    stem: {
      en: `Your pipeline script runs claude "Analyze this pull request for security issues" but the job hangs indefinitely. Logs indicate Claude Code is waiting for interactive input. What's the correct approach to run Claude Code in an automated pipeline?`,
      es: `El script de tu pipeline ejecuta claude "Analyze this pull request for security issues", pero el job se cuelga indefinidamente. Los logs indican que Claude Code está esperando entrada interactiva. ¿Cuál es el enfoque correcto para ejecutar Claude Code en un pipeline automatizado?`
    },
    options: [
      {
        en: `Add the -p flag: claude -p "Analyze this pull request for security issues"`,
        es: `Agregar el flag -p: claude -p "Analyze this pull request for security issues"`,
        correct: true,
        why: {
          en: "The -p (or --print) flag is the documented way to run Claude Code in non-interactive mode. It processes the prompt, outputs the result to stdout, and exits without waiting for user input—exactly what CI/CD pipelines require.",
          es: "El flag -p (o --print) es la forma documentada de ejecutar Claude Code en modo no interactivo. Procesa el prompt, escribe el resultado en stdout y termina sin esperar entrada del usuario, que es justo lo que necesitan los pipelines de CI/CD."
        }
      },
      {
        en: "Set the environment variable CLAUDE_HEADLESS=true before running the command",
        es: "Definir la variable de entorno CLAUDE_HEADLESS=true antes de ejecutar el comando",
        correct: false,
        why: {
          en: "This references a non-existent feature: there is no CLAUDE_HEADLESS environment variable.",
          es: "Hace referencia a algo que no existe: no hay ninguna variable de entorno CLAUDE_HEADLESS."
        }
      },
      {
        en: `Redirect stdin from /dev/null: claude "Analyze this pull request for security issues" < /dev/null`,
        es: `Redirigir stdin desde /dev/null: claude "Analyze this pull request for security issues" < /dev/null`,
        correct: false,
        why: {
          en: "This is a Unix workaround that doesn't properly address Claude Code's command syntax.",
          es: "Es un truco de Unix que no resuelve correctamente la sintaxis de comandos de Claude Code."
        }
      },
      {
        en: `Add the --batch flag: claude --batch "Analyze this pull request for security issues"`,
        es: `Agregar el flag --batch: claude --batch "Analyze this pull request for security issues"`,
        correct: false,
        why: {
          en: "This references a non-existent feature: Claude Code has no --batch flag.",
          es: "Hace referencia a algo que no existe: Claude Code no tiene un flag --batch."
        }
      }
    ],
    takeaway: {
      en: "CI job hangs waiting for input: run claude -p (--print).",
      es: "Job de CI colgado esperando entrada: ejecuta claude -p (--print)."
    },
    ref: "3-claude-code-config/3-6-cicd-integration.html#flag-p"
  },
  {
    id: "3.6-02",
    domain: 3,
    lesson: "3.6",
    scenario: "ci",
    objective: "The -p (or --print) flag for running Claude Code in non-interactive mode in automated pipelines",
    concept: "print-flag-ci",
    source: "course",
    type: "single",
    select: 1,
    stem: {
      en: `A CI pipeline script runs 'claude "Analyse this PR"' but the job hangs indefinitely. Logs show Claude Code is waiting for interactive input. What is the correct fix?`,
      es: `Un script de un pipeline de CI ejecuta 'claude "Analyse this PR"', pero el job se cuelga indefinidamente. Los logs muestran que Claude Code está esperando entrada interactiva. ¿Cuál es la solución correcta?`
    },
    options: [
      {
        en: `Add the -p flag: claude -p "Analyse this PR"`,
        es: `Agregar el flag -p: claude -p "Analyse this PR"`,
        correct: true,
        why: {
          en: "The -p (--print) flag is the documented way to run Claude Code non-interactively. It processes the prompt, sends the result to stdout, and exits without waiting for user input.",
          es: "El flag -p (--print) es la manera documentada de ejecutar Claude Code en modo no interactivo. Procesa el prompt, envía el resultado a stdout y termina sin esperar entrada del usuario."
        }
      },
      {
        en: `Add the --batch flag: claude --batch "Analyse this PR"`,
        es: `Agregar el flag --batch: claude --batch "Analyse this PR"`,
        correct: false,
        why: {
          en: "--batch is not a real Claude Code CLI flag; this option references a feature that does not exist.",
          es: "--batch no es un flag real de la CLI de Claude Code; esta opción hace referencia a una función que no existe."
        }
      },
      {
        en: `Redirect stdin from /dev/null: claude "Analyse this PR" < /dev/null`,
        es: `Redirigir stdin desde /dev/null: claude "Analyse this PR" < /dev/null`,
        correct: false,
        why: {
          en: "Unix stdin redirection does not properly handle Claude Code's interactive mode; the -p flag is the correct, documented approach.",
          es: "La redirección de stdin de Unix no resuelve correctamente el modo interactivo de Claude Code; el flag -p es el enfoque correcto y documentado."
        }
      },
      {
        en: "Set the environment variable CLAUDE_HEADLESS=true before running the command.",
        es: "Definir la variable de entorno CLAUDE_HEADLESS=true antes de ejecutar el comando.",
        correct: false,
        why: {
          en: "CLAUDE_HEADLESS is not a real Claude Code environment variable; this option references a feature that does not exist.",
          es: "CLAUDE_HEADLESS no es una variable de entorno real de Claude Code; esta opción hace referencia a una función que no existe."
        }
      }
    ],
    takeaway: {
      en: "Two invented options (--batch, CLAUDE_HEADLESS) and one real but insufficient trick (stdin redirect): only -p is correct.",
      es: "Dos opciones inventadas (--batch, CLAUDE_HEADLESS) y un truco real pero insuficiente (redirigir stdin): solo -p es correcto."
    },
    ref: "3-claude-code-config/3-6-cicd-integration.html#practica"
  },
  {
    id: "3.6-03",
    domain: 3,
    lesson: "3.6",
    scenario: "ci",
    objective: "Using --output-format json with --json-schema to produce machine-parseable structured findings for automated posting as inline PR comments",
    concept: "json-schema-ci-output",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your CI job runs claude -p to review each pull request, and a script parses the free-text output with regular expressions to post inline comments. The script breaks whenever Claude words a finding differently. You need every finding to arrive with file, line, severity, and message fields the script can rely on. What should you change?",
      es: "Tu job de CI ejecuta claude -p para revisar cada pull request, y un script analiza la salida en texto libre con expresiones regulares para publicar comentarios en línea. El script se rompe cada vez que Claude redacta un hallazgo de otra forma. Necesitas que cada hallazgo llegue con los campos file, line, severity y message, en los que el script pueda confiar. ¿Qué deberías cambiar?"
    },
    options: [
      {
        en: "Add --output-format json plus a --json-schema that defines findings with file, line, severity, and message.",
        es: "Agregar --output-format json y un --json-schema que defina los hallazgos con file, line, severity y message.",
        correct: true,
        why: {
          en: "Together these flags enforce machine-parseable output that matches your schema, so the script can post each finding at the exact file and line.",
          es: "Juntos, estos flags imponen una salida procesable por máquina que cumple tu esquema, así que el script puede publicar cada hallazgo en el archivo y la línea exactos."
        }
      },
      {
        en: "Add --output-format json alone, so that the review text comes wrapped in a JSON object the script can parse.",
        es: "Agregar solo --output-format json, para que el texto de la revisión llegue dentro de un objeto JSON que el script pueda procesar.",
        correct: false,
        why: {
          en: "The JSON envelope makes the run parseable, but without a schema the findings inside still have no guaranteed structure.",
          es: "El sobre JSON hace procesable la ejecución, pero sin un esquema los hallazgos que contiene siguen sin una estructura garantizada."
        }
      },
      {
        en: "Append 'respond only in JSON with file, line, severity, and message' to the end of the review prompt.",
        es: "Agregar al final del prompt de revisión 'respond only in JSON with file, line, severity, and message'.",
        correct: false,
        why: {
          en: "A prompt instruction is not enforcement; the output can still drift from the format the script expects.",
          es: "Una instrucción en el prompt no obliga a nada; la salida puede seguir desviándose del formato que espera el script."
        }
      },
      {
        en: "Pipe the text output into a second claude -p call that converts the findings into JSON for the script.",
        es: "Pasar la salida de texto a una segunda llamada claude -p que convierta los hallazgos en JSON para el script.",
        correct: false,
        why: {
          en: "This adds a step and a second unvalidated output instead of enforcing the structure in the review run itself.",
          es: "Agrega un paso y una segunda salida sin validar, en lugar de imponer la estructura en la propia ejecución de revisión."
        }
      }
    ],
    takeaway: {
      en: "Machine-parseable CI findings: --output-format json + --json-schema.",
      es: "Hallazgos de CI procesables por máquina: --output-format json + --json-schema."
    },
    ref: "3-claude-code-config/3-6-cicd-integration.html#salida-json"
  },
  {
    id: "3.6-04",
    domain: 3,
    lesson: "3.6",
    scenario: "ci",
    objective: "Session context isolation: why the same Claude session that generated code is less effective at reviewing its own changes compared to an independent review instance",
    concept: "independent-review-session",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your pipeline asks Claude Code to generate a feature, then continues the same session (--continue) with a review prompt. The review approves almost everything, and human reviewers later find issues it should have caught. What is the most effective change?",
      es: "Tu pipeline le pide a Claude Code que genere una funcionalidad y después continúa la misma sesión (--continue) con un prompt de revisión. La revisión aprueba casi todo, y luego los revisores humanos encuentran problemas que debería haber detectado. ¿Cuál es el cambio más efectivo?"
    },
    options: [
      {
        en: "Run the review as a separate claude -p call that neither continues nor resumes the generation session.",
        es: "Ejecutar la revisión como una llamada claude -p separada que no continúe ni retome la sesión de generación.",
        correct: true,
        why: {
          en: "An independent instance judges only the code, without the reasoning context that makes the generating session less likely to question its own decisions.",
          es: "Una instancia independiente juzga solo el código, sin el contexto de razonamiento que hace que la sesión que generó sea menos propensa a cuestionar sus propias decisiones."
        }
      },
      {
        en: "Keep the same session but tell Claude in the review prompt to be highly critical of its own code.",
        es: "Mantener la misma sesión, pero decirle a Claude en el prompt de revisión que sea muy crítico con su propio código.",
        correct: false,
        why: {
          en: "The generation reasoning stays in context, so the bias toward its earlier choices remains despite the instruction.",
          es: "El razonamiento de la generación sigue en el contexto, así que el sesgo a favor de sus decisiones anteriores se mantiene pese a la instrucción."
        }
      },
      {
        en: "Resume the generation session with --resume so the reviewer can see why each design choice was made.",
        es: "Retomar la sesión de generación con --resume para que el revisor vea por qué se tomó cada decisión de diseño.",
        correct: false,
        why: {
          en: "Handing the reviewer the generator's justifications is exactly what makes self-review less effective.",
          es: "Darle al revisor las justificaciones de quien generó el código es justo lo que hace menos eficaz la autorrevisión."
        }
      },
      {
        en: "Run the review twice in that same session and post only the findings that show up in both runs.",
        es: "Ejecutar la revisión dos veces en esa misma sesión y publicar solo los hallazgos que aparezcan en las dos.",
        correct: false,
        why: {
          en: "Both runs share the same biased context, and requiring agreement suppresses real findings instead of adding new ones.",
          es: "Las dos ejecuciones comparten el mismo contexto sesgado, y exigir coincidencia suprime hallazgos reales en lugar de sumar nuevos."
        }
      }
    ],
    takeaway: {
      en: "Review with an independent instance, never in the session that wrote the code.",
      es: "Revisa con una instancia independiente, nunca en la sesión que escribió el código."
    },
    ref: "3-claude-code-config/3-6-cicd-integration.html#aislamiento"
  },
  {
    id: "3.6-05",
    domain: 3,
    lesson: "3.6",
    scenario: "ci",
    objective: "Including prior review findings in context when re-running reviews after new commits, instructing Claude to report only new or still-unaddressed issues to avoid duplicate comments",
    concept: "incremental-review-context",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Your automated PR review runs on every push. After each new commit it posts a fresh set of comments that repeats issues it already flagged in earlier runs, and developers have started ignoring the bot. What is the most effective fix?",
      es: "Tu revisión automática de PR se ejecuta en cada push. Después de cada commit nuevo publica un conjunto nuevo de comentarios que repite problemas que ya señaló en ejecuciones anteriores, y los desarrolladores empezaron a ignorar al bot. ¿Cuál es la solución más efectiva?"
    },
    options: [
      {
        en: "Pass the previous run's findings in the prompt and ask Claude to report only new or still-unaddressed issues.",
        es: "Pasar en el prompt los hallazgos de la ejecución anterior y pedirle a Claude que informe solo problemas nuevos o todavía sin atender.",
        correct: true,
        why: {
          en: "With prior findings in context, Claude can tell new problems from ones already reported, so the pipeline stops posting duplicate comments.",
          es: "Con los hallazgos previos en el contexto, Claude distingue los problemas nuevos de los ya informados, y el pipeline deja de publicar comentarios duplicados."
        }
      },
      {
        en: "Review only the diff of the latest commit, so that issues from earlier commits are never analyzed again.",
        es: "Revisar solo el diff del último commit, para que los problemas de commits anteriores no se vuelvan a analizar.",
        correct: false,
        why: {
          en: "A diff-only review hides earlier issues that are still unaddressed and loses the context of the rest of the PR.",
          es: "Revisar solo el diff oculta problemas anteriores que siguen sin atender y pierde el contexto del resto del PR."
        }
      },
      {
        en: "Resume the first review's session with --resume so that Claude remembers what it already reported.",
        es: "Retomar la sesión de la primera revisión con --resume para que Claude recuerde lo que ya informó.",
        correct: false,
        why: {
          en: "A resumed session carries stale tool results about code that has since changed; pass the findings to a fresh run instead.",
          es: "Una sesión retomada arrastra resultados de tools obsoletos sobre código que ya cambió; mejor pasar los hallazgos a una ejecución nueva."
        }
      },
      {
        en: "Deduplicate in a post-processing script that drops any comment whose text matches an earlier one.",
        es: "Deduplicar en un script posterior que descarte cualquier comentario cuyo texto coincida con uno anterior.",
        correct: false,
        why: {
          en: "Claude words findings differently on each run, so exact text matching misses most duplicates.",
          es: "Claude redacta los hallazgos de forma distinta en cada ejecución, así que comparar el texto exacto no detecta la mayoría de los duplicados."
        }
      }
    ],
    takeaway: {
      en: "Re-runs after new commits: pass prior findings and ask only for new or still-unaddressed issues.",
      es: "Nuevas ejecuciones tras commits nuevos: pasa los hallazgos previos y pide solo problemas nuevos o sin atender."
    },
    ref: "3-claude-code-config/3-6-cicd-integration.html#incremental"
  },
  {
    id: "3.6-06",
    domain: 3,
    lesson: "3.6",
    scenario: "ci",
    objective: "Documenting testing standards, valuable test criteria, and available fixtures in CLAUDE.md to improve test generation quality and reduce low-value test output",
    concept: "ci-test-generation-quality",
    source: "original",
    type: "multi",
    select: 2,
    stem: {
      en: "A nightly CI job uses Claude Code to generate unit tests. Reviewers complain that the tests are generic boilerplate that ignores the team's factories and fixtures, and that many duplicate scenarios the suite already covers. Which changes most directly improve the generated tests?",
      es: "Un job nocturno de CI usa Claude Code para generar tests unitarios. Los revisores se quejan de que los tests son boilerplate genérico que ignora las factories y fixtures del equipo, y de que muchos duplican escenarios que la suite ya cubre. ¿Qué cambios mejoran más directamente los tests generados?"
    },
    options: [
      {
        en: "Document the testing standards, what makes a test valuable, and the available fixtures in the project CLAUDE.md.",
        es: "Documentar en el CLAUDE.md del proyecto los estándares de testing, qué hace valioso a un test y las fixtures disponibles.",
        correct: true,
        why: {
          en: "CI-invoked Claude Code reads the project CLAUDE.md, so documented standards and fixtures steer it toward the team's patterns instead of boilerplate.",
          es: "Claude Code invocado desde CI lee el CLAUDE.md del proyecto, así que los estándares y fixtures documentados lo llevan a los patrones del equipo en lugar del boilerplate."
        }
      },
      {
        en: "Include the existing test files in the context so Claude targets coverage gaps instead of repeating scenarios.",
        es: "Incluir los archivos de test existentes en el contexto para que Claude apunte a los huecos de cobertura en vez de repetir escenarios.",
        correct: true,
        why: {
          en: "Seeing what the suite already covers lets Claude avoid suggesting duplicate scenarios.",
          es: "Ver lo que la suite ya cubre permite a Claude no sugerir escenarios duplicados."
        }
      },
      {
        en: "Raise --max-turns so that Claude has more iterations to refine each generated test file.",
        es: "Subir --max-turns para que Claude tenga más iteraciones para pulir cada archivo de test generado.",
        correct: false,
        why: {
          en: "More turns do not give Claude the missing knowledge of standards, fixtures, or existing coverage.",
          es: "Más turnos no le dan a Claude el conocimiento que le falta sobre estándares, fixtures o cobertura existente."
        }
      },
      {
        en: "Write the testing standards in ~/.claude/CLAUDE.md on the machine of the developer who set up the job.",
        es: "Escribir los estándares de testing en el ~/.claude/CLAUDE.md de la máquina del desarrollador que configuró el job.",
        correct: false,
        why: {
          en: "User-level files are not in the repository, so the CI runner never sees them.",
          es: "Los archivos de nivel usuario no están en el repositorio, así que el runner de CI nunca los ve."
        }
      },
      {
        en: "Generate the tests in the same session that wrote the feature code, so Claude knows what it built.",
        es: "Generar los tests en la misma sesión que escribió el código de la funcionalidad, para que Claude sepa qué construyó.",
        correct: false,
        why: {
          en: "Session history does not supply team standards or existing coverage, and it adds self-confirmation bias.",
          es: "El historial de la sesión no aporta los estándares del equipo ni la cobertura existente, y agrega un sesgo de autoconfirmación."
        }
      }
    ],
    takeaway: {
      en: "Better CI test generation: standards and fixtures in CLAUDE.md, existing tests in context.",
      es: "Mejor generación de tests en CI: estándares y fixtures en CLAUDE.md, tests existentes en el contexto."
    },
    ref: "3-claude-code-config/3-6-cicd-integration.html#claude-md"
  },
  {
    id: "3.6-07",
    domain: 3,
    lesson: "3.6",
    scenario: "ci",
    objective: "CLAUDE.md as the mechanism for providing project context (testing standards, fixture conventions, review criteria) to CI-invoked Claude Code",
    concept: "claude-md-ci-context",
    source: "original",
    type: "single",
    select: 1,
    stem: {
      en: "Five pipeline scripts each paste the same 200-line block of review criteria (severity definitions, security checks) into their claude -p prompt strings. The copies have drifted, so the same PR gets different severities depending on which job runs. What is the most maintainable way to give every CI run the same project review criteria?",
      es: "Cinco scripts del pipeline pegan cada uno el mismo bloque de 200 líneas de criterios de revisión (definiciones de severidad, revisiones de seguridad) en sus prompts de claude -p. Las copias se han desincronizado, así que el mismo PR recibe severidades distintas según el job que se ejecute. ¿Cuál es la forma más mantenible de darle a cada ejecución de CI los mismos criterios de revisión del proyecto?"
    },
    options: [
      {
        en: "Move the review criteria into the project CLAUDE.md, which claude -p reads in CI as in interactive use.",
        es: "Mover los criterios de revisión al CLAUDE.md del proyecto, que claude -p lee en CI igual que en uso interactivo.",
        correct: true,
        why: {
          en: "CLAUDE.md is the mechanism for giving CI-invoked Claude Code project context; one committed file replaces five drifting copies.",
          es: "CLAUDE.md es el mecanismo para dar contexto del proyecto a Claude Code invocado desde CI; un solo archivo confirmado reemplaza cinco copias desincronizadas."
        }
      },
      {
        en: "Store the criteria in a CLAUDE_REVIEW_CONTEXT environment variable that every pipeline job exports.",
        es: "Guardar los criterios en una variable de entorno CLAUDE_REVIEW_CONTEXT que exporte cada job del pipeline.",
        correct: false,
        why: {
          en: "Claude Code has no such variable, and it would move the criteria out of version-controlled project files.",
          es: "Claude Code no tiene esa variable, y además sacaría los criterios de los archivos del proyecto bajo control de versiones."
        }
      },
      {
        en: "Put the criteria in ~/.claude/CLAUDE.md inside the CI runner image that all five jobs use.",
        es: "Poner los criterios en ~/.claude/CLAUDE.md dentro de la imagen del runner de CI que usan los cinco jobs.",
        correct: false,
        why: {
          en: "The criteria would live outside the repository, so changes are not reviewed or versioned with the code they govern.",
          es: "Los criterios vivirían fuera del repositorio, así que sus cambios no se revisan ni se versionan junto al código que gobiernan."
        }
      },
      {
        en: "Encode the criteria as description fields inside the --json-schema that each review job passes in.",
        es: "Codificar los criterios como campos description dentro del --json-schema que pasa cada job de revisión.",
        correct: false,
        why: {
          en: "--json-schema defines the output structure, not review policy, and five separate schemas would still drift.",
          es: "--json-schema define la estructura de la salida, no la política de revisión, y cinco esquemas separados seguirían desincronizándose."
        }
      }
    ],
    takeaway: {
      en: "Project context for CI runs (standards, fixtures, review criteria) belongs in CLAUDE.md.",
      es: "El contexto del proyecto para las ejecuciones de CI (estándares, fixtures, criterios de revisión) va en CLAUDE.md."
    },
    ref: "3-claude-code-config/3-6-cicd-integration.html#claude-md"
  }
);

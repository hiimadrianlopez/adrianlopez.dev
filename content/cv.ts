// Contenido del CV en español e inglés.
// La entrada "consulting" es intencionalmente genérica: sin fechas ni nombres de clientes.

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
// Mismo slug en los dos idiomas: el inicio de la frase del menú en inglés. Las URLs viejas (/es/aprendiendo/, /en/learning/)
// redirigen con 301 desde deploy/nginx/site.conf.
export const learningSlug = { es: "smooth-seas", en: "smooth-seas" } as const;
// Generador de contraseñas: mismo slug y mismo nombre de menú ("Take Off Your Password") en los dos idiomas.
export const passwordSlug = "password-generator";
export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

type Job = {
  company: string;
  role: string;
  period?: string;
  location?: string;
  summary?: string;
  bullets: string[];
  stack: string[];
};

type Project = { title: string; bullets: string[]; stack: string[] };

type Course = {
  title: string;
  href: string;
  description: string;
  topics: string[];
};

type Certification = {
  name: string;
  issuer: string;
  date: string;
  image: string;
  verifyUrl: string;
  skills: string[];
};

export type PasswordTexts = {
  title: string;
  lead: string;
  length: string;
  upper: string;
  lower: string;
  digits: string;
  symbols: string;
  ambiguous: string;
  regenerate: string;
  copy: string;
  copied: string;
  copyFail: string;
  strength: string;
  levels: [string, string, string, string];
  bits: string;
  none: string;
  privacy: string;
};

type CV = {
  meta: { title: string; description: string };
  nav: { cv: string; projects: string; restricted: string; experience: string; consulting: string; skills: string; certifications: string; learning: string; contact: string; password: string };
  passwordGen: PasswordTexts;
  hero: { name: string; role: string; intro: string; cv: string; cvHref: string };
  sections: {
    experience: string;
    consulting: string;
    consultingIntro: string;
    skills: string;
    certifications: string;
    verify: string;
    learning: string;
    learningIntro: string;
    now: string;
    courses: string;
    education: string;
    contact: string;
    contactIntro: string;
    openCourse: string;
  };
  jobs: Job[];
  consultingRole: string;
  projects: Project[];
  skills: { group: string; items: string[] }[];
  certifications: Certification[];
  learning: { title: string; detail: string }[];
  courses: Course[];
  education: { title: string; school: string; period: string };
  access: {
    title: string; eyebrow: string; lead: string; send: string; hint: string; codeLabel: string; verify: string; back: string;
    msgs: { sent: string; wait: string; hour: string; wrong: string; locked: string; expired: string; tg: string; net: string; origin: string; ok: string };
  };
  notFound: { eyebrow: string; title: string; text: string; back: string };
  footer: string;
};

const email = "hola@adrianlopez.dev";
const linkedin = "https://www.linkedin.com/in/hiimadrianlopez";
export const contact = { email, linkedin, linkedinHandle: "hiimadrianlopez" };

export const cv: Record<Locale, CV> = {
  es: {
    meta: {
      title: "Adrian Lopez · Software Engineer, Cloud y Data Architect",
      description:
        "Ingeniero de software con más de 10 años en backend, datos y nube (AWS, GCP). Arquitecturas event-driven, data lakes y sistemas de IA con LLMs.",
    },
    nav: {
      cv: "Hello there...",
      projects: "Everything's Magic",
      restricted: "Acceso restringido",
      experience: "Experiencia",
      consulting: "Consultoría",
      skills: "Habilidades",
      certifications: "Certificaciones",
      learning: "Smooth seas don't make good sailors",
      contact: "Contacto",
      password: "Take Off Your Password",
    },
    passwordGen: {
      title: "Take Off Your Password",
      lead: "Genera contraseñas aleatorias y seguras. Elige la longitud y los caracteres; la contraseña cambia en cuanto ajustas una opción.",
      length: "Longitud",
      upper: "Mayúsculas (A-Z)",
      lower: "Minúsculas (a-z)",
      digits: "Números (0-9)",
      symbols: "Símbolos (!@#$%...)",
      ambiguous: "Evitar caracteres parecidos (0 O o 1 l I |)",
      regenerate: "Generar otra",
      copy: "Copiar contraseña",
      copied: "Copiada al portapapeles",
      copyFail: "No se pudo copiar; selecciónala y cópiala a mano",
      strength: "Fortaleza",
      levels: ["Débil", "Aceptable", "Fuerte", "Muy fuerte"],
      bits: "bits de entropía",
      none: "Elige al menos un tipo de carácter",
      privacy: "La contraseña se genera en tu navegador con crypto.getRandomValues. No se envía ni se guarda en ningún lado.",
    },
    hero: {
      name: "Adrian Lopez",
      role: "Software Engineer · Cloud y Data Architect",
      intro:
        "Diseño y construyo sistemas backend, plataformas de datos y servicios de IA en la nube. Más de 10 años en fintech, e-commerce y medios: arquitecturas event-driven en AWS, data lakes, infraestructura como código y, hoy, agentes conversacionales con LLMs en producción.",
      cv: "Descargar CV (PDF)",
      cvHref: "/cv/adrian-lopez-cv-es.pdf",
    },
    sections: {
      experience: "Experiencia",
      consulting: "Consultoría",
      consultingIntro:
        "Proyectos de arquitectura y desarrollo para instituciones financieras, como consultor independiente.",
      skills: "Habilidades",
      certifications: "Certificaciones",
      verify: "Verificar en Credly",
      learning: "Smooth seas don't make good sailors",
      learningIntro:
        "Temas que estudio ahora y mis apuntes de cada curso, publicados completos.",
      now: "En curso",
      courses: "Cursos y apuntes",
      education: "Formación",
      contact: "Contacto",
      contactIntro: "Para proyectos, oportunidades o una charla técnica:",
      openCourse: "Ver apuntes",
    },
    jobs: [
      {
        company: "Wizeline",
        role: "Senior Software Engineer · GenAI",
        period: "Abr 2025 - Actual",
        location: "Remoto",
        summary:
          "Desarrollo de productos de IA conversacional para un grupo global de medios e información financiera.",
        bullets: [
          "Desarrollo de un motor de preguntas y respuestas conversacional en producción (FastAPI, LangGraph, OpenAI) con búsqueda híbrida y semántica, guardrails, clasificación de consultas y salida temprana para evitar nodos costosos.",
          "Integración de datos financieros de compañías en el chat: detección de entidades, selección de fuentes y preservación de citas en todo el pipeline.",
          "Migración a nuevas versiones de LangGraph y LangChain con un checkpointer propio: memoria de corto plazo en Valkey y de largo plazo en DynamoDB.",
          "Pruebas de carga con Locust sobre WebSockets y suite de integración en CI (streaming, GraphQL federado, chat acotado y abierto) con reintentos para mayor resiliencia.",
          "Backend de un agente de noticias sobre Gemini con enrutamiento dinámico entre fuente de noticias y búsqueda web, respuestas en streaming y despliegue en Cloud Run con Terraform.",
        ],
        stack: ["Python", "FastAPI", "LangGraph", "LangChain", "OpenAI", "Gemini", "GraphQL", "DynamoDB", "Valkey", "GCP Cloud Run", "Terraform", "Locust"],
      },
      {
        company: "Konfio",
        role: "Data Architect / DataOps · Backend Engineer",
        period: "Oct 2019 - Dic 2024",
        location: "Remoto",
        summary: "Fintech de crédito y pagos para PyMEs.",
        bullets: [
          "Reducción del costo de replicación de datos con AWS DMS de 70K USD a 200 USD al mes, integrando Redshift Spectrum.",
          "Data lakehouse con arquitectura medallion sobre AWS Glue para 11 dominios de negocio (crédito, cobranza, fraude, tarjetas, pagos, finanzas), orquestado con workflows y crawlers en Terraform.",
          "Migración de la replicación de unas 20 bases transaccionales a DMS Serverless con CDC hacia S3, e ingestas desde CRM y marketing con AppFlow.",
          "Endpoints del Core API (Flask) para KYC, verificación de identidad antifraude y logística, con eventos en SNS y Redis para seguimiento de estados.",
          "Librería de módulos Terraform reutilizables (ECS, Lambda, Glue, DMS, Redshift, Step Functions, WAF, VPC) y seguridad con IAM de mínimo privilegio y KMS.",
        ],
        stack: ["Python", "Flask", "PySpark", "AWS Glue", "DMS", "Redshift", "DynamoDB", "Step Functions", "Kafka", "Terraform", "Airflow"],
      },
      {
        company: "Rappi",
        role: "Backend Developer",
        period: "Ene 2017 - Oct 2019",
        location: "CDMX / Remoto",
        summary: "Equipos de Growth/CRM y Marketplace.",
        bullets: [
          "Orquestación de campañas multicanal (SMS, push, email, cupones, créditos) desacoplada con colas de mensajes; 3x en capacidad de procesamiento.",
          "Segmentación de audiencias sobre Snowflake y publicación de eventos en Kafka y Kinesis Firehose para el scheduler de campañas.",
          "Generación automática de recibos y facturas en PDF para 7 países con procesamiento asíncrono.",
          "Microservicios NestJS con arquitectura hexagonal para el portal de pagos a comercios, y webhooks con proveedores de mensajería.",
        ],
        stack: ["Kotlin", "Spring Boot", "NestJS", "TypeScript", "Python", "Kafka", "Snowflake", "PostgreSQL", "MongoDB", "Redis"],
      },
      {
        company: "Linio",
        role: "Ingeniero de Datos",
        period: "Dic 2014 - Dic 2016",
        location: "CDMX",
        bullets: [
          "Automatización de campañas de CRM basadas en el comportamiento de clientes.",
          "ETLs con Luigi ejecutados en Jenkins; optimización de bases de datos y servidores con Bash.",
        ],
        stack: ["Python", "Luigi", "Jenkins", "MySQL", "Bash"],
      },
    ],
    consultingRole: "Consultor independiente · Arquitectura cloud y backend",
    projects: [
      {
        title: "Fintech de crédito empresarial",
        bullets: [
          "Infraestructura AWS consolidada en un repositorio Terraform con un estado por entorno: ALBs compartidos, ECS Fargate, VPN cliente y site-to-site, DNS privado.",
          "Scrapers event-driven de portales fiscales y registros públicos (Playwright, Lambda, SQS FIFO) con backfill histórico de 2 años.",
          "Migración de los scrapers a microservicios NestJS de larga vida con sesión reutilizable, eliminando conflictos por alta concurrencia.",
          "Framework ETL con Glue y Step Functions sobre data lake medallion, replicación a Redshift y copia de prod a dev con PII enmascarada.",
          "Servicios con LLMs para factoraje, cobranza y tesorería, y prototipo Text-to-SQL multiagente con validación de consultas de solo lectura. CI/CD con OIDC, sin llaves de larga duración.",
        ],
        stack: ["AWS", "Terraform", "NestJS", "Python", "FastAPI", "Playwright", "Glue", "Redshift", "LangChain"],
      },
      {
        title: "Plataforma de tarjeta de crédito garantizada",
        bullets: [
          "Arquitectura event-driven: eventos de base de datos, EventBridge, 6 colas SQS con DLQ y 9 funciones Lambda que automatizan el flujo desde el alta hasta la emisión de la tarjeta virtual.",
          "APIs interna y pública en NestJS y Prisma con OAuth2 + PKCE, JWT asimétrico (ES256), OTP y TOTP.",
          "Integración con proveedores de procesamiento de tarjetas, banca y mensajería mediante mTLS y renovación automática de tokens.",
          "100% de la infraestructura en Terraform con ambientes separados y conectividad privada con socios; emisión masiva de tarjetas físicas.",
        ],
        stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "EventBridge", "SQS", "Lambda", "Terraform", "mTLS"],
      },
      {
        title: "Herramienta de auditoría de campo",
        bullets: [
          "Plataforma de auditorías operativas para redes de sucursales: plantillas versionadas, programación automática, evidencia fotográfica y revisión jerárquica por rol.",
          "SSO corporativo con Microsoft Entra ID; migración completa del frontend a Vue 3 (60 rutas) con pruebas automatizadas en Vitest y Playwright; app móvil con Expo.",
        ],
        stack: ["NestJS", "Drizzle", "PostgreSQL", "Vue 3", "Expo", "Docker", "Playwright"],
      },
    ],
    skills: [
      { group: "AWS cómputo", items: ["Lambda", "ECS Fargate", "ECR", "EC2", "API Gateway", "Step Functions"] },
      { group: "AWS eventos y mensajería", items: ["EventBridge", "SQS", "SQS FIFO", "DLQ", "SNS (fan-out y filtros)", "Kinesis Data Streams", "Kinesis Firehose", "DynamoDB Streams", "Pinpoint", "SES"] },
      { group: "AWS datos", items: ["DynamoDB", "Aurora", "RDS", "ElastiCache (Redis)", "S3", "Glue", "DMS", "Redshift", "Redshift Spectrum", "Athena", "AppFlow"] },
      { group: "AWS red y seguridad", items: ["VPC", "ALB", "Route 53", "CloudFront", "WAF", "Client VPN y site-to-site", "IAM", "KMS", "Secrets Manager", "Cognito", "CloudWatch"] },
      { group: "GCP", items: ["Cloud Run", "Artifact Registry", "Vertex AI"] },
      { group: "IA y LLMs", items: ["LangGraph", "LangChain", "LangSmith", "OpenAI", "Gemini", "MCP", "Claude Code"] },
      { group: "Lenguajes", items: ["Python", "TypeScript", "JavaScript", "Kotlin", "SQL", "PHP"] },
      { group: "Frameworks", items: ["FastAPI", "NestJS", "Flask", "Spring Boot", "React", "Next.js", "Vue", "PySpark"] },
      { group: "Datos", items: ["PostgreSQL", "MySQL", "DynamoDB", "Redis / Valkey", "Redshift", "Snowflake", "Kafka", "Data lakes medallion"] },
      { group: "Infraestructura", items: ["Terraform", "AWS CDK", "Docker", "GitHub Actions", "Serverless Framework", "Nginx"] },
      { group: "Arquitectura", items: ["Event-driven", "Microservicios", "APIs REST y GraphQL", "OAuth2 / OIDC", "mTLS", "Hexagonal / Clean Architecture"] },
    ],
    certifications: [
      {
        name: "AWS Knowledge: AI-Driven Development Lifecycle Foundations",
        issuer: "Amazon Web Services Training and Certification",
        date: "Dic 2026",
        image: "/certificaciones/aws-ai-dlc-foundations.png",
        verifyUrl: "https://www.credly.com/badges/d3b0ca4f-3f3a-4a58-9719-51c7d230c8ee",
        skills: ["AI-DLC", "Amazon Bedrock", "Generative AI"],
      },
    ],
    learning: [
      { title: "Arquitectura de agentes con Claude", detail: "Loops agénticos, subagentes, diseño de tools y servidores MCP, configuración de Claude Code, ingeniería de prompts y manejo de contexto." },
      { title: "AI-DLC: ciclo de desarrollo con IA", detail: "Metodología para construir software con agentes: inception, construction y operations, con decisiones y métricas en cada fase." },
      { title: "Spec-Driven Development", detail: "Especificaciones como fuente de verdad para que los agentes implementen con menos ambigüedad." },
      { title: "Data Engineer Associate (DataCamp)", detail: "SQL en PostgreSQL, limpieza y validación de datos, normalización, modelado dimensional, CDC y pipelines en la nube." },
    ],
    courses: [
      {
        title: "CCAR-F · Arquitectura de agentes con Claude",
        href: "/cursos/ccar-f/index.html",
        description: "5 dominios y 30 lecciones. Apuntes completos de preparación para la certificación, en español y con los términos del examen en inglés.",
        topics: ["Arquitectura agéntica", "Diseño de tools y MCP", "Configuración de Claude Code", "Ingeniería de prompts", "Manejo de contexto"],
      },
      {
        title: "AI-DLC: AI-Driven Development Lifecycle",
        href: "/cursos/ai-dlc/index.html",
        description: "Notas de los cursos de AWS, con 78 preguntas de práctica. Guía de la metodología: principios, fases, flujo de decisiones, planeación, métricas y buenas prácticas.",
        topics: ["Principios", "Inception", "Construction", "Operations", "Métricas"],
      },
      {
        title: "DE101 · Data Engineer Associate (DataCamp)",
        href: "/cursos/de101/index.html",
        description: "Guía de estudio para el examen de DataCamp: SQL en PostgreSQL, limpieza y validación de datos, diseño de bases de datos, cloud y análisis exploratorio. Con guía visual de joins, preguntas tipo examen, flashcards y checklist.",
        topics: ["SQL y joins", "Limpieza y validación", "Normalización y modelado", "Pipelines y cloud", "Visualización"],
      },
    ],
    education: { title: "Ingeniería en Sistemas Computacionales", school: "Instituto Politécnico Nacional", period: "2005 - 2010" },
    access: {
      title: "Esta sección es privada",
      eyebrow: "Acceso restringido",
      lead: "Aquí están los diagramas de arquitectura de proyectos en los que he trabajado. Los muestro durante entrevistas: si te interesa verlos, escríbeme y con gusto te los enseño.",
      send: "Enviarme código",
      hint: "y escríbelo aquí abajo:",
      codeLabel: "Código de 6 dígitos",
      verify: "Entrar",
      back: "Volver al perfil",
      msgs: {
        sent: "Te envié un código por Telegram. Vence en 5 minutos.",
        wait: "Espera {s} s para pedir otro código.",
        hour: "Demasiados códigos en la última hora. Intenta más tarde.",
        wrong: "Código incorrecto. Te quedan {n} intentos.",
        locked: "Demasiados intentos. Pide un código nuevo.",
        expired: "No hay un código vigente. Pide uno nuevo.",
        tg: "No se pudo enviar el código por Telegram. Intenta de nuevo.",
        net: "Error de conexión. Intenta de nuevo.",
        origin: "Esta dirección no está autorizada para pedir códigos. Abre la página desde adrianlopez.dev.",
        ok: "Listo, entrando...",
      },
    },
    notFound: {
      eyebrow: "Error 404",
      title: "Esta página no existe",
      text: "La dirección que buscas no está aquí. Puede que el enlace esté mal escrito o que la página se haya movido.",
      back: "Ir al perfil",
    },
    footer: "Hecho con Next.js. Desplegado con GitHub Actions.",
  },

  en: {
    meta: {
      title: "Adrian Lopez · Software Engineer, Cloud and Data Architect",
      description:
        "Software engineer with 10+ years in backend, data and cloud (AWS, GCP). Event-driven architectures, data lakes and LLM-powered AI systems.",
    },
    nav: {
      cv: "Hello there...",
      projects: "Everything's Magic",
      restricted: "Restricted access",
      experience: "Experience",
      consulting: "Consulting",
      skills: "Skills",
      certifications: "Certifications",
      learning: "Smooth seas don't make good sailors",
      contact: "Contact",
      password: "Take Off Your Password",
    },
    passwordGen: {
      title: "Take Off Your Password",
      lead: "Generate strong random passwords. Pick the length and the characters; the password changes as soon as you adjust an option.",
      length: "Length",
      upper: "Uppercase (A-Z)",
      lower: "Lowercase (a-z)",
      digits: "Numbers (0-9)",
      symbols: "Symbols (!@#$%...)",
      ambiguous: "Avoid look-alike characters (0 O o 1 l I |)",
      regenerate: "Generate another",
      copy: "Copy password",
      copied: "Copied to clipboard",
      copyFail: "Could not copy; select it and copy it manually",
      strength: "Strength",
      levels: ["Weak", "Fair", "Strong", "Very strong"],
      bits: "bits of entropy",
      none: "Pick at least one character type",
      privacy: "The password is generated in your browser with crypto.getRandomValues. It is never sent or stored anywhere.",
    },
    hero: {
      name: "Adrian Lopez",
      role: "Software Engineer · Cloud and Data Architect",
      intro:
        "I design and build backend systems, data platforms and AI services in the cloud. 10+ years across fintech, e-commerce and media: event-driven architectures on AWS, data lakes, infrastructure as code and, today, conversational LLM agents in production.",
      cv: "Download CV (PDF)",
      cvHref: "/cv/adrian-lopez-cv-en.pdf",
    },
    sections: {
      experience: "Experience",
      consulting: "Consulting",
      consultingIntro:
        "Architecture and development projects for financial institutions, as an independent consultant.",
      skills: "Skills",
      certifications: "Certifications",
      verify: "Verify on Credly",
      learning: "Smooth seas don't make good sailors",
      learningIntro: "Topics I'm studying right now, plus my full notes for each course.",
      now: "In progress",
      courses: "Courses and notes",
      education: "Education",
      contact: "Contact",
      contactIntro: "For projects, opportunities or a technical chat:",
      openCourse: "Open notes",
    },
    jobs: [
      {
        company: "Wizeline",
        role: "Senior Software Engineer · GenAI",
        period: "Apr 2025 - Present",
        location: "Remote",
        summary:
          "Building conversational AI products for a global media and financial information group.",
        bullets: [
          "Built features of a production conversational Q&A engine (FastAPI, LangGraph, OpenAI) with hybrid and semantic search, guardrails, query classification and early exit to skip costly nodes.",
          "Integrated company financial data into the chat: entity detection, source selection and citation preservation across the pipeline.",
          "Led the upgrade to new LangGraph and LangChain versions with a custom checkpointer: short-term memory in Valkey and long-term memory in DynamoDB.",
          "Load testing with Locust over WebSockets and a CI integration suite (streaming, federated GraphQL, scoped and open chat) with retries for resilience.",
          "Backend for a Gemini-based news agent with dynamic routing between a news source and web search, streaming responses and Cloud Run deployment with Terraform.",
        ],
        stack: ["Python", "FastAPI", "LangGraph", "LangChain", "OpenAI", "Gemini", "GraphQL", "DynamoDB", "Valkey", "GCP Cloud Run", "Terraform", "Locust"],
      },
      {
        company: "Konfio",
        role: "Data Architect / DataOps · Backend Engineer",
        period: "Oct 2019 - Dec 2024",
        location: "Remote",
        summary: "Lending and payments fintech for SMBs.",
        bullets: [
          "Cut AWS DMS data replication costs from 70K USD to 200 USD per month by integrating Redshift Spectrum.",
          "Medallion lakehouse on AWS Glue for 11 business domains (credit, collections, fraud, cards, payments, finance), orchestrated with workflows and crawlers in Terraform.",
          "Migrated replication of about 20 transactional databases to DMS Serverless with CDC into S3, plus CRM and marketing ingestion with AppFlow.",
          "Core API (Flask) endpoints for KYC, anti-fraud identity verification and logistics, with SNS events and Redis state tracking.",
          "Reusable Terraform module library (ECS, Lambda, Glue, DMS, Redshift, Step Functions, WAF, VPC) and least-privilege IAM and KMS hardening.",
        ],
        stack: ["Python", "Flask", "PySpark", "AWS Glue", "DMS", "Redshift", "DynamoDB", "Step Functions", "Kafka", "Terraform", "Airflow"],
      },
      {
        company: "Rappi",
        role: "Backend Developer",
        period: "Jan 2017 - Oct 2019",
        location: "Mexico City / Remote",
        summary: "Growth/CRM and Marketplace teams.",
        bullets: [
          "Multichannel campaign orchestration (SMS, push, email, coupons, credits) decoupled through message queues; 3x processing capacity.",
          "Audience segmentation on Snowflake and event publishing to Kafka and Kinesis Firehose for the campaign scheduler.",
          "Automated PDF receipt and invoice generation for 7 countries with asynchronous processing.",
          "NestJS microservices with hexagonal architecture for the merchant payments portal, and webhooks with messaging providers.",
        ],
        stack: ["Kotlin", "Spring Boot", "NestJS", "TypeScript", "Python", "Kafka", "Snowflake", "PostgreSQL", "MongoDB", "Redis"],
      },
      {
        company: "Linio",
        role: "Data Engineer",
        period: "Dec 2014 - Dec 2016",
        location: "Mexico City",
        bullets: [
          "Automated CRM campaigns based on customer behavior.",
          "ETLs with Luigi running on Jenkins; database and server tuning with Bash.",
        ],
        stack: ["Python", "Luigi", "Jenkins", "MySQL", "Bash"],
      },
    ],
    consultingRole: "Independent consultant · Cloud and backend architecture",
    projects: [
      {
        title: "Business lending fintech",
        bullets: [
          "Consolidated AWS infrastructure into one Terraform repository with a state per environment: shared ALBs, ECS Fargate, client and site-to-site VPN, private DNS.",
          "Event-driven scrapers for tax portals and public registries (Playwright, Lambda, SQS FIFO) with 2-year historical backfill.",
          "Moved the scrapers to long-running NestJS microservices with session reuse, removing high-concurrency session conflicts.",
          "ETL framework with Glue and Step Functions on a medallion data lake, replication to Redshift and a prod-to-dev copy with masked PII.",
          "LLM services for factoring, collections and treasury, and a multi-agent Text-to-SQL prototype with read-only query validation. CI/CD with OIDC, no long-lived keys.",
        ],
        stack: ["AWS", "Terraform", "NestJS", "Python", "FastAPI", "Playwright", "Glue", "Redshift", "LangChain"],
      },
      {
        title: "Secured credit card platform",
        bullets: [
          "Event-driven architecture: database events, EventBridge, 6 SQS queues with DLQs and 9 Lambda functions automating the flow from sign-up to virtual card issuance.",
          "Internal and public APIs in NestJS and Prisma with OAuth2 + PKCE, asymmetric JWT (ES256), OTP and TOTP.",
          "Integrations with card processing, banking and messaging providers over mTLS with automatic token renewal.",
          "100% of the infrastructure in Terraform with separate environments and private partner connectivity; bulk physical card issuance.",
        ],
        stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "EventBridge", "SQS", "Lambda", "Terraform", "mTLS"],
      },
      {
        title: "Field audit platform",
        bullets: [
          "Operational audit platform for branch networks: versioned templates, automatic scheduling, photo evidence and role-based hierarchical review.",
          "Corporate SSO with Microsoft Entra ID; full frontend migration to Vue 3 (60 routes) with Vitest and Playwright test suites; Expo mobile app.",
        ],
        stack: ["NestJS", "Drizzle", "PostgreSQL", "Vue 3", "Expo", "Docker", "Playwright"],
      },
    ],
    skills: [
      { group: "AWS compute", items: ["Lambda", "ECS Fargate", "ECR", "EC2", "API Gateway", "Step Functions"] },
      { group: "AWS events and messaging", items: ["EventBridge", "SQS", "SQS FIFO", "DLQ", "SNS (fan-out and filters)", "Kinesis Data Streams", "Kinesis Firehose", "DynamoDB Streams", "Pinpoint", "SES"] },
      { group: "AWS data", items: ["DynamoDB", "Aurora", "RDS", "ElastiCache (Redis)", "S3", "Glue", "DMS", "Redshift", "Redshift Spectrum", "Athena", "AppFlow"] },
      { group: "AWS networking and security", items: ["VPC", "ALB", "Route 53", "CloudFront", "WAF", "Client and site-to-site VPN", "IAM", "KMS", "Secrets Manager", "Cognito", "CloudWatch"] },
      { group: "GCP", items: ["Cloud Run", "Artifact Registry", "Vertex AI"] },
      { group: "AI and LLMs", items: ["LangGraph", "LangChain", "LangSmith", "OpenAI", "Gemini", "MCP", "Claude Code"] },
      { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Kotlin", "SQL", "PHP"] },
      { group: "Frameworks", items: ["FastAPI", "NestJS", "Flask", "Spring Boot", "React", "Next.js", "Vue", "PySpark"] },
      { group: "Data", items: ["PostgreSQL", "MySQL", "DynamoDB", "Redis / Valkey", "Redshift", "Snowflake", "Kafka", "Medallion data lakes"] },
      { group: "Infrastructure", items: ["Terraform", "AWS CDK", "Docker", "GitHub Actions", "Serverless Framework", "Nginx"] },
      { group: "Architecture", items: ["Event-driven", "Microservices", "REST and GraphQL APIs", "OAuth2 / OIDC", "mTLS", "Hexagonal / Clean Architecture"] },
    ],
    certifications: [
      {
        name: "AWS Knowledge: AI-Driven Development Lifecycle Foundations",
        issuer: "Amazon Web Services Training and Certification",
        date: "Dec 2026",
        image: "/certificaciones/aws-ai-dlc-foundations.png",
        verifyUrl: "https://www.credly.com/badges/d3b0ca4f-3f3a-4a58-9719-51c7d230c8ee",
        skills: ["AI-DLC", "Amazon Bedrock", "Generative AI"],
      },
    ],
    learning: [
      { title: "Agent architecture with Claude", detail: "Agentic loops, subagents, tool and MCP server design, Claude Code configuration, prompt engineering and context management." },
      { title: "AI-DLC: AI-driven development lifecycle", detail: "A methodology for building software with agents: inception, construction and operations, with decisions and metrics at each phase." },
      { title: "Spec-Driven Development", detail: "Specifications as the source of truth so agents implement with less ambiguity." },
      { title: "Data Engineer Associate (DataCamp)", detail: "SQL in PostgreSQL, data cleaning and validation, normalization, dimensional modeling, CDC and cloud pipelines." },
    ],
    courses: [
      {
        title: "CCAR-F · Agent architecture with Claude",
        href: "/cursos/ccar-f/index.html",
        description: "5 domains and 30 lessons. Full study notes for the certification, written in Spanish with exam terms kept in English.",
        topics: ["Agentic architecture", "Tool design and MCP", "Claude Code configuration", "Prompt engineering", "Context management"],
      },
      {
        title: "AI-DLC: AI-Driven Development Lifecycle",
        href: "/cursos/ai-dlc/index.html",
        description: "Notes from the AWS courses, with 78 practice questions. A guide to the methodology: principles, phases, decision flow, planning, metrics and best practices (in Spanish).",
        topics: ["Principles", "Inception", "Construction", "Operations", "Metrics"],
      },
      {
        title: "DE101 · Data Engineer Associate (DataCamp)",
        href: "/cursos/de101/index.html",
        description: "Study guide for the DataCamp exam: SQL in PostgreSQL, data cleaning and validation, database design, cloud and exploratory analysis. Includes a visual guide to joins, exam-style questions, flashcards and a checklist (in Spanish).",
        topics: ["SQL and joins", "Cleaning and validation", "Normalization and modeling", "Pipelines and cloud", "Visualization"],
      },
    ],
    education: { title: "B.S. in Computer Systems Engineering", school: "Instituto Politécnico Nacional", period: "2005 - 2010" },
    access: {
      title: "This section is private",
      eyebrow: "Restricted access",
      lead: "This is where I keep architecture diagrams from projects I've worked on. I walk through them in interviews: if you'd like to see them, drop me a line.",
      send: "Send me a code",
      hint: "then type it below:",
      codeLabel: "6-digit code",
      verify: "Enter",
      back: "Back to profile",
      msgs: {
        sent: "I sent you a code on Telegram. It expires in 5 minutes.",
        wait: "Wait {s} s before requesting another code.",
        hour: "Too many codes in the last hour. Try again later.",
        wrong: "Wrong code. {n} attempts left.",
        locked: "Too many attempts. Request a new code.",
        expired: "There is no active code. Request a new one.",
        tg: "The code could not be sent via Telegram. Try again.",
        net: "Connection error. Try again.",
        origin: "This address is not allowed to request codes. Open the page from adrianlopez.dev.",
        ok: "Done, opening...",
      },
    },
    notFound: {
      eyebrow: "Error 404",
      title: "This page does not exist",
      text: "The address you are looking for is not here. The link may be mistyped or the page may have moved.",
      back: "Go to the profile",
    },
    footer: "Built with Next.js. Deployed with GitHub Actions.",
  },
};

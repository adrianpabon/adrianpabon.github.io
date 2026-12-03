const SUPPORTED_LANGUAGES = ["en", "es"];

const translations = {
  en: {
    "meta.description": "Senior AI Engineer in Colombia building agentic AI and LLM/RAG systems on AWS, plus legacy-to-cloud migrations. AWS Certified Solutions Architect – Associate.",
    "meta.title": "Adrián Pabón Mendoza · Senior AI Engineer · AWS SA",
    "meta.socialDescription":
      "Production GenAI on AWS: agentic AI systems, LLM/RAG, and serverless event-driven architectures with measurable impact.",
    "meta.locale": "en_US",
    "image.profileAlt": "Photo of Adrián Pabón Mendoza",
    "intro.tagline": "I build production GenAI systems: agentic architectures, LLM/RAG assistants, and serverless data platforms on AWS.",
    "intro.metricUsers": "users reached",
    "intro.metricCalls": "less routine call time",
    "intro.metricLatency": "assistant responses",
    "intro.metricDocs": "migration docs time",
    "intro.cvCta": "Download CV",
    "intro.contactCta": "Contact me",
    "language.selector": "Language selector",
    "nav.toggle": "Toggle navigation",
    "nav.primary": "Primary navigation",
    "nav.home": "Home",
    "nav.about": "About Me",
    "nav.experience": "Experience",
    "nav.certifications": "Certifications",
    "nav.education": "Education",
    "nav.projects": "Projects",
    "nav.research": "Research",
    "nav.github": "GitHub",
    "github.title": "GitHub Activity",
    "github.lead": "Contributions over the last year, pulled live from my GitHub profile.",
    "github.profile": "View profile on GitHub",
    "github.total": "{{count}} contributions in the last year",
    "github.day": "{{count}} contributions on {{date}}",
    "github.gridLabel": "GitHub contribution calendar: {{count}} contributions in the last year",
    "github.less": "Less",
    "github.more": "More",
    "nav.interests": "Interests & Skills",
    "nav.contact": "Contact",
    "about.title": "About Me",
    "about.p1":
      "I am Adrián Pabón, an electronic engineer from Barranquilla, Colombia, with 3 years of experience in applied AI. I specialize in agentic AI, LLM/RAG systems, and legacy-to-cloud migrations on AWS.",
    "about.p2":
      "I work across the full lifecycle, from idea and prototyping to deployment and iteration, collaborating with multidisciplinary teams to deliver robust and scalable solutions.",
    "about.p3":
      "I have worked across research and industry, from scaling AI assistants for 13,000+ users to building agentic pipelines that migrate legacy stored procedures to Java microservices.",
    "experience.title": "Experience",
    "experience.role1.title": "Senior Data and AI Engineer · nyxn",
    "experience.role1.point1":
      "Designed and orchestrated a serverless, event-driven agentic recruiting platform on AWS, now in production, that cut the hiring cycle by 50% (Amplify, Lambda, DynamoDB, EventBridge, Bedrock, API Gateway, Cognito, SES), with infrastructure as code in Terraform.",
    "experience.role1.point2":
      "Built an agentic architecture that migrates stored procedures to Java 25 microservices with hexagonal architecture, running on OpenShift and connected through REST APIs and gRPC: SP and dependency analysis, logic migration, and generation of adapters, models, and utilities.",
    "experience.role1.point3":
      "Cut technical documentation time for SP migrations (Sonar, Prisma, Veracode, unit tests) from 2 days to 2 hours.",
    "experience.role1.point4":
      "Built the product's data pipelines and designed its DynamoDB data model.",
    "experience.role1.meta": "Remote, Colombia · Feb 2026 - Present",
    "experience.role2.title": "AI Product Specialist / AI Engineer · Optimize IT SAS",
    "experience.role2.point1":
      "Improved theft detection with computer vision, reducing manual review by 80%.",
    "experience.role2.point2":
      "Delivered LLM/RAG APIs with embeddings and vector search.",
    "experience.role2.point3":
      "Automated OCI backup workflows with serverless functions.",
    "experience.role2.meta": "Barranquilla, Colombia · Jul 2024 - Feb 2026",
    "experience.role3.title": "AI Researcher & Developer · Universidad del Norte",
    "experience.role3.point1":
      "Built and scaled NAIA to 13,000+ users.",
    "experience.role3.point2":
      "Integrated OpenAI LLMs, Redis state management, Azure services, and Microsoft Graph APIs to provide secure assistant capabilities in 3-5 seconds.",
    "experience.role3.meta": "Barranquilla, Colombia · Jan 2024 - Nov 2025",
    "certifications.title": "Certifications",
    "certifications.awsSaa.badgeAlt": "AWS Certified Solutions Architect – Associate badge",
    "certifications.awsSaa.description":
      "Validates the ability to design secure, resilient, high-performing, and cost-optimized distributed systems on AWS following well-architected principles.",
    "certifications.awsSaa.meta": "Amazon Web Services · Issued Oct 2026 · Expires Oct 2029",
    "certifications.verify": "Verify credential",
    "education.title": "Education & Languages",
    "education.degree": "B.Eng. in Electronics Engineering (Cum Laude)",
    "education.meta": "Barranquilla, Colombia · 2020 - 2025",
    "languages.title": "Languages",
    "languages.list": "Spanish (native) · English (professional, C1)",
    "projects.title": "Projects",
    "projects.naia.image1Alt": "NAIA assistant interface mock",
    "projects.naia.image2Alt": "Dashboard analytics for NAIA usage",
    "projects.naia.image3Alt": "System architecture sketch for NAIA",
    "slider.previousImage": "Previous image",
    "slider.nextImage": "Next image",
    "slider.pagination": "Slider pagination",
    "slider.goToSlide": "Go to slide {{index}}",
    "projects.naia.description":
      "Multi-role assistant for Universidad del Norte that combines LLMs, RAG, Redis state, Azure services, and Microsoft Graph integrations for academic and administrative workflows.",
    "projects.naia.link": "Link to the project",
    "projects.naia.demo": "Watch demo",
    "projects.callCenter.title": "AI Agent Implementation for Medical Call Center",
    "projects.callCenter.description":
      "Intelligent voice agents for outbound campaigns in a clinical laboratory. Implemented tool-calling logic for real-time appointment and lab result validation connected directly to medical databases.",
    "projects.callCenter.meta": "2026 · Impact: 50% reduction in routine call handling time",
    "projects.theft.title": "Theft Detection (Computer Vision)",
    "projects.theft.description":
      "Production CV pipeline for micro-market security, including dataset curation, labeling, model training/validation, and hold-out evaluation.",
    "projects.rag.title": "Serverless RAG Assistant on AWS",
    "projects.rag.meta": "2026 · Bedrock · S3 Vectors · Lambda · EventBridge · SQS · Cognito · Terraform",
    "projects.viewCode": "View code",
    "projects.theft.meta": "2024 · Impact: 80% reduction in manual camera review time",
    "research.title": "Research",
    "research.googleScholar": "Google Scholar",
    "research.authors": "Authors:",
    "research.viewPaper": "View paper",
    "interests.title": "Interests & Skills",
    "interests.hardSkills": "Hard skills",
    "interests.groupAi": "AI & GenAI",
    "interests.groupCloud": "Cloud & Data",
    "interests.groupEng": "Languages & Engineering",
    "contact.title": "Contact",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.orcid": "ORCID",
    "contact.cv": "CV",
    "contact.copy": "Copy",
    "contact.copied": "Copied",
    "contact.download": "English (PDF)",
    "contact.cvOther": "Spanish (PDF)",
    "footer.updatedLabel": "Last updated:",
    "meta.ogImageAlt": "Adrián Pabón Mendoza, Senior AI Engineer, AWS Certified Solutions Architect – Associate",
    "ld.description": "Senior AI Engineer building production GenAI on AWS: agentic AI systems, LLM/RAG, serverless event-driven architectures, and legacy-to-cloud migrations.",
    "ld.occupation": "Senior AI & Data Engineer",
    "intro.role": "Senior AI Engineer · Agentic AI & LLM/RAG on AWS",
    "intro.currentRole": "Senior Data and AI Engineer at nyxn",
    "projects.featured": "Personal project · AWS architecture",
    "projects.facts.problem": "Problem",
    "projects.facts.architecture": "Architecture",
    "projects.facts.tradeoffs": "Trade-offs",
    "projects.facts.result": "Result",
    "projects.rag.diagramAlt": "Serverless RAG architecture on AWS: upload, asynchronous ingestion and query flows",
    "projects.rag.diagramCaption": "Click to enlarge the diagram",
    "lightbox.close": "Close",
    "lightbox.label": "Enlarged diagram",
    "projects.rag.problem": "Answer questions about private documents with cited sources, without paying for idle infrastructure.",
    "projects.rag.architecture": "Pre-signed uploads go straight to S3. S3 events flow through EventBridge and SQS to a Lambda that syncs a Bedrock Knowledge Base (Titan embeddings, S3 Vectors). Queries reach a Cognito-secured API Gateway, where a Lambda runs Retrieve, then Converse.",
    "projects.rag.tradeoffs": "S3 Vectors instead of OpenSearch Serverless keeps idle cost near $0. SQS batches uploads because a Knowledge Base runs one ingestion job at a time. One least-privilege IAM role per component; decisions recorded as ADRs.",
    "projects.rag.result": "Working end-to-end assistant that answers with source citations, built console-first and being codified in Terraform.",
    "projects.rag.codeAria": "View the Serverless RAG Assistant code on GitHub",
    "projects.facts.criteria": "Design criteria",
    "projects.facts.quality": "Quality & security gates",
    "projects.ria.eyebrow": "In production · nyxn",
    "projects.ria.title": "Agentic Recruiting Platform",
    "projects.ria.problem": "Hiring was slow: vacancy requests didn't clearly state what was needed and the process had no clear order, from the request through screening, interviews, offer and hiring.",
    "projects.ria.architecture": "Serverless, event-driven platform on AWS: Amplify front end, API Gateway with Cognito, Lambda, EventBridge between hiring stages, DynamoDB, Bedrock-powered agents and SES email notifications, with infrastructure as code in Terraform.",
    "projects.ria.criteria": "Every architecture decision is evaluated for scalability, reliability and maintainability: pay-per-use services that scale with demand, decoupled stages through events, and a DynamoDB data model designed around the platform's access patterns.",
    "projects.ria.result": "In production across the company: the hiring cycle, from vacancy request to hire, is now 50% shorter.",
    "projects.ria.meta": "2026 · Amplify · API Gateway · Cognito · Lambda · EventBridge · DynamoDB · Bedrock · SES · Terraform",
    "projects.migration.eyebrow": "In production · Agentic AI",
    "projects.migration.title": "Agentic Migration: Stored Procedures → Java Microservices",
    "projects.migration.problem": "Core business logic lived in legacy stored procedures and had to move to cloud-native microservices, with every service passing the company's and the client's quality and security standards.",
    "projects.migration.architecture": "A multi-agent pipeline analyzes each stored procedure and its dependencies, migrates the logic to Java 25 microservices with hexagonal architecture, and generates adapters, models and utilities. Services run on OpenShift (Kubernetes) and communicate through REST APIs and gRPC.",
    "projects.migration.quality": "Agents check every service against SonarQube, Qualys, Prisma Cloud and Veracode: code smells, duplicated code blocks, and security rules defined by the company and the client.",
    "projects.migration.result": "Technical documentation per migration (quality, security and unit-test evidence) went from 2 days to 2 hours.",
    "projects.migration.meta": "2026 · Java 25 · Hexagonal architecture · OpenShift · REST APIs · gRPC · SonarQube · Qualys · Prisma Cloud · Veracode",
  },
  es: {
    "meta.description": "Ingeniero Senior de IA en Colombia: IA agéntica y LLM/RAG en AWS, y migración de sistemas legados a la nube. AWS Certified Solutions Architect – Associate.",
    "meta.title": "Adrián Pabón Mendoza · Ingeniero Senior de IA · AWS SA",
    "meta.socialDescription":
      "GenAI en producción sobre AWS: sistemas de IA agéntica, LLM/RAG y arquitecturas serverless event-driven con impacto medible.",
    "meta.locale": "es_CO",
    "image.profileAlt": "Foto de Adrián Pabón Mendoza",
    "intro.tagline": "Construyo sistemas GenAI en producción: arquitecturas agénticas, asistentes LLM/RAG y plataformas de datos serverless en AWS.",
    "intro.metricUsers": "usuarios alcanzados",
    "intro.metricCalls": "menos tiempo en llamadas rutinarias",
    "intro.metricLatency": "respuestas del asistente",
    "intro.metricDocs": "documentación por migración",
    "intro.cvCta": "Descargar CV",
    "intro.contactCta": "Contáctame",
    "language.selector": "Selector de idioma",
    "nav.toggle": "Mostrar navegación",
    "nav.primary": "Navegación principal",
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.experience": "Experiencia",
    "nav.certifications": "Certificaciones",
    "nav.education": "Educación",
    "nav.projects": "Proyectos",
    "nav.research": "Investigación",
    "nav.github": "GitHub",
    "github.title": "Actividad en GitHub",
    "github.lead": "Contribuciones del último año, tomadas en vivo de mi perfil de GitHub.",
    "github.profile": "Ver perfil en GitHub",
    "github.total": "{{count}} contribuciones en el último año",
    "github.day": "{{count}} contribuciones el {{date}}",
    "github.gridLabel": "Calendario de contribuciones de GitHub: {{count}} contribuciones en el último año",
    "github.less": "Menos",
    "github.more": "Más",
    "nav.interests": "Intereses y habilidades",
    "nav.contact": "Contacto",
    "about.title": "Sobre mí",
    "about.p1":
      "Soy Adrián Pabón, ingeniero electrónico de Barranquilla, Colombia, con 3 años de experiencia en IA aplicada. Me especializo en IA agéntica, sistemas LLM/RAG y migraciones de sistemas legados a la nube en AWS.",
    "about.p2":
      "Trabajo todo el ciclo de vida, desde la idea y el prototipado hasta el despliegue y la iteración, colaborando con equipos multidisciplinarios para entregar soluciones robustas y escalables.",
    "about.p3":
      "He trabajado entre investigación e industria, escalando asistentes de IA para más de 13,000 usuarios y construyendo pipelines agénticos que migran stored procedures legados a microservicios en Java.",
    "experience.title": "Experiencia",
    "experience.role1.title": "Ingeniero Senior de Datos e IA · nyxn",
    "experience.role1.point1":
      "Diseñé y orquesté una plataforma agéntica de selección serverless y event-driven en AWS, hoy en producción, que redujo el ciclo de contratación en 50% (Amplify, Lambda, DynamoDB, EventBridge, Bedrock, API Gateway, Cognito, SES), con infraestructura como código en Terraform.",
    "experience.role1.point2":
      "Construí una arquitectura agéntica que migra stored procedures a microservicios en Java 25 con arquitectura hexagonal, desplegados en OpenShift y conectados mediante APIs REST y gRPC: análisis del SP y sus dependencias, migración de la lógica y generación de adapters, modelos y utilidades.",
    "experience.role1.point3":
      "Reduje el tiempo de documentación técnica de las migraciones de SP (Sonar, Prisma, Veracode, pruebas unitarias) de 2 días a 2 horas.",
    "experience.role1.point4":
      "Construí los pipelines de datos del producto y diseñé su modelo de datos en DynamoDB.",
    "experience.role1.meta": "Remoto, Colombia · Feb 2026 - Actualidad",
    "experience.role2.title": "Especialista de Producto IA / Ingeniero IA · Optimize IT SAS",
    "experience.role2.point1":
      "Mejoré la detección de robos con visión por computador, reduciendo 80% la revisión manual.",
    "experience.role2.point2":
      "Entregué APIs con LLM/RAG, embeddings y búsqueda vectorial.",
    "experience.role2.point3":
      "Automaticé respaldos en OCI con funciones serverless.",
    "experience.role2.meta": "Barranquilla, Colombia · Jul 2024 - Feb 2026",
    "experience.role3.title": "Investigador y Desarrollador de IA · Universidad del Norte",
    "experience.role3.point1":
      "Construí y escalé NAIA para más de 13,000 usuarios.",
    "experience.role3.point2":
      "Integré LLMs de OpenAI, estado con Redis, servicios de Azure y Microsoft Graph para ofrecer capacidades seguras en 3-5 segundos.",
    "experience.role3.meta": "Barranquilla, Colombia · Ene 2024 - Nov 2025",
    "certifications.title": "Certificaciones",
    "certifications.awsSaa.badgeAlt": "Insignia AWS Certified Solutions Architect – Associate",
    "certifications.awsSaa.description":
      "Valida la capacidad de diseñar sistemas distribuidos seguros, resilientes, de alto rendimiento y optimizados en costos en AWS siguiendo principios well-architected.",
    "certifications.awsSaa.meta": "Amazon Web Services · Emitida Oct 2026 · Vence Oct 2029",
    "certifications.verify": "Verificar credencial",
    "education.title": "Educación e idiomas",
    "education.degree": "Ingeniería Electrónica (Cum Laude)",
    "education.meta": "Barranquilla, Colombia · 2020 - 2025",
    "languages.title": "Idiomas",
    "languages.list": "Español (nativo) · Inglés (profesional, C1)",
    "projects.title": "Proyectos",
    "projects.naia.image1Alt": "Interfaz del asistente NAIA",
    "projects.naia.image2Alt": "Panel de analítica de uso de NAIA",
    "projects.naia.image3Alt": "Esquema de arquitectura del sistema NAIA",
    "slider.previousImage": "Imagen anterior",
    "slider.nextImage": "Imagen siguiente",
    "slider.pagination": "Paginación del carrusel",
    "slider.goToSlide": "Ir a la diapositiva {{index}}",
    "projects.naia.description":
      "Asistente de múltiples roles para la Universidad del Norte que combina LLMs, RAG, estado en Redis, servicios de Azure e integraciones con Microsoft Graph para flujos académicos y administrativos.",
    "projects.naia.link": "Enlace al proyecto",
    "projects.naia.demo": "Ver demo",
    "projects.callCenter.title": "Implementación de Agente de IA para Call Center Médico",
    "projects.callCenter.description":
      "Agentes de voz inteligentes para campañas salientes en laboratorio clínico. Implementé lógica de tool-calling para validar citas y resultados en tiempo real conectados directamente a bases médicas.",
    "projects.callCenter.meta": "2026 · Impacto: 50% menos tiempo en llamadas rutinarias",
    "projects.theft.title": "Detección de Robos (Visión por Computador)",
    "projects.theft.description":
      "Pipeline productivo de visión por computador para seguridad en micro-mercados, incluyendo curación de datos, etiquetado, entrenamiento/validación de modelos y evaluación hold-out.",
    "projects.rag.title": "Asistente RAG Serverless en AWS",
    "projects.rag.meta": "2026 · Bedrock · S3 Vectors · Lambda · EventBridge · SQS · Cognito · Terraform",
    "projects.viewCode": "Ver código",
    "projects.theft.meta": "2024 · Impacto: 80% menos tiempo de revisión manual de cámaras",
    "research.title": "Investigación",
    "research.googleScholar": "Google Scholar",
    "research.authors": "Autores:",
    "research.viewPaper": "Ver artículo",
    "interests.title": "Intereses y habilidades",
    "interests.hardSkills": "Habilidades técnicas",
    "interests.groupAi": "IA y GenAI",
    "interests.groupCloud": "Cloud y datos",
    "interests.groupEng": "Lenguajes e ingeniería",
    "contact.title": "Contacto",
    "contact.email": "Correo",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.orcid": "ORCID",
    "contact.cv": "CV",
    "contact.copy": "Copiar",
    "contact.copied": "Copiado",
    "contact.download": "Español (PDF)",
    "contact.cvOther": "Inglés (PDF)",
    "footer.updatedLabel": "Última actualización:",
    "meta.ogImageAlt": "Adrián Pabón Mendoza, Ingeniero Senior de IA, AWS Certified Solutions Architect – Associate",
    "ld.description": "Ingeniero Senior de IA que construye GenAI en producción sobre AWS: sistemas de IA agéntica, LLM/RAG, arquitecturas serverless event-driven y migraciones de sistemas legados a la nube.",
    "ld.occupation": "Ingeniero Senior de IA y Datos",
    "intro.role": "Ingeniero Senior de IA · IA agéntica y LLM/RAG en AWS",
    "intro.currentRole": "Ingeniero Senior de Datos e IA en nyxn",
    "projects.featured": "Proyecto personal · Arquitectura en AWS",
    "projects.facts.problem": "Problema",
    "projects.facts.architecture": "Arquitectura",
    "projects.facts.tradeoffs": "Trade-offs",
    "projects.facts.result": "Resultado",
    "projects.rag.diagramAlt": "Arquitectura RAG serverless en AWS: flujos de carga, ingesta asíncrona y consulta",
    "projects.rag.diagramCaption": "Haz clic para ampliar el diagrama",
    "lightbox.close": "Cerrar",
    "lightbox.label": "Diagrama ampliado",
    "projects.rag.problem": "Responder preguntas sobre documentos privados citando las fuentes, sin pagar por infraestructura ociosa.",
    "projects.rag.architecture": "Las cargas van directo a S3 con URLs prefirmadas. Los eventos de S3 pasan por EventBridge y SQS hasta una Lambda que sincroniza una Knowledge Base de Bedrock (embeddings Titan, S3 Vectors). Las consultas llegan a un API Gateway protegido con Cognito, donde una Lambda ejecuta Retrieve y luego Converse.",
    "projects.rag.tradeoffs": "S3 Vectors en lugar de OpenSearch Serverless mantiene el costo en reposo cerca de $0. SQS agrupa las cargas porque una Knowledge Base ejecuta un solo job de ingesta a la vez. Un rol IAM de mínimo privilegio por componente; decisiones documentadas como ADRs.",
    "projects.rag.result": "Asistente funcionando de punta a punta que responde citando las fuentes, construido primero en la consola y en proceso de codificarse en Terraform.",
    "projects.rag.codeAria": "Ver el código del Asistente RAG Serverless en GitHub",
    "projects.facts.criteria": "Criterios de diseño",
    "projects.facts.quality": "Controles de calidad y seguridad",
    "projects.ria.eyebrow": "En producción · nyxn",
    "projects.ria.title": "Plataforma agéntica de selección",
    "projects.ria.problem": "Contratar era lento: las solicitudes de vacantes no dejaban claro qué se necesitaba y el proceso no tenía un orden claro, desde la solicitud hasta la selección, las entrevistas, la oferta y la contratación.",
    "projects.ria.architecture": "Plataforma serverless y event-driven en AWS: front end en Amplify, API Gateway con Cognito, Lambda, EventBridge entre las etapas del proceso, DynamoDB, agentes con Bedrock y notificaciones por correo con SES, con infraestructura como código en Terraform.",
    "projects.ria.criteria": "Cada decisión de arquitectura se evalúa por escalabilidad, confiabilidad y mantenibilidad: servicios de pago por uso que escalan con la demanda, etapas desacopladas mediante eventos y un modelo de datos en DynamoDB diseñado según los patrones de acceso de la plataforma.",
    "projects.ria.result": "En producción en toda la compañía: el ciclo de contratación, desde la solicitud de la vacante hasta la contratación, es ahora 50% más corto.",
    "projects.ria.meta": "2026 · Amplify · API Gateway · Cognito · Lambda · EventBridge · DynamoDB · Bedrock · SES · Terraform",
    "projects.migration.eyebrow": "En producción · IA agéntica",
    "projects.migration.title": "Migración agéntica: stored procedures → microservicios en Java",
    "projects.migration.problem": "La lógica de negocio central vivía en stored procedures legados y debía pasar a microservicios cloud-native, cumpliendo en cada servicio los estándares de calidad y seguridad de la compañía y del cliente.",
    "projects.migration.architecture": "Un pipeline multi-agente analiza cada stored procedure y sus dependencias, migra la lógica a microservicios en Java 25 con arquitectura hexagonal y genera adapters, modelos y utilidades. Los servicios corren en OpenShift (Kubernetes) y se comunican mediante APIs REST y gRPC.",
    "projects.migration.quality": "Los agentes validan cada servicio con SonarQube, Qualys, Prisma Cloud y Veracode: code smells, bloques de código duplicado y reglas de seguridad definidas por la compañía y el cliente.",
    "projects.migration.result": "La documentación técnica de cada migración (evidencias de calidad, seguridad y pruebas unitarias) pasó de 2 días a 2 horas.",
    "projects.migration.meta": "2026 · Java 25 · Arquitectura hexagonal · OpenShift · APIs REST · gRPC · SonarQube · Qualys · Prisma Cloud · Veracode",
  },
};

let currentLanguage = "en";

function initYear() {
  const year = document.querySelector("[data-year]");
  if (!year) return;
  year.textContent = String(new Date().getFullYear());
}

function getMessage(key, language = currentLanguage) {
  const languagePack = translations[language] || translations.en;
  return languagePack[key] || translations.en[key] || "";
}

function interpolate(template, values) {
  return template.replace(/{{\s*(\w+)\s*}}/g, (_, token) => String(values[token] ?? ""));
}

// Each language lives at its own URL (/ and /es/), so the page language is fixed by <html lang>.
function getPageLanguage() {
  const pageLanguage = document.documentElement.lang.slice(0, 2).toLowerCase();
  return SUPPORTED_LANGUAGES.includes(pageLanguage) ? pageLanguage : "en";
}

function updateLastUpdated() {
  const lastUpdated = document.querySelector("[data-last-updated]");
  if (!lastUpdated) return;

  // The date is stamped into the HTML by tools/build-es.mjs; only reformat it here.
  const date = new Date(`${lastUpdated.getAttribute("datetime")}T00:00:00`);
  if (Number.isNaN(date.getTime())) return;

  const locale = currentLanguage === "es" ? "es-CO" : "en-US";
  const formatted = date.toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });

  lastUpdated.textContent = formatted;
}

function updateTranslatableText() {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (!key) return;
    // Keep the HTML text if a key is missing (e.g. a stale cached script.js).
    const message = getMessage(key);
    if (message) node.textContent = message;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    const key = node.getAttribute("data-i18n-aria-label");
    if (!key) return;
    node.setAttribute("aria-label", getMessage(key));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
    const key = node.getAttribute("data-i18n-alt");
    if (!key) return;
    node.setAttribute("alt", getMessage(key));
  });

  document.querySelectorAll("[data-i18n-content]").forEach((node) => {
    const key = node.getAttribute("data-i18n-content");
    if (!key) return;
    node.setAttribute("content", getMessage(key));
  });
}

function updateLanguageSwitch() {
  document.querySelectorAll("[data-lang-option]").forEach((button) => {
    const isActive = button.getAttribute("data-lang-option") === currentLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function updateSliderDotsLabels() {
  const template = getMessage("slider.goToSlide");
  document.querySelectorAll(".slider__dot").forEach((dot) => {
    const index = Number(dot.getAttribute("data-slide-index") || "1");
    dot.setAttribute("aria-label", interpolate(template, { index }));
  });
}

function setLanguage(language) {
  if (!SUPPORTED_LANGUAGES.includes(language)) return;

  currentLanguage = language;
  document.documentElement.lang = language;
  updateTranslatableText();
  updateLanguageSwitch();
  updateSliderDotsLabels();
  updateLastUpdated();
  renderGitHubCalendar();
}

function initLanguageToggle() {
  const options = document.querySelectorAll("[data-lang-option]");

  options.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedLanguage = button.getAttribute("data-lang-option") || "en";
      const href = button.getAttribute("data-lang-href");
      if (selectedLanguage === currentLanguage || !href) return;
      window.location.href = href;
    });
  });

  setLanguage(getPageLanguage());
}

function initCopyEmail() {
  const emailEl = document.querySelector("[data-email]");
  const copyButton = document.querySelector("[data-copy-email]");
  if (!emailEl || !copyButton) return;

  copyButton.addEventListener("click", async () => {
    const email = (emailEl.textContent || "").trim();
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyButton.textContent = getMessage("contact.copied");
      copyButton.disabled = true;
      window.setTimeout(() => {
        copyButton.textContent = getMessage("contact.copy");
        copyButton.disabled = false;
      }, 1200);
    } catch {
      window.location.href = `mailto:${encodeURIComponent(email)}`;
    }
  });
}

function initNavToggle() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  const open = () => {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    if (isOpen) {
      close();
    } else {
      open();
    }
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      close();
    }),
  );
}

function initSliders() {
  const sliders = document.querySelectorAll("[data-slider]");
  if (!sliders.length) return;

  sliders.forEach((slider) => {
    const track = slider.querySelector("[data-slider-track]");
    const slides = Array.from(slider.querySelectorAll(".slide"));
    const btnPrev = slider.querySelector("[data-slider-prev]");
    const btnNext = slider.querySelector("[data-slider-next]");
    const dotsContainer = slider.querySelector("[data-slider-dots]");
    if (!track || slides.length === 0 || !btnPrev || !btnNext || !dotsContainer) return;

    let index = 0;

    const update = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
      dotsContainer.querySelectorAll("button").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
      });
    };

    const goTo = (i) => {
      index = (i + slides.length) % slides.length;
      update();
    };

    const goToSlideLabel = getMessage("slider.goToSlide");

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "slider__dot";
      dot.type = "button";
      dot.setAttribute("data-slide-index", String(i + 1));
      dot.setAttribute("aria-label", interpolate(goToSlideLabel, { index: i + 1 }));
      dot.addEventListener("click", () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    btnPrev.addEventListener("click", () => goTo(index - 1));
    btnNext.addEventListener("click", () => goTo(index + 1));

    update();
  });

  updateSliderDotsLabels();
}

initYear();
initNavToggle();
initLanguageToggle();
initCopyEmail();
initSliders();

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fade sections in as they scroll into view.
function initReveal() {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(".section");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  targets.forEach((target) => {
    target.classList.add("reveal");
    target
      .querySelectorAll(".list > li, .pill-list > li, .project-card, .cert-card, .contact-card, .gh-card")
      .forEach((item, i) => {
        item.classList.add("stagger");
        // Cap the delay so long lists don't keep the last items waiting.
        item.style.setProperty("--stagger-index", String(Math.min(i, 12)));
      });
    observer.observe(target);
  });
  document.documentElement.classList.add("has-reveal");
}

// Count the numeric hero metrics up from zero, keeping their original text format.
function initCountUp() {
  if (prefersReducedMotion) return;
  document.querySelectorAll(".impact-strip dt").forEach((el) => {
    const text = el.textContent.trim();
    // Only plain counts like "13,000+" or "50%"; ranges such as "3-5s" stay static.
    const match = text.match(/^([\d,]+)([+%]?)$/);
    if (!match) return;
    const target = Number(match[1].replace(/,/g, ""));
    const suffix = match[2];
    const duration = 1400;
    let start;
    el.setAttribute("aria-label", text);
    const step = (now) => {
      start ??= now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = `${Math.round(target * eased).toLocaleString("en-US")}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

// Subtle 3D tilt that follows the pointer on featured cards (mouse/pen only).
function initTilt() {
  if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const maxTilt = 4;
  document.querySelectorAll(".project-card, .cert-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-y * maxTilt).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(x * maxTilt).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    });
  });
}

// Move a soft spotlight with the pointer inside cards.
function initSpotlight() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".list > li, .project-card, .cert-card, .contact-card, .gh-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--spot-x");
      card.style.removeProperty("--spot-y");
    });
  });
}

initReveal();
initSpotlight();
initCountUp();
initTilt();

// GitHub contribution calendar, drawn in the site's own colors.
// Primary source: /data/github-contributions.json, generated by the Pages workflow
// (tools/fetch-github-contributions.mjs) on every deploy and once a day.
// Fallback (local preview, first deploy): a public CORS-enabled contributions API.
// If both fail, the section just keeps the "View profile" link.
const GITHUB_DATA_URL = "/data/github-contributions.json";
const GITHUB_API = "https://github-contributions-api.jogruber.de/v4/";

async function loadGitHubContributions(user) {
  const sources = [GITHUB_DATA_URL, `${GITHUB_API}${encodeURIComponent(user)}?y=last`];
  for (const url of sources) {
    try {
      const response = await fetch(url);
      if (!response.ok) continue;
      const data = await response.json();
      if (Array.isArray(data.contributions) && data.contributions.length) return data;
    } catch {
      // Try the next source.
    }
  }
  return null;
}

function renderGitHubCalendar() {
  const calendar = document.querySelector("[data-github-calendar]");
  const data = calendar?.githubData;
  if (!data) return;

  const locale = currentLanguage === "es" ? "es-CO" : "en-US";
  const total = data.total.lastYear.toLocaleString(locale);
  const grid = calendar.querySelector("[data-github-grid]");
  const totalEl = document.querySelector("[data-github-total]");

  totalEl.textContent = interpolate(getMessage("github.total"), { count: total });
  grid.setAttribute("aria-label", interpolate(getMessage("github.gridLabel"), { count: total }));

  const cells = [];
  // Pad the first week so each column runs Sunday to Saturday.
  const firstDay = new Date(`${data.contributions[0].date}T00:00:00`).getDay();
  for (let i = 0; i < firstDay; i += 1) cells.push('<span class="gh-cell gh-cell--empty"></span>');
  data.contributions.forEach(({ date, count, level }) => {
    const label = interpolate(getMessage("github.day"), {
      count: count.toLocaleString(locale),
      date: new Date(`${date}T00:00:00`).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" }),
    });
    cells.push(`<span class="gh-cell gh-level-${level}" title="${label}"></span>`);
  });
  grid.innerHTML = cells.join("");
}

async function initGitHubCalendar() {
  const calendar = document.querySelector("[data-github-calendar]");
  if (!calendar) return;
  const data = await loadGitHubContributions(calendar.getAttribute("data-github-user"));
  if (!data) return;
  calendar.githubData = data;
  renderGitHubCalendar();
  calendar.hidden = false;
  document.querySelector("[data-github-total]").hidden = false;
  document.querySelector("[data-github-legend]").hidden = false;
  // On narrow screens, start scrolled to the most recent weeks.
  calendar.scrollLeft = calendar.scrollWidth;
}

// Open images marked with data-lightbox in an in-page viewer instead of a new tab.
// Without JS (or without <dialog> support) the link still opens the image directly.
function initLightbox() {
  const triggers = document.querySelectorAll("[data-lightbox]");
  if (!triggers.length || typeof HTMLDialogElement !== "function") return;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML = `
    <button class="lightbox__close" type="button" data-lightbox-close>
      <span aria-hidden="true">✕</span>
    </button>
    <div class="lightbox__body"><img class="lightbox__img" alt="" /></div>`;
  document.body.appendChild(dialog);
  const img = dialog.querySelector(".lightbox__img");
  const closeBtn = dialog.querySelector("[data-lightbox-close]");

  const close = () => dialog.close();
  closeBtn.addEventListener("click", close);
  // Clicking the dark backdrop (the dialog itself, not its content) closes it.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener("close", () => document.documentElement.classList.remove("has-lightbox"));

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const source = trigger.querySelector("img");
      img.src = trigger.getAttribute("href");
      img.alt = source ? source.alt : "";
      closeBtn.setAttribute("aria-label", getMessage("lightbox.close"));
      dialog.setAttribute("aria-label", getMessage("lightbox.label"));
      document.documentElement.classList.add("has-lightbox");
      dialog.showModal();
      closeBtn.focus();
    });
  });
}

initGitHubCalendar();
initLightbox();

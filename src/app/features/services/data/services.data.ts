import {
  ServiceCategoryOption,
  ServiceEngagementModel,
  ServiceOffering,
  ServiceProcessStep,
  ServicesCtaContent,
  ServicesHeroContent,
} from '../models/services.model';

export const SERVICES_HERO_CONTENT: ServicesHeroContent = {
  eyebrow: 'Servicios de Ingeniería · Project NOVA & BridgeByte',
  title: 'Soluciones de software, arquitectura y automatización construidas para operar en producción',
  subtitle:
    'Desarrollo Full Stack y Backend con .NET y Angular, pipelines ETL en Python y SQL Server, modernización de sistemas y consultoría técnica bajo el enfoque Documentation First de BBEF.',
  metrics: [
    { label: 'Experiencia acumulada', value: '5+ años' },
    { label: 'Foco principal', value: '.NET · SQL · Angular' },
    { label: 'Estándar de entrega', value: 'BBEF / Doc-First' },
  ],
};

export const SERVICE_CATEGORIES: ServiceCategoryOption[] = [
  { id: 'all', label: 'Todos los servicios' },
  { id: 'software-development', label: 'Desarrollo de software' },
  { id: 'architecture', label: 'Arquitectura' },
  { id: 'consulting', label: 'Consultoría' },
  { id: 'digital-transformation', label: 'Transformación digital' },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'full-stack-backend-development',
    category: 'software-development',
    categoryLabel: 'Desarrollo de software',
    title: 'Desarrollo de aplicaciones web y servicios Backend',
    summary:
      'Construcción de APIs, servicios empresariales y aplicaciones web modernas con foco en mantenibilidad, reglas de negocio claras y bases de datos relacionales confiables.',
    idealFor: 'Equipos y empresas que necesitan lanzar o extender módulos críticos de negocio sin deuda técnica innecesaria.',
    deliverables: [
      'Servicios backend y APIs estructuradas en .NET / C# o PHP (Laravel)',
      'Interfaces web responsivas con Angular, TypeScript y Tailwind CSS',
      'Modelado relacional, consultas optimizadas y control de acceso en SQL Server',
    ],
    stack: ['C#', '.NET', 'SQL Server', 'Angular', 'TypeScript', 'Laravel'],
    featured: true,
  },
  {
    id: 'system-architecture-design',
    category: 'architecture',
    categoryLabel: 'Arquitectura',
    title: 'Diseño de arquitectura y estructuración modular',
    summary:
      'Definición de fronteras de dominio, organización de capas, esquemas de datos y flujos de integración pensados para crecer de forma ordenada.',
    idealFor: 'Productos en etapa de crecimiento o sistemas que requieren orden estructural antes de escalar funcionalidades.',
    deliverables: [
      'Diseño de arquitectura por módulos/dominios y separación de responsabilidades',
      'Estrategia de datos, contratos de integración y lineamientos de configuración',
      'Documentación técnica clara (ADRs, diagramas de flujo y estándares de código)',
    ],
    stack: ['.NET Architecture', 'SQL Server', 'REST APIs', 'Docker', 'Git'],
    featured: true,
  },
  {
    id: 'technical-consulting-code-review',
    category: 'consulting',
    categoryLabel: 'Consultoría',
    title: 'Consultoría técnica, diagnóstico y acompañamiento',
    summary:
      'Revisión de cuellos de botella, auditoría de flujos críticos, apoyo en integración de módulos y guía técnica práctica para equipos en marcha.',
    idealFor: 'Equipos que enfrentan incidencias recurrentes, procesos lentos o onboarding complejo en módulos existentes.',
    deliverables: [
      'Diagnóstico técnico de rendimiento, consultas SQL o flujos de datos',
      'Acompañamiento en implementación, pruebas y resolución de bloqueos',
      'Documentación de hallazgos y plan de acción priorizado',
    ],
    stack: ['SQL Server Profiling', 'Python', '.NET', 'Azure DevOps', 'Code Review'],
  },
  {
    id: 'etl-and-digital-transformation',
    category: 'digital-transformation',
    categoryLabel: 'Transformación digital',
    title: 'Automatización ETL y modernización de procesos',
    summary:
      'Reemplazo de tareas manuales y hojas dispersas por flujos automatizados de extracción, transformación y carga, junto con migración gradual de sistemas heredados.',
    idealFor: 'Operaciones que consolidan información de múltiples fuentes o mantienen procesos críticos en herramientas legadas.',
    deliverables: [
      'Pipelines ETL automatizados con validación de datos y trazabilidad',
      'Integración de archivos estructurados, fuentes externas y tablas SQL',
      'Migración incremental de módulos legados hacia arquitecturas actuales',
    ],
    stack: ['Python', 'Pandas', 'SQL Server', 'ETL Pipelines', 'Automatización'],
    featured: true,
  },
];

export const SERVICE_PROCESS_STEPS: ServiceProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Levantamiento y diagnóstico',
    description:
      'Analizamos el contexto real, las reglas de negocio, el estado del código o datos actuales y los criterios de éxito antes de proponer cambios.',
    output: 'Alcance claro y prioridades acordadas',
  },
  {
    stepNumber: '02',
    title: 'Arquitectura y documentación base',
    description:
      'Definimos la estructura técnica, el modelo de datos y los acuerdos clave bajo el principio Documentation First para evitar improvisaciones.',
    output: 'Especificación técnica y plan de ejecución',
  },
  {
    stepNumber: '03',
    title: 'Implementación incremental',
    description:
      'Desarrollamos por incrementos verificables, con commits claros, pruebas funcionales y avances visibles en cada etapa.',
    output: 'Funcionalidades listas y probadas',
  },
  {
    stepNumber: '04',
    title: 'Validación y entrega ordenada',
    description:
      'Verificamos el comportamiento en escenarios reales, documentamos lo construido y entregamos con claridad para facilitar su operación futura.',
    output: 'Entrega documentada y lista para operar',
  },
];

export const SERVICE_ENGAGEMENT_MODELS: ServiceEngagementModel[] = [
  {
    id: 'project-based',
    title: 'Por proyecto / alcance definido',
    badge: 'Entrega por hitos',
    description:
      'Ideal para construir un módulo, un pipeline ETL o una aplicación web con objetivos, entregables y cronograma bien delimitados.',
    highlights: [
      'Alcance y entregables definidos desde el inicio',
      'Avances por hitos con revisión continua',
      'Documentación técnica de entrega incluida',
    ],
    recommendedFor: 'Nuevos módulos, automatizaciones ETL o migraciones acotadas',
  },
  {
    id: 'technical-advisory',
    title: 'Consultoría y acompañamiento puntual',
    badge: 'Enfoque resolutivo',
    description:
      'Pensado para resolver problemas específicos de arquitectura, rendimiento SQL, estructura de código o toma de decisiones técnicas.',
    highlights: [
      'Diagnóstico directo sin sobrecarga operativa',
      'Recomendaciones accionables y priorizadas',
      'Acompañamiento a desarrolladores o líderes técnicos',
    ],
    recommendedFor: 'Auditorías técnicas, desbloqueo de incidencias y diseño inicial',
  },
  {
    id: 'ongoing-collaboration',
    title: 'Colaboración continua / soporte técnico',
    badge: 'Ritmo sostenido',
    description:
      'Adecuado cuando el producto o la operación requiere evolución constante, mejoras iterativas y soporte técnico recurrente.',
    highlights: [
      'Priorización continua según necesidades del negocio',
      'Estándares consistentes de código y control de versiones',
      'Comunicación directa y trazabilidad de cambios',
    ],
    recommendedFor: 'Productos activos, plataformas en evolución y mantenimiento evolutivo',
  },
];

export const SERVICES_CTA_CONTENT: ServicesCtaContent = {
  title: '¿Tienes un sistema, flujo de datos o producto por construir?',
  description:
    'Revisemos el contexto de tu proyecto y definamos el siguiente paso técnico con claridad, sin rodeos ni promesas infladas.',
  primaryLabel: 'Ir a contacto',
  primaryRoute: '/contact',
  secondaryLabel: 'Ver proyectos en portafolio',
  secondaryRoute: '/portfolio',
};
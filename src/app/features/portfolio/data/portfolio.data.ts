import {
  PortfolioCtaContent,
  PortfolioHeroContent,
  PortfolioProject,
  ProjectCategoryOption,
} from '../models/portfolio.model';

export const PORTFOLIO_HERO_CONTENT: PortfolioHeroContent = {
  eyebrow: 'Portafolio de Ingeniería · BridgeByte Technologies',
  title: 'Sistemas reales diseñados con rigor arquitectónico y enfoque en negocio.',
  subtitle:
    'Selección de plataformas web, servicios backend multi-tenant, flujos ETL automatizados y soluciones empresariales desarrolladas con .NET, SQL Server, Python, PHP/Laravel y Angular.',
  metrics: [
    { label: 'Proyectos y casos documentados', value: '7' },
    { label: 'Repositorios públicos en GitHub', value: '4' },
    { label: 'Países atendidos en onboarding', value: '7' },
  ],
};

export const PORTFOLIO_CATEGORIES: ProjectCategoryOption[] = [
  { id: 'all', label: 'Todos' },
  { id: 'fullstack', label: 'Full Stack & Web' },
  { id: 'backend', label: 'Backend & Enterprise' },
  { id: 'data-etl', label: 'Data & ETL' },
  { id: 'mobile', label: 'Mobile' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'project-nova',
    slug: 'project-nova-jcjoaquin',
    title: 'Project NOVA (jcjoaquin)',
    subtitle: 'Plataforma web personal y arquitectura frontend con Angular 21 SSG',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Web',
    status: 'in-progress',
    statusLabel: 'En desarrollo activo',
    visibility: 'public-repo',
    visibilityLabel: 'Repositorio público',
    role: 'Arquitecto y Desarrollador Full Stack',
    organization: 'BridgeByte Technologies · Marca Personal',
    period: '2026',
    featured: true,
    summary:
      'Sitio web profesional y plataforma de marca personal construida bajo el BridgeByte Engineering Framework (BBEF) con prerenderizado estático (SSG) y sistema de diseño propio.',
    problem:
      'Se requería una plataforma rápida, indexable por buscadores y mantenible a largo plazo que reflejara estándares reales de ingeniería documental, control de versiones y diseño consistente.',
    solution:
      'Se diseñó una arquitectura modular orientada a features en Angular 21 con prerenderizado estático, tokens semánticos en Tailwind CSS v4 (NOVA Design System) con soporte Light/Dark y trazabilidad documental por sprints.',
    architectureHighlights: [
      'Arquitectura standalone por dominios (home, about, portfolio, services, blog, resume, contact) con carga diferida y rutas prerenderizadas (SSG).',
      'Sistema de tokens semánticos en Tailwind CSS v4 (@theme) con soporte nativo para modo claro y oscuro sin duplicación de estilos.',
      'Integración SSR-safe de componentes interactivos mediante afterNextRender y gestión reactiva con Angular Signals.',
      'Gobernanza técnica bajo estándares BBEF (control de versiones semántico, ramas feature/develop y documentación sincronizada).',
    ],
    outcomes: [
      'Generación de rutas estáticas limpias con metadatos SEO y Open Graph específicos por sección.',
      'Base escalable preparada para incorporar blog técnico en Markdown y generación de currículum.',
    ],
    stack: ['Angular 21', 'TypeScript', 'Tailwind CSS v4', 'Flowbite', 'Angular SSG', 'Git'],
    repoUrl: 'https://github.com/JCJOAQUIN/josecarlos-website',
  },
  {
    id: 'rentflow-platform',
    slug: 'rentflow-rental-management-platform',
    title: 'RentFlow · Rental Management Platform',
    subtitle: 'Plataforma backend multi-tenant para administración de rentas e inmuebles',
    category: 'backend',
    categoryLabel: 'Backend & Enterprise',
    status: 'in-progress',
    statusLabel: 'En desarrollo (WIP)',
    visibility: 'public-repo',
    visibilityLabel: 'Repositorio público',
    role: 'Desarrollador Backend',
    organization: 'Proyecto de Arquitectura Backend',
    period: '2026',
    featured: true,
    summary:
      'API y núcleo backend multi-inquilino construido con .NET, C# y SQL Server para gestionar propiedades, contratos, pagos y aislamiento seguro de datos por organización.',
    problem:
      'Los sistemas de gestión de arrendamientos requieren aislar estrictamente la información entre distintos administradores o inmobiliarias sin multiplicar instancias de infraestructura.',
    solution:
      'Implementación de una arquitectura backend modular en .NET con soporte multi-tenant, autenticación basada en tokens JWT, persistencia relacional en SQL Server y despliegue contenedorizado con Docker.',
    architectureHighlights: [
      'Diseño multi-tenant con resolución de contexto de inquilino y separación lógica de registros por organización.',
      'Autenticación y control de acceso basado en roles mediante JWT (JSON Web Tokens).',
      'Modelado relacional en SQL Server optimizado para ciclos de facturación, contratos y estados de cuenta.',
      'Entorno reproducible de ejecución y base de datos mediante Docker.',
    ],
    outcomes: [
      'Estructura base extensible para múltiples organizaciones sobre una misma instancia de API.',
      'Repositorio abierto como muestra de arquitectura limpia en el ecosistema .NET.',
    ],
    stack: ['C#', '.NET', 'SQL Server', 'Docker', 'JWT', 'REST API', 'Angular', 'Tailwind CSS', 'Git', 'Docker Compose'],
    repoUrl: 'https://github.com/JCJOAQUIN/rental-management-platform',
  },
  {
    id: 'etl-python-sqlserver',
    slug: 'etl-pipeline-python-sqlserver',
    title: 'Automatización de Flujos ETL con Python y SQL Server',
    subtitle: 'Pipeline de extracción, limpieza, transformación y carga para operación empresarial',
    category: 'data-etl',
    categoryLabel: 'Data & ETL',
    status: 'completed',
    statusLabel: 'Completado',
    visibility: 'sanitized-repo',
    visibilityLabel: 'Repo público (datos sanitizados)',
    role: 'Desarrollador de Datos & Python',
    organization: 'TESIS IT & AUTOMATION · Sector Agroindustrial',
    period: 'Experiencia Profesional',
    featured: true,
    summary:
      'Sistema automatizado desarrollado en Python y SQL Server en TESIS IT & AUTOMATION para un cliente del sector agroindustrial, orientado a extraer, depurar y consolidar datos operativos.',
    problem:
      'La consolidación manual de información operativa generaba retrasos, inconsistencias de formato y alta propensión a errores en los procesos de datos.',
    solution:
      'Se construyó un flujo ETL automatizado en Python encargado de validar esquemas, limpiar y transformar registros, y cargar datos estructurados en SQL Server.',
    architectureHighlights: [
      'Extracción automatizada de datos operativos y validación previa de integridad en Python.',
      'Limpieza, normalización y transformación de registros antes de su persistencia.',
      'Carga estructurada hacia SQL Server con trazabilidad y control de ejecución.',
    ],
    outcomes: [
      'Automatización del flujo ETL para operación empresarial con menor intervención manual.',
      'Mayor consistencia de datos en SQL Server para su consulta y explotación.',
    ],
    stack: ['Python', 'SQL Server', 'Pandas', 'ETL', 'SQL', 'Postman', 'Git'],
    repoUrl: 'https://github.com/JCJOAQUIN/etl-pipeline-python-sqlserver',
    confidentialityNote:
      'Nota de confidencialidad: Por acuerdos de privacidad empresarial, la identidad del cliente final se mantiene reservada y el repositorio público conserva únicamente la arquitectura del pipeline con datos sanitizados.',
  },
  {
    id: 'fortia-hr-payroll',
    slug: 'fortia-rrhh-software-nomina-vacaciones',
    title: 'Fortia RRHH Software · Nómina y Vacaciones Multi-País',
    subtitle: 'Desarrollo para empresas nacionales, Vacaciones en 7 países y apoyo a QA',
    category: 'backend',
    categoryLabel: 'Backend & Enterprise',
    status: 'enterprise',
    statusLabel: 'Producción Empresarial',
    visibility: 'private-enterprise',
    visibilityLabel: 'Software comercial privado',
    role: 'Desarrollador Backend .NET · Empresas Nacionales, Vacaciones y QA',
    organization: 'Fortia Technology · Fortia RRHH Software',
    period: 'Experiencia Corporativa',
    featured: true,
    summary:
      'Desarrollo backend en Fortia RRHH Software (Fortia Technology), participando en desarrollos para empresas nacionales (incluyendo Nómina y optimización de asignación de URLs), el módulo de Vacaciones con onboarding para 7 países y apoyo al equipo de testing.',
    problem:
      'La operación de Recursos Humanos, Nómina y Vacaciones en organizaciones de gran escala exige reglas de negocio confiables, procesos ágiles en distintos países y validación rigurosa ante cambios frecuentes.',
    solution:
      'Desarrollo y mantenimiento de servicios backend en C# / .NET Core con Dapper y Entity Framework sobre SQL Server, atendiendo requerimientos de empresas nacionales y del módulo de Nómina, desarrollos en el módulo de Vacaciones (con onboarding para 7 países) y pruebas de calidad.',
    architectureHighlights: [
      'Empresas nacionales y Nómina: participación en desarrollo de producto y optimización de flujos, reduciendo en 80% los tiempos de asignación de URLs.',
      'Módulo de Vacaciones: desarrollo en el módulo y proyectos derivados, realizando el onboarding técnico para clientes en 7 países.',
      'Calidad y testing: apoyo al equipo de testing probando y validando cambios realizados por otros equipos de desarrollo.',
      'Gestión y despliegue colaborativo sobre SQL Server, Azure DevOps y TFS.',
    ],
    outcomes: [
      'Reducción del 80% en tiempos de asignación de URLs en desarrollos para empresas nacionales.',
      'Onboarding técnico para clientes en 7 países dentro del módulo de Vacaciones y soporte continuo a pruebas de calidad.',
    ],
    stack: ['C#', '.NET Core', 'SQL Server', 'JavaScript' , 'Dapper', 'Entity Framework', 'Azure DevOps', 'TFS', 'Telerik UI for ASP.NET Core', 'KENDO UI for ASP.NET Core'],
    referenceUrl: 'https://fortia.com.mx',
    referenceLabel: 'Sitio institucional de Fortia',
    confidentialityNote:
      'Software propietario comercial: Fortia RRHH Software es una plataforma comercial privada de Fortia Technology; tanto el código como la información de clientes están protegidos por confidencialidad.',
  },
  {
    id: 'control-empleados-freelance',
    slug: 'control-empleados-web-system',
    title: 'Sistema Web de Control de Empleados',
    subtitle: 'Aplicación de gestión administrativa de personal desarrollada como Freelance',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Web',
    status: 'completed',
    statusLabel: 'Completado',
    visibility: 'public-repo',
    visibilityLabel: 'Repositorio público',
    role: 'Desarrollador Full Stack Freelance',
    organization: 'Desarrollo Independiente',
    period: 'Proyecto Freelance',
    featured: false,
    summary:
      'Sistema web desarrollado a medida para administrar expedientes de empleados, registros operativos y control interno de personal.',
    problem:
      'La gestión descentralizada de datos de empleados dificultaba consultar información actualizada y mantener un control ordenado del personal.',
    solution:
      'Desarrollo de una aplicación web estructurada para el alta, consulta, actualización y administración centralizada de colaboradores con interfaz clara y operativa.',
    architectureHighlights: [
      'Operaciones CRUD completas con validación de datos y organización modular.',
      'Interfaz responsiva orientada a uso administrativo diario.',
      'Estructura de base de datos relacional para mantener integridad en registros de personal.',
    ],
    outcomes: [
      'Centralización de la información del personal en una sola herramienta accesible.',
      'Código fuente disponible en GitHub como referencia de desarrollo independiente.',
    ],
    stack: ['PHP', 'Tailwind CSS', 'JavaScript', 'SQL', 'Git'],
    repoUrl: 'https://github.com/JCJOAQUIN/ControlEmpleados',
  },
  {
    id: 'pantiger-mvc-migration',
    slug: 'pantiger-legacy-to-mvc-migration',
    title: 'Migración de Sistemas Legados a Arquitectura MVC',
    subtitle: 'Modernización colaborativa de módulos empresariales con PHP (Laravel) y SQL',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Web',
    status: 'enterprise',
    statusLabel: 'Completado (Privado)',
    visibility: 'private-enterprise',
    visibilityLabel: 'Proyecto privado · Fuera de línea',
    role: 'Desarrollador Colaborador',
    organization: 'Soluciones Empresariales Pantiger y Asociados S.A. de C.V.',
    period: 'Experiencia Corporativa',
    featured: false,
    summary:
      'Colaboración en equipo para migrar y reestructurar funcionalidades de sistemas legados hacia una arquitectura moderna bajo el patrón Modelo-Vista-Controlador con PHP (Laravel) y SQL.',
    problem:
      'El código legado acoplado dificultaba la corrección de incidencias, la escalabilidad funcional y el mantenimiento continuo de los módulos internos.',
    solution:
      'Participación en la refactorización progresiva hacia Laravel, separando lógica de negocio, acceso a datos y vistas para mejorar la legibilidad y extensibilidad del sistema.',
    architectureHighlights: [
      'Separación de responsabilidades bajo arquitectura MVC en PHP (Laravel).',
      'Integración y adecuación de consultas relacionales en SQL manteniendo compatibilidad con datos existentes.',
      'Trabajo colaborativo en la transición ordenada de módulos críticos sin interrumpir la operación.',
    ],
    outcomes: [
      'Código más limpio, modular y fácil de mantener para el equipo de desarrollo.',
      'Reducción del acoplamiento técnico heredado de la plataforma anterior.',
    ],
    stack: ['PHP', 'Laravel', 'SQL', 'MVC', 'Git', 'JavaScript', 'Tailwind CSS', 'jQuery', 'AJAX', 'Bootstrap'],
    confidentialityNote:
      'Proyecto privado corporativo: El sistema ya no se encuentra desplegado en línea por decisión de la organización; se documenta como experiencia de arquitectura y refactorización.',
  },
  {
    id: 'mobile-attendance-app',
    slug: 'android-attendance-tracking-app',
    title: 'Aplicación Móvil de Control de Asistencia',
    subtitle: 'Proyecto de Residencia Profesional y Titulación · App Android con SQLite',
    category: 'mobile',
    categoryLabel: 'Mobile',
    status: 'completed',
    statusLabel: 'Completado (Residencia y Titulación)',
    visibility: 'local-mobile',
    visibilityLabel: 'Entregable móvil Android',
    role: 'Desarrollador Móvil · Residencia Profesional y Titulación',
    organization: 'Residencia Profesional y Proyecto de Titulación · ITSJC',
    period: 'Residencia y Titulación',
    featured: false,
    summary:
      'Aplicación móvil nativa desarrollada en Java y XML con base de datos local SQLite para el control de asistencia, concebida y sustentada como proyecto de Residencia Profesional y Titulación.',
    problem:
      'Se necesitaba una herramienta móvil confiable para registrar y administrar asistencias con persistencia local en el dispositivo.',
    solution:
      'Desarrollo de una aplicación Android nativa con Java, layouts XML y almacenamiento local en SQLite para gestión ágil de registros de asistencia.',
    architectureHighlights: [
      'Aplicación Android nativa construida con Java y XML.',
      'Persistencia local estructurada mediante SQLite.',
      'Flujo de registro y consulta de asistencias orientado a uso práctico en dispositivo móvil.',
    ],
    outcomes: [
      'Proyecto culminado y validado tanto en Residencia Profesional como en proceso de Titulación.',
      'Aplicación compilada/instalable en dispositivos Android.',
    ],
    stack: ['Java', 'Android SDK', 'XML', 'SQLite'],
  },
];

export const PORTFOLIO_CTA_CONTENT: PortfolioCtaContent = {
  title: '¿Buscas un desarrollador con experiencia en sistemas reales y arquitectura limpia?',
  description:
    'Puedo aportar en desarrollo backend con .NET y SQL Server, automatización de datos con Python o soluciones web full stack mantenibles.',
  primaryLabel: 'Ver servicios y capacidades',
  primaryRoute: '/services',
  secondaryLabel: 'Iniciar conversación',
  secondaryRoute: '/contact',
};
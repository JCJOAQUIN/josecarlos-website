import {
  AboutCtaContent,
  AboutHeroContent,
  EngineeringPrinciple,
  TimelineEntry,
} from '../models/about.model';

export const ABOUT_HERO_CONTENT: AboutHeroContent = {
  badge: 'Sobre mí · Ingeniería de Software',
  title: 'Desarrollador Full Stack con enfoque en',
  highlight: '.NET y SQL Server',
  lead: 'Ingeniero en Sistemas Computacionales titulado con más de 5 años de experiencia en desarrollo y mantenimiento de software web, APIs REST, SQL Server y flujos ETL.',
  paragraphs: [
    'He trabajado en plataformas de RH y nómina, migración de sistemas legacy a arquitectura MVC, automatización de procesos de datos con Python y SQL Server, y desarrollo web Full Stack con .NET/C#, PHP/Laravel, JavaScript, jQuery y Angular.',
    'Complemento el desarrollo con pruebas de APIs (Postman), entornos contenerizados con Docker / Docker Compose, control de versiones en Git / Azure DevOps y documentación técnica y funcional clara.',
  ],
  focusAreas: [
    {
      label: 'Backend & APIs',
      value: 'C#, .NET (Framework & Core), ASP.NET, Web API REST, Entity Framework, Dapper, PHP & Laravel',
    },
    {
      label: 'Frontend Web',
      value: 'JavaScript, jQuery, TypeScript, Angular (16–21), Tailwind CSS, Flowbite UI, Bootstrap, AJAX & Kendo UI',
    },
    {
      label: 'Bases de Datos & ETL',
      value: 'SQL Server (T-SQL, SPs, vistas, índices, optimización), MySQL, SQLite y flujos ETL con Python',
    },
  ],
  location: 'Cosoleacaque, Veracruz, México · Presencial / Remoto / Híbrido',
  availability: 'Disponibilidad inmediata',
};

export const ABOUT_TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'exp-freelance',
    category: 'experience',
    period: 'Enero 2025 – Presente',
    title: 'Desarrollador Full Stack',
    organization: 'Freelance / Autónomo',
    summary:
      'Desarrollo de soluciones Full Stack desde el modelado hasta la implementación de interfaces web, contenedores y documentación.',
    highlights: [
      'Implementación de interfaces con Angular y funcionalidades web con .NET/C#, JavaScript y tecnologías del ecosistema frontend según cada proyecto.',
      'Entornos contenerizados con Docker y Docker Compose para estandarizar desarrollo, QA y producción.',
      'Levantamiento de requerimientos, documentación técnica/funcional, soporte y trato directo con clientes.',
    ],
    stack: ['Angular', '.NET / C#', 'JavaScript', 'Docker', 'Docker Compose', 'SQL Server'],
  },
  {
    id: 'exp-tesis-it',
    category: 'experience',
    period: 'Agosto 2025 – Noviembre 2025',
    title: 'Desarrollador de Software',
    organization: 'Tesis IT & Automation',
    summary:
      'Integración de datos con Python, consumo de APIs externas y optimización de bases de datos en SQL Server.',
    highlights: [
      'Desarrollo de procesos de integración de datos en Python consumiendo APIs de fuentes externas.',
      'Diseño y optimización de consultas, Stored Procedures, vistas y análisis de rendimiento en SQL Server.',
      'Creación y optimización de flujos ETL de extracción y transformación centralizados en SQL Server, junto con documentación técnica.',
    ],
    stack: ['Python', 'SQL Server', 'T-SQL', 'ETL', 'REST APIs'],
  },
  {
    id: 'exp-fortia',
    category: 'experience',
    period: 'Abril 2023 – Diciembre 2024',
    title: 'Desarrollador .NET / JavaScript',
    organization: 'Fortia Technology S.A. de C.V.',
    summary:
      'Desarrollo y mantenimiento de plataformas de RH y Nómina, integraciones con servicios/APIs y soporte técnico avanzado.',
    highlights: [
      'Módulos y servicios en .NET (C#, ASP.NET, .NET Core), SQL Server, Dapper, Entity Framework y Kendo UI.',
      'Integración interna y con terceros mediante middleware, Web API y REST; pruebas de endpoints en Postman.',
      'Trabajo bajo Scrum con Azure DevOps y Git, onboarding internacional (7 países) y documentación de requerimientos, diseño, casos de uso y guías.',
    ],
    stack: ['C#', '.NET / .NET Core', 'SQL Server', 'Entity Framework', 'Dapper', 'JavaScript', 'Kendo UI', 'Azure DevOps'],
  },
  {
    id: 'exp-pantiger',
    category: 'experience',
    period: 'Noviembre 2021 – Diciembre 2022',
    title: 'Desarrollador Full Stack',
    organization: 'Soluciones Empresariales Pantiger y Asociados S.A. de C.V.',
    summary:
      'Colaboración en la migración de un sistema legacy a arquitectura MVC moderna y optimización web y de base de datos.',
    highlights: [
      'Colaboración en la migración de sistema legacy hacia una arquitectura MVC enfocada en rendimiento y estabilidad.',
      'Interfaces dinámicas con JavaScript, Tailwind CSS, AJAX y PHP (Laravel).',
      'Optimización de lógica backend y consultas SQL logrando una reducción del 70% en incidencias de soporte para más de 300 usuarios activos.',
    ],
    stack: ['PHP', 'Laravel', 'JavaScript', 'Tailwind CSS', 'AJAX', 'SQL'],
  },
  {
    id: 'exp-pcsystems',
    category: 'experience',
    period: 'Agosto 2019 – Enero 2020',
    title: 'Desarrollador de Aplicación Móvil (Prácticas Profesionales)',
    organization: 'PCSystems S.A. de C.V.',
    summary:
      'Desarrollo e implementación de aplicación móvil de control de asistencia para operación interna.',
    highlights: [
      'Sistema móvil de control de asistencia con Java, XML y SQLite utilizado por más de 15 empleados.',
      'Digitalización del registro de asistencia y apoyo al seguimiento de horas extra para reducir errores en cálculo de nómina.',
      'Participación en planeación, codificación, despliegue y soporte.',
    ],
    stack: ['Java', 'XML', 'SQLite'],
  },
  {
    id: 'edu-itsjc',
    category: 'education',
    period: 'Agosto 2015 – Enero 2020',
    title: 'Ingeniería en Sistemas Computacionales',
    organization: 'Instituto Tecnológico Superior de Jesús Carranza',
    summary: 'Formación profesional en ingeniería de software y sistemas con Título y Cédula Profesional.',
    highlights: [
      'Ingeniero en Sistemas Computacionales titulado con cédula profesional.',
      'Bases sólidas en modelado de datos, desarrollo de software, redes y arquitectura de sistemas.',
    ],
    stack: ['Ingeniería de Software', 'Bases de Datos', 'SQL', 'Programación'],
  },
  {
    id: 'cert-elash',
    category: 'certification',
    period: 'Idioma e Inglés Técnico',
    title: 'Inglés B1 – Intermedio (ELASH II) y Certificaciones Técnicas',
    organization: 'The College Board · Microsoft Learn / freeCodeCamp / Cisco / CódigoFacilito',
    summary:
      'Certificación ELASH II nivel B1 por The College Board y formación continua en C#, Python, JavaScript y diseño web.',
    highlights: [
      'Español nativo e Inglés B1 – Intermedio (The College Board, ELASH II).',
      'Free Foundational C# with Microsoft Certification (freeCodeCamp & Microsoft Learn) y Fundamentos de Python 1 (Cisco Networking Academy & Python Institute).',
      'Responsive Web Design (freeCodeCamp, julio 2024) y Curso profesional de JavaScript (CódigoFacilito, noviembre 2023).',
    ],
    stack: ['C#', 'Python', 'JavaScript', 'HTML / CSS', 'Inglés B1'],
  },
];

export const ABOUT_PRINCIPLES: EngineeringPrinciple[] = [
  {
    id: 'prin-01',
    code: '01',
    title: 'Datos e Integridad Primero',
    description:
      'Modelado relacional claro, consultas T-SQL optimizadas y flujos ETL confiables para que la información sea consistente y fácil de consultar.',
  },
  {
    id: 'prin-02',
    code: '02',
    title: 'Arquitectura Limpia y Mantenible',
    description:
      'Código estructurado y desacoplado en .NET, APIs REST y frontend moderno, priorizando mantenibilidad y validación funcional con QA.',
  },
  {
    id: 'prin-03',
    code: '03',
    title: 'Documentación y Trazabilidad',
    description:
      'Especificaciones técnicas, casos de uso, guías y control de versiones ordenado para facilitar el trabajo en equipo y el soporte.',
  },
  {
    id: 'prin-04',
    code: '04',
    title: 'Entrega Continua y Pruebas',
    description:
      'Validación de endpoints y escenarios de error, entornos reproducibles con Docker y prerenderizado SSG para una experiencia web rápida.',
  },
];

export const ABOUT_CTA_CONTENT: AboutCtaContent = {
  eyebrow: 'Siguiente paso',
  title: '¿Hablamos sobre tu próximo proyecto o vacante Full Stack / .NET?',
  description:
    'Revisa mis proyectos o ponte en contacto para conversar sobre desarrollo web, APIs, SQL Server o automatización de datos.',
  primaryAction: {
    label: 'Ver Portafolio',
    route: '/portfolio',
  },
  secondaryAction: {
    label: 'Contactar',
    route: '/contact',
  },
};

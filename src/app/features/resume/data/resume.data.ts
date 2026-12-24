import {
  ResumeCertificationItem,
  ResumeCtaContent,
  ResumeEducationItem,
  ResumeExperienceItem,
  ResumeHeroContent,
  ResumeSkillGroup,
  ResumeCourseItem,
} from '../models/resume.model';

export const RESUME_HERO_CONTENT: ResumeHeroContent = {
  eyebrow: 'Currículum y Credenciales · Project NOVA',
  name: 'José Carlos Joaquín Vázquez',
  roleTitle: 'Full Stack & Backend Software Engineer (.NET · SQL Server · Python ETL · Angular)',
  location: 'Veracruz, México · Disponible para proyectos, consultoría técnica y oportunidades laborales.',
  summary:
    'Ingeniero en Sistemas Computacionales con más de 5 años de experiencia construyendo servicios backend, soluciones web, pipelines ETL y modernización de sistemas con enfoque metódico, documentación clara y orientación a resultados en producción.',
  highlights: [
    { label: 'Experiencia', value: '5+ años' },
    { label: 'Stack principal', value: '.NET · SQL · Angular' },
    { label: 'Idioma técnico', value: 'Español / Inglés B1' },
  ],
  cvAction: {
    label: 'Descargar CV (PDF)',
    href: '/assets/cv/JoseCarlosJoaquinVazquez_CV_Desarrollador_Full_Stack.pdf',
    fileName: 'JoseCarlosJoaquinVazquez_CV_Desarrollador_Full_Stack.pdf',
    download: true,
    secondaryLabel: 'Ver proyectos',
    secondaryRoute: '/portfolio',
  },
};

export const RESUME_EXPERIENCE: ResumeExperienceItem[] = [
  {
    id: 'fortia-technology',
    role: 'Software Engineer (.NET / SQL Server)',
    organization: 'Fortia Technology — Fortia RRHH Software',
    period: 'Trayectoria empresarial',
    locationOrMode: 'Remoto / Empresarial',
    summary:
      'Desarrollo y mantenimiento de módulos empresariales en plataformas de recursos humanos, participando en procesos críticos de nómina y onboarding técnico multi-país.',
    achievements: [
      'Participación en el módulo de Nómina para clientes empresariales nacionales de alto volumen.',
      'Implementación y soporte de onboarding técnico para clientes en siete países dentro del módulo de Vacaciones, reduciendo en un 80% los tiempos de asignación de URLs.',
      'Trabajo con C#, .NET Core, Dapper, Entity Framework, SQL Server, TFS y Azure DevOps.',
    ],
    stack: ['C#', '.NET Core', 'JavaScript', 'Dapper', 'Entity Framework', 'SQL Server', 'Azure DevOps', 'TFS', 'Telerik / Kendo UI'],
  },
  {
    id: 'tesis-it-automation',
    role: 'Data & Automation / Software Developer',
    organization: 'TESIS IT & AUTOMATION',
    period: 'Trayectoria empresarial',
    locationOrMode: 'Automatización y Datos',
    summary:
      'Diseño e implementación de flujos automatizados de extracción, transformación y carga de datos para consolidar información operativa y de proveedores.',
    achievements: [
      'Construcción de pipelines ETL automatizados en Python y SQL Server integrando APIs externas y archivos Excel.',
      'Estandarización de procesos de carga y validación de datos para mayor trazabilidad y menor trabajo manual.',
    ],
    stack: ['Python', 'Pandas', 'pyodbc', 'SQL Server', 'ETL'],
  },
  {
    id: 'pantiger',
    role: 'Software Developer',
    organization: 'Pantiger',
    period: 'Trayectoria empresarial',
    locationOrMode: 'Desarrollo Web',
    summary:
      'Colaboración en la evolución y modernización de aplicaciones web hacia arquitecturas estructuradas.',
    achievements: [
      'Colaboración como desarrollador en la migración de sistemas heredados hacia una arquitectura MVC con PHP (Laravel) y SQL.',
    ],
    stack: ['PHP', 'Laravel', 'SQL', 'JavaScript', 'jQuery', 'Tailwind CSS', 'Bootstrap', 'MVC'],
  },
  {
    id: 'freelance-fullstack',
    role: 'Full Stack Developer & Project Builder',
    organization: 'Proyectos independientes y BridgeByte Technologies',
    period: 'Continuo',
    locationOrMode: 'End-to-End',
    summary:
      'Desarrollo de aplicaciones web, módulos de control operativo y arquitectura de productos propios bajo estándares de documentación y control de versiones.',
    achievements: [
      'Desarrollo de aplicaciones web con Angular, TypeScript, PHP (Laravel) y SQL, incluyendo módulos de control de asistencia, gestión de usuarios y reportes automatizados.',
      'Creación de soluciones con .NET, SQL Server, Docker y Angular bajo el enfoque Documentation First de BBEF.',
    ],
    stack: ['Angular', 'TypeScript', 'PHP', 'Laravel', '.NET', 'C#', 'SQL Server', 'Python', 'Docker'],
  },
];

export const RESUME_SKILL_GROUPS: ResumeSkillGroup[] = [
  {
    id: 'backend-data',
    category: 'Backend, Datos y ETL',
    skills: ['C#', '.NET / .NET Core', 'ASP.NET', 'Dapper', 'Entity Framework', 'PHP / Laravel', 'SQL Server', 'LINQ', 'Python', 'Pandas', 'pyodbc'],
  },
  {
    id: 'frontend-ui',
    category: 'Frontend y UI',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'Tailwind CSS', 'Flowbite', 'jQuery', 'Bootstrap', 'AJAX', 'Telerik(Kendo UI)'],
  },
  {
    id: 'web-other',
    category: 'Otras tecnologías y herramientas',
    skills: ['Docker', 'Git / Fork', 'Azure DevOps / TFS', 'SQLite', 'Java / XML', 'Postman'],
  },
];

export const RESUME_EDUCATION: ResumeEducationItem[] = [
  {
    id: 'isc-degree',
    degree: 'Ingeniería en Sistemas Computacionales (I.S.C.)',
    institution: 'Educación Superior',
    period: 'Titulado',
    details: 'Proyecto de residencia y tesis enfocado en aplicación móvil de control de asistencia con Java, XML y SQLite.',
  },
];

export const RESUME_CERTIFICATIONS: ResumeCertificationItem[] = [
  {
    id: 'elash-ii-b1',
    title: 'Certificación de Inglés B1 — ELASH II',
    issuer: 'The College Board',
    yearOrPeriod: '2019', 
    detail: 'Competencia en lectura técnica y documentación en inglés.',
    certificateImage: '/assets/certificates/elash-ii-b1.webp',
    credentialCode: '5D7 702 6C6 36B',
    credentialUrl: '...',
  },
];

export const RESUME_CTA_CONTENT: ResumeCtaContent = {
  title: '¿Buscas sumar este perfil a tu equipo o proyecto?',
  description:
    'Revisa los casos de estudio en el portafolio o escríbeme directamente para conversar sobre vacantes remotas, consultoría o desarrollo.',
  primaryLabel: 'Ir a contacto',
  primaryRoute: '/contact',
  secondaryLabel: 'Explorar portafolio',
  secondaryRoute: '/portfolio',
};

export const RESUME_COURSES: ResumeCourseItem[] = [
  {
    id: 'fcs-bd-relacionales',
    title: 'Administrador de bases de datos relacionales',
    issuer: 'Fundación Carlos Slim · Capacítate para el Empleo',
    yearOrPeriod: 'Feb 2026',
    hours: '114 hrs',
    status: 'completed',
    credentialCode: '2DB5A6B4-56F1-402A-8A6D-7E3EDDF8350A',
    summary: 'Modelado relacional, diseño de esquemas, consultas SQL y administración de bases de datos.',
    certificateImage: '/assets/certificates/bd-relacionales.webp',
    credentialUrl:
      'https://capacitateparaelempleo.org/verifica/1b04b2c1-e640-4454-827e-e08f8aff229f/2db5a6b4-56f1-402a-8a6d-7e3eddf8350a',
  },
  {
    id: 'fcs-bd-admin',
    title: 'Administrador de bases de datos',
    issuer: 'Fundación Carlos Slim · Capacítate para el Empleo',
    yearOrPeriod: 'Feb 2026',
    hours: '83 hrs',
    status: 'completed',
    credentialCode: 'FB5A4EC7-9C3D-4AA3-94F3-6400ADEB4247',
    summary: 'Fundamentos de operación, respaldo, integridad y mantenimiento de bases de datos.',
    certificateImage: '/assets/certificates/admin-bd.webp',
    credentialUrl:
      'https://capacitateparaelempleo.org/verifica/1b04b2c1-e640-4454-827e-e08f8aff229f/fb5a4ec7-9c3d-4aa3-94f3-6400adeb4247',
  },
  {
    id: 'fcs-bd-no-relacionales',
    title: 'Administrador de bases de datos no relacionales',
    issuer: 'Fundación Carlos Slim · Capacítate para el Empleo',
    yearOrPeriod: 'Feb 2026',
    hours: '76 hrs',
    status: 'completed',
    credentialCode: 'F3A4DF3E-72C1-4877-AFF8-E41AD572F3F7',
    summary: 'Almacenamiento distribuido, modelos orientados a documentos y gestión de datos NoSQL.',
    certificateImage: '/assets/certificates/bd-no-relacionales.webp',
    credentialUrl:
      'https://capacitateparaelempleo.org/verifica/1b04b2c1-e640-4454-827e-e08f8aff229f/f3a4df3e-72c1-4877-aff8-e41ad572f3f7',
  },
  {
    id: 'fcc-responsive-web-design',
    title: 'Responsive Web Design Developer Certification',
    issuer: 'freeCodeCamp',
    yearOrPeriod: 'Jul 2024',
    hours: '~300 hrs',
    status: 'completed',
    summary: 'Diseño web adaptable, semántica HTML5 y maquetación CSS moderna.',
    certificateImage: '/assets/certificates/responsive-web-design.webp',
    credentialUrl: 'https://www.freecodecamp.org/certification/josecarlosjv_dev/responsive-web-design',
  },
  {
    id: 'codigofacilito-js-profesional',
    title: 'Curso profesional de JavaScript',
    issuer: 'Código Facilito',
    yearOrPeriod: 'Nov 2023',
    hours: '8h 51m',
    status: 'completed',
    credentialCode: '6b9db2f1-aa45-4759-b2a9-336bd6b2ff50',
    summary: 'Fundamentos avanzados, asincronía y buenas prácticas en JavaScript.',
    certificateImage: '/assets/certificates/js-profesional.webp',
  },
  {
    id: 'udemy-universidad-html',
    title: 'Universidad HTML 2021 - Aprende HTML desde Cero hasta Experto',
    issuer: 'Udemy · Global Mentoring',
    yearOrPeriod: 'Oct 2021',
    hours: '6.5 hrs',
    status: 'completed',
    credentialCode: 'UC-03994d91-0afd-495c-a89a-2756c4cc705e',
    summary: 'Estructura semántica, formularios y fundamentos de marcado web.',
    certificateImage: '/assets/certificates/universidad-html.webp',
    credentialUrl: 'https://ude.my/UC-03994d91-0afd-495c-a89a-2756c4cc705e',
  },
  {
    id: 'udemy-sql-basico-intermedio',
    title: 'SQL Básico - Intermedio ¡Añade valor a tu CV en 2 horas!',
    issuer: 'Udemy · Numpi Cursos',
    yearOrPeriod: 'Oct 2021',
    hours: '1.5 hrs',
    status: 'completed',
    credentialCode: 'UC-da979fa4-48af-446f-9eed-eb83abc65aef',
    summary: 'Consultas, filtros, joins y bases de datos relacionales.',
    certificateImage: '/assets/certificates/sql-basico-intermedio.webp',
    credentialUrl: 'https://ude.my/UC-da979fa4-48af-446f-9eed-eb83abc65aef',
  },
  {
    id: 'fcc-ms-foundational-csharp',
    title: 'Foundational C# with Microsoft Certification',
    issuer: 'freeCodeCamp & Microsoft Learn',
    yearOrPeriod: 'En curso',
    status: 'in-progress',
    summary: 'Fundamentos de C#, lógica, colecciones y desarrollo con .NET.',
  },
  {
    id: 'cisco-python-essentials-1',
    title: 'Fundamentos de Python 1',
    issuer: 'Cisco Networking Academy & Python Institute',
    yearOrPeriod: 'En curso',
    status: 'in-progress',
    summary: 'Sintaxis, estructuras de datos, funciones y programación en Python.',
  },
];
import {
  ResumeCertificationItem,
  ResumeCtaContent,
  ResumeEducationItem,
  ResumeExperienceItem,
  ResumeHeroContent,
  ResumeSkillGroup,
} from '../models/resume.model';

export const RESUME_HERO_CONTENT: ResumeHeroContent = {
  eyebrow: 'Currículum y Credenciales · Project NOVA',
  name: 'José Carlos Joaquín Vázquez',
  roleTitle: 'Full Stack & Backend Software Engineer (.NET · SQL Server · Python ETL · Angular)',
  location: 'Veracruz, México · Disponible para modalidad remota',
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
    stack: ['C#', '.NET Core', 'Dapper', 'Entity Framework', 'SQL Server', 'Azure DevOps', 'TFS'],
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
    stack: ['PHP', 'Laravel', 'SQL', 'MVC'],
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
    stack: ['Angular', 'TypeScript', 'PHP', 'Laravel', '.NET', 'SQL Server', 'Docker'],
  },
];

export const RESUME_SKILL_GROUPS: ResumeSkillGroup[] = [
  {
    id: 'backend-data',
    category: 'Backend, Datos y ETL',
    skills: ['C#', '.NET / .NET Core', 'ASP.NET', 'Dapper', 'Entity Framework', 'SQL Server', 'Python', 'Pandas', 'pyodbc'],
  },
  {
    id: 'frontend-ui',
    category: 'Frontend y UI',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'Tailwind CSS', 'Flowbite'],
  },
  {
    id: 'web-other',
    category: 'Otras tecnologías y herramientas',
    skills: ['PHP / Laravel', 'Docker', 'Git / Fork', 'Azure DevOps / TFS', 'SQLite', 'Java / XML'],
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
    detail: 'Competencia en lectura técnica y documentación en inglés.',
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
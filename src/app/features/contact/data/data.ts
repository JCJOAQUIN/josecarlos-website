import {
  ContactChannelItem,
  ContactCtaContent,
  ContactHeroContent,
} from '../models/model';

export const CONTACT_HERO_DATA: ContactHeroContent = {
  eyebrow: 'Contacto',
  title: 'Hablemos sobre tu próximo proyecto o vacante',
  subtitle:
    'Desarrollo full-stack, arquitectura backend en .NET / C#, automatización ETL con Python y SQL Server o aplicaciones web con Angular SSG.',
  availability: 'Disponible para proyectos, consultoría técnica y oportunidades remotas o híbridas.',
};

export const CONTACT_CHANNELS_DATA: ContactChannelItem[] = [
  {
    id: 'email',
    label: 'Correo electrónico',
    value: 'contacto@jcjoaquin.com',
    href: 'mailto:contacto@jcjoaquin.com',
    copyable: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/JCJOAQUIN',
    href: 'http://github.com/JCJOAQUIN/',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/iscjovc',
    href: 'http://www.linkedin.com/in/iscjovc/',
    external: true,
  },
];

export const CONTACT_INQUIRY_TOPICS: string[] = [
  'Desarrollo web / Angular',
  'Backend / .NET y SQL Server',
  'Automatización ETL / Python',
  'Vacante o colaboración técnica',
  'Consultoría / otro tema',
];

export const CONTACT_CTA_DATA: ContactCtaContent = {
  title: '¿Quieres revisar mi perfil antes de escribir?',
  description:
    'Explora mis casos de estudio en el portafolio o consulta mi experiencia y credenciales técnicas.',
  primaryLabel: 'Ver currículum',
  primaryRoute: '/resume',
  secondaryLabel: 'Explorar portafolio',
  secondaryRoute: '/portfolio',
};
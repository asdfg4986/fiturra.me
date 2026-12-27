import { Lang } from '../models/portfolio.models';

export interface UiStrings {
  nav: {
    architecture: string;
    projects: string;
    experience: string;
    stack: string;
    contact: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    badge: string;
    role: string;
    summary: string;
    ctaLive: string;
    ctaProjects: string;
    ctaCv: string;
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  featured: {
    eyebrow: string;
    architectureTitle: string;
    adrToggleShow: string;
    adrToggleHide: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      'web-cloud': string;
      security: string;
      'systems-cli': string;
      private: string;
    };
    visibility: {
      live: string;
      'open-source': string;
      'private-case-study': string;
      'in-progress': string;
    };
    adrButton: string;
    hideAdrButton: string;
    diagramLabel: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    educationTitle: string;
    awardLabel: string;
    coursesLabel: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    languagesLabel: string;
  };
  footer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    copied: string;
    builtWith: string;
  };
}

export const UI_STRINGS: Record<Lang, UiStrings> = {
  es: {
    nav: {
      architecture: 'Arquitectura',
      projects: 'Proyectos',
      experience: 'Experiencia',
      stack: 'Stack',
      contact: 'Contacto',
      switchToLight: 'Claro',
      switchToDark: 'Oscuro',
    },
    hero: {
      badge: 'Alumno Destacado DCC 2025 · Práctica Full-Stack en curso',
      role: 'Ingeniería & Arquitectura de Software · Cloud · Ciberseguridad & Sistemas',
      summary:
        'Estudiante de 5° año (año de especialidad) de Ingeniería Civil en Computación en la Universidad de Chile. Combino ejecución técnica hands-on (Full-Stack, Linux, Python, C#, Angular) con pensamiento de arquitectura para construir, operar y asegurar plataformas cloud eficientes.',
      ctaLive: 'Probar horarios.fiturra.me',
      ctaProjects: 'Ver proyectos',
      ctaCv: 'Descargar CV (PDF)',
    },
    pillars: {
      eyebrow: 'Enfoque de Ingeniería',
      title: 'Desarrollo hands-on con visión de arquitectura',
      subtitle:
        'Cada proyecto busca equilibrar código limpio y tecnologías concretas con decisiones conscientes de costo, seguridad y mantenibilidad.',
    },
    featured: {
      eyebrow: 'Proyecto Destacado · En Producción',
      architectureTitle: 'Arquitectura Serverless en Producción ($0/mes)',
      adrToggleShow: 'Ver decisiones de arquitectura (ADRs)',
      adrToggleHide: 'Ocultar decisiones de arquitectura',
    },
    projects: {
      eyebrow: 'Portafolio Técnico',
      title: 'Proyectos y Casos de Estudio',
      subtitle:
        'Desde plataformas cloud privadas con foco en seguridad y flujos de negocio, hasta herramientas CLI de sistemas Linux y protocolos de red.',
      filters: {
        all: 'Todos',
        'web-cloud': 'Web & Cloud',
        security: 'Seguridad',
        'systems-cli': 'Sistemas & Redes (CLI)',
        private: 'Casos Privados',
      },
      visibility: {
        live: 'En producción',
        'open-source': 'Open Source · CLI',
        'private-case-study': 'Caso de Estudio · Privado',
        'in-progress': 'En desarrollo · Privado',
      },
      adrButton: 'Decisiones y trade-offs',
      hideAdrButton: 'Ocultar decisiones',
      diagramLabel: 'Flujo de arquitectura',
    },
    experience: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia y Formación',
      educationTitle: 'Educación',
      awardLabel: 'Reconocimiento',
      coursesLabel: 'Cursos relevantes',
    },
    skills: {
      eyebrow: 'Stack Tecnológico',
      title: 'Tecnologías, Cloud y Sistemas',
      subtitle:
        'Herramientas que utilizo en el día a día para desarrollar, desplegar, automatizar y auditar plataformas.',
      languagesLabel: 'Idiomas',
    },
    footer: {
      eyebrow: 'Contacto',
      title: 'Conversemos sobre software, arquitectura o seguridad',
      subtitle:
        'Disponible para conversar sobre ingeniería de software, arquitectura cloud, ciberseguridad o colaboraciones técnicas.',
      copyEmail: 'Copiar correo',
      copied: '¡Copiado!',
      builtWith: 'Construido en Angular 22 · Alojado en Azure Static Web Apps',
    },
  },
  en: {
    nav: {
      architecture: 'Architecture',
      projects: 'Projects',
      experience: 'Experience',
      stack: 'Stack',
      contact: 'Contact',
      switchToLight: 'Light',
      switchToDark: 'Dark',
    },
    hero: {
      badge: 'DCC Outstanding Student 2025 · Full-Stack Intern',
      role: 'Software Engineering & Architecture · Cloud · Cybersecurity & Systems',
      summary:
        '5th-year (specialization year) Computer Science Engineering student at Universidad de Chile. I pair hands-on engineering execution (Full-Stack, Linux, Python, C#, Angular) with architectural thinking to build, operate, and secure efficient cloud platforms.',
      ctaLive: 'Try horarios.fiturra.me',
      ctaProjects: 'View projects',
      ctaCv: 'Download CV (PDF)',
    },
    pillars: {
      eyebrow: 'Engineering Mindset',
      title: 'Hands-on development with architectural thinking',
      subtitle:
        'Every project balances clean implementation and concrete tech stacks with deliberate trade-offs around cost, security, and maintainability.',
    },
    featured: {
      eyebrow: 'Featured Project · Live in Production',
      architectureTitle: 'Production Serverless Architecture ($0/mo)',
      adrToggleShow: 'View architecture decisions (ADRs)',
      adrToggleHide: 'Hide architecture decisions',
    },
    projects: {
      eyebrow: 'Technical Portfolio',
      title: 'Projects & Case Studies',
      subtitle:
        'From private cloud platforms focused on security and business workflows to Linux systems and networking CLI tools.',
      filters: {
        all: 'All',
        'web-cloud': 'Web & Cloud',
        security: 'Security',
        'systems-cli': 'Systems & Networking (CLI)',
        private: 'Private Case Studies',
      },
      visibility: {
        live: 'Live in Production',
        'open-source': 'Open Source · CLI',
        'private-case-study': 'Case Study · Private',
        'in-progress': 'In Progress · Private',
      },
      adrButton: 'Decisions & trade-offs',
      hideAdrButton: 'Hide decisions',
      diagramLabel: 'Architecture flow',
    },
    experience: {
      eyebrow: 'Background',
      title: 'Experience & Education',
      educationTitle: 'Education',
      awardLabel: 'Recognition',
      coursesLabel: 'Relevant coursework',
    },
    skills: {
      eyebrow: 'Tech Stack',
      title: 'Technologies, Cloud & Systems',
      subtitle:
        'Tools I use hands-on to build, deploy, automate, and audit software platforms.',
      languagesLabel: 'Languages',
    },
    footer: {
      eyebrow: 'Contact',
      title: "Let's talk software, architecture, or security",
      subtitle:
        'Open to conversations around software engineering, cloud architecture, cybersecurity, and technical collaborations.',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      builtWith: 'Built with Angular 22 · Hosted on Azure Static Web Apps',
    },
  },
};

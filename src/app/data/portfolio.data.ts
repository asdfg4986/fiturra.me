import {
  ExperienceItem,
  PillarItem,
  ProjectItem,
  SkillGroup,
} from '../models/portfolio.models';

export const PROFILE = {
  name: 'Franco Iturra H.',
  domain: 'fiturra.me',
  horariosUrl: 'https://horarios.fiturra.me/',
  email: 'iturrafranco3@gmail.com',
  githubUrl: 'https://github.com/asdfg4986',
  githubHandle: 'github.com/asdfg4986',
  linkedinUrl: 'https://www.linkedin.com/in/franco-iturra',
  linkedinHandle: 'linkedin.com/in/franco-iturra',
  cvUrl: 'cv/Franco-Iturra-CV-ES.pdf',
};

export const PILLARS: PillarItem[] = [
  {
    id: 'cloud-cost',
    tag: '01 / CLOUD',
    title: {
      es: 'Arquitectura Cloud & Cost-Aware',
      en: 'Cloud & Cost-Aware Architecture',
    },
    description: {
      es: 'Diseño plataformas serverless y cloud-native en AWS y Azure buscando equilibrio entre latencia, automatización CI/CD y costo operativo mínimo.',
      en: 'Designing serverless and cloud-native platforms on AWS and Azure balancing latency, CI/CD automation, and minimal operating cost.',
    },
    focus: ['AWS Lambda / CloudFront', 'Azure App Service / SWA', 'GitHub Actions'],
  },
  {
    id: 'security',
    tag: '02 / SECURITY',
    title: {
      es: 'Security by Design',
      en: 'Security by Design',
    },
    description: {
      es: 'Integro seguridad desde la arquitectura: auditoría OWASP (BOLA/IDOR, XSS), autenticación JWT revocable, OIDC sin secretos estáticos y IAM de mínimos privilegios.',
      en: 'Embedding security into architecture: OWASP audits (BOLA/IDOR, XSS), revocable JWT auth, secretless OIDC CI/CD, and least-privilege IAM.',
    },
    focus: ['OWASP', 'OAC + AWS_IAM', 'OIDC', 'Phishing Sim'],
  },
  {
    id: 'systems',
    tag: '03 / SYSTEMS',
    title: {
      es: 'Fundamentos de Sistemas y Redes',
      en: 'Systems & Protocol Fundamentals',
    },
    description: {
      es: 'Experiencia directa con Linux (/proc, POSIX, pidfd) y protocolos de red (HTTP, DNS, UDP/TCP, TTL). Entender el bajo nivel mejora cada decisión de alto nivel.',
      en: 'Hands-on work with Linux (/proc, POSIX, pidfd) and network protocols (HTTP, DNS, UDP/TCP, TTL). Understanding the low level sharpens high-level design.',
    },
    focus: ['Linux /proc', 'C & POSIX', 'Sockets TCP/UDP', 'DNS & Routing'],
  },
];

export const FEATURED_PROJECT: ProjectItem = {
  id: 'horarios-fcfm',
  title: {
    es: 'Creador de Horarios FCFM — Plataforma Web Serverless',
    en: 'FCFM Schedule Builder — Serverless Web Platform',
  },
  subtitle: {
    es: 'De script CLI en Python a aplicación web en producción en horarios.fiturra.me',
    en: 'From a Python CLI script to a live production web app at horarios.fiturra.me',
  },
  summary: {
    es: 'Plataforma full-stack para generar y optimizar horarios universitarios en la FCFM (U. de Chile). Incluye motor combinatorio de backtracking multi-grupo con tolerancia configurable de 0, 1 o 2 colisiones, scraping concurrente con caché TTL, exportación Excel en memoria y despliegue automatizado en AWS a costo cero.',
    en: 'Full-stack platform to generate and optimize university schedules at FCFM (Universidad de Chile). Features a multi-group backtracking engine with configurable 0, 1, or 2 conflict tolerance, concurrent scraping with TTL cache, in-memory Excel export, and automated zero-cost AWS deployment.',
  },
  period: 'Jul 2025 — Presente',
  categories: ['web-cloud', 'security'],
  visibility: 'live',
  diagramId: 'horarios',
  stack: [
    'React 19',
    'TypeScript',
    'Tailwind CSS v4',
    'Python 3.13',
    'FastAPI',
    'openpyxl',
    'AWS Lambda',
    'CloudFront OAC',
    'S3',
    'EventBridge',
    'GitHub Actions',
  ],
  metrics: [
    {
      value: '$0 / mes',
      label: { es: 'AWS Always Free', en: 'AWS Always Free' },
    },
    {
      value: '~360 ms',
      label: { es: 'Latencia (~10× más rápido)', en: 'Warm latency (~10× faster)' },
    },
    {
      value: '4.24 MB',
      label: { es: 'Paquete Lambda puro', en: 'Pure Python Lambda zip' },
    },
    {
      value: '45 commits',
      label: { es: 'CI/CD Frontend & Backend', en: 'Frontend & Backend CI/CD' },
    },
  ],
  adrs: [
    {
      decision: {
        es: 'CloudFront OAC + Lambda Function URL (AWS_IAM) en vez de API Gateway',
        en: 'CloudFront OAC + Lambda Function URL (AWS_IAM) instead of API Gateway',
      },
      rationale: {
        es: 'Bloquea el acceso directo desde internet (403 Forbidden fuera de CloudFront) usando firma SHA-256 en el cliente (x-amz-content-sha256), evitando costos de API Gateway.',
        en: 'Blocks direct internet access (403 Forbidden outside CloudFront) using client-side SHA-256 payload hashing (x-amz-content-sha256), avoiding API Gateway costs.',
      },
    },
    {
      decision: {
        es: 'Catálogos JSON en S3 + EventBridge Scheduler en vez de Base de Datos',
        en: 'S3 JSON Catalogs + EventBridge Scheduler instead of a Database',
      },
      rationale: {
        es: 'El catálogo (~800 cursos/semestre, ~48 KB) es principalmente de lectura; servirlo en edge desde S3 y actualizarlo por cron elimina costos y mantenimiento de BD.',
        en: 'Course catalogs (~800 courses/term, ~48 KB) are read-heavy; serving them at the edge from S3 and refreshing via cron eliminates DB cost and ops overhead.',
      },
    },
    {
      decision: {
        es: 'Reemplazo de pandas/numpy por openpyxl puro en memoria',
        en: 'Replaced pandas/numpy with pure in-memory openpyxl',
      },
      rationale: {
        es: 'Redujo el paquete Linux x86_64 de Lambda a 4.24 MB, acelerando cold starts y simplificando el empaquetado reproducible con uv.',
        en: 'Shrank the Linux x86_64 Lambda bundle to 4.24 MB, speeding up cold starts and simplifying reproducible packaging with uv.',
      },
    },
  ],
  links: [
    {
      label: { es: 'Abrir horarios.fiturra.me', en: 'Open horarios.fiturra.me' },
      url: 'https://horarios.fiturra.me/',
      primary: true,
    },
    {
      label: { es: 'Repo Web', en: 'Web Repo' },
      url: 'https://github.com/asdfg4986/creador-horarios-fcfm-web',
    },
    {
      label: { es: 'Repo CLI Original', en: 'Original CLI Repo' },
      url: 'https://github.com/asdfg4986/creador-horarios-fcfm',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'piscineros-ops',
    title: {
      es: 'Plataforma Full-Stack de Gestión Operativa y Mantenimiento',
      en: 'Full-Stack Operations & Maintenance Platform',
    },
    subtitle: {
      es: 'Piscineros.cl · Arquitectura Cloud en Microsoft Azure + Seguridad OWASP',
      en: 'Piscineros.cl · Microsoft Azure Cloud Architecture + OWASP Security',
    },
    summary: {
      es: 'Plataforma web para automatizar la asignación de agendas diarias y gestión de clientes, construida con API REST en .NET 8 y panel administrativo en Angular 22. Incluye envío de notificaciones por correo a clientes y recuperación de contraseña para usuarios vía SMTP, pipelines CI/CD con OIDC, auditoría OWASP y autenticación JWT con revocación en tiempo real.',
      en: 'Web platform automating daily schedule assignments and client management, built with a .NET 8 REST API and an Angular 22 admin dashboard. Includes SMTP email notifications for clients and password recovery for users, OIDC CI/CD pipelines, OWASP auditing, and real-time JWT revocation.',
    },
    period: 'Jul 2026 — Presente',
    categories: ['web-cloud', 'security', 'private'],
    visibility: 'private-case-study',
    diagramId: 'piscineros',
    stack: [
      'C# / .NET 8',
      'Angular 22',
      'TypeScript',
      'Azure App Service',
      'Azure SQL',
      'Blob Storage',
      'SMTP',
      'GitHub Actions (OIDC)',
      'OWASP / JWT',
    ],
    adrs: [
      {
        decision: {
          es: 'Autenticación OIDC en GitHub Actions en vez de secretos estáticos',
          en: 'GitHub Actions OIDC authentication instead of static secrets',
        },
        rationale: {
          es: 'Elimina credenciales de larga duración en CI/CD mediante tokens federados de corta vida hacia Microsoft Azure.',
          en: 'Eliminates long-lived credentials in CI/CD by using short-lived federated tokens to Microsoft Azure.',
        },
      },
      {
        decision: {
          es: 'JWT con revocación en tiempo real + mitigación BOLA/IDOR y XSS',
          en: 'Real-time JWT revocation + BOLA/IDOR and XSS mitigation',
        },
        rationale: {
          es: 'Compensa la naturaleza stateless de JWT en un sistema operativo real donde los accesos deben poder invalidarse de inmediato.',
          en: 'Compensates for stateless JWT limitations in a live operations platform where sessions must be revocable immediately.',
        },
      },
    ],
  },
  {
    id: 'internship-inventory',
    title: {
      es: 'Sistema de Gestión de Inventario de Activos TI',
      en: 'IT Asset Inventory Management System',
    },
    subtitle: {
      es: 'Práctica Profesional · Flujo de Estados y Generación de PDFs Firmables',
      en: 'Professional Internship · State Machine Workflows & Signable PDFs',
    },
    summary: {
      es: 'Módulo dentro de una plataforma interna empresarial para gestionar el ciclo de vida completo de activos tecnológicos (laptops, pantallas, mouse y periféricos): asignación a usuario, despacho, generación de PDF para firma, entrega formal y flujo de devolución con actualización de estados.',
      en: 'Module inside an internal enterprise platform managing the full lifecycle of IT assets (laptops, monitors, mice, and peripherals): user assignment, shipping, signable PDF generation, formal delivery, and return workflow with state transitions.',
    },
    period: '2026',
    categories: ['web-cloud', 'private'],
    visibility: 'private-case-study',
    diagramId: 'inventory',
    stack: [
      'Angular',
      'Java / Spring Boot',
      'MySQL',
      'AWS Cognito',
      'PDF Generation',
      'State Machine',
    ],
    adrs: [
      {
        decision: {
          es: 'Flujo de activos modelado como máquina de estados explícita',
          en: 'Asset lifecycle modeled as an explicit state machine',
        },
        rationale: {
          es: 'Garantiza trazabilidad auditable en cada transición (asignación, envío, PDF firmado, entrega y devolución) evitando estados inconsistentes en inventario.',
          en: 'Ensures auditable traceability across every transition (assign, ship, signed PDF, deliver, return), preventing inconsistent inventory states.',
        },
      },
    ],
  },
  {
    id: 'internship-phishing',
    title: {
      es: 'Plataforma de Simulación de Campañas de Phishing',
      en: 'Phishing Campaign Simulation Platform',
    },
    subtitle: {
      es: 'Práctica Profesional · Ciberseguridad & Producto Full-Stack',
      en: 'Professional Internship · Cybersecurity & Full-Stack Product',
    },
    summary: {
      es: 'Desarrollo de una plataforma para diseñar, lanzar y medir campañas de simulación de phishing, concebida tanto para concientización interna de la empresa como para ofrecerse como servicio a clientes.',
      en: 'Developing a platform to design, launch, and measure phishing simulation campaigns, architected for both internal security awareness and external service delivery.',
    },
    period: 'Nov 2026 — Feb 2027',
    categories: ['web-cloud', 'security', 'private'],
    visibility: 'in-progress',
    stack: ['Angular', 'Java / Spring Boot', 'MySQL', 'AWS Cognito', 'Security Awareness', 'Multi-purpose SaaS'],
    adrs: [
      {
        decision: {
          es: 'Diseño modular orientado a uso interno y futuro servicio externo',
          en: 'Modular design supporting both internal usage and external service offering',
        },
        rationale: {
          es: 'Separar la configuración de campañas, plantillas y reportes facilita escalar de uso interno a múltiples organizaciones sin reescribir el núcleo.',
          en: 'Decoupling campaign config, templates, and reporting enables scaling from internal use to multi-organization delivery without rewriting the core.',
        },
      },
    ],
  },
  {
    id: 'internship-serverless-web',
    title: {
      es: 'Sitio Web Estático con Consultas Serverless y Agendamiento',
      en: 'Static Website with Serverless Inquiries & Scheduling',
    },
    subtitle: {
      es: 'Práctica Profesional · AWS Lambda, DynamoDB y Calendly',
      en: 'Professional Internship · AWS Lambda, DynamoDB & Calendly',
    },
    summary: {
      es: 'Sitio web estático desarrollado desde cero que integra un formulario de consultas conectado a AWS Lambda —enviando correo automático de confirmación al solicitante y almacenando la consulta en Amazon DynamoDB— junto con agendamiento directo de reuniones mediante iframe de Calendly.',
      en: 'Static website built from scratch featuring an inquiry form backed by AWS Lambda —sending automated confirmation emails to submitters and persisting inquiries in Amazon DynamoDB— alongside direct meeting scheduling via a Calendly iframe.',
    },
    period: '2026',
    categories: ['web-cloud', 'private'],
    visibility: 'private-case-study',
    stack: [
      'Static Web',
      'AWS Lambda',
      'Amazon DynamoDB',
      'Email Automation',
      'Calendly Embed',
    ],
    adrs: [
      {
        decision: {
          es: 'Sitio estático + AWS Lambda + DynamoDB en vez de un backend dedicado',
          en: 'Static site + AWS Lambda + DynamoDB instead of a dedicated backend',
        },
        rationale: {
          es: 'Arquitectura serverless pay-per-use sin servidores que administrar ni costos fijos, delegando el agendamiento al iframe de Calendly.',
          en: 'Pay-per-use serverless architecture with zero server maintenance or fixed hosting costs, delegating meeting scheduling to Calendly.',
        },
      },
    ],
  },
  {
    id: 'sapo-linux',
    title: {
      es: 'SAPO — System Analyzer for Processes & Open Resources',
      en: 'SAPO — System Analyzer for Processes & Open Resources',
    },
    subtitle: {
      es: 'Auditoría de Sistemas Linux en Tiempo Real sobre /proc y pidfd',
      en: 'Real-Time Linux System Auditing via /proc and pidfd',
    },
    summary: {
      es: 'Herramienta CLI en Python que extrae telemetría directa del pseudo-sistema de archivos /proc, cruza descriptores de archivos (fd) con sockets TCP/UDP para identificar procesos dueños de puertos y envía señales seguras mediante pidfd previniendo race conditions por reciclaje de PIDs.',
      en: 'Python CLI tool extracting live telemetry from Linux /proc, cross-mapping file descriptors (fd) to TCP/UDP sockets to pinpoint port owners, and delivering race-condition-safe signals using modern pidfd syscalls.',
    },
    period: '2026',
    categories: ['systems-cli', 'security'],
    visibility: 'open-source',
    stack: ['Python', 'Linux /proc', 'pidfd', 'TCP/UDP Sockets', 'CLI'],
    terminal: {
      command: 'python3 sapo.py --ports tcp',
      output: [
        'PID 4821  nginx     fd:6 -> 0.0.0.0:443  (LISTEN)',
        'PID 9104  python3   fd:9 -> 127.0.0.1:8000 (LISTEN)',
        '[signal] pidfd_open(9104) -> SIGTERM sent safely',
      ],
    },
    links: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/asdfg4986/tareas-cc5308/tree/main/t2',
      },
    ],
  },
  {
    id: 'shell-c',
    title: {
      es: 'Intérprete de Comandos (Shell) Minimalista en C',
      en: 'Minimalist Command Interpreter (Shell) in C',
    },
    subtitle: {
      es: 'Gestión de Procesos POSIX, Memoria Dinámica y Built-ins Nativos',
      en: 'POSIX Process Management, Dynamic Memory & Native Built-ins',
    },
    summary: {
      es: 'Shell interactiva desarrollada en C con gestión dinámica de memoria para lectura y parseo seguro de comandos, control de procesos externos vía API POSIX (fork, waitpid, execvp) y comandos integrados en el proceso padre (cd, export, unset, historial).',
      en: 'Interactive C shell with dynamic memory management for safe command parsing, external process lifecycle control via Linux POSIX API (fork, waitpid, execvp), and parent-process built-ins (cd, export, unset, history).',
    },
    period: '2026',
    categories: ['systems-cli'],
    visibility: 'open-source',
    stack: ['C', 'Linux POSIX', 'fork / execvp / waitpid', 'Dynamic Memory', 'CLI'],
    terminal: {
      command: './minishell',
      output: [
        'minishell> export ENV=prod',
        'minishell> ls -la /proc/self/fd',
        '[pid 1420] exited with status 0',
      ],
    },
    links: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/asdfg4986/tareas-cc5308/tree/main/t1',
      },
    ],
  },
  {
    id: 'net-stopandwait',
    title: {
      es: 'Socket TCP Orientado a Conexión sobre UDP (Stop & Wait)',
      en: 'Connection-Oriented TCP Socket over UDP (Stop & Wait)',
    },
    subtitle: {
      es: 'Emulación de Capa de Transporte Confiable con Header Binario de 7 Bytes',
      en: 'Reliable Transport Layer Emulation with Custom 7-Byte Binary Header',
    },
    summary: {
      es: 'Implementación de SocketTCP sobre datagramas UDP en Python: encabezado propio de 7 bytes (seq 4B big-endian + SYN/ACK/FIN), handshake de 3 vías, demultiplexación a puertos efímeros, fragmentación MSS (16B), retransmisión por timeout (1s) y cierre ordenado.',
      en: 'Python SocketTCP emulation over UDP datagrams: custom 7-byte header (4B big-endian seq + SYN/ACK/FIN), 3-way handshake, ephemeral-port demultiplexing, 16B MSS fragmentation, 1s timeout retransmissions, and graceful teardown.',
    },
    period: '2026',
    categories: ['systems-cli'],
    visibility: 'open-source',
    stack: ['Python', 'Sockets UDP', 'Stop & Wait', '3-Way Handshake', 'Binary Protocol'],
    terminal: {
      command: 'python3 client.py 127.0.0.1 8000 < prueba.txt',
      output: [
        'Conectando a 127.0.0.1:8000...',
        "Enviado SYN con seq=412 a ('127.0.0.1', 8000)",
        "Recibido SYN-ACK con seq=413 de ('127.0.0.1', 54321)",
        'Handshake cliente completo. Todos los tests enviados.',
        'ACKs enviados. Conexión cerrada limpiamente.',
      ],
    },
    links: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/asdfg4986/tareas-cc4303/tree/main/stopandwait',
      },
    ],
  },
  {
    id: 'net-forwarding',
    title: {
      es: 'Simulador de Mini-Internet y Forwarding IP con TTL',
      en: 'Mini-Internet Simulator & IP Forwarding with TTL',
    },
    subtitle: {
      es: 'Enrutamiento Multi-Router sobre UDP con Tablas de Ruteo y Expiración TTL',
      en: 'Multi-Router UDP Forwarding with Routing Tables & TTL Expiration',
    },
    summary: {
      es: 'Simulación de una red de routers (R1–R5) comunicados mediante sockets UDP usando un paquete binario de 7 bytes de cabecera (IPv4 4B + puerto 2B + TTL 1B), consultas a tablas de ruteo y descarte de paquetes al expirar el TTL.',
      en: 'Simulated multi-router network (R1–R5) over UDP sockets with a custom 7-byte binary header (4B IPv4 + 2B port + 1B TTL), routing table lookups, and packet dropping on TTL expiration.',
    },
    period: '2026',
    categories: ['systems-cli'],
    visibility: 'open-source',
    stack: ['Python', 'Sockets UDP', 'Routing Tables', 'TTL', 'Networking'],
    terminal: {
      command: 'python3 router.py 127.0.0.1 8881 rutas_R1_v3.txt',
      output: [
        'Router escuchando en 127.0.0.1:8881',
        'Archivo de rutas: rutas_R1_v3.txt',
        "redirigiendo paquete b'\\x7f\\x00...hola' hacia ('127.0.0.1', 8882)",
        "Se recibió paquete b'\\x7f\\x00...hola' con TTL 0",
      ],
    },
    links: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/asdfg4986/tareas-cc4303/tree/main/forwarding',
      },
    ],
  },
  {
    id: 'net-proxy',
    title: {
      es: 'Proxy HTTP con Bloqueo de Rutas y Censura Dinámica',
      en: 'HTTP Proxy with Route Blocking & Dynamic Redaction',
    },
    subtitle: {
      es: 'Parseo Manual de HTTP/1.1 en Bytes y Políticas Configurables por JSON',
      en: 'Raw Byte-Level HTTP/1.1 Parsing & JSON Policy Filtering',
    },
    summary: {
      es: 'Proxy HTTP en Python que parsea manualmente mensajes crudos (request line, cabeceras y cuerpo), bloquea dominios/rutas prohibidas devolviendo 403 Forbidden y reemplaza palabras restringidas en tiempo real según config.json.',
      en: 'Python HTTP proxy manually parsing raw byte messages (request line, headers, body), blocking forbidden domains/paths with 403 Forbidden responses, and redacting restricted words in real time via config.json.',
    },
    period: '2026',
    categories: ['systems-cli', 'security'],
    visibility: 'open-source',
    stack: ['Python', 'Sockets TCP', 'HTTP/1.1', 'Policy Filtering', 'JSON'],
    terminal: {
      command: 'python3 proxy.py config.json',
      output: [
        'Creando socket - Servidor',
        '... Esperando clientes',
        "Conexión establecida con ('127.0.0.1', 51420)",
        'URL bloqueada: cc4303.bachmann.cl/secret',
        "Enviando respuesta modificada a ('127.0.0.1', 51422)",
      ],
    },
    links: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/asdfg4986/tareas-cc4303/tree/main/proxy',
      },
    ],
  },
  {
    id: 'net-dns',
    title: {
      es: 'DNS Resolver con Caché de Frecuencia (Top-3)',
      en: 'DNS Resolver with Top-3 Frequency Cache',
    },
    subtitle: {
      es: 'Resolución DNS sobre UDP + Ventana Deslizante de Consultas',
      en: 'UDP DNS Resolution + Sliding-Window Query Cache',
    },
    summary: {
      es: 'Servidor resolver DNS en Python sobre sockets UDP y dnslib, incorporando una caché personalizada (DNSCache) que registra las últimas 20 consultas con deque y mantiene en memoria las respuestas del Top 3 de dominios más frecuentes.',
      en: 'Python DNS resolver built on UDP sockets and dnslib, featuring a custom DNSCache tracking the last 20 queries with deque and caching responses for the Top 3 most frequent domains.',
    },
    period: '2026',
    categories: ['systems-cli'],
    visibility: 'open-source',
    stack: ['Python', 'Sockets UDP', 'dnslib', 'DNS Cache', 'Networking'],
    terminal: {
      command: 'python3 resolver.py',
      output: [
        'Creando socket - Servidor',
        '... Esperando clientes',
        "(debug) Consultando 'www.uchile.cl.' a 'root' con direccion IP '198.41.0.4'",
        "(debug) Respuesta en cache para 'www.uchile.cl.'",
        "Enviando respuesta a ('127.0.0.1', 53918) usando cache",
      ],
    },
    links: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/asdfg4986/tareas-cc4303/tree/main/resolver',
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'internship',
    role: {
      es: 'Practicante de Desarrollo Full-Stack',
      en: 'Full-Stack Software Engineering Intern',
    },
    organization: {
      es: 'Práctica Profesional (Confidencial)',
      en: 'Professional Internship (Confidential)',
    },
    period: { es: 'Nov 2026 — Feb 2027', en: 'Nov 2026 — Feb 2027' },
    location: 'Santiago, Chile',
    current: true,
    highlights: [
      {
        es: 'Desarrollo full-stack con Angular y Spring Boot para una plataforma de simulación de campañas de phishing (uso interno y prestación como servicio).',
        en: 'Full-stack development with Angular and Spring Boot for a phishing campaign simulation platform (internal awareness and client service delivery).',
      },
      {
        es: 'Implementación de un módulo de gestión de inventario de activos TI con flujo de estados (asignación, envío, generación de PDF para firma, entrega y devolución).',
        en: 'Implementing an IT asset inventory module with full state lifecycle (assignment, shipping, signable PDF generation, delivery, and return).',
      },
      {
        es: 'Creación desde cero de una web estática con formulario serverless (AWS Lambda + correo de confirmación + DynamoDB) y agendamiento vía Calendly.',
        en: 'Built a static website from scratch with a serverless inquiry form (AWS Lambda + confirmation email + DynamoDB) and Calendly scheduling.',
      },
    ],
    stack: ['Angular', 'Java / Spring Boot', 'MySQL', 'AWS Cognito', 'AWS Lambda', 'DynamoDB', 'PDFs', 'Security'],
  },
  {
    id: 'ticketmaster',
    role: {
      es: 'Supervisor de Validadores en Eventos Masivos',
      en: 'Access Control Validators Supervisor (Large-Scale Events)',
    },
    organization: { es: 'Ticketmaster', en: 'Ticketmaster' },
    period: { es: 'Oct 2025 — Presente', en: 'Oct 2025 — Present' },
    location: 'Región Metropolitana',
    current: true,
    highlights: [
      {
        es: 'Liderazgo, coordinación y capacitación de equipos de 6 a 14 personas en entornos de alta demanda y ritmo acelerado.',
        en: 'Leading, coordinating, and training teams of 6 to 14 people in high-demand, fast-paced live environments.',
      },
      {
        es: 'Resolución de incidencias críticas en tiempo real en sistemas de control de acceso y toma de decisiones bajo presión.',
        en: 'Real-time troubleshooting of critical access-control incidents and decision-making under pressure.',
      },
    ],
  },
  {
    id: 'piscineros',
    role: {
      es: 'Técnico de Terreno (Temporadas de Verano)',
      en: 'Field Operations Technician (Summer Seasons)',
    },
    organization: { es: 'Piscineros.cl', en: 'Piscineros.cl' },
    period: { es: '2020 — 2026', en: '2020 — 2026' },
    location: 'Región Metropolitana',
    highlights: [
      {
        es: 'Gestión autónoma del trabajo, planificación de rutas operativas y trato directo con clientes particulares y corporativos.',
        en: 'Autonomous route planning, operational execution, and direct communication with residential and corporate clients.',
      },
    ],
  },
];

export const EDUCATION = {
  institution: 'Universidad de Chile',
  degree: {
    es: 'Ingeniería Civil en Computación (5° año · Año de especialidad, previo a tesis)',
    en: 'Computer Science Engineering (5th year · Specialization year, prior to thesis)',
  },
  period: { es: 'Mar 2023 — Presente', en: 'Mar 2023 — Present' },
  location: 'Santiago, Región Metropolitana',
  award: {
    es: 'Seleccionado como Alumno Destacado del Departamento de Ciencias de la Computación (DCC) en 2025.',
    en: 'Selected as Outstanding Student of the Computer Science Department (DCC) in 2025.',
  },
  courses: {
    es: [
      'Ingeniería de Software',
      'Ciberseguridad',
      'Taller de Hacking Competitivo',
      'Administración de Sistemas Linux',
      'Sistemas Operativos',
      'Arquitectura de Sistemas de Alta Disponibilidad',
      'Redes',
    ],
    en: [
      'Software Engineering',
      'Cybersecurity',
      'Competitive Hacking Workshop',
      'Linux Systems Administration',
      'Operating Systems',
      'High-Availability Systems Architecture',
      'Computer Networks',
    ],
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: { es: 'Backend y Lenguajes', en: 'Backend & Languages' },
    items: ['Python (+3 años)', 'FastAPI', 'Java / Spring Boot', 'C# / .NET 8', 'C (POSIX)', 'Scripting'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    items: ['Angular 22', 'TypeScript', 'React 19', 'JavaScript', 'HTML / CSS / Tailwind'],
  },
  {
    id: 'cloud',
    title: { es: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    items: [
      'AWS (Lambda, S3, CloudFront, Cognito, DynamoDB, EventBridge)',
      'Microsoft Azure (App Service, Static Web Apps, SQL, Blob)',
      'GitHub Actions (CI/CD + OIDC)',
      'Git',
    ],
  },
  {
    id: 'security',
    title: { es: 'Seguridad y Sistemas', en: 'Security & Systems' },
    items: [
      'Auditoría OWASP (BOLA/IDOR, XSS)',
      'JWT revocable, AWS Cognito & IAM / OAC',
      'Administración Linux (/proc, pidfd)',
      'Redes y Sockets (TCP/UDP, DNS, HTTP)',
    ],
  },
  {
    id: 'data',
    title: { es: 'Datos', en: 'Data' },
    items: ['MySQL / SQL', 'NoSQL (DynamoDB)', 'Pandas', 'Numpy', 'openpyxl'],
  },
];

export const SPOKEN_LANGUAGES = [
  {
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
  },
  {
    name: { es: 'Inglés', en: 'English' },
    level: { es: 'B1', en: 'B1' },
  },
];

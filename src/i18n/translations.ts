import { courses, courseCategories } from "@/data/courses";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { projects, projectFilters } from "@/data/projects";
import { services } from "@/data/services";
import { technologies } from "@/data/technologies";

export type Language = "pt-BR" | "en";

const copy = <T>(items: T[]) => items.map((item) => ({ ...item }));

const base = {
  nav: [
    "Início",
    "Sobre mim",
    "Serviços",
    "Experiência",
    "Tecnologias",
    "Projetos",
    "Formação",
    "Contato",
  ],
  hero: {
    role: "Programador Full Stack",
    available: "Disponível para novos projetos",
    specialty: "Desenvolvimento web, integrações e automação",
    intro:
      "Busco oportunidades como Desenvolvedor Júnior, aplicando minha experiência com desenvolvimento web, integrações, APIs e automação na criação de soluções que resolvam problemas reais.",
    projects: "Conhecer meus projetos",
    contact: "Entrar em contato",
    resume: "Baixar currículo",
    imageAlt: "Murilo Baron Pereira",
    badges: ["Full Stack", "APIs REST", "Webhooks", "Integrações", "Automação"],
  },
  about: {
    eyebrow: "Sobre mim",
    title: "Tecnologia com propósito e método",
    paragraphs: [
      "Olá, eu sou Murilo Baron. Sou profissional de tecnologia com experiência em suporte técnico, análise de sistemas, integrações e automação de processos.",
      "Ao longo da minha experiência, tive contato direto com plataformas de CRM, atendimento, automações, APIs e webhooks. Também passei a criar ferramentas próprias para centralizar informações e automatizar tarefas que antes eram executadas manualmente.",
      "Atualmente direciono minha carreira para o desenvolvimento de software, aprofundando conhecimentos em aplicações Full Stack, arquitetura, bancos de dados e integração de sistemas.",
    ],
    highlights: [
      "Suporte técnico e análise de sistemas",
      "APIs, webhooks e integrações entre plataformas",
      "Automação de processos operacionais",
      "Aplicações web criadas para problemas reais",
      "Aprendizado contínuo em desenvolvimento Full Stack",
    ],
  },
  servicesHeader: {
    eyebrow: "Serviços",
    title: "Soluções digitais para tirar ideias do papel",
    description:
      "Transformo necessidades de negócio em soluções digitais, trabalhando desde desenvolvimento web até sistemas, integrações, automações e suporte técnico.",
    ctaTitle: "Tem um projeto em mente?",
    ctaDescription:
      "Vamos conversar sobre sua ideia e encontrar a melhor forma de colocá-la em prática.",
    talk: "Falar comigo",
    viewProjects: "Ver projetos",
  },
  experienceHeader: {
    eyebrow: "Experiência",
    title: "Tecnologia aplicada a problemas reais",
    description:
      "Minha trajetória une suporte técnico, análise de sistemas, integrações, operações e desenvolvimento de soluções internas.",
  },
  interestsHeader: {
    eyebrow: "Áreas de interesse",
    title: "No que eu foco no dia a dia",
    description: "Temas que orientam meus estudos, decisões técnicas e projetos pessoais.",
  },
  interests: [
    ["Desenvolvimento Backend", "Serviços, regras de negócio e persistência."],
    ["APIs REST", "Design, versionamento e boas práticas."],
    ["Webhooks", "Eventos, entrega confiável e retries."],
    ["Integração entre Sistemas", "Conectando plataformas e dados."],
    ["Automação de Processos", "Reduzindo trabalho manual e erros."],
    ["Arquitetura de Software", "Estruturas claras e escaláveis."],
    ["Open Source", "Aprendizado e contribuição em comunidade."],
  ],
  technologiesHeader: {
    eyebrow: "Stack",
    title: "Tecnologias e habilidades",
    description:
      "Ferramentas e linguagens que fazem parte da minha experiência e dos meus estudos.",
  },
  projectsHeader: {
    eyebrow: "Projetos",
    title: "Projetos em destaque",
    description:
      "Uma seleção de projetos que representam meu foco em backend, integrações e produtos completos.",
    features: "Funcionalidades",
    photos: "Ver fotos",
    live: "Ver projeto",
    code: "Ver código",
    confidential: "Materiais preservados por confidencialidade.",
    more: (count: number) => `Ver mais ${count} projetos`,
    less: "Mostrar menos projetos",
    gallery: "Imagens do sistema",
    previous: "Foto anterior",
    next: "Próxima foto",
    soon: "Em breve",
  },
  projectFilterLabels: ["Todos", "Backend", "Full Stack", "APIs e Integrações", "Automação"],
  educationHeader: {
    journey: "Trajetória",
    academic: "Formação acadêmica",
    academicDescription: "Base acadêmica que fundamenta a prática diária e a evolução técnica.",
    learning: "Aprendizado contínuo",
    courses: "Cursos e certificações",
    coursesDescription:
      "Estudos que ampliam a minha atuação em backend, integrações e ferramentas.",
    certificate: "Ver certificado",
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos conversar?",
    description:
      "Estou aberto a novas oportunidades, projetos, colaborações e conversas sobre tecnologia. Envie uma mensagem e entrarei em contato.",
    direct: "Fale diretamente",
    directDescription: "Prefere um canal direto? Escolha o que for melhor para você.",
    name: "Nome completo",
    email: "E-mail",
    phone: "Telefone (opcional)",
    subject: "Assunto",
    message: "Mensagem",
    messagePlaceholder: "Sobre o que você gostaria de conversar?",
    opening: "Abrindo...",
    submit: "Continuar no WhatsApp",
    success: "WhatsApp aberto. Revise a mensagem e toque em enviar.",
    error: "Não foi possível enviar agora. Tente novamente em instantes.",
    validation: {
      name: "Informe seu nome completo.",
      email: "E-mail inválido.",
      subject: "Descreva brevemente o assunto.",
      message: "Escreva uma mensagem com pelo menos 10 caracteres.",
    },
    whatsappIntro: "Olá, Murilo! Encontrei seu contato pelo portfólio.",
    whatsappFields: {
      name: "Nome",
      email: "E-mail",
      phone: "Telefone",
      subject: "Assunto",
      message: "Mensagem",
    },
  },
  footer: {
    description: "Desenvolvido com tecnologia, dedicação e aprendizado contínuo.",
    navigate: "Navegar",
    contact: "Contato",
    rights: "Todos os direitos reservados.",
    whatsappLabel: "Conversar no WhatsApp",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    home: "Início",
    talk: "Fale comigo",
    language: "Idioma",
  },
} as const;

const english = {
  ...base,
  nav: [
    "Home",
    "About",
    "Services",
    "Experience",
    "Technologies",
    "Projects",
    "Education",
    "Contact",
  ],
  hero: {
    ...base.hero,
    role: "Full Stack Developer",
    available: "Available for new projects",
    specialty: "Web development, integrations and automation",
    intro:
      "I am looking for Junior Developer opportunities where I can apply my experience in web development, integrations, APIs and automation to build solutions for real-world challenges.",
    projects: "Explore my projects",
    contact: "Get in touch",
    resume: "Download résumé",
  },
  about: {
    eyebrow: "About",
    title: "Technology with purpose and method",
    paragraphs: [
      "Hi, I’m Murilo Baron, a technology professional with experience in technical support, systems analysis, integrations and process automation.",
      "Throughout my career, I have worked directly with CRM platforms, customer service systems, automations, APIs and webhooks. I also started building my own tools to centralize information and automate tasks that were previously handled manually.",
      "I am currently focusing my career on software development, deepening my knowledge of Full Stack applications, architecture, databases and systems integration.",
    ],
    highlights: [
      "Technical support and systems analysis",
      "APIs, webhooks and cross-platform integrations",
      "Operational process automation",
      "Web applications built for real-world problems",
      "Continuous learning in Full Stack development",
    ],
  },
  servicesHeader: {
    eyebrow: "Services",
    title: "Digital solutions that turn ideas into reality",
    description:
      "I turn business needs into digital solutions, from web development to systems, integrations, automation and technical support.",
    ctaTitle: "Have a project in mind?",
    ctaDescription: "Let’s discuss your idea and find the best way to bring it to life.",
    talk: "Talk to me",
    viewProjects: "View projects",
  },
  experienceHeader: {
    eyebrow: "Experience",
    title: "Technology applied to real-world challenges",
    description:
      "My background brings together technical support, systems analysis, integrations, operations and internal solution development.",
  },
  interestsHeader: {
    eyebrow: "Areas of interest",
    title: "What I focus on day to day",
    description: "Topics that guide my studies, technical decisions and personal projects.",
  },
  interests: [
    ["Backend Development", "Services, business rules and data persistence."],
    ["REST APIs", "Design, versioning and best practices."],
    ["Webhooks", "Events, reliable delivery and retries."],
    ["Systems Integration", "Connecting platforms and data."],
    ["Process Automation", "Reducing manual work and errors."],
    ["Software Architecture", "Clear, scalable structures."],
    ["Open Source", "Learning and contributing to the community."],
  ],
  technologiesHeader: {
    eyebrow: "Stack",
    title: "Technologies and skills",
    description: "Tools and languages that are part of my experience and current studies.",
  },
  projectsHeader: {
    eyebrow: "Projects",
    title: "Featured projects",
    description:
      "A selection of projects that represent my focus on backend development, integrations and end-to-end products.",
    features: "Key features",
    photos: "View photos",
    live: "View project",
    code: "View code",
    confidential: "Materials withheld for confidentiality.",
    more: (count: number) => `Show ${count} more projects`,
    less: "Show fewer projects",
    gallery: "System images",
    previous: "Previous photo",
    next: "Next photo",
    soon: "Coming soon",
  },
  projectFilterLabels: ["All", "Backend", "Full Stack", "APIs and Integrations", "Automation"],
  educationHeader: {
    journey: "Journey",
    academic: "Academic education",
    academicDescription:
      "An academic foundation that supports my daily practice and technical growth.",
    learning: "Continuous learning",
    courses: "Courses and certifications",
    coursesDescription:
      "Studies that expand my work in backend development, integrations and tools.",
    certificate: "View certificate",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let’s talk",
    description:
      "I’m open to new opportunities, projects, collaborations and conversations about technology. Send a message and I’ll get back to you.",
    direct: "Contact me directly",
    directDescription: "Prefer a direct channel? Choose what works best for you.",
    name: "Full name",
    email: "Email",
    phone: "Phone (optional)",
    subject: "Subject",
    message: "Message",
    messagePlaceholder: "What would you like to discuss?",
    opening: "Opening...",
    submit: "Continue on WhatsApp",
    success: "WhatsApp opened. Review the message and tap send.",
    error: "Unable to send right now. Please try again in a moment.",
    validation: {
      name: "Please enter your full name.",
      email: "Enter a valid email address.",
      subject: "Briefly describe the subject.",
      message: "Write a message with at least 10 characters.",
    },
    whatsappIntro: "Hi, Murilo! I found your contact through your portfolio.",
    whatsappFields: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      subject: "Subject",
      message: "Message",
    },
  },
  footer: {
    description: "Built with technology, dedication and continuous learning.",
    navigate: "Navigate",
    contact: "Contact",
    rights: "All rights reserved.",
    whatsappLabel: "Chat on WhatsApp",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Home",
    talk: "Talk to me",
    language: "Language",
  },
} as const;

const englishProjects = {
  "hiremind-ai": [
    "AI-powered web app for practicing job interviews, with personalized sessions, structured feedback and performance tracking.",
    [
      "Interview simulations with LLaMA 3",
      "Role, seniority and area setup",
      "Technical and behavioral interviews",
      "Structured feedback and scoring",
      "Progress and skills dashboard",
      "Local statistics storage",
    ],
  ],
  flowbridge: [
    "Backend API that receives webhooks, transforms events and routes data to external services with traceability and automatic retries.",
    [
      "Webhook intake and processing",
      "Payload transformation",
      "Event storage and lookup",
      "Detailed step-by-step logs",
      "Configurable automatic retries",
      "Manual failure reprocessing",
    ],
  ],
  "logistics-ticket-generator": [
    "Web tool that turns unstructured logistics information into ready-to-send messages for customers and delivery drivers, with integrated spreadsheet control.",
    [
      "Automatic extraction of copied data",
      "Messages for customers and delivery drivers",
      "Google Sheets integration",
      "Temporary ticket history",
      "Status and action tracking",
      "Complaint dashboard",
    ],
  ],
  starcore: [
    "Modular web platform developed to centralize business processes, integrations and automation. Sensitive details are omitted for confidentiality.",
    [
      "Modular web platform development",
      "Application architecture",
      "Systems integration",
      "Process automation",
      "Data management",
      "Administrative interface",
    ],
  ],
  "jt-base": [
    "Web system created from real logistics workflow challenges to centralize information and automate operational tracking.",
    [
      "Monitoring of held shipments",
      "Tracking of packages with no movement",
      "Ticket import and tracking",
      "Customer service message generator",
      "Configurable monitoring rules",
      "Operational indicators and metrics",
    ],
  ],
  portfolio: [
    "Website built to showcase my professional journey, projects, technical knowledge and certifications.",
    [
      "Professional introduction",
      "Projects and experience",
      "Technologies and certifications",
      "Contact form",
      "Responsive layout",
      "Professional links",
    ],
  ],
} as const;

const englishExperiences = {
  Bonistar: [
    "Full Stack Developer",
    "Current",
    "Currently working on the development and evolution of web applications across the product stack.",
    [
      "Full Stack application development and maintenance",
      "Work across frontend and backend features",
    ],
  ],
  "J&T Express": [
    "Operations and internal solutions development",
    "Current",
    "Operational base monitoring, shipment analysis and solution development to improve internal process control.",
    [
      "Monitoring of held and inactive shipments",
      "Ticket, incident and indicator tracking",
      "Operational bottleneck identification",
      "Development of an application to centralize and automate processes",
    ],
  ],
  SprintHub: [
    "Support Analyst II",
    "Apr 2024 – Oct 2025",
    "Technical support and problem analysis for CRM, customer service, automations and platform integrations.",
    [
      "L1/L2 technical support with SLA-based prioritization",
      "Creation of troubleshooting articles, flows and checklists",
      "Testing, validation and acceptance with Postman and Insomnia",
      "Analysis of APIs, JSON payloads, webhooks and integrations",
    ],
  ],
  "Atuação autônoma": [
    "Systems Implementation and Integrations",
    "Jul 2020 – present",
    "Implementation of flows, integrations and automations to connect platforms and support client operations.",
    [
      "Customer service, funnel and marketing automation setup",
      "Integrations between CRM, service channels, Olist and Bling",
      "Field mapping and JSON payload validation",
      "Process documentation and client training",
    ],
  ],
  "Novotel Itu Terras de São José Golf & Resorts": [
    "IT Intern",
    "Oct 2021 – Sep 2024",
    "Technical support and infrastructure assistance for hotel operations and corporate events.",
    [
      "Event support with dedicated links and segmented wireless networks",
      "Infrastructure, inventory, purchasing and contract support",
      "Support for operational technology requests",
    ],
  ],
  "Cama Inbox": [
    "Administrative Assistant",
    "Oct 2023 – Feb 2024",
    "Customer service and support for commercial and administrative routines.",
    [
      "Order entry and invoice issuance",
      "Order tracking through delivery",
      "Stock, requisition and administrative file control",
    ],
  ],
} as const;

const englishImageAlts: Record<string, string> = {
  "Tela do gerador de mensagens do Logistics Tools": "Logistics Tools message generator screen",
  "Tela de integração com planilha do Logistics Tools":
    "Logistics Tools spreadsheet integration screen",
  "Painel de relatórios operacionais do Gestão de Base":
    "Gestão de Base operational reports dashboard",
  "Tela de importação de planilhas do Gestão de Base": "Gestão de Base spreadsheet import screen",
  "Tela de conferência de recebimento do Gestão de Base": "Gestão de Base receiving review screen",
};

const englishCourseTitles: Record<string, string> = {
  "Programação do Zero": "Programming from Scratch",
  Robótica: "Robotics",
  "Desvendando a Blockchain": "Understanding Blockchain",
  "Arquitetura de Redes": "Network Architecture",
  "Gestão Comercial": "Commercial Management",
  Administração: "Business Administration",
  "Marketing Digital": "Digital Marketing",
  "Inteligência Emocional": "Emotional Intelligence",
};

const englishTopics: Record<string, string> = {
  Marketing: "Marketing",
  Contabilidade: "Accounting",
  "Departamento Pessoal": "Human Resources",
  "Teoria Geral da Administração": "General Management Theory",
  "Pontuação geral: 57/100": "Overall score: 57/100",
  "Listening: C1 Advanced": "Listening: C1 Advanced",
  "Reading: B1 Intermediate": "Reading: B1 Intermediate",
  "Proficiência em língua inglesa": "English language proficiency",
};

const englishTechItems: Record<string, string> = {
  "Integração entre sistemas": "Systems integration",
  "CRM e sistemas SaaS": "CRM and SaaS systems",
  "Automação de processos": "Process automation",
  "Análise e troubleshooting": "Analysis and troubleshooting",
  "Integrações com APIs": "API integrations",
  "Modelagem de fluxos": "Workflow modeling",
  "Deploy de aplicações web": "Web application deployment",
  "Suporte técnico N1/N2": "L1/L2 technical support",
  "Implantação e onboarding": "Implementation and onboarding",
  "Priorização por SLA": "SLA-based prioritization",
  "Desenvolvimento Full Stack": "Full Stack development",
  "Arquitetura de Software": "Software Architecture",
  "Português - nativo": "Portuguese — native",
  "Inglês - avançado": "English — advanced",
  "Japonês - iniciante": "Japanese — beginner",
  "Banco de dados": "Database",
};

export type PortfolioContent = typeof base & {
  projects: Array<(typeof projects)[number]>;
  services: Array<(typeof services)[number]>;
  experiences: Array<(typeof experiences)[number]>;
  education: Array<(typeof education)[number] & { status: string }>;
  courses: Array<(typeof courses)[number] & { category: string }>;
  courseCategories: string[];
  technologies: Array<(typeof technologies)[number]>;
  projectFilters: string[];
  projectFilterLabels: string[];
};

export function getContent(language: Language): PortfolioContent {
  if (language === "pt-BR")
    return {
      ...base,
      projects: copy(projects),
      services: copy(services),
      experiences: copy(experiences),
      education: copy(education),
      courses: copy(courses),
      courseCategories: [...courseCategories],
      technologies: copy(technologies),
      projectFilters: [...projectFilters],
    } as unknown as PortfolioContent;
  return {
    ...english,
    projects: projects.map((project) => ({
      ...project,
      description: englishProjects[project.id as keyof typeof englishProjects][0],
      features: englishProjects[project.id as keyof typeof englishProjects][1],
      tech: project.tech.map((item) => englishTechItems[item] ?? item),
      visualNote:
        project.visualNote === "API backend - projeto sem interface gráfica"
          ? "Backend API — no graphical interface"
          : project.visualNote === "Projeto confidencial - imagens e código não disponíveis"
            ? "Confidential project — images and code unavailable"
            : project.visualNote,
      images: project.images?.map((image) => ({
        ...image,
        alt: englishImageAlts[image.alt] ?? image.alt,
      })),
    })),
    services: services.map((service) => ({
      ...service,
      ...{
        "Desenvolvimento Web": {
          title: "Web Development",
          description: "Fast, accessible digital experiences tailored to every screen.",
          items: [
            "Landing pages",
            "Institutional websites",
            "Responsive interfaces",
            "Frontend development",
          ],
        },
        "Sistemas e Dashboards": {
          title: "Systems and Dashboards",
          description: "Custom tools to organize data, decisions and business workflows.",
          items: ["Internal systems", "Admin panels", "Dashboards", "Business process tools"],
        },
        "Integrações e APIs": {
          title: "Integrations and APIs",
          description: "Reliable connections between platforms, services and data sources.",
          items: [
            "REST APIs",
            "Webhooks",
            "Platform integrations",
            "External service integrations",
          ],
        },
        Automações: {
          title: "Automation",
          description: "Workflows that reduce manual work and make operations more efficient.",
          items: [
            "Process automation",
            "Elimination of manual tasks",
            "Systems integration",
            "Automated workflows",
            "Forms and CRM",
          ],
        },
        "Manutenção e Suporte": {
          title: "Maintenance and Support",
          description: "Technical support to keep websites and systems stable and evolving.",
          items: [
            "Fixes",
            "Troubleshooting",
            "Enhancements",
            "Ongoing maintenance",
            "Technical support",
          ],
        },
        "Deploy e DevOps": {
          title: "Deployment and DevOps",
          description: "Application publishing and configuration with clear, repeatable processes.",
          items: [
            "Docker",
            "Vercel",
            "Git/GitHub",
            "GitHub Actions",
            "Application deployment",
            "Environment configuration",
          ],
        },
      }[service.title]!,
    })),
    experiences: experiences.map((experience) => {
      const value = englishExperiences[experience.company as keyof typeof englishExperiences];
      return {
        ...experience,
        company:
          experience.company === "Atuação autônoma" ? "Independent work" : experience.company,
        role: value[0],
        period: value[1],
        description: value[2],
        activities: value[3],
      };
    }),
    education: education.map((item) => ({
      ...item,
      period: "Aug 2021 – paused",
      status: "Paused",
      description:
        "Incomplete degree, with studies focused on software development and systems analysis.",
    })),
    courses: courses.map((course) => ({
      ...course,
      title: englishCourseTitles[course.title] ?? course.title,
      hours: course.hours?.replace("horas", "hours"),
      category: (
        {
          "Desenvolvimento Web": "Web Development",
          "Tecnologia e Infraestrutura": "Technology and Infrastructure",
          Ferramentas: "Tools",
          "Negócios e Carreira": "Business and Career",
          Idiomas: "Languages",
          Outros: "Other",
        } as Record<string, string>
      )[course.category],
      topics: course.topics.map((topic) => englishTopics[topic] ?? topic),
    })),
    courseCategories: [
      "Web Development",
      "Technology and Infrastructure",
      "Tools",
      "Business and Career",
      "Languages",
      "Other",
    ],
    technologies: technologies.map((technology) => ({
      ...technology,
      title: (
        {
          "Experiência prática": "Hands-on experience",
          "Competências profissionais": "Professional skills",
          "Em aprofundamento": "Currently deepening",
          Idiomas: "Languages",
        } as Record<string, string>
      )[technology.title],
      description: (
        {
          "Tecnologias e competências aplicadas em estudos e projetos":
            "Technologies and skills applied in studies and projects",
          "Conhecimentos desenvolvidos na atuação profissional":
            "Knowledge developed through professional experience",
          "Tecnologias que fazem parte dos meus estudos atuais":
            "Technologies that are part of my current studies",
          "Idiomas e níveis de proficiência": "Languages and proficiency levels",
        } as Record<string, string>
      )[technology.description],
      items: technology.items.map((item) => englishTechItems[item] ?? item),
    })),
    projectFilters: [...projectFilters],
  } as unknown as PortfolioContent;
}

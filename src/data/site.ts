export const site = {
  name: "Murilo Baron Pereira",
  role: "Programador Full Stack",
  location: "Itu, SP",
  resumeUrl: "/documents/curriculo-murilo-baron-pereira.pdf",
  photoUrl: "/images/murilo.webp",
  email: "murilopereira1461@gmail.com",

  url: "https://murilobaron.netlify.app/",
  whatsapp: "WHATSAPP_COMERCIAL_A_CONFIRMAR",
  diagnosis: "R$ 197",
  implementation: "R$ 1.000 – R$ 3.000",
  customSystem: "R$ 1.500 – R$ 3.000",
  payment: {
    "pt-BR": "50% no início e 50% na entrega. Em projetos maiores, podemos parcelar por etapas.",
    en: "50% upfront and 50% on delivery. For larger projects, we can arrange milestone payments.",
  },
  hero: {
    "pt-BR": {
      headline: "Implantação de CRM, SAC e automações",
      accent: "para sair do improviso.",
      description:
        "Configuro funis, WhatsApp e integrações para sua equipe responder mais rápido e perder menos leads. Entrego o fluxo testado, com treinamento e documentação.",
    },
    en: {
      headline: "CRM, customer support and automation",
      accent: "built around your team.",
      description:
        "I set up sales pipelines, WhatsApp and integrations so your team can respond faster and follow up on leads. I test the workflow, train your team and document each step.",
    },
  },
  projectLinks: {
    hiremind: "https://github.com/Rilobaron/HireMind-AI",
    flowbridge: "https://github.com/Rilobaron/flowbridge-api",
    logistics: "https://github.com/Rilobaron/Logistics-Tool-Ticket-Generator",
  },
  social: {
    github: "https://github.com/Rilobaron",
    linkedin: "https://www.linkedin.com/in/murilo-baron-pereira/",
    instagram: "https://www.instagram.com/rilobaron/",
  },
};

export const nav = ["servicos", "processo", "experiencia", "projetos", "faq"].map((id) => ({
  href: "#" + id,
}));
export const hasWhatsApp = /^[1-9]\d{7,14}$/.test(site.whatsapp);
const message = encodeURIComponent(
  "Olá, Murilo. Quero um diagnóstico da minha operação de CRM/atendimento. Hoje meu principal problema é: ",
);
export const diagnosisHref = hasWhatsApp
  ? "https://wa.me/" + site.whatsapp + "?text=" + message
  : "mailto:" + site.email + "?subject=Diagn%C3%B3stico%20CRM&body=" + message;
export const title = site.name + " — Implantação de CRM, SAC e Automações";
export const description =
  "Implantação de CRM, SAC, WhatsApp e automações para PMEs e agências, com integrações, treinamento e documentação. Diagnóstico online com plano de correção priorizado.";

import { site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";
import { SectionHeader } from "./SectionHeader";
export function Experience() {
  const en = useI18n().language === "en";
  const jobs = [
    [
      "SprintHub",
      en
        ? "CRM and support onboarding, user training and help articles. I used checklists, tracked SLAs and investigated API and webhook issues using JSON payloads."
        : "Conduzi o onboarding de CRM e SAC, treinei usuários e escrevi artigos de suporte. Usei checklists, acompanhei SLAs e investiguei falhas em APIs e webhooks analisando dados em JSON.",
    ],
    [
      en ? "Independent work since 2020" : "Atuação autônoma desde 2020",
      en
        ? "I configure sales pipelines, support queues and marketing automations. My work includes Olist and Bling, team training and documentation."
        : "Configuro funis de vendas, filas de atendimento e automações de marketing. Também trabalho com Olist e Bling, documento os processos e treino as equipes.",
    ],
    [
      "StarCore · Bonistar",
      en
        ? "Full Stack development for a tourism platform covering reservations, vouchers, rates and finance. I work with Supabase, PostgreSQL and webhooks."
        : "Desenvolvimento Full Stack em uma plataforma de turismo que reúne reservas, vouchers, tarifários e financeiro. Trabalho com Supabase, PostgreSQL e integrações por webhooks.",
    ],
  ];
  return (
    <section id="experiencia" className="container-p py-16 grid gap-8 lg:grid-cols-[2fr_3fr]">
      <div id="sobre">
        <SectionHeader
          eyebrow={en ? "Experience" : "Experiência"}
          title={
            en
              ? "From onboarding to Full Stack development"
              : "Do onboarding ao desenvolvimento Full Stack"
          }
        />
        <div className="mt-6 flex gap-5 font-semibold underline underline-offset-4">
          <a href={site.social.linkedin}>LinkedIn</a>
          <a href={site.resumeUrl}>{en ? "Résumé" : "Currículo"} (PDF)</a>
        </div>
      </div>
      <div id="tecnologias" className="space-y-6">
        {jobs.map(([title, body]) => (
          <article key={title}>
            <h3 className="font-bold text-xl">{title}</h3>
            <p className="mt-2 text-slate-700 leading-relaxed">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

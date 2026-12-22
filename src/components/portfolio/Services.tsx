import { Check, Plus } from "lucide-react";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";
import { SectionHeader } from "./SectionHeader";
import { DiagnosisLink } from "./Hero";

export function Services() {
  const { language } = useI18n(),
    en = language === "en";
  const pains = en
    ? [
        "WhatsApp leads go unanswered after the first message.",
        "You pay for a CRM that the team barely uses.",
        "Support depends on spreadsheets and memory.",
        "People retype data because tools are disconnected.",
        "Automations fail or create duplicates and nobody knows how to fix them.",
      ]
    : [
        "O lead chega pelo WhatsApp e ninguém faz o follow-up.",
        "A empresa paga pelo CRM, mas a equipe quase não usa.",
        "O atendimento depende de planilhas e da memória de cada pessoa.",
        "Os sistemas não conversam e a equipe redigita os mesmos dados.",
        "A automação quebra, duplica registros e ninguém sabe corrigir.",
      ];
  const steps = en
    ? [
        "Review the current workflow",
        "Agree on a plan and fixed quote",
        "Set up the workflow",
        "Test with your team",
        "Train users and hand over documentation",
      ]
    : [
        "Diagnóstico do fluxo atual",
        "Plano e proposta fechada",
        "Implantação do fluxo",
        "Teste com a equipe",
        "Treinamento, documentação e entrega",
      ];
  const deliverables = en
    ? [
        "Map of your current workflow",
        "Bottlenecks and their causes",
        "Prioritized action plan",
        "Fixed project quote",
      ]
    : [
        "Mapa do fluxo atual",
        "Identificação dos gargalos",
        "Plano de correção por prioridade",
        "Orçamento fechado para o projeto",
      ];
  return (
    <>
      <section className="container-p py-16 grid gap-8 lg:grid-cols-[2fr_3fr]">
        <SectionHeader
          eyebrow={en ? "Common issues" : "Problemas que resolvo"}
          title={
            en ? "Where do leads slip through the cracks?" : "Em que etapa o atendimento trava?"
          }
        />
        <ul className="divide-y">
          {pains.map((pain, i) => (
            <li key={pain} className="flex gap-4 py-3 first:pt-0">
              <span aria-hidden className="text-[#795810] font-semibold">
                0{i + 1}
              </span>
              {pain}
            </li>
          ))}
        </ul>
      </section>
      <section id="servicos" className="bg-secondary/60 py-16">
        <div className="container-p">
          <SectionHeader
            eyebrow={en ? "Services" : "Serviços"}
            title={en ? "Start with a workflow review" : "Comece pelo diagnóstico da operação"}
          />
          <div className="grid gap-6 mt-8 lg:grid-cols-[.9fr_1.1fr]">
            <article className="bg-graphite text-white rounded-3xl p-6 sm:p-9">
              <h3 className="text-xl font-bold">{en ? "Online review" : "Diagnóstico online"}</h3>
              <p className="text-gold text-4xl font-bold my-4">{site.diagnosis}</p>
              <p>
                {en
                  ? "Paid, fixed scope. The full fee goes toward your project."
                  : "Serviço pago, com escopo fechado. Se contratar o projeto, desconto o valor integral."}
              </p>
              <ul className="space-y-3 my-6">
                {deliverables.map((d) => (
                  <li className="flex gap-3" key={d}>
                    <Check className="text-gold shrink-0" size={20} aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
              <DiagnosisLink />
            </article>
            <div className="grid gap-5">
              {[
                [
                  en
                    ? "CRM, customer support and automation"
                    : "Implantação de CRM, SAC e automações",
                  site.implementation,
                  en
                    ? "Pricing depends on complexity. Includes setup, integrations, testing, training, documentation, support and maintenance throughout the project."
                    : "O valor depende da complexidade. Inclui implantação, integrações, testes, treinamento, documentação, suporte e manutenção durante o projeto.",
                ],
                [
                  en ? "Custom systems" : "Criação de sistemas sob medida",
                  site.customSystem,
                  en
                    ? "I build systems around your team's workflow. The price depends on the scope, features and integrations you need."
                    : "Desenvolvo sistemas para a rotina da sua equipe. O valor varia conforme o escopo, as funcionalidades e as integrações necessárias.",
                ],
              ].map(([title, price, body], i) => (
                <article className="rounded-3xl border bg-white p-6 sm:px-8" key={title}>
                  <h3 className="font-bold text-xl">{title}</h3>
                  <p className="my-2 text-[#795810] font-semibold">{price}</p>
                  <p className="leading-relaxed text-slate-700">{body}</p>
                  {i === 1 && (
                    <p className="mt-3 text-sm font-medium">
                      {site.payment[language]}{" "}
                      {en ? "Timeline set after the review." : "Prazo definido após o diagnóstico."}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="processo" className="bg-graphite text-white py-12">
        <div className="container-p">
          <h2 className="font-bold text-3xl">{en ? "How it works" : "Como funciona"}</h2>
          <ol className="mt-7 grid gap-5 md:grid-cols-5">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4 md:flex-col border-t border-white/20 pt-4">
                <span className="text-gold font-bold">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
export function FAQ() {
  const en = useI18n().language === "en";
  const questions = en
    ? [
        [
          "Which CRM do you work with?",
          "I have hands-on experience with SprintHub. For other tools I check the available features, API and plan limits before quoting.",
        ],
        [
          "Do we need to switch tools?",
          "Usually we can start with your current setup. I recommend switching only if a specific limitation blocks the workflow.",
        ],
        ["Is the fee credited?", "Yes. I deduct the full review fee from your project price."],
        [
          "How much does a project cost?",
          `CRM, support and automation setup costs ${site.implementation} depending on complexity, including support and maintenance during the project. Custom systems cost ${site.customSystem} depending on scope.`,
        ],
        ["How do payments work?", site.payment.en],
        [
          "Can you improve an existing system?",
          "Yes. I offer adjustments, training and support for a fixed quote.",
        ],
        [
          "Do you train our team?",
          "Yes. We test a real scenario together and your team receives a short guide.",
        ],
        [
          "Can you integrate WhatsApp with other systems?",
          "Yes, subject to Meta permissions and the APIs available. I can connect lead routing, chatbots and AI agents with human handoff.",
        ],
        [
          "How do we start?",
          "Use the review link and describe your main issue. We confirm scope and payment and schedule the online session.",
        ],
        [
          "Do you work internationally?",
          "I offer remote technical support and onboarding in English and Portuguese. We can confirm availability for your time zone before booking.",
        ],
      ]
    : [
        [
          "Você trabalha com qual CRM?",
          "Tenho experiência prática com o SprintHub. Para outros CRMs, verifico os recursos, a API e os limites do seu plano antes de fechar a proposta.",
        ],
        [
          "Preciso trocar de sistema?",
          "Primeiro avalio o que sua ferramenta já permite fazer. Só recomendo a troca se uma limitação concreta impedir o fluxo necessário.",
        ],
        [
          "O diagnóstico é abatido?",
          "Sim. Desconto o valor integral do diagnóstico se você contratar o projeto comigo.",
        ],
        [
          "Quanto custa um projeto?",
          `A implantação de CRM, SAC e automações custa ${site.implementation}, conforme a complexidade, com suporte e manutenção durante o projeto. Sistemas sob medida custam ${site.customSystem}, conforme o escopo.`,
        ],
        ["Como funciona o pagamento?", site.payment["pt-BR"]],
        [
          "Você ajusta sistemas que já estão em uso?",
          "Sim. Ofereço ajustes, treinamento e suporte sob proposta fechada.",
        ],
        [
          "Você treina minha equipe?",
          "Sim. Testamos um caso da rotina juntos e a equipe recebe um guia curto para consultar depois.",
        ],
        [
          "Você faz integração com WhatsApp e outros sistemas?",
          "Sim. Verifico as permissões da Meta e as APIs e webhooks disponíveis. Posso configurar distribuição de leads, chatbots e agentes de IA com transferência para a equipe.",
        ],
        [
          "Como começamos?",
          "Clique em pedir diagnóstico e descreva seu principal problema. Combinamos o escopo e o pagamento e agendamos a conversa online.",
        ],
        [
          "Você também atende empresas fora do Brasil?",
          "Ofereço suporte técnico e onboarding remoto em português e inglês. Confirmamos a disponibilidade para o seu fuso horário antes de agendar.",
        ],
      ];
  return (
    <div className="container-p py-14">
      <div className="grid gap-8 md:grid-cols-2 border-y py-9">
        <section>
          <h2 className="font-bold text-xl mb-3">{en ? "A good fit for" : "Para quem é"}</h2>
          <p>
            {en
              ? "Small businesses and agencies already handling sales or support, with someone on the team to validate the workflow."
              : "PMEs e agências que já vendem ou atendem, perdem tempo com tarefas manuais e têm alguém para validar o fluxo."}
          </p>
        </section>
        <section>
          <h2 className="font-bold text-xl mb-3">{en ? "Outside the scope" : "Para quem não é"}</h2>
          <p>
            {en
              ? "Spam, platform rule violations, a bot expected to sell on its own or projects without an internal owner."
              : "Quem espera um robô que venda sozinho, quer enviar spam, burlar regras das plataformas ou tocar um projeto sem responsável interno."}
          </p>
        </section>
      </div>
      <section id="faq" className="mt-14 max-w-3xl mx-auto">
        <h2 className="font-bold text-3xl mb-6">
          {en ? "Frequently asked questions" : "Perguntas frequentes"}
        </h2>
        {questions.map(([q, a]) => (
          <details key={q} className="group border-b">
            <summary className="flex items-center justify-between gap-3 py-5 font-semibold">
              {q}
              <Plus aria-hidden className="shrink-0 group-open:rotate-45" />
            </summary>
            <p className="pb-5 text-slate-700 leading-relaxed">{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}

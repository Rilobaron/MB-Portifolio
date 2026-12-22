import { ArrowUpRight, ArrowDown } from "lucide-react";
import { site, diagnosisHref } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

export function DiagnosisLink() {
  const { language } = useI18n();
  return (
    <a
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-4 text-center text-sm font-bold text-black hover:brightness-110"
      href={diagnosisHref}
    >
      {language === "en" ? "Request a workflow review" : "Pedir diagnóstico da minha operação"}
      <ArrowUpRight size={18} className="shrink-0" aria-hidden />
    </a>
  );
}
export function Hero() {
  const { language } = useI18n(),
    en = language === "en",
    copy = site.hero[language];
  return (
    <section id="inicio" className="bg-graphite text-white">
      <div className="container-p grid items-center gap-9 pt-25 pb-12 lg:grid-cols-[1.62fr_1fr] lg:gap-14 lg:pt-32 lg:pb-20">
        <div>
          <p className="flex items-center gap-3 text-xs uppercase tracking-[.16em] font-semibold text-gold">
            <span className="gold-line" />
            {en ? "For small businesses and agencies" : "Para PMEs e agências"}
          </p>
          <h1 className="mt-5 font-extrabold text-[clamp(2rem,5vw,3.65rem)] leading-[1.09] tracking-[-.045em] text-balance">
            {copy.headline} <span className="text-gold">{copy.accent}</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-white/85 sm:text-lg">
            {copy.description}
          </p>
          <p className="mt-7 text-sm leading-6">
            {en ? "Online review" : "Diagnóstico online"} ·{" "}
            <strong className="text-lg text-gold">{site.diagnosis}</strong>{" "}
            <span className="text-white/75">
              {en ? "credited toward your project" : "abatidos do projeto"}
            </span>
            <span className="block">
              {en ? "CRM, support & automation" : "CRM, SAC e automações"} · {site.implementation}
            </span>
            <span className="block">
              {en ? "Custom systems" : "Sistemas sob medida"} · {site.customSystem}
            </span>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 max-sm:flex-col max-sm:items-stretch">
            <DiagnosisLink />
            <a
              href="#experiencia"
              className="inline-flex items-center justify-center gap-2 py-3 text-sm font-semibold hover:text-gold"
            >
              {en ? "Experience and projects" : "Ver experiência e projetos"}
              <ArrowDown size={16} aria-hidden />
            </a>
          </div>
        </div>
        <figure className="relative mx-auto w-full max-w-[410px] overflow-hidden rounded-3xl">
          <img
            src={site.photoUrl}
            width="840"
            height="1050"
            fetchPriority="high"
            alt={site.name}
            className="w-full object-cover max-lg:aspect-square"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/80 to-transparent px-6 pt-20 pb-6">
            <p className="font-display font-bold text-xl">{site.name}</p>
            <p className="mt-1 text-sm text-gold">
              {en
                ? "Full Stack Developer · CRM since 2020"
                : "Desenvolvedor Full Stack · CRM desde 2020"}
            </p>
          </figcaption>
        </figure>
        <p
          lang="en"
          className="border-t border-white/15 pt-5 text-sm leading-6 text-white/75 lg:col-span-2 lg:-mt-3 lg:-mb-9"
        >
          <a className="hover:underline" href={site.social.linkedin}>
            <strong className="text-white">
              Bilingual Technical Support &amp; Onboarding Specialist
            </strong>{" "}
            — CRM, WhatsApp, APIs and automations. <span className="text-gold">LinkedIn ↗</span>
          </a>
        </p>
      </div>
    </section>
  );
}

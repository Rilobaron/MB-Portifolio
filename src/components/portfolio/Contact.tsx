import { site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";
import { DiagnosisLink } from "./Hero";
export function Contact() {
  const en = useI18n().language === "en";
  return (
    <section id="contato" className="bg-graphite text-white text-center">
      <div className="container-p py-16 border-b border-white/15">
        <h2 className="text-3xl font-bold">
          {en ? "Where does your team lose time?" : "Onde sua equipe perde tempo hoje?"}
        </h2>
        <p className="my-5 text-white/85">
          {en
            ? "Tell me which system you use and where things get stuck. Online review"
            : "Conte qual sistema você usa e em que etapa o trabalho trava. Diagnóstico online por"}{" "}
          {site.diagnosis}.
        </p>
        <DiagnosisLink />
        <p className="mt-5 break-all">
          <a className="underline underline-offset-4" href={"mailto:" + site.email}>
            {site.email}
          </a>
        </p>
      </div>
    </section>
  );
}

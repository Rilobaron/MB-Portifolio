import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { useI18n } from "@/i18n/I18nProvider";

export function About() {
  const { content: t } = useI18n();
  return (
    <section id="sobre" className="py-20 md:py-28 bg-white">
      <div className="container-p grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-start">
        <div>
          <SectionHeader eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="mt-8 space-y-5 text-[15px] md:text-base leading-relaxed text-graphite/85">
            <p>{t.about.paragraphs[0]}</p>
            <p>{t.about.paragraphs[1]}</p>
            <p>{t.about.paragraphs[2]}</p>
          </div>
        </div>

        <ul className="grid gap-3 lg:mt-16">
          {t.about.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)] hover:border-gold/60 hover:shadow-md transition"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-gold mt-0.5" />
              <span className="text-graphite">{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

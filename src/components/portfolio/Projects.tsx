import { useMemo, useState } from "react";
import { ExternalLink, Github, LockKeyhole, Images, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SectionHeader } from "./SectionHeader";
import { useI18n } from "@/i18n/I18nProvider";

export function Projects() {
  const { content: t } = useI18n();
  const [filter, setFilter] = useState("Todos");
  const [showAll, setShowAll] = useState(false);
  const [galleryProjectId, setGalleryProjectId] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const filtered = useMemo(
    () =>
      filter === "Todos"
        ? t.projects
        : t.projects.filter((p) => p.categories.includes(filter as never)),
    [filter, t.projects],
  );
  const galleryProject = t.projects.find((project) => project.id === galleryProjectId) ?? null;

  return (
    <section id="projetos" className="overflow-hidden bg-secondary/60 py-16 md:py-28">
      <div className="container-p">
        <SectionHeader
          eyebrow={t.projectsHeader.eyebrow}
          title={t.projectsHeader.title}
          description={t.projectsHeader.description}
        />

        <div className="mt-7 flex flex-wrap gap-2">
          {t.projectFilters.map((f, index) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                filter === f
                  ? "bg-graphite text-white border-graphite"
                  : "bg-white text-graphite border-border hover:border-gold/70"
              }`}
            >
              {t.projectFilterLabels[index]}
            </button>
          ))}
        </div>

        <div className="mt-6 grid items-start gap-5 md:mt-8 md:grid-cols-2 md:gap-6">
          {filtered.map((p, index) => (
            <article
              key={p.id}
              className={`group flex-col rounded-3xl border border-border bg-white overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_25px_50px_-30px_rgba(0,0,0,0.25)] hover:border-gold/60 ${
                index < 2 || showAll ? "flex" : "hidden"
              }`}
            >
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold text-graphite">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{p.description}</p>

                {p.tech.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-secondary px-2 py-0.5 text-xs text-graphite/80 border border-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {p.confidential ? (
                  <p className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-sm text-ash">
                    <LockKeyhole className="h-4 w-4 text-gold" />
                    {t.projectsHeader.confidential}
                  </p>
                ) : (
                  <div className="mt-5 grid grid-cols-1 gap-2 border-t border-border pt-4 min-[390px]:flex min-[390px]:flex-wrap sm:mt-6">
                    {p.images?.length ? (
                      <button
                        type="button"
                        onClick={() => {
                          setGalleryProjectId(p.id);
                          setActiveImage(0);
                        }}
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-graphite px-4 py-2 text-sm font-medium text-white transition hover:bg-black"
                      >
                        <Images className="h-4 w-4 text-gold" />
                        {t.projectsHeader.photos} ({p.images.length})
                      </button>
                    ) : null}
                    {p.liveUrl ? (
                      <ProjectLink
                        href={p.liveUrl}
                        icon={ExternalLink}
                        label={t.projectsHeader.live}
                        soon={t.projectsHeader.soon}
                        primary
                      />
                    ) : null}
                    {p.repoUrl ? (
                      <ProjectLink
                        href={p.repoUrl}
                        icon={Github}
                        label={t.projectsHeader.code}
                        soon={t.projectsHeader.soon}
                      />
                    ) : null}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {filtered.length > 2 && (
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            className="mt-6 flex min-h-11 w-full items-center justify-center rounded-full border border-graphite bg-white px-5 py-2.5 text-sm font-semibold text-graphite"
          >
            {showAll ? t.projectsHeader.less : t.projectsHeader.more(filtered.length - 2)}
          </button>
        )}
      </div>

      <Dialog
        open={Boolean(galleryProject)}
        onOpenChange={(open) => {
          if (!open) {
            setGalleryProjectId(null);
            setActiveImage(0);
          }
        }}
      >
        <DialogContent className="flex max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-6xl flex-col overflow-hidden rounded-2xl border-white/10 bg-graphite p-0 text-white sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:rounded-3xl">
          {galleryProject?.images?.length ? (
            <>
              <div className="shrink-0 border-b border-white/10 px-4 py-3 pr-12 sm:px-5 sm:py-4">
                <DialogTitle className="font-display text-lg sm:text-xl">
                  {galleryProject.name}
                </DialogTitle>
                <DialogDescription className="mt-1 text-white/60">
                  {t.projectsHeader.gallery} — {activeImage + 1} / {galleryProject.images.length}
                </DialogDescription>
              </div>

              <figure className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
                <img
                  src={galleryProject.images[activeImage].src}
                  alt={galleryProject.images[activeImage].alt}
                  className="block max-h-[calc(100dvh-9.5rem)] w-full object-contain sm:max-h-[calc(100dvh-11rem)]"
                />
                {galleryProject.images.length > 1 ? (
                  <>
                    <GalleryButton
                      label={t.projectsHeader.previous}
                      side="left"
                      onClick={() =>
                        setActiveImage((current) =>
                          current === 0 ? galleryProject.images!.length - 1 : current - 1,
                        )
                      }
                      icon={ChevronLeft}
                    />
                    <GalleryButton
                      label={t.projectsHeader.next}
                      side="right"
                      onClick={() =>
                        setActiveImage((current) =>
                          current === galleryProject.images!.length - 1 ? 0 : current + 1,
                        )
                      }
                      icon={ChevronRight}
                    />
                  </>
                ) : null}
              </figure>
              <p className="shrink-0 px-4 py-2.5 text-center text-xs text-white/70 sm:px-5 sm:py-3 sm:text-sm">
                {galleryProject.images[activeImage].alt}
              </p>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function GalleryButton({
  label,
  side,
  onClick,
  icon: Icon,
}: {
  label: string;
  side: "left" | "right";
  onClick: () => void;
  icon: typeof ChevronLeft;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-white shadow-lg backdrop-blur transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:w-11 ${
        side === "left" ? "left-2 md:left-4" : "right-2 md:right-4"
      }`}
    >
      <Icon className="h-6 w-6" />
    </button>
  );
}

function ProjectLink({
  href,
  icon: Icon,
  label,
  soon,
  primary = false,
}: {
  href?: string;
  icon: typeof ExternalLink;
  label: string;
  soon: string;
  primary?: boolean;
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition";
  const styles = primary
    ? "bg-graphite text-white hover:bg-black"
    : "border border-border text-graphite hover:border-gold/70 hover:text-black";

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={soon}
        className={`${base} border border-dashed border-border text-ash/70 cursor-not-allowed`}
      >
        <Icon className="h-4 w-4" />
        {label}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles}`}>
      <Icon className={`h-4 w-4 ${primary ? "text-gold" : ""}`} />
      {label}
    </a>
  );
}

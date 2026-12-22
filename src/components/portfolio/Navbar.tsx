import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, content: t } = useI18n();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur border-b border-border shadow-[0_1px_0_rgba(0,0,0,0.02)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-p flex h-16 items-center justify-between gap-3">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5" title={t.footer.home}>
          <Logo />
          <span
            className={`truncate font-display text-sm font-extrabold tracking-tight transition-colors min-[360px]:text-base ${
              scrolled ? "text-graphite" : "text-white"
            }`}
          >
            {site.name.split(" ").slice(0, 2).join(" ")}
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {nav.map((n, index) => (
            <a
              key={n.href}
              href={n.href}
              className={`relative rounded-sm text-sm transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                scrolled ? "text-graphite/80 hover:text-graphite" : "text-white/80 hover:text-white"
              }`}
            >
              {t.nav[index]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSelector
            language={language}
            setLanguage={setLanguage}
            label={t.footer.language}
            dark={!scrolled}
          />
          <a
            href="#contato"
            className="hidden items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-black lg:inline-flex"
          >
            {t.footer.talk}
            <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSelector
            language={language}
            setLanguage={setLanguage}
            label={t.footer.language}
            dark={!scrolled}
          />
          <button
            aria-expanded={open}
            aria-label={open ? t.footer.closeMenu : t.footer.openMenu}
            onClick={() => setOpen(!open)}
            className={scrolled ? "p-2" : "p-2 text-white"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="bg-graphite text-white px-5 py-3 max-h-[75dvh] overflow-auto lg:hidden">
          {[...nav, { href: "#contato" }].map((n, i) => (
            <a key={n.href} href={n.href} className="block py-3" onClick={() => setOpen(false)}>
              {t.nav[i] ?? t.footer.contact}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function LanguageSelector({
  language,
  setLanguage,
  label,
  dark,
}: {
  language: "pt-BR" | "en";
  setLanguage: (language: "pt-BR" | "en") => void;
  label: string;
  dark: boolean;
}) {
  const inactive = dark ? "text-white/65 hover:text-white" : "text-graphite/80 hover:text-graphite";
  return (
    <div
      className="inline-flex items-center rounded-full border border-current/15 p-1"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => setLanguage("pt-BR")}
        aria-pressed={language === "pt-BR"}
        className={`rounded-full px-2 py-1 text-xs font-semibold transition ${language === "pt-BR" ? "bg-gold text-black" : inactive}`}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-full px-2 py-1 text-xs font-semibold transition ${language === "en" ? "bg-gold text-black" : inactive}`}
      >
        EN
      </button>
    </div>
  );
}

import { useI18n } from "@/i18n/I18nProvider";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Services, FAQ } from "@/components/portfolio/Services";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { site, description } from "@/data/site";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    links: [{ rel: "canonical", href: site.url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          description,
          url: site.url,
          sameAs: Object.values(site.social),
        }),
      },
    ],
  }),
});

function Index() {
  const { language } = useI18n();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Experience />
        <Projects />
        <details className="container-p py-6">
          <summary className="font-semibold">
            {language === "en" ? "Education and certificates" : "Formação e certificados"}
          </summary>
          <Education />
        </details>
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

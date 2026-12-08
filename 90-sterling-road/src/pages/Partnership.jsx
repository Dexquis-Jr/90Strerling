import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import SectionHeading from "../components/SectionHeading";
import PartnersMarquee from "../components/PartnersMarquee";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { partnerLogos, partners } from "../data/siteData";
import partenaire from "../Images/partenaire.avif";

const partnerItems = partners.map((name) => ({
  name,
  logo: partnerLogos[name] ?? null,
}));

export default function Partnership() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].partnershipPage;

  return (
    <main className="pt-20">
      <Helmet>
        <title>{language === "fr" ? "Partenariats | 90 Sterling Road Inc." : "Partnerships | 90 Sterling Road Inc."}</title>
        <meta name="description" content={language === "fr" ? "Découvrez les opportunités de partenariat avec 90 Sterling Road Inc." : "Explore partnership opportunities with 90 Sterling Road Inc."} />
        <link rel="canonical" href="https://90-sterling.vercel.app/partnership" />
      </Helmet>
      <section className="bg-ink py-24 text-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="eyebrow">{copy.eyebrow}</div>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
              {copy.text}
            </p>
          </div>
          <img
            src={partenaire}
            alt={
              language === "fr"
                ? "Partenariat professionnel"
                : "Professional partnership"
            }
            className="aspect-[4/3] rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="py-24">
        <div className="container-page">
          <SectionHeading eyebrow={copy.section} title={copy.sectionTitle} />

          <div className="mt-14">
            <PartnersMarquee
              items={partnerItems}
              direction="left"
              duration={28}
              className="h-24"
            />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow={copy.finance}
            title={copy.financeTitle}
            text={copy.financeText}
          />
          <div className="grid gap-4">
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-bold">{copy.credit}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {language === "fr"
                  ? "Un instrument de financement cité dans le document institutionnel."
                  : "A financing instrument referenced in the institutional document."}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-bold">{copy.escrow}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {language === "fr"
                  ? "Une autre modalité mentionnée pour sécuriser les opérations."
                  : "Another mechanism mentioned to secure operations."}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-bold">{copy.startup}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {language === "fr"
                  ? "Une option destinée au lancement des projets selon les conditions convenues."
                  : "An option intended to launch projects according to agreed conditions."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

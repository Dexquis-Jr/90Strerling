import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";
import SterlingWord from "../Images/SterlingWord.png";

export default function About() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].about;
  const { principles } = getSiteContent(language);

  return (
    <main className="pt-20">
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
            src={SterlingWord}
            alt={language === "fr" ? "Bâtiment moderne" : "Modern building"}
            className="aspect-[4/3] rounded-3xl object-cover"
          />
        </div>
      </section>
      <section className="py-24">
        <div className="container-page grid gap-16 lg:grid-cols-2">
          <SectionHeading
            eyebrow={copy.identity}
            title={copy.identityTitle}
            text={copy.identityText}
          />
          <div className="space-y-8 text-base leading-8 text-slate-600">
            <p>
              {language === "fr"
                ? "Notre capacité repose sur une combinaison de compétences en architecture, ingénierie, construction, gestion d’actifs, énergie, technologie et développement de projets."
                : "Our capacity is built on a combination of skills in architecture, engineering, construction, asset management, energy, technology and project development."}
            </p>
            <p>
              {language === "fr"
                ? "Nous travaillons à proposer des solutions sur mesure pour répondre aux défis complexes des clients, des gouvernements et des communautés."
                : "We work to provide tailored solutions to the complex challenges faced by clients, governments and communities."}
            </p>
            <p>
              {language === "fr"
                ? "Notre vision pour l’Afrique est liée à l’amélioration des infrastructures, à la création d’emplois, à l’accès aux services essentiels et à la croissance économique durable."
                : "Our vision for Africa is linked to improved infrastructure, job creation, access to essential services and sustainable economic growth."}
            </p>
          </div>
        </div>
      </section>
      <section className="bg-sand py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.method}
            title={copy.methodTitle}
            center
          />
          <div className="mt-14 grid gap-5 md:grid-cols-5">
            {principles.map((p, i) => (
              <motion.div
                key={p.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl bg-white p-6"
              >
                <span className="text-sm font-bold text-gold">{p.number}</span>
                <h3 className="mt-8 text-xl font-bold">{p.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {p.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

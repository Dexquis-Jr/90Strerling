import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";
import Poto from "../Images/travail/Poto.jpeg";
import Beton from "../Images/travail/beton.jpeg";
import { Helmet } from "react-helmet-async";

export default function About() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].about;
  const { principles } = getSiteContent(language);

  const slides = [
    {
      image: Poto,
      eyebrow: language === "fr" ? "Notre histoire" : "Our story",
      title:
        language === "fr"
          ? "Une société ivoirienne tournée vers l’action"
          : "An Ivorian company focused on delivery",
      text:
        language === "fr"
          ? "Depuis Abidjan, 90 Sterling Road Inc. Côte d’Ivoire porte des initiatives dans les infrastructures, l’énergie et le développement territorial."
          : "Based in Abidjan, 90 Sterling Road Inc. Côte d’Ivoire advances initiatives in infrastructure, energy and regional development.",
    },
    {
      image: Beton,
      eyebrow: language === "fr" ? "Notre méthode" : "Our method",
      title:
        language === "fr"
          ? "Des fondations solides pour des projets durables"
          : "Strong foundations for lasting impact",
      text:
        language === "fr"
          ? "Chaque réalisation repose sur une expertise pointue, une rigueur de projet et un engagement durable."
          : "Every project is driven by deep expertise, operational rigor, and a long-term vision.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      <Helmet>
        <title>À propos de nous | 90 Sterling Road Inc.</title>

        <meta
          name="description"
          content="90 Sterling Road Inc. fournit des solutions d'infrastructure, d'ingénierie, d'énergie, d'eau et de technologie."
        />
        <link
          rel="canonical"
          href="https://90-sterling.vercel.app/about"
        />
      </Helmet>
      ;
      <main className="pt-20">
        <section className="relative isolate overflow-hidden bg-ink py-0 text-white">
          <div className="relative min-h-[760px]">
            <div className="absolute inset-0">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slides[currentSlide].image}
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1.03 }}
                  exit={{ opacity: 0, scale: 1.06 }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-r from-[#071926]/90 via-[#071926]/50 to-[#071926]/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071926] via-[#071926]/20 to-transparent" />
            </div>

            <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1400px] items-end px-4 pb-16 pt-36 sm:px-6 lg:px-10">
              <div className="max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.28em] text-gold backdrop-blur-sm"
                >
                  {copy.eyebrow}
                </motion.div>
                <motion.h1
                  key={slides[currentSlide].title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="max-w-xl text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl"
                >
                  {slides[currentSlide].title}
                </motion.h1>
                <motion.p
                  key={slides[currentSlide].text}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-7 max-w-xl text-lg leading-8 text-white/75"
                >
                  {slides[currentSlide].text}
                </motion.p>

                <div className="mt-8 flex items-center gap-2">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.title}
                      type="button"
                      aria-label={`Afficher la diapositive ${index + 1}`}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2.5 rounded-full transition-all ${
                        index === currentSlide
                          ? "w-8 bg-gold"
                          : "w-2.5 bg-white/60 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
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
                  ? "Le groupe basé aux États-Unis constitue l’arrière-plan international de cette implantation. Ses références à l’étranger sont présentées séparément et ne sont pas attribuées à la société ivoirienne."
                  : "The group based in the United States provides the international context for this local presence. Its overseas references are presented separately and are not attributed to the Ivorian company."}
              </p>
            </div>
          </div>
          <div className="container-page mt-16">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
                {language === "fr" ? "Un réseau international en appui" : "Supported by an international network"}
              </p>
              <h2 className="mt-4 text-2xl font-bold text-ink">
                {language === "fr" ? "Le groupe américain 90 Sterling Road" : "The US-based 90 Sterling Road group"}
              </h2>
              <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600">
                {language === "fr"
                  ? "La société ivoirienne s’inscrit dans l’environnement international de 90 Sterling Road aux États-Unis. Cette dimension apporte un réseau de partenaires et des références internationales complémentaires. La priorité de cette présentation reste toutefois l’entité ivoirienne, ses activités et ses projets en Côte d’Ivoire."
                  : "The Ivorian company is part of the wider 90 Sterling Road environment in the United States. This international dimension brings a network of partners and complementary international references. This presentation nevertheless prioritizes the Ivorian entity, its activities and its projects in Côte d’Ivoire."}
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
                  <span className="text-sm font-bold text-gold">
                    {p.number}
                  </span>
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
    </>
  );
}

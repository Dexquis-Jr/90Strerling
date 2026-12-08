import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";
import groupe1 from "../Images/travail/groupe1.jpeg";
import groupe2 from "../Images/travail/groupe2.jpeg";
import alainDessea from "../Images/leader/AlainDessea.jpeg";
import anthonyCarrucci from "../Images/leader/AnthonyCarruci.jpeg";
import davidWilson from "../Images/leader/DavidWilson.jpeg";
import dwight from "../Images/leader/Dwight.jpg";
// import firmin from "../Images/leader/Firmin.jpeg";
import rickGenoski from "../Images/leader/RickGenoski.jpeg";
import stevenTSung from "../Images/leader/StevenTSung.jpeg";
import yuriyStus from "../Images/leader/YuriyStus.jpeg";

const leaderPhotos = {
  "Dwight Charlton": dwight,
  "Glussedoue Alain Dessea": alainDessea,
  "Rick Genoski": rickGenoski,
  "Anthony Carrucci": anthonyCarrucci,
  "David Wilson": davidWilson,
  "Steven T. Sung": stevenTSung,
  "Yuriy Stus": yuriyStus,
  // "Firmin Nkamleu Ngassam": firmin,
};

export default function Team() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].teamPage;
  const { leaders } = getSiteContent(language);

  const slides = [
    {
      image: groupe1,
      eyebrow: language === "fr" ? "Équipe" : "Team",
      title:
        language === "fr"
          ? "Des talents engagés pour des projets impactants"
          : "Talented people driving meaningful projects",
      text:
        language === "fr"
          ? "Notre équipe associe expertise, vision de long terme et esprit de collaboration pour créer des projets qui font la différence."
          : "Our team blends expertise, long-term vision, and collaboration to build projects that make a real difference.",
    },
    {
      image: groupe2,
      eyebrow: language === "fr" ? "Collaboration" : "Collaboration",
      title:
        language === "fr"
          ? "Une énergie collective au service de l’excellence"
          : "Collective energy driving excellence",
      text:
        language === "fr"
          ? "Chaque compétence est valorisée pour concevoir des solutions solides, inspirantes et adaptées aux enjeux actuels."
          : "Every skill contributes to thoughtful solutions that are inspiring, resilient, and tailored to today’s challenges.",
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
    <main className="pt-20">
      <Helmet>
        <title>{language === "fr" ? "Notre équipe | 90 Sterling Road Inc." : "Our Team | 90 Sterling Road Inc."}</title>
        <meta name="description" content={language === "fr" ? "Découvrez l’équipe dirigeante et les talents de 90 Sterling Road Inc." : "Meet the leadership and team behind 90 Sterling Road Inc."} />
        <link rel="canonical" href="https://90-sterling.vercel.app/team" />
      </Helmet>
      <section className="relative isolate overflow-hidden bg-ink py-0 text-white">
        <div className="relative min-h-[680px]">
          <div className="absolute inset-0 overflow-hidden">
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
            <div className="absolute inset-0 bg-gradient-to-r from-[#071926]/90 via-[#071926]/55 to-[#071926]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071926] via-[#071926]/20 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[680px] max-w-[1400px] items-end px-4 pb-16 pt-32 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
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
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.leadership}
            title={copy.leadershipTitle}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader, i) => {
              const photo = leaderPhotos[leader.name];
              const initials = leader.name
                .split(" ")
                .map((x) => x[0])
                .slice(0, 2)
                .join("");

              return (
                <motion.article
                  key={leader.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    {photo ? (
                      <img
                        src={photo}
                        alt={leader.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center bg-ink text-3xl font-bold text-gold">
                        {initials}
                      </div>
                    )}
                  </div>

                  <div className="p-7">
                    <h2 className="text-xl font-bold">{leader.name}</h2>
                    <p className="mt-2 text-sm font-bold text-gold">
                      {leader.role}
                    </p>
                    <p className="mt-5 text-sm leading-7 text-slate-600">
                      {leader.text}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

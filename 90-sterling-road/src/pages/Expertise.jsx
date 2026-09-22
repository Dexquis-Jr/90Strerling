import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Cpu,
  Droplets,
  RadioTower,
  Zap,
  ChartNoAxesCombined,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";
import logomenwork from "../Images/travail/logomenwork.jpeg";
import manwork from "../Images/travail/manwork.jpeg";

import Eaux1 from "../Images/expertise/Eaux1.webp";
import Eaux2 from "../Images/expertise/Eau2.webp";
import Energie1 from "../Images/expertise/Energie1.webp";
import Energie2 from "../Images/expertise/Energie2.webp";
import Gestion1 from "../Images/expertise/gestion1.webp";
import Gestion2 from "../Images/expertise/gestion2.webp";
import grandO1 from "../Images/expertise/grandO1.webp";
import grandO2 from "../Images/expertise/grandO2.webp";
import tech1 from "../Images/expertise/tech1.webp";
import tech2 from "../Images/expertise/tech2.webp";
import telecom1 from "../Images/expertise/telecom1.webp";
import telecom2 from "../Images/expertise/telecom2.webp";
import { Helmet } from "react-helmet-async";

const icons = {
  Building2,
  Cpu,
  Droplets,
  RadioTower,
  Zap,
  ChartNoAxesCombined,
};
import expertiseimg from "../Images/expertiseimg.avif";

const expertiseMedia = {
  "Major infrastructure": [grandO1, grandO2],
  "Water & sanitation": [Eaux1, Eaux2],
  "Clean energy": [Energie1, Energie2],
  Technologies: [tech1, tech2],
  Telecomunication: [telecom1, telecom2],
  "Project management": [Gestion2, Gestion1],
};

function ExpertiseCard({ item, index, language }) {
  const [currentImage, setCurrentImage] = useState(0);
  const images = expertiseMedia[item.title] || [manwork];

  useEffect(() => {
    if (images.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [images]);

  const Icon = icons[item.icon] || Building2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-900"
    >
      <div className="relative h-[360px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={`${item.title}-${currentImage}`}
            src={images[currentImage]}
            alt={item.title}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-[#071926]/95 via-[#071926]/45 to-[#071926]/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,169,72,0.25),transparent_28%)]" />

        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 text-gold backdrop-blur-sm">
              <Icon size={22} />
            </div>
            <span className="rounded-full border border-white/15 bg-black/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
              0{index + 1}
            </span>
          </div>

          <div className="max-w-[85%] rounded-2xl border border-white/10 bg-[#071926]/35 p-4 backdrop-blur-[2px]">
            <h2 className="text-2xl font-bold text-white">{item.title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              {item.text}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Expertise() {
  
  const { language } = useLanguage();
  const copy = uiTranslations[language].expertisePage;
  const { expertise } = getSiteContent(language);

  const slides = [
    {
      image: logomenwork,
      eyebrow: language === "fr" ? "Expertise" : "Expertise",
      title:
        language === "fr"
          ? "Des solutions intelligentes pour des projets de demain"
          : "Smart solutions for the projects of tomorrow",
      text:
        language === "fr"
          ? "Nous mobilisons des compétences multi-sectorielles pour concevoir des infrastructures durables, performantes et ambitieuses."
          : "We bring cross-sector expertise to design sustainable, high-performing, and ambitious infrastructure.",
    },
    {
      image: manwork,
      eyebrow: language === "fr" ? "Méthode" : "Approach",
      title:
        language === "fr"
          ? "Une exécution rigoureuse, de la stratégie à la livraison"
          : "Rigorous delivery from strategy to completion",
      text:
        language === "fr"
          ? "Chaque étape est pilotée avec précision pour garantir qualité, sécurité et valeur ajoutée pour nos partenaires."
          : "Every stage is carefully managed to secure quality, safety, and lasting value for our partners.",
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
    <><Helmet>
    <title>Notre Expertise | 90 Sterling Road Inc.</title>

    <meta
      name="description"
      content="Découvrez l'expertise de 90 Sterling Road Inc. en matière d'infrastructures, d'eau, d'énergie, de technologie, de transport et de gestion de projets."
    />

    <link
      rel="canonical"
      href="https://90-strerling-alpha.vercel.app/expertise"
    />
  </Helmet>;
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
            <div className="absolute inset-0 bg-gradient-to-r from-[#071926]/90 via-[#071926]/55 to-[#071926]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071926] via-[#071926]/20 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1400px] items-end px-4 pb-16 pt-36 sm:px-6 lg:px-10">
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
        <div className="container-page grid gap-6 md:grid-cols-2">
          {expertise.map((item, i) => (
            <ExpertiseCard
              key={item.title}
              item={item}
              index={i}
              language={language}
            />
          ))}
        </div>
      </section>
      <section className="bg-blue-100 py-24 text-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow={copy.management}
            title={copy.managementTitle}
            text={copy.managementText}
            className="text-white"
          />
          <img
            className="aspect-[4/3] rounded-3xl object-cover"
            src={expertiseimg}
            alt={language === "fr" ? "Gestion de projet" : "Project management"}
          />
        </div>
      </section>
    </main>
    </>
  );
}

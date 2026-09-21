import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";

function ProjectImageSlider({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images.length > 1;
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!hasMultipleImages) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((index) => (index === images.length - 1 ? 0 : index + 1));
    }, 3000);

    return () => clearInterval(intervalId);
  }, [hasMultipleImages, images.length]);

  const previous = () => {
    setCurrentIndex((index) => (index === 0 ? images.length - 1 : index - 1));
  };

  const next = () => {
    setCurrentIndex((index) => (index === images.length - 1 ? 0 : index + 1));
  };

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={`${title}-${currentIndex}`}
          src={images[currentIndex]}
          alt={title}
          id={title}
          initial={shouldReduceMotion ? false : { opacity: 0, x: 80 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, x: -80 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          drag={hasMultipleImages ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) next();
            if (info.offset.x > 70) previous();
          }}
          className="aspect-[4/3] w-full object-cover transition duration-700 ease-in-out hover:grayscale-0"
        />
      </AnimatePresence>

      {hasMultipleImages && (
        <>
          <button
            type="button"
            onClick={previous}
            className="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
            aria-label="Image précédente"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
            aria-label="Image suivante"
          >
            <ChevronRight size={16} />
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
            {images.map((_, index) => (
              <button
                key={`${title}-${index}`}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 w-2.5 rounded-full transition ${currentIndex === index ? "bg-gold" : "bg-white/60"}`}
                aria-label={`Afficher l’image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Projects() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].projectsPage;
  const { projects } = getSiteContent(language);
  const defaultFilter = language === "fr" ? "Tous" : "All";
  const [filter, setFilter] = useState(defaultFilter);

  useEffect(() => {
    setFilter(defaultFilter);
  }, [language, defaultFilter]);

  const filters = [defaultFilter, ...new Set(projects.map((p) => p.category))];
  const visible =
    filter === defaultFilter
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <main className="pt-20">
      <section className="bg-ink py-24 text-white">
        <div className="container-page">
          <div className="eyebrow">{copy.eyebrow}</div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            {copy.text}
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.portfolio}
            title={copy.portfolioTitle}
            text={copy.portfolioText}
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${filter === f ? "bg-ink text-white" : "bg-sand text-ink hover:bg-gold"}`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, index) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.55 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white"
              >
                <ProjectImageSlider
                  images={p.images ?? [p.image]}
                  title={p.title}
                />

                <div className="p-6">
                  <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-ink">
                    {p.category}
                  </span>
                  <h2 className="mt-5 text-2xl font-bold">{p.title}</h2>
                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={15} />
                    {p.location}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    {p.text}
                  </p>
                  <p className="mt-6 font-bold text-gold">{p.amount}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

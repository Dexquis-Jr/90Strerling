import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/siteData";

function ProjectImageSlider({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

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
    <div className="relative">
      <img
        src={images[currentIndex]}
        alt={title}
        className="aspect-[4/3] w-full object-cover  transition duration-700 ease-in-out hover:grayscale-0"
      />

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
  const [filter, setFilter] = useState("Tous");
  const filters = ["Tous", ...new Set(projects.map((p) => p.category))];
  const visible =
    filter === "Tous"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <main className="pt-20">
      <section className="bg-ink py-24 text-white">
        <div className="container-page">
          <div className="eyebrow">Nos réalisations</div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Des projets qui relient les communautés aux opportunités.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Découvrez une sélection de projets présentés dans le dossier
            institutionnel de 90 Sterling Road Inc.
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Portfolio"
            title="Projets de référence"
            text="Filtrez les projets par domaine d’intervention."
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
            {visible.map((p) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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

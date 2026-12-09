import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { getSiteContent } from "../data/siteData";
import { Helmet } from "react-helmet-async";

function ProjectImageSlider({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images.length > 1;
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!hasMultipleImages) return undefined;
    const timer = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % images.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [hasMultipleImages, images.length]);

  const previous = () => setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  const next = () => setCurrentIndex((index) => (index + 1) % images.length);

  return (
    <div className="relative overflow-hidden bg-slate-100">
      {images.length > 0 ? (
        <>
          <AnimatePresence mode="wait">
            <motion.img
              key={`${title}-${currentIndex}`}
              src={images[currentIndex]}
              alt={title}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="aspect-[16/10] w-full object-cover"
            />
          </AnimatePresence>
          {hasMultipleImages && (
            <>
              <button type="button" onClick={previous} aria-label="Image précédente" className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white"><ChevronLeft size={18} /></button>
              <button type="button" onClick={next} aria-label="Image suivante" className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white"><ChevronRight size={18} /></button>
            </>
          )}
        </>
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-[#10283a] to-[#31556a] px-8 text-center text-white">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/75">90 Sterling Road · Côte d’Ivoire</span>
        </div>
      )}
    </div>
  );
}

const statusStyles = {
  completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  "in-progress": "bg-blue-50 text-blue-800 ring-blue-200",
  preparation: "bg-amber-50 text-amber-800 ring-amber-200",
  "to-confirm": "bg-slate-100 text-slate-700 ring-slate-200",
  "group-reference": "bg-slate-100 text-slate-700 ring-slate-200",
};

function ProjectCard({ project, language, groupReference = false }) {
  const labels = {
    completed: language === "fr" ? "Achevé" : "Completed",
    "in-progress": language === "fr" ? "En cours" : "In progress",
    preparation: language === "fr" ? "En préparation" : "In preparation",
    "to-confirm": language === "fr" ? "Statut à confirmer" : "Status to be confirmed",
    "group-reference": language === "fr" ? "Référence du groupe" : "Group reference",
  };
  return (
    <motion.article layout initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <ProjectImageSlider images={project.images ?? (project.image ? [project.image] : [])} title={project.title} />
      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-ink">{project.category}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${statusStyles[project.status] ?? statusStyles["to-confirm"]}`}>{labels[project.status] ?? labels["to-confirm"]}</span>
        </div>
        <h3 className="mt-5 text-xl font-bold leading-snug text-ink">{project.title}</h3>
        <p className="mt-3 flex items-center gap-2 text-sm text-slate-500"><MapPin size={15} />{project.location}</p>
        <p className="mt-4 text-sm leading-7 text-slate-600">{project.text}</p>
        {project.statusNote && <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-6 text-slate-600">{project.statusNote}</p>}
        {project.amount && <p className="mt-4 text-sm font-bold text-ink">{project.amount}</p>}
        {project.source && <p className="mt-3 text-xs text-slate-500">{language === "fr" ? "Source :" : "Source:"} {project.source}</p>}
        {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ink underline decoration-gold underline-offset-4 hover:text-gold">{language === "fr" ? "Consulter la source" : "View source"} <ExternalLink size={14} /></a>}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { language } = useLanguage();
  const { projects } = getSiteContent(language);
  const localProjects = projects.filter((project) => project.status !== "group-reference");
  const groupProjects = projects.filter((project) => project.status === "group-reference");
  const sections = [
    {
      key: "completed",
      title: language === "fr" ? "Projets achevés" : "Completed projects",
      intro: language === "fr" ? "Projets dont l’achèvement et la réception sont confirmés." : "Projects whose completion and handover are confirmed.",
    },
    {
      key: "in-progress",
      title: language === "fr" ? "Projets en cours" : "Projects in progress",
      intro: language === "fr" ? "Opérations dont l’exécution est actuellement confirmée." : "Projects with currently confirmed execution.",
    },
    {
      key: "preparation",
      title: language === "fr" ? "Projets en préparation" : "Projects in preparation",
      intro: language === "fr" ? "Initiatives annoncées, en structuration ou en phase de préparation contractuelle." : "Announced initiatives under structuring or contractual preparation.",
    },
    {
      key: "to-confirm",
      title: language === "fr" ? "Statut à confirmer" : "Status to be confirmed",
      intro: language === "fr" ? "Références pour lesquelles le calendrier communiqué est arrivé à échéance ou dont la situation doit être actualisée." : "References whose reported schedule has elapsed or whose current status needs an update.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>{language === "fr" ? "Projets en Côte d’Ivoire et références du groupe | 90 Sterling Road" : "Projects in Côte d’Ivoire and group references | 90 Sterling Road"}</title>
        <meta name="description" content={language === "fr" ? "Découvrez les projets et initiatives de 90 Sterling Road Inc. Côte d’Ivoire, classés selon leur statut réel, ainsi que les références internationales du groupe." : "Explore 90 Sterling Road Inc. Côte d’Ivoire projects and initiatives, classified by verified status, alongside the group's international references."} />
        <link rel="canonical" href="https://90-sterling.vercel.app/projects" />
      </Helmet>
      <main className="pt-20">
        <section className="bg-ink py-24 text-white">
          <div className="container-page">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">{language === "fr" ? "Notre présence en Côte d’Ivoire" : "Our presence in Côte d’Ivoire"}</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">{language === "fr" ? "Des projets au service du développement local." : "Projects supporting local development."}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-white/70">{language === "fr" ? "Cette page met d’abord en lumière les initiatives et références de 90 Sterling Road Inc. Côte d’Ivoire. Chaque projet est présenté selon son niveau d’avancement, sans confondre annonce, préparation et réalisation achevée." : "This page first highlights the initiatives and references of 90 Sterling Road Inc. Côte d’Ivoire. Each project is presented according to its stage, distinguishing announcements, preparation and completed work."}</p>
          </div>
        </section>

        <section className="py-20">
          <div className="container-page">
            <SectionHeading eyebrow={language === "fr" ? "Projets ivoiriens" : "Ivorian projects"} title={language === "fr" ? "Les initiatives de 90 Sterling Road en Côte d’Ivoire" : "90 Sterling Road initiatives in Côte d’Ivoire"} text={language === "fr" ? "Les informations publiées sont accompagnées de leur source lorsque celle-ci est disponible. Un statut non confirmé est explicitement signalé." : "Published information is accompanied by its source where available. Unconfirmed status is explicitly identified."} />
            <div className="mt-14 space-y-16">
              {sections.map((section) => {
                const items = localProjects.filter((project) => project.status === section.key);
                if (!items.length && !["completed", "in-progress"].includes(section.key)) return null;
                return (
                  <section key={section.key}>
                    <div className="mb-7 border-b border-slate-200 pb-5">
                      <h2 className="text-2xl font-bold text-ink">{section.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-slate-500">{section.intro}</p>
                    </div>
                    {items.length > 0 ? (
                      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {items.map((project) => <ProjectCard key={project.title} project={project} language={language} />)}
                      </div>
                    ) : (
                      <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm leading-7 text-slate-600">
                        {language === "fr"
                          ? section.key === "completed"
                            ? "Aucun projet achevé et réceptionné n’est confirmé par les sources actuellement disponibles."
                            : "Aucun projet dont l’exécution actuelle est confirmée n’est renseigné à ce jour."
                          : section.key === "completed"
                            ? "No completed and formally handed-over project is confirmed by the sources currently available."
                            : "No project with currently confirmed execution is listed at this time."}
                      </p>
                    )}
                  </section>
                );
              })}
            </div>
            {localProjects.length === 0 && <p className="mt-10 text-slate-600">{language === "fr" ? "Aucun projet ivoirien n’est actuellement renseigné." : "No Ivorian projects are currently listed."}</p>}
          </div>
        </section>

        {groupProjects.length > 0 && (
          <section className="bg-sand py-20">
            <div className="container-page">
              <SectionHeading eyebrow={language === "fr" ? "Réseau international" : "International network"} title={language === "fr" ? "Références du groupe aux États-Unis" : "Group references in the United States"} text={language === "fr" ? "Ces références internationales sont présentées séparément. Elles ne sont pas attribuées automatiquement à la société ivoirienne." : "These international references are presented separately and are not automatically attributed to the Ivorian entity."} />
              <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {groupProjects.map((project) => <ProjectCard key={project.title} project={project} language={language} groupReference />)}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

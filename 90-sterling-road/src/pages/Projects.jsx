import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, ExternalLink } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";
import manwork from "../Images/travail/manwork.jpeg";
import { Helmet } from "react-helmet-async";

const statusLabels = {
  fr: {
    completed: "Achevé — réception confirmée",
    inProgress: "Projets en cours",
    preparationTitle: "Projets en préparation",
    "in-progress": "En cours — achèvement à confirmer",
    preparation: "En préparation",
    "group-reference": "Référence internationale du groupe",
    completedIntro: "Projets dont l’achèvement est documenté.",
    inProgressIntro: "Projets annoncés comme engagés ; leur avancement doit être actualisé.",
    preparationIntro: "Projets annoncés, structurés ou en phase de démarches. Ils ne sont pas présentés comme des réalisations achevées.",
    emptyCompleted: "Aucun projet achevé en Côte d’Ivoire n’est actuellement publié avec une preuve de réception ou d’achèvement vérifiable.",
    localTitle: "Projets et initiatives en Côte d’Ivoire",
    groupTitle: "Références internationales du groupe",
    groupIntro: "Ces références illustrent l’expérience internationale présentée par le groupe. Elles ne sont pas des projets exécutés par la filiale ivoirienne.",
    source: "Source",
  },
  en: {
    completed: "Completed — handover confirmed",
    inProgress: "Projects in progress",
    preparationTitle: "Projects in preparation",
    "in-progress": "In progress — completion to be confirmed",
    preparation: "In preparation",
    "group-reference": "International group reference",
    completedIntro: "Projects with documented completion.",
    inProgressIntro: "Projects reported as underway; progress needs to be updated.",
    preparationIntro: "Announced, structured or administrative-stage projects. They are not presented as completed achievements.",
    emptyCompleted: "No completed Côte d’Ivoire project is currently published with verifiable handover or completion evidence.",
    localTitle: "Projects and initiatives in Côte d’Ivoire",
    groupTitle: "The group’s international references",
    groupIntro: "These references illustrate the group’s international experience. They are not projects attributed to the Ivorian subsidiary.",
    source: "Source",
  },
};

function ProjectImageSlider({ images = [], title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images.length > 1;
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!hasMultipleImages || shouldReduceMotion) return undefined;
    const intervalId = setInterval(() => {
      setCurrentIndex((index) => (index === images.length - 1 ? 0 : index + 1));
    }, 3500);
    return () => clearInterval(intervalId);
  }, [hasMultipleImages, images.length, shouldReduceMotion]);

  const previous = () => setCurrentIndex((index) => (index === 0 ? images.length - 1 : index - 1));
  const next = () => setCurrentIndex((index) => (index === images.length - 1 ? 0 : index + 1));

  if (!images.length) {
    return (
      <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-[#10283b] via-[#1d4054] to-[#b38b48] p-8 text-center text-white">
        <div>
          <span className="text-xs font-bold uppercase tracking-[.25em] text-white/70">90 Sterling Road · Côte d’Ivoire</span>
          <p className="mt-3 text-2xl font-semibold">{title}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={`${title}-${currentIndex}`}
          src={images[currentIndex]}
          alt={title}
          initial={shouldReduceMotion ? false : { opacity: 0, x: 50 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, x: -50 }}
          transition={{ duration: 0.45 }}
          drag={hasMultipleImages ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) next();
            if (info.offset.x > 70) previous();
          }}
          className="aspect-[4/3] w-full object-cover"
        />
      </AnimatePresence>
      {hasMultipleImages && (
        <>
          <button type="button" onClick={previous} aria-label="Previous image" className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white"><ChevronLeft size={18} /></button>
          <button type="button" onClick={next} aria-label="Next image" className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white"><ChevronRight size={18} /></button>
        </>
      )}
    </div>
  );
}

function ProjectCard({ project, language, labels }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <ProjectImageSlider images={project.images ?? (project.image ? [project.image] : [])} title={project.title} />
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-ink">{project.category}</span>
          <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">{labels[project.status]}</span>
        </div>
        <h3 className="mt-5 text-xl font-bold leading-snug">{project.title}</h3>
        <p className="mt-3 flex items-start gap-2 text-sm text-slate-500"><MapPin size={15} className="mt-0.5 shrink-0" />{project.location}</p>
        <p className="mt-4 text-sm leading-7 text-slate-600">{project.text}</p>
        {project.statusNote && <p className="mt-4 rounded-xl bg-sand/70 p-4 text-sm leading-6 text-slate-700">{project.statusNote}</p>}
        <p className="mt-4 text-sm font-bold text-ink">{project.amount}</p>
        {project.source && <p className="mt-4 text-xs leading-5 text-slate-500">{labels.source} : {project.source}</p>}
        {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-gold underline-offset-4">{language === "fr" ? "Consulter la source" : "View source"} <ExternalLink size={14} /></a>}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].projectsPage;
  const { projects } = getSiteContent(language);
  const labels = statusLabels[language];
  const localProjects = projects.filter((project) => project.status !== "group-reference");
  const groupProjects = projects.filter((project) => project.status === "group-reference");
  const completed = localProjects.filter((project) => project.status === "completed");
  const inProgress = localProjects.filter((project) => project.status === "in-progress");
  const preparation = localProjects.filter((project) => project.status === "preparation");

  const renderSection = (title, intro, items, emptyText) => (
    <section className="mt-16">
      <SectionHeading eyebrow={language === "fr" ? "Côte d’Ivoire" : "Côte d’Ivoire"} title={title} text={intro} />
      {items.length ? (
        <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((project) => <ProjectCard key={project.title} project={project} language={language} labels={labels} />)}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm leading-7 text-slate-600">{emptyText}</p>
      )}
    </section>
  );

  return (
    <>
      <Helmet>
        <title>{language === "fr" ? "Projets en Côte d’Ivoire | 90 Sterling Road Inc." : "Projects in Côte d’Ivoire | 90 Sterling Road Inc."}</title>
        <meta name="description" content={language === "fr" ? "Projets et initiatives de 90 Sterling Road en Côte d’Ivoire, avec un statut transparent : achevé, en cours ou en préparation." : "90 Sterling Road projects and initiatives in Côte d’Ivoire, with transparent completed, in-progress and preparation statuses."} />
        <link rel="canonical" href="https://90-sterling.vercel.app/projects" />
      </Helmet>
      <main className="pt-20">
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <div className="absolute inset-0"><img src={manwork} alt="" className="h-full w-full object-cover opacity-35" /><div className="absolute inset-0 bg-gradient-to-r from-[#071926]/95 via-[#071926]/80 to-[#071926]/55" /></div>
          <div className="container-page relative z-10 flex min-h-[520px] items-end pb-16 pt-36">
            <div className="max-w-3xl">
              <p className="eyebrow">{copy.eyebrow}</p>
              <h1 className="mt-4 text-5xl font-semibold leading-tight sm:text-6xl">{copy.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{copy.text}</p>
            </div>
          </div>
        </section>
        <div className="container-page py-20">
          {renderSection(labels.completed, labels.completedIntro, completed, labels.emptyCompleted)}
          {renderSection(labels.inProgress, labels.inProgressIntro, inProgress, language === "fr" ? "Aucun projet n’est actuellement classé dans cette catégorie." : "No projects are currently listed in this category.")}
          {renderSection(labels.preparationTitle, labels.preparationIntro, preparation, language === "fr" ? "Aucun projet n’est actuellement classé dans cette catégorie." : "No projects are currently listed in this category.")}
          <section className="mt-24 border-t border-slate-200 pt-16">
            <SectionHeading eyebrow={language === "fr" ? "Expérience du groupe" : "Group experience"} title={labels.groupTitle} text={labels.groupIntro} />
            <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {groupProjects.map((project) => <ProjectCard key={project.title} project={project} language={language} labels={labels} />)}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

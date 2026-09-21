import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  Globe2,
  Leaf,
  Network,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import {
  fadeUp,
  fadeUpDelayed,
  imageReveal,
  scaleIn,
  staggerContainer,
  staggerItem,
} from "../animations/variants";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";
import logo from "../Images/logo90Sterling.png";
import imghome from "../Images/imghome.avif";

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 500], [0, 80]);
  const { language } = useLanguage();
  const copy = uiTranslations[language].home;
  const { principles, expertise, projects } = getSiteContent(language);

  return (
    <main>
      <section className="relative overflow-hidden bg-[#0b1727] pt-32 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(200,154,69,.25),transparent_35%),linear-gradient(120deg,rgba(11,23,39,.98),rgba(17,31,48,.88))]" />
        <div className="container-page relative grid min-h-[720px] items-center gap-16 py-20 lg:grid-cols-[1.1fr_.9fr]">
          <motion.div
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            animate={shouldReduceMotion ? undefined : "visible"}
          >
            <motion.div>
              <div className="eyebrow">{copy.eyebrow}</div>
            </motion.div>
            <motion.h1
              variants={fadeUpDelayed}
              className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            >
              {copy.title}
            </motion.h1>
            <motion.p
              variants={fadeUpDelayed}
              className="mt-8 max-w-xl text-lg leading-8 text-white/65"
            >
              {copy.text}
            </motion.p>
            <motion.div
              variants={staggerContainer}
              initial={shouldReduceMotion ? false : "hidden"}
              animate={shouldReduceMotion ? undefined : "visible"}
              className="mt-10 flex flex-wrap gap-4"
            >
              <motion.div
                variants={fadeUpDelayed}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              >
                <Link to="/expertise" className="button-primary">
                  <span>{copy.ctaPrimary}</span>
                  <motion.span
                    whileHover={shouldReduceMotion ? undefined : { x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowUpRight size={17} />
                  </motion.span>
                </Link>
              </motion.div>
              <motion.div
                variants={fadeUpDelayed}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold"
                >
                  <span>{copy.ctaSecondary}</span>
                  <motion.span
                    whileHover={shouldReduceMotion ? undefined : { x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowDownRight size={17} />
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              initial={shouldReduceMotion ? false : "hidden"}
              animate={shouldReduceMotion ? undefined : "visible"}
              className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6"
            >
              <motion.div variants={staggerItem}>
                <p className="text-3xl font-bold text-gold">20+</p>
                <p className="mt-1 text-xs text-white/50">{copy.statYears}</p>
              </motion.div>
              <motion.div variants={staggerItem}>
                <p className="text-3xl font-bold text-gold">5</p>
                <p className="mt-1 text-xs text-white/50">
                  {copy.statPrinciples}
                </p>
              </motion.div>
              <motion.div variants={staggerItem}>
                <p className="text-3xl font-bold text-gold">360°</p>
                <p className="mt-1 text-xs text-white/50">{copy.statVision}</p>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            initial={shouldReduceMotion ? false : "hidden"}
            animate={shouldReduceMotion ? undefined : "visible"}
            style={{ y: heroImageY }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-8 rounded-full border border-gold/20" />
            <div className="absolute -inset-20 rounded-full border border-white/10" />
            <motion.div
              variants={imageReveal}
              className="group relative overflow-hidden rounded-[2rem] shadow-2xl"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
            >
              <img
                className="relative aspect-[4/5] w-full object-cover grayscale transition duration-500 group-hover:opacity-0"
                src={imghome}
                alt={
                  language === "fr"
                    ? "Architecture et construction"
                    : "Architecture and construction"
                }
              />
              <img
                className="absolute inset-0 aspect-[4/5] w-full object-contain bg-ink/90 p-10 opacity-0 transition duration-500 group-hover:opacity-100"
                src={logo}
                alt="90 Sterling Road logo"
              />
            </motion.div>
            <div className="glass absolute -bottom-8 -left-8 max-w-xs rounded-2xl p-6">
              <p className="text-sm font-bold">{copy.missionCard}</p>
              <p className="mt-2 text-xs leading-6 text-white/60">
                {copy.missionText}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="premium-section bg-[#f7f3eb]">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.engagement}
            title={copy.engagementTitle}
            text={copy.engagementText}
          />
          <motion.div
            variants={staggerContainer}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-5 md:grid-cols-5"
          >
            {principles.map((item) => (
              <motion.div
                key={item.number}
                variants={staggerItem}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }
                }
                className="rounded-2xl bg-white p-6 shadow-soft"
              >
                <span className="text-xs font-bold text-gold">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="premium-section">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.domains}
            title={copy.domainsTitle}
            text={copy.domainsText}
          />
          <motion.div
            variants={staggerContainer}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {expertise.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }
                }
                className="group rounded-2xl border border-slate-200 p-7 transition hover:border-gold hover:shadow-soft"
              >
                <div className="mb-12 grid h-12 w-12 place-items-center rounded-xl bg-sand text-ink">
                  <Building2 size={23} />
                </div>
                <h3 className="text-xl font-bold leading-snug">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
                <Link
                  to="/expertise"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink group-hover:text-gold"
                >
                  {uiTranslations[language].common.more}{" "}
                  <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="premium-section bg-ink text-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={copy.projects}
              title={copy.projectsTitle}
              text={copy.projectsText}
            />
            <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2 }}>
              <Link to="/projects" className="button-primary shrink-0">
                {uiTranslations[language].common.viewProjects}{" "}
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </div>
          <motion.div
            variants={staggerContainer}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-5 md:grid-cols-3"
          >
            {projects.slice(0, 3).map((project) => (
              <motion.div
                key={project.title}
                variants={staggerItem}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }
                }
                className="group overflow-hidden rounded-2xl bg-white/5"
              >
                <motion.img
                  src={project.image}
                  alt={project.title}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  className="aspect-[4/3] w-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
                />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-gold">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/50">
                    {project.location}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-white/65">
                    {project.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="premium-section">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow={copy.vision}
              title={copy.visionTitle}
              text={copy.visionText}
            />
            <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2 }}>
              <Link to="/about" className="button-dark mt-8">
                {copy.aboutVision} <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: Globe2,
                title: copy.presence,
                text: copy.presenceText,
                dark: false,
              },
              {
                icon: Leaf,
                title: copy.sustainability,
                text: copy.sustainabilityText,
                dark: true,
              },
              {
                icon: Network,
                title: copy.partnerships,
                text: copy.partnershipText,
                dark: true,
              },
              {
                icon: ShieldCheck,
                title: copy.excellence,
                text: copy.excellenceText,
                dark: false,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                  whileInView={
                    shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.08, duration: 0.6 }}
                  className={`${item.dark ? "rounded-2xl bg-ink p-7 text-white" : "rounded-2xl bg-sand p-7"}`}
                >
                  <Icon className="text-gold" size={30} />
                  <h3 className="mt-6 text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-6 ${item.dark ? "text-white/60" : "text-slate-600"}`}
                  >
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="premium-section bg-[#e8e2d6]">
        <div className="container-page flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.24em] text-ink/60">
              {copy.projectPrompt}
            </p>
            <h2 className="mt-3 max-w-2xl text-[clamp(2.1rem,3vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-ink">
              {copy.buildTogether}
            </h2>
          </div>
          <motion.div whileHover={shouldReduceMotion ? undefined : { y: -2 }}>
            <Link to="/contact" className="button-dark">
              {uiTranslations[language].common.contactUs}{" "}
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

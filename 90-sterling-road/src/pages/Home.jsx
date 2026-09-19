import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  Globe2,
  Leaf,
  Network,
  ShieldCheck,
  Zap,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { expertise, principles, projects } from "../data/siteData";
import logo from "../Images/logo90Sterling.png";
import imghome from "../Images/imghome.avif";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#0b1727] pt-32 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(200,154,69,.25),transparent_35%),linear-gradient(120deg,rgba(11,23,39,.98),rgba(17,31,48,.88))]" />
        <div className="container-page relative grid min-h-[720px] items-center gap-16 py-20 lg:grid-cols-[1.1fr_.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="eyebrow">Construction · Innovation · Impact</div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Bâtir un avenir <span className="text-gold">compétitif</span> pour
              l’Afrique.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/65">
              Des infrastructures de classe mondiale, des technologies modernes
              et des partenariats durables pour transformer les communautés.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/expertise" className="button-primary">
                Découvrir notre expertise <ArrowUpRight size={17} />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold"
              >
                Voir nos projets <ArrowDownRight size={17} />
              </Link>
            </div>
            <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6">
              <div>
                <p className="text-3xl font-bold text-gold">20+</p>
                <p className="mt-1 text-xs text-white/50">
                  Années d’expérience
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gold">5</p>
                <p className="mt-1 text-xs text-white/50">Principes d’action</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gold">360°</p>
                <p className="mt-1 text-xs text-white/50">Vision projet</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-8 rounded-full border border-gold/20" />
            <div className="absolute -inset-20 rounded-full border border-white/10" />
            <div className="group relative overflow-hidden rounded-[2rem] shadow-2xl">
              <img
                className="relative aspect-[4/5] w-full object-cover grayscale transition duration-500 group-hover:opacity-0"
                src={imghome}
                alt="Architecture et construction"
              />
              <img
                className="absolute inset-0 aspect-[4/5] w-full object-contain bg-ink/90 p-10 opacity-0 transition duration-500 group-hover:opacity-100"
                src={logo}
                alt="90 Sterling Road logo"
              />
            </div>
            <div className="glass absolute -bottom-8 -left-8 max-w-xs rounded-2xl p-6">
              <p className="text-sm font-bold">
                Financer. Planifier. Construire. Activer. Exploiter.
              </p>
              <p className="mt-2 text-xs leading-6 text-white/60">
                Une méthode intégrée pour des résultats supérieurs.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="premium-section bg-[#f7f3eb]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Notre engagement"
            title="Une organisation pensée pour les projets complexes."
            text="90 Sterling Road Inc. rassemble des compétences en architecture, ingénierie, construction, énergie, technologie et gestion de projets afin de proposer des solutions adaptées aux besoins des clients."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-5">
            {principles.map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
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
          </div>
        </div>
      </section>

      <section className="premium-section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Nos domaines"
            title="Des solutions qui relient les territoires, les personnes et les opportunités."
            text="Notre expertise couvre les infrastructures physiques et numériques nécessaires au développement des villes et des communautés."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-2 hover:border-gold hover:shadow-soft"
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
                  En savoir plus <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-section bg-ink text-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Projets de référence"
              title="Des réalisations qui créent un impact durable."
              text="Une sélection de projets d’infrastructures, de transport, d’énergie et d’aménagement présentés dans notre dossier institutionnel."
            />
            <Link to="/projects" className="button-primary shrink-0">
              Tous les projets <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {projects.slice(0, 3).map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-2xl bg-white/5"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[4/3] w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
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
          </div>
        </div>
      </section>

      <section className="premium-section">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Notre vision"
              title="Faire de l’infrastructure un moteur de croissance et de dignité."
              text="Notre approche vise à soutenir le développement urbain durable, la création d’emplois, l’accès à l’énergie, l’eau, la connectivité et les nouvelles technologies."
            />
            <Link to="/about" className="button-dark mt-8">
              Découvrir notre vision <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-sand p-7">
              <Globe2 className="text-gold" size={30} />
              <h3 className="mt-6 text-lg font-bold leading-snug">
                Présence internationale
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Une ambition portée par des marchés et des partenaires
                internationaux.
              </p>
            </div>
            <div className="rounded-2xl bg-ink p-7 text-white">
              <Leaf className="text-gold" size={30} />
              <h3 className="mt-6 text-lg font-bold leading-snug">
                Durabilité
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Des solutions conçues pour les besoins actuels et futurs.
              </p>
            </div>
            <div className="rounded-2xl bg-ink p-7 text-white">
              <Network className="text-gold" size={30} />
              <h3 className="mt-6 text-lg font-bold leading-snug">
                Partenariats
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Des alliances pour réunir les expertises et les ressources.
              </p>
            </div>
            <div className="rounded-2xl bg-sand p-7">
              <ShieldCheck className="text-gold" size={30} />
              <h3 className="mt-6 text-lg font-bold leading-snug">
                Excellence
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Qualité, transparence, intégrité et résultats.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="premium-section bg-[#e8e2d6]">
        <div className="container-page flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.24em] text-ink/60">
              Un projet à développer ?
            </p>
            <h2 className="mt-3 max-w-2xl text-[clamp(2.1rem,3vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-ink">
              Construisons ensemble la prochaine étape.
            </h2>
          </div>
          <Link to="/contact" className="button-dark">
            Nous contacter <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

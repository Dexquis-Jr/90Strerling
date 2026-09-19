import { motion } from "framer-motion";
import {
  Building2,
  Cpu,
  Droplets,
  RadioTower,
  Zap,
  ChartNoAxesCombined,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { expertise } from "../data/siteData";
const icons = {
  Building2,
  Cpu,
  Droplets,
  RadioTower,
  Zap,
  ChartNoAxesCombined,
};
import  expertiseimg  from "../Images/expertiseimg.avif";
export default function Expertise() {
  return (
    <main className="pt-20">
      <section className="bg-blue-100 py-24">
        <div className="container-page">
          <div className="eyebrow">Nos domaines d’expertise</div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Des compétences intégrées pour des projets à fort impact.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            De la conception à l’exploitation, nous réunissons les capacités
            nécessaires pour accompagner les projets complexes.
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {expertise.map((item, i) => {
            const Icon = icons[item.icon] || Building2;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-3xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:border-gold hover:shadow-soft"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-gold">
                    <Icon size={26} />
                  </div>
                  <span className="text-xs font-bold text-slate-400">
                    0{i + 1}
                  </span>
                </div>
                <h2 className="mt-12 text-2xl font-bold">{item.title}</h2>
                <p className="mt-4 max-w-xl leading-8 text-slate-600">
                  {item.text}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>
      <section className="bg-blue-100 py-24 text-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Gestion de projets"
            title="Une approche orientée qualité, KPI, SLA et amélioration continue."
            text="Le dossier décrit un bureau de gestion de programme chargé de mobiliser les bonnes compétences, d’optimiser les coûts, de suivre les indicateurs et de garantir la satisfaction client."
            className="text-white"
          />
          <img
            className="aspect-[4/3] rounded-3xl object-cover"
            src={expertiseimg}
            alt="Gestion de projet"
          />
        </div>
      </section>
    </main>
  );
}

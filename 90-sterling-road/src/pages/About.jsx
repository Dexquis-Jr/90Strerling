import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { principles } from "../data/siteData";

export default function About() {
  return (
    <main className="pt-20">
      <section className="bg-ink py-24 text-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="eyebrow">Qui sommes-nous ?</div>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">
              Une vision mondiale. Un engagement local.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
              90 Sterling Road Inc. se présente comme une multinationale active
              dans la construction, les infrastructures, les technologies et le
              développement mondial.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
            alt="Bâtiment moderne"
            className="aspect-[4/3] rounded-3xl object-cover"
          />
        </div>
      </section>
      <section className="py-24">
        <div className="container-page grid gap-16 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Notre identité"
            title="Une organisation indépendante engagée envers la qualité et les résultats supérieurs."
            text="Le dossier présente 90 Sterling Road Inc. comme une organisation de construction indépendante, dotée d’une culture de transparence, d’intégrité, d’expertise et de collaboration."
          />
          <div className="space-y-8 text-base leading-8 text-slate-600">
            <p>
              Notre capacité repose sur une combinaison de compétences en
              architecture, ingénierie, construction, gestion d’actifs, énergie,
              technologie et développement de projets.
            </p>
            <p>
              Nous travaillons à proposer des solutions sur mesure pour répondre
              aux défis complexes des clients, des gouvernements et des
              communautés.
            </p>
            <p>
              Notre vision pour l’Afrique est liée à l’amélioration des
              infrastructures, à la création d’emplois, à l’accès aux services
              essentiels et à la croissance économique durable.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-sand py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Notre méthode"
            title="Cinq règles simples pour conduire chaque initiative."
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
                <span className="text-sm font-bold text-gold">{p.number}</span>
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
  );
}

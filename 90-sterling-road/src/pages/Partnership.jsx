import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { partners } from "../data/siteData";
export default function Partnership() {
  return (
    <main className="pt-20">
      <section className="bg-ink py-24 text-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="eyebrow">Le consortium</div>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">
              Réunir les meilleurs talents dans un environnement cohérent.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
              90 Sterling Road Inc. s’appuie sur un réseau d’entreprises et de
              partenaires pour disposer de l’expertise nécessaire, dans les
              délais et les limites du budget.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
            alt="Partenariat professionnel"
            className="aspect-[4/3] rounded-3xl object-cover"
          />
        </div>
      </section>
      <section className="py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Partenaires et sociétés associées"
            title="Un écosystème de compétences et de capacités."
            text="Les noms ci-dessous sont repris du dossier fourni. Ils peuvent être enrichis ou corrigés dans le fichier src/data/siteData.js si nécessaire."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner, i) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-xl border border-slate-200 p-5 text-sm font-bold tracking-wide text-ink hover:border-gold"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-sand py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Modes de financement"
            title="Des options adaptées aux besoins des projets."
            text="Le dossier mentionne notamment la lettre de crédit, le compte séquestre et l’avance de démarrage parmi les modes de financement proposés."
          />
          <div className="grid gap-4">
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-bold">Lettre de crédit</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Un instrument de financement cité dans le document
                institutionnel.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-bold">Compte séquestre</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Une autre modalité mentionnée pour sécuriser les opérations.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-bold">Avance de démarrage</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Une option destinée au lancement des projets selon les
                conditions convenues.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

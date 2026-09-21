import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { getSiteContent } from "../data/siteData";

export default function Team() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].teamPage;
  const { leaders } = getSiteContent(language);

  return (
    <main className="pt-20">
      <section className="bg-sand py-24">
        <div className="container-page">
          <div className="eyebrow">{copy.eyebrow}</div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            {copy.text}
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={copy.leadership}
            title={copy.leadershipTitle}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader, i) => (
              <motion.article
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-slate-200 p-7"
              >
                <div className="grid h-14 w-14 place-items-center rounded-full bg-ink text-lg font-bold text-gold">
                  {leader.name
                    .split(" ")
                    .map((x) => x[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <h2 className="mt-7 text-xl font-bold">{leader.name}</h2>
                <p className="mt-2 text-sm font-bold text-gold">
                  {leader.role}
                </p>
                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {leader.text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

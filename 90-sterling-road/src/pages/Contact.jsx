import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { Helmet } from "react-helmet-async";

export default function Contact() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].contactPage;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>  
    <Helmet>
    <title>
       Contactez nous| 90 Sterling Road Inc.
    </title>

    <meta
      name="description"
      content="90 Sterling Road Inc. Présentez-nous votre besoin. Notre équipe pourra étudier le contexte, les objectifs et les prochaines étapes."
    />
    <link rel="canonical" href="https://90-strerling-alpha.vercel.app/contact" />
  </Helmet>;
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
        <div className="container-page grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow={copy.writeUs}
              title={copy.writeUsTitle}
              text={copy.writeUsText}
            />
            <div className="mt-10 space-y-5 text-sm text-slate-600">
              <p className="flex gap-3">
                <Mail className="text-gold" />
                contact@90sterlingroad.com
              </p>
              <p className="flex gap-3">
                <Phone className="text-gold" />
                {language === "fr"
                  ? "Coordonnées à confirmer par l’entreprise"
                  : "Company contact details to be confirmed"}
              </p>
              <p className="flex gap-3">
                <MapPin className="text-gold" />
                {language === "fr"
                  ? "Présence internationale"
                  : "International presence"}
              </p>
            </div>
          </div>
          <form
            onSubmit={submit}
            className="rounded-3xl bg-ink p-7 text-white sm:p-10"
          >
            {sent ? (
              <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-gold text-ink">
                  <Send />
                </div>
                <h2 className="mt-6 text-2xl font-bold">{copy.prepared}</h2>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
                  {copy.preparedText}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="button-primary mt-7"
                >
                  {copy.newMessage}
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-bold">
                    {copy.fullName}
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={update}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-normal outline-none transition focus:border-gold"
                    />
                  </label>
                  <label className="text-sm font-bold">
                    {copy.email}
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={update}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-normal outline-none transition focus:border-gold"
                    />
                  </label>
                </div>
                <label className="mt-5 block text-sm font-bold">
                  {copy.subject}
                  <input
                    required
                    name="subject"
                    value={form.subject}
                    onChange={update}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-normal outline-none transition focus:border-gold"
                  />
                </label>
                <label className="mt-5 block text-sm font-bold">
                  {copy.message}
                  <textarea
                    required
                    rows="6"
                    name="message"
                    value={form.message}
                    onChange={update}
                    className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-normal outline-none transition focus:border-gold"
                  />
                </label>
                <button className="button-primary mt-6" type="submit">
                  {copy.sendMessage} <Send size={16} />
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </main>
    </>
  );
}

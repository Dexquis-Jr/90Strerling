import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";
import { Helmet } from "react-helmet-async";

const CONTACT_EMAIL = "contact@90sterlingroad.com";

export default function Contact() {
  const { language } = useLanguage();
  const copy = uiTranslations[language].contactPage;
  const common = uiTranslations[language].common;
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [notice, setNotice] = useState("");

  const update = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const submit = (event) => {
    event.preventDefault();

    const body = [
      `${language === "fr" ? "Nom" : "Name"}: ${form.name}`,
      `${language === "fr" ? "Adresse e-mail" : "Email"}: ${form.email}`,
      "",
      form.message,
    ].join("\n");

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setNotice(
      language === "fr"
        ? "Votre application de messagerie doit s’ouvrir avec le message préparé. Vérifiez-le, puis cliquez sur Envoyer dans votre messagerie."
        : "Your email application should open with the message prepared. Review it, then click Send in your email application."
    );
    window.location.href = mailtoUrl;
  };

  return (
    <>
      <Helmet>
        <title>
          {language === "fr"
            ? "Contact | 90 Sterling Road Inc."
            : "Contact | 90 Sterling Road Inc."}
        </title>
        <meta
          name="description"
          content={
            language === "fr"
              ? "Contactez 90 Sterling Road Inc. pour présenter votre projet et discuter des prochaines étapes."
              : "Contact 90 Sterling Road Inc. to introduce your project and discuss next steps."
          }
        />
        <link rel="canonical" href="https://90-sterling.vercel.app/contact" />
      </Helmet>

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
                  {CONTACT_EMAIL}
                </p>
                <p className="flex gap-3">
                  <Phone className="text-gold" />
                  {language === "fr"
                    ? "Coordonnées téléphoniques à confirmer par l’entreprise"
                    : "Telephone contact details to be confirmed by the company"}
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
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-bold">
                  {copy.fullName}
                  <input
                    required
                    name="name"
                    autoComplete="name"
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
                    autoComplete="email"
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
                {common.sendMessage} <Send size={16} />
              </button>

              {notice && (
                <p role="status" className="mt-5 text-sm leading-6 text-white/70">
                  {notice}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

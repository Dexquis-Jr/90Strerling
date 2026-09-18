import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
export default function Contact() {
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
    <main className="pt-20">
      <section className="bg-sand py-24">
        <div className="container-page">
          <div className="eyebrow">Contact</div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Parlons de votre prochain projet.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            Présentez-nous votre besoin. Notre équipe pourra étudier le
            contexte, les objectifs et les prochaines étapes.
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Nous écrire"
              title="Construisons une relation durable."
              text="Utilisez le formulaire pour préparer une première prise de contact."
            />
            <div className="mt-10 space-y-5 text-sm text-slate-600">
              <p className="flex gap-3">
                <Mail className="text-gold" />
                contact@90sterlingroad.com
              </p>
              <p className="flex gap-3">
                <Phone className="text-gold" />
                Coordonnées à confirmer par l’entreprise
              </p>
              <p className="flex gap-3">
                <MapPin className="text-gold" />
                Présence internationale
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
                <h2 className="mt-6 text-2xl font-bold">Message préparé</h2>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
                  La démonstration du formulaire est terminée. Connectez-le à
                  votre service backend ou à un outil d’envoi pour une
                  utilisation réelle.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="button-primary mt-7"
                >
                  Nouveau message
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-bold">
                    Nom complet
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={update}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-normal outline-none transition focus:border-gold"
                    />
                  </label>
                  <label className="text-sm font-bold">
                    Email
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
                  Sujet
                  <input
                    required
                    name="subject"
                    value={form.subject}
                    onChange={update}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-normal outline-none transition focus:border-gold"
                  />
                </label>
                <label className="mt-5 block text-sm font-bold">
                  Votre message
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
                  Envoyer le message <Send size={16} />
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold font-black text-ink">
              90
            </span>
            <span className="font-bold tracking-[0.15em]">
              STERLING ROAD INC.
            </span>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/60">
            Construire aujourd’hui les infrastructures, les technologies et les
            opportunités de demain.
          </p>
        </div>
        <div>
          <h3 className="mb-5 font-bold">Navigation</h3>
          <div className="grid gap-3 text-sm text-white/60">
            <Link to="/about" className="hover:text-gold">
              À propos
            </Link>
            <Link to="/expertise" className="hover:text-gold">
              Expertise
            </Link>
            <Link to="/projects" className="hover:text-gold">
              Projets
            </Link>
            <Link to="/team" className="hover:text-gold">
              Équipe
            </Link>
          </div>
        </div>
        <div>
          <h3 className="mb-5 font-bold">Contact</h3>
          <div className="grid gap-4 text-sm text-white/60">
            <p className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-gold" />
              International — Afrique, États-Unis et marchés partenaires
            </p>
            <p className="flex gap-3">
              <Mail size={18} className="shrink-0 text-gold" />
              contact@90sterlingroad.com
            </p>
            <p className="flex gap-3">
              <BriefcaseBusiness size={18} className="shrink-0 text-gold" />
              Réseau professionnel
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-3 py-5 text-xs text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} 90 Sterling Road Inc. Tous droits
            réservés.
          </span>
          <Link
            to="/contact"
            className="flex items-center gap-2 hover:text-gold"
          >
            Démarrer une conversation <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

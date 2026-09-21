import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Mail, MapPin } from "lucide-react";
import logo from "../Images/logo90Sterling.png";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";

export default function Footer() {
  const { language } = useLanguage();
  const copy = uiTranslations[language];

  return (
    <footer className="bg-[#0b1727] text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <img
              src={logo}
              alt="90 Sterling Road"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/60">
            {copy.footer.tagline}
          </p>
        </div>
        <div>
          <h3 className="mb-5 font-bold">{copy.footer.navigation}</h3>
          <div className="grid gap-3 text-sm text-white/60">
            <Link to="/about" className="hover:text-gold">
              {copy.nav.about}
            </Link>
            <Link to="/expertise" className="hover:text-gold">
              {copy.nav.expertise}
            </Link>
            <Link to="/projects" className="hover:text-gold">
              {copy.nav.projects}
            </Link>
            <Link to="/team" className="hover:text-gold">
              {copy.nav.team}
            </Link>
          </div>
        </div>
        <div>
          <h3 className="mb-5 font-bold">{copy.footer.contact}</h3>
          <div className="grid gap-4 text-sm text-white/60">
            <p className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-gold" />
              {copy.footer.international}
            </p>
            <p className="flex gap-3">
              <Mail size={18} className="shrink-0 text-gold" />
              contact@90sterlingroad.com
            </p>
            <p className="flex gap-3">
              <BriefcaseBusiness size={18} className="shrink-0 text-gold" />
              {copy.footer.network}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-3 py-5 text-xs text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} 90 Sterling Road Inc.{" "}
            {copy.footer.rights}
          </span>
          <Link
            to="/contact"
            className="flex items-center gap-2 hover:text-gold"
          >
            {copy.footer.start} <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

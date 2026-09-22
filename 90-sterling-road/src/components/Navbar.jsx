import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../Images/logo90Sterling.png";
import { useLanguage } from "../context/LanguageContext";
import { uiTranslations } from "../i18n/translations";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { language, setLanguage } = useLanguage();
  const labels = uiTranslations[language].nav;

  const links = [
    ["/", labels.home],
    ["/about", labels.about],
    ["/expertise", labels.expertise],
    ["/projects", labels.projects],
    ["/team", labels.team],
    ["/partnership", labels.partnership],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled
          ? "rgba(0,174,239, 0.7)"
          : "rgba(11, 23, 39, 0.15)",
        boxShadow: scrolled
          ? "0 10px 30px rgba(11,23,39,0.12)"
          : "0 0 0 rgba(11,23,39,0)",
        borderColor: scrolled
          ? "rgba(255,255,255,0.1)"
          : "rgba(255,255,255,0.12)",
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 top-0 z-50 border-b text-white backdrop-blur-xl"
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center"
        >
          <img
            src={logo}
            alt="90 Sterling Road"
            className="h-12 w-auto object-contain sm:h-14"
          />  <br />
           <p className="p-4 text-2xl font-bold text-gold sm:text-sm">90 Sterling Road</p>
        </Link>

        <div className="hidden items-center gap-4 lg:flex">
          <nav className="flex items-center gap-6">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `text-sm tracking-[0.08em] transition ${isActive ? "font-bold text-xl text-gold" : "text-white/70 hover:text-white"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
            {["fr", "en"].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] transition ${language === lang ? "bg-white text-ink" : "text-white/70 hover:text-white"}`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.div whileHover={shouldReduceMotion ? undefined : { y: -1 }}>
            <Link
              to="/contact"
              className="button-primary hidden sm:inline-flex"
            >
              {uiTranslations[language].common.talk} <ArrowUpRight size={16} />
            </Link>
          </motion.div>

          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 lg:hidden">
            {["fr", "en"].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] transition ${language === lang ? "bg-white text-ink" : "text-white/70 hover:text-white"}`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            className="rounded-lg p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={uiTranslations[language].common.menuOpen}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="container-page flex flex-col gap-5 py-6">
              {links.map(([to, label]) => (
                <NavLink
                  onClick={() => setOpen(false)}
                  key={to}
                  to={to}
                  className="text-white/80 hover:text-gold"
                >
                  {label}
                </NavLink>
              ))}
              <Link
                onClick={() => setOpen(false)}
                to="/contact"
                className="button-primary w-fit"
              >
                {uiTranslations[language].common.talk}{" "}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

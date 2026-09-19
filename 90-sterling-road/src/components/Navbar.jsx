import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../Images/logo90Sterling.png";

const links = [
  ["/", "Accueil"],
  ["/about", "À propos"],
  ["/expertise", "Expertise"],
  ["/projects", "Projets"],
  ["/team", "Équipe"],
  ["/partnership", "Partenariat"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b1727]/90 text-white backdrop-blur-xl shadow-[0_10px_30px_rgba(11,23,39,0.18)]">
      <div className="container-page flex h-20 items-center justify-between">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center"
        >
          <img
            src={logo}
            alt="90 Sterling Road"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-sm tracking-[0.08em] transition ${isActive ? "font-bold text-gold" : "text-white/70 hover:text-white"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="button-primary hidden sm:inline-flex">
          Parlons de votre projet <ArrowUpRight size={16} />
        </Link>
        <button
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Ouvrir le menu"
        >
          {open ? <X /> : <Menu />}
        </button>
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
                Parlons de votre projet <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

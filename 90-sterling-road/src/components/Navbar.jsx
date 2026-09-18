import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  ['/', 'Accueil'],
  ['/about', 'À propos'],
  ['/expertise', 'Expertise'],
  ['/projects', 'Projets'],
  ['/team', 'Équipe'],
  ['/partnership', 'Partenariat'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 text-white backdrop-blur-xl">
    <div className="container-page flex h-20 items-center justify-between">
      <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold text-lg font-black text-ink">90</span>
        <span className="hidden text-sm font-bold tracking-[0.18em] sm:block">STERLING ROAD<span className="block text-[10px] font-medium tracking-[0.3em] text-gold">INCORPORATED</span></span>
      </Link>
      <nav className="hidden items-center gap-6 lg:flex">
        {links.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => `text-sm transition ${isActive ? 'font-bold text-gold' : 'text-white/70 hover:text-white'}`}>{label}</NavLink>)}
      </nav>
      <Link to="/contact" className="button-primary hidden sm:inline-flex">Parlons de votre projet <ArrowUpRight size={16} /></Link>
      <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>
      {open && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 lg:hidden">
        <div className="container-page flex flex-col gap-5 py-6">
          {links.map(([to, label]) => <NavLink onClick={() => setOpen(false)} key={to} to={to} className="text-white/80 hover:text-gold">{label}</NavLink>)}
          <Link onClick={() => setOpen(false)} to="/contact" className="button-primary w-fit">Parlons de votre projet <ArrowUpRight size={16} /></Link>
        </div>
      </motion.nav>}
    </AnimatePresence>
  </header>
}

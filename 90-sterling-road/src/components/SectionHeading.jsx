import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, text, center = false }) {
  return <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7 }} className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
    <div className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</div>
    <h2 className="section-title">{title}</h2>
    {text && <p className="mt-6 text-base leading-8 text-slate-600">{text}</p>}
  </motion.div>
}

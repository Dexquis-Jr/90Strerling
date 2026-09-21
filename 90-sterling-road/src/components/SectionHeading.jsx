import { motion, useReducedMotion } from "framer-motion";
import { blurReveal } from "../animations/variants";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={blurReveal}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`.trim()}
    >
      <div className={`eyebrow ${center ? "justify-center" : ""}`}>
        {eyebrow}
      </div>
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-copy-editorial">{text}</p>}
    </motion.div>
  );
}

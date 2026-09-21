import { motion } from "framer-motion";

const prefersReducedMotion =
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

export default function PartnersMarquee({
  items,
  direction = "left",
  duration = 24,
  className = "",
}) {
  const trackItems = [...items, ...items];

  const motionProps = prefersReducedMotion
    ? { animate: { opacity: 1 } }
    : {
        animate:
          direction === "left"
            ? { x: ["0%", "-50%"] }
            : direction === "right"
              ? { x: ["0%", "50%"] }
              : { y: ["0%", "-50%"] },
        transition: {
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      };

  return (
    <div
      className={`relative max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm backdrop-blur-sm ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-transparent to-white/15" />

      <motion.div
        {...motionProps}
        className="flex w-max items-center gap-4 px-4"
        style={{
          willChange: "transform",
        }}
      >
        {trackItems.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="group/item flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-white"
            style={{ width: "150px", minHeight: "72px" }}
          >
            {item.logo ? (
              <img
                src={item.logo}
                alt={item.name}
                className="h-9 w-full object-contain opacity-85 transition duration-300 group-hover/item:opacity-100"
              />
            ) : (
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-700">
                {item.name}
              </span>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

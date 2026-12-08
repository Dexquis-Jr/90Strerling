import { motion, useReducedMotion } from "framer-motion";

export default function PartnersMarquee({
  items = [],
  direction = "left",
  duration = 32,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();

  if (!items.length) return null;

  const renderPartner = (item, index, duplicate = false) => (
    <div
      key={`${item.name}-${duplicate ? "duplicate-" : ""}${index}`}
      className="flex h-28 w-48 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white px-4 py-3 transition duration-300 hover:border-amber-300 hover:shadow-md sm:h-32 sm:w-56 sm:px-6"
      aria-hidden={duplicate ? "true" : undefined}
    >
      {item.logo ? (
        <div className="flex h-full w-full items-center justify-center">
          <img
            src={item.logo}
            alt={duplicate ? "" : item.name}
            loading="lazy"
            decoding="async"
            draggable="false"
            className="block h-auto w-auto max-h-full max-w-full object-contain opacity-90 transition-opacity duration-300 hover:opacity-100"
          />
        </div>
      ) : (
        <span className="max-w-full text-center text-xs font-semibold leading-5 tracking-[0.08em] text-slate-600 sm:text-sm">
          {item.name}
        </span>
      )}
    </div>
  );

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/70 py-3 shadow-sm ${className}`}
      aria-label="Partenaires de 90 Sterling Road"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent sm:w-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent sm:w-20"
        aria-hidden="true"
      />

      <motion.div
        className="flex w-max"
        initial={false}
        animate={
          prefersReducedMotion
            ? { x: 0 }
            : { x: direction === "right" ? ["-50%", "0%"] : ["0%", "-50%"] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                x: {
                  duration,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "loop",
                },
              }
        }
        style={{ willChange: prefersReducedMotion ? "auto" : "transform" }}
      >
        {[false, true].map((duplicate) => (
          <div
            key={duplicate ? "partner-logos-copy" : "partner-logos"}
            className="flex shrink-0 items-center gap-4 px-3 sm:gap-6 sm:px-5"
            aria-hidden={duplicate ? "true" : undefined}
          >
            {items.map((item, index) => renderPartner(item, index, duplicate))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

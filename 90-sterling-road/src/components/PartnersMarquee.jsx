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
      className="flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/70 px-5 py-4 transition duration-300 hover:border-amber-300 hover:bg-white hover:shadow-md sm:h-28 sm:w-52"
      aria-hidden={duplicate ? "true" : undefined}
    >
      {item.logo ? (
        <img
          src={item.logo}
          alt={duplicate ? "" : item.name}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="block max-h-16 w-full max-w-[170px] object-contain opacity-90 transition duration-300 hover:opacity-100 sm:max-h-[72px]"
        />
      ) : (
        <span className="max-w-full text-center text-xs font-semibold leading-5 tracking-[0.08em] text-slate-600 sm:text-sm">
          {item.name}
        </span>
      )}
    </div>
  );

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-5 shadow-sm ${className}`}
      aria-label="Partenaires de 90 Sterling Road"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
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
            className="flex shrink-0 items-center gap-5 px-3 sm:gap-7 sm:px-5"
            aria-hidden={duplicate ? "true" : undefined}
          >
            {items.map((item, index) => renderPartner(item, index, duplicate))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

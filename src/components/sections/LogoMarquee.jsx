import { motion, useReducedMotion } from "framer-motion";
import { logos } from "../../data/home.js";

// Trust strip: logos scroll horizontally, looping seamlessly. Reduced motion
// collapses to a centered static row.
export default function LogoMarquee() {
  const reduce = useReducedMotion();
  const row = [...logos, ...logos]; // doubled for a seamless -50% loop

  return (
    <section
      className="section-line py-16 lg:py-24 overflow-hidden"
      aria-label="Technologies and partners"
    >
      <div className="container">
        <p className="text-caption fw-6 text-center sq-text-muted tracking-[0.18em] uppercase mb-10">
          Built with a modern, reliable stack
        </p>
      </div>

      {reduce ? (
        <div className="container flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
          {logos.map((l) => (
            <Logo key={l.name} {...l} />
          ))}
        </div>
      ) : (
        <div className="relative w-full [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <motion.div
            className="flex w-max items-center gap-x-16"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          >
            {row.map((l, i) => (
              <Logo key={`${l.name}-${i}`} {...l} />
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}

function Logo({ name, src }) {
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      className="h-8 w-auto shrink-0 opacity-60 grayscale brightness-[1.8] transition hover:opacity-100 hover:grayscale-0"
    />
  );
}

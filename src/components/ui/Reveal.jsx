import { motion, useReducedMotion } from "framer-motion";

// Scroll-reveal wrapper: fade + slide up, staggerable via `delay`.
// Respects prefers-reduced-motion (renders static, no transform).
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 24,
  className = "",
  ...rest
}) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;

  if (reduce) {
    const Static = as;
    return (
      <Static className={className} {...rest}>
        {children}
      </Static>
    );
  }

  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </M>
  );
}

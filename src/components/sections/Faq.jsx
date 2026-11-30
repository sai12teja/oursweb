import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "../../data/home.js";
import Reveal from "../ui/Reveal.jsx";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section className="section-line flat-spacing-1" aria-label="Frequently asked questions">
      <div className="container">
        <div className="heading-section style-center style-white">
          <p className="text-body-1 fw-5 letter-space--2 ff-2 sub-title mb-10">
            <i className="icon-sparkle" /> FAQ <i className="icon-sparkle" />
          </p>
          <h2 className="h2 title fw-7">Questions, answered</h2>
        </div>

        <Reveal className="mx-auto mt-12 flex max-w-prose flex-col gap-4" style={{ maxWidth: "760px" }}>
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="rounded-card border transition-colors"
                style={{
                  borderColor: isOpen ? "var(--sq-line-strong)" : "var(--sq-line)",
                  background: isOpen ? "var(--sq-surface-2)" : "var(--sq-surface-1)",
                }}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 bg-transparent px-6 py-5 text-left"
                  >
                    <span className="text-title-1 fw-6 color-white">{item.q}</span>
                    <Plus
                      size={22}
                      className="shrink-0 transition-transform duration-300"
                      style={{
                        color: "var(--sq-ice)",
                        transform: isOpen ? "rotate(45deg)" : "none",
                      }}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 px-6 pb-6 text-body-2 sq-text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

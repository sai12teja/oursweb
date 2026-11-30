import { finalCta } from "../../data/home.js";
import Reveal from "../ui/Reveal.jsx";
import Button from "../ui/Button.jsx";

export default function FinalCta() {
  const { eyebrow, title, body, primary, secondary } = finalCta;
  return (
    <section className="section-line flat-spacing-1" aria-label="Get started">
      <div className="container">
        <Reveal
          className="relative overflow-hidden rounded-card px-6 py-16 text-center sm:px-16 sm:py-20"
          style={{
            background:
              "radial-gradient(120% 140% at 50% 0%, rgba(49,94,251,.28), var(--sq-surface-2) 60%)",
            border: "1px solid var(--sq-line-strong)",
          }}
        >
          {/* glow accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: "rgba(49,94,251,.35)" }}
          />
          <p className="relative text-caption fw-6 uppercase tracking-[0.18em]" style={{ color: "var(--sq-ice)" }}>
            {eyebrow}
          </p>
          <h2 className="relative mx-auto mt-4 h2 title fw-7 color-white" style={{ maxWidth: "16ch" }}>
            {title}
          </h2>
          <p className="relative mx-auto mt-5 text-body-1 sq-text-muted" style={{ maxWidth: "52ch" }}>
            {body}
          </p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={primary.href}>{primary.label}</Button>
            <Button href={secondary.href} variant="border" icon={false}>
              {secondary.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

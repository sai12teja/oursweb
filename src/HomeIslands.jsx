import { lazy, Suspense, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";

// The homepage is injected as raw HTML, so framer-motion sections can't live
// inside it. The fragment carries a <div id="sq-react-sections"> marker before
// the footer; we portal the React sections into it. On any other route the
// marker is absent, so this renders nothing.
//
// The sections (and framer-motion with them) are lazy-loaded: the import()
// only fires when the marker exists — i.e. on the homepage — keeping
// framer-motion out of the main bundle and off every other route.
const LogoMarquee = lazy(() => import("./components/sections/LogoMarquee.jsx"));
const Faq = lazy(() => import("./components/sections/Faq.jsx"));
const FinalCta = lazy(() => import("./components/sections/FinalCta.jsx"));

export default function HomeIslands() {
  const { pathname } = useLocation();
  const [host, setHost] = useState(null);

  useEffect(() => {
    setHost(document.getElementById("sq-react-sections"));
  }, [pathname]);

  if (!host) return null;
  return createPortal(
    <Suspense fallback={null}>
      <LogoMarquee />
      <Faq />
      <FinalCta />
    </Suspense>,
    host,
  );
}

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import LogoMarquee from "./components/sections/LogoMarquee.jsx";
import Faq from "./components/sections/Faq.jsx";
import FinalCta from "./components/sections/FinalCta.jsx";

// The homepage is injected as raw HTML, so framer-motion sections can't live
// inside it. Instead the fragment carries a <div id="sq-react-sections"> marker
// before the footer; we portal the React sections into it. On any other route
// the marker is absent, so this renders nothing.
export default function HomeIslands() {
  const { pathname } = useLocation();
  const [host, setHost] = useState(null);

  useEffect(() => {
    setHost(document.getElementById("sq-react-sections"));
  }, [pathname]);

  if (!host) return null;
  return createPortal(
    <>
      <LogoMarquee />
      <Faq />
      <FinalCta />
    </>,
    host,
  );
}

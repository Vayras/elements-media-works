import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import MenuPanel from "./components/MenuPanel.jsx";
import caseStudies from "./data/caseStudies.js";
import CaseStudiesSection from "./sections/CaseStudiesSection.jsx";
import CaseStudyDetailSection from "./sections/CaseStudyDetailSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import CultureSection from "./sections/CultureSection.jsx";
import FooterSection from "./sections/FooterSection.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import ImpactSection from "./sections/ImpactSection.jsx";
import InternationalBrandsSection from "./sections/InternationalBrandsSection.jsx";
import ServicesSection from "./sections/ServicesSection.jsx";
import WorkSection from "./sections/WorkSection.jsx";

const caseStudyIds = new Set(caseStudies.map((study) => study.id));

function getCaseIdFromHash() {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash.replace(/^#/, "");
  return caseStudyIds.has(hash) ? hash : null;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCaseId, setActiveCaseId] = useState(getCaseIdFromHash);
  const menuButtonRef = useRef(null);
  const returnFocusRef = useRef(null);
  const openedViaDeepLinkRef = useRef(Boolean(getCaseIdFromHash()));
  const wasMenuOpenRef = useRef(false);

  const isCaseDetailOpen = Boolean(activeCaseId);
  const isOverlayOpen = isMenuOpen || isCaseDetailOpen;

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const closeCaseStudy = useCallback((event) => {
    if (event) event.preventDefault();
    setActiveCaseId(null);

    if (typeof window !== "undefined") {
      if (openedViaDeepLinkRef.current) {
        openedViaDeepLinkRef.current = false;
        window.history.replaceState(null, "", "#case-studies");
        const target = document.getElementById("case-studies");
        target?.scrollIntoView({ behavior: "auto", block: "start" });
      } else if (window.location.hash) {
        window.history.replaceState(null, "", "#case-studies");
      }
    }

    const previous = returnFocusRef.current;
    returnFocusRef.current = null;
    if (previous && typeof previous.focus === "function" && previous.isConnected) {
      requestAnimationFrame(() => previous.focus({ preventScroll: true }));
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    document.documentElement.classList.toggle("menu-open", isMenuOpen);
    if (wasMenuOpenRef.current && !isMenuOpen) {
      menuButtonRef.current?.focus({ preventScroll: true });
    }
    wasMenuOpenRef.current = isMenuOpen;

    return () => {
      document.body.classList.remove("menu-open");
      document.documentElement.classList.remove("menu-open");
    };
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.classList.toggle("case-detail-open", isCaseDetailOpen);
    document.documentElement.classList.toggle("case-detail-open", isCaseDetailOpen);

    return () => {
      document.body.classList.remove("case-detail-open");
      document.documentElement.classList.remove("case-detail-open");
    };
  }, [isCaseDetailOpen]);

  useEffect(() => {
    const syncHash = () => {
      const nextId = getCaseIdFromHash();
      setActiveCaseId((currentId) => {
        if (!currentId && nextId && document.activeElement instanceof HTMLElement) {
          returnFocusRef.current = document.activeElement;
          openedViaDeepLinkRef.current = false;
        }
        return nextId;
      });
    };

    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;
      if (isMenuOpen) {
        setIsMenuOpen(false);
      } else if (activeCaseId) {
        closeCaseStudy();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMenuOpen, activeCaseId, closeCaseStudy]);

  return (
    <>
      <Header
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setIsMenuOpen((isOpen) => !isOpen)}
        menuButtonRef={menuButtonRef}
        inert={isOverlayOpen}
      />
      <MenuPanel isOpen={isMenuOpen} onClose={closeMenu} />
      <main inert={isOverlayOpen}>
        <HeroSection />
        <ServicesSection />
        <CultureSection />
        <InternationalBrandsSection paused={isOverlayOpen} />
        <ImpactSection />
        <WorkSection pausedByOverlay={isOverlayOpen} />
        <CaseStudiesSection />
        <ContactSection />
      </main>
      <CaseStudyDetailSection activeCaseId={activeCaseId} onClose={closeCaseStudy} />
      <FooterSection inert={isOverlayOpen} />
    </>
  );
}

export default App;

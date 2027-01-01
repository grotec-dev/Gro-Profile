import { useState, useEffect } from "react";
import { LIGHT } from "./components/theme";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Community from "./components/Community";
import { CTABanner, Footer } from "./components/CTABanner";
import ContactModal from "./components/ContactModal";
import PrivacyPolicy from "./components/LegalNotice";
import ContactPage from "./components/ContactPage";
import AboutPage from "./components/AboutPage";
import ServicesPage, { ServicesPreview } from "./components/ServicesPage";
import PortfolioPage from "./components/PortfolioPage";
import FeaturedBuilds from "./components/FeaturedBuilds";

export default function App() {
  const [page, setPage] = useState("home");
  const [contactState, setContactState] = useState({ open: false, service: "Development", description: "" });
  const t = LIGHT;

  const openContact = (service = "Development", description = "") => {
    const isOpen = typeof service === 'boolean' ? service : true;
    const actualService = typeof service === 'string' ? service : "Development";
    setContactState({ open: isOpen, service: actualService, description });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    if (page !== "home") return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-active");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -40px 0px"
    });

    const elements = document.querySelectorAll(".scroll-fade");
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [page]);

  useEffect(() => {
    document.body.style.background = t.bg;
    document.body.style.color = t.text;
  }, [t.bg, t.text]);

  return (
    <div style={{
      background: t.bg, color: t.text, fontFamily: "'Inter',sans-serif", minHeight: "100vh",
      transition: "background 0.3s ease, color 0.3s ease",
      "--theme-bg": t.bg, "--theme-bg-raised": t.bgRaised, "--theme-bg-hover": t.bgHover,
      "--theme-border": t.border, "--theme-border-hov": t.borderHov, "--theme-purple": t.purple,
      "--theme-teal": t.teal, "--theme-border-accent": t.borderAccent,
      "--theme-text": t.text, "--theme-text-sub": t.textSub,
    }}>
      <Nav t={t} setPage={setPage} page={page} openContact={openContact} />

      {page === "home" && (
        <main id="main-content">
          <Hero t={t} setPage={setPage} />
          <ServicesPreview t={t} setPage={setPage} />
          <FeaturedBuilds t={t} setPage={setPage} />
          <Community t={t} onContactClick={openContact} />
        </main>
      )}

      {page === "about" && (
        <AboutPage t={t} />
      )}

      {page === "services" && (
        <ServicesPage t={t} setPage={setPage} openContact={openContact} />
      )}

      {page === "portfolio" && (
        <PortfolioPage t={t} setPage={setPage} openContact={openContact} />
      )}

      {page === "contact" && (
        <main id="main-content">
          <ContactPage t={t} />
        </main>
      )}

      {page === "privacy" && (
        <main id="main-content">
          <PrivacyPolicy t={t} onBack={() => setPage("home")} />
        </main>
      )}

      {page !== "contact" && page !== "privacy" && (
        <CTABanner t={t} onContactClick={openContact} />
      )}

      <Footer t={t} setPage={setPage} />
      <a className="whatsapp-float" href="https://wa.me/2347087138267?text=Hello%20GroTec%2C%20I%20saw%20your%20website%20and%20I%20want%20to%20discuss%20a%20website%20or%20software%20project%20for%20my%20organisation." target="_blank" rel="noopener noreferrer" aria-label="Chat with GroTec on WhatsApp" title="Chat with GroTec on WhatsApp">
        <svg className="whatsapp-float__icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C8.86 3 3.02 8.84 3.02 16.02c0 2.3.6 4.54 1.74 6.52L3 29l6.62-1.72a13 13 0 0 0 6.42 1.7h.01c7.18 0 13.02-5.84 13.02-13.02C29.07 8.84 23.23 3 16.04 3Zm0 23.78a10.74 10.74 0 0 1-5.48-1.5l-.39-.23-4.07 1.06 1.09-3.97-.26-.4a10.72 10.72 0 0 1-1.65-5.72C5.28 10.08 10.11 5.25 16.05 5.25c5.93 0 10.76 4.83 10.76 10.77 0 5.94-4.83 10.76-10.77 10.76Zm5.9-8.06c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.33-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.6-1.92-1.79-2.24-.19-.33-.02-.5.14-.67.15-.15.32-.38.48-.57.16-.19.22-.32.32-.54.11-.21.06-.4-.02-.56-.09-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.33-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.31c.16.22 2.27 3.46 5.49 4.85.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.3-.21-.62-.37Z"/></svg>
        <span className="whatsapp-float__label">WhatsApp</span>
      </a>
      <ContactModal t={t} open={contactState.open} initialState={contactState} onClose={() => setContactState(prev => ({...prev, open: false}))} />
    </div>
  );
}
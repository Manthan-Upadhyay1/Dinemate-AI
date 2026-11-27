import { useEffect } from "react";
import Assistant from "./components/assistant/Assistant";
import DemoModal from "./components/demo/DemoModal";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/About";
import Features from "./components/sections/Features";
import Hero from "./components/sections/Hero";
import HowItWorks from "./components/sections/HowItWorks";
import Intro from "./components/sections/Intro";
import ProfilesSection from "./components/sections/ProfilesSection";
import Travellers from "./components/sections/Travellers";
import { DemoProvider, useDemo } from "./context/DemoContext";
import { ProfilesProvider } from "./context/ProfilesContext";

/** One gentle fade-and-rise for anything marked data-reveal, once, as it enters the viewport. */
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Page() {
  const { open } = useDemo();
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <Features />
        <HowItWorks />
        <Travellers />
        <About />
        <ProfilesSection />
      </main>
      <Footer />
      <Assistant />
      {open && <DemoModal />}
    </>
  );
}

export default function App() {
  return (
    <ProfilesProvider>
      <DemoProvider>
        <Page />
      </DemoProvider>
    </ProfilesProvider>
  );
}

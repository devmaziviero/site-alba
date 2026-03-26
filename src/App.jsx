import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Tratamentos from "./pages/Tratamentos";
import Danae from "./pages/Danae";
import Luane from "./pages/Luane";
import Contato from "./pages/Contato";
import Clinica from "./pages/Clinica";

function HashScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const elementId = hash.replace("#", "");
      const target = document.getElementById(elementId);

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

function ScrollRevealImagesHandler() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return;
    }

    const targetImages = Array.from(document.querySelectorAll("section img, main img"));

    if (!targetImages.length) {
      return;
    }

    targetImages.forEach((img, index) => {
      img.classList.add("albaRevealImage");
      img.style.setProperty("--alba-reveal-delay", `${Math.min(index * 35, 280)}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
          } else {
            entry.target.classList.remove("is-inview");
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    targetImages.forEach((img) => observer.observe(img));

    return () => {
      observer.disconnect();
      targetImages.forEach((img) => {
        img.classList.remove("albaRevealImage", "is-inview");
        img.style.removeProperty("--alba-reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <HashScrollHandler />
      <ScrollRevealImagesHandler />
      <div className="zoom-warning">
        <p>
          <span>
            Para uma melhor experiência visual, recomendamos usar 80% de zoom no navegador.
          </span>
        </p>
      </div>
      <Routes>
        <Route path="/" element={<Tratamentos />} />
        <Route path="/danae" element={<Danae />} />
        <Route path="/luane" element={<Luane />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/clinica" element={<Clinica />} />
      </Routes>
    </BrowserRouter>
  );
}
import { useMemo, useState } from "react";
import "./corpoClinicoCarousel.css";

const imageModules = import.meta.glob("../../assets/carrosel-clinica/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
});

function extractTitle(filePath) {
  const rawName = filePath.split("/").pop()?.replace(/\.[^.]+$/, "") || "";
  return rawName.replace(/[-_]+/g, " ").trim();
}

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function resolveSpecialistHref(name) {
  const normalizedName = normalizeText(name);

  if (normalizedName.includes("danae")) {
    return "/danae";
  }

  if (normalizedName.includes("luane") || normalizedName.includes("luana")) {
    return "/luane";
  }

  return "#";
}

const specialistsFromAssets = Object.entries(imageModules)
  .map(([path, moduleValue]) => ({
    image: moduleValue.default,
    name: extractTitle(path),
    href: resolveSpecialistHref(extractTitle(path)),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

export default function CorpoClinicoCarousel({ specialists = specialistsFromAssets }) {
  const items = useMemo(
    () => specialists.filter((item) => item?.image && item?.name),
    [specialists]
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  function showPrev() {
    if (items.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }

  function showNext() {
    if (items.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }

  if (!items.length) {
    return null;
  }

  const visibleItems = [items[currentIndex]];

  if (items.length > 1) {
    visibleItems.push(items[(currentIndex + 1) % items.length]);
  }

  return (
    <div className="corpoClinicoCarousel">
      {items.length > 1 && (
        <button
          type="button"
          className="corpoClinicoNav corpoClinicoNav--left"
          onClick={showPrev}
          aria-label="Especialista anterior"
        >
          ‹
        </button>
      )}

      <div key={currentIndex} className="corpoClinicoCardsWrap">
        {visibleItems.map((item, index) => (
          <a
            key={`${item.name}-${index}`}
            className={`corpoClinicoCard corpoClinicoCardLink ${index === 1 ? "corpoClinicoCard--secondary" : ""}`}
            href={item.href || "#"}
          >
            <img
              src={item.image}
              alt={item.name}
              className="corpoClinicoImage"
            />

            <div className="corpoClinicoName">{item.name}</div>
          </a>
        ))}
      </div>

      {items.length > 1 && (
        <button
          type="button"
          className="corpoClinicoNav corpoClinicoNav--right"
          onClick={showNext}
          aria-label="Próximo especialista"
        >
          ›
        </button>
      )}
    </div>
  );
}

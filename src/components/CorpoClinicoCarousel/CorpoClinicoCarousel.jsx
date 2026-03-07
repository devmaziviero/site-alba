import { useEffect, useMemo, useRef, useState } from "react";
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
  const [transitionDirection, setTransitionDirection] = useState("next");
  const touchStartRef = useRef({ x: 0, y: 0 });
  const SWIPE_THRESHOLD = 48;
  const [showSecondaryCard, setShowSecondaryCard] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia("(min-width: 1786px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1786px)");

    const syncSecondaryCardVisibility = () => {
      setShowSecondaryCard(mediaQuery.matches);
    };

    syncSecondaryCardVisibility();
    mediaQuery.addEventListener("change", syncSecondaryCardVisibility);

    return () => {
      mediaQuery.removeEventListener("change", syncSecondaryCardVisibility);
    };
  }, []);

  function showPrev() {
    if (items.length <= 1) return;
    setTransitionDirection("prev");
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }

  function showNext() {
    if (items.length <= 1) return;
    setTransitionDirection("next");
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }

  function handleTouchStart(event) {
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    const touch = event.changedTouches?.[0];
    if (!touch || items.length <= 1) return;

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      showNext();
      return;
    }

    showPrev();
  }

  if (!items.length) {
    return null;
  }

  const visibleItems = [items[currentIndex]];
  const animationClass = `corpoClinicoCardsWrap--${transitionDirection}`;

  if (showSecondaryCard && items.length > 1) {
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

      <div
        key={currentIndex}
        className={`corpoClinicoCardsWrap ${animationClass}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {visibleItems.map((item, index) => {
          const normalizedName = normalizeText(item.name);
          const isLuane = normalizedName.includes("luane") || normalizedName.includes("luana");

          return (
            <a
              key={`${item.name}-${index}`}
              className={`corpoClinicoCard corpoClinicoCardLink ${index === 1 ? "corpoClinicoCard--secondary" : ""}`}
              href={item.href || "#"}
            >
              <div className="corpoClinicoImageFrame">
                <img
                  src={item.image}
                  alt={item.name}
                  className={`corpoClinicoImage ${isLuane ? "corpoClinicoImage--luane" : ""}`}
                />
              </div>

              <div className="corpoClinicoName">{item.name}</div>
            </a>
          );
        })}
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

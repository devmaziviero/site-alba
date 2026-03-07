import { useMemo, useRef, useState } from "react";
import "./resultadosCarousel.css";

const PAGE_SIZE = 2;

function extractOrderFromPath(path) {
  const match = path.match(/result(\d+)/i);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

export default function ResultadosCarousel() {
  const touchStartRef = useRef({ x: 0, y: 0 });
  const SWIPE_THRESHOLD = 48;
  const imageModules = import.meta.glob("../../assets/carrosel-luane/*.{png,jpg,jpeg,webp,svg}", {
    eager: true,
    import: "default",
  });

  const images = useMemo(
    () => {
      const sortedEntries = Object.entries(imageModules).sort((a, b) => {
        const orderA = extractOrderFromPath(a[0]);
        const orderB = extractOrderFromPath(b[0]);

        if (orderA !== orderB) {
          return orderA - orderB;
        }

        return a[0].localeCompare(b[0]);
      });

      const lastOrder = sortedEntries.reduce((maxOrder, [path]) => {
        const currentOrder = extractOrderFromPath(path);
        return Number.isFinite(currentOrder) ? Math.max(maxOrder, currentOrder) : maxOrder;
      }, 0);

      return sortedEntries.map(([path, src], index) => ({
        id: `${path}-${index}`,
        src,
        alt: `Resultado ${index + 1}`,
        isLastResult: extractOrderFromPath(path) === lastOrder,
      }));
    },
    [imageModules]
  );

  const [page, setPage] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState("next");
  const totalPages = Math.max(1, Math.ceil(images.length / PAGE_SIZE));
  const start = page * PAGE_SIZE;
  const visibleImages = images.slice(start, start + PAGE_SIZE);

  const handlePrev = () => {
    setTransitionDirection("prev");
    setPage((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setTransitionDirection("next");
    setPage((prev) => Math.min(totalPages - 1, prev + 1));
  };

  const handleTouchStart = (event) => {
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches?.[0];
    if (!touch || totalPages <= 1) return;

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      handleNext();
      return;
    }

    handlePrev();
  };

  return (
    <div className="resultadosCarousel">
      <div
        key={`resultados-page-${page}`}
        className={`resultadosCarouselGrid resultadosCarouselGrid--${transitionDirection}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {visibleImages.map((image) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.alt}
            className={`resultadosImage${image.isLastResult ? " resultadosImage--last" : ""}`}
          />
        ))}
      </div>

      <div className="resultadosCarouselControls">
        <button
          type="button"
          className="resultadosNavBtn"
          onClick={handlePrev}
          disabled={page === 0}
          aria-label="Mostrar resultados anteriores"
        >
          ←
        </button>

        <span className="resultadosPageIndicator">
          {page + 1} / {totalPages}
        </span>

        <button
          type="button"
          className="resultadosNavBtn"
          onClick={handleNext}
          disabled={page === totalPages - 1}
          aria-label="Mostrar próximos resultados"
        >
          →
        </button>
      </div>
    </div>
  );
}

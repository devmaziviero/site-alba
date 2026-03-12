import { useEffect, useMemo, useRef, useState } from "react";
import "./danaProcedimentosCarousel.css";

export default function DanaProcedimentosCarousel({ items = [] }) {
  const normalizedItems = useMemo(
    () =>
      items.filter((item) => item?.image && item?.title && item?.description).map((item) => ({
        buttonText: "Conhecer →",
        subtitle: "",
        href: "/contato",
        cardBackground: "#506C60",
        titleColor: "#d7c39e",
        subtitleColor: "#d7c39e",
        descriptionColor: "rgba(255, 255, 255, 0.72)",
        buttonBorderColor: "rgba(192, 156, 93, 0.9)",
        buttonTextColor: "#ffffff",
        imagePosition: "50% 23%",
        ...item,
      })),
    [items]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState("next");
  const touchStartRef = useRef({ x: 0, y: 0 });
  const SWIPE_THRESHOLD = 48;
  const [showSecondaryCard, setShowSecondaryCard] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia("(min-width: 1536px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1536px)");

    const syncSecondaryCard = () => {
      setShowSecondaryCard(mediaQuery.matches);
    };

    syncSecondaryCard();
    mediaQuery.addEventListener("change", syncSecondaryCard);

    return () => {
      mediaQuery.removeEventListener("change", syncSecondaryCard);
    };
  }, []);

  if (!normalizedItems.length) {
    return null;
  }

  const currentItem = normalizedItems[currentIndex];
  const nextItem = showSecondaryCard && normalizedItems.length > 1
    ? normalizedItems[(currentIndex + 1) % normalizedItems.length]
    : null;

  function goPrev() {
    if (normalizedItems.length <= 1) return;
    setTransitionDirection("prev");
    setCurrentIndex((prev) => (prev - 1 + normalizedItems.length) % normalizedItems.length);
  }

  function goNext() {
    if (normalizedItems.length <= 1) return;
    setTransitionDirection("next");
    setCurrentIndex((prev) => (prev + 1) % normalizedItems.length);
  }

  function goToIndex(index) {
    if (index < 0 || index >= normalizedItems.length) return;
    if (index === currentIndex) return;
    setTransitionDirection(index > currentIndex ? "next" : "prev");
    setCurrentIndex(index);
  }

  function handleTouchStart(event) {
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    const touch = event.changedTouches?.[0];
    if (!touch || normalizedItems.length <= 1) return;

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      goNext();
      return;
    }

    goPrev();
  }

  return (
    <section className="danaProcedimentosSection">
      <div className="danaProcedimentosViewport">
        <div
          key={currentIndex}
          className={`danaProcedimentosCardsWrap danaProcedimentosCardsWrap--${transitionDirection}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <article className="danaProcedimentosCard">
            <div
              className="danaProcedimentosBody"
              style={{ background: currentItem.cardBackground }}
            >
              <div className="danaProcedimentosContent">

                <div className="danaProcedimentosTitlePillWrap">
                  <h3
                    className="danaProcedimentosCardTitle"
                    style={{ color: currentItem.titleColor }}
                  >
                    {currentItem.title}
                  </h3>
                  {currentItem.subtitle && (
                    <p className="danaProcedimentosSubtitle" style={{ color: currentItem.subtitleColor }}>
                      {currentItem.subtitle}
                    </p>
                  )}
                </div>

                <p className="danaProcedimentosDescription" style={{ color: currentItem.descriptionColor }}>
                  {currentItem.description}
                </p>

                <a
                  className="danaProcedimentosBtn"
                  href={currentItem.href}
                  style={{ borderColor: currentItem.buttonBorderColor, color: currentItem.buttonTextColor }}
                >
                  {currentItem.buttonText}
                </a>
              </div>
            </div>

            <img
              src={currentItem.image}
              alt={currentItem.title}
              className="danaProcedimentosImage"
              style={{ objectPosition: currentItem.imagePosition }}
            />
          </article>

          {nextItem && (
            <article className="danaProcedimentosCard danaProcedimentosCard--secondary">
              <div
                className="danaProcedimentosBody"
                style={{ background: nextItem.cardBackground }}
              >
                <div className="danaProcedimentosContent">
                  <h3
                    className="danaProcedimentosCardTitle"
                    style={{ color: nextItem.titleColor }}
                  >
                    {nextItem.title}
                  </h3>

                  {nextItem.subtitle && (
                    <p className="danaProcedimentosSubtitle" style={{ color: nextItem.subtitleColor }}>
                      {nextItem.subtitle}
                    </p>
                  )}

                  <p className="danaProcedimentosDescription" style={{ color: nextItem.descriptionColor }}>
                    {nextItem.description}
                  </p>

                  <a
                    className="danaProcedimentosBtn"
                    href={nextItem.href}
                    style={{ borderColor: nextItem.buttonBorderColor, color: nextItem.buttonTextColor }}
                  >
                    {nextItem.buttonText}
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>

      {normalizedItems.length > 1 && (
        <div className="danaProcedimentosControls">
          <button
            type="button"
            aria-label="Procedimento anterior"
            className="danaProcedimentosControlBtn"
            onClick={goPrev}
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Próximo procedimento"
            className="danaProcedimentosControlBtn"
            onClick={goNext}
          >
            →
          </button>
        </div>
      )}

      {normalizedItems.length > 1 && (
        <div className="danaProcedimentosIndicators" aria-label="Indicador de páginas">
          {normalizedItems.map((item, index) => {
            const isActive = index === currentIndex;

            return (
              <button
                key={item.id || index}
                type="button"
                className={`danaProcedimentosDot ${isActive ? "isActive" : ""}`}
                onClick={() => goToIndex(index)}
                aria-label={`Ir para procedimento ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

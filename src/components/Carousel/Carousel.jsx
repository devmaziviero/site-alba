import { useRef } from "react";
import "./carousel.css";
import CarouselCard from "../CarouselCard/CarouselCard";

export default function Carousel({ items = [] }) {
  const trackRef = useRef(null);

  function getStep() {
    const el = trackRef.current;
    if (!el) return 0;

    const first = el.querySelector(".carouselItem");
    if (!first) return el.clientWidth;

    const gap = 16; // seu gap do CSS
    return first.getBoundingClientRect().width + gap;
  }

  function getCurrentItemIndex() {
    const el = trackRef.current;
    if (!el) return 0;

    const step = getStep();
    if (step === 0) return 0;

    return Math.round(el.scrollLeft / step);
  }

  function scrollToItem(index) {
    const el = trackRef.current;
    if (!el) return;

    const step = getStep();
    const targetScroll = index * step;

    el.scrollTo({ left: targetScroll, behavior: "smooth" });
  }

  function scrollNext() {
    const currentIndex = getCurrentItemIndex();
    const nextIndex = currentIndex + 1;

    // Se ultrapassou o número de itens, volta pro início
    if (nextIndex >= items.length) {
      scrollToItem(0);
    } else {
      scrollToItem(nextIndex);
    }
  }

  function scrollPrev() {
    const currentIndex = getCurrentItemIndex();
    const prevIndex = currentIndex - 1;

    // Se for negativo, vai pro último item
    if (prevIndex < 0) {
      scrollToItem(items.length - 1);
    } else {
      scrollToItem(prevIndex);
    }
  }

  return (
    <div className="carousel">
      <div className="carouselTrack" ref={trackRef}>
        {items.map((it) => (
          <div className="carouselItem" key={it.id}>
            <CarouselCard
              image={it.image}
              title={it.title}
              text={it.text}
              href={it.href}
              buttonText={it.buttonText}
              cardBackground={it.cardBackground}
            />
          </div>
        ))}
      </div>

      <div className="carouselControls">
        <button className="carouselBtn" onClick={scrollPrev} aria-label="Anterior">
          ‹
        </button>
        <button className="carouselBtn" onClick={scrollNext} aria-label="Próximo">
          ›
        </button>
      </div>
    </div>
  );
}

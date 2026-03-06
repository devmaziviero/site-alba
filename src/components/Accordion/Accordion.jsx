import { useState } from "react";
import "./accordion.css";

export default function Accordion({ items = [], desktopCards = false }) {
  const [openIndex, setOpenIndex] = useState(0); // começa com o primeiro aberto

  function toggle(i) {
    setOpenIndex((prev) => (prev === i ? -1 : i));
  }

  return (
    <div className={`albaAccordion ${desktopCards ? "albaAccordion--desktopCards" : ""}`}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;

        return (
          <div className={`accItem ${isOpen ? "open" : ""}`} key={item.id}>
            <button className="accHeader" onClick={() => toggle(i)} type="button">
             <img src={item.icon} alt="" className="accIcon" />

              <span className="accTitle">{item.title}</span>

              <span className={`accChevron ${isOpen ? "rot" : ""}`} aria-hidden="true">
                ▾
              </span>
            </button>

            <div className="accBody">
              <div className="accBodyInner">{item.text}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

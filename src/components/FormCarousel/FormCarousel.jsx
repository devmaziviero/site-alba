import { useRef, useState } from "react";
import "./formCarousel.css";

export default function FormCarousel({ questions = [] }) {
  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [name, setName] = useState("");

  function handleChange(questionId, option) {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  }

  function handleSubmit() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return;
    }
    const formBody = questions
      .map((q, index) => {
        const label = q.label || q.question;
        const answer = answers[q.id] || "Nao informado";
        return `${index + 1}. ${label}: ${answer}`;
      })
      .join("\n");
    const message = `Ola! Me chamo ${trimmedName}.
  Gostaria de uma avaliacao capilar.

  Pre-avaliacao:
  ${formBody}

  Aguardo retorno para agendar uma consulta.`;
    const normalizedMessage = message.normalize("NFC");

    const phone = "5547996155200";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(normalizedMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function next() {
    trackRef.current?.scrollBy({
      left: trackRef.current.clientWidth,
      behavior: "smooth",
    });
    updateIndex();
  }

  function prev() {
    trackRef.current?.scrollBy({
      left: -trackRef.current.clientWidth,
      behavior: "smooth",
    });
    updateIndex();
  }

  function updateIndex() {
    const track = trackRef.current;
    if (!track) return;
    const rawIndex = track.clientWidth ? track.scrollLeft / track.clientWidth : 0;
    const index = Math.max(0, Math.min(Math.round(rawIndex), questions.length - 1));
    setCurrentIndex(index);
  }

  return (
    <div className="formCarousel">
      <div
        className="formCarouselTrack"
        ref={trackRef}
        onScroll={updateIndex}
      >
        {questions.map((q, index) => (
          <div className="formCarouselItem" key={q.id}>
            <div className="formCard">
              {index === 0 && (
                <div className="formNameField">
                  <input
                    id="formName"
                    className="formNameInput"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Digite seu nome (Obrigatorio)"
                    required
                  />
                </div>
              )}
              <h3 className="formQuestion">{q.question}</h3>

              <div className="formOptions">
                {q.options.map((opt, i) => (
                  <label className="formOption" key={i}>
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === opt}
                      onChange={() => handleChange(q.id, opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>

              {index === questions.length - 1 && (
                <button
                  className="formSubmitBtn"
                  onClick={handleSubmit}
                  disabled={!name.trim()}
                  aria-disabled={!name.trim()}
                >
                  ENVIAR FORMULÁRIO →
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="formNav">
        <button
          onClick={prev}
          aria-label="Anterior"
          className={currentIndex > 0 ? "" : "isHidden"}
          disabled={currentIndex === 0}
        >
          ‹
        </button>
        <button
          onClick={next}
          aria-label="Proximo"
          className={currentIndex < questions.length - 1 ? "" : "isHidden"}
          disabled={currentIndex === questions.length - 1}
        >
          ›
        </button>
      </div>
    </div>
  );
}

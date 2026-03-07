import "./carouselCard.css";

export default function CarouselCard({
    image,
    title,
    text,
    buttonText = "Conhecer →",
    href = "/contato",
    cardBackground,
}) {
    const cleanTitle = String(title || "").replace(/\s+/g, " ").trim();
    const isLongTitle = cleanTitle.length > 18;

    return (
        <article className="ccCard">
            <div className="ccImageWrap">
                <img className="ccImage" src={image} alt={title} />
            </div>

            <div className="ccBody" style={cardBackground ? { background: cardBackground } : undefined}>
                <h3 className={`ccTitle ${isLongTitle ? "ccTitle--long" : ""}`}>{title}</h3>
                <p className="ccText">{text}</p>

                <a className="ccBtn" href={href}>
                    {buttonText}
                </a>
            </div>
        </article>
    );
}


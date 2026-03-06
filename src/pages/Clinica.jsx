import { useState } from "react";
import Header from "../components/Header/Header";
import MenuOverlay from "../components/MenuOverlay/MenuOverlay";
import Footer from "../components/Footer/Footer";
import CorpoClinicoCarousel from "../components/CorpoClinicoCarousel/CorpoClinicoCarousel";
import "../styles/clinica.css";
import clinicaHeroImg from "../assets/clinica-mobile-img-máscara.png";
import solGrandeImg from "../assets/sol-grande.png";
import experience1Img from "../assets/experience1.jpg";
import experience2Img from "../assets/experience2.jpg";
import tratamentoCard3Img from "../assets/tratamento-card3.jpg";
import iconeTratamentoOnda from "../assets/icone-tratamento-onda.png";

export default function Clinica() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <Header
                variant="branco"
                onOpenMenu={() => setMenuOpen(true)}
            />

            {menuOpen && (
                <MenuOverlay
                    active="clinica"
                    onClose={() => setMenuOpen(false)}
                />
            )}

            <main id="clinica-top" className="clinicaPage">
                <section className="clinicaHero">
                    <img
                        src={clinicaHeroImg}
                        alt="Clínica Alba"
                        className="clinicaHeroImg"
                    />
                </section>

                <img
                    src={solGrandeImg}
                    alt="Sol decorativo"
                    className="clinicaSunImg"
                />

                <section className="clinicaIntroSection">
                    <h2 className="clinicaIntroTitle">Estética não é vaidade.</h2>

                    <div className="clinicaIntroText">
                        <p className="clinicaIntroParagraph">
                            É saúde, é autoestima, é parte essencial de <strong>se sentir bem no mundo</strong>.
                        </p>

                        <p className="clinicaIntroParagraph">
                            Na Clínica Alba, acreditamos que cuidar da aparência externa só faz sentido quando vem
                            acompanhado de um <strong>olhar profundo para a saúde</strong> e para o bem-estar.
                        </p>

                        <p className="clinicaIntroParagraph">
                            Por isso, unimos <strong>ciência, medicina e estética</strong> em um mesmo espaço.
                        </p>

                        <p className="clinicaIntroParagraph">
                            O resultado? Tratamentos que não apenas transformam a aparência, mas fortalecem também
                            a confiança e a vitalidade.
                        </p>
                    </div>

                    <div className="clinicaExperienceGrid" aria-label="Ambientes da Clínica Alba">
                        <img
                            src={experience1Img}
                            alt="Ambiente de atendimento da Clínica Alba"
                            className="clinicaExperienceMain"
                        />

                        <div className="clinicaExperienceSide">
                            <img
                                src={experience2Img}
                                alt="Copa e espaço de apoio da Clínica Alba"
                                className="clinicaExperienceSmall"
                            />
                            <img
                                src={tratamentoCard3Img}
                                alt="Notebook com identidade visual da Clínica Alba"
                                className="clinicaExperienceSmall"
                            />
                        </div>
                    </div>

                    <a className="clinicaOutlineBtn" href="/tratamentos">
                        Conheça nossos tratamentos
                        <svg
                            className="clinicaOutlineArrow"
                            width="20"
                            height="20"
                            viewBox="0 0 21 21"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M14.875 16.625L13.6281 15.4L17.6531 11.375H3.5V9.625H17.6531L13.65 5.6L14.875 4.375L21 10.5L14.875 16.625Z"
                                fill="currentColor"
                            />
                        </svg>
                    </a>
                </section>

                <section id="corpo-clinico" className="clinicaCorpoSection">
                    <div className="clinicaCorpoHeader">
                        <img
                            src={iconeTratamentoOnda}
                            alt=""
                            className="clinicaCorpoIcon"
                        />

                        <h2 className="clinicaCorpoTitle">CORPO CLÍNICO</h2>
                    </div>

                    <CorpoClinicoCarousel />
                </section>
            </main>

            <Footer active="clinica" />
        </>
    );
}

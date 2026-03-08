import Header from "../components/Header/Header";
import "../styles/tratamentos.css";
import sol from "../assets/sol.png";
import Carousel from "../components/Carousel/Carousel";
import Button from "../components/Button/Button";

import headImg from "../assets/tratamentos-head.png";
import headImg2 from "../assets/card-home2.jpg";
import headImg3 from "../assets/img-card3-home.jpg";
import card1 from "../assets/tratamento-card1.jpg";
import card2 from "../assets/tratamento-card2.jpg";
import card3 from "../assets/tratamento-card3.jpg";
import exp1 from "../assets/experience1.jpg";
import exp2 from "../assets/experience2.jpg";
import exp3 from "../assets/experience3.jpg";
import solGrande from "../assets/sol-grande.png";

import Accordion from "../components/Accordion/Accordion";

import iconMissao from "../assets/icon-missao.png";
import iconVisao from "../assets/icon-visao.png";
import iconValores from "../assets/icon-valores.png";

import iconOnda from "../assets/icone-tratamento-onda.png";
import Footer from "../components/Footer/Footer";
import { useState } from "react";
import MenuOverlay from "../components/MenuOverlay/MenuOverlay";
import cardNutri from "../assets/WhatsApp Image 2026-03-08 at 18.10.23.jpeg";


const tratamentosItems = [
    {
        id: "capilares",
        image: headImg,
        title: "Tratamentos\nCapilares",
        text: "Nossos tratamentos capilares são feitos com saúde, bem-estar e tecnologia de ponta.",
        href: "/contato",
        buttonText: "Conhecer →",
        cardBackground: "linear-gradient(135deg, rgba(33, 71, 51, 1) 0%, rgba(22, 53, 37, 1) 100%)",
    },
    {
        id: "estetica",
        image: cardNutri,
        title: "Nutrição",
        text: "Cuidamos do seu corpo e sua alimentação de forma personalizada.",
        href: "/contato",
        buttonText: "Conhecer →",
        cardBackground: "linear-gradient(135deg, #C09C5D 0%, #907A53 100%)",
    },
    {
        id: "esteticads",
        image: headImg3,
        title: "Estética\n& Beleza",
        text: "Onde sua auto estima é tratada com excelência e personalização.",
        href: "/contato",
        buttonText: "Conhecer →",
        cardBackground: "linear-gradient(135deg, rgba(115, 140, 129, 1) 0%, rgba(31, 38, 35, 1) 100%)",
    },
];

export default function Tratamentos() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <div className="tratamentosPage">
            {/* Header transparente */}
            <Header onOpenMenu={() => setMenuOpen(true)} variant="gold" />
            {menuOpen && (
                <MenuOverlay
                    onClose={() => setMenuOpen(false)}
                    active="home"
                />
            )}

            {/* Hero */}
            <section className="tratamentosHero">
                <img
                    src={headImg}
                    alt="Tratamentos Clínica Alba"
                    className="tratamentosHeroImg"
                />

                <img
                    src={sol}
                    alt=""
                    className="tratamentosSol"
                />
            </section>

            {/* Área branca com degradê */}
            <section className="tratamentosContent">
                <h2 className="tratamentosTagline">Alba, o despertar da sua melhor versão.</h2>

                <div className="tratamentosIntroRow">
                    <aside className="tratamentosDesktopInfo" aria-hidden="true">
                        <h2 className="tratamentosDesktopTitle">
                            <span className="tratamentosDesktopTitleTop">
                                <span>Recupere</span>
                                <img src={sol} alt="" className="tratamentosDesktopSun" />
                            </span>
                            <span className="tratamentosDesktopTitleBottom">sua confiança</span>
                        </h2>
                        <a className="tratamentosDesktopBtn" href="#tratamentos-carousel">
                            Conheça nossos tratamentos
                            <span aria-hidden="true">→</span>
                        </a>
                    </aside>

                    {/* Aqui entrará o carrossel */}
                    <div className="tratamentosCarousel" id="tratamentos-carousel">
                        <Carousel items={tratamentosItems} />
                    </div>
                </div>

                <div className="tratamentosMobileCta" style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
                    <Button href="/contato">AGENDE UMA CONSULTA</Button>
                </div>
            </section>
            <section className="tratamentosWaveSection">
                <div className="tratamentosWaveContent">
                    <h2 className="waveTitle">
                        Excelência e humanização<br />
                        em saúde integrativa
                    </h2>

                    <p className="waveText">
                        Na clínica Alba, acreditamos que cuidar da saúde é iluminar caminhos
                        para uma vida mais plena. Com um atendimento focado em bem-estar,
                        autoestima e qualidade de vida, oferecemos serviços de alto padrão que
                        unem tecnologia, ciência e humanização.
                    </p>

                    <img src={exp3} alt="Ambiente da clínica Alba" className="waveDesktopImage" />

                    <div className="waveGallery">
                        <img src={card1} alt="" className="waveImg" />
                        <img src={card2} alt="" className="waveImg" />
                        <img src={card3} alt="" className="waveImg" />
                    </div>

                    <a className="waveCta" href="/clinica">
                        Conheça nossa clínica
                        <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: 2 }}>
                            <path d="M14.875 16.625L13.6281 15.4L17.6531 11.375H3.5V9.625H17.6531L13.65 5.6L14.875 4.375L21 10.5L14.875 16.625Z" fill="#ffffff" />
                        </svg>
                    </a>
                </div>
            </section>
            <section className="experienceSection">
                <div className="experienceContent">
                    <img src={card1} alt="Ambiente da clínica Alba" className="experienceDesktopImage" />

                    <div className="experienceInfo">
                        <h2 className="experienceTitle">
                            Tenha uma experiência<br />única...
                        </h2>

                        <p className="experienceText">
                            Ao cruzar as portas da Alba, queremos que você viva uma <strong>experiência boutique</strong> — sofisticada, serena e cuidadosamente pensada para acolher. Cada ambiente foi criado para ser uma <strong>pausa restauradora</strong> no seu dia, e não apenas uma consulta médica. Da recepção exclusiva, sem filas e com total respeito ao seu tempo, até a <strong>infraestrutura tecnológica</strong> de ponta, tudo é orquestrado para o seu bem-estar. Aqui, a inovação científica caminha em harmonia com o máximo conforto, e cada detalhe existe para lembrar que <strong>você é único.</strong>
                        </p>

                        <div className="experienceGallery">
                            <div className="experienceLeft">
                                <img src={exp1} alt="" className="experienceImg big" />
                            </div>

                            <div className="experienceRight">
                                <img src={exp2} alt="" className="experienceImg small" />
                                <img src={exp3} alt="" className="experienceImg small" />
                            </div>
                        </div>

                        <div className="experienceCta">
                            <a className="experienceBtn" href="/clinica">
                                Conheça nossa clínica
                                <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: 2 }}>
                                    <path d="M14.875 16.625L13.6281 15.4L17.6531 11.375H3.5V9.625H17.6531L13.65 5.6L14.875 4.375L21 10.5L14.875 16.625Z" fill="#ffffff" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <img src={solGrande} alt="" className="experienceSun" />
                </div>
            </section>
            <section className="purposeSection">
                <div className="purposeSunBand" aria-hidden="true">
                    <img src={sol} alt="" className="purposeSun" />
                </div>
                <Accordion
                    desktopCards
                    items={[
                        {
                            id: "missao",
                            icon: iconMissao,
                            title: "Missão",
                            text:
                                "Unir a ciência médica de alta precisão à arte da naturalidade. Nossa missão é oferecer uma jornada de saúde e estética exclusiva, onde cada tratamento é desenhado para realçar sua melhor versão, respeitando sua essência e seu tempo.",
                        },
                        {
                            id: "visao",
                            icon: iconVisao,
                            title: "Visão",
                            text:
                                "Ser referência em medicina integrativa e estética de alto padrão, reconhecida por resultados imperceptíveis aos olhos, mas transformadores para a autoestima.",
                        },
                        {
                            id: "valores",
                            icon: iconValores,
                            title: "Valores",
                            text:
                                "Humanização, excelência técnica, ética, segurança, inovação e respeito à individualidade — com foco em resultados naturais e bem-estar.",
                        },
                    ]}
                />
            </section>
            <section className="corpoClinicoSection">
                <div className="corpoClinicoContent">
                    <div className="corpoClinicoHeader">
                        <img
                            src={iconOnda}
                            alt=""
                            className="corpoClinicoIcon"
                        />

                        <h2 className="corpoClinicoTitle">
                            CORPO CLÍNICO
                        </h2>
                    </div>
                    <a className="corpoClinicoBtn" href="/clinica#corpo-clinico">
                        Conheça nosso corpo clínico
                        <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: 2 }}>
                            <path d="M14.875 16.625L13.6281 15.4L17.6531 11.375H3.5V9.625H17.6531L13.65 5.6L14.875 4.375L21 10.5L14.875 16.625Z" fill="#ffffff" />
                        </svg>
                    </a>
                </div>
            </section>
            <Footer active="home" />

        </div>
    );
}

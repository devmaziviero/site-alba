import { useState } from "react";
import Header from "../components/Header/Header";
import MenuOverlay from "../components/MenuOverlay/MenuOverlay";
import Footer from "../components/Footer/Footer";
import titleContact from "../assets/title-contact.svg";
import titleContactDesktop from "../assets/title-contact-deskl.svg";
import contactInsta from "../assets/section-contact.svg";
import contactInstaDesktop from "../assets/contact-img-desk.svg";
import instaIcon from "../assets/insta.png";
import wppIcon from "../assets/wpp.png";
import "../styles/contato.css";

export default function Contato() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        whatsapp: "",
        mensagem: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const phone = "5547996155200";
        const message = [
            "Ola, doutora!",
            "Sou paciente e gostaria de entrar em contato.",
            "",
            `Nome: ${formData.nome}`,
            `E-mail: ${formData.email}`,
            `WhatsApp: ${formData.whatsapp}`,
            "",
            `Mensagem: ${formData.mensagem}`,
        ].join("\n");

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="contatoPage">
            <Header
                variant="verde"
                onOpenMenu={() => setMenuOpen(true)}
            />

            {menuOpen && (
                <MenuOverlay
                    active="contato"
                    onClose={() => setMenuOpen(false)}
                />
            )}

            {/* Faixa dourada */}
            <div className="contatoTopBar" />

            <section className="contatoContent">
                <div className="contatoDesktopGrid">
                    <div className="contatoLeftColumn">
                        <div className="contatoTitleWrap">
                            <picture>
                                <source media="(min-width: 1786px)" srcSet={titleContactDesktop} />
                                <img
                                    src={titleContact}
                                    alt="Preencha com seus dados e entre em contato !"
                                    className="contatoTitleSvg"
                                />
                            </picture>
                        </div>

                        <form className="contatoForm" onSubmit={handleSubmit}>
                            <input
                                className="contatoInput"
                                name="nome"
                                placeholder="Seu nome"
                                value={formData.nome}
                                onChange={handleChange}
                            />
                            <input
                                className="contatoInput"
                                name="email"
                                placeholder="Seu e-mail"
                                value={formData.email}
                                onChange={handleChange}
                            />
                            <input
                                className="contatoInput"
                                name="whatsapp"
                                placeholder="Seu WhatsApp"
                                value={formData.whatsapp}
                                onChange={handleChange}
                            />

                            <textarea
                                className="contatoTextarea"
                                name="mensagem"
                                placeholder="Sua mensagem"
                                rows={5}
                                value={formData.mensagem}
                                onChange={handleChange}
                            />

                            <button type="submit" className="contatoSubmit">
                                ENVIAR MENSAGEM <span aria-hidden="true">→</span>
                            </button>
                        </form>
                    </div>

                    <aside className="contatoDesktopInfo" aria-label="Informações de contato">
                        <div className="contatoInfoGroup">
                            <p className="contatoInfoLabel">ENDEREÇO</p>
                            <p className="contatoInfoText">
                                Rua 3700, n° 167, sala 01.<br />
                                Centro. Balneário Camboriú-SC
                            </p>
                        </div>

                        <div className="contatoInfoGroup">
                            <p className="contatoInfoLabel">CONTATO</p>
                            <p className="contatoInfoText">(47) 99615-5200</p>
                        </div>

                        <div className="contatoInfoGroup">
                            <p className="contatoInfoLabel">ACOMPANHE</p>
                            <div className="contatoInfoSocials">
                                <a
                                    href="https://www.instagram.com/clinicaalba_/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram da Clínica Alba"
                                >
                                    <img src={instaIcon} alt="Instagram" />
                                </a>
                                <a
                                    href="https://wa.me/5547996155200"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="WhatsApp da Clínica Alba"
                                >
                                    <img src={wppIcon} alt="WhatsApp" />
                                </a>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
            <section>
                <div className="contatoInstaWrap">
                    <picture>
                        <source media="(min-width: 1786px)" srcSet={contactInstaDesktop} />
                        <img
                            src={contactInsta}
                            alt="Siga-nos no Instagram"
                            className="contatoInstaSvg"
                        />
                    </picture>
                </div>
            </section>

            <Footer active="contato" />
        </div>
    );
}

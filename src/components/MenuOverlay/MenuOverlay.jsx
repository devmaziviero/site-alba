import "./menuOverlay.css";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import fundoMenu from "../../assets/fundo-menu.png";
import wpp from "../../assets/wpp.png";
import insta from "../../assets/insta.png";

export default function MenuOverlay({ onClose, active }) {

    function isActive(name) {
        return active === name ? "menuLink active" : "menuLink";
    }

    return (
        <div className="menuOverlay">
            {/* Fundo com textura */}
            <div
                className="menuBg"
                style={{ backgroundImage: `url(${fundoMenu})` }}
            />

            {/* Conteúdo */}
            <div className="menuContent">
                {/* Header */}
                <div className="menuHeader">
                    <img src={logo} alt="Clínica Alba" className="menuLogo" />
                    <button className="closeBtn" onClick={onClose} aria-label="Fechar menu">
                        ×
                    </button>
                </div>

                {/* Links */}
                <nav className="menuNav">
                    <Link to="/" className={isActive("home")}>Home</Link>
                    <a href="/contato" className={isActive("contato")}>Contato</a>
                    <Link to="/clinica" className={isActive("clinica")}>A Clínica</Link>
                    <a href="#corpo-clinico" className={isActive("corpo")} onClick={onClose}>
                        Corpo Clínico
                    </a>
                </nav>

                {/* Rodapé */}
                <footer className="menuFooter">
                    <div className="menuContact">
                        <div className="menuInfo">
                            <span className="menuLabel">ENDEREÇO</span>
                            <p>
                                Rua 3700, nº 167, sala 01,<br />
                                Centro. Balneário Camboriú/SC
                            </p>
                        </div>

                        <div className="menuInfo">
                            <span className="menuLabel">CONTATO</span>
                            <p>(47) 99615-5200</p>
                        </div>
                    </div>
                    <div className="menuSocial">
                        <span className="menuLabel">ACOMPANHE</span>
                        <div className="socialIcons">
                            <a href="https://www.instagram.com/clinicaalba_/" aria-label="Instagram"><img src={insta} alt="Instagram" /></a>
                            <a href="https://wa.me/5547996155200" target="_blank" rel="noreferrer" aria-label="WhatsApp"><img src={wpp} alt="WhatsApp" /></a>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}

import "./footer.css";

import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import insta from "../../assets/insta.png";
import wpp from "../../assets/wpp.png";

export default function Footer({ active = "home" }) {
  return (
    <footer className="albaFooter">
    <div className="albaFooterCard">
        <div className="footerCardPrimary">
            {/* Logo em box com borda dourada */}
            <div className="footerLogoBox">
                <img src={logo} alt="Clínica Alba" className="footerLogo" />
            </div>

            {/* Infos legais */}
            <div className="footerLegal">
                <p>Responsável técnico Médico:</p>
                <p>Dra. Dânae Von Holleben</p>
                <p>CRMSC 29026</p>
                <p>Clínica Alba</p>
                <p>CNPJ 62.744.705/0001-70</p>
            </div>
        </div>
        <div className="footerCardSecondary">
            {/* Links navegação */}
            <nav className="footerNav">
              <Link
                to="/"
                className={`footerLink ${active === "home" ? "active" : ""}`}
              >
                Home
              </Link>

              <Link
                to="/contato"
                className={`footerLink ${active === "contato" ? "active" : ""}`}
              >
                Contato
              </Link>

              <Link
                to="/clinica"
                className={`footerLink ${active === "clinica" ? "active" : ""}`}
              >
                A Clínica
              </Link>
              
              <Link
                to="/clinica#corpo-clinico"
                className={`footerLink ${active === "corpo-clinico" ? "active" : ""}`}
              >
                Corpo Clínico
              </Link>
            </nav>

            {/* Ícones */}
            <div className="footerIcons">
                <a
                  href="https://www.instagram.com/clinicaalba_/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="footerIconBtn"
                >
                <img src={insta} alt="" />
                </a>
                <a
                  href="https://wa.me/5547996155200"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="footerIconBtn"
                >
                <img src={wpp} alt="" />
                </a>
            </div>

            {/* Endereço / Contato */}
            <div className="footerInfo">
                <div className="footerInfoBlock">
                <span className="footerLabel">ENDEREÇO</span>
                <p>Rua 3700, n° 167, sala 01, Centro. Balneário Camboriú/SC</p>
                </div>

                <div className="footerInfoBlock">
                <span className="footerLabel">CONTATO</span>
                <p>(47) 99615-5200</p>
                </div>
            </div>
        </div>
    </div>
      {/* Termos / Privacidade */}
      <div className="footerBottomLinks">
        <a href="#termos">Termos de uso</a>
        <a href="#privacidade">Aviso de privacidade</a>
      </div>
    </footer>
  );
}

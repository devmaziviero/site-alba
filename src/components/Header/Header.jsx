import logoPadrao from "../../assets/logo.png";
import logoVerde from "../../assets/logo-alba-verde.png";
import logoBranco from "../../assets/alba-logo-branco.png";
import "./header.css";

export default function Header({ onOpenMenu, variant = "default" }) {
  const logoByVariant = {
    verde: logoVerde,
    branco: logoBranco,
    default: logoPadrao,
  };

  const logo = logoByVariant[variant] || logoPadrao;

  return (
    <header className={`header header--${variant}`}>
      {/* Botão Menu */}
      <button className="menuBtn" onClick={onOpenMenu} aria-label="Abrir menu">
        <span className="menuIcon">
          <span />
          <span />
          <span />
        </span>
        <span className="menuText">MENU</span>
      </button>

      {/* Logo */}
      <img
        src={logo}
        alt="Clínica Alba"
        className="logoImg"
      />

      <a href="/contato" className="headerCta" aria-label="Agendar consulta">
        <span>Agende uma consulta</span>
        <span className="headerCtaArrow" aria-hidden="true">→</span>
      </a>
    </header>
  );
}

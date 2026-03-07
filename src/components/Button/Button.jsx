import "./button.css";

export default function Button({ children, href = "/contato", onClick, className = "" }) {
  // Se vier onClick, vira button; se não, vira link
  if (onClick) {
    return (
      <button className={`albaBtn ${className}`} onClick={onClick}>
        {children}
      </button>
    );
  }

  return (
    <a className={`albaBtn ${className}`} href={href}>
      {children}
    </a>
  );
}

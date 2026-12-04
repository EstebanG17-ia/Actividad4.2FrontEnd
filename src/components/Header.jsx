import { useState } from "react";

function Header() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="header">
      <h1 className="titulo-sitio">Mi Sitio Responsivo</h1>
      <button
        className="btn-menu"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-label="Abrir menú"
      >
        ☰
      </button>
      <nav className={`nav ${abierto ? "nav--abierto" : ""}`}>
        <a href="#inicio">Inicio</a>
        <a href="#nosotros">Nosotros</a>
        <a href="#galeria">Galería</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  );
}

export default Header;

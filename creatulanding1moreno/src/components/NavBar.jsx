// src/components/NavBar.jsx
import CartWidget from "./CartWidget";

export default function NavBar({ onToggleCart, cartCount }) {
  return (
    <header className="nav">
      <div className="container nav__wrap">
        <div className="brand">
          <span className="logo">{`{ }`}</span>
          <strong>creatulanding1moreno</strong>
        </div>

        <nav className="nav__links">
          <a href="#novedades">Novedades</a>
          <a href="#secuencias">Secuencias</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#efemerides">Efemérides</a>
        </nav>

        <CartWidget count={cartCount} onToggle={onToggleCart} />
      </div>
    </header>
  );
}

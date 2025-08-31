// src/App.jsx
import { useMemo, useState } from "react";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import "./index.css";

export default function App() {
  // ---- catálogo simple (4 cards) ----
  const products = useMemo(
    () => [
      { id: "nov", title: "Novedades del mes", img: "/img/novedades.jpg", price: 12000 },
      { id: "seq", title: "Secuencias",        img: "/img/secuencias.jpg", price: 15000 },
      { id: "pro", title: "Proyectos",         img: "/img/proyectos.jpg",  price: 18000 },
      { id: "efe", title: "Efemérides",        img: "/img/efemerides.jpg", price: 10000 },
    ],
    []
  );

  // ---- carrito ----
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]); // [{id,title,price,qty,img}]
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });

  const addToCart = (p) => {
    setCart((prev) => {
      const found = prev.find((it) => it.id === p.id);
      if (found) {
        return prev.map((it) => (it.id === p.id ? { ...it, qty: it.qty + 1 } : it));
      }
      return [...prev, { id: p.id, title: p.title, price: p.price, img: p.img, qty: 1 }];
    });
  };

  const removeItem = (id) => setCart((prev) => prev.filter((it) => it.id !== id));
  const inc = (id) => setCart((prev) => prev.map((it) => it.id === id ? { ...it, qty: it.qty + 1 } : it));
  const dec = (id) =>
    setCart((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty - 1) } : it))
    );
  const clear = () => setCart([]);

  const count = cart.reduce((n, it) => n + it.qty, 0);
  const subtotal = cart.reduce((s, it) => s + it.price * it.qty, 0);

  const canBuy =
    cart.length > 0 &&
    buyer.name.trim().length >= 2 &&
    /\S+@\S+\.\S+/.test(buyer.email) &&
    /^\+?\d[\d\s-]{5,}$/.test(buyer.phone);

  const doBuy = () => {
    if (!canBuy) return;
    alert(
      `¡Gracias, ${buyer.name}! Compra registrada por $${subtotal.toLocaleString("es-AR")}.\nTe contactaremos a ${buyer.email}`
    );
    clear();
    setBuyer({ name: "", email: "", phone: "" });
    setCartOpen(false);
  };

  return (
    <div className="page">
      <NavBar onToggleCart={() => setCartOpen((v) => !v)} cartCount={count} />

      {/* Hero + 4 tarjetas como tu mockup */}
      <section className="hero container">
        <aside className="hero__left">
          <div className="hero__card hero__card--blue">
            <img src="/img/novedades.jpg" alt="Novedades" />
            <h3>Novedades del mes</h3>
            <button className="btn btn--ghost" onClick={() => addToCart(products[0])}>
              Agregar
            </button>
          </div>
        </aside>

        <div className="hero__grid">
          <div id="secuencias" className="tile tile--lila">
            <img src="/img/secuencias.jpg" alt="Secuencias" />
            <h4>Secuencias</h4>
            <button className="btn btn--ghost" onClick={() => addToCart(products[1])}>
              Agregar
            </button>
          </div>

          <div id="proyectos" className="tile tile--mostaza">
            <img src="/img/proyectos.jpg" alt="Proyectos" />
            <h4>Proyectos</h4>
            <button className="btn btn--ghost" onClick={() => addToCart(products[2])}>
              Agregar
            </button>
          </div>

          <div id="efemerides" className="tile tile--naranja">
            <img src="/img/efemerides.jpg" alt="Efemérides" />
            <h4>Efemérides</h4>
            <button className="btn btn--ghost" onClick={() => addToCart(products[3])}>
              Agregar
            </button>
          </div>
        </div>

        <div className="hero__banner">
          BIENVENIDOS DOCENTES, AQUÍ ESTOY PARA AYUDARLES Y ALIVIARLES EL MOMENTO DE PLANIFICAR
        </div>
      </section>

      {/* ItemListContainer con props (consigna) */}
      <ItemListContainer greeting="¡Hola! Este es tu Contenedor inicial con props 👋" />

      {/* Panel del carrito */}
      {cartOpen && (
        <div className="cart-panel">
          <div className="cart-panel__inner container">
            {/* IZQUIERDA: Resumen */}
            <aside className="cart-col cart-col--left">
              <h3>Resumen</h3>
              <div className="summary-row">
                <span>Ítems</span><b>{count}</b>
              </div>
              <div className="summary-row">
                <span>Subtotal</span><b>${subtotal.toLocaleString("es-AR")}</b>
              </div>
              <button className="btn btn--danger" onClick={clear} disabled={cart.length === 0}>
                Vaciar carrito
              </button>
            </aside>

            {/* CENTRO: Lista de ítems */}
            <main className="cart-col cart-col--center">
              <h3>Tu selección</h3>

              {cart.length === 0 ? (
                <p className="muted">Aún no agregaste productos. Usa los botones “Agregar”.</p>
              ) : (
                <div className="table">
                  <div className="thead">
                    <span>Imagen</span>
                    <span>Nombre</span>
                    <span>Cantidad</span>
                    <span>Precio</span>
                    <span>Total</span>
                    <span>Acción</span>
                  </div>
                  {cart.map((it) => (
                    <div className="trow" key={it.id}>
                      <img src={it.img} alt={it.title} />
                      <span>{it.title}</span>
                      <div className="qty">
                        <button onClick={() => dec(it.id)}>-</button>
                        <span>{it.qty}</span>
                        <button onClick={() => inc(it.id)}>+</button>
                      </div>
                      <span>${it.price.toLocaleString("es-AR")}</span>
                      <b>${(it.price * it.qty).toLocaleString("es-AR")}</b>
                      <button className="link danger" onClick={() => removeItem(it.id)}>Eliminar</button>
                    </div>
                  ))}
                </div>
              )}
            </main>

            {/* DERECHA: Datos del comprador */}
            <aside className="cart-col cart-col--right">
              <h3>Datos del comprador</h3>
              <label>
                Nombre
                <input
                  type="text"
                  value={buyer.name}
                  onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
                  placeholder="Nombre y apellido"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={buyer.email}
                  onChange={(e) => setBuyer({ ...buyer, email: e.target.value })}
                  placeholder="correo@ejemplo.com"
                />
              </label>
              <label>
                Teléfono
                <input
                  type="tel"
                  value={buyer.phone}
                  onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
                  placeholder="+54 9 ..."
                />
              </label>

              <button className="btn btn--primary" disabled={!canBuy} onClick={doBuy}>
                Comprar
              </button>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}

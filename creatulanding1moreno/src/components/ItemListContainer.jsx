// src/components/ItemListContainer.jsx
export default function ItemListContainer({ greeting }) {
  return (
    <section className="ilc container">
      <h2 className="ilc__title">{greeting}</h2>
      <p className="ilc__text">
        Este contenedor mostrará tu catálogo de productos más adelante. Por ahora recibe un mensaje por <strong>props</strong>.
      </p>
    </section>
  );
}

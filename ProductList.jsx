import { useFetchAdvanced } from "./hooks/useFetchAdvanced";
import "./index.css";

export default function ProductList({ onAdd }) {
  const { data: products, loading } = useFetchAdvanced("https://fakestoreapi.com/products");

  if (loading) return <p className="loading">Loading products...</p>;

  return (
    <div className="grid">
      {products.map(p => (
        <div key={p.id} className="card">
          <div className="img-container">
            <img src={p.image} alt={p.title} />
          </div>
          <div className="info">
            <h3 title={p.title}>{p.title}</h3>
            <p className="price">${p.price}</p>
            <button onClick={() => onAdd(p)}>Add to Cart</button>
          </div>
        </div>
      ))}
    </div>
  );
}

import { useMemo } from "react";
import { useOptimistic } from "./hooks/useOptimistic";
import "./index.css";

export default function Cart({ cart, dispatch, lastTransaction }) {
  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [cart]);

  const [optimisticQty, updateOptimistic] = useOptimistic(null);

  const handleUpdate = (id, newQty) => {
    if (newQty < 1) return;
    updateOptimistic(newQty, () =>
      new Promise((resolve) => {
        setTimeout(() => {
          dispatch({ type: "UPDATE", id, qty: newQty });
          resolve();
        }, 300);
      })
    );
  };

  return (
    <div className="cart">
      <h2>🛒 Cart</h2>
      {cart.length === 0 && <p className="empty">Cart is empty</p>}
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span className="title">{item.title}</span>
          <div className="controls">
            <button onClick={() => handleUpdate(item.id, item.qty - 1)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => handleUpdate(item.id, item.qty + 1)}>+</button>
            <button className="remove" onClick={() => dispatch({ type: "UPDATE", id: item.id, qty: 0 })}>x</button>
          </div>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
      {lastTransaction && (
        <p className="last">Last Transaction: ${lastTransaction.toFixed(2)}</p>
      )}
      {cart.length > 0 && (
        <button className="checkout" onClick={() => dispatch({ type: "CLEAR" })}>
          Checkout
        </button>
      )}
    </div>
  );
}

import { useReducer, useState } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";
import { usePrevious } from "./hooks/usePrevious";
import cartReducer from "./reducers/cartReducer";

import "./index.css";

export default function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [darkMode, setDarkMode] = useState(false); // Tambahkan state dark mode
  const totalNow = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const lastTransaction = usePrevious(totalNow);

  return (
    <div className={`app${darkMode ? " dark" : ""}`}>
      <h1>🛍️ Mini E-Commerce</h1>
      <button
        onClick={() => setDarkMode((d) => !d)}
        style={{ marginBottom: "1rem" }}
      >
        {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
      </button>
      <div className="layout">
        <ProductList onAdd={(product) => dispatch({ type: "ADD", product })} />
        <Cart cart={cart} dispatch={dispatch} lastTransaction={lastTransaction} />
      </div>
    </div>
  );
}
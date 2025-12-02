import { useState } from "react";
import ATM from "./components/ATM";
import Cart from "./components/Cart";
import "./style.css";

export default function App() {
  const [balance, setBalance] = useState(1000);
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <h2>Simple Components Demo</h2>

      <ATM balance={balance} setBalance={setBalance} />
      <Cart count={count} setCount={setCount} />
    </div>
  );
}

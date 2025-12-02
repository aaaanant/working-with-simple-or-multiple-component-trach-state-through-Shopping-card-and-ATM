export default function Cart({ count, setCount }) {
  return (
    <div className="card">
      <h3>Items in Cart: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Add Item</button>
    </div>
  );
}

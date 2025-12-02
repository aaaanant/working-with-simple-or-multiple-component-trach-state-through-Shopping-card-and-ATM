export default function ATM({ balance, setBalance }) {
  return (
    <div className="card">
      <h3>Balance: ₹{balance}</h3>
      <button onClick={() => setBalance(balance + 500)}>Deposit ₹500</button>
    </div>
  );
}

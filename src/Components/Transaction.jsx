import React, { useEffect, useState } from "react";

export default function Transactions() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/transaction/history")
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  return (
    <div>
      <h2>📄 Transaction History</h2>
      <ul>
        {history.map((item, idx) => (
          <li key={idx}>
            {item.date} - {item.type} - ₹{item.amount} to/from {item.party}
          </li>
        ))}
      </ul>
    </div>
  );
}

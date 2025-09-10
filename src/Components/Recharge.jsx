import React, { useState } from "react";

export default function Recharge() {
  const [rechargeData, setRechargeData] = useState({ billType: "", amount: "" });
  const [result, setResult] = useState("");

  const handleRecharge = async () => {
    const res = await fetch("http://localhost:8080/bill/recharge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rechargeData)
    });
    const resultText = await res.text();
    setResult(resultText);
  };

  return (
    <div>
      <h2>📲 Recharge / Pay Bills</h2>
      <input
        type="text"
        placeholder="Bill Type (e.g., Mobile, Electricity)"
        value={rechargeData.billType}
        onChange={(e) => setRechargeData({ ...rechargeData, billType: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        value={rechargeData.amount}
        onChange={(e) => setRechargeData({ ...rechargeData, amount: e.target.value })}
      />
      <button onClick={handleRecharge}>Recharge</button>
      {result && <p>{result}</p>}
    </div>
  );
}

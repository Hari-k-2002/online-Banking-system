import React, { useState } from "react";

export default function Loans() {
  const [loanData, setLoanData] = useState({ type: "", amount: "" });
  const [status, setStatus] = useState("");

  const applyLoan = async () => {
    const res = await fetch("http://localhost:8080/loan/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loanData)
    });
    const message = await res.text();
    setStatus(message);
  };

  return (
    <div>
      <h2>🏛️ Apply for a Loan</h2>
      <input
        type="text"
        placeholder="Loan Type"
        value={loanData.type}
        onChange={(e) => setLoanData({ ...loanData, type: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        value={loanData.amount}
        onChange={(e) => setLoanData({ ...loanData, amount: e.target.value })}
      />
      <button onClick={applyLoan}>Apply</button>
      {status && <p>{status}</p>}
    </div>
  );
}

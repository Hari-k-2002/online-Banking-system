import React, { useState } from "react";

export default function SendMoney() {
  const [data, setData] = useState({ toUser: "", amount: "" });
  const [message, setMessage] = useState("");

  const handleSend = async () => {
    const res = await fetch("http://localhost:8080/transaction/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.text();
    setMessage(result);
  };

  return (
    <div>
      <h2>💸 Send Money</h2>
      <input
        type="text"
        placeholder="To Username"
        value={data.toUser}
        onChange={(e) => setData({ ...data, toUser: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        value={data.amount}
        onChange={(e) => setData({ ...data, amount: e.target.value })}
      />
      <button onClick={handleSend}>Send</button>
      {message && <p>{message}</p>}
    </div>
  );
}

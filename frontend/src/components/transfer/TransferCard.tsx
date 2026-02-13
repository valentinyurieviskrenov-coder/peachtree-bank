import { useState } from "react";
import { getToken } from "../../auth/auth";

type TransactionType =
  | "Card Payment"
  | "Online Transfer"
  | "Transaction";

export const TransferCard = () => {
  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("Transaction");

  const [errors, setErrors] = useState<{
    from?: string;
    to?: string;
    amount?: string;
  }>({});

  // ---------- VALIDATION ----------
  const validate = () => {
    const newErrors: typeof errors = {};

    if (!fromAccount.trim())
      newErrors.from = "Please enter a From Account.";

    if (!toAccount.trim())
      newErrors.to = "Please enter a To Account.";

    const num = parseFloat(amount.replace("$", ""));

    if (!amount.trim())
      newErrors.amount = "Please enter an Amount.";
    else if (isNaN(num) || num <= 0)
      newErrors.amount = "Amount must be positive.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------- SUBMIT ----------
  const handleSubmit = async () => {
    if (!validate()) return;

    const token = getToken();
    const numAmount = parseFloat(amount.replace("$", ""));

    const res = await fetch("http://127.0.0.1:8000/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        from_account: fromAccount,
        to_account: toAccount,
        amount: numAmount,
        type: type, 
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Transfer failed: " + JSON.stringify(data));
      return;
    }

    alert("Transfer successful!");
    window.location.reload();
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "2px solid #ccc",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#3498db", color: "white" }}>
            <th colSpan={2} style={{ padding: "12px", textAlign: "center" }}>
              Make a Transfer
            </th>
          </tr>
        </thead>

        <tbody>

          {/* FROM ACCOUNT */}
          <tr>
            <td colSpan={2} style={{ padding: "10px" }}>
              <div style={{ fontWeight: "bold" }}>From Account</div>

              <input
                placeholder="Free checking"
                value={fromAccount}
                onChange={(e) => setFromAccount(e.target.value)}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #ccc",
                  outline: "none",
                }}
              />

              {errors.from && (
                <div style={{ color: "red" }}>{errors.from}</div>
              )}
            </td>
          </tr>

          {/* TO ACCOUNT */}
          <tr>
            <td colSpan={2} style={{ padding: "10px" }}>
              <div style={{ fontWeight: "bold" }}>To Account</div>

              <input
                placeholder="H&M Online Store"
                value={toAccount}
                onChange={(e) => setToAccount(e.target.value)}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #ccc",
                  outline: "none",
                }}
              />

              {errors.to && (
                <div style={{ color: "red" }}>{errors.to}</div>
              )}
            </td>
          </tr>

          {/* AMOUNT */}
          <tr>
            <td colSpan={2} style={{ padding: "10px" }}>
              <div style={{ fontWeight: "bold" }}>Amount</div>

              <input
                placeholder="$ 0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #ccc",
                  outline: "none",
                }}
              />

              {errors.amount && (
                <div style={{ color: "red" }}>{errors.amount}</div>
              )}
            </td>
          </tr>

          {/* ⭐ TRANSACTION TYPE */}
          <tr>
            <td colSpan={2} style={{ padding: "10px" }}>
              <div style={{ fontWeight: "bold" }}>Transaction Type</div>

              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as TransactionType)
                }
                style={{ width: "100%" }}
              >
                <option value="Card Payment">Card Payment</option>
                <option value="Online Transfer">Online Transfer</option>
                <option value="Transaction">Transaction</option>
              </select>
            </td>
          </tr>

          {/* SUBMIT */}
          <tr>
            <td colSpan={2} style={{ textAlign: "center", padding: "12px" }}>
              <button
                onClick={handleSubmit}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#e67e22",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Submit
              </button>
            </td>
          </tr>

        </tbody>
      </table>
    </div>
  );
};

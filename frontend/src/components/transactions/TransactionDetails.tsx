import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { authFetch } from "../../api/authFetch";
import { StateDropdown } from "./StateDropdown";
import type { Transaction } from "../../types/transaction";

export const TransactionDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);

  // ---------- FETCH ----------
  useEffect(() => {
    const fetchTransaction = async () => {
      if (!id) return;

      try {
        const res = await authFetch(
          `http://127.0.0.1:8000/transactions/${id}`
        );

        const data = await res.json();
        setTransaction(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransaction();
  }, [id]);

  // ---------- UPDATE STATE ----------
  const handleStateChange = async (
    newState: "sent" | "received" | "payed"
  ) => {
    if (!transaction) return;

    try {
      const res = await authFetch(
        `http://127.0.0.1:8000/transactions/${transaction.id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ state: newState }),
        }
      );

      if (res.ok) {
        setTransaction({ ...transaction, state: newState });
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!transaction) return <div>Transaction not found</div>;

  return (
    <div className="bg-white p-8 rounded-xl shadow w-[700px]">
      <button onClick={() => navigate("/transactions")}>← Back</button>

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
              <th colSpan={4} style={{ padding: "10px", textAlign: "center" }}>
                Details for transaction {transaction.id}
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td colSpan={2} style={{ padding: "0" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "1px solid #ccc",
                  }}
                >
                  <tbody>
                    {[
                      [
                        "Amount",
                        new Intl.NumberFormat("en-US", {
                          style: "currency",
                          currency: "USD",
                        }).format(-Math.abs(transaction.amount)),
                      ],
                      ["Date", new Date(transaction.date).toLocaleDateString()],
                      ["To Contractor", transaction.to_account],
                      ["Transaction Type", transaction.type],
                      ["State", transaction.state],
                    ].map(([label, value]) => (
                      <tr key={label}>
                        <td
                          style={{
                            fontWeight: "bold",
                            border: "1px solid #ccc",
                            padding: "8px",
                          }}
                        >
                          {label}
                        </td>

                        <td
                          style={{
                            border: "1px solid #ccc",
                            padding: "8px",
                          }}
                        >
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </td>
            </tr>

            <tr>
              <td colSpan={2} style={{ padding: "12px" }}>
                <div style={{ display: "flex", gap: "10px" }}>
                  <span style={{ fontWeight: "bold" }}>
                    Change transaction state:
                  </span>

                  <StateDropdown
                    value={transaction.state}
                    onChange={handleStateChange}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

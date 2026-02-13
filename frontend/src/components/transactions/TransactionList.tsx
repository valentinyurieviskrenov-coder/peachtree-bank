import { useEffect, useState, useMemo } from "react";
import type { Transaction } from "../../types/transaction";
import { TransactionItem } from "./TransactionItem";
import { authFetch } from "../../api/authFetch";

export const TransactionList = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "to_account" | "amount">("date");

  // ---------- FETCH ----------
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await authFetch("http://127.0.0.1:8000/transactions");
        const data = await res.json();
        setTransactions(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTransactions();
  }, []);

  // ---------- FILTER + SORT ----------
  const filteredAndSorted = useMemo(() => {
    const term = search.toLowerCase();

    return [...transactions]
      .filter((t) => {
        return (
          (t.to_account ?? "").toLowerCase().includes(term) ||
          (t.from_account ?? "").toLowerCase().includes(term)
        );
      })
      .sort((a, b) => {
        if (sortBy === "date") {
          return (
            new Date(b.date).getTime() -
            new Date(a.date).getTime()
          );
        }

        if (sortBy === "to_account") {
          return a.to_account.localeCompare(b.to_account);
        }

        if (sortBy === "amount") {
          return b.amount - a.amount;
        }

        return 0;
      });
  }, [transactions, search, sortBy]);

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
          {/* TITLE */}
          <tr style={{ backgroundColor: "#3498db", color: "white" }}>
            <th colSpan={4} style={{ padding: "12px", textAlign: "center" }}>
              Recent Transactions
            </th>
          </tr>

          {/* SEARCH + SORT */}
          <tr>
            <th colSpan={4} style={{ padding: "12px" }}>
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  gap: "20px",
                }}
              >
                {/* SEARCH */}
                <div style={{ flex: 1 }}>
                  <input
                    placeholder="Search by typing.."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                      width: "100%",
                      border: "none",
                      borderBottom: "1px solid #ccc",
                      outline: "none",
                      padding: "6px 0",
                    }}
                  />
                </div>

                {/* SORT */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontWeight: "bold",
                      fontSize: "12px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Sort by
                  </span>

                  <div style={{ display: "flex" }}>
                    <div
                      onClick={() => setSortBy("date")}
                      style={getSortStyle(sortBy === "date")}
                    >
                      DATE
                    </div>

                    <div
                      onClick={() => setSortBy("to_account")}
                      style={getSortStyle(sortBy === "to_account")}
                    >
                      BENEFICIARY
                    </div>

                    <div
                      onClick={() => setSortBy("amount")}
                      style={{
                        ...getSortStyle(sortBy === "amount"),
                        borderRight: "1px solid #ccc",
                      }}
                    >
                      AMOUNT
                    </div>
                  </div>
                </div>
              </div>
            </th>
          </tr>
        </thead>

        {/* DATA */}
        <tbody>
          {filteredAndSorted.map((tx) => (
            <TransactionItem key={tx.id} tx={tx} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const getSortStyle = (active: boolean): React.CSSProperties => ({
  padding: "5px 8px",
  cursor: "pointer",
  fontWeight: active ? "bold" : "normal",
  backgroundColor: active ? "#e0e0e0" : "#fff",
  border: "1px solid #ccc",
  borderRight: "none",
  userSelect: "none",
  fontSize: "11px",
});

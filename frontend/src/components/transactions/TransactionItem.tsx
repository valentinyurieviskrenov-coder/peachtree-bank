import { useNavigate } from "react-router-dom";
import type { Transaction } from "../../types/transaction";

type Props = {
  tx: Transaction;
};

export const TransactionItem = ({ tx }: Props) => {
  const navigate = useNavigate();

  const getColorByState = (state: string) => {
    switch (state) {
      case "sent":
        return "#e74c3c"; // red
      case "received":
        return "#f1c40f"; // yellow
      case "payed":
        return "#2ecc71"; // green
      default:
        return "#e74c3c";
    }
  };

  const color = getColorByState(tx.state);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

  return (
    <tr
      onClick={() => navigate(`${tx.id}`)}
      style={{ cursor: "pointer" }}
    >
      <td style={{ width: "3px", background: color }} />

      <td style={tdStyle}>{formatDate(tx.date)}</td>

      {/* ✅ To account + Transaction Type */}
      <td style={tdStyle}>
        <div style={{ fontWeight: "bold" }}>{tx.to_account}</div>

        <div
          style={{
            fontSize: "11px",
            color: "#95a5a6",
            marginTop: "2px",
          }}
        >
          {tx.type}
        </div>
      </td>

      <td style={{ ...tdStyle, fontWeight: "bold" }}>
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(-Math.abs(tx.amount))}
      </td>
    </tr>
  );
};

const tdStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "10px",
};

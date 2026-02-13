import { Routes, Route } from "react-router-dom";
import { TransferCard } from "../components/transfer/TransferCard";
import { TransactionList } from "../components/transactions/TransactionList";
import { TransactionDetails } from "../components/transactions/TransactionDetails";

export const TransactionsPage = () => {
  return (
    <div
      style={{
        backgroundSize: "cover",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "30px",
          background: "white",
          padding: "30px",
          borderRadius: "8px",
          maxWidth: "1200px",
          margin: "0 auto",
          boxShadow: "0 0 20px rgba(0,0,0,0.2)",
        }}
      >
        {/* LEFT – ALWAYS */}
        <div style={{ width: "320px" }}>
          <TransferCard />
        </div>

        {/* RIGHT – ACCORDING TO ROUTE */}
        <div style={{ flex: 1 }}>         
          <Routes>
            <Route index element={<TransactionList />} />       {/* default /transactions */}
            <Route path=":id" element={<TransactionDetails />} />  {/* /transactions/123 */}
         </Routes>

        </div>
      </div>
    </div>
  );
};

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import { TransactionsPage } from "./pages/TransactionsPage";
import { validateToken, clearToken } from "./auth/auth";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const [isValid, setIsValid] = useState<boolean | null>(null);

  useEffect(() => {
    validateToken().then(setIsValid);
  }, []);

  if (isValid === null) return <div>Loading...</div>;

  if (!isValid) {
    clearToken();
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
        path="/transactions/*"
        element={
          <ProtectedRoute>
            <TransactionsPage />
          </ProtectedRoute>
        }
      />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

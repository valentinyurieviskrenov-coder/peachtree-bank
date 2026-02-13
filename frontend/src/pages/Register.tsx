import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Register failed: " + (data.detail || JSON.stringify(data)));
        return;
      }

      alert("Registration successful!");



      navigate("/login"); 
    } catch (err) {
      console.error("Register error:", err);
      alert("Register failed: " + err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "50px",
      }}
    >
      <table style={{ borderCollapse: "collapse", border: "2px solid #ccc", width: "350px" }}>
        <thead>
          <tr style={{ backgroundColor: "#3498db", color: "white" }}>
            <th style={{ padding: "12px", textAlign: "center", fontWeight: "bold" }}>
              Register
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: "15px" }}>
              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px" }}>Username</label>
                <input
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{
                    width: "100%",
                    border: "none",
                    borderBottom: "2px solid #ccc",
                    padding: "8px 0",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "5px" }}>Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: "100%",
                    border: "none",
                    borderBottom: "2px solid #ccc",
                    padding: "8px 0",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <button
                  onClick={handleRegister}
                  disabled={loading}
                  style={{
                    backgroundColor: "#d3d3d3",
                    color: "#000",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "4px",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontWeight: "bold",
                  }}
                >
                  {loading ? "Registering..." : "Register"}
                </button>
              </div>

              <p style={{ textAlign: "center", marginTop: "15px" }}>
                Already have an account?{" "}
                <span
                  style={{ color: "blue", cursor: "pointer" }}
                  onClick={() => navigate("/login")}
                >
                  Login here
                </span>
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

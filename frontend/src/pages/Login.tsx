import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setToken } from "../auth/auth"; // helper за token

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    setLoading(true);

    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);

      const res = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Login failed: " + data.detail || JSON.stringify(data));
        setLoading(false);
        return;
      }

      setToken(data.access_token); // use helper от auth.ts
      navigate("/transactions");
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed: " + err);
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
      <table
        style={{
          borderCollapse: "collapse",
          border: "2px solid #ccc",
          width: "350px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#3498db", color: "white" }}>
            <th
              style={{
                padding: "12px",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Login
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ padding: "15px" }}>
              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px" }}>
                  Username
                </label>
                <input
                  type="text"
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
                <label style={{ display: "block", marginBottom: "5px" }}>
                  Password
                </label>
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
                  onClick={handleLogin}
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
                  {loading ? "Logging in..." : "Login"}
                </button>
              </div>

              <p style={{ textAlign: "center", marginTop: "15px" }}>
                Don’t have an account?{" "}
                <span
                  style={{ color: "blue", cursor: "pointer" }}
                  onClick={() => navigate("/register")}
                >
                  Register here
                </span>
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

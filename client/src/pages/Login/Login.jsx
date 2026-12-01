import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) { setError("Email is required"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Enter a valid email"); return; }
    if (!password.trim()) { setError("Password is required"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }

    login(email);
    navigate("/profile");
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    fontSize: "15px",
    color: "#fff",
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    outline: "none",
    transition: "all 0.3s ease",
    marginBottom: "4px",
  };

  return (
    <div className="page-content min-h-screen flex items-center justify-center px-4 py-16">
      <div className="glass" style={{ padding: "40px 36px", width: "100%", maxWidth: "420px", borderRadius: "28px" }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{ fontSize: "3rem", marginBottom: "12px" }}>👋</div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>Welcome Back</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "6px" }}>Login to your account</p>
        </div>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.15)",
            border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: "10px",
            padding: "12px 16px",
            color: "#ef4444",
            fontSize: "14px",
            marginBottom: "16px",
          }}>
            ⚠ {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <label style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                style={{ accentColor: "#f97316" }}
              />
              Show Password
            </label>
            <a href="#" style={{ color: "#f97316", fontSize: "14px" }}>Forgot Password?</a>
          </div>

          <button type="submit" className="glass-btn" style={{ padding: "14px", fontSize: "15px", marginTop: "8px" }}>
            Login →
          </button>
        </form>

        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.5)", marginTop: "20px", fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#f97316", fontWeight: 600 }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

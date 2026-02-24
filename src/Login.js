import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("citizen");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (role === "citizen") {
      navigate("/dashboard");
    } else if (role === "politician") {
      navigate("/politician");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-gradient)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      {/* Login Card */}
      <div style={{
        backgroundColor: "var(--bg-card)",
        borderRadius: "var(--radius-xl)",
        boxShadow: "var(--shadow-xl)",
        width: "100%",
        maxWidth: "440px",
        overflow: "hidden"
      }}>
        {/* Header Gradient */}
        <div style={{
          background: "var(--primary-gradient)",
          padding: "32px 32px 24px",
          textAlign: "center"
        }}>
          <div style={{
            width: "72px",
            height: "72px",
            background: "rgba(255,255,255,0.2)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            margin: "0 auto 16px"
          }}>
            🏛️
          </div>
          <h1 style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: "700",
            color: "white"
          }}>
            Citizen Connect
          </h1>
          <p style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "rgba(255,255,255,0.8)"
          }}>
            Welcome back! Please login to continue.
          </p>
        </div>

        {/* Form Content */}
        <div style={{
          padding: "32px"
        }}>
          {/* Email Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Email Address
            </label>
            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid var(--border-color)",
                borderRadius: "var(--radius-md)",
                fontSize: "14px",
                backgroundColor: "var(--bg-card)",
                color: "var(--text-primary)",
                transition: "all var(--transition-fast)"
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid var(--border-color)",
                borderRadius: "var(--radius-md)",
                fontSize: "14px",
                backgroundColor: "var(--bg-card)",
                color: "var(--text-primary)",
                transition: "all var(--transition-fast)"
              }}
            />
          </div>

          {/* Role Selection */}
          <div style={{ marginBottom: "24px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Select Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid var(--border-color)",
                borderRadius: "var(--radius-md)",
                fontSize: "14px",
                backgroundColor: "var(--bg-card)",
                color: "var(--text-primary)",
                cursor: "pointer",
                transition: "all var(--transition-fast)"
              }}
            >
              <option value="citizen">Citizen</option>
              <option value="politician">Politician</option>
            </select>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            style={{
              width: "100%",
              padding: "14px",
              background: "var(--primary-gradient)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "15px",
              boxShadow: "var(--shadow-primary)",
              transition: "all var(--transition-base)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "var(--shadow-lg)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "var(--shadow-primary)";
            }}
          >
            Sign In
          </button>

          {/* Register Link */}
          <div style={{
            textAlign: "center",
            marginTop: "24px",
            paddingTop: "24px",
            borderTop: "1px solid var(--border-color)"
          }}>
            <p style={{
              margin: 0,
              color: "var(--text-secondary)",
              fontSize: "14px"
            }}>
              Don't have an account?{" "}
              <Link
                to="/register"
                style={{
                  color: "var(--primary-color)",
                  fontWeight: "600",
                  textDecoration: "none"
                }}
              >
                Register here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          background: "var(--bg-secondary)",
          padding: "16px",
          textAlign: "center"
        }}>
          <p style={{
            margin: 0,
            color: "var(--text-muted)",
            fontSize: "12px"
          }}>
            Citizen Connect Platform © 2026 • Government of India
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

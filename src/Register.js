import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

const PROFILE_STORAGE_KEY = "citizenConnectCitizenProfile";
const POLITICIAN_PROFILE_STORAGE_KEY = "citizenConnectPoliticianProfile";

function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("citizen");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [district, setDistrict] = useState("");
  const [constituency, setConstituency] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert("Please fill all required fields");
      return;
    }

    if (role === "citizen") {
      const citizenProfile = {
        name,
        email,
        role: "Citizen",
        district: district || "Not provided"
      };

      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(citizenProfile));
    } else {
      const politicianProfile = {
        name,
        constituency: constituency || "Not provided"
      };

      localStorage.setItem(
        POLITICIAN_PROFILE_STORAGE_KEY,
        JSON.stringify(politicianProfile)
      );
    }

    alert("Registration Successful");

    if (role === "citizen") {
      navigate("/dashboard");
    } else {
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
      {/* Register Card */}
      <div style={{
        backgroundColor: "var(--bg-card)",
        borderRadius: "var(--radius-xl)",
        boxShadow: "var(--shadow-xl)",
        width: "100%",
        maxWidth: "480px",
        overflow: "hidden"
      }}>
        {/* Header Gradient */}
        <div style={{
          background: "var(--secondary-gradient)",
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
            📝
          </div>
          <h1 style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: "700",
            color: "white"
          }}>
            Create Account
          </h1>
          <p style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "rgba(255,255,255,0.8)"
          }}>
            Join Citizen Connect today!
          </p>
        </div>

        {/* Form Content */}
        <div style={{
          padding: "32px"
        }}>
          {/* Name Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Full Name *
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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

          {/* Email Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Email Address *
            </label>
            <input
              type="email"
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
              Password *
            </label>
            <input
              type="password"
              placeholder="Create a password"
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
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Register As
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

          {/* Conditional Input based on Role */}
          {role === "citizen" ? (
            <div style={{ marginBottom: "24px" }}>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                District (Optional)
              </label>
              <input
                type="text"
                placeholder="Enter your district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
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
          ) : (
            <div style={{ marginBottom: "24px" }}>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Constituency (Optional)
              </label>
              <input
                type="text"
                placeholder="Enter your constituency"
                value={constituency}
                onChange={(e) => setConstituency(e.target.value)}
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
          )}

          {/* Register Button */}
          <button
            onClick={handleRegister}
            style={{
              width: "100%",
              padding: "14px",
              background: "var(--secondary-gradient)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "15px",
              boxShadow: "var(--shadow-secondary)",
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
              e.currentTarget.style.boxShadow = "var(--shadow-secondary)";
            }}
          >
            Create Account
          </button>

          {/* Login Link */}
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
              Already have an account?{" "}
              <Link
                to="/"
                style={{
                  color: "var(--secondary-color)",
                  fontWeight: "600",
                  textDecoration: "none"
                }}
              >
                Login here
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

export default Register;

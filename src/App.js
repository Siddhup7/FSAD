import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import Login from "./Login";
import Register from "./Register";
import CitizenDashboard from "./CitizenDashboard";
import ReportIssue from "./ReportIssue";
import PoliticianDashboard from "./PoliticianDashboard";
import CitizenProfile from "./CitizenProfile";
import PoliticianProfile from "./PoliticianProfile";
import Layout from "./Layout";
import { NotificationProvider } from "./NotificationContext";
import Toast from "./Toast";


/* Home Page */
function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-gradient)",
      padding: "0"
    }}>
      {/* Professional Navbar */}
      <div style={{
        background: "var(--primary-gradient)",
        padding: "16px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "var(--shadow-lg)"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>
          <span style={{ fontSize: "28px" }}>🏛️</span>
          <span style={{
            color: "white",
            fontSize: "22px",
            fontWeight: "700",
            letterSpacing: "0.5px"
          }}>
            Citizen Connect
          </span>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => navigate("/login")}
            style={{
              background: "rgba(255,255,255,0.2)",
              color: "white",
              padding: "10px 24px",
              border: "2px solid white",
              borderRadius: "var(--radius-md)",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "white";
              e.currentTarget.style.color = "var(--primary-color)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.2)";
              e.currentTarget.style.color = "white";
            }}
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            style={{
              background: "white",
              color: "var(--primary-color)",
              padding: "10px 24px",
              border: "2px solid white",
              borderRadius: "var(--radius-md)",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "var(--bg-hover)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "white";
            }}
          >
            Register
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "60px 24px",
        textAlign: "center"
      }}>
        <div style={{
          background: "var(--bg-card)",
          padding: "50px 40px",
          borderRadius: "var(--radius-xl)",
          boxShadow: "var(--shadow-xl)",
          border: "1px solid var(--border-color)"
        }}>
          <div style={{ fontSize: "70px", marginBottom: "20px" }}>
            🏛️
          </div>

          <h1 style={{
            fontSize: "48px",
            marginBottom: "16px",
            color: "var(--text-primary)",
            fontWeight: "800",
            letterSpacing: "-1px"
          }}>
            Citizen Connect Platform
          </h1>

          <p style={{
            color: "var(--text-secondary)",
            fontSize: "18px",
            maxWidth: "600px",
            margin: "0 auto 32px",
            lineHeight: "1.7"
          }}>
            Connecting Citizens with Government Representatives for Better Governance. 
            Report issues, track progress, and make your voice heard.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/login")}
              style={{
                background: "var(--primary-gradient)",
                color: "white",
                padding: "14px 32px",
                border: "none",
                borderRadius: "var(--radius-md)",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "var(--shadow-primary)",
                transition: "all 0.2s ease"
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
              Get Started
            </button>
            <button
              onClick={() => navigate("/register")}
              style={{
                background: "var(--bg-card)",
                color: "var(--primary-color)",
                padding: "14px 32px",
                border: "2px solid var(--primary-color)",
                borderRadius: "var(--radius-md)",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "var(--primary-color)";
                e.currentTarget.style.color = "white";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "var(--bg-card)";
                e.currentTarget.style.color = "var(--primary-color)";
              }}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div style={{
          marginTop: "48px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "24px"
        }}>
          {[
            { icon: "📝", title: "Report Issues", desc: "Easily report local issues in your community" },
            { icon: "📍", title: "Track Status", desc: "Monitor issue resolution in real-time" },
            { icon: "👨‍💼", title: "Connect", desc: "Communicate with elected representatives" },
            { icon: "📊", title: "Transparency", desc: "View governance progress and updates" }
          ].map((feature, index) => (
            <div key={index} style={{
              background: "var(--bg-card)",
              padding: "28px 24px",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-md)",
              border: "1px solid var(--border-color)",
              transition: "all 0.3s ease"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "var(--shadow-lg)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
            }}
            >
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>{feature.icon}</div>
              <h3 style={{
                fontSize: "18px",
                fontWeight: "600",
                color: "var(--text-primary)",
                marginBottom: "8px"
              }}>{feature.title}</h3>
              <p style={{
                fontSize: "14px",
                color: "var(--text-secondary)",
                margin: 0,
                lineHeight: "1.5"
              }}>{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: "60px",
          padding: "24px",
          color: "var(--text-muted)",
          fontSize: "14px",
          borderTop: "1px solid var(--border-color)"
        }}>
          <p>© 2026 Citizen Connect Platform. All rights reserved.</p>
        </div>
      </div>

    </div>
  );
}


/* Main App */
function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Layout fullWidth><Home /></Layout>} />
          {/* Login */}
          <Route path="/login" element={<Layout fullWidth><Login /></Layout>} />
          {/* Register */}
          <Route path="/register" element={<Layout fullWidth><Register /></Layout>} />
          {/* Citizen Dashboard */}
          <Route path="/dashboard" element={<Layout fullWidth><CitizenDashboard /></Layout>} />
          {/* Citizen Profile */}
          <Route path="/profile" element={<Layout fullWidth><CitizenProfile /></Layout>} />
          {/* Report Issue */}
          <Route path="/report" element={<Layout fullWidth><ReportIssue /></Layout>} />
          {/* Politician Dashboard */}
          <Route path="/politician" element={<Layout fullWidth><PoliticianDashboard /></Layout>} />
          {/* Politician Profile */}
          <Route path="/politician-profile" element={<Layout fullWidth><PoliticianProfile /></Layout>} />
        </Routes>
      </BrowserRouter>
      <Toast />
    </NotificationProvider>
  );
}

export default App;
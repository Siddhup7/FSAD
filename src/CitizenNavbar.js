import { useNavigate } from "react-router-dom";

function CitizenNavbar() {
  const navigate = useNavigate();

  const navButtonStyle = {
    background: "none",
    border: "none",
    color: "#007bff",
    cursor: "pointer",
    fontSize: "15px",
    padding: 0
  };

  return (
    <div
      style={{
        marginBottom: "25px",
        paddingBottom: "12px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        flexWrap: "wrap"
      }}
    >
      <strong>Citizen Connect</strong>
      <span>|</span>
      <button style={navButtonStyle} onClick={() => navigate("/dashboard")}>Dashboard</button>
      <span>|</span>
      <button style={navButtonStyle} onClick={() => navigate("/report")}>Report Issue</button>
      <span>|</span>
      <button style={navButtonStyle} onClick={() => navigate("/profile")}>Profile</button>
      <span>|</span>
      <button style={navButtonStyle} onClick={() => navigate("/")}>Logout</button>
    </div>
  );
}

export default CitizenNavbar;
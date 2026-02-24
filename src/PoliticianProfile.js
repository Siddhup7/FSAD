  import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

const POLITICIAN_PROFILE_STORAGE_KEY = "citizenConnectPoliticianProfile";

function PoliticianProfile() {
  const navigate = useNavigate();

  const profile = useMemo(() => {
    const savedProfile = localStorage.getItem(POLITICIAN_PROFILE_STORAGE_KEY);

    if (!savedProfile) {
      return {
        name: "Not available",
        constituency: "Not available"
      };
    }

    try {
      const parsedProfile = JSON.parse(savedProfile);
      return {
        name: parsedProfile.name || "Not available",
        constituency: parsedProfile.constituency || "Not available"
      };
    } catch (error) {
      return {
        name: "Not available",
        constituency: "Not available"
      };
    }
  }, []);

  return (
    <div
      style={{
        width: "100%"
      }}
    >
      <h2>Politician Profile</h2>

      <div
        style={{
          marginTop: "20px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          padding: "20px",
          width: "360px",
          backgroundColor: "#f9f9f9"
        }}
      >
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Constituency:</strong> {profile.constituency}</p>
      </div>

      <button
        onClick={() => navigate("/politician")}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default PoliticianProfile;
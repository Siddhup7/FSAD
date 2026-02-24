import { useMemo } from "react";
import CitizenNavbar from "./CitizenNavbar";

const PROFILE_STORAGE_KEY = "citizenConnectCitizenProfile";

function CitizenProfile() {
  const profile = useMemo(() => {
    const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);

    if (!savedProfile) {
      return {
        name: "Not available",
        email: "Not available",
        role: "Citizen",
        district: "Not available"
      };
    }

    try {
      const parsedProfile = JSON.parse(savedProfile);
      return {
        name: parsedProfile.name || "Not available",
        email: parsedProfile.email || "Not available",
        role: parsedProfile.role || "Citizen",
        district: parsedProfile.district || "Not available"
      };
    } catch (error) {
      return {
        name: "Not available",
        email: "Not available",
        role: "Citizen",
        district: "Not available"
      };
    }
  }, []);

  return (
    <div
      style={{
        width: "100%"
      }}
    >
      <CitizenNavbar />

      <h2>Citizen Profile</h2>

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
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Role:</strong> {profile.role}</p>
        <p><strong>District:</strong> {profile.district}</p>
      </div>

    </div>
  );
}

export default CitizenProfile;
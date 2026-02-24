import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const ISSUE_STORAGE_KEY = "citizenConnectIssues";
const POLITICIAN_PROFILE_STORAGE_KEY = "citizenConnectPoliticianProfile";
const statusOptions = ["pending", "in-progress", "resolved"];
const statusLabels = {
  pending: "Pending",
  "in-progress": "In Progress",
  resolved: "Resolved"
};

const cardStyle = {
  backgroundColor: "#FFFFFF",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  border: "1px solid #E5E7EB"
};

function PoliticianDashboard() {

  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const profile = useMemo(() => {
    const savedProfile = localStorage.getItem(POLITICIAN_PROFILE_STORAGE_KEY);

    if (!savedProfile) {
      return {
        name: "Not available",
        role: "Politician",
        district: "Not available"
      };
    }

    try {
      const parsedProfile = JSON.parse(savedProfile);
      return {
        name: parsedProfile.name || "Not available",
        role: "Politician",
        district: parsedProfile.district || parsedProfile.constituency || "Not available"
      };
    } catch (error) {
      return {
        name: "Not available",
        role: "Politician",
        district: "Not available"
      };
    }
  }, []);

  useEffect(() => {
    const savedIssues = localStorage.getItem(ISSUE_STORAGE_KEY);

    if (!savedIssues) {
      setIssues([]);
      return;
    }

    try {
      setIssues(JSON.parse(savedIssues));
    } catch (error) {
      setIssues([]);
    }
  }, []);

  const updateIssues = (updatedIssues) => {
    setIssues(updatedIssues);
    localStorage.setItem(ISSUE_STORAGE_KEY, JSON.stringify(updatedIssues));
  };

  const handleResponseChange = (id, response) => {
    const updatedIssues = issues.map((issue) =>
      issue.id === id ? { ...issue, response } : issue
    );

    updateIssues(updatedIssues);
  };

  const handleStatusChange = (id, status) => {
    const updatedIssues = issues.map((issue) =>
      issue.id === id ? { ...issue, status } : issue
    );

    updateIssues(updatedIssues);
  };

  const filteredIssues = issues.filter((issue) => {
    const matchesFilter = selectedFilter === "all" || issue.status === selectedFilter;
    const matchesSearch = issue.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const totalIssues = issues.length;
  const pendingIssues = issues.filter((issue) => issue.status === "pending").length;
  const resolvedIssues = issues.filter((issue) => issue.status === "resolved").length;

  return (
    <div style={{
      width: "100%"
    }}>

      <div
        style={{
          backgroundColor: "#4F46E5",
          color: "white",
          padding: "15px 20px",
          borderRadius: "12px 12px 0 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "15px"
        }}
      >
        <span style={{ fontSize: "20px", fontWeight: "bold" }}>
          Citizen Connect Portal
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <span style={{ fontWeight: "bold" }}>Welcome, {profile.name}</span>
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "8px 14px",
              backgroundColor: "white",
              color: "#4F46E5",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.opacity = "0.8";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.opacity = "1";
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div
        style={{
          ...cardStyle,
          marginBottom: "15px"
        }}
      >
        <p style={{ margin: "0 0 8px 0", fontSize: "20px", fontWeight: "bold" }}>
          Welcome, {profile.name}
        </p>
        <p style={{ margin: "0 0 6px 0" }}>Role: {profile.role}</p>
        <p style={{ margin: "0" }}>District: {profile.district}</p>
      </div>

      <p style={{ marginTop: "0", marginBottom: "15px", color: "#555" }}>
        Welcome back. Here is today’s issue overview and response panel.
      </p>

      <button
        onClick={() => navigate("/politician-profile")}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4F46E5",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.opacity = "0.8";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.opacity = "1";
        }}
      >
        Profile
      </button>

      <h3>Citizen Reported Issues</h3>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "15px"
        }}
      >
        <div
          style={{
            background: "#EEF2FF",
            color: "#111827",
            borderRadius: "10px",
            padding: "12px 18px",
            minWidth: "130px",
            textAlign: "center"
          }}
        >
          <p style={{ margin: "0", fontWeight: "bold" }}>Total Issues</p>
          <p style={{ margin: "8px 0 0", fontSize: "22px" }}>{totalIssues}</p>
        </div>

        <div
          style={{
            background: "#F59E0B",
            color: "white",
            borderRadius: "10px",
            padding: "12px 18px",
            minWidth: "130px",
            textAlign: "center"
          }}
        >
          <p style={{ margin: "0", fontWeight: "bold" }}>Pending</p>
          <p style={{ margin: "8px 0 0", fontSize: "22px" }}>{pendingIssues}</p>
        </div>

        <div
          style={{
            background: "#10B981",
            color: "white",
            borderRadius: "10px",
            padding: "12px 18px",
            minWidth: "130px",
            textAlign: "center"
          }}
        >
          <p style={{ margin: "0", fontWeight: "bold" }}>Resolved</p>
          <p style={{ margin: "8px 0 0", fontSize: "22px" }}>{resolvedIssues}</p>
        </div>
      </div>

      <div style={{ marginTop: "10px", marginBottom: "10px" }}>
        <label style={{ marginRight: "10px" }}>Filter by:</label>
        <select
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
          style={{ padding: "8px", border: "1px solid #E5E7EB", borderRadius: "6px" }}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div style={{ marginTop: "10px", marginBottom: "10px" }}>
        <label style={{ marginRight: "10px" }}>Search issue by title:</label>
        <input
          type="text"
          placeholder="Search issue by title"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: "8px", width: "250px", border: "1px solid #E5E7EB", borderRadius: "6px" }}
        />
      </div>

      {filteredIssues.map((issue) => (
        <div
          key={issue.id}
          style={{
            ...cardStyle,
            marginTop: "15px",
            width: "400px",
            borderLeft:
              issue.status === "resolved"
                ? "5px solid #10B981"
                : issue.status === "in-progress"
                  ? "5px solid #4F46E5"
                  : "5px solid #F59E0B"
          }}
        >
          <p><strong>📄 Issue:</strong> {issue.title}</p>
          <p>📍 Location: {issue.location || `${issue.district || ""}, ${issue.mandal || ""}`}</p>
          <p>🕒 Submitted: {issue.submittedOn || issue.date || "N/A"}</p>

          {issue.image && (
            <img
              src={issue.image}
              alt="Issue"
              style={{
                width: "100%",
                maxHeight: "180px",
                objectFit: "cover",
                borderRadius: "5px",
                border: "1px solid #ddd",
                marginTop: "8px"
              }}
            />
          )}

          <label style={{ display: "block", marginTop: "10px" }}>
            Response:
          </label>
          <textarea
            placeholder="Enter response"
            value={issue.response || ""}
            onChange={(e) => handleResponseChange(issue.id, e.target.value)}
            style={{
              width: "100%",
              marginTop: "6px",
              padding: "8px",
              minHeight: "80px"
            }}
          />

          <label style={{ display: "block", marginTop: "10px" }}>
            Status:
          </label>
          <select
            value={issue.status || "pending"}
            onChange={(e) => handleStatusChange(issue.id, e.target.value)}
            style={{ marginTop: "6px", padding: "8px", width: "100%" }}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        </div>
      ))}

      {issues.length === 0 && (
        <p style={{ marginTop: "15px" }}>No issues available.</p>
      )}

      {issues.length > 0 && filteredIssues.length === 0 && (
        <p style={{ marginTop: "15px" }}>No issues found for selected criteria.</p>
      )}

    </div>
  );
}

export default PoliticianDashboard;
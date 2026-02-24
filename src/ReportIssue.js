import { useNavigate, Link } from "react-router-dom";
import { useContext, useState } from "react";
import CitizenNavbar from "./CitizenNavbar";
import { IssueContext } from "./IssueContext";

const LOCATION_DATA = {
  "Andhra Pradesh": {
    Guntur: {
      Tadepalle: ["XYZ", "Yerrabalem", "Ippatam"],
      Mangalagiri: ["Ainavolu", "Nidamarru", "Nuthakki"]
    },
    Krishna: {
      Vuyyuru: ["Katuru", "Saipuram"],
      Penamaluru: ["Poranki", "Yanamalakuduru"]
    }
  },
  Telangana: {
    Hyderabad: {
      Shaikpet: ["Manikonda", "Narsingi"],
      Amberpet: ["Golnaka", "Tilak Nagar"]
    },
    Rangareddy: {
      Serilingampally: ["Gachibowli", "Madhapur"],
      Rajendranagar: ["Budwel", "Attapur"]
    }
  }
};

function ReportIssue() {
  const navigate = useNavigate();
  const { addIssue } = useContext(IssueContext);

  const [stateName, setStateName] = useState("");
  const [district, setDistrict] = useState("");
  const [mandal, setMandal] = useState("");
  const [village, setVillage] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [issueImage, setIssueImage] = useState("");

  const stateOptions = Object.keys(LOCATION_DATA);
  const districtOptions = stateName ? Object.keys(LOCATION_DATA[stateName] || {}) : [];
  const mandalOptions = stateName && district
    ? Object.keys((LOCATION_DATA[stateName] && LOCATION_DATA[stateName][district]) || {})
    : [];
  const villageOptions = stateName && district && mandal
    ? (
      (LOCATION_DATA[stateName] &&
        LOCATION_DATA[stateName][district] &&
        LOCATION_DATA[stateName][district][mandal]) ||
      []
    )
    : [];

  const handleStateChange = (event) => {
    setStateName(event.target.value);
    setDistrict("");
    setMandal("");
    setVillage("");
  };

  const handleDistrictChange = (event) => {
    setDistrict(event.target.value);
    setMandal("");
    setVillage("");
  };

  const handleMandalChange = (event) => {
    setMandal(event.target.value);
    setVillage("");
  };

  const handleImageUpload = (event) => {
    const file = event.target.files && event.target.files[0];

    if (!file) {
      setIssueImage("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file");
      event.target.value = "";
      setIssueImage("");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setIssueImage(reader.result || "");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!stateName || !district || !mandal || !village || !title) {
      alert("Please fill all required fields");
      return;
    }

    const newIssue = {
      id: "CC" + Date.now(),
      title,
      stateName,
      district,
      mandal,
      area: village,
      description,
      status: "Pending",
      date: new Date().toLocaleString()
    };

    addIssue(newIssue);
    alert("Issue Submitted Successfully!");
    navigate("/dashboard");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-gradient)"
    }}>
      {/* Premium Header */}
      <div style={{
        background: "var(--primary-gradient)",
        padding: "24px 32px",
        boxShadow: "var(--shadow-lg)"
      }}>
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "48px",
              height: "48px",
              background: "rgba(255,255,255,0.2)",
              borderRadius: "var(--radius-md)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px"
            }}>
              🏛️
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "700", color: "white" }}>
                Citizen Connect
              </h1>
              <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.8)" }}>
                Government Portal
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Link to="/dashboard" style={{
              padding: "10px 20px",
              background: "rgba(255,255,255,0.15)",
              color: "white",
              borderRadius: "var(--radius-md)",
              textDecoration: "none",
              fontWeight: "500",
              fontSize: "14px",
              border: "1px solid rgba(255,255,255,0.2)",
              transition: "all var(--transition-fast)"
            }}>
              Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div style={{
        background: "var(--bg-card)",
        borderBottom: "1px solid var(--border-color)",
        boxShadow: "var(--shadow-xs)"
      }}>
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          gap: "8px",
          padding: "12px 32px"
        }}>
          <Link to="/dashboard" style={{
            padding: "10px 20px",
            background: "transparent",
            color: "var(--text-secondary)",
            borderRadius: "var(--radius-md)",
            textDecoration: "none",
            fontWeight: "500",
            fontSize: "14px",
            transition: "all var(--transition-fast)"
          }}>
            Dashboard
          </Link>
          <Link to="/report" style={{
            padding: "10px 20px",
            background: "var(--primary-color)",
            color: "white",
            borderRadius: "var(--radius-md)",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px"
          }}>
            Report Issue
          </Link>
          <Link to="/profile" style={{
            padding: "10px 20px",
            background: "transparent",
            color: "var(--text-secondary)",
            borderRadius: "var(--radius-md)",
            textDecoration: "none",
            fontWeight: "500",
            fontSize: "14px",
            transition: "all var(--transition-fast)"
          }}>
            Profile
          </Link>
        </div>
      </div>

      {/* Main Content - Centered Form */}
      <div style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "40px 24px"
      }}>
        {/* Page Title Card */}
        <div style={{
          background: "var(--bg-card)",
          borderRadius: "var(--radius-xl)",
          padding: "32px",
          boxShadow: "var(--shadow-md)",
          marginBottom: "24px",
          border: "1px solid var(--border-color)",
          textAlign: "center"
        }}>
          <div style={{
            width: "72px",
            height: "72px",
            background: "var(--primary-gradient)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            margin: "0 auto 20px",
            boxShadow: "var(--shadow-primary)"
          }}>
            📝
          </div>
          <h2 style={{
            margin: "0 0 12px",
            fontSize: "28px",
            fontWeight: "700",
            color: "var(--text-primary)"
          }}>
            Report an Issue
          </h2>
          <p style={{
            margin: 0,
            color: "var(--text-secondary)",
            fontSize: "15px",
            maxWidth: "500px",
            margin: "0 auto"
          }}>
            Help us improve your community by reporting issues in your area. Your feedback matters!
          </p>
        </div>

        {/* Form Card */}
        <div style={{
          background: "var(--bg-card)",
          borderRadius: "var(--radius-xl)",
          padding: "32px",
          boxShadow: "var(--shadow-md)",
          border: "1px solid var(--border-color)"
        }}>
          <h3 style={{
            margin: "0 0 24px",
            fontSize: "18px",
            fontWeight: "600",
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <span>📍</span> Location Details
          </h3>

          {/* Location Selectors - Grid Layout */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "32px"
          }}>
            {/* State */}
            <div style={{}}>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                State *
              </label>
              <select
                value={stateName}
                onChange={handleStateChange}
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
                <option value="">Select State</option>
                {stateOptions.map((stateOption) => (
                  <option key={stateOption} value={stateOption}>{stateOption}</option>
                ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                District *
              </label>
              <select
                value={district}
                onChange={handleDistrictChange}
                disabled={!stateName}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "14px",
                  backgroundColor: "var(--bg-card)",
                  color: stateName ? "var(--text-primary)" : "var(--text-muted)",
                  cursor: stateName ? "pointer" : "not-allowed",
                  opacity: stateName ? 1 : 0.6,
                  transition: "all var(--transition-fast)"
                }}
              >
                <option value="">Select District</option>
                {districtOptions.map((districtOption) => (
                  <option key={districtOption} value={districtOption}>{districtOption}</option>
                ))}
              </select>
            </div>

            {/* Mandal */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Mandal *
              </label>
              <select
                value={mandal}
                onChange={handleMandalChange}
                disabled={!district}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "14px",
                  backgroundColor: "var(--bg-card)",
                  color: district ? "var(--text-primary)" : "var(--text-muted)",
                  cursor: district ? "pointer" : "not-allowed",
                  opacity: district ? 1 : 0.6,
                  transition: "all var(--transition-fast)"
                }}
              >
                <option value="">Select Mandal</option>
                {mandalOptions.map((mandalOption) => (
                  <option key={mandalOption} value={mandalOption}>{mandalOption}</option>
                ))}
              </select>
            </div>

            {/* Village */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
                fontWeight: "600",
                fontSize: "14px"
              }}>
                Village/Area *
              </label>
              <select
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                disabled={!mandal}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "14px",
                  backgroundColor: "var(--bg-card)",
                  color: mandal ? "var(--text-primary)" : "var(--text-muted)",
                  cursor: mandal ? "pointer" : "not-allowed",
                  opacity: mandal ? 1 : 0.6,
                  transition: "all var(--transition-fast)"
                }}
              >
                <option value="">Select Village</option>
                {villageOptions.map((villageOption) => (
                  <option key={villageOption} value={villageOption}>{villageOption}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Divider */}
          <div style={{
            height: "1px",
            background: "var(--border-color)",
            margin: "0 0 32px"
          }}></div>

          <h3 style={{
            margin: "0 0 24px",
            fontSize: "18px",
            fontWeight: "600",
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <span>⚠️</span> Issue Details
          </h3>

          {/* Issue Title */}
          <div style={{ marginBottom: "24px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Issue Title *
            </label>
            <input
              type="text"
              placeholder="Enter a brief title for your issue"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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

          {/* Description */}
          <div style={{ marginBottom: "24px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Description
            </label>
            <textarea
              placeholder="Provide detailed information about the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid var(--border-color)",
                borderRadius: "var(--radius-md)",
                fontSize: "14px",
                backgroundColor: "var(--bg-card)",
                color: "var(--text-primary)",
                resize: "vertical",
                minHeight: "120px",
                fontFamily: "inherit",
                transition: "all var(--transition-fast)"
              }}
            />
          </div>

          {/* Image Upload */}
          <div style={{ marginBottom: "32px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "var(--text-primary)",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Upload Image (Optional)
            </label>
            <div style={{
              border: "2px dashed var(--border-color)",
              borderRadius: "var(--radius-lg)",
              padding: "24px",
              textAlign: "center",
              backgroundColor: "var(--bg-secondary)",
              transition: "all var(--transition-fast)",
              cursor: "pointer"
            }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                id="image-upload"
                style={{ display: "none" }}
              />
              <label htmlFor="image-upload" style={{ cursor: "pointer" }}>
                <div style={{ fontSize: "32px", marginBottom: "8px" }}>📷</div>
                <p style={{
                  margin: "0 0 4px",
                  color: "var(--text-primary)",
                  fontWeight: "500",
                  fontSize: "14px"
                }}>
                  Click to upload an image
                </p>
                <p style={{
                  margin: 0,
                  color: "var(--text-muted)",
                  fontSize: "12px"
                }}>
                  PNG, JPG, GIF up to 10MB
                </p>
              </label>
            </div>

            {issueImage && (
              <div style={{
                marginTop: "16px",
                position: "relative"
              }}>
                <img
                  src={issueImage}
                  alt="Issue preview"
                  style={{
                    width: "100%",
                    maxHeight: "200px",
                    objectFit: "cover",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-color)"
                  }}
                />
                <button
                  onClick={() => setIssueImage("")}
                  style={{
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "none",
                    backgroundColor: "var(--accent-danger)",
                    color: "white",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "16px"
                  }}
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{
            display: "flex",
            gap: "12px",
            justifyContent: "flex-end",
            flexWrap: "wrap"
          }}>
            <button
              onClick={() => navigate("/dashboard")}
              style={{
                padding: "14px 28px",
                backgroundColor: "transparent",
                color: "var(--text-secondary)",
                border: "2px solid var(--border-color)",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
                transition: "all var(--transition-base)"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "var(--primary-lighter)";
                e.currentTarget.style.backgroundColor = "var(--bg-hover)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "var(--border-color)";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              style={{
                padding: "14px 28px",
                background: "var(--primary-gradient)",
                color: "white",
                border: "none",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
                boxShadow: "var(--shadow-primary)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all var(--transition-base)"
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
              <span>✓</span>
              Submit Issue
            </button>
          </div>
        </div>

        {/* Help Card */}
        <div style={{
          background: "var(--bg-card)",
          borderRadius: "var(--radius-xl)",
          padding: "24px",
          boxShadow: "var(--shadow-md)",
          marginTop: "24px",
          border: "1px solid var(--border-color)",
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }}>
          <div style={{
            width: "48px",
            height: "48px",
            background: "var(--bg-secondary)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            flexShrink: 0
          }}>
            💡
          </div>
          <div>
            <h4 style={{
              margin: "0 0 4px",
              fontSize: "16px",
              fontWeight: "600",
              color: "var(--text-primary)"
            }}>
              Tips for effective reporting
            </h4>
            <p style={{
              margin: 0,
              fontSize: "14px",
              color: "var(--text-secondary)"
            }}>
              Include specific location details and clear photos to help us address your issue faster.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: "center",
          padding: "40px 20px 20px",
          color: "var(--text-muted)",
          fontSize: "14px"
        }}>
          <p style={{ margin: 0 }}>
            Citizen Connect Platform © 2026 • Government of India
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReportIssue;

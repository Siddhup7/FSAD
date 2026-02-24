import { useContext, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IssueContext } from "./IssueContext";
import { StatsCard, DonutChart, BarChart } from "./Charts";

const PROFILE_STORAGE_KEY = "citizenConnectCitizenProfile";

// Get status badge style using theme colors
const getStatusBadgeStyle = (status) => {
  const normalizedStatus = (status || "").toLowerCase();

  if (normalizedStatus === "resolved") {
    return { label: "✓ Resolved", backgroundColor: "var(--status-resolved-bg)", color: "var(--status-resolved-text)", borderColor: "#86efac" };
  }

  if (normalizedStatus === "in-progress") {
    return { label: "⟳ In Progress", backgroundColor: "var(--status-inprogress-bg)", color: "var(--status-inprogress-text)", borderColor: "#93c5fd" };
  }

  return { label: "◯ Pending", backgroundColor: "var(--status-pending-bg)", color: "var(--status-pending-text)", borderColor: "#fcd34d" };
};

// Filter chip component
function FilterChip({ label, active, onClick, count }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 16px",
        borderRadius: "var(--radius-full)",
        border: active ? "2px solid var(--primary-color)" : "2px solid var(--border-color)",
        backgroundColor: active ? "var(--primary-color)" : "var(--bg-card)",
        color: active ? "var(--text-white)" : "var(--text-secondary)",
        fontWeight: "500",
        fontSize: "13px",
        cursor: "pointer",
        transition: "all var(--transition-fast)",
        display: "flex",
        alignItems: "center",
        gap: "6px"
      }}
      onMouseOver={(e) => {
        if (!active) {
          e.currentTarget.style.borderColor = "var(--primary-lighter)";
          e.currentTarget.style.backgroundColor = "var(--bg-hover)";
        }
      }}
      onMouseOut={(e) => {
        if (!active) {
          e.currentTarget.style.borderColor = "var(--border-color)";
          e.currentTarget.style.backgroundColor = "var(--bg-card)";
        }
      }}
    >
      {label}
      {count !== undefined && (
        <span style={{
          backgroundColor: active ? "rgba(255,255,255,0.2)" : "var(--bg-secondary)",
          padding: "2px 8px",
          borderRadius: "var(--radius-full)",
          fontSize: "11px"
        }}>
          {count}
        </span>
      )}
    </button>
  );
}

// Activity item component
function ActivityItem({ icon, title, description, time, color }) {
  return (
    <div style={{
      display: "flex",
      gap: "12px",
      padding: "12px 0",
      borderBottom: "1px solid var(--border-light)"
    }}>
      <div style={{
        width: "40px",
        height: "40px",
        borderRadius: "var(--radius-md)",
        backgroundColor: `${color}15`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px",
        flexShrink: 0
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ margin: "0 0 4px", fontWeight: "500", color: "var(--text-primary)", fontSize: "14px" }}>
          {title}
        </p>
        <p style={{ margin: "0 0 4px", color: "var(--text-secondary)", fontSize: "13px" }}>
          {description}
        </p>
        <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "12px" }}>
          {time}
        </p>
      </div>
    </div>
  );
}

// Premium Issue Card
function IssueCard({ issue, onClick }) {
  const statusBadge = getStatusBadgeStyle(issue.status);

  return (
    <div
      onClick={() => onClick && onClick(issue)}
      style={{
        backgroundColor: "var(--bg-card)",
        borderRadius: "var(--radius-lg)",
        padding: "20px",
        boxShadow: "var(--shadow-sm)",
        border: "1px solid var(--border-color)",
        transition: "all var(--transition-base)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden"
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
        e.currentTarget.style.borderColor = "var(--primary-lighter)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
        e.currentTarget.style.borderColor = "var(--border-color)";
      }}
    >
      {/* Status indicator bar */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "4px",
        height: "100%",
        backgroundColor: statusBadge.backgroundColor === "var(--status-resolved-bg)" ? "#10b981" :
          statusBadge.backgroundColor === "var(--status-inprogress-bg)" ? "#3b82f6" : "#f59e0b"
      }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
        <h4 style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "var(--text-primary)", flex: 1 }}>
          {issue.title}
        </h4>
        <span style={{
          backgroundColor: statusBadge.backgroundColor,
          color: statusBadge.color,
          padding: "4px 10px",
          borderRadius: "var(--radius-full)",
          fontSize: "11px",
          fontWeight: "600",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          whiteSpace: "nowrap"
        }}>
          {statusBadge.label}
        </span>
      </div>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)", fontSize: "13px" }}>
          <span>📍</span>
          <span>{issue.district}, {issue.mandal}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)", fontSize: "13px" }}>
          <span>🕒</span>
          <span>{issue.date}</span>
        </div>
      </div>

      {issue.category && (
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          padding: "4px 10px",
          backgroundColor: "var(--bg-secondary)",
          borderRadius: "var(--radius-sm)",
          fontSize: "12px",
          color: "var(--text-secondary)"
        }}>
          <span>🏷️</span>
          {issue.category}
        </div>
      )}
    </div>
  );
}

function CitizenDashboard() {
  const navigate = useNavigate();
  const { issues } = useContext(IssueContext);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const profile = useMemo(() => {
    const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);

    if (!savedProfile) {
      return {
        name: "Citizen",
        role: "Citizen",
        district: "Not available"
      };
    }

    try {
      const parsedProfile = JSON.parse(savedProfile);
      return {
        name: parsedProfile.name || "Citizen",
        role: parsedProfile.role || "Citizen",
        district: parsedProfile.district || "Not available"
      };
    } catch (error) {
      return {
        name: "Citizen",
        role: "Citizen",
        district: "Not available"
      };
    }
  }, []);

  const filteredIssues = issues.filter((issue) => {
    const statusValue = (issue.status || "").toLowerCase();
    const matchesFilter = selectedFilter === "all" || statusValue === selectedFilter;
    const matchesSearch = issue.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Statistics
  const totalIssues = issues.length;
  const pendingIssues = issues.filter((issue) => (issue.status || "").toLowerCase() === "pending").length;
  const inProgressIssues = issues.filter((issue) => (issue.status || "").toLowerCase() === "in-progress").length;
  const resolvedIssues = issues.filter((issue) => (issue.status || "").toLowerCase() === "resolved").length;

  // Donut chart data for status distribution
  const statusChartData = [
    { label: "Pending", value: pendingIssues, color: "#f59e0b" },
    { label: "In Progress", value: inProgressIssues, color: "#3b82f6" },
    { label: "Resolved", value: resolvedIssues, color: "#10b981" }
  ].filter(d => d.value > 0);

  // Mock monthly data (in real app, this would be calculated from actual data)
  const monthlyChartData = [
    { label: "Jan", value: Math.floor(Math.random() * 10) + 1, color: "var(--primary-color)" },
    { label: "Feb", value: Math.floor(Math.random() * 10) + 1, color: "var(--primary-color)" },
    { label: "Mar", value: Math.floor(Math.random() * 10) + 1, color: "var(--primary-color)" },
    { label: "Apr", value: Math.floor(Math.random() * 10) + 1, color: "var(--primary-color)" },
    { label: "May", value: Math.floor(Math.random() * 10) + 1, color: "var(--primary-color)" },
    { label: "Jun", value: issues.length, color: "var(--primary-color)" }
  ];

  // Get recent activity (mock data based on issues)
  const recentActivities = useMemo(() => {
    const activities = [];
    
    issues.slice(0, 3).forEach(issue => {
      const status = (issue.status || "").toLowerCase();
      if (status === "resolved") {
        activities.push({
          icon: "✅",
          title: "Issue Resolved",
          description: `${issue.title} has been marked as resolved`,
          time: "Recently",
          color: "#10b981"
        });
      } else if (status === "in-progress") {
        activities.push({
          icon: "🔄",
          title: "In Progress",
          description: `${issue.title} is being worked on`,
          time: "Recently",
          color: "#3b82f6"
        });
      }
    });

    if (activities.length === 0 && issues.length > 0) {
      activities.push({
        icon: "📝",
        title: "Issues Submitted",
        description: `You have ${issues.length} issue(s) submitted`,
        time: "Recently",
        color: "#8b5cf6"
      });
    }

    return activities.slice(0, 4);
  }, [issues]);

  const handleLogout = () => {
    localStorage.removeItem(PROFILE_STORAGE_KEY);
    navigate("/");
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
                Government Portal • {profile.district}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {/* Search */}
            <div style={{
              position: "relative"
            }}>
              <input
                type="text"
                placeholder="Search issues..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  padding: "10px 16px 10px 40px",
                  borderRadius: "var(--radius-full)",
                  border: "none",
                  background: "rgba(255,255,255,0.15)",
                  color: "white",
                  width: "250px",
                  fontSize: "14px",
                  backdropFilter: "blur(10px)"
                }}
              />
              <span style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "16px"
              }}>🔍</span>
            </div>

            {/* Profile Avatar */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "rgba(255,255,255,0.1)",
              padding: "8px 16px",
              borderRadius: "var(--radius-full)",
              backdropFilter: "blur(10px)"
            }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "white",
                color: "var(--primary-color)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                fontSize: "16px"
              }}>
                {(profile.name || "C").slice(0, 1).toUpperCase()}
              </div>
              <div>
                <p style={{ margin: 0, color: "white", fontWeight: "600", fontSize: "14px" }}>
                  {profile.name}
                </p>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: "12px" }}>
                  {profile.role}
                </p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              style={{
                padding: "10px 20px",
                background: "rgba(255,255,255,0.2)",
                color: "white",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
                transition: "all var(--transition-fast)"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.3)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.2)";
              }}
            >
              Logout
            </button>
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
            background: "var(--primary-color)",
            color: "white",
            borderRadius: "var(--radius-md)",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px"
          }}>
            Dashboard
          </Link>
          <Link to="/report" style={{
            padding: "10px 20px",
            background: "transparent",
            color: "var(--text-secondary)",
            borderRadius: "var(--radius-md)",
            textDecoration: "none",
            fontWeight: "500",
            fontSize: "14px",
            transition: "all var(--transition-fast)"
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

      {/* Main Content */}
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "32px"
      }}>
        {/* Welcome Section */}
        <div style={{
          background: "var(--bg-card)",
          borderRadius: "var(--radius-xl)",
          padding: "28px",
          boxShadow: "var(--shadow-md)",
          marginBottom: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          border: "1px solid var(--border-color)"
        }}>
          <div>
            <h2 style={{ margin: "0 0 8px", fontSize: "28px", fontWeight: "700", color: "var(--text-primary)" }}>
              Welcome back, {profile.name}! 👋
            </h2>
            <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "15px" }}>
              Here's an overview of your reported issues and their current status.
            </p>
          </div>
          <button
            onClick={() => navigate("/report")}
            style={{
              padding: "14px 28px",
              background: "var(--primary-gradient)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "15px",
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
            <span style={{ fontSize: "18px" }}>+</span>
            Report New Issue
          </button>
        </div>

        {/* Stats Cards Row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "24px"
        }}>
          <StatsCard
            title="Total Issues"
            value={totalIssues}
            subtitle="All time"
            color="#3b82f6"
            icon="📊"
            trend={12}
          />
          <StatsCard
            title="Pending"
            value={pendingIssues}
            subtitle="Awaiting action"
            color="#f59e0b"
            icon="⏳"
            trend={-5}
          />
          <StatsCard
            title="In Progress"
            value={inProgressIssues}
            subtitle="Being addressed"
            color="#3b82f6"
            icon="🔄"
            trend={8}
          />
          <StatsCard
            title="Resolved"
            value={resolvedIssues}
            subtitle="Successfully resolved"
            color="#10b981"
            icon="✅"
            trend={25}
          />
        </div>

        {/* Charts Row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "24px",
          marginBottom: "24px"
        }}>
          {/* Status Distribution Chart */}
          <div style={{
            background: "var(--bg-card)",
            borderRadius: "var(--radius-xl)",
            padding: "24px",
            boxShadow: "var(--shadow-md)",
            border: "1px solid var(--border-color)"
          }}>
            <h3 style={{ margin: "0 0 20px", fontSize: "18px", fontWeight: "600", color: "var(--text-primary)" }}>
              📈 Issue Status Distribution
            </h3>
            {statusChartData.length > 0 ? (
              <DonutChart data={statusChartData} size={220} />
            ) : (
              <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                <p>No issues to display</p>
              </div>
            )}
          </div>

          {/* Monthly Trends Chart */}
          <div style={{
            background: "var(--bg-card)",
            borderRadius: "var(--radius-xl)",
            padding: "24px",
            boxShadow: "var(--shadow-md)",
            border: "1px solid var(--border-color)"
          }}>
            <h3 style={{ margin: "0 0 20px", fontSize: "18px", fontWeight: "600", color: "var(--text-primary)" }}>
              📅 Monthly Submission Trends
            </h3>
            <BarChart data={monthlyChartData} height={220} />
          </div>
        </div>

        {/* Bottom Row - Activity & Issues */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "24px"
        }}>
          {/* Recent Activity */}
          <div style={{
            background: "var(--bg-card)",
            borderRadius: "var(--radius-xl)",
            padding: "24px",
            boxShadow: "var(--shadow-md)",
            border: "1px solid var(--border-color)"
          }}>
            <h3 style={{ margin: "0 0 20px", fontSize: "18px", fontWeight: "600", color: "var(--text-primary)" }}>
              🔔 Recent Activity
            </h3>
            {recentActivities.length > 0 ? (
              <div>
                {recentActivities.map((activity, index) => (
                  <ActivityItem key={index} {...activity} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "30px", color: "var(--text-muted)" }}>
                <p style={{ margin: 0 }}>No recent activity</p>
              </div>
            )}
            <button style={{
              width: "100%",
              marginTop: "16px",
              padding: "12px",
              background: "transparent",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-md)",
              color: "var(--text-secondary)",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all var(--transition-fast)"
            }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "var(--bg-hover)";
                e.currentTarget.style.borderColor = "var(--primary-lighter)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "var(--border-color)";
              }}
            >
              View All Activity →
            </button>
          </div>

          {/* Your Issues */}
          <div style={{
            background: "var(--bg-card)",
            borderRadius: "var(--radius-xl)",
            padding: "24px",
            boxShadow: "var(--shadow-md)",
            border: "1px solid var(--border-color)"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              flexWrap: "wrap",
              gap: "12px"
            }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "600", color: "var(--text-primary)" }}>
                📋 Your Reported Issues
              </h3>
              <span style={{
                background: "var(--bg-secondary)",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                fontSize: "13px",
                color: "var(--text-secondary)"
              }}>
                {filteredIssues.length} issues
              </span>
            </div>

            {/* Filter Chips */}
            <div style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "20px"
            }}>
              <FilterChip
                label="All"
                active={selectedFilter === "all"}
                onClick={() => setSelectedFilter("all")}
                count={totalIssues}
              />
              <FilterChip
                label="Pending"
                active={selectedFilter === "pending"}
                onClick={() => setSelectedFilter("pending")}
                count={pendingIssues}
              />
              <FilterChip
                label="In Progress"
                active={selectedFilter === "in-progress"}
                onClick={() => setSelectedFilter("in-progress")}
                count={inProgressIssues}
              />
              <FilterChip
                label="Resolved"
                active={selectedFilter === "resolved"}
                onClick={() => setSelectedFilter("resolved")}
                count={resolvedIssues}
              />
            </div>

            {/* Issues List */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              maxHeight: "400px",
              overflowY: "auto"
            }}>
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <IssueCard key={issue.id} issue={issue} />
                ))
              ) : (
                <div style={{
                  textAlign: "center",
                  padding: "40px",
                  color: "var(--text-muted)"
                }}>
                  <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
                  <p style={{ margin: "0 0 8px", fontWeight: "500", color: "var(--text-secondary)" }}>
                    No Issues Found
                  </p>
                  <p style={{ margin: 0, fontSize: "14px" }}>
                    {searchQuery ? "Try a different search term" : "Click 'Report New Issue' to submit a complaint"}
                  </p>
                </div>
              )}
            </div>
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
          <p style={{ margin: "8px 0 0", fontSize: "12px" }}>
            Empowering Citizens • Connecting with Government
          </p>
        </div>
      </div>
    </div>
  );
}

export default CitizenDashboard;

import { useState, useRef, useEffect } from "react";
import { useNotifications } from "./NotificationContext";

function NotificationBell() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getTypeColor = (type) => {
    switch (type) {
      case "success": return "#10B981";
      case "warning": return "#F59E0B";
      case "error": return "#EF4444";
      default: return "#3B82F6";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "success": return "✅";
      case "warning": return "⚠️";
      case "error": return "❌";
      default: return "ℹ️";
    }
  };

  return (
    <div style={{ position: "relative" }} ref={dropdownRef}>
      {/* Bell Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "relative",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "8px",
          borderRadius: "var(--radius-md)",
          transition: "all var(--transition-fast)",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.background = "var(--bg-hover)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.background = "transparent";
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>
        {unreadCount > 0 && (
          <span style={{
            position: "absolute",
            top: "2px",
            right: "2px",
            background: "#EF4444",
            color: "white",
            fontSize: "10px",
            fontWeight: "600",
            padding: "2px 6px",
            borderRadius: "10px",
            minWidth: "18px",
            textAlign: "center",
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div style={{
          position: "absolute",
          top: "100%",
          right: "0",
          marginTop: "8px",
          width: "360px",
          background: "var(--bg-card)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-xl)",
          border: "1px solid var(--border-color)",
          zIndex: "1000",
          overflow: "hidden",
          animation: "slideDown 0.2s ease",
        }}>
          {/* Header */}
          <div style={{
            padding: "16px",
            borderBottom: "1px solid var(--border-color)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <h4 style={{ margin: 0, fontSize: "16px", fontWeight: "600" }}>Notifications</h4>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--primary-color)",
                  fontSize: "13px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Mark all read
              </button>
            )}
          </div>

          {/* Notification List */}
          <div style={{ maxHeight: "320px", overflowY: "auto" }}>
            {notifications.length === 0 ? (
              <div style={{ padding: "24px", textAlign: "center", color: "var(--text-muted)" }}>
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  style={{
                    padding: "14px 16px",
                    borderBottom: "1px solid var(--border-light)",
                    background: notification.read ? "transparent" : "var(--bg-hover)",
                    cursor: "pointer",
                    transition: "background var(--transition-fast)",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "var(--bg-secondary)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = notification.read ? "transparent" : "var(--bg-hover)";
                  }}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <div style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: `${getTypeColor(notification.type)}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      flexShrink: 0,
                    }}>
                      {getTypeIcon(notification.type)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <p style={{ margin: "0 0 4px", fontWeight: "600", fontSize: "14px", color: "var(--text-primary)" }}>
                          {notification.title}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            clearNotification(notification.id);
                          }}
                          style={{
                            background: "transparent",
                            border: "none",
                            color: "var(--text-muted)",
                            cursor: "pointer",
                            padding: "2px",
                            fontSize: "12px",
                          }}
                        >
                          ✕
                        </button>
                      </div>
                      <p style={{ margin: "0 0 6px", fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                        {notification.message}
                      </p>
                      <p style={{ margin: 0, fontSize: "12px", color: "var(--text-muted)" }}>
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default NotificationBell;

import { useNotifications } from "./NotificationContext";

function Toast() {
  const { toasts } = useNotifications();

  const getTypeStyles = (type) => {
    switch (type) {
      case "success":
        return { bg: "#10B981", icon: "✓" };
      case "warning":
        return { bg: "#F59E0B", icon: "⚠" };
      case "error":
        return { bg: "#EF4444", icon: "✕" };
      default:
        return { bg: "#3B82F6", icon: "ℹ" };
    }
  };

  if (toasts.length === 0) return null;

  return (
    <div style={{
      position: "fixed",
      bottom: "24px",
      right: "24px",
      zIndex: "9999",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    }}>
      {toasts.map((toast) => {
        const styles = getTypeStyles(toast.type);
        return (
          <div
            key={toast.id}
            style={{
              background: "var(--bg-card)",
              borderRadius: "var(--radius-md)",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid var(--border-color)",
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minWidth: "300px",
              animation: "slideInRight 0.3s ease",
            }}
          >
            <div style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              background: styles.bg,
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              fontWeight: "bold",
              flexShrink: 0,
            }}>
              {styles.icon}
            </div>
            <p style={{
              margin: 0,
              fontSize: "14px",
              color: "var(--text-primary)",
              fontWeight: "500",
            }}>
              {toast.message}
            </p>
          </div>
        );
      })}

      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

export default Toast;

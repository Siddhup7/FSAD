import { createContext, useContext, useState, useCallback } from "react";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Issue Update", message: "Your reported issue #123 has been resolved", time: "2 hours ago", read: false, type: "success" },
    { id: 2, title: "New Response", message: "Politician responded to your complaint", time: "5 hours ago", read: false, type: "info" },
    { id: 3, title: "System Notice", message: "Maintenance scheduled for tonight", time: "1 day ago", read: true, type: "warning" },
  ]);

  const [toasts, setToasts] = useState([]);

  const addNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now(),
      ...notification,
      time: "Just now",
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
    
    // Show toast
    const toast = {
      id: Date.now(),
      message: notification.message,
      type: notification.type || "info",
    };
    setToasts((prev) => [...prev, toast]);
    
    // Auto remove toast after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id));
    }, 4000);
  }, []);

  const markAsRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        toasts,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotification,
        unreadCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
}

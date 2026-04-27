import React from "react";
import {
  CheckCircle2,
  AlertCircle,
  Info,
  X,
} from "lucide-react";

// Notification component
// Displays success, error, or info messages
const Notification = ({ notification, onClose }) => {
  
  // If there is no notification, render nothing
  if (!notification) return null;

  return (
    // Fixed position at top-right corner
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-5">
      
      {/* Notification Box */}
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-2xl border ${
          notification.type === "success"
            ? "bg-emerald-500/90 border-emerald-400/50 text-white"
            : notification.type === "error"
            ? "bg-rose-500/90 border-rose-400/50 text-white"
            : "bg-blue-500/90 border-blue-400/50 text-white"
        }`}
      >
        {/* Success Icon */}
        {notification.type === "success" && (
          <CheckCircle2 size={18} />
        )}

        {/* Error Icon */}
        {notification.type === "error" && (
          <AlertCircle size={18} />
        )}

        {/* Info Icon */}
        {notification.type === "info" && (
          <Info size={18} />
        )}

        {/* Notification Message */}
        <span className="font-semibold text-sm flex-1">
          {notification.message}
        </span>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="hover:opacity-80 transition-opacity"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Notification;
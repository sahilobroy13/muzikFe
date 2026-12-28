import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LogoutButton({ className = "", compact = false }) {
  const navigate = useNavigate();
  const { clearToken } = useAuth();

  function handleLogout() {
    clearToken();
    navigate("/login", { replace: true });
  }

  return (
    <button
      type="button"
      aria-label="Log out"
      title="Log out"
      onClick={handleLogout}
      className={`inline-flex shrink-0 items-center justify-center gap-2 transition ${className}`}
    >
      <LogOut size={compact ? 13 : 14} />
      {!compact && <span>Log out</span>}
    </button>
  );
}

import { useNavigate } from "@tanstack/react-router";
import { IconLogout } from "@/shared/icons";
import { clearTokens } from "@/shared/stores/authStore";

const iconButtonClass =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-800";

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearTokens();
    navigate({ to: "/auth" });
  };

  return (
    <button
      type="button"
      className={iconButtonClass}
      aria-label="Выйти"
      onClick={handleLogout}
    >
      <IconLogout />
    </button>
  );
};

export default LogoutButton;

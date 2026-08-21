import { LogOut, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { SIDEBAR_MENU } from "../../constants/sidebarMenu";
import api from "../../services/axios";

import { logout as logoutUser } from "../../redux/slices/authSlices";

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  // ======================================================
  // Navigation
  // ======================================================

  const handleNavigation = (path) => {
    navigate(path);
    onClose?.();
  };

  // ======================================================
  // Logout
  // ======================================================

const handleLogout = async () => {
  try {
    await api.post("/auth/logout");

    dispatch(logoutUser());

    navigate("/login", { replace: true });

    onClose?.();
  } catch (error) {
    console.error("Logout failed:", error);

    dispatch(logoutUser());

    navigate("/login", { replace: true });

    onClose?.();
  }
};

  return (
    <>
      {/* ======================================================
          Mobile Overlay
      ====================================================== */}

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* ======================================================
          Sidebar
      ====================================================== */}

      <aside
        className={`
          fixed left-0 top-0 z-50
          flex h-screen w-[250px] flex-col
          border-r border-gray-100 bg-white
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* ======================================================
            BRAND
        ====================================================== */}

        <div className="flex h-[72px] items-center justify-between border-b border-gray-100 px-5">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5928C9] text-sm font-bold text-white">
              L
            </div>

            {/* Brand Text */}
            <div>
              <h1 className="text-sm font-bold text-gray-900">LMS Portal</h1>

              <p className="mt-0.5 text-[10px] text-gray-400">
                Admin Dashboard
              </p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-[#F2EDFC] hover:text-[#5928C9] lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* ======================================================
            NAVIGATION
        ====================================================== */}

        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Main Menu
          </p>

          <div className="space-y-1">
            {SIDEBAR_MENU.map((item) => {
              const Icon = item.icon;

              const isActive =
                location.pathname === item.path ||
                location.pathname.startsWith(`${item.path}/`);

              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavigation(item.path)}
                  className={`
                    group flex w-full items-center gap-3
                    rounded-lg px-3 py-2.5
                    text-left text-sm
                    transition-all duration-200

                    ${
                      isActive
                        ? "bg-[#F2EDFC] text-[#5928C9]"
                        : "text-gray-500 hover:bg-[#F2EDFC] hover:text-[#5928C9]"
                    }
                  `}
                >
                  {/* Menu Icon */}
                  <Icon
                    size={18}
                    strokeWidth={isActive ? 2.4 : 1.8}
                    className={
                      isActive
                        ? "text-[#5928C9]"
                        : "text-gray-400 group-hover:text-[#5928C9]"
                    }
                  />

                  {/* Menu Label */}
                  <span
                    className={
                      isActive
                        ? "font-[700] text-[#5928C9]"
                        : "font-[500] text-gray-500 group-hover:font-[600] group-hover:text-[#5928C9]"
                    }
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* ======================================================
            LOGOUT
        ====================================================== */}

        <div className="border-t border-gray-100 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-[500] text-gray-500 transition-all hover:bg-red-50 hover:text-red-600"
          >
            <LogOut
              size={18}
              strokeWidth={1.8}
              className="group-hover:text-red-600"
            />

            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

import { useSelector } from "react-redux";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";

const Header = ({ onMenuClick }) => {
  const { user, isLoading } = useSelector((state) => state.auth);
    
    

    const userName = user?.name;
    if (isLoading) {
      return (
        <header className="sticky top-0 z-30 flex h-[72px] items-center border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">
          <div className="h-5 w-32 animate-pulse rounded bg-gray-100" />
        </header>
      );
    }

  const normalizedRole = user?.role?.toLowerCase()?.replace(/[\s-]+/g, "_");

  const userRole =
    normalizedRole === "super_admin"
      ? "Super Admin"
      : normalizedRole === "admin"
        ? "Admin"
        : normalizedRole === "student" || normalizedRole === "user"
          ? "Student"
          : "Admin";

  const avatarLetter = userName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition hover:bg-gray-50 lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
            Dashboard
          </h2>

          <p className="mt-0.5 hidden text-xs text-gray-400 sm:block">
            Welcome back! Here's what's happening today.
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search */}
        <button
          type="button"
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-50 hover:text-gray-700"
        >
          <Search size={19} strokeWidth={1.8} />
        </button>

        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-50 hover:text-gray-700"
        >
          <Bell size={19} strokeWidth={1.8} />

          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        {/* Divider */}
        <div className="mx-1 hidden h-7 w-px bg-gray-100 sm:block" />

        {/* Profile */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 transition hover:bg-gray-50 sm:gap-3"
        >
          {/* Avatar */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 text-sm font-semibold text-purple-700">
            {avatarLetter}
          </div>

          {/* Name + Role */}
          <div className="hidden text-left md:block">
            <p className="text-sm font-medium leading-4 text-gray-900 capitalize">
              {userName}
            </p>

            <p className="mt-1 text-[11px] font-medium text-purple-600">
              {userRole}
            </p>
          </div>

          <ChevronDown size={16} className="hidden text-gray-400 sm:block" />
        </button>
      </div>
    </header>
  );
};

export default Header;

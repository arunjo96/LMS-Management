import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Filter, Mail, Search } from "lucide-react";

import { DUMMY_USERS } from "../../constants/users";

const USERS_PER_PAGE = 5;

const RecentUsers = ({ onViewAll }) => {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  /* ==========================================================
     FILTER USERS
  ========================================================== */

  const filteredUsers = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return DUMMY_USERS.filter((user) => {
      const matchesSearch =
        !searchValue ||
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue);

      const matchesRole =
        !role || user.role.toLowerCase() === role.toLowerCase();

      const matchesStatus =
        !status || user.status.toLowerCase() === status.toLowerCase();

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [search, role, status]);

  /* ==========================================================
     PAGINATION
  ========================================================== */

  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * USERS_PER_PAGE;

    return filteredUsers.slice(startIndex, startIndex + USERS_PER_PAGE);
  }, [filteredUsers, currentPage]);

  /* ==========================================================
     RESET PAGE WHEN FILTER CHANGES
  ========================================================== */

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    setCurrentPage(1);
  };

  /* ==========================================================
     SELECT ALL
  ========================================================== */

  const isAllSelected =
    paginatedUsers.length > 0 &&
    paginatedUsers.every((user) => selectedUsers.includes(user.id));

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedUsers((prev) => [
        ...new Set([...prev, ...paginatedUsers.map((user) => user.id)]),
      ]);
    } else {
      setSelectedUsers((prev) =>
        prev.filter((id) => !paginatedUsers.some((user) => user.id === id)),
      );
    }
  };

  /* ==========================================================
     SELECT SINGLE USER
  ========================================================== */

  const handleSelectUser = (userId) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  /* ==========================================================
     CLEAR FILTER
  ========================================================== */

  const handleClearFilter = () => {
    setSearch("");
    setRole("");
    setStatus("");
    setCurrentPage(1);
  };

  /* ==========================================================
     PAGINATION HANDLERS
  ========================================================== */

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
  };

  return (
    <section className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="border-b border-gray-100 px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900">
              Recent Users
            </h3>

            <p className="mt-1 text-xs text-gray-400">Recently added users</p>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#5928c9] transition hover:text-[#4820a5] hover:underline"
          >
            View All
            <ArrowRight size={13} />
          </button>
        </div>

        {/* ====================================================
            SEARCH & FILTER
        ==================================================== */}

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
          {/* Search */}

          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search users..."
              className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#5928c9] focus:bg-white focus:ring-2 focus:ring-purple-100"
            />
          </div>

          {/* Role */}

          <div className="relative">
            <select
              value={role}
              onChange={handleRoleChange}
              className="h-10 min-w-[140px] appearance-none rounded-lg border border-gray-200 bg-gray-50 px-3 pr-9 text-sm text-gray-600 outline-none transition focus:border-[#5928c9] focus:bg-white focus:ring-2 focus:ring-purple-100"
            >
              <option value="">All Roles</option>
              <option value="Super Admin">Super Admin</option>
              <option value="Admin">Admin</option>
              <option value="Student">Student</option>
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          {/* Status */}

          <div className="relative">
            <select
              value={status}
              onChange={handleStatusChange}
              className="h-10 min-w-[130px] appearance-none rounded-lg border border-gray-200 bg-gray-50 px-3 pr-9 text-sm text-gray-600 outline-none transition focus:border-[#5928c9] focus:bg-white focus:ring-2 focus:ring-purple-100"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          {/* Filter */}

          <button
            type="button"
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#5928c9] px-4 text-sm font-semibold text-white transition hover:bg-[#4820a5]"
          >
            <Filter size={15} />
            Filter
          </button>

          {/* Clear */}

          {(search || role || status) && (
            <button
              type="button"
              onClick={handleClearFilter}
              className="h-10 rounded-lg border border-gray-200 px-4 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* ======================================================
          DESKTOP TABLE
      ====================================================== */}

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[850px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="w-12 px-5 py-3">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleSelectAll}
                  className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-[#5928c9]"
                />
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400">
                User
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400">
                Role
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400">
                Status
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400">
                Joined Date
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400">
                Last Login
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  selected={selectedUsers.includes(user.id)}
                  onSelect={() => handleSelectUser(user.id)}
                />
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-5 py-12 text-center">
                  <p className="text-sm text-gray-400">No users found</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ======================================================
          MOBILE USERS
      ====================================================== */}

      <div className="divide-y divide-gray-100 md:hidden">
        {paginatedUsers.length > 0 ? (
          paginatedUsers.map((user) => (
            <MobileUserRow
              key={user.id}
              user={user}
              selected={selectedUsers.includes(user.id)}
              onSelect={() => handleSelectUser(user.id)}
            />
          ))
        ) : (
          <div className="px-5 py-12 text-center">
            <p className="text-sm text-gray-400">No users found</p>
          </div>
        )}
      </div>

      {/* ======================================================
          PAGINATION
      ====================================================== */}

      {totalPages > 1 && (
        <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-400">
            Showing{" "}
            <span className="font-semibold text-gray-600">
              {(currentPage - 1) * USERS_PER_PAGE + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-gray-600">
              {Math.min(currentPage * USERS_PER_PAGE, filteredUsers.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-600">
              {filteredUsers.length}
            </span>{" "}
            users
          </p>

          <div className="flex items-center gap-1">
            {/* Previous */}

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {/* Pages */}

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => goToPage(page)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition ${
                    currentPage === page
                      ? "bg-[#5928c9] text-white"
                      : "text-gray-500 hover:bg-purple-50 hover:text-[#5928c9]"
                  }`}
                >
                  {page}
                </button>
              ),
            )}

            {/* Next */}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(currentPage + 1)}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

/* ==========================================================
   DESKTOP USER ROW
========================================================== */

const UserRow = ({ user, selected, onSelect }) => {
  const isActive = user.status.toLowerCase() === "active";

  return (
    <tr
      className={`border-b border-gray-50 transition-colors last:border-b-0 ${
        selected ? "bg-purple-50/50" : "hover:bg-gray-50/70"
      }`}
    >
      {/* Checkbox */}

      <td className="px-5 py-4">
        <input
          type="checkbox"
          checked={selected}
          onChange={onSelect}
          className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-[#5928c9]"
        />
      </td>

      {/* User */}

      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar initials={getInitials(user.name)} role={user.role} />

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-800">
              {user.name}
            </p>

            <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-gray-400">
              <Mail size={12} />
              {user.email}
            </p>
          </div>
        </div>
      </td>

      {/* Role */}

      <td className="px-5 py-4">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            user.role?.toLowerCase() === "super_admin"
              ? "bg-purple-100 text-purple-700"
              : user.role?.toLowerCase() === "admin"
                ? "bg-cyan-100 text-cyan-700"
                : "bg-green-100 text-green-700"
          }`}
              >
                  
        <RoleBadge role={user.role} />
        </span>
      </td>

      {/* Status */}

      <td className="px-5 py-4">
        <StatusBadge status={user.status} isActive={isActive} />
      </td>

      {/* Joined Date */}

      <td className="px-5 py-4">
        <span className="text-sm text-gray-500">
          {formatDate(user.createdAt)}
        </span>
      </td>

      {/* Last Login */}

      <td className="px-5 py-4">
        <span className="text-sm text-gray-500">
          {user.lastLogin ? formatDateTime(user.lastLogin) : "Never"}
        </span>
      </td>
    </tr>
  );
};

/* ==========================================================
   MOBILE USER ROW
========================================================== */

const MobileUserRow = ({ user, selected, onSelect }) => {
  const isActive = user.status.toLowerCase() === "active";

  return (
    <div className={`p-4 ${selected ? "bg-purple-50/50" : ""}`}>
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onSelect}
          className="h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-[#5928c9]"
        />

        <Avatar initials={getInitials(user.name)} role={user.role} />

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-800">
            {user.name}
          </p>

          <p className="mt-0.5 truncate text-xs text-gray-400">{user.email}</p>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <RoleBadge role={user.role} />

            <StatusBadge status={user.status} isActive={isActive} />
          </div>
        </div>
      </div>

      <div className="ml-11 mt-2 flex gap-5 text-[11px] text-gray-400">
        <span>
          Joined:{" "}
          <span className="font-medium text-gray-500">
            {formatDate(user.joinedDate)}
          </span>
        </span>

        <span>
          Last login:{" "}
          <span className="font-medium text-gray-500">
            {user.lastLogin ? formatDateTime(user.lastLogin) : "Never"}
          </span>
        </span>
      </div>
    </div>
  );
};

/* ==========================================================
   AVATAR
========================================================== */

const Avatar = ({ initials, role }) => {
  const roleName = role?.toLowerCase();

  let classes = "bg-green-100 text-green-600";

  if (roleName === "super admin") {
    classes = "bg-purple-100 text-[#5928c9]";
  } else if (roleName === "admin") {
    classes = "bg-cyan-100 text-cyan-600";
  }

  return (
    <div
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${classes}`}
    >
      {initials}
    </div>
  );
};

/* ==========================================================
   ROLE BADGE
========================================================== */

const RoleBadge = ({ role }) => {
  const roleName = role?.toLowerCase();
  if (roleName === "super_admin") {
    return "Super Admin";
  }

  if (roleName === "admin") {
    return "Admin";
  }

  if (roleName === "student") {
    return "Student";
  }

  return role;

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${classes}`}
    >
      {role}
    </span>
  );
};

/* ==========================================================
   STATUS BADGE
========================================================== */

const StatusBadge = ({ status, isActive }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        isActive ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-green-500" : "bg-gray-400"
        }`}
      />

      {status}
    </span>
  );
};

/* ==========================================================
   HELPERS
========================================================== */

const getInitials = (name = "") => {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "U"
  );
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default RecentUsers;

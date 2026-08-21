// ==========================================================
// Get User Initials
// ==========================================================

export const getInitials = (name = "") => {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "U"
  );
};

// ==========================================================
// Format Date
// ==========================================================

export const formatDate = (date) => {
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

// ==========================================================
// Format Role Label
// ==========================================================

export const getRoleLabel = (role) => {
  const normalizedRole = role?.toLowerCase();

  if (normalizedRole === "super_admin") {
    return "Super Admin";
  }

  if (normalizedRole === "admin") {
    return "Admin";
  }

  return role || "—";
};

// ==========================================================
// Role Badge Class
// ==========================================================

export const getRoleBadgeClass = (role) => {
  const normalizedRole = role?.toLowerCase();

  if (normalizedRole === "super_admin") {
    return "bg-purple-100 text-purple-700";
  }

  if (normalizedRole === "admin") {
    return "bg-cyan-100 text-cyan-700";
  }

  return "bg-green-100 text-green-700";
};

// ==========================================================
// Status Helpers
// ==========================================================

export const isUserActive = (status) => {
  return status?.toLowerCase() === "active";
};

export const getStatusBadgeClass = (status) => {
  return isUserActive(status)
    ? "bg-green-50 text-green-600"
    : "bg-gray-100 text-gray-500";
};

export const getStatusDotClass = (status) => {
  return isUserActive(status) ? "bg-green-500" : "bg-gray-400";
};

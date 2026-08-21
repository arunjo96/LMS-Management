import { Eye, Mail, Pencil, Trash2, UserRound } from "lucide-react";

import { getInitials, getRoleLabel } from "../helpers/userManagementHelpers";

const UserMobileList = ({
  users = [],
  selectedUsers = [],
  isSuperAdmin = false,
  onSelectUser,
  onView,
  onEdit,
  onDelete,
}) => {
  const getUserId = (user) => user._id || user.id;

  return (
    <div className="divide-y divide-gray-100 md:hidden">
      {users.length > 0 ? (
        users.map((user) => {
          const userId = getUserId(user);

          const isActive = user.status?.toLowerCase() === "active";

          return (
            <div
              key={userId}
              className={`flex items-center gap-3 p-4 transition ${
                selectedUsers.includes(userId)
                  ? "bg-purple-50/50"
                  : "hover:bg-purple-50/30"
              }`}
            >
              {/* ==================================================
                  CHECKBOX
              ================================================== */}

              <input
                type="checkbox"
                checked={selectedUsers.includes(userId)}
                onChange={() => onSelectUser(userId)}
                className="h-4 w-4 shrink-0 cursor-pointer accent-[#5928C9]"
              />

              {/* ==================================================
                  AVATAR
              ================================================== */}

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-[#5928C9]">
                {getInitials(user.name)}
              </div>

              {/* ==================================================
                  USER INFO
              ================================================== */}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-gray-800">
                  {user.name}
                </p>

                <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-gray-400">
                  <Mail size={11} />
                  {user.email}
                </p>

                {/* Role + Status */}

                <div className="mt-1 flex items-center gap-2">
                  {/* Role */}

                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      user.role?.toLowerCase() === "super_admin"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-cyan-50 text-cyan-700"
                    }`}
                  >
                    {getRoleLabel(user.role)}
                  </span>

                  {/* Status */}

                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? "bg-green-50 text-green-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>
              </div>

              {/* ==================================================
                  ACTIONS
              ================================================== */}

              <div className="flex shrink-0 items-center gap-1">
                {/* View */}

                <button
                  type="button"
                  title="View"
                  onClick={() => onView(user)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-purple-50 hover:text-[#5928C9]"
                >
                  <Eye size={16} />
                </button>

                {/* Super Admin Actions */}

                {isSuperAdmin && (
                  <>
                    {/* Edit */}

                    <button
                      type="button"
                      title="Edit"
                      onClick={() => onEdit(user)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Pencil size={15} />
                    </button>

                    {/* Delete */}

                    <button
                      type="button"
                      title="Delete"
                      onClick={() => onDelete(user)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })
      ) : (
        /* ======================================================
           EMPTY STATE
        ====================================================== */

        <div className="px-5 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-[#5928C9]">
            <UserRound size={22} />
          </div>

          <p className="mt-3 text-sm font-semibold text-gray-800">
            No users found
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Try changing your search or filters.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserMobileList;

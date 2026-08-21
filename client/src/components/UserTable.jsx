import { Eye, Mail, Pencil, Trash2, UserRound } from "lucide-react";

import { formatDate, getInitials, getRoleLabel } from "../helpers/userManagementHelpers";

const UserTable = ({
  users = [],
  selectedUsers = [],
  isSuperAdmin = false,
  onSelectAll,
  onSelectUser,
  onView,
  onEdit,
  onDelete,
}) => {
  const isAllSelected =
    users.length > 0 &&
    users.every((user) => selectedUsers.includes(user._id || user.id));

  const getUserId = (user) => user._id || user.id;

  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[900px]">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/60">
            <th className="w-12 px-5 py-3">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={onSelectAll}
                className="h-4 w-4 cursor-pointer accent-[#5928C9]"
              />
            </th>

            <th className="px-5 py-3 text-left text-xs font-bold text-gray-500">
              User
            </th>

            <th className="px-5 py-3 text-left text-xs font-bold text-gray-500">
              Role
            </th>

            <th className="px-5 py-3 text-left text-xs font-bold text-gray-500">
              Status
            </th>

            <th className="px-5 py-3 text-left text-xs font-bold text-gray-500">
              Joined Date
            </th>

            <th className="px-5 py-3 text-left text-xs font-bold text-gray-500">
              Last Login
            </th>

            <th className="px-5 py-3 text-right text-xs font-bold text-gray-500">
              {isSuperAdmin ? "Actions" : "View"}
            </th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => {
              const userId = getUserId(user);
              const isActive = user.status?.toLowerCase() === "active";

              return (
                <tr
                  key={userId}
                  className={`border-b border-gray-50 transition hover:bg-purple-50/30 ${
                    selectedUsers.includes(userId) ? "bg-purple-50/50" : ""
                  }`}
                >
                  {/* Checkbox */}

                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(userId)}
                      onChange={() => onSelectUser(userId)}
                      className="h-4 w-4 cursor-pointer accent-[#5928C9]"
                    />
                  </td>

                  {/* User */}

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-[#5928C9]">
                        {getInitials(user.name)}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-gray-800">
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
                          : "bg-cyan-100 text-cyan-700"
                      }`}
                    >
                      {getRoleLabel(user.role)}
                    </span>
                  </td>

                  {/* Status */}

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isActive
                          ? "bg-green-50 text-green-600"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? "bg-green-500" : "bg-gray-400"
                        }`}
                      />

                      {user.status}
                    </span>
                  </td>

                  {/* Joined */}

                  <td className="px-5 py-4">
                    <span className="text-sm text-gray-500">
                      {formatDate(user.createdAt)}
                    </span>
                  </td>

                  {/* Last Login */}

                  <td className="px-5 py-4">
                    <span className="text-sm text-gray-500">
                      {user.lastLogin ? formatDate(user.lastLogin) : "Never"}
                    </span>
                  </td>

                  {/* Actions */}

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      {/* View */}

                      <button
                        type="button"
                        title="View"
                        onClick={() => onView(user)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-purple-50 hover:text-[#5928C9]"
                      >
                        <Eye size={16} />
                      </button>

                      {/* Super Admin */}

                      {isSuperAdmin && (
                        <>
                          <button
                            type="button"
                            title="Edit"
                            onClick={() => onEdit(user)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            title="Delete"
                            onClick={() => onDelete(user)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={7} className="px-5 py-14 text-center">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-[#5928C9]">
                    <UserRound size={22} />
                  </div>

                  <p className="mt-3 text-sm font-semibold text-gray-800">
                    No users found
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Try changing your search or filters.
                  </p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;

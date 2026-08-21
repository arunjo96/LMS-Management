import { ChevronDown, Filter, Plus, Search } from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

import Swal from "sweetalert2";

import Header from "../components/dashboard/Header";
import Sidebar from "../components/dashboard/Sidebar";

import CreateAdminModal from "../components/CreateAdminModal";
import EditUserModal from "../components/EditUserModal";

import UserTable from "../components/UserTable";
import UserMobileList from "../components/UserMobileList";

import api from "../services/axios";

const UserManagement = () => {

  const currentUser = useSelector((state) => state.auth.user);

  const isSuperAdmin = currentUser?.role?.toLowerCase() === "super_admin";

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [editingUser, setEditingUser] = useState(null);

  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [role, setRole] = useState("");

  const [status, setStatus] = useState("");

  const [selectedUsers, setSelectedUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await api.get("/users", {
        params: {
          search,
          role,
          status,
          page: 1,
          limit: 100,
        },
      });

      setUsers(response.data.users || []);

      // Remove selected users which are no longer available
      setSelectedUsers((prevSelected) =>
        prevSelected.filter((id) =>
          (response.data.users || []).some((user) => user._id === id),
        ),
      );
    } catch (error) {
      console.error("Fetch users error:", error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: error.response?.data?.message || "Unable to load users.",
        confirmButtonColor: "#5928C9",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ========================================================
  // FILTER USERS
  // ========================================================

  const filteredUsers = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return users.filter((user) => {
      const matchesSearch =
        !searchValue ||
        user.name?.toLowerCase().includes(searchValue) ||
        user.email?.toLowerCase().includes(searchValue);

      const matchesRole =
        !role || user.role?.toLowerCase() === role.toLowerCase();

      const matchesStatus =
        !status || user.status?.toLowerCase() === status.toLowerCase();

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, role, status]);

  // ========================================================
  // SELECT ALL
  // ========================================================

  const isAllSelected =
    filteredUsers.length > 0 &&
    filteredUsers.every((user) => selectedUsers.includes(user._id));

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedUsers(filteredUsers.map((user) => user._id));
    } else {
      setSelectedUsers([]);
    }
  };

  // ========================================================
  // SELECT USER
  // ========================================================

  const handleSelectUser = (id) => {
    setSelectedUsers((prev) =>
      prev.includes(id)
        ? prev.filter((userId) => userId !== id)
        : [...prev, id],
    );
  };

  // ========================================================
  // CLEAR FILTERS
  // ========================================================

  const handleClear = () => {
    setSearch("");
    setRole("");
    setStatus("");
  };

  // ========================================================
  // VIEW USER
  // ========================================================

  const handleView = async (user) => {
    try {
      const response = await api.get(`/users/${user._id}`);

      const selectedUser = response.data.user;

      Swal.fire({
        title: selectedUser.name,
        html: `
          <div
            style="
              text-align:left;
              line-height:2;
              font-size:14px;
            "
          >
            <p>
              <strong>Email:</strong>
              ${selectedUser.email}
            </p>

            <p>
              <strong>Role:</strong>
              ${selectedUser.role === "super_admin" ? "Super Admin" : "Admin"}
            </p>

            <p>
              <strong>Status:</strong>
              ${selectedUser.status}
            </p>

            <p>
              <strong>Joined:</strong>
              ${
                selectedUser.createdAt
                  ? new Date(selectedUser.createdAt).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )
                  : "-"
              }
            </p>

            <p>
              <strong>Last Login:</strong>
              ${
                selectedUser.lastLogin
                  ? new Date(selectedUser.lastLogin).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )
                  : "Never"
              }
            </p>
          </div>
        `,
        confirmButtonColor: "#5928C9",
      });
    } catch (error) {
      console.error("View user error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to load user",
        text: error.response?.data?.message || "Something went wrong.",
        confirmButtonColor: "#5928C9",
      });
    }
  };

  // ========================================================
  // OPEN EDIT MODAL
  // ========================================================

  const handleEdit = (user) => {
    if (!isSuperAdmin) return;

    setEditingUser(user);

    setShowEditModal(true);
  };

  // ========================================================
  // CLOSE EDIT MODAL
  // ========================================================

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingUser(null);
  };

  // ========================================================
  // USER UPDATED
  // ========================================================

  const handleUserUpdated = (updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        const updatedId = updatedUser?._id || updatedUser?.id;

        if (user._id === updatedId) {
          return {
            ...user,
            ...updatedUser,
            _id: user._id,
          };
        }

        return user;
      }),
    );

    setEditingUser(null);
  };

  // ========================================================
  // DELETE USER
  // ========================================================

  const handleDelete = async (user) => {
    if (!isSuperAdmin) return;

    const result = await Swal.fire({
      title: "Delete User?",
      html: `
        <div style="font-size:14px;">
          Are you sure you want to delete
          <strong>${user.name}</strong>?
          <br />
          <small style="color:#6b7280;">
            This action cannot be undone.
          </small>
        </div>
      `,
      icon: "warning",

      showCancelButton: true,

      confirmButtonColor: "#dc2626",

      cancelButtonColor: "#6b7280",

      confirmButtonText: "Yes, Delete",

      cancelButtonText: "Cancel",

      reverseButtons: true,

      focusCancel: true,
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(`/users/${user._id}`);

      // Remove from UI
      setUsers((prevUsers) =>
        prevUsers.filter((item) => item._id !== user._id),
      );

      // Remove from selected users
      setSelectedUsers((prev) => prev.filter((id) => id !== user._id));

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: `${user.name} has been deleted successfully.`,
        timer: 1800,
        showConfirmButton: false,
        confirmButtonColor: "#5928C9",
      });
    } catch (error) {
      console.error("Delete user error:", error);

      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: error.response?.data?.message || "Unable to delete user.",
        confirmButtonColor: "#5928C9",
      });
    }
  };

  // ========================================================
  // CREATE ADMIN SUCCESS
  // ========================================================

  const handleAdminCreated = async () => {
    setShowCreateModal(false);

    await fetchUsers();

    Swal.fire({
      icon: "success",
      title: "User Created!",
      text: "Admin user created successfully.",
      timer: 1800,
      showConfirmButton: false,
      confirmButtonColor: "#5928C9",
    });
  };

  // ========================================================
  // RENDER
  // ========================================================

  return (
    <div className="min-h-screen bg-[#F7F5FC]">
      {/* ==================================================
          SIDEBAR
      ================================================== */}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <div className="min-h-screen lg:ml-[250px]">
        {/* HEADER */}

        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* ==================================================
            CONTENT
        ================================================== */}

        <main className="p-4 sm:p-6 lg:p-8">
          {/* =================================================
              PAGE HEADER
          ================================================= */}

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                User Management
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage and monitor users in your LMS.
              </p>
            </div>

            {/* ADD USER */}

            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5928C9] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4820A5]"
              >
                <Plus size={17} />
                Add User
              </button>
            )}
          </div>

          {/* =================================================
              USERS CARD
          ================================================= */}

          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            {/* =================================================
                CARD HEADER
            ================================================= */}

            <div className="border-b border-gray-100 px-5 py-5">
              <div>
                <h2 className="text-base font-bold text-gray-900">All Users</h2>

                <p className="mt-1 text-xs text-gray-400">
                  {filteredUsers.length}{" "}
                  {filteredUsers.length === 1 ? "user" : "users"} found
                </p>
              </div>

              {/* =================================================
                  FILTERS
              ================================================= */}

              <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
                {/* SEARCH */}

                <div className="relative flex-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name or email..."
                    className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#5928C9] focus:bg-white focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                {/* ROLE */}

                <div className="relative">
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="h-10 min-w-[140px] appearance-none rounded-lg border border-gray-200 bg-gray-50 px-3 pr-9 text-sm text-gray-600 outline-none transition focus:border-[#5928C9] focus:bg-white focus:ring-2 focus:ring-purple-100"
                  >
                    <option value="">All Roles</option>

                    <option value="super_admin">Super Admin</option>

                    <option value="admin">Admin</option>
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>

                {/* STATUS */}

                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="h-10 min-w-[140px] appearance-none rounded-lg border border-gray-200 bg-gray-50 px-3 pr-9 text-sm text-gray-600 outline-none transition focus:border-[#5928C9] focus:bg-white focus:ring-2 focus:ring-purple-100"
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

                {/* FILTER BUTTON */}

                <button
                  type="button"
                  onClick={fetchUsers}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#5928C9] px-4 text-sm font-semibold text-white transition hover:bg-[#4820A5]"
                >
                  <Filter size={15} />
                  Filter
                </button>

                {/* CLEAR */}

                {(search || role || status) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="h-10 rounded-lg border border-gray-200 px-4 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* =================================================
                LOADING
            ================================================= */}

            {loading ? (
              <div className="flex min-h-[300px] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-purple-200 border-t-[#5928C9]" />

                  <p className="text-sm text-gray-500">Loading users...</p>
                </div>
              </div>
            ) : (
              <>
                {/* =================================================
                    DESKTOP TABLE
                ================================================= */}

                <UserTable
                  users={filteredUsers}
                  selectedUsers={selectedUsers}
                  isSuperAdmin={isSuperAdmin}
                  onSelectAll={handleSelectAll}
                  onSelectUser={handleSelectUser}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />

                {/* =================================================
                    MOBILE LIST
                ================================================= */}

                <UserMobileList
                  users={filteredUsers}
                  selectedUsers={selectedUsers}
                  isSuperAdmin={isSuperAdmin}
                  onSelectUser={handleSelectUser}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </>
            )}
          </section>
        </main>
      </div>

      {/* ================================== CREATE ADMIN ================================== */}

      {isSuperAdmin && (
        <CreateAdminModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onSuccess={handleAdminCreated}
        />
      )}

      {/* ====================EDIT USER MODAL =============================== */}

      {isSuperAdmin && (
        <EditUserModal
          isOpen={showEditModal}
          user={editingUser}
          onClose={handleCloseEditModal}
          onUpdated={handleUserUpdated}
        />
      )}
    </div>
  );
};

export default UserManagement;

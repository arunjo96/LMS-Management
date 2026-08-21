import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import Modal from "react-modal";
import Swal from "sweetalert2";
import api from "../services/axios";

const EditUserModal = ({ isOpen, user, onClose, onUpdated }) => {
  const [form, setForm] = useState({
    name: "",
    role: "admin",
    status: "active",
  });

  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        role: user.role || "admin",
        status: user.status || "active",
      });
    }
  }, [user]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================================
  // UPDATE USER
  // ==========================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user) return;

    if (!form.name.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Name Required",
        text: "Please enter user name.",
        confirmButtonColor: "#5928C9",
      });

      return;
    }

    try {
      setUpdating(true);

      const response = await api.put(`/users/${user._id}`, {
        name: form.name.trim(),
        role: form.role,
        status: form.status,
      });

      // Send updated user back to parent
      onUpdated(response.data.user);

      onClose();

      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "User updated successfully.",
        timer: 1800,
        showConfirmButton: false,
        confirmButtonColor: "#5928C9",
      });
    } catch (error) {
      console.error("Update user error:", error);

      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: error.response?.data?.message || "Unable to update user.",
        confirmButtonColor: "#5928C9",
      });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={() => !updating && onClose()}
      shouldCloseOnOverlayClick={!updating}
      shouldCloseOnEsc={!updating}
      overlayClassName="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl outline-none"
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Edit User</h2>

        <p className="mt-1 text-sm text-gray-500">
          Update user information and permissions.
        </p>
      </div>

      {/* =====================================================
          FORM
      ===================================================== */}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-700">
            Name
          </label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={updating}
            placeholder="Enter name"
            className="h-11 w-full rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 outline-none transition focus:border-[#5928C9] focus:bg-white focus:ring-2 focus:ring-purple-100 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        {/* Email */}

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-700">
            Email
          </label>

          <input
            type="email"
            value={user?.email || ""}
            disabled
            className="h-11 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-3 text-sm text-gray-500"
          />
        </div>

        {/* Role */}

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-700">
            Role
          </label>

          <div className="relative">
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              disabled={updating}
              className="h-11 w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 px-3 pr-9 text-sm text-gray-700 outline-none transition focus:border-[#5928C9] focus:bg-white focus:ring-2 focus:ring-purple-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="admin">Admin</option>

              <option value="super_admin">Super Admin</option>
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>

        {/* Status */}

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-700">
            Status
          </label>

          <div className="relative">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              disabled={updating}
              className="h-11 w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 px-3 pr-9 text-sm text-gray-700 outline-none transition focus:border-[#5928C9] focus:bg-white focus:ring-2 focus:ring-purple-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="active">Active</option>

              <option value="inactive">Inactive</option>
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={updating}
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={updating}
            className="inline-flex min-w-[120px] items-center justify-center rounded-lg bg-[#5928C9] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4820A5] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {updating ? (
              <>
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Updating...
              </>
            ) : (
              "Update User"
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditUserModal;

// import { useState } from "react";
// import { Eye, EyeOff, LockKeyhole, Mail, User, X } from "lucide-react";
// import api from "../services/axios";

// const CreateAdminModal = ({ isOpen, onClose, onSuccess }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   if (!isOpen) return null;

//   // ==========================================================
//   // CHANGE
//   // ==========================================================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setError("");
//     setSuccess("");
//   };

//   // ==========================================================
//   // CLOSE
//   // ==========================================================

//   const handleClose = () => {
//     if (loading) return;

//     setFormData({
//       name: "",
//       email: "",
//       password: "",
//       confirmPassword: "",
//     });

//     setShowPassword(false);
//     setShowConfirmPassword(false);
//     setError("");
//     setSuccess("");

//     onClose();
//   };

//   // ==========================================================
//   // SUBMIT
//   // ==========================================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     const name = formData.name.trim();
//     const email = formData.email.trim();

//     // Validation
//     if (!name || !email || !formData.password || !formData.confirmPassword) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     if (name.length < 2) {
//       setError("Name must contain at least 2 characters.");
//       return;
//     }

//     if (formData.password.length < 6) {
//       setError("Password must contain at least 6 characters.");
//       return;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await api.post("/auth/register", {
//         name,
//         email,
//         password: formData.password,
//         role: "admin",
//         status: "active",
//       });

//       setSuccess("Admin created successfully.");

//       if (onSuccess) {
//         onSuccess(response.data);
//       }

//       setTimeout(() => {
//         handleClose();
//       }, 800);
//     } catch (error) {
//       console.error("Create admin error:", error);

//       const message = error.response?.data?.message;

//       if (Array.isArray(message)) {
//         setError(message[0]?.msg || "Please check the entered details.");
//       } else {
//         setError(message || "Unable to create admin. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ==========================================================
//   // RENDER
//   // ==========================================================

//   return (
//     <div
//       className="
//         fixed inset-0 z-[100]
//         flex items-center justify-center
//         bg-black/50
//         px-3 py-4
//         sm:px-5 sm:py-6
//         backdrop-blur-[2px]
//       "
//       onMouseDown={(e) => {
//         if (e.target === e.currentTarget && !loading) {
//           handleClose();
//         }
//       }}
//     >
//       {/* ======================================================
//           MODAL
//       ====================================================== */}

//       <div
//         className="
//           flex
//           w-full
//           max-w-[480px]
//           max-h-[calc(100vh-32px)]
//           sm:max-h-[calc(100vh-48px)]
//           flex-col
//           overflow-hidden
//           rounded-xl
//           sm:rounded-2xl
//           bg-white
//           shadow-2xl
//         "
//         onMouseDown={(e) => e.stopPropagation()}
//       >
//         {/* ====================================================
//             HEADER
//         ==================================================== */}

//         <div
//           className="
//             flex
//             shrink-0
//             items-center
//             justify-between
//             border-b border-gray-100
//             px-4 py-4
//             sm:px-6 sm:py-5
//           "
//         >
//           <div className="min-w-0 pr-3">
//             <h2 className="truncate text-base font-bold text-gray-900 sm:text-lg">
//               Create Admin
//             </h2>

//             <p className="mt-0.5 text-[11px] text-gray-400 sm:mt-1 sm:text-xs">
//               Add a new admin to your LMS.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleClose}
//             disabled={loading}
//             className="
//               flex
//               h-8 w-8
//               shrink-0
//               items-center
//               justify-center
//               rounded-lg
//               text-gray-400
//               transition
//               hover:bg-gray-100
//               hover:text-gray-700
//               disabled:cursor-not-allowed
//               disabled:opacity-50
//               sm:h-9 sm:w-9
//             "
//             aria-label="Close"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* ====================================================
//             SCROLLABLE FORM AREA
//         ==================================================== */}

//         <div className="min-h-0 flex-1 overflow-y-auto">
//           <form
//             onSubmit={handleSubmit}
//             className="
//               space-y-4
//               px-4 py-5
//               sm:space-y-5
//               sm:px-6 sm:py-6
//             "
//           >
//             {/* =================================================
//                 ERROR
//             ================================================= */}

//             {error && (
//               <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 sm:rounded-xl sm:px-4 sm:py-3">
//                 <p className="text-xs leading-5 text-red-600 sm:text-sm">
//                   {error}
//                 </p>
//               </div>
//             )}

//             {/* =================================================
//                 SUCCESS
//             ================================================= */}

//             {success && (
//               <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 sm:rounded-xl sm:px-4 sm:py-3">
//                 <p className="text-xs leading-5 text-green-600 sm:text-sm">
//                   {success}
//                 </p>
//               </div>
//             )}

//             {/* =================================================
//                 NAME
//             ================================================= */}

//             <div>
//               <label
//                 htmlFor="admin-name"
//                 className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
//               >
//                 Full Name
//               </label>

//               <div className="relative">
//                 <User
//                   size={17}
//                   className="
//                     pointer-events-none
//                     absolute left-3
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     sm:left-3.5
//                   "
//                 />

//                 <input
//                   id="admin-name"
//                   name="name"
//                   type="text"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Enter admin name"
//                   autoComplete="name"
//                   disabled={loading}
//                   className="
//                     h-10
//                     w-full
//                     rounded-lg
//                     border border-gray-200
//                     bg-gray-50
//                     pl-10 pr-3
//                     text-xs text-gray-800
//                     outline-none
//                     transition
//                     placeholder:text-gray-400
//                     hover:border-gray-300
//                     focus:border-[#5928C9]
//                     focus:bg-white
//                     focus:ring-2
//                     focus:ring-purple-100
//                     disabled:cursor-not-allowed
//                     disabled:opacity-60
//                     sm:h-11
//                     sm:rounded-xl
//                     sm:pl-11
//                     sm:pr-4
//                     sm:text-sm
//                   "
//                 />
//               </div>
//             </div>

//             {/* =================================================
//                 EMAIL
//             ================================================= */}

//             <div>
//               <label
//                 htmlFor="admin-email"
//                 className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
//               >
//                 Email Address
//               </label>

//               <div className="relative">
//                 <Mail
//                   size={17}
//                   className="
//                     pointer-events-none
//                     absolute left-3
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     sm:left-3.5
//                   "
//                 />

//                 <input
//                   id="admin-email"
//                   name="email"
//                   type="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter admin email"
//                   autoComplete="email"
//                   disabled={loading}
//                   className="
//                     h-10
//                     w-full
//                     rounded-lg
//                     border border-gray-200
//                     bg-gray-50
//                     pl-10 pr-3
//                     text-xs text-gray-800
//                     outline-none
//                     transition
//                     placeholder:text-gray-400
//                     hover:border-gray-300
//                     focus:border-[#5928C9]
//                     focus:bg-white
//                     focus:ring-2
//                     focus:ring-purple-100
//                     disabled:cursor-not-allowed
//                     disabled:opacity-60
//                     sm:h-11
//                     sm:rounded-xl
//                     sm:pl-11
//                     sm:pr-4
//                     sm:text-sm
//                   "
//                 />
//               </div>
//             </div>

//             {/* =================================================
//                 PASSWORD
//             ================================================= */}

//             <div>
//               <label
//                 htmlFor="admin-password"
//                 className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
//               >
//                 Password
//               </label>

//               <div className="relative">
//                 <LockKeyhole
//                   size={17}
//                   className="
//                     pointer-events-none
//                     absolute left-3
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     sm:left-3.5
//                   "
//                 />

//                 <input
//                   id="admin-password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   value={formData.password}
//                   onChange={handleChange}
//                   placeholder="Enter password"
//                   autoComplete="new-password"
//                   disabled={loading}
//                   className="
//                     h-10
//                     w-full
//                     rounded-lg
//                     border border-gray-200
//                     bg-gray-50
//                     pl-10 pr-10
//                     text-xs text-gray-800
//                     outline-none
//                     transition
//                     placeholder:text-gray-400
//                     hover:border-gray-300
//                     focus:border-[#5928C9]
//                     focus:bg-white
//                     focus:ring-2
//                     focus:ring-purple-100
//                     disabled:cursor-not-allowed
//                     disabled:opacity-60
//                     sm:h-11
//                     sm:rounded-xl
//                     sm:pl-11
//                     sm:pr-11
//                     sm:text-sm
//                   "
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword((prev) => !prev)}
//                   disabled={loading}
//                   className="
//                     absolute right-2.5
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     transition
//                     hover:text-[#5928C9]
//                     sm:right-3
//                   "
//                   aria-label={showPassword ? "Hide password" : "Show password"}
//                 >
//                   {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//                 </button>
//               </div>

//               <p className="mt-1 text-[10px] text-gray-400 sm:mt-1.5 sm:text-[11px]">
//                 Password must be at least 6 characters.
//               </p>
//             </div>

//             {/* =================================================
//                 CONFIRM PASSWORD
//             ================================================= */}

//             <div>
//               <label
//                 htmlFor="admin-confirm-password"
//                 className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
//               >
//                 Confirm Password
//               </label>

//               <div className="relative">
//                 <LockKeyhole
//                   size={17}
//                   className="
//                     pointer-events-none
//                     absolute left-3
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     sm:left-3.5
//                   "
//                 />

//                 <input
//                   id="admin-confirm-password"
//                   name="confirmPassword"
//                   type={showConfirmPassword ? "text" : "password"}
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   placeholder="Confirm password"
//                   autoComplete="new-password"
//                   disabled={loading}
//                   className="
//                     h-10
//                     w-full
//                     rounded-lg
//                     border border-gray-200
//                     bg-gray-50
//                     pl-10 pr-10
//                     text-xs text-gray-800
//                     outline-none
//                     transition
//                     placeholder:text-gray-400
//                     hover:border-gray-300
//                     focus:border-[#5928C9]
//                     focus:bg-white
//                     focus:ring-2
//                     focus:ring-purple-100
//                     disabled:cursor-not-allowed
//                     disabled:opacity-60
//                     sm:h-11
//                     sm:rounded-xl
//                     sm:pl-11
//                     sm:pr-11
//                     sm:text-sm
//                   "
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowConfirmPassword((prev) => !prev)}
//                   disabled={loading}
//                   className="
//                     absolute right-2.5
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     transition
//                     hover:text-[#5928C9]
//                     sm:right-3
//                   "
//                   aria-label={
//                     showConfirmPassword
//                       ? "Hide confirm password"
//                       : "Show confirm password"
//                   }
//                 >
//                   {showConfirmPassword ? (
//                     <EyeOff size={17} />
//                   ) : (
//                     <Eye size={17} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* =================================================
//                 ROLE
//             ================================================= */}

//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm">
//                 Role
//               </label>

//               <div className="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-purple-100 bg-purple-50 px-3 py-2 sm:min-h-11 sm:rounded-xl sm:px-4">
//                 <span className="text-xs font-semibold text-[#5928C9] sm:text-sm">
//                   Admin
//                 </span>

//                 <span className="shrink-0 rounded-full bg-purple-100 px-2 py-0.5 text-[9px] font-semibold text-purple-700 sm:px-2.5 sm:py-1 sm:text-[10px]">
//                   Admin
//                 </span>
//               </div>

//               <p className="mt-1 text-[10px] leading-4 text-gray-400 sm:mt-1.5 sm:text-[11px]">
//                 Admin accounts can be created only by Super Admin.
//               </p>
//             </div>

//             {/* =================================================
//                 ACTIONS
//             ================================================= */}

//             <div
//               className="
//                 flex
//                 flex-col-reverse
//                 gap-2.5
//                 border-t border-gray-100
//                 pt-4
//                 sm:flex-row
//                 sm:items-center
//                 sm:justify-end
//                 sm:gap-3
//                 sm:pt-5
//               "
//             >
//               <button
//                 type="button"
//                 onClick={handleClose}
//                 disabled={loading}
//                 className="
//                   h-10
//                   w-full
//                   rounded-lg
//                   border border-gray-200
//                   px-5
//                   text-xs
//                   font-semibold
//                   text-gray-600
//                   transition
//                   hover:bg-gray-50
//                   disabled:cursor-not-allowed
//                   disabled:opacity-50
//                   sm:w-auto
//                   sm:text-sm
//                 "
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="
//                   h-10
//                   w-full
//                   rounded-lg
//                   bg-[#5928C9]
//                   px-5
//                   text-xs
//                   font-semibold
//                   text-white
//                   shadow-sm
//                   transition
//                   hover:bg-[#4820A5]
//                   disabled:cursor-not-allowed
//                   disabled:opacity-60
//                   sm:w-auto
//                   sm:text-sm
//                 "
//               >
//                 {loading ? "Creating..." : "Create Admin"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateAdminModal;

import { useState } from "react";
import {
  ChevronDown,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  X,
} from "lucide-react";

import api from "../services/axios";

const CreateAdminModal = ({ isOpen, onClose, onSuccess }) => {
  // ==========================================================
  // FORM STATE
  // ==========================================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!isOpen) return null;

  // ==========================================================
  // HANDLE CHANGE
  // ==========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // ==========================================================
  // HANDLE CLOSE
  // ==========================================================

  const handleClose = () => {
    if (loading) return;

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
    });

    setShowPassword(false);
    setShowConfirmPassword(false);
    setError("");
    setSuccess("");

    onClose();
  };

  // ==========================================================
  // HANDLE SUBMIT
  // ==========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const name = formData.name.trim();
    const email = formData.email.trim();

    // ========================================================
    // VALIDATION
    // ========================================================

    if (
      !name ||
      !email ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.role
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (name.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // ========================================================
    // CREATE USER
    // ========================================================

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        name,
        email,
        password: formData.password,
        role: formData.role,
        status: "active",
      });

      console.log("User created:", response.data);

      setSuccess(
        formData.role === "super_admin"
          ? "Super Admin created successfully."
          : "Admin created successfully.",
      );

      // Refresh User Management
      if (onSuccess) {
        onSuccess(response.data);
      }

      // Close after short delay
      setTimeout(() => {
        handleClose();
      }, 800);
    } catch (error) {
      console.error("Create user error:", error);

      const message = error.response?.data?.message;

      if (Array.isArray(message)) {
        setError(message[0]?.msg || "Please check the entered details.");
      } else {
        setError(message || "Unable to create user. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-black/50
        px-3 py-4
        sm:px-5 sm:py-6
        backdrop-blur-[2px]
      "
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) {
          handleClose();
        }
      }}
    >
      {/* ======================================================
          MODAL
      ====================================================== */}

      <div
        className="
          flex
          w-full
          max-w-[480px]
          max-h-[calc(100vh-32px)]
          sm:max-h-[calc(100vh-48px)]
          flex-col
          overflow-hidden
          rounded-xl
          bg-white
          shadow-2xl
          sm:rounded-2xl
        "
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* ====================================================
            HEADER
        ==================================================== */}

        <div
          className="
            flex
            shrink-0
            items-center
            justify-between
            border-b border-gray-100
            px-4 py-4
            sm:px-6 sm:py-5
          "
        >
          <div className="min-w-0 pr-3">
            <h2 className="truncate text-base font-bold text-gray-900 sm:text-lg">
              Create User
            </h2>

            <p className="mt-0.5 text-[11px] text-gray-400 sm:mt-1 sm:text-xs">
              Add a new admin user to your LMS.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="
              flex
              h-8 w-8
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-gray-400
              transition
              hover:bg-gray-100
              hover:text-gray-700
              disabled:cursor-not-allowed
              disabled:opacity-50
              sm:h-9 sm:w-9
            "
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* ====================================================
            SCROLLABLE CONTENT
        ==================================================== */}

        <div className="min-h-0 flex-1 overflow-y-auto">
          <form
            onSubmit={handleSubmit}
            className="
              space-y-4
              px-4 py-5
              sm:space-y-5
              sm:px-6 sm:py-6
            "
          >
            {/* =================================================
                ERROR
            ================================================= */}

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 sm:rounded-xl sm:px-4 sm:py-3">
                <p className="text-xs leading-5 text-red-600 sm:text-sm">
                  {error}
                </p>
              </div>
            )}

            {/* =================================================
                SUCCESS
            ================================================= */}

            {success && (
              <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 sm:rounded-xl sm:px-4 sm:py-3">
                <p className="text-xs leading-5 text-green-600 sm:text-sm">
                  {success}
                </p>
              </div>
            )}

            {/* =================================================
                NAME
            ================================================= */}

            <div>
              <label
                htmlFor="admin-name"
                className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
              >
                Full Name
              </label>

              <div className="relative">
                <User
                  size={17}
                  className="
                    pointer-events-none
                    absolute left-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    sm:left-3.5
                  "
                />

                <input
                  id="admin-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter user name"
                  autoComplete="name"
                  disabled={loading}
                  className="
                    h-10
                    w-full
                    rounded-lg
                    border border-gray-200
                    bg-gray-50
                    pl-10 pr-3
                    text-xs
                    text-gray-800
                    outline-none
                    transition
                    placeholder:text-gray-400
                    hover:border-gray-300
                    focus:border-[#5928C9]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-purple-100
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    sm:h-11
                    sm:rounded-xl
                    sm:pl-11
                    sm:pr-4
                    sm:text-sm
                  "
                />
              </div>
            </div>

            {/* =================================================
                EMAIL
            ================================================= */}

            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="
                    pointer-events-none
                    absolute left-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    sm:left-3.5
                  "
                />

                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter user email"
                  autoComplete="email"
                  disabled={loading}
                  className="
                    h-10
                    w-full
                    rounded-lg
                    border border-gray-200
                    bg-gray-50
                    pl-10 pr-3
                    text-xs
                    text-gray-800
                    outline-none
                    transition
                    placeholder:text-gray-400
                    hover:border-gray-300
                    focus:border-[#5928C9]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-purple-100
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    sm:h-11
                    sm:rounded-xl
                    sm:pl-11
                    sm:pr-4
                    sm:text-sm
                  "
                />
              </div>
            </div>

            {/* =================================================
                ROLE
            ================================================= */}

            <div>
              <label
                htmlFor="admin-role"
                className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
              >
                Role
              </label>

              <div className="relative">
                <select
                  id="admin-role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={loading}
                  className="
                    h-10
                    w-full
                    appearance-none
                    rounded-lg
                    border border-gray-200
                    bg-gray-50
                    px-3 pr-10
                    text-xs
                    text-gray-700
                    outline-none
                    transition
                    hover:border-gray-300
                    focus:border-[#5928C9]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-purple-100
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    sm:h-11
                    sm:rounded-xl
                    sm:px-4
                    sm:pr-10
                    sm:text-sm
                  "
                >
                  <option value="">Select Role</option>

                  <option value="admin">Admin</option>

                  <option value="super_admin">Super Admin</option>
                </select>

                <ChevronDown
                  size={17}
                  className="
                    pointer-events-none
                    absolute right-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />
              </div>

              <p className="mt-1 text-[10px] leading-4 text-gray-400 sm:mt-1.5 sm:text-[11px]">
                Select the appropriate role for this user.
              </p>
            </div>

            {/* =================================================
                PASSWORD
            ================================================= */}

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="
                    pointer-events-none
                    absolute left-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    sm:left-3.5
                  "
                />

                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  autoComplete="new-password"
                  disabled={loading}
                  className="
                    h-10
                    w-full
                    rounded-lg
                    border border-gray-200
                    bg-gray-50
                    pl-10 pr-10
                    text-xs
                    text-gray-800
                    outline-none
                    transition
                    placeholder:text-gray-400
                    hover:border-gray-300
                    focus:border-[#5928C9]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-purple-100
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    sm:h-11
                    sm:rounded-xl
                    sm:pl-11
                    sm:pr-11
                    sm:text-sm
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={loading}
                  className="
                    absolute right-2.5
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    transition
                    hover:text-[#5928C9]
                    sm:right-3
                  "
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <p className="mt-1 text-[10px] text-gray-400 sm:mt-1.5 sm:text-[11px]">
                Password must be at least 6 characters.
              </p>
            </div>

            {/* =================================================
                CONFIRM PASSWORD
            ================================================= */}

            <div>
              <label
                htmlFor="admin-confirm-password"
                className="mb-1.5 block text-xs font-semibold text-gray-700 sm:mb-2 sm:text-sm"
              >
                Confirm Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="
                    pointer-events-none
                    absolute left-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    sm:left-3.5
                  "
                />

                <input
                  id="admin-confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  disabled={loading}
                  className="
                    h-10
                    w-full
                    rounded-lg
                    border border-gray-200
                    bg-gray-50
                    pl-10 pr-10
                    text-xs
                    text-gray-800
                    outline-none
                    transition
                    placeholder:text-gray-400
                    hover:border-gray-300
                    focus:border-[#5928C9]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-purple-100
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    sm:h-11
                    sm:rounded-xl
                    sm:pl-11
                    sm:pr-11
                    sm:text-sm
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  disabled={loading}
                  className="
                    absolute right-2.5
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    transition
                    hover:text-[#5928C9]
                    sm:right-3
                  "
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div
              className="
                flex
                flex-col-reverse
                gap-2.5
                border-t border-gray-100
                pt-4
                sm:flex-row
                sm:items-center
                sm:justify-end
                sm:gap-3
                sm:pt-5
              "
            >
              <button
                type="button"
                onClick={handleClose}
                disabled={loading}
                className="
                  h-10
                  w-full
                  rounded-lg
                  border border-gray-200
                  px-5
                  text-xs
                  font-semibold
                  text-gray-600
                  transition
                  hover:bg-gray-50
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                  sm:w-auto
                  sm:text-sm
                "
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="
                  h-10
                  w-full
                  rounded-lg
                  bg-[#5928C9]
                  px-5
                  text-xs
                  font-semibold
                  text-white
                  shadow-sm
                  transition
                  hover:bg-[#4820A5]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                  sm:w-auto
                  sm:text-sm
                "
              >
                {loading ? "Creating..." : "Create User"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateAdminModal;
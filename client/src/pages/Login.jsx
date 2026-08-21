

import { useState } from "react";
import { useDispatch } from "react-redux";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import api from "../services/axios";
import { setCredentials } from "../redux/slices/authSlices";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [searchParams] = useSearchParams();

  const isWelcomeLogin = searchParams.get("source") === "welcome";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  /* ==========================================================
     Input Change
  ========================================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  /* ==========================================================
     Login Submit
  ========================================================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const email = formData.email.trim();
    const password = formData.password;

    /* =========================
       Validation
    ========================= */

    if (!email || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      console.log("Login successful:", response.data);

      /* ======================================================
         Store New User Credentials
      ====================================================== */

      dispatch(
        setCredentials({
          user: response.data.user,
          accessToken: response.data.accessToken,
        }),
      );

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      console.error("Login error:", error);

      const message = error.response?.data?.message;

      if (Array.isArray(message)) {
        setError(message[0]?.msg || "Please check your login details.");
      } else {
        setError(message || "Unable to login. Please check your credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f5fc] px-4 py-10 sm:px-6">
      <div className="w-full max-w-[440px]">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-18 w-20 items-center justify-center rounded-2xl bg-[#5928c9] text-2xl font-bold text-white shadow-lg shadow-purple-200">
            LMS 
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {isWelcomeLogin
              ? "Sign in to access your LMS account"
              : "Sign in to continue to your account"}
          </p>
        </div>

        {/* ====================================================
            Login Card
        ==================================================== */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
          {/* Welcome Email Message */}

          {isWelcomeLogin && (
            <div className="mb-6 rounded-xl border border-purple-100 bg-purple-50 px-4 py-3">
              <p className="text-sm font-medium text-[#5928C9]">
                Welcome to LMS! Please sign in using your account credentials.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* =================================================
                Error
            ================================================= */}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* =================================================
                Email
            ================================================= */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  disabled={loading}
                  className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5928c9] focus:ring-4 focus:ring-purple-100 disabled:cursor-not-allowed disabled:bg-slate-50"
                />
              </div>
            </div>

            {/* =================================================
                Password
            ================================================= */}

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-[#5928c9] hover:text-[#4820a5] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={loading}
                  className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-[#5928c9] focus:ring-4 focus:ring-purple-100 disabled:cursor-not-allowed disabled:bg-slate-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={loading}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-[#5928c9] disabled:cursor-not-allowed"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* =================================================
                Remember Me
            ================================================= */}

            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 accent-[#5928c9]"
              />

              <span className="text-sm text-slate-500">Remember me</span>
            </label>

            {/* =================================================
                Sign In
            ================================================= */}

            <button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-xl bg-[#5928c9] px-4 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4820a5] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

        </div>


        <p className="mt-7 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} LMS. All rights reserved.
        </p>
      </div>
    </main>
  );
};

export default Login;

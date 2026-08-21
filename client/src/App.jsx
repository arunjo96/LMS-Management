
import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import api from "./services/axios";

import {
  setCredentials,
  logout,
  setAuthLoading,
} from "./redux/slices/authSlices";

const App = () => {
  const dispatch = useDispatch();

  const { isAuthenticated, isLoading } = useSelector((state) => state.auth);

  const isWelcomeLogin =
    new URLSearchParams(window.location.search).get("source") === "welcome";

  useEffect(() => {
    const restoreSession = async () => {

      if (isWelcomeLogin) {
        dispatch(setAuthLoading(false));
        return;
      }

      try {
        const response = await api.post("/auth/refresh-token");

        dispatch(
          setCredentials({
            user: response.data.user,
            accessToken: response.data.accessToken,
          }),
        );
      } catch (error) {
        if (error.response?.status === 401) {
          console.log("No active session");
        } else {
          console.error("Session restore failed:", error);
        }

        dispatch(logout());
      } finally {
        dispatch(setAuthLoading(false));
      }
    };

    restoreSession();
  }, [dispatch, isWelcomeLogin]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-purple-200 border-t-[#5928C9]" />

          <p className="text-sm font-medium text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/login"
        element={
          isWelcomeLogin ? (
            <Login />
          ) : isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/users"
        element={
          isAuthenticated ? (
            <UserManagement />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="*"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        }
      />

      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/reset-password/:token" element={<ResetPassword />} />
    </Routes>
  );
};

export default App;
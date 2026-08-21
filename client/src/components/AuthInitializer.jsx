import { useEffect } from "react";
import { useDispatch } from "react-redux";

import api from "../services/axios";
import {
  setCredentials,
  clearCredentials,
  setAuthLoading,
} from "../redux/slices/authSlices";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await api.get("/auth/check-auth");

        const user = response.data?.user;
        const accessToken = response.data?.accessToken;

        if (user) {
          dispatch(
            setCredentials({
              user,
              accessToken,
            }),
          );
        } else {
          dispatch(clearCredentials());
        }
      } catch (error) {
        console.log("Auth check failed:", error);

        dispatch(clearCredentials());
      } finally {
        dispatch(setAuthLoading(false));
      }
    };

    checkAuthentication();
  }, [dispatch]);

  return children;
};

export default AuthInitializer;

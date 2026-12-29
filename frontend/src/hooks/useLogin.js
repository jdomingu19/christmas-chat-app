// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useLogin.js

// Load the dependencies used by this module.
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useAuthContext } from "../context/AuthContext.jsx";

/**
 * Provide state and handlers for useLogin.
 * @returns {object} The hook result.
 */
const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const login = async (username, password) => {
    const success = handleInputErrors({ username, password });
    if (!success) return;

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      localStorage.setItem("auth-user", JSON.stringify(data));
      setAuthUser(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, login };
};

// Export useLogin for use elsewhere.
export default useLogin;

/**
 * Provide state and handlers for handleInputErrors.
 * @returns {object} The hook result.
 */
const handleInputErrors = ({ username, password }) => {
  if (!username || !password) {
    toast.error("Please, fill all the fields in.");
    return false;
  }

  return true;
};

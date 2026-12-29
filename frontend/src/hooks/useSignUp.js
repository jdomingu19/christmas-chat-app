// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useSignUp.js

// Load the dependencies used by this module.
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuthContext } from "../context/AuthContext.jsx";

/**
 * Provide state and handlers for useSignUp.
 * @returns {object} The hook result.
 */
const useSignUp = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const signUp = async ({
    fullName,
    username,
    password,
    confirmPassword,
    gender,
  }) => {
    const success = handleInputErrors({
      fullName,
      username,
      password,
      confirmPassword,
      gender,
    });
    if (!success) return;

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          username,
          password,
          confirmPassword,
          gender,
        }),
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // Save user in localStorage
      localStorage.setItem("auth-user", JSON.stringify(data));

      // react context hook ?
      setAuthUser(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, signUp };
};

// Export useSignUp for use elsewhere.
export default useSignUp;

/**
 * Provide state and handlers for handleInputErrors.
 * @returns {object} The hook result.
 */
const handleInputErrors = ({
  fullName,
  username,
  password,
  confirmPassword,
  gender,
}) => {
  if (!fullName || !username || !password || !confirmPassword || !gender) {
    toast.error("Please, fill all the fields in.");
    return false;
  }

  if (password !== confirmPassword) {
    toast.error("Passwords don't match.");
    return false;
  }

  if (password.length < 6) {
    toast.error("Passwords must be at least 6 characters long.");
    return false;
  }

  return true;
};

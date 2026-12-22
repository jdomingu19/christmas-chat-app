// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useSignUp.jsx

// ?
import { useState } from "react";
import toast from "react-hot-toast";

/**
 *
 */
const useSignUp = () => {
  const [loading, setLoading] = useState(false);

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

      // Save user in context folder ?
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, signUp };
};

// ?
export default useSignUp;

/**
 *
 * @param {*} param0
 * @returns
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

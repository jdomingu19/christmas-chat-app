// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ AuthContext.jsx

// ?
import { useContext, useState } from "react";
import { createContext } from "react";

/**
 *
 */
export const AuthContext = createContext();

/**
 *
 * @returns
 */
export const useAuthContext = () => {
  return useContext(AuthContext);
};

/**
 *
 * @param {*} param0
 * @returns
 */
export const AuthContextProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(
    JSON.parse(localStorage.getItem("auth-user")) || null,
  );

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
};

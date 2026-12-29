// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ AuthContext.jsx

// Load the dependencies used by this module.
import { useContext, useState } from "react";
import { createContext } from "react";

/**
 * Share authentication state across the application.
 */
export const AuthContext = createContext();

/**
 * Access the authentication context.
 * @returns {object} The current context value.
 */
export const useAuthContext = () => {
  return useContext(AuthContext);
};

/**
 * Provide shared auth context.
 * @param {object} props Component props.
 * @param {React.ReactNode} props.children Child components.
 * @returns {JSX.Element} The context provider.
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

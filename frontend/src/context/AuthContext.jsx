// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ AuthContext.jsx

// ?
import { useState } from "react";
import { createContext } from "react";

/**
 *
 */
export const AuthContext = createContext();

/**
 *
 */
export const AuthContextProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(
    localStorage.getItem("auth-chat-user"),
  );

  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>;
};

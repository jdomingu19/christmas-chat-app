// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ SocketContext.jsx

// Load the dependencies used by this module.
import { createContext, useContext, useEffect, useState } from "react";
import { useAuthContext } from "./AuthContext.jsx";
import io from "socket.io-client";

/**
 * Share socketcontext across the application.
 */
export const SocketContext = createContext();

/**
 * Access the socketcontext context.
 * @returns {object} The current context value.
 */
export const useSocketContext = () => {
  return useContext(SocketContext);
};

/**
 * Provide shared socket context.
 * @param {object} props Component props.
 * @param {React.ReactNode} props.children Child components.
 * @returns {JSX.Element} The context provider.
 */
export const SocketContextProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const { authUser } = useAuthContext();

  useEffect(() => {
    if (authUser) {
      const socket = io("https://christmas-chat-app.onrender.com", {
        query: {
          userID: authUser._id,
        },
      });

      setSocket(socket);

      socket.on("getOnlineUsers", (users) => {
        setOnlineUsers(users);
      });

      return () => socket.close();
    } else {
      if (socket) {
        socket.close();
        setSocket(null);
      }
    }
  }, [authUser]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

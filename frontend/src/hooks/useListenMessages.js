// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useListenMessages.js

// Load the dependencies used by this module.
import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext.jsx";
import useConversation from "../store/useConversation.js";
import notificationSound from "../assets/sounds/notification.mp3";

/**
 * Provide state and handlers for useListenMessages.
 * @returns {object} The hook result.
 */
const useListenMessages = () => {
  const { socket } = useSocketContext();
  const { messages, setMessages } = useConversation();

  useEffect(() => {
    socket?.on("newMessage", (newMessage) => {
      newMessage.shouldShake = true;
      const sound = new Audio(notificationSound);
      sound.play();
      setMessages([...messages, newMessage]);
    });

    return () => socket?.off("newMessage");
  }, [socket, setMessages, messages]);
};

// Export useListenMessages for use elsewhere.
export default useListenMessages;

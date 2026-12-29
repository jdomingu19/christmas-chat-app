// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useSendMessage.js

// Load the dependencies used by this module.
import { useState } from "react";
import { toast } from "react-hot-toast";
import useConversation from "../store/useConversation.js";

/**
 * Provide state and handlers for useSendMessage.
 * @returns {object} The hook result.
 */
const useSendMessage = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessages, selectedConversation } = useConversation();

  const sendMessage = async (message) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/messages/send/${selectedConversation._id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message }),
        },
      );

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setMessages([...messages, data]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading };
};

// Export useSendMessage for use elsewhere.
export default useSendMessage;

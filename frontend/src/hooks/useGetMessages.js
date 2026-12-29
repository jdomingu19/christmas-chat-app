// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useGetMessages.js

// Load the dependencies used by this module.
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import useConversation from "../store/useConversation.js";

/**
 * Provide state and handlers for useGetMessages.
 * @returns {object} The hook result.
 */
const useGetMessages = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessages, selectedConversation } = useConversation();

  useEffect(() => {
    const getMessages = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/messages/${selectedConversation._id}`);
        const data = await res.json();

        if (data.error) throw new Error(data.error);

        setMessages(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (selectedConversation?._id) getMessages();
  }, [selectedConversation?._id, setMessages]);

  return { messages, loading };
};

// Export useGetMessages for use elsewhere.
export default useGetMessages;

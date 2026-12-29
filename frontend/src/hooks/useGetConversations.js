// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useGetConversations.js

// Load the dependencies used by this module.
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

/**
 * Provide state and handlers for useGetConversations.
 * @returns {object} The hook result.
 */
const useGetConversations = () => {
  const [loading, setLoading] = useState(false);
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    const getConversations = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/users");
        const data = await res.json();

        if (data.error) {
          throw new Error(data.error);
        }

        setConversations(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    getConversations();
  }, []);

  return { loading, conversations };
};

// Export useGetConversations for use elsewhere.
export default useGetConversations;

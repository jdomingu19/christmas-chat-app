// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useGetConversations.js

// ?
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useAuthContext } from "../context/AuthContext.jsx";

/**
 *
 */
const useGetConversations = () => {
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState([]);
  const { setAuthUser } = useAuthContext();

  useEffect(() => {
    const getConversations = async () => {
      setConversation(true);
      try {
        const res = await fetch("/api/users");
        const data = await res.json();

        if (data.error) {
          throw new Error(data.error);
        }

        setConversation(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };
  }, []);
};

// ?
export default useGetConversations;

/**
 *
 * @param {*} param0
 * @returns
 */
const handleInputErrors = ({ username, password }) => {
  if (!username || !password) {
    toast.error("Please, fill all the fields in.");
    return false;
  }

  return true;
};

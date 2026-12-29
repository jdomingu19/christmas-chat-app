// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ SearchInput.jsx

// Load the dependencies used by this module.
import { useState } from "react";
import { MdPersonSearch } from "react-icons/md";
import useConversation from "../../store/useConversation.js";
import useGetConversations from "../../hooks/useGetConversations.js";
import toast from "react-hot-toast";

/**
 * Render the SearchInput component.
 * @param {object} props Component props.
 * @returns {JSX.Element} The rendered component.
 */
const SearchInput = () => {
  const [search, setSearch] = useState("");
  const { setSelectedConversation } = useConversation();
  const { conversations } = useGetConversations();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    if (search.length < 3) {
      return toast.error("Search term must be at least 3 characters long.");
    }

    const conversation = conversations.find((c) =>
      c.fullName.toLowerCase().includes(search.toLocaleLowerCase()),
    );

    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
    } else toast.error(`No user found with name '${search}'.`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        placeholder="Search..."
        className="input input-bordered rounded-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button type="submit" className="btn btn-circle bg-sky-500 text-white">
        <MdPersonSearch className="size-6 outline-none" />
      </button>
    </form>
  );
};

// Export SearchInput for use elsewhere.
export default SearchInput;

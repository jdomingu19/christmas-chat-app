// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ Conversation.jsx

// Load the dependencies used by this module.
import useConversation from "../../store/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";

/**
 * Render the Conversation component.
 * @param {object} props Component props.
 * @returns {JSX.Element} The rendered component.
 */
const Conversation = ({ conversation, lastIndex, emoji }) => {
  const { selectedConversation, setSelectedConversation } = useConversation();

  const isSelected = selectedConversation?._id === conversation._id;
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(conversation._id);

  return (
    <>
      {/* Render the clickable conversation row. */}
      <div
        className={`flex gap-2 items-center hover:bg-sky-500 rounded p-2 py-1 cursor-pointer
          ${isSelected ? "bg-sky-500" : ""}`}
        onClick={() => setSelectedConversation(conversation)}
      >
        {/* Render the user's avatar and online status. */}
        <div className={`avatar ${isOnline ? "online" : ""}`}>
          <div className="w-12 rounded-full">
            <img
              src={conversation.profilePic}
              alt={conversation.fullName + "'s avatar"}
            />
          </div>
        </div>

        {/* Render the conversation name and emoji. */}
        <div className="flex flex-col flex-1">
          <div className="flex gap-3 justify-between">
            <p className="font-bold text-gray-200">{conversation.fullName}</p>
            <span className="text-xl">{emoji}</span>
          </div>
        </div>
      </div>

      {/* Separate this conversation from the next one. */}
      {!lastIndex && <div className="divider my-0 py-0 h-1" />}
    </>
  );
};

// Export Conversation for use elsewhere.
export default Conversation;

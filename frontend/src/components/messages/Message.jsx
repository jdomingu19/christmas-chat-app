// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ Message.jsx

// Load the dependencies used by this module.
import { useAuthContext } from "../../context/AuthContext.jsx";
import useConversation from "../../store/useConversation.js";
import { extractTime } from "../../utils/extractTime.js";

/**
 * Render the Message component.
 * @param {object} props Component props.
 * @returns {JSX.Element} The rendered component.
 */
const Message = ({ message }) => {
  const { authUser } = useAuthContext();
  const { selectedConversation } = useConversation();
  const isSentByCurrentUser = message.senderID === authUser._id;
  const formattedTime = extractTime(message.createdAt);
  const chatClassName = isSentByCurrentUser ? "chat-end" : "chat-start";
  const profilePic = isSentByCurrentUser
    ? authUser.profilePic
    : selectedConversation?.profilePic;
  const bubleBgColor = isSentByCurrentUser ? "bg-blue-500" : "";
  const shakeClass = message.shouldShake ? "shake" : "";

  return (
    <div className={`chat ${chatClassName}`}>
      {/* Render the sender's avatar. */}
      <div className="chat-image avatar">
        <div className="w-10 rounded-full">
          <img
            src={`${profilePic}`}
            alt={`${selectedConversation.fullName}'s avatar`}
          />
        </div>
      </div>

      {/* Render the message bubble. */}
      <div
        className={`chat-bubble text-white ${bubleBgColor} ${shakeClass} pb-2`}
      >
        {message.message}
      </div>
      <div className="chat-footer opacity-50 text-xs flex gap-1 items-center">
        {formattedTime}
      </div>
    </div>
  );
};

// Export Message for use elsewhere.
export default Message;

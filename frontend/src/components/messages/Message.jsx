// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ Message.jsx

// ?
const Message = () => {
  return (
    <div className="chat chat-end">
      {/* ? */}
      <div className="chat-image avatar">
        <div className="w-10 rounded-full">
          <img
            src="https://avatar.shifaul.dev/random"
            alt="chat_bubble_component"
          />
        </div>
      </div>

      {/* ? */}
      <div className="chat-bubble text-white bg-blue-500">
        How's today being?
      </div>
      <div className="chat-footer opacity-50 text-xs flex gap-1 items-center">
        12:42
      </div>
    </div>
  );
};

// ?
export default Message;

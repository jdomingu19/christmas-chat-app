// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ conversation.modele.js

// Load the dependencies used by this module.
import mongoose from "mongoose";

// Define the conversation schema.
const conversationSchema = new mongoose.Schema(
  {
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    messages: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message",
        default: [],
      },
    ],
  },
  { timestamps: true }, // createdAt, updatedAt
);

// Define Conversation.
const Conversation = mongoose.model("Conversation", conversationSchema);

// Export Conversation for use elsewhere.
export default Conversation;

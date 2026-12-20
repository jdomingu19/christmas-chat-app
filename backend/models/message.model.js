// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ message.modele.js

// ?
import mongoose from "mongoose";

// ?
const messageSchema = new mongoose.Schema(
  {
    senderID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }, // createdAt, updatedAt
);

// ?
const Message = mongoose.model("Message", messageSchema);

// ?
export default Message;

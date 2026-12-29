// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ message.controller.js

// Load the dependencies used by this module.
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import { getReceiverSocketID, io } from "../socket/socket.js";

/**
 * Handle sendMessage requests.
 * @param {import('express').Request} req The incoming request.
 * @param {import('express').Response} res The outgoing response.
 * @returns {Promise<void>} A promise that resolves after responding.
 */
export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const { id: receiverID } = req.params;
    const senderID = req.user._id;

    let conversation = await Conversation.findOne({
      participants: { $all: [senderID, receiverID] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderID, receiverID],
      });
    }

    const newMessage = new Message({
      senderID,
      receiverID,
      message,
    });

    if (newMessage) {
      conversation.messages.push(newMessage._id);
    }

    // These sentences don't run in parallel
    // await conversation.save();
    // await newMessage.save();

    // Use Promise.all() to run in parallel
    await Promise.all([conversation.save(), newMessage.save()]);

    // Define receiverSocketID.
    const receiverSocketID = getReceiverSocketID(receiverID);
    if (receiverSocketID) {
      io.to(receiverSocketID).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error in sendMessage controller:", error.message);
    res.status(500).json({ error: "Internal Server Error." });
  }
};

/**
 * Handle getMessages requests.
 * @param {import('express').Request} req The incoming request.
 * @param {import('express').Response} res The outgoing response.
 * @returns {Promise<void>} A promise that resolves after responding.
 */
export const getMessages = async (req, res) => {
  try {
    const { id: userToChatID } = req.params;
    const senderID = req.user._id;

    const conversation = await Conversation.findOne({
      participants: { $all: [senderID, userToChatID] },
    }).populate("messages"); // Actual messages, not reference

    if (!conversation) {
      return res.status(200).json([]);
    }

    const messages = conversation.messages;

    res.status(200).json(messages);
  } catch (error) {
    console.error("Error in getMessages controller:", error.message);
    res.status(500).json({ error: "Internal Server Error." });
  }
};

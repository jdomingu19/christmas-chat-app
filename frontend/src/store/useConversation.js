// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useConversation.js

// Load the dependencies used by this module.
import { create } from "zustand";

// Define useConversation.
const useConversation = create((set) => ({
  selectedConversation: null,
  setSelectedConversation: (selectedConversation) =>
    set({ selectedConversation }),

  messages: [],
  setMessages: (messages) => set({ messages }),
}));

// Export useConversation for use elsewhere.
export default useConversation;

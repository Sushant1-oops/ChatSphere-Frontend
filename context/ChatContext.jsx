import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [unseenMessages, setUnseenMessages] = useState({});
  const { socket, axios } = useContext(AuthContext);

  // ✅ get all users
  const getUsers = async () => {
    try {
      const { data } = await axios.get("/api/messages/users");
      if (data.success) {
        setUsers(data.users);
        setUnseenMessages(data.unseenMessages || {});
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error(error.message);
    }
  };

  // ✅ get messages
  const getMessages = async (userId) => {
    try {
      const { data } = await axios.get(`/api/messages/${userId}`);
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ send message
  const sendMessages = async (messageData) => {
    try {
      const { data } = await axios.post(
        `/api/messages/send/${selectedUser._id}`,
        messageData,
      );
      if (data.success) {
        setMessages((prev) => [...prev, data.newMessage]);
        // Emit socket event for real-time delivery
        socket?.emit("messageSent", {
          to: selectedUser._id,
          message: data.newMessage,
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(error.message);
    }
  };

  // ✅ SOCKET LISTENER FOR NEW MESSAGES AND ONLINE STATUS
  useEffect(() => {
    if (!socket) return;

    // Listen for new messages
    const handleNewMessage = (newMessage) => {
      console.log("New message received:", newMessage);

      if (
        selectedUser &&
        newMessage.senderId.toString() === selectedUser._id.toString()
      ) {
        // Message is from the selected user
        newMessage.seen = true;
        setMessages((prev) => [...prev, newMessage]);

        // Mark message as seen
        axios
          .put(`/api/messages/mark/${newMessage._id}`)
          .catch((err) => console.error("Error marking message as seen:", err));
      } else {
        // Message is from a different user, add to unseen
        setUnseenMessages((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
        }));
      }
    };

    // Listen for online users updates
    const handleOnlineUsers = (onlineUsers) => {
      console.log("Online users updated:", onlineUsers);
      // Refresh users list when online status changes
      getUsers();
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("getOnlineUsers", handleOnlineUsers);

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("getOnlineUsers", handleOnlineUsers);
    };
  }, [socket, selectedUser, axios]);

  const value = {
    messages,
    users,
    selectedUser,
    setSelectedUser,
    getUsers,
    getMessages,
    sendMessages,
    unseenMessages,
    setUnseenMessages,
    setMessages,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

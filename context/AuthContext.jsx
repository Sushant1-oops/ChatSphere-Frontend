import React, { createContext, useState, useEffect } from "react";

import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const backendUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
const socketUrl = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";
axios.defaults.baseURL = backendUrl;
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [authUser, setAuthUser] = useState(null);
  const [onlineUser, setOnlineUser] = useState([]);
  const [socket, setSocket] = useState(null);

  // check id user is authenticated or not if so, set the user data and connect socket
  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/auth/check");
      if (data?.success) {
        setAuthUser(data.user);
        connectSocket(data.user);
      }
    } catch (error) {
      console.error("Auth check error:", error);
      if (
        error.code === "ECONNREFUSED" ||
        error.message.includes("Cannot reach")
      ) {
        toast.error("Cannot connect to server. Is it running?");
      } else {
        toast.error(error.response?.data?.message || error.message);
      }
    }
  };

  //login function to handle userauthentication and socket connection

  const login = async (state, credentials) => {
    try {
      const { data } = await axios.post(`/api/auth/${state}`, credentials);

      if (data?.success) {
        setAuthUser(data.user);
        setToken(data.token);
        localStorage.setItem("token", data.token);

        axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;

        connectSocket(data.user);
        toast.success(data.message);
        return true;
      } else {
        toast.error(data.message || "Login failed");
        return false; // ✅ THIS WAS MISSING
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      return false;
    }
  };

  //logout function and disconncet socket
  const logout = async () => {
    socket?.disconnect();
    setSocket(null);
    setAuthUser(null);
    setToken(null);
    setOnlineUser([]);
    delete axios.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
    toast.success("logged out successfully");
  };

  //update profile

  const updateProfile = async (body) => {
    try {
      const { data } = await axios.put("/api/auth/update-profile", body);

      if (data.success) {
        setAuthUser((prev) => ({
          ...prev,
          ...data.user,
        }));
        toast.success("Profile updated successfully");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const connectSocket = (userData) => {
    if (!userData) return;

    if (socket) socket.disconnect();

    const newSocket = io(socketUrl, {
      auth: { userId: userData._id },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    newSocket.on("connect", () => {
      console.log("Socket connected successfully:", newSocket.id);
    });

    newSocket.on("getOnlineUsers", (userIds) => {
      console.log("Online users updated:", userIds);
      setOnlineUser(userIds.map((id) => id.toString()));
    });

    newSocket.on("disconnect", () => {
      console.log("Socket disconnected");
      setOnlineUser([]);
    });

    setSocket(newSocket);
  };

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      checkAuth(); // ✅ ONLY WHEN TOKEN EXISTS
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [token]);

  const value = {
    axios,
    authUser,
    onlineUsers: onlineUser,
    socket,
    login,
    logout,
    updateProfile,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

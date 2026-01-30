// API Configuration Utility
// Use this to manage API endpoints across your app

const apiConfig = {
  // Development
  development: {
    apiUrl: "http://localhost:5000",
    socketUrl: "http://localhost:5000",
  },

  // Production
  production: {
    apiUrl: process.env.VITE_API_URL || "https://api.yourdomain.com",
    socketUrl: process.env.VITE_SOCKET_URL || "https://api.yourdomain.com",
  },

  // Staging (optional)
  staging: {
    apiUrl: "https://staging-api.yourdomain.com",
    socketUrl: "https://staging-api.yourdomain.com",
  },
};

// Get config based on environment
const environment =
  process.env.NODE_ENV === "production" ? "production" : "development";
const config = apiConfig[environment];

export default {
  apiUrl: import.meta.env.VITE_API_URL || config.apiUrl,
  socketUrl: import.meta.env.VITE_SOCKET_URL || config.socketUrl,
  environment,
  isDevelopment: environment === "development",
  isProduction: environment === "production",
};

// Example usage:
// import apiConfig from './lib/apiConfig'
// axios.defaults.baseURL = apiConfig.apiUrl;
// const socket = io(apiConfig.socketUrl);

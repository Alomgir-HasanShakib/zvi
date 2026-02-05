export const LocalStorageService = {
  // Set a token in localStorage
  setToken: (token) => {
    localStorage.setItem("token", JSON.stringify(token));
  },

  // Get the role of the user
  getRole: () => {
    return localStorage.getItem("role");
  },

  // Get the token from localStorage
  getToken: () => {
    const token = localStorage.getItem("token");
    return token ? JSON.parse(token) : null;
  },

  // Get the token's expiration time from the token
  getTokenExpiration: () => {
    try {
      const token = LocalStorageService.getToken();
      if (token) {
        // Decode the JWT token
        const decodedToken = JSON.parse(atob(token.split(".")[1]));
        return decodedToken.exp * 1000; // Convert expiration time to milliseconds
      }
      return null;
    } catch (error) {
      console.error("Invalid token:", error);
      return null; // If decoding fails, return null
    }
  },

  // Remove the token from localStorage
  removeToken: () => {
    localStorage.removeItem("token");
  },

  // Store user data as JSON
  setUser: (userData) => {
    localStorage.setItem("userData", JSON.stringify(userData));
  },

  // Retrieve user data
  getUser: () => {
    const userData = localStorage.getItem("userData");
    return userData && userData !== "undefined" ? JSON.parse(userData) : null;
  },

  // Remove user data
  removeUser: () => {
    localStorage.removeItem("userData");
  },

  // Clear all auth-related localStorage items
  clearAuthData: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
  },

  // Check if a token exists
  hasToken: () => {
    return !!localStorage.getItem("token");
  },

  // Language related methods
  setLanguage: (language) => {
    localStorage.setItem("language", language);
  },
  setItem: (itm) => {
    localStorage.setItem("TRACKING_ENABLED", itm);
  },
  removeItem: () => {
    localStorage.removeItem("TRACKING_ENABLED");
  },

  getLanguage: () => {
    return localStorage.getItem("language") || "en";
  },
};

export default LocalStorageService;

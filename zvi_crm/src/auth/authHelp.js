import { jwtDecode } from "jwt-decode";

export const isTokenValid = (token) => {
  try {
    const decodedToken = JSON.parse(atob(token.split(".")[1])); // Decode JWT payload
    return Date.now() < decodedToken.exp * 1000; // Check if token is expired
  } catch (error) {
    console.error("Invalid token:", error);
    return false; // Return false for invalid token
  }
};

export const getRemainingTime = (token) => {
  try {
    const decodedToken = JSON.parse(atob(token.split(".")[1])); // Decode JWT payload
    const expirationTime = decodedToken.exp * 1000; // Convert exp to milliseconds
    return Math.max(expirationTime - Date.now(), 0); // Ensure no negative time
  } catch (error) {
    console.error("Invalid token:", error);
    return 0; // Return 0 for invalid token
  }
};

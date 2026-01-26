// src/lib/api.js
const getApiBaseUrl = () => {
    // This will be replaced by Vite during the build process
    const apiUrl = import.meta.env.VITE_API_URL;
  
    if (!apiUrl) {
      console.warn(
        "VITE_API_URL is not defined. Falling back to relative paths. " +
        "This may work if the frontend is served by the backend, but is not recommended for development."
      );
      return "";
    }
  
    return apiUrl;
  };
  
  export const API_BASE_URL = getApiBaseUrl();
  
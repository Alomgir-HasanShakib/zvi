import axios from "axios";

const useAxiosPublic = () => {
  const useAxiosPublic = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL, // Replace with your actual base URL
  });

  return useAxiosPublic;
};

export default useAxiosPublic;

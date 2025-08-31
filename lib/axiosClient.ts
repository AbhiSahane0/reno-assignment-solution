import axios from "axios";

const axiosClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1`,
});

// Set headers dynamically on each request
axiosClient.interceptors.request.use(
  (config) => {
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY; // Changed to match your .env file

    if (!supabaseKey) {
      console.error("Supabase API key is missing");
      throw new Error("Supabase API key is not configured");
    }

    config.headers.apikey = supabaseKey;
    config.headers.Authorization = `Bearer ${supabaseKey}`;
    config.headers["Content-Type"] = "application/json";

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosClient;

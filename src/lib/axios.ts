import axios from "axios";
import axiosRetry from "axios-retry";
import config from "@/config/env";
import { getAccessToken } from "@/actions/auth/loginAction";

const axiosApi = axios.create({
  baseURL: config.API_ENDPOINT, //  http://localhost:9001/api
});

// Retry failed requests
axiosRetry(axiosApi, { retries: 3, retryDelay: axiosRetry.exponentialDelay });

// ---------------- REQUEST ----------------
axiosApi.interceptors.request.use(
  async (config) => {
    const token = await getAccessToken();
    // console.log("token====>", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
// ---------------- RESPONSE ----------------
axiosApi.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
        window.location.reload();
      }
    }
    return Promise.reject(error);
  }
);
export default axiosApi;

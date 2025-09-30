import axios from "axios";

export const api = axios.create({
  baseURL: "http://192.168.0.214:80/api", // your backend
  // withCredentials: true, // important for HttpOnly cookies
});
export const privateApi = axios.create({
  baseURL: "http://192.168.68.152:80/api",
  withCredentials: true,
});

export default api;

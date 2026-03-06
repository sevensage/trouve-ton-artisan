import axios from "axios";

const api = axios.create({
  baseURL: "https://trouve-ton-artisan-lk5z.onrender.com",
});

export default api;


import axios from "axios";

const api = axios.create({
  baseURL: "https://siakad-cloud.onrender.com",
});

export default api;
import axios from "axios";

const API = axios.create({
  baseURL: "https://task-tracker-app-bh4a.onrender.com/api",
});

export default API;
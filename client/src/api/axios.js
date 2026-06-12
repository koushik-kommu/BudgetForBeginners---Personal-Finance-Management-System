// ============================================================
// axios.js — Pre-configured Axios Instance
// ------------------------------------------------------------
// Instead of typing the base URL and auth header in every
// component, we set it up once here and import this instance
// everywhere. It automatically attaches the JWT token to
// every request if the user is logged in.
// ============================================================

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// A "request interceptor" runs before every request is sent.
// We use it to attach the JWT token from localStorage so the
// backend knows who is making the request.
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;

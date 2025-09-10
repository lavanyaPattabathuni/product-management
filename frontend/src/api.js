// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5000/api", // backend URL
// });

// export default api;




import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // adjust if backend on different host
});

// Attach token automatically to outgoing requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

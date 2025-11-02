import axios from "axios"


const instanceAxios = axios.create({
  baseURL:import.meta.env.VITE_BACKENED_BASE_URL || "http://localhost:8000/api/v1",
  withCredentials:true,
  // headers:{
  //   "Content-Type":"application/json"
  // },

})

instanceAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`
    };

    return config;
  },
  (error) => Promise.reject(error)
  
);

instanceAxios.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn("unauthorized -loggong out")
      localStorage.removeItem("token")
      window.location.href = "/login"
    }
    return Promise.reject(error);
  }
)

export default instanceAxios
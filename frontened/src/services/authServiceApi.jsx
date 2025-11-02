import axios from "../utils/axios"

const authService = {

    register: async (data) => {
        try {
            const res = await axios.post("/users/register" , data);
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    login: async(data) => {
        try {
            const res = await axios.post("/users/login",data)
            return res.data;
        } catch (error) {
            throw error
        }
    },

    logout: async(data) => {
        try {
            const res = await axios.post("/users/logout", data)
            return res.data;
        } catch (error) {
            throw error
        }
    },

    refreshToken: async(data) => {
        try {
            const res = await axios.post("/users/refresh-Token" , data)
            return res.data;
        } catch (error) {
            throw error
        }
    },
    changeCurrentPassword: async(data) => {
        try {
            const res = await axios.post("/users/changecurrent-password",data)
            return  res.data;
        } catch (error) {
            throw error
        }
    },

    getCurrentUser: async(data) => {
        try {
            const res = await axios.get("/users/getcurrent-user" , data)
            return res.data;
        } catch (error) {
            throw error
        }
    },

    updateAccountDetails: async(data) => {
        try {
          const res = await axios.patch("/users/update-account" , data ,{
            headers: { "Content-Type": "multipart/form-data" }
          })
          return res.data;
        } catch (error) {
           throw error; 
        }
    },

    getChannelProfile: async(username) => {
        try {
            const res = await axios.get(`/users/c/${username}`)
           // console.log("Raw Api response" , res.data);
            
            return res.data;
        } catch (error) {
            throw error
        }
    },

   addToHistory: async (videoId) => {
       try {
         const res = await axios.post(`/users/history/${videoId}`,{
            video:videoId
         });
          return res.data;
      } catch (error) {
         throw error;
  }
},

    getUserHistory: async(userId) => {
        try {
            const res = await axios.get("/users/history",{ params:{userId} })
            return res.data;
        } catch (error) {
            throw error
        }
    }

};

export default authService ;
import axios from "../utils/axios";


const playlistService = {
    
    createplayList: async(data) => {
        try {
            const res = await axios.post("/" , data)
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    getPlayListById: async(playlistId ,params) => {
        try {
            const res = await axios.get(`/${playlistId}`,{params})
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    updatePlayList: async(playlistId , data) => {
        try {
            const res = await axios.patch(`/${playlistId}`,data)
            return res.data
        } catch (error) {
            throw error;
        }
    },

    deletePlayList: async(playlistId , data) => {
        try {
            const res = await axios.delete(`/${playlistId}`,data)
            return res.data;
        } catch (error) {
            throw error
        }
    },

    addVideoToPlayList: async(playlistId , videoId , data) => {
        try {
            const res = await axios.patch(`/add/${videoId}/${playlistId}`, data)
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    removeVideoFromPlayList: async(playlistId , videoId , data) => {
        try {
           const res = await axios.patch(`/remove/${videoId}/${playlistId}` ,data)
           return res.data;
        } catch (error) {
            throw error;
        }
    },

    getUserPlayList: async(params,userId) => {
        try {
            const res = await axios.get(`/user/${userId}`,{params})
            return res.data;
        } catch (error) {
           throw error;
        }
    }


}

export default playlistService;
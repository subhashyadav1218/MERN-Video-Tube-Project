import axios from "../utils/axios";


const dashBoardService ={
    getChannelStats: async(params , channelId) => {
        try {
            const res = await axios.get(`/stats/${channelId}`,{params})
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    getAllVideos: async(params) => {
        try {
            const res = await axios.get("/getallvideos",{params})
            return res.data;
        } catch (error) {
            throw error
        }
    }
}


export default dashBoardService;